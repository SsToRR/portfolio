"""Create a small dependency-free PowerPoint deck for the portfolio assignment."""

from __future__ import annotations

from datetime import datetime, timezone
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZIP_DEFLATED, ZipFile
import html


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "submission/05_presentation.pptx"
SLIDE_W = 12_192_000
SLIDE_H = 6_858_000


def esc(value: str) -> str:
    return html.escape(value, quote=False)


def run(text: str, size: int, color: str, bold: bool = False) -> str:
    bold_attr = ' b="1"' if bold else ""
    return (
        f'<a:r><a:rPr lang="en-US" sz="{size}"{bold_attr} dirty="0">'
        f'<a:solidFill><a:srgbClr val="{color}"/></a:solidFill>'
        '<a:latin typeface="Arial"/></a:rPr>'
        f'<a:t xml:space="preserve">{esc(text)}</a:t></a:r>'
    )


def text_shape(shape_id: int, name: str, x: int, y: int, cx: int, cy: int, paragraphs: list[str],
               size: int = 1800, color: str = "B3B7AE", bold: bool = False,
               fill: str | None = None, inset: int = 120_000, align: str = "l") -> str:
    fill_xml = f'<a:solidFill><a:srgbClr val="{fill}"/></a:solidFill>' if fill else "<a:noFill/>"
    line_xml = '<a:ln w="6350"><a:solidFill><a:srgbClr val="272A23"/></a:solidFill></a:ln>' if fill else "<a:ln><a:noFill/></a:ln>"
    rows = []
    for item in paragraphs:
        row = run(item, size, color, bold)
        rows.append(f'<a:p><a:pPr algn="{align}" marL="0" indent="0"><a:lnSpc><a:spcPct val="118000"/></a:lnSpc></a:pPr>{row}<a:endParaRPr lang="en-US" sz="{size}"/></a:p>')
    tx_body = f'<p:txBody><a:bodyPr wrap="square" anchor="t" lIns="{inset}" tIns="{inset}" rIns="{inset}" bIns="{inset}"/><a:lstStyle/>{"".join(rows)}</p:txBody>'
    return (
        f'<p:sp><p:nvSpPr><p:cNvPr id="{shape_id}" name="{esc(name)}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>'
        f'<p:spPr><a:xfrm><a:off x="{x}" y="{y}"/><a:ext cx="{cx}" cy="{cy}"/></a:xfrm>'
        f'<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>{fill_xml}{line_xml}</p:spPr>{tx_body}</p:sp>'
    )


def rect_shape(shape_id: int, name: str, x: int, y: int, cx: int, cy: int, fill: str) -> str:
    return (
        f'<p:sp><p:nvSpPr><p:cNvPr id="{shape_id}" name="{esc(name)}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>'
        f'<p:spPr><a:xfrm><a:off x="{x}" y="{y}"/><a:ext cx="{cx}" cy="{cy}"/></a:xfrm>'
        f'<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="{fill}"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr></p:sp>'
    )


