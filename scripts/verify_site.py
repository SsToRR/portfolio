"""Dependency-free structural checks for the static portfolio."""

from __future__ import annotations

import re
import unittest
from html.parser import HTMLParser
from pathlib import Path
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "dist/index.html").read_text(encoding="utf-8")
CSS = (ROOT / "dist/styles.css").read_text(encoding="utf-8")
APP = (ROOT / "dist/app.js").read_text(encoding="utf-8")
I18N = (ROOT / "dist/translations.js").read_text(encoding="utf-8")


class SiteParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.tags: list[tuple[str, dict[str, str | None]]] = []
        self.text: list[str] = []
        self.skip_depth = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.tags.append((tag, dict(attrs)))
        if tag in {"script", "style"}:
            self.skip_depth += 1

    def handle_endtag(self, tag: str) -> None:
        if tag in {"script", "style"} and self.skip_depth:
            self.skip_depth -= 1

    def handle_data(self, data: str) -> None:
        value = " ".join(data.split())
        if value and not self.skip_depth:
            self.text.append(value)


PARSER = SiteParser()
PARSER.feed(HTML)
COPY_MAP = I18N.split("  const meta =", 1)[0]
TRANSLATION_BLOCKS = dict(re.findall(r"^ {4}(kk|ru): \{\n(.*?)^ {4}\}", COPY_MAP, re.MULTILINE | re.DOTALL))
LOCALE_TRANSLATION_KEYS = {
    locale: set(re.findall(r'^\s*"(.+?)":', block, re.MULTILINE))
    for locale, block in TRANSLATION_BLOCKS.items()
}
BRAND_OR_DATA = {
    "MI", ".", "EN", "ҚАЗ", "RU", "/", "DapMeet", "Python", "FastAPI",
    "PostgreSQL", "Redis", "WebRTC", "MCP", "4,000+", "9.5M+", "~7 GB",
    "Playwright", "27", "1,400+", "REST API", "OTP", "Flutter Web", "Interpay",
    "Kaspi", "01 / ARQA CC", "02 / DAPMEET", "03 / AI + AUTOMATION", "04 / DELIVERY",
    "ICPC", "650+", "Codeforces", "C1", "miras.ibraev.10@mail.ru", "GitHub", "LinkedIn",
    "EN", "ҚАЗ", "RU", "500", "150", "MCP", "Vue", "Figma", "SQL", "JWT", "RAG",
    "OpenAI", "Claude", "Gemini", "JavaScript", "React", "Next.js", "Django",
    "Django REST Framework", "ClickHouse", "Docker", "CI/CD", "Redis", "Selenium",
    "BeautifulSoup", "Swagger/OpenAPI", "GitHub Actions", "Zoom + Teams", "Zoom", "Teams",
    "Arqa CC", "Robolabs AI Solutions", "AMORIX", "Kazakhtelecom", "BI Group", "BI Group / TOO BI Support",
    "MCP", "WebRTC", "OpenCV", "OCR", "₸1,850,000", "ICPC · 2025", "Information Systems",
    "Oskemen Bilim Innovation School for Gifted Children", "10",
    "0", "01", "02", "03", "04", "05", "+", "Ibrayev Miras", "NumPy", "CMake",
}
OFFICIAL_COURSE_TEXT = set("""MAT1245
Calculus 1
LAN1199
Foreign language (English Advanced (C1))
HUM1101
History of Kazakhstan
INFT1101
Information and Communication Technologies
MATH1203
Linear Algebra for Engineers
CSCI1103
Programming Principles I
MAT1246
Calculus 2
CSCI1102
Discrete Structures
CSE1361
ICPC ACM Programming Contest 1
HUM1141
Module of socio-political knowledge (political science, sociology, cultural studies, psychology)
CSCI1204
Programming Principles II
CSCI2105
Algorithms and Data Structures
CSCI3115
Computer Architecture
CSCI2104
Databases
PHE108
Physical education
LAN1119
Russian Language
STAT2201
Statistics
INFT2102
IT infrastructure and Computer Networks
CSCI3240
Introduction to Computer Vision
CSCI2106
Object-Oriented Programming and Design
LAN1176
Professional Kazakh Language (C2)
INFT2205
Web Development
CSCI3241
Deep Learning
INFT3107
Basics of Information Systems
LAN1188
Critical Thinking and Problem Solving
INFT4111
Cyber Security Fundamentals
INFT3106
Fundamentals of Business for Information Systems
CSCI2208
Software Engineering""".splitlines())


