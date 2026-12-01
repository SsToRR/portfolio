"""Package the static site so index.html lands at public_html root."""

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
OUTPUT = ROOT / "submission/portfolio-static-upload.zip"
FILES = ["index.html", "styles.css", "app.js", "translations.js", "favicon.svg"]

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
with ZipFile(OUTPUT, "w", compression=ZIP_DEFLATED) as archive:
    for name in FILES:
        path = DIST / name
        if not path.is_file():
            raise FileNotFoundError(path)
        archive.write(path, arcname=name)

with ZipFile(OUTPUT) as archive:
    names = set(archive.namelist())
    if names != set(FILES):
        raise RuntimeError(f"Unexpected archive contents: {sorted(names)}")
    if any(archive.read(name) == b"" for name in FILES):
        raise RuntimeError("An archived site asset is empty")
print(f"Created {OUTPUT} with {len(FILES)} files at archive root")
