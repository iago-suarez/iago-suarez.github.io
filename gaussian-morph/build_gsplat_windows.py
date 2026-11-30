"""Build the installed gsplat CUDA extension with MSVC-compatible flags."""

import os
from pathlib import Path
import shutil
import sys

import gsplat
from torch.utils.cpp_extension import load


def main():
    if sys.platform != "win32" or sys.prefix == sys.base_prefix:
        raise SystemExit("Run this in the project virtual environment on Windows.")
    if shutil.which("cl") is None or shutil.which("ninja") is None:
        raise SystemExit("Use x64 Visual Studio Developer PowerShell with Ninja on PATH.")

    package = Path(gsplat.__file__).resolve().parent
    destination = package / "csrc.pyd"
    if destination.is_file():
        print(f"Already built: {destination}")
        return

    cuda = package / "cuda"
    sources = sorted(cuda.glob("csrc/*.cu")) + sorted(cuda.glob("csrc/*.cpp")) + [cuda / "ext.cpp"]
    build = Path(__file__).resolve().parent / ".runtime" / "gsplat-msvc"
    build.mkdir(parents=True, exist_ok=True)
    os.environ.setdefault("MAX_JOBS", "3")
    os.environ.setdefault("DISTUTILS_USE_SDK", "1")
    compiled = load(
        name="csrc",
        sources=[str(source) for source in sources],
        extra_include_paths=[str(cuda / "include"), str(cuda / "csrc/third_party/glm")],
        extra_cflags=["/O2", "/bigobj", "/DNOMINMAX"],
        extra_cuda_cflags=["-O3", "-use_fast_math"],
        build_directory=str(build),
        verbose=True,
    )
    shutil.copy2(compiled.__file__, destination)
    print(f"Built: {destination}")


if __name__ == "__main__":
    main()