class PortfolioChecks(unittest.TestCase):
    def test_01_utf8_and_document_title(self) -> None:
        self.assertIn('<meta charset="utf-8"', HTML)
        self.assertIn("Miras Ibrayev — Software Engineer", HTML)

    def test_02_correct_role_and_no_full_stack_claim(self) -> None:
        self.assertIn('aria-label="Software Engineer"', HTML)
        self.assertNotRegex(HTML.lower(), r"full[ -]?stack")

    def test_03_semantic_landmarks_exist(self) -> None:
        tag_names = [tag for tag, _ in PARSER.tags]
        self.assertIn("header", tag_names)
        self.assertIn("nav", tag_names)
        self.assertIn("main", tag_names)
        self.assertIn("footer", tag_names)

    def test_04_navigation_targets_exist(self) -> None:
        ids = {attrs["id"] for _, attrs in PARSER.tags if attrs.get("id")}
        fragments = [attrs["href"][1:] for _, attrs in PARSER.tags if attrs.get("href", "").startswith("#")]
        self.assertTrue(fragments)
        self.assertEqual([], [fragment for fragment in fragments if fragment not in ids])

    def test_05_language_switcher_has_three_locales_and_pressed_state(self) -> None:
        controls = [attrs for _, attrs in PARSER.tags if attrs.get("data-language")]
        self.assertEqual({"en", "kk", "ru"}, {attrs["data-language"] for attrs in controls})
        self.assertEqual("true", next(attrs["aria-pressed"] for attrs in controls if attrs["data-language"] == "en"))
        self.assertIn("document.documentElement.lang = language", I18N)

    def test_06_all_page_copy_is_translated_or_a_proper_name(self) -> None:
        content = {value for value in PARSER.text if value not in BRAND_OR_DATA and value not in OFFICIAL_COURSE_TEXT}
        missing = {
            locale: sorted(value for value in content if value not in keys)
            for locale, keys in LOCALE_TRANSLATION_KEYS.items()
        }
        self.assertEqual({"kk": [], "ru": []}, missing, f"Untranslated text by locale: {missing}")

    def test_07_accessible_labels_have_translations(self) -> None:
        labels = [attrs["aria-label"] for _, attrs in PARSER.tags if attrs.get("aria-label")]
        self.assertTrue(labels)
        missing = {
            locale: sorted({label for label in labels if label not in keys})
            for locale, keys in LOCALE_TRANSLATION_KEYS.items()
        }
        self.assertEqual({"kk": [], "ru": []}, missing, f"Untranslated aria-label values: {missing}")

    def test_08_breakpoints_cover_mobile_tablet_and_desktop(self) -> None:
        for breakpoint in (390, 740, 1020):
            self.assertIn(f"max-width: {breakpoint}px", CSS)
        self.assertIn("min-width: 320px", CSS)

    def test_09_motion_and_keyboard_accessibility(self) -> None:
        self.assertIn("prefers-reduced-motion: reduce", CSS)
        self.assertIn("prefers-reduced-motion: reduce", APP)
        self.assertIn(":focus-visible", CSS)
        self.assertIn('href="#main"', HTML)
        self.assertIn("[data-reveal].will-reveal { opacity: 1; transform: none; }", CSS)

    def test_10_email_copy_has_fallback_and_announced_status(self) -> None:
        self.assertIn('data-copy-email="miras.ibraev.10@mail.ru"', HTML)
        self.assertIn('id="copy-email-status"', HTML)
        self.assertIn('role="status"', HTML)
        self.assertIn('document.execCommand("copy")', APP)

    def test_11_external_profile_links_use_safe_rel(self) -> None:
        external = [attrs for tag, attrs in PARSER.tags if tag == "a" and attrs.get("href", "").startswith("https://")]
        self.assertEqual(2, len(external))
        for attrs in external:
            self.assertEqual("_blank", attrs.get("target"))
            self.assertIn("noopener", attrs.get("rel", ""))
            self.assertIn("noreferrer", attrs.get("rel", ""))

    def test_12_project_disclosures_and_flow_are_keyboard_controls(self) -> None:
        tag_names = [tag for tag, _ in PARSER.tags]
        self.assertGreaterEqual(tag_names.count("details"), 3)
        self.assertIn("data-dapmeet-flow", HTML)
        self.assertIn('aria-pressed="false"', HTML)
        self.assertIn('addEventListener("click"', APP)

    def test_13_cursor_grid_has_motion_and_power_fallbacks(self) -> None:
        self.assertIn('getContext("webgl"', APP)
        self.assertIn('powerPreference: "low-power"', APP)
        self.assertIn("u_pointer", APP)
        self.assertIn("activeTarget = 1", APP)

    def test_14_privacy_copy_matches_actual_static_behavior(self) -> None:
        self.assertIn("Privacy &amp; assets.", HTML)
        self.assertIn("localStorage.setItem", I18N)
        self.assertNotIn("google-analytics", HTML.lower())
        self.assertNotIn("<form", HTML.lower())

    def test_15_no_server_secrets_or_unverified_personal_bio_fields(self) -> None:
        self.assertNotRegex(HTML + APP + I18N, r"(?i)(api[_-]?key|secret|password)\s*[:=]")
        self.assertNotRegex(HTML, r"(?i)(high school|hobbies|completed courses):")

    def test_16_current_role_and_experience_match_cv(self) -> None:
        self.assertIn("Software Engineer · Arqa CC", HTML)
        self.assertIn("Oct 2026 — Present", HTML)
        for employer in ("Robolabs AI Solutions", "AMORIX", "Kazakhtelecom", "BI Group / TOO BI Support"):
            self.assertIn(employer, HTML)
        self.assertIn('id="career-school-safety"', HTML)
        self.assertIn('id="career-olympiad-coach"', HTML)
        self.assertIn("Sep 2023 — May 2024 · 9 months", HTML)
        self.assertIn("Sep 2022 — May 2023 · 9 months", HTML)
        self.assertIn("1,850,000 in investment", HTML)

    def test_17_project_outcomes_and_applied_learning_are_present(self) -> None:
        for evidence in ("4,000+", "9.5M+", "27", "1,400+", "₸1,850,000"):
            self.assertIn(evidence, HTML)
        self.assertIn('id="learning"', HTML)
        self.assertIn("API design and data modeling", HTML)

    def test_18_education_and_achievement_evidence_are_present(self) -> None:
        self.assertIn("Kazakh-British Technical University", HTML)
        self.assertIn("Information Systems · Bachelor’s degree · 2024–2028", HTML)
        self.assertIn("Oskemen Bilim Innovation School for Gifted Children", HTML)
        self.assertIn("Secondary education · Sep 2019 — May 2024", HTML)
        self.assertIn("ICPC", HTML)
        self.assertIn("Codeforces", HTML)
        self.assertIn("Republican Informatics Olympiad · Grade 10", HTML)

    def test_19_language_preference_failure_is_non_blocking(self) -> None:
        self.assertIn("try { window.localStorage.setItem", I18N)
        self.assertIn("catch {}", I18N)
        self.assertIn('|| "en"', I18N)

    def test_20_page_content_and_interaction_sources_are_separated(self) -> None:
        self.assertIn('href="styles.css?v=15"', HTML)
        self.assertIn('src="translations.js?v=5"', HTML)
        self.assertIn('src="app.js?v=11"', HTML)

    def test_21_webgl_animation_stops_when_idle_or_hero_is_hidden(self) -> None:
        self.assertIn("const stillAnimating", APP)
        self.assertIn("let heroVisible = true", APP)
        self.assertIn("if (!heroVisible) return", APP)

    def test_22_observer_apis_are_guarded_and_resize_fallback_exists(self) -> None:
        self.assertIn('if ("ResizeObserver" in window)', APP)
        self.assertIn('if (heroSection && "IntersectionObserver" in window)', APP)
        self.assertIn('window.addEventListener("resize"', APP)
        self.assertIn('window.addEventListener("scroll", revealVisibleItems', APP)

    def test_23_skip_link_can_move_focus_to_main(self) -> None:
        self.assertIn('href="#main"', HTML)
        self.assertIn('<main id="main" class="portfolio-explorer" data-portfolio-explorer tabindex="-1">', HTML)

    def test_24_small_screen_controls_meet_touch_target_minimum(self) -> None:
        self.assertIn(".language-control button { min-width: 44px; min-height: 44px", CSS)
        self.assertIn(".social-links a { min-height: 44px", CSS)
        self.assertIn(".site-footer > a:last-child { min-height: 44px", CSS)

    def test_25_css_grid_remains_when_webgl_is_unavailable(self) -> None:
        self.assertIn("background-image: linear-gradient", CSS)
        self.assertIn("background-size: 48px 48px", CSS)

    def test_26_assignment_deliverables_and_upload_archives_are_valid(self) -> None:
        submission = ROOT / "submission"
        for name in ("01_Report.pdf", "03_AI_Evidence.pdf"):
            self.assertTrue((submission / name).read_bytes().startswith(b"%PDF-"))
        self.assertTrue((submission / "04_Demo.txt").is_file())
        with ZipFile(submission / "portfolio-static-upload.zip") as archive:
            self.assertEqual({"index.html", "styles.css", "app.js", "translations.js", "favicon.svg"}, set(archive.namelist()))
        with ZipFile(submission / "05_Presentation.pptx") as archive:
            slides = [name for name in archive.namelist() if re.fullmatch(r"ppt/slides/slide\d+\.xml", name)]
            self.assertEqual(9, len(slides))

    def test_27_ai_evidence_has_sixteen_interactions_and_decision_log(self) -> None:
        evidence = (ROOT / "docs/04-ai-evidence.md").read_text(encoding="utf-8")
        for number in range(1, 17):
            self.assertIn(f"AI-{number:02}", evidence)
        for decision in ("### Accepted", "### Corrected", "### Rejected or withheld", "Independent AI source review"):
            self.assertIn(decision, evidence)

    def test_28_completed_and_current_coursework_are_distinguished(self) -> None:
        self.assertEqual(4, HTML.count('class="coursework-term"'))
        self.assertEqual(30, HTML.count("<li><code>"))
        self.assertIn("Completed through Spring 2026", HTML)
        self.assertIn("2026–2027 (Fall) · In progress", HTML)
        for course in ("Algorithms and Data Structures", "Databases", "Introduction to Computer Vision", "Deep Learning"):
            self.assertIn(course, HTML)

    def test_29_community_interests_and_future_focus_are_present(self) -> None:
        for evidence in (
            "800+ subscribers at its peak", "1,300 followers", "Basketball, snowboarding, volleyball",
            "MMA", "system design", "Backend · AI · system design",
        ):
            self.assertIn(evidence, HTML)

    def test_30_folder_explorer_links_to_real_views_and_deep_items(self) -> None:
        self.assertIn('data-portfolio-explorer', HTML)
        self.assertIn('aria-label="Portfolio folders"', HTML)
        self.assertIn('data-folder-breadcrumb', HTML)
        self.assertIn('activateFolder(link, { updateHistory: true })', APP)
        self.assertIn('window.addEventListener("popstate"', APP)
        for section in ("top", "work", "experience", "learning", "about", "contact"):
            self.assertIn(f'data-folder-view="{section}"', HTML)
        for anchor in ("project-dapmeet", "project-2gis", "career-school-safety", "career-olympiad-coach", "education-block", "coursework-block", "algorithm-garden", "skills-panel", "beyond-section"):
            self.assertIn(f'data-folder-anchor="{anchor}"', HTML)

    def test_31_project_diagrams_show_cv_backed_pipeline_steps(self) -> None:
        self.assertIn('class="data-river"', HTML)
        self.assertIn('data-flow-copy', HTML)
        self.assertIn('data-review-wall', HTML)
        for stage in ("collect", "process", "store"):
            self.assertIn(f'data-review-stage="{stage}"', HTML)
        self.assertIn("Playwright automated review processing across 27 business locations.", APP)
        self.assertIn("Redis workers handled review-processing jobs in the AI workflow.", APP)

    def test_32_algorithm_garden_runs_breadth_first_search(self) -> None:
        self.assertIn('data-algorithm-garden', HTML)
        self.assertIn('data-garden-run', HTML)
        self.assertIn('data-garden-reset', HTML)
        self.assertIn("const findPath = () =>", APP)
        self.assertIn("const queue = [start]", APP)
        self.assertIn("const parent = new Map([[start, null]])", APP)
        self.assertIn("reducedMotion.matches ? 0 : 18", APP)

    def test_33_pixel_typography_and_language_transition_are_available(self) -> None:
        self.assertIn("https://cdn.prtner.ai/1.1.0/medeo.css", HTML)
        self.assertIn('--pixel-font: "Medeo Pixel"', CSS)
        self.assertIn('font-variation-settings: "ELSH" 1', CSS)
        self.assertNotIn("Tiny5", HTML + CSS)
        self.assertIn("IBM Plex Mono remains on", (ROOT / "README.md").read_text(encoding="utf-8"))
        self.assertIn("body.is-language-shifting::after", CSS)
        self.assertIn("is-language-shifting", I18N)

    def test_34_added_ui_copy_has_kazakh_and_russian_translations(self) -> None:
        for phrase in (
            "Algorithm garden", "Breadth-first search", "Run search", "Review workflow",
            "Portfolio folders", "Browse folders", "About me", "Learning lab",
            "School safety AI", "Programming Olympiad Coach",
        ):
            self.assertEqual(2, I18N.count(f'"{phrase}":'))

    def test_35_long_pixel_headlines_scale_for_kazakh_and_russian(self) -> None:
        self.assertIn('html[lang="kk"] h1 { font-size: clamp(2.65rem, 4.6vw, 4.5rem); }', CSS)
        self.assertIn('html[lang="ru"] h1 { font-size: clamp(2.6rem, 4.4vw, 4.35rem); }', CSS)
        self.assertIn('html[lang="kk"] h1 { font-size: clamp(1.9rem, 9.1vw, 3rem); }', CSS)
        self.assertIn('html[lang="ru"] h1 { font-size: clamp(1.9rem, 8.9vw, 2.9rem); }', CSS)


if __name__ == "__main__":
    unittest.main(verbosity=2)
