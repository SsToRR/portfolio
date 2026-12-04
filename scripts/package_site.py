"""Package the static site so index.html lands at public_html root.

The footer's build stamp is filled with the real short commit hash at package time
(`-dirty` is appended when the working tree has uncommitted changes), so the deployed
page always says exactly which commit it was built from. dist/ itself keeps "dev".
"""

import subprocess
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
OUTPUT = ROOT / "submission/portfolio-static-upload.zip"
FILES = ["index.html", "styles.css", "app.js", "i18n.js", "favicon.svg", "img/kbtu.png", "img/school.png"]
STAMP = "<code class=\"build\" data-build>dev</code>"


def build_id() -> str:
    def git(*args: str) -> str:
        return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True, check=True).stdout.strip()
    try:
        sha = git("rev-parse", "--short", "HEAD")
        dirty = git("status", "--porcelain", "--", "dist")
    except (OSError, subprocess.CalledProcessError):
        return "dev"
    return f"{sha}-dirty" if dirty else sha


build = build_id()
OUTPUT.parent.mkdir(parents=True, exist_ok=True)
with ZipFile(OUTPUT, "w", compression=ZIP_DEFLATED) as archive:
    for name in FILES:
        path = DIST / name
        if not path.is_file():
            raise FileNotFoundError(path)
        if name == "index.html":
            html = path.read_text(encoding="utf-8")
            if html.count(STAMP) != 1:
                raise RuntimeError("Build stamp placeholder not found exactly once in index.html")
            archive.writestr(name, html.replace(STAMP, STAMP.replace(">dev<", f">{build}<")))
        else:
            archive.write(path, arcname=name)

with ZipFile(OUTPUT) as archive:
    names = set(archive.namelist())
    if names != set(FILES):
        raise RuntimeError(f"Unexpected archive contents: {sorted(names)}")
    if any(archive.read(name) == b"" for name in FILES):
        raise RuntimeError("An archived site asset is empty")
print(f"Created {OUTPUT} with {len(FILES)} files at archive root · build {build}")
