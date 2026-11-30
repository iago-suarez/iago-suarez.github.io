"""Render a continuous 3D Gaussian morph from SHARP reconstruction PLYs."""

import argparse
from dataclasses import dataclass
import math
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

from gsplat import rasterization
import imageio_ffmpeg
from PIL import Image
import torch
from sharp.utils.gaussians import compose_covariance_matrices, load_ply

from reconstruct import PHOTOS, ROOT
from subjects import distance_rank, face_centroid
from optimize_web import append_opening_frame


PLAYBACK_ORDER = ("01-overlook", "03-valley", "02-panel", "04-lecture")
LIFT_SPAN = 0.25


@dataclass
class Scene:
    centers: torch.Tensor
    rays: torch.Tensor
    log_depth: torch.Tensor
    covariances: torch.Tensor
    colors: torch.Tensor
    opacities: torch.Tensor
    departure: torch.Tensor


def load_scene(path, width, height, focal):
    gaussians, meta = load_ply(path)
    centers, scales, quats, colors, opacities = (v[0].cuda() for v in gaussians)
    image_width, image_height = meta.resolution_px
    face = face_centroid(path.stem, centers, opacities, meta.focal_length_px, meta.resolution_px)
    rank = distance_rank(centers, face)
    # Compress the far range so hundred-metre backgrounds cannot dominate the
    # timing. The percentile curve keeps the Euclidean far-to-near order.
    departure = (1 - LIFT_SPAN) * (1 - rank.pow(0.58))

    # Uniform cover crop, with a small bleed around the animated camera.
    cover = max(width / image_width, height / image_height) * 1.055
    focal_ratio = meta.focal_length_px * cover / focal
    foreground = (opacities > 0.55) & (centers[:, 2] > 0)
    # The near visible geometry sets the camera travel, so far horizons stay quiet.
    near, typical = torch.quantile(
        centers[foreground, 2], centers.new_tensor([0.02, 0.22])
    )
    anchor = torch.minimum(typical, 2 * near).clamp_min(0.05)
    transform = centers.new_tensor([focal_ratio, focal_ratio, 1]) / anchor
    centers *= transform
    covariances = compose_covariance_matrices(quats, scales)
    covariances *= transform[None, :, None] * transform[None, None, :]
    depth = centers[:, 2].clamp_min(0.001)
    rays = centers[:, :2] / depth[:, None]
    return Scene(centers, rays, depth.log(), covariances, colors, opacities, departure)


def ease(x):
    return x * x * (3 - 2 * x)


