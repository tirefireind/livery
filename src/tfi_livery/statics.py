"""TireFire Industries shared brand assets — Starlette StaticFiles mount."""

from pathlib import Path

from starlette.staticfiles import StaticFiles

app = StaticFiles(directory=Path(__file__).parent / "static")
