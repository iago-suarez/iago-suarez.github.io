# Hero video source

The website uses `../src/videos/hero.mp4`: a silent, 23.3-second, 1920 x 1080
H.264 loop at 30 fps (20.4 MB, targeting 6.8 Mbps). Its first and last decoded frames match exactly.
`../src/images/hero-poster.jpg` is its opening frame, used while loading and for
visitors who prefer reduced motion. These are the only hero playback assets.
The page first loads its normal content and poster. After the window load event
and an idle period, it downloads the video at low priority and buffers the whole
loop before playback, avoiding network buffering interruptions. Reduced-motion
and data-saving preferences keep the still poster without downloading the video.

`photos/` contains the four original inputs. They are build inputs for this
pipeline and are not included in the deployed website. The playback order is
overlook, valley, panel, lecture, then a direct morph back to the overlook.

## Reproduce from the photos

Run from this directory with Python 3.12, an NVIDIA GPU, and the CUDA toolkit.
On Windows, use x64 Visual Studio Developer PowerShell with the C++ tools enabled.

```powershell
python -m venv .runtime/venv
$runPython = ".runtime/venv/Scripts/python.exe"
& $runPython -m pip install --index-url https://download.pytorch.org/whl/cu130 torch==2.9.1 torchvision==0.24.1
& $runPython -m pip install -r requirements.txt
$env:PATH = "$PWD/.runtime/venv/Scripts;$env:PATH"
& $runPython build_gsplat_windows.py  # Windows only
& $runPython reconstruct.py --precision fp16
& $runPython morph.py --loop --width 1920 --height 1080 --output renders/master.mp4
& $runPython optimize_web.py renders/master.mp4 ../src/videos/hero.mp4
& $runPython -c "import imageio_ffmpeg, subprocess; subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), '-y', '-i', '../src/videos/hero.mp4', '-frames:v', '1', '-q:v', '3', '../src/images/hero-poster.jpg'], check=True)"
```

`reconstruct.py` reads `photos/` by default and downloads the Apple SHARP model
on first use. To use an existing checkpoint, pass `--checkpoint path/to/model.pt`.
SHARP source and model licenses: https://github.com/apple-aiml-research/ml-sharp.

`subjects.py` defines face regions used to order Gaussian breakup and assembly.
`morph.py` contains the camera movement, scene timing, and seamless loop.
`optimize_web.py` uses two-pass H.264 encoding with MP4 metadata at the front for
progressive playback. The default bitrate is 6800 kb/s; override it with `--bitrate`.
It preserves the identical loop endpoints and can re-encode an existing master
with only `imageio-ffmpeg` installed, without the reconstruction/GPU dependencies.

The environment, model cache, reconstructed PLYs, and master render are disposable
and ignored by Git. After rebuilding, only the final MP4 and poster need to remain
alongside the scripts and source photos; remove `.runtime/`, `reconstructions/`,
`renders/`, and `__pycache__/` to reclaim disk space. No Python or CUDA tools are
needed to run or build the React website.