class Morph:
    def __init__(self, width, height, seed):
        self.width, self.height = width, height
        self.focal = width * 0.79
        self.intrinsics = torch.tensor(
            [[self.focal, 0, width / 2], [0, self.focal, height / 2], [0, 0, 1]],
            dtype=torch.float32, device="cuda",
        )
        self.background = torch.tensor([[0.0022, 0.0040, 0.0074]], device="cuda")
        self.identity = torch.eye(3, device="cuda")
        self.seed = seed

    def read_scenes(self, root):
        scenes = [
            load_scene(root / f"{name}.ply", self.width, self.height, self.focal)
            for name in PLAYBACK_ORDER
        ]
        if len({len(scene.centers) for scene in scenes}) != 1:
            raise ValueError("The transition needs the same Gaussian count in every SHARP PLY.")
        return scenes

    def bridge(self, source, target, transition):
        count = len(source.centers)
        rng = torch.Generator(device="cuda").manual_seed(self.seed + transition)
        random = torch.rand((8, count), generator=rng, device="cuda")
        angle = 2 * math.pi * random[0]
        radius = random[1].sqrt()
        # Keep nearby rays loosely grouped in the cloud so broad color regions
        # from the photos remain visible through the per-splat color blend.
        canvas = self.background.new_tensor([self.width, self.height]) / (2 * self.focal)
        u, v = (source.rays.lerp(target.rays, 0.5) / canvas).clamp(-1, 1).unbind(dim=1)
        along = 0.77 * u * (1 - 0.5 * v.square()).sqrt() + 0.35 * radius * angle.cos()
        across = 0.82 * v * (1 - 0.5 * u.square()).sqrt() + 0.38 * radius * angle.sin()
        # Tilt the cloud and curl the stream through depth to give it a visible turn.
        incline = -0.15 if transition % 2 == 0 else 0.15
        cloud_rays = torch.stack(
            (0.61 * along + 0.045 * across,
             incline * along + 0.26 * across
             + 0.072 * torch.sin(along * math.pi * 1.6 + transition * 2.1)),
            dim=1,
        )
        cloud_depth = (2.6 + 0.54 * across + 0.62 * (random[2] - 0.5)).log()
        active = random[3] > 0.84
        bright = random[3] > 0.995
        size = 0.30 + 0.28 * random[4] + 0.62 * bright
        opacity = active * (0.17 + 0.62 * random[5]) + 0.18 * bright
        return cloud_rays, cloud_depth, size, opacity, random[7]

    def orbit(self, time, duration):
        phase = 2 * math.pi * time / duration
        return (0.024 * math.sin(phase * 1.35),
                0.012 * math.sin(phase * 1.8),
                0.008 * math.sin(phase))

    def camera(self, horizontal, vertical, dolly):
        eye = self.background.new_tensor([horizontal, vertical, dolly])
        target = self.background.new_tensor([0, 0, 1.22])
        forward = (target - eye)
        forward /= torch.linalg.vector_norm(forward)
        down = self.background.new_tensor([0, 1, 0])
        right = torch.linalg.cross(down, forward)
        right /= torch.linalg.vector_norm(right)
        down = torch.linalg.cross(forward, right)
        view = torch.eye(4, device="cuda")
        view[:3, :3] = torch.stack((right, down, forward))
        view[:3, 3] = -(view[:3, :3] @ eye)
        return view

    def render(self, centers, covariances, colors, opacity, pose):
        rgb, _, _ = rasterization(
            centers.contiguous(), None, None, opacity.contiguous(), colors.contiguous(),
            self.camera(*pose)[None], self.intrinsics[None], self.width, self.height,
            covars=covariances.contiguous(), backgrounds=self.background,
            packed=False, rasterize_mode="classic", eps2d=0.22,
        )
        rgb = rgb[0].clamp(0, 1)
        pixels = torch.where(rgb <= 0.0031308, 12.92 * rgb, 1.055 * rgb.pow(1 / 2.4) - 0.055)
        return pixels.mul_(255).round_().byte().cpu().numpy()

    def still(self, scene, pose=(0, 0, 0)):
        return self.render(scene.centers, scene.covariances, scene.colors, scene.opacities, pose)

    def transition(self, source, target, bridge, progress, pose):
        rays, depth, size, opacity, turbulence = bridge
        outgoing = progress <= 0.5
        scene = source if outgoing else target
        half = 2 * (progress if outgoing else 1 - progress)
        # Move quickly through the shared cloud, where the last source splats
        # to arrive hand off immediately to the first destination splats.
        travel = half * (0.78 + 0.22 * half**5)
        motion = ((travel - scene.departure) / LIFT_SPAN).clamp(0, 1)
        amount = motion.square()
        drift = 0.065 * math.sin(progress * math.pi) * (2 * turbulence - 1)
        turn = (progress - 0.5) * 1.0
        u, v = rays.unbind(dim=1)
        moving_rays = torch.stack(
            (u * math.cos(turn) - v * math.sin(turn) + drift,
             u * math.sin(turn) + v * math.cos(turn) + 0.62 * drift * u),
            dim=1,
        )
        particle_rays = scene.rays.lerp(moving_rays, amount[:, None])
        log_depth = scene.log_depth.lerp(depth + 0.18 * drift, amount)
        z = log_depth.exp()
        centers = torch.cat((particle_rays * z[:, None], z[:, None]), dim=1)

        # Blend covariances after adjusting the original footprint for the moving depth.
        # The bridge uses smaller, round splats so distinct dots remain visible.
        scale_change = (2 * (log_depth - scene.log_depth)).exp()
        dot_variance = ((size * z) / self.focal).square()
        detail = (1 - amount).square()
        covariances = scene.covariances * (scale_change * detail)[:, None, None]
        covariances += (dot_variance * (1 - detail))[:, None, None] * self.identity
        alpha = scene.opacities.lerp(opacity, amount)
        cloud_colors = source.colors.lerp(target.colors, ease(progress))
        colors = scene.colors.lerp(cloud_colors, amount[:, None])
        visible = alpha > 1 / 255
        return self.render(centers[visible], covariances[visible], colors[visible], alpha[visible], pose)


def timeline(scenes, hold, change, fps):
    hold_frames = round(hold * fps)
    change_frames = round(change * fps)
    for index in range(len(scenes)):
        yield from ((index, None) for _ in range(hold_frames))
        if index < len(scenes) - 1:
            yield from transition_frames(index, change_frames)


def transition_frames(index, count):
    return ((index, (frame + 1) / (count + 1)) for frame in range(count))


def encode(path, frames, width, height, fps, repeat_opening_after=None):
    path.parent.mkdir(parents=True, exist_ok=True)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    with TemporaryDirectory(prefix=".render-", dir=path.parent) as staging:
        body = Path(staging) / "body.mp4"
        command = [
            ffmpeg, "-hide_banner", "-loglevel", "error",
            "-f", "rawvideo", "-pix_fmt", "rgb24", "-s:v", f"{width}x{height}", "-r", str(fps),
            "-i", "-", "-an", "-vf", "scale=out_color_matrix=bt709,setsar=1",
            "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
            "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "iec61966-2-1",
            "-movflags", "+faststart", str(body),
        ]
        with subprocess.Popen(command, stdin=subprocess.PIPE) as process:
            for frame in frames:
                process.stdin.write(frame.tobytes())
            process.stdin.close()
            if process.wait():
                raise RuntimeError("FFmpeg encode failed")
        result = body
        if repeat_opening_after is not None:
            result = append_opening_frame(ffmpeg, body, repeat_opening_after / fps)
        result.replace(path)


