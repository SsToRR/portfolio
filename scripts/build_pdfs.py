"""Build the two submission PDFs from Markdown sources.

01_Report.pdf  = submission/01_Report.md + appendices A–E (docs 01, 02, 03, 05, 07),
                 so the PDF itself contains requirements, backlog, ethics, design decisions,
                 diagrams, traceability, test evidence and reflection, as TSIS #01 requires.
03_AI_Evidence.pdf = docs/04-ai-evidence.md (+ docs/08-ai-transcripts.md when present).

Run: python3 scripts/build_pdfs.py   (macOS; uses scripts/render_markdown_pdf.swift)
"""

import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RENDER = ROOT / "scripts/render_markdown_pdf.swift"

APPENDICES = [
    ("A", "Requirements, user stories and backlog", "docs/01-requirements-and-backlog.md"),
    ("B", "Content, privacy and ethics", "docs/02-content-privacy.md"),
    ("C", "Design, UML diagrams and decisions", "docs/03-design-architecture.md"),
    ("D", "Traceability, tests and security review", "docs/05-testing.md"),
    ("E", "Design-audit log", "docs/07-design-audit.md"),
]


def body(path: str) -> str:
    """A document without its own top-level title (the appendix heading replaces it)."""
    lines = (ROOT / path).read_text(encoding="utf-8").splitlines()
    if lines and lines[0].startswith("# "):
        lines = lines[1:]
    return "\n".join(lines).strip()


def render(markdown: str, out: str) -> None:
    with tempfile.NamedTemporaryFile("w", suffix=".md", encoding="utf-8", delete=False) as tmp:
        tmp.write(markdown)
    try:
        subprocess.run(["swift", str(RENDER), tmp.name, str(ROOT / out)], check=True, cwd=ROOT)  # image paths are repo-relative
    finally:
        Path(tmp.name).unlink(missing_ok=True)


report = [(ROOT / "submission/01_Report.md").read_text(encoding="utf-8").strip().replace("](../docs/", "](docs/")]
for letter, title, path in APPENDICES:
    report += ["", "<!-- pagebreak -->", "", f"# Appendix {letter} — {title}", "", f"Source: `{path}`", "", body(path)]
render("\n".join(report) + "\n", "submission/01_Report.pdf")

evidence = [(ROOT / "docs/04-ai-evidence.md").read_text(encoding="utf-8").strip()]
transcripts = ROOT / "docs/08-ai-transcripts.md"
if transcripts.is_file():
    evidence += ["", "<!-- pagebreak -->", "", transcripts.read_text(encoding="utf-8").strip()]
render("\n".join(evidence) + "\n", "submission/03_AI_Evidence.pdf")