def slide_xml(kicker: str, title: str, body: list[str], slide_number: int,
              callouts: list[tuple[str, str]] | None = None, cover: bool = False) -> str:
    shapes = [
        rect_shape(2, "Accent bar", 700_000, 670_000, 220_000, 35_000, "C6FF4A"),
        text_shape(3, "Kicker", 1_050_000, 595_000, 10_000_000, 370_000, [kicker.upper()], 1000, "C6FF4A", True, inset=0),
    ]
    title_y = 1_100_000 if not cover else 1_650_000
    title_h = 1_300_000 if cover else 1_050_000
    shapes.append(text_shape(4, "Slide title", 700_000, title_y, 10_800_000, title_h,
                             title.split("\n"), 4000 if cover else 3200, "F2F4EF", True, inset=0))
    if cover:
        shapes.append(text_shape(5, "Cover summary", 740_000, 3_800_000, 8_900_000, 1_100_000,
                                 body, 1900, "B3B7AE", False, inset=0))
        shapes.append(text_shape(6, "Cover date", 740_000, 5_900_000, 8_000_000, 350_000,
                                 ["Ibrayev Miras  •  Tuesday 16:00–19:00  •  5 December 2026"], 1100, "858A80", False, inset=0))
    elif callouts:
        gap = 180_000
        card_w = int((10_800_000 - 2 * gap) / 3)
        for index, (heading, copy) in enumerate(callouts):
            x = 700_000 + index * (card_w + gap)
            shape_id = 10 + index * 3
            shapes.append(rect_shape(shape_id, f"Card {index + 1}", x, 2_600_000, card_w, 2_650_000, "121510"))
            shapes.append(text_shape(shape_id + 1, f"Card {index + 1} heading", x + 100_000, 2_820_000, card_w - 200_000, 650_000,
                                     [heading], 1500, "C6FF4A", True, inset=0))
            shapes.append(text_shape(shape_id + 2, f"Card {index + 1} copy", x + 100_000, 3_520_000, card_w - 200_000, 1_500_000,
                                     [copy], 1400, "B3B7AE", False, inset=0))
    else:
        paragraphs = ["•  " + line for line in body]
        shapes.append(text_shape(5, "Slide body", 760_000, 2_350_000, 10_600_000, 3_950_000,
                                 paragraphs, 1800, "B3B7AE", False, inset=0))
    shapes.append(text_shape(99, "Footer", 700_000, 6_480_000, 9_900_000, 180_000,
                             ["MIRAS IBRAYEV  /  SOFTWARE ENGINEER"], 800, "858A80", True, inset=0))
    shapes.append(text_shape(100, "Slide number", 11_200_000, 6_480_000, 400_000, 180_000,
                             [f"{slide_number:02}"], 800, "858A80", False, inset=0, align="r"))
    return (
        '<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
        'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">'
        '<p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="0B0C0A"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>'
        '<p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'
        '<p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>'
        + "".join(shapes)
        + '</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>'
    )