@torch.inference_mode()
def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--scenes", type=Path, default=ROOT / "reconstructions")
    parser.add_argument("--output", type=Path)
    parser.add_argument("--width", type=int, default=1440)
    parser.add_argument("--height", type=int, default=960)
    parser.add_argument("--fps", type=int, default=30)
    parser.add_argument("--hold", type=float, default=2.1, help="Seconds per reconstructed scene")
    parser.add_argument("--change", type=float, default=3.6, help="Seconds per transition")
    parser.add_argument("--seed", type=int, default=2401)
    parser.add_argument("--loop", action="store_true", help="Morph directly from the last scene back to the first")
    parser.add_argument("--still", type=int, choices=range(1, 5), help="Render the selected PLY to PNG")
    parser.add_argument("--pose", nargs=3, type=float, default=(0, 0, 0),
                        metavar=("X", "Y", "Z"), help="Normalized camera offset for --still")
    parser.add_argument("--samples", type=Path, help="Write a contact sheet instead of the video")
    args = parser.parse_args()
    if args.output is None:
        filename = "gaussian-morph-loop.mp4" if args.loop else "gaussian-morph-v3.mp4"
        args.output = ROOT / "renders" / filename
    if min(args.width, args.height, args.fps) <= 0 or (args.width | args.height) & 1:
        parser.error("Use positive even dimensions and a positive frame rate.")
    if min(round(args.hold * args.fps), round(args.change * args.fps)) < 1:
        parser.error("Each hold and transition must contain at least one frame.")
    torch.set_num_threads(6)
    morph = Morph(args.width, args.height, args.seed)
    if args.still:
        name, _ = PHOTOS[args.still - 1]
        scene = load_scene(args.scenes / f"{name}.ply", args.width, args.height, morph.focal)
        path = args.output if args.output.suffix.lower() == ".png" else args.output.with_name(f"{name}.png")
        path.parent.mkdir(parents=True, exist_ok=True)
        Image.fromarray(morph.still(scene, args.pose)).save(path)
        return

    scenes = morph.read_scenes(args.scenes)
    if args.samples:
        pair_count = len(scenes) if args.loop else len(scenes) - 1
        sheet = Image.new("RGB", (args.width * 4, args.height * (1 + pair_count)), (8, 13, 19))
        for i, scene in enumerate(scenes):
            sheet.paste(Image.fromarray(morph.still(scene)), (i * args.width, 0))
            if i >= pair_count:
                continue
            target = scenes[(i + 1) % len(scenes)]
            bridge = morph.bridge(scene, target, i)
            for j, t in enumerate((0.20, 0.38, 0.62, 0.80), 4):
                pixels = morph.transition(scene, target, bridge, t, (0.021, -0.010, 0.0))
                slot = i * 4 + j
                sheet.paste(Image.fromarray(pixels), (slot % 4 * args.width, slot // 4 * args.height))
        args.samples.parent.mkdir(parents=True, exist_ok=True)
        sheet.save(args.samples)
        return

    schedule = list(timeline(scenes, args.hold, args.change, args.fps))
    closing_start = len(schedule)
    forward_duration = closing_start / args.fps
    if args.loop:
        schedule.extend(transition_frames(len(scenes) - 1, round(args.change * args.fps)))
        # The final half-second shot includes the opening frame appended by the encoder.
        schedule.extend((0, None) for _ in range(max(1, round(0.5 * args.fps)) - 1))
    frame_count = len(schedule) + int(args.loop)

    def frames():
        previous = None
        bridge = None
        for frame, (index, progress) in enumerate(schedule):
            pose = morph.orbit(frame / args.fps, forward_duration)
            if frame >= closing_start:
                # Join the opening camera trajectory with a smooth change of pose.
                remaining = (frame - len(schedule)) / args.fps
                opening_pose = morph.orbit(remaining, forward_duration)
                blend = ease((frame - closing_start) / (len(schedule) - closing_start))
                pose = tuple(start + (end - start) * blend for start, end in zip(pose, opening_pose))
            if frame % args.fps == 0:
                print(f"Rendering {frame}/{frame_count}", flush=True)
            scene = scenes[index]
            if progress is None:
                yield morph.still(scene, pose)
            else:
                target = scenes[(index + 1) % len(scenes)]
                if index != previous:
                    bridge = morph.bridge(scene, target, index)
                    previous = index
                yield morph.transition(scene, target, bridge, progress, pose)

    encode(
        args.output, frames(), args.width, args.height, args.fps,
        repeat_opening_after=len(schedule) if args.loop else None,
    )
    print(f"{args.output} ({frame_count / args.fps:.2f}s, {frame_count} frames)", flush=True)


if __name__ == "__main__":
    main()
