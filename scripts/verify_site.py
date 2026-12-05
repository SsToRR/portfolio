"""Dependency-free structural checks for the "Trace" static portfolio (iteration 3).

Run:  python3 scripts/verify_site.py
Browser checks (optional, needs Playwright + Chrome): python3 scripts/browser_check.py
"""

from __future__ import annotations

import re
import unittest
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
HTML = (DIST / "index.html").read_text(encoding="utf-8")
CSS = (DIST / "styles.css").read_text(encoding="utf-8")
APP = (DIST / "app.js").read_text(encoding="utf-8")
I18N = (DIST / "i18n.js").read_text(encoding="utf-8")


class SiteParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.tags: list[tuple[str, dict[str, str | None]]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.tags.append((tag, dict(attrs)))


PARSER = SiteParser()
PARSER.feed(HTML)
TAGS = PARSER.tags


def dict_keys(locale: str) -> set[str]:
    block = re.search(rf"const {locale} = \{{(.*?)\n  \}};", I18N, re.S)
    assert block, f"missing {locale} dictionary"
    return set(re.findall(r'^\s*"([^"]+)":', block.group(1), re.M))


HTML_KEYS = {a["data-i18n"] for _, a in TAGS if a.get("data-i18n")}
ATTR_KEYS = {a["data-i18n-attr"].split(":", 1)[1] for _, a in TAGS if a.get("data-i18n-attr")}


class TraceSiteChecks(unittest.TestCase):
    # --- Document & semantics -------------------------------------------
    def test_01_utf8_lang_and_title(self) -> None:
        self.assertIn('<meta charset="utf-8"', HTML)
        self.assertIn('<html lang="en"', HTML)
        self.assertIn("<title", HTML)
        self.assertIn('name="description"', HTML)

    def test_02_semantic_landmarks(self) -> None:
        names = [t for t, _ in TAGS]
        for landmark in ("header", "nav", "main", "footer", "section", "h1"):
            self.assertIn(landmark, names)
        self.assertEqual(1, names.count("h1"))

    def test_03_every_fragment_link_has_a_target(self) -> None:
        ids = {a["id"] for _, a in TAGS if a.get("id")}
        frags = [a["href"][1:] for _, a in TAGS if (a.get("href") or "").startswith("#")]
        self.assertTrue(frags)
        self.assertEqual([], [f for f in frags if f not in ids])

    def test_04_required_tsis_sections_exist(self) -> None:
        for sid in ("top", "about", "work", "experience", "education", "achievements", "beyond", "next", "contact"):
            self.assertIn(f'id="{sid}"', HTML)

    # --- Three-language experience ---------------------------------------
    def test_05_language_switcher_offers_kk_ru_en(self) -> None:
        langs = {a["data-lang"] for _, a in TAGS if a.get("data-lang")}
        self.assertEqual({"en", "kk", "ru"}, langs)
        self.assertIn("doc.lang = lang", APP)

    def test_06_every_text_key_is_translated_to_kazakh_and_russian(self) -> None:
        for locale in ("kk", "ru"):
            missing = sorted((HTML_KEYS | ATTR_KEYS) - dict_keys(locale))
            self.assertEqual([], missing, f"{locale} missing keys")

    def test_07_runtime_ui_strings_exist_in_all_locales(self) -> None:
        for key in ("toast.copied", "toast.fail", "courses.code", "courses.title", "courses.rows", "courses.now", "courses.note"):
            self.assertEqual(3, I18N.count(f'"{key}":'), key)

    def test_08_language_choice_persists_and_fails_gracefully(self) -> None:
        self.assertIn("localStorage.setItem(STORE_KEY, lang)", APP)
        self.assertIn("catch (_)", APP)
        self.assertIn('get("lang")', APP)  # ?lang= deep links

    def test_09_title_and_description_are_localised(self) -> None:
        self.assertIn('data-i18n="meta.title"', HTML)
        self.assertIn('data-i18n-attr="content:meta.description"', HTML)

    # --- Content truthfulness (CV-backed) ---------------------------------
    def test_10_experience_matches_cv(self) -> None:
        for org in ("Arqa CC", "AMORIX", "Robolabs AI Solutions", "Kazakhtelecom", "BI Group"):
            self.assertIn(org, HTML)
        for start, end in (("2026-10", "now"), ("2026-04", "2026-10"), ("2025-11", "2026-01"), ("2025-06", "2025-08"), ("2023-09", "2024-05"), ("2022-09", "2023-05")):
            self.assertIn(f'data-start="{start}" data-end="{end}"', HTML)

    def test_11_project_metrics_match_cv(self) -> None:
        for metric in ("4,000+", "9.5M+", "~7 GB", "27", "1,400+", "₸1,850,000", "650"):
            self.assertIn(metric, HTML)

    def test_12_education_and_coursework(self) -> None:
        self.assertIn("Kazakh-British Technical University", HTML)
        self.assertIn("Oskemen Bilim Innovation School for Gifted Children", HTML)
        self.assertEqual(5, I18N.count('{ term: "'))
        self.assertEqual(1, I18N.count("current: true"))
        for course in ("Algorithms and Data Structures", "Databases", "Software Engineering", "Deep Learning"):
            self.assertIn(course, I18N)

    # --- Accessibility -----------------------------------------------------
    def test_13_skip_link_focus_and_reduced_motion(self) -> None:
        self.assertIn('href="#main"', HTML)
        self.assertIn('<main id="main" tabindex="-1">', HTML)
        self.assertIn(":focus-visible", CSS)
        self.assertIn("prefers-reduced-motion: reduce", CSS)
        self.assertIn("prefers-reduced-motion: reduce", APP)

    def test_14_decorative_layers_are_hidden_from_assistive_tech(self) -> None:
        for marker in ('class="field" id="field" aria-hidden="true"', 'class="cursor" aria-hidden="true"', 'class="grain" aria-hidden="true"'):
            self.assertIn(marker, HTML)

    def test_15_interactive_widgets_are_keyboard_operable(self) -> None:
        self.assertIn('setAttribute("role", "tab")', APP)
        self.assertIn("ArrowRight", APP)
        self.assertIn("ArrowDown", APP)
        self.assertIn("aria-pressed", HTML)
        self.assertIn('aria-expanded="false" aria-controls="trace"', HTML)
        self.assertIn('e.key === "Escape"', APP)

    def test_16_touch_targets_and_custom_cursor_only_for_fine_pointers(self) -> None:
        self.assertIn("min-height: 44px", CSS)
        self.assertIn("(hover: hover) and (pointer: fine)", APP)

    def test_17_hero_name_keeps_accessible_label_when_split(self) -> None:
        self.assertIn('nameEl.setAttribute("aria-label", text)', APP)
        self.assertIn('w.setAttribute("aria-hidden", "true")', APP)

    # --- Security & privacy -----------------------------------------------
    def test_18_external_links_use_safe_rel(self) -> None:
        ext = [a for t, a in TAGS if t == "a" and (a.get("href") or "").startswith("https://")]
        self.assertEqual(2, len(ext))
        for a in ext:
            self.assertIn("noopener", a.get("rel", ""))
            self.assertIn("noreferrer", a.get("rel", ""))

    def test_19_no_forms_trackers_secrets_or_private_data(self) -> None:
        blob = (HTML + APP + I18N).lower()
        for banned in ("<form", "google-analytics", "gtag(", "metrika", "innerhtml"):
            self.assertNotIn(banned, blob.replace("яндекс метрика", ""))
        self.assertNotRegex(HTML + APP + I18N, r"(?i)(api[_-]?key|secret|password)\s*[:=]")
        self.assertNotRegex(HTML, r"\+7[\s\d-]{9,}")  # no phone number

    def test_20_privacy_statement_present(self) -> None:
        self.assertIn('data-i18n="privacy.body"', HTML)
        self.assertIn("localStorage", HTML)

    # --- Robustness ---------------------------------------------------------
    def test_21_modules_fail_independently(self) -> None:
        self.assertGreaterEqual(APP.count('safe("'), 10)
        self.assertIn("no-js", HTML)
        self.assertIn(".no-js .reveal", CSS)

    def test_22_canvas_renders_on_demand(self) -> None:
        self.assertIn("function kick()", APP)
        self.assertIn("if (waveActive || now - lastMove < 600) kick();", APP)

    def test_23_bfs_is_a_real_breadth_first_search(self) -> None:
        self.assertIn("const bfs = (sx, sy)", APP)
        self.assertIn("while (head < tail)", APP)

    def test_24_responsive_breakpoints(self) -> None:
        for bp in (1180, 900, 640):
            self.assertIn(f"max-width: {bp}px", CSS)

    def test_25_assets_referenced_exist(self) -> None:
        for ref in ("styles.css", "i18n.js", "app.js", "favicon.svg"):
            self.assertIn(ref, HTML)
            self.assertTrue((DIST / ref).is_file(), ref)

    # --- Iteration 3.1: chaos, rate limiter, x-ray, spine, build stamp -----
    def test_26_bfs_click_filter_does_not_swallow_main(self) -> None:
        # main has tabindex=-1 for the skip link; a bare [tabindex] filter blocked every BFS click.
        self.assertIn("[tabindex]:not(#main)", APP)

    def test_27_rate_limiter_and_chaos_mode(self) -> None:
        self.assertIn("const WINDOW = 4000, LIMIT = 5, PENALTY = 5000;", APP)
        self.assertIn("data-req-status", HTML)  # the hero card answers 429 while throttled
        self.assertIn('safe("chaos", initChaos)', APP)
        self.assertIn("data-chaos", HTML)
        self.assertIn('role="status" aria-live="polite"', HTML)
        for key in ("chaos.down", "chaos.reroute", "chaos.ok", "chaos.click", "rate.limit", "xray.on", "xray.off"):
            self.assertEqual(3, I18N.count(f'"{key}":'), key)

    def test_28_xray_maps_components_to_real_functions(self) -> None:
        srcs = re.findall(r'data-src="([^"]+)"', HTML)
        self.assertGreaterEqual(len(srcs), 12)
        for src in srcs:
            for fn in re.findall(r"app\.js › (\w+)", src):
                self.assertRegex(APP, rf"function {fn}\(", f"x-ray points at missing function {fn}")
        self.assertIn('aria-keyshortcuts="x"', HTML)

    def test_29_spine_and_trace_hidden_on_hero(self) -> None:
        self.assertIn('class="spine" aria-hidden="true"', HTML)
        self.assertIn('safe("spine", initSpine)', APP)
        self.assertIn(".at-hero .trace", CSS)

    def test_30_build_stamp_placeholder_and_no_tilt(self) -> None:
        self.assertEqual(1, HTML.count('<code class="build" data-build>dev</code>'))
        pkg = (ROOT / "scripts/package_site.py").read_text(encoding="utf-8")
        self.assertIn("rev-parse", pkg)
        self.assertNotIn("rotateX", APP)
    # --- Iteration 3.2: design audit (docs/07-design-audit.md) -------------
    def test_31_topbar_backdrop_and_chaos_above_the_fold(self) -> None:
        self.assertIn(".scrolled .topbar", CSS)
        self.assertIn('doc.classList.toggle("scrolled"', APP)
        top = HTML.split('<div class="hero-top">', 1)[1].split("</div>", 1)[0]
        self.assertIn("data-chaos", top)

    def test_32_touch_hint_and_calmer_cards(self) -> None:
        self.assertNotIn('data-i18n="hero.hint', HTML)  # hero hint removed in 3.3 (owner request)
        self.assertNotIn('class="chips', HTML)
        self.assertNotIn("max-height: 0; opacity: 0", CSS)  # headers no longer hover-only
        self.assertIn("flex-wrap: nowrap", CSS)

    def test_33_rail_headlines_and_orange_discipline(self) -> None:
        self.assertIn("--rail-w: 56px", CSS)
        self.assertIn("font-size: clamp(30px, 3.7vw, 52px)", CSS)
        self.assertNotIn(".resp dt { color: var(--acc)", CSS)
        self.assertNotIn('class="pid"', HTML)

    # --- Iteration 3.3: sections show data instead of text rows -----------
    def test_35_sections_visualise_real_data(self) -> None:
        # /about: the stack as a skill tree (3.4): one root, every other node names a real parent
        self.assertEqual(1, HTML.count('class="tnode troot"'))
        parents = re.findall(r'data-parent="([a-z0-9]+)"', HTML)
        ids = set(re.findall(r'data-tid="([a-z0-9]+)"', HTML))
        self.assertGreaterEqual(len(parents), 15)
        self.assertTrue(set(parents) <= ids)
        # /work: every description sits behind a native <details> (works without JS)
        self.assertEqual(5, HTML.count('<details class="ep-more">'))
        # /beyond: real numbers, six hobby icons, CEFR levels from the CV
        for n in ('data-count="800"', 'data-count="1300"'):
            self.assertIn(n, HTML)
        self.assertEqual(6, HTML.count('<li class="hobby '))
        self.assertNotIn('class="cefr', HTML)  # languages block removed in 3.5 (owner request)
        # /next: three stops, the milestone is the real graduation year
        self.assertEqual(3, HTML.count('<li class="stop'))
        self.assertIn('<span class="stop-when mono">2028</span>', HTML)
        self.assertNotIn('class="procs', HTML)
        self.assertNotIn('class="queue', HTML)

    # --- Iteration 3.4: player card + free-throw mini-game ------------------
    def test_36_player_card_and_hoop_game(self) -> None:
        self.assertNotIn('hero.p1', HTML)  # 3.6: card is name, role and request line only
        self.assertIn('data-req-status', HTML)
        self.assertEqual(6, HTML.count('class="tnode tcat"'))  # stack grouped into six categories
        self.assertEqual(6, HTML.count('class="ic chev"'))  # each category opens and closes
        self.assertIn('aria-expanded', APP)
        self.assertNotIn('class="g-type"', HTML)  # 3.10: minimal graph, labels only
        self.assertEqual(8, HTML.count('class="g-head mono"'))
        self.assertIn('<dialog class="hoop" id="hoop"', HTML)
        self.assertIn('aria-haspopup="dialog"', HTML)
        self.assertIn('safe("hoop", initHoop)', APP)
        for key in ("hoop.ready", "hoop.swish", "hoop.bucket", "hoop.rimout", "hoop.airball"):
            self.assertEqual(3, I18N.count(f'"{key}":'), key)
        self.assertIn("free-throw streak", HTML)  # privacy text names the second localStorage value
        self.assertIn("--display:", CSS)

    def test_34_request_completed_uses_real_time(self) -> None:
        self.assertIn('id="reqDone"', HTML)
        self.assertIn("doneMs = performance.now()", APP)
        for key in ("done", "t.min", "t.sec"):
            self.assertEqual(3, I18N.count(f'"{key}":'), key)

    # --- Iteration 3.11: section nodes are label capsules -------------------
    def test_37_graph_nodes_are_label_capsules(self) -> None:
        self.assertEqual(8, HTML.count('<a class="g-node'))
        self.assertEqual(8, HTML.count('class="g-head mono">/'))  # route segment stays code, English in every language
        self.assertIn("Iteration 3.11: label capsules", CSS)
        self.assertIn("border-radius: 999px; overflow: hidden;", CSS)
        self.assertIn(".no-js .graph { margin-right:", CSS)  # rail never covers a capsule without JS
        self.assertIn("one trunk wire runs down the left gutter", APP)  # phone routing


if __name__ == "__main__":
    unittest.main(verbosity=2)