slides = [
    {"kicker": "Portfolio / TSIS #01", "title": "MIRAS IBRAYEV\nFULL-STACK ENGINEER", "cover": True,
     "body": ["A portfolio drawn as a system architecture.", "Almaty, Kazakhstan  •  English / Қазақша / Русский"]},
    {"kicker": "Concept", "title": "The site is my system architecture",
     "callouts": [
         ("HOME = SERVICE GRAPH", "I am the central service. Eight numbered edges connect me to the sections; packets flow along them, nodes can be dragged, clicking opens a section."),
         ("THE REQUEST TRAVELS DOWN", "A spine carries the request through every section; contact returns 200 OK with the real time you spent reading."),
         ("EVERY EFFECT IS REAL WORK", "Real BFS on the grid with a 429 rate limiter, chaos mode with measured MTTR, an x-ray that names the real functions."),
     ]},
    {"kicker": "Evidence", "title": "Engineering work in production",
     "callouts": [
         ("ARQA CC / NOW", "Sole owner of a mobile app backend: FastAPI, OTP auth, admin panel, Interpay and Kaspi payments."),
         ("DAPMEET", "~500 users · 150 MAU · 4,000+ meetings · 9.5M+ transcript segments · 5-second batching fixed crashes · MCP server for Claude."),
         ("2GIS + SCHOOL AI", "Solo AI review platform for 27 locations, 1,400+ reviews. School face-recognition system: 1st place regional, ₸1,850,000 grant."),
     ]},
    {"kicker": "Required content", "title": "Everything TSIS asks for, in three languages",
     "body": [
         "Education: KBTU, Information Systems (2024–2028); Oskemen Bilim Innovation School for Gifted Children (2019–2024).",
         "Coursework: 24 completed courses through Spring 2026 and the current term marked in progress, shown as a SQL console.",
         "Achievements: ICPC quarterfinalist (2025), 650+ Codeforces problems, regional startup exhibition 1st place, Republican Informatics Olympiad participant.",
         "Beyond code: free Telegram teaching channel (800+ at peak), TikTok (1,300+), sport, languages. Future plans and contact with a privacy statement.",
     ]},
    {"kicker": "Development history", "title": "Iterations",
     "body": [
         "1. Requirements, privacy inventory, design and UML; first static three-language page.",
         "2. Folder-explorer redesign with WebGL grid; added school, coursework, KTL roles and interests.",
         "3. Trace redesign for originality: service-graph home, timeline, SQL coursework, BFS field.",
         "3.1 Spine, chaos mode, rate limiter, x-ray, build stamp.  3.2 First-visitor design audit: 11 fixes.",
         "3.3 Data instead of text: stack diagram, hobby icons, CEFR bars, roadmap.  Launch: Vercel, v1.0.",
         "3.4 Identity: free-throw game, skill tree with logos, role card, Arqa CC featured.",
         "3.5–3.6 Calmer: glowing hero card = role, name, one-line intro, GET /miras → 200; stack as 6 open/close categories; minimal home graph; 5th project.",
         "3.7–3.11 Ember card; three node mock-ups on the real page → label capsules /route │ Title on the wires (one column on phones).",
     ]},
    {"kicker": "Architecture", "title": "Static, dependency-free, resilient",
     "callouts": [
         ("SEPARATION", "index.html = structure + English; i18n.js = Kazakh/Russian + course data; styles.css = presentation; app.js = behaviour."),
         ("RESILIENCE", "Every JS module runs inside safe(); the page is complete without JavaScript; canvas renders only on demand."),
         ("ACCESSIBILITY", "Skip link, focus styles, keyboard tabs and timeline, aria-hidden decoration, 44px targets, reduced-motion path."),
     ]},
    {"kicker": "Challenges", "title": "What was hard",
     "callouts": [
         ("ORIGINALITY", "Being memorable without copying the site I admired: I avoided its terminal framing and all its signature details."),
         ("THREE LANGUAGES", "Every label, button, title and description needs KK/RU; official course titles stay in English."),
         ("VERIFYING AI OUTPUT", "Tests caught a click filter that silently disabled the BFS, and a runtime scan found 10 untranslated strings."),
     ]},
    {"kicker": "Quality", "title": "Tested, with limits stated",
     "body": [
         "Every acceptance criterion traced to tests; 37 structural checks pass (scripts/verify_site.py).",
         "Browser checks in Chromium, Firefox and WebKit: 3 languages, desktop and mobile, keyboard, reduced motion, blocked CDNs, no JavaScript.",
         "No forms, analytics, cookies or secrets; only the language choice is stored locally.",
         "Second-person test passed; KK/RU wording reviewed; live site checks 27/27 + 11/11.",
     ]},
    {"kicker": "Release", "title": "Launch and next steps",
     "body": [
         "Source: github.com/SsToRR/portfolio (main).",
         "Live: ibrayev-miras.vercel.app — Vercel, HTTPS, free (InfinityFree did not work for me).",
         "Released on 5 Dec 2026 (v1.0 → v1.0.8); screenshots and evidence in the report.",
         "Next improvement: a printable one-page CV generated from the same content.",
     ]},
]


