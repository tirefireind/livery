"""TireFire Industries shared brand assets — Starlette StaticFiles mount."""

from pathlib import Path

from starlette.staticfiles import StaticFiles

# follow_symlink so the bazel runfiles tree (symlinks) resolves correctly.
app = StaticFiles(directory=Path(__file__).parent / "static", follow_symlink=True)
