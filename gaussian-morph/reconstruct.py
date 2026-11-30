"""Run Apple's SHARP locally and write one Gaussian-splat PLY per photograph."""

import argparse
from contextlib import nullcontext
from pathlib import Path
import time

import torch
from torch.nn import functional as F
from sharp.models import PredictorParams, create_predictor
from sharp.utils.gaussians import save_ply, unproject_gaussians
from sharp.utils.io import load_rgb


# These indices identify the inputs for single-scene renders in morph.py.
PHOTOS = (
    ("01-overlook", "IMG_7800_Original2.jpeg"),
    ("02-panel", "So´bless-eventoontheroad-1054.jpg"),
    ("03-valley", "IMG_6214.jpeg"),
    ("04-lecture", "1793005473190.jpeg"),
)
ROOT = Path(__file__).resolve().parent
CHECKPOINT = "https://ml-site.cdn-apple.com/models/sharp/sharp_2572gikvuh.pt"


@torch.inference_mode()
def reconstruct(model, path, device, precision):
    image, _, focal = load_rgb(path)
    height, width = image.shape[:2]
    # The released SHARP network evaluates a square 1536-pixel working image.
    size = 1536
    rgb = torch.from_numpy(image.copy()).to(device).permute(2, 0, 1).float() / 255
    rgb = F.interpolate(rgb[None], (size, size), mode="bilinear", align_corners=True)
    disparity = rgb.new_tensor([focal / width])
    intrinsics = torch.eye(4, device=device)
    intrinsics[0, 0] = disparity[0] * size
    intrinsics[1, 1] = focal * size / height
    intrinsics[:2, 2] = size / 2

    # Keep camera-space conversion and the covariance decomposition in FP32 or higher.
    amp = (
        torch.autocast("cuda", dtype=torch.float16, cache_enabled=False)
        if precision == "fp16"
        else nullcontext()
    )
    with amp:
        normalized = model(rgb, disparity)
    normalized = type(normalized)(*(value.float() for value in normalized))
    gaussians = unproject_gaussians(
        normalized, torch.eye(4, device=device), intrinsics, (size, size)
    )
    for value in gaussians:
        if not value.isfinite().all():
            raise ValueError(f"Nonfinite SHARP result for {path.name}. Retry with --precision fp32.")
    return gaussians, float(focal), (height, width)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--photos", type=Path, default=ROOT / "photos")
    parser.add_argument("--output", type=Path, default=ROOT / "reconstructions")
    parser.add_argument("--checkpoint", type=Path)
    parser.add_argument("--device", choices=("cpu", "cuda"), default="cuda")
    parser.add_argument("--precision", choices=("fp16", "fp32"), default="fp32")
    parser.add_argument("--only", choices=[name for name, _ in PHOTOS])
    args = parser.parse_args()
    if args.precision == "fp16" and args.device != "cuda":
        parser.error("--precision fp16 requires --device cuda")

    inputs = [(name, args.photos / file) for name, file in PHOTOS if args.only in (None, name)]
    for _, path in inputs:
        if not path.is_file():
            parser.error(f"Missing source photograph {path}")

    args.output.mkdir(parents=True, exist_ok=True)
    torch.set_num_threads(8)
    device = torch.device(args.device)
    if args.checkpoint:
        state = torch.load(args.checkpoint, map_location="cpu", weights_only=True, mmap=True)
    else:
        state = torch.hub.load_state_dict_from_url(
            CHECKPOINT, map_location="cpu", weights_only=True
        )

    model = create_predictor(PredictorParams())
    model.load_state_dict(state, assign=True)
    model.eval()
    # Keep buffers (including geometry constants) in FP32.
    if args.precision == "fp16":
        for parameter in model.parameters():
            parameter.data = parameter.data.half()
    model.to(device)
    del state

    for name, path in inputs:
        started = time.perf_counter()
        print(f"Predicting {name} from {path.name}", flush=True)
        gaussians, focal, shape = reconstruct(model, path, device, args.precision)
        destination = args.output / f"{name}.ply"
        temporary = destination.with_suffix(".part")
        save_ply(gaussians, focal, shape, temporary)
        temporary.replace(destination)
        print(f"{name}: {gaussians.mean_vectors.shape[1]:,} Gaussians in "
              f"{time.perf_counter() - started:.1f}s", flush=True)
        del gaussians


if __name__ == "__main__":
    main()
