"""Compress a Gaussian loop to a fast-start MP4 with identical end frames."""

import argparse
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

import imageio_ffmpeg

def append_opening_frame(ffmpeg, body, duration):
    """Reuse the opening keyframe so the decoded endpoints are pixel-identical."""
    opening = body.with_name("opening.mp4")
    result = body.with_name("loop.mp4")
    base = [ffmpeg, "-nostdin", "-hide_banner", "-loglevel", "error"]
    subprocess.run(
        [*base, "-i", str(body), "-map", "0:v:0", "-c:v", "copy", "-frames:v", "1", str(opening)],
        check=True,
    )
    concat = body.with_name("loop.ffconcat")
    concat.write_text(
        f"ffconcat version 1.0\nfile {body.name}\nduration {duration:.9f}\nfile {opening.name}\n",
        encoding="ascii",
    )
    subprocess.run(
        [*base, "-f", "concat", "-i", str(concat), "-map", "0:v:0", "-c:v", "copy",
         "-movflags", "+faststart", str(result)],
        check=True,
    )
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--bitrate", type=int, default=6800, help="Target video bitrate in kb/s")
    args = parser.parse_args()
    if args.bitrate <= 0:
        parser.error("Use a positive bitrate.")
    if args.source.resolve() == args.output.resolve():
        parser.error("Use a different path for the web export.")

    reader = imageio_ffmpeg.read_frames(args.source)
    try:
        fps = next(reader)["fps"]
    finally:
        reader.close()
    frame_count, _ = imageio_ffmpeg.count_frames_and_secs(args.source)
    if frame_count < 2:
        parser.error("Use a loop containing at least two video frames.")
    body_frames = frame_count - 1

    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(prefix=".web-", dir=args.output.parent) as staging:
        body = Path(staging) / "body.mp4"
        log = body.with_suffix(".pass")
        # Encode up to the final repeated frame, then reuse the new opening keyframe.
        # Two passes give the particle-heavy frames more of the fixed size budget.
        command = [
            ffmpeg, "-nostdin", "-hide_banner", "-loglevel", "error",
            "-i", str(args.source), "-map", "0:v:0", "-an", "-frames:v", str(body_frames),
            "-c:v", "libx264", "-preset", "slow", "-pix_fmt", "yuv420p",
            "-b:v", f"{args.bitrate}k", "-maxrate", f"{2 * args.bitrate}k",
            "-bufsize", f"{2 * args.bitrate}k", "-g", str(round(4 * fps)),
            "-passlogfile", str(log),
        ]
        print("Analyzing source for two-pass encoding", flush=True)
        subprocess.run([*command, "-pass", "1", "-f", "null", "-"], check=True)
        print("Encoding the web MP4", flush=True)
        subprocess.run([*command, "-pass", "2", str(body)], check=True)
        result = append_opening_frame(ffmpeg, body, body_frames / fps)
        result.replace(args.output)

    print(f"{args.output} ({args.output.stat().st_size / 1_000_000:.1f} MB)")


if __name__ == "__main__":
    main()
