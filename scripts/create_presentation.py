"""Create a small dependency-free PowerPoint deck for the portfolio assignment."""

from __future__ import annotations

from datetime import datetime, timezone
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZIP_DEFLATED, ZipFile
import html


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "submission/05_Presentation.pptx"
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
                                 ["Assignment portfolio  •  3 December 2026"], 1100, "858A80", False, inset=0))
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
    {"kicker": "Portfolio / Assignment", "title": "MIRAS IBRAYEV\nSOFTWARE ENGINEER", "cover": True,
     "body": ["Production backend systems, real-time data, AI automation, and mobile payments.", "Almaty, Kazakhstan  •  English / Қазақша / Русский"]},
    {"kicker": "Role + evidence", "title": "Engineering work in production",
     "callouts": [
         ("ARQA CC / CURRENT", "Software Engineer since Oct 2026. Mobile backend, FastAPI, OTP, admin tools, Interpay and Kaspi."),
         ("DAPMEET / SCALE", "500 users · 150 MAU · 4,000+ meetings · 9.5M+ transcript segments · ~7 GB."),
         ("2GIS / AUTOMATION", "Independently built AI review automation used across 27 locations and 1,400+ reviews."),
     ]},
    {"kicker": "Education + coursework", "title": "Learning across school and production",
     "body": [
         "Experience: Robolabs AI Solutions · AMORIX · Kazakhtelecom · BI Group / TOO BI Support; two KTL roles from my screenshot.",
         "KTL: school-safety AI project and programming Olympiad coaching, nine months each.",
         "Education: Oskemen Bilim Innovation School (2019–2024); KBTU BSc Information Systems (2024–2028).",
         "24 university courses completed through Spring 2026. Highlights include algorithms, databases, computer vision, object-oriented programming, and web development.",
         "Fall 2026 courses are labeled in progress. ICPC quarterfinalist (2025); Republican Informatics Olympiad participant (Grade 10); 650+ Codeforces solutions; regional startup exhibition first place and ₸1,850,000 grant.",
     ]},
    {"kicker": "Community + direction", "title": "Teaching, creating, and building depth",
     "callouts": [
         ("TEACHING", "Taught programming, algorithms, and data structures through a free Telegram channel. It reached 800+ subscribers at its peak."),
         ("CREATOR", "TikTok account with more than 1,300 followers."),
         ("INTERESTS + FUTURE", "Basketball, snowboarding, volleyball, vibe coding, MMA, and gym training. Future focus: backend, AI, and system design."),
     ]},
    {"kicker": "Design + interaction", "title": "A portfolio organized like a file system",
     "callouts": [
         ("FOLDER EXPLORER", "A left-hand folder tree opens one content view on the right. Nested folders lead directly to projects, roles, and profile sections."),
         ("RESPONSIVE + ACCESSIBLE", "Desktop keeps the tree in view. On phones it becomes a compact folder drawer with keyboard support and reduced-motion transitions."),
         ("TECHNICAL STORY", "The hero keeps its cursor grid and decrypting title; DapMeet, 2GIS, and BFS retain their interactive engineering details."),
     ]},
    {"kicker": "Development history", "title": "Development milestones",
     "body": [
         "1. I reviewed the assignment and CV, separated verified facts from missing details, and asked for the missing profile information.",
         "2. I mapped requirements, user stories, privacy decisions, wireframes, architecture, and the two-iteration backlog.",
         "3. I implemented the static portfolio, three locales, project evidence, coursework, community details, and hero interactions.",
         "4. I redesigned the information architecture as a Finder-style folder tree and added two screenshot-backed KTL experiences.",
         "5. I updated source checks and the assignment documents. The latest layout still needs a visual browser check.",
         "6. I pushed the source to GitHub. The assessed InfinityFree launch and teacher checkpoint reviews still need completion.",
     ]},
    {"kicker": "Challenges + decisions", "title": "Accuracy, motion, and evidence boundaries",
     "callouts": [
         ("MISSING CV DETAILS", "I supplied school, course, interest, teaching, and future-plan details separately. I omitted GPA and never invented profile URLs."),
         ("MOTION + ACCESS", "I kept the grid decorative, added reduced-motion behavior, paused idle rendering, improved focus, and raised touch-target sizes."),
         ("VERIFICATION + HOSTING", "Earlier Chrome checks apply to the previous layout. Browser access is unavailable for this redesign, so its desktop/mobile rendering and folder switching need visual review; InfinityFree HTTPS and teacher review remain pending."),
     ]},
    {"kicker": "Quality + privacy", "title": "Checked, documented, and honest about limits",
     "body": [
         "The updated structural suite checks folder links, translation coverage, career evidence, and responsive rules. Earlier Chrome checks apply to the previous layout, not this explorer.",
         "Independent review prompted fixes to idle rendering, 44px touch targets, skip-link focus, and ResizeObserver fallback.",
         "No analytics, contact form, backend, credentials, or unnecessary personal identifiers. Language preference is local to the visitor’s browser.",
         "The owner reports successful usability testing and good Kazakh/Russian copy; detailed notes were not retained. The current folder explorer needs visual desktop/mobile review; keyboard-only, tablet, Safari/Firefox, reduced-motion runtime, and public URL remain pending.",
     ]},
    {"kicker": "Release + next steps", "title": "GitHub updated; deployments need follow-up",
     "body": [
         "Source repository: github.com/SsToRR/portfolio (main branch), with the updated site and assignment files.",
         "The owner-only preview at miras-ibrayev-software-engineer.yellowbox4096.chatgpt.site still shows the previous release. Automatic approval review rejected copying source to its separate Sites artifact repository; explicit authorization is needed to refresh it.",
         "Assignment host: InfinityFree free subdomain over HTTPS. No account or selected subdomain was available; no public URL is claimed.",
         "To complete: set up InfinityFree, upload the static archive, test public routes, collect screenshots, and get teacher checkpoint feedback.",
         "TikTok and Telegram appear as text because no public profile URLs or handles were provided.",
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
    core = '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>Miras Ibrayev — Software Engineer Portfolio</dc:title><dc:creator>Miras Ibrayev</dc:creator><dc:subject>Software Engineering Assignment</dc:subject><dcterms:created xsi:type="dcterms:W3CDTF">2026-12-03T00:00:00Z</dcterms:created></cp:coreProperties>'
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