def main() -> None:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    content_types = [
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">',
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
        '<Default Extension="xml" ContentType="application/xml"/>',
        '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>',
        '<Override PartName="/ppt/presProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presProps+xml"/>',
        '<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>',
        '<Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>',
        '<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>',
        '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>',
        '<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>',
    ]
    content_types.extend(f'<Override PartName="/ppt/slides/slide{i}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>' for i in range(1, len(slides) + 1))
    content_types.append('</Types>')
    presentation = (
        '<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">'
        '<p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>'
        + "".join(f'<p:sldId id="{255+i}" r:id="rId{i+1}"/>' for i in range(1, len(slides) + 1))
        + f'</p:sldIdLst><p:sldSz cx="{SLIDE_W}" cy="{SLIDE_H}" type="wide"/><p:notesSz cx="6858000" cy="9144000"/><p:defaultTextStyle/></p:presentation>'
    )
    presentation_rels = ['<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">', '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>']
    presentation_rels.extend(f'<Relationship Id="rId{i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide{i}.xml"/>' for i in range(1, len(slides) + 1))
    presentation_rels.append(f'<Relationship Id="rId{len(slides) + 2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/presProps" Target="presProps.xml"/>')
    presentation_rels.append('</Relationships>')
    master = (
        '<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">'
        '<p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld>'
        '<p:clrMap accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" bg1="lt1" bg2="lt2" folHlink="folHlink" hlink="hlink" dk1="dk1" dk2="dk2" lt1="lt1" lt2="lt2"/>'
        '<p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle/><p:bodyStyle/><p:otherStyle/></p:txStyles></p:sldMaster>'
    )
    master_rels = '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/></Relationships>'
    layout = '<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1"><p:cSld name="Blank"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>'
    layout_rels = '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/></Relationships>'
    theme = '''<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Miras Portfolio"><a:themeElements><a:clrScheme name="Portfolio"><a:dk1><a:srgbClr val="0B0C0A"/></a:dk1><a:lt1><a:srgbClr val="F2F4EF"/></a:lt1><a:dk2><a:srgbClr val="10120F"/></a:dk2><a:lt2><a:srgbClr val="B3B7AE"/></a:lt2><a:accent1><a:srgbClr val="C6FF4A"/></a:accent1><a:accent2><a:srgbClr val="858A80"/></a:accent2><a:accent3><a:srgbClr val="272A23"/></a:accent3><a:accent4><a:srgbClr val="536B2B"/></a:accent4><a:accent5><a:srgbClr val="5D6652"/></a:accent5><a:accent6><a:srgbClr val="DCE2D4"/></a:accent6><a:hlink><a:srgbClr val="C6FF4A"/></a:hlink><a:folHlink><a:srgbClr val="A9D84A"/></a:folHlink></a:clrScheme><a:fontScheme name="Portfolio"><a:majorFont><a:latin typeface="Arial"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Arial"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="Portfolio"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>'''
    root_rels = '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>'
    core = '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>Miras Ibrayev — Full-stack Engineer Portfolio</dc:title><dc:creator>Miras Ibrayev</dc:creator><dc:subject>Software Engineering Assignment</dc:subject><dcterms:created xsi:type="dcterms:W3CDTF">2026-12-04T00:00:00Z</dcterms:created></cp:coreProperties>'
    app = f'<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><Application>Microsoft PowerPoint</Application><PresentationFormat>Widescreen</PresentationFormat><Slides>{len(slides)}</Slides></Properties>'

    with ZipFile(OUTPUT, "w", compression=ZIP_DEFLATED) as archive:
        archive.writestr("[Content_Types].xml", "".join(content_types))
        archive.writestr("_rels/.rels", root_rels)
        archive.writestr("docProps/core.xml", core)
        archive.writestr("docProps/app.xml", app)
        archive.writestr("ppt/presentation.xml", presentation)
        archive.writestr("ppt/presProps.xml", '<p:presentationPr xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:clrMru/></p:presentationPr>')
        archive.writestr("ppt/_rels/presentation.xml.rels", "".join(presentation_rels))
        archive.writestr("ppt/slideMasters/slideMaster1.xml", master)
        archive.writestr("ppt/slideMasters/_rels/slideMaster1.xml.rels", master_rels)
        archive.writestr("ppt/slideLayouts/slideLayout1.xml", layout)
        archive.writestr("ppt/slideLayouts/_rels/slideLayout1.xml.rels", layout_rels)
        archive.writestr("ppt/theme/theme1.xml", theme)
        for number, content in enumerate(slides, start=1):
            archive.writestr(f"ppt/slides/slide{number}.xml", slide_xml(
                content["kicker"], content["title"], content.get("body", []), number,
                content.get("callouts"), content.get("cover", False),
            ))
            archive.writestr(
                f"ppt/slides/_rels/slide{number}.xml.rels",
                '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/></Relationships>',
            )

    with ZipFile(OUTPUT) as archive:
        for name in archive.namelist():
            if name.endswith(".xml") or name.endswith(".rels"):
                ET.fromstring(archive.read(name))
    print(f"Created and XML-validated {OUTPUT}")


if __name__ == "__main__":
    main()
