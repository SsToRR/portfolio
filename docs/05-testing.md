# Test plan, traceability and results

**Current release under test:** iteration 3.11 ("Trace", `v1.0.8`), 5 December 2026 (Asia/Almaty).
**Who ran the tests:** Claude Code (Opus 5.5), driving Chrome, Firefox and WebKit through Playwright; results checked by Miras.
**Commands:**
- `python3 scripts/verify_site.py`: 37 structural checks (V-01 … V-37)
- `python3 scripts/browser_check.py`: 3 languages × desktop/mobile
- `python3 scripts/browser_extra_check.py`: keyboard, reduced motion, copy, error handling, cross-browser (T3-26 … T3-33)
- `python3 scripts/browser_nodes_check.py [url]`: home-page capsules (T3-71 … T3-78), screenshots to `docs/screenshots/3.11-*.png`
- `python3 scripts/live_check.py https://ibrayev-miras.vercel.app/ docs/screenshots`: deployed-site checks and launch screenshots (AC-13)

**Summary:** 37/37 structural checks pass; every executed browser check passes, locally and on the public HTTPS URL https://ibrayev-miras.vercel.app/ (AC-13, T3-42 … T3-44).

## Acceptance-criteria traceability

Every acceptance criterion from `docs/01-requirements-and-backlog.md` maps to at least one executed test. V-xx = `verify_site.py` test number; T3-xx = browser test listed below.

| AC | Requirement(s) | Tests | Result |
|---|---|---|---|
| AC-01 First screen shows name, role, summary, links to every section | FR-01, FR-06, NFR-09 | V-01, V-04, V-17, T3-08, T3-09, T3-21 | Pass |
| AC-02 Four projects with description, pipeline, CV numbers without hover | FR-02 | V-11, V-32, T3-06, T3-22 | Pass |
| AC-03 Arqa CC current; exactly one role card by click or arrow key | FR-03 | V-10, T3-05, T3-27b, `browser_check` | Pass |
| AC-04 Language switch updates content, title, description, labels, lang; persists | FR-05, NFR-07 | V-05, V-06, V-07, V-08, V-09, T3-03, T3-04, T3-15, T3-24, T3-34 | Pass |
| AC-05 `?lang=` deep links | FR-05 | V-08, T3-03, `browser_check` | Pass |
| AC-06 Semester tabs by click or arrows; Fall 2026 in progress | FR-04 | V-12, V-15, T3-27 | Pass |
| AC-07 390px: no overflow; Menu opens and closes with Escape | NFR-01, FR-06 | V-24, T3-02, T3-09, T3-25, T3-28, T3-33 | Pass |
| AC-08 Reduced motion: no packets or custom cursor, all content visible | NFR-03 | V-13, V-16, T3-29 | Pass |
| AC-09 Copy email with localised feedback; safe external links; no form | FR-09, NFR-06 | V-18, V-19, T3-30 | Pass |
| AC-10 X-ray labels components with real functions | FR-10 | V-28, T3-17 | Pass |
| AC-11 Packaged footer shows the commit hash | FR-11 | V-30, T3-35 | Pass |
| AC-12 Privacy note accurate; no phone, address, grades or documents | FR-09, NFR-06 | V-19, V-20 | Pass |
| AC-13 Public HTTPS URL (Vercel): all languages, sections and assets load | NFR-08 | T3-42, T3-43, T3-44 | Pass |
| AC-14 Readable when font CDNs fail or JavaScript is off | NFR-05, FR-10 | V-21, T3-31, T3-32 | Pass |
| Compatibility across engines | NFR-10 | T3-33 (Chromium, Firefox, WebKit) | Pass |
| Maintainability: separated content, style and behaviour | NFR-04 | V-21, V-25 | Pass |

Coverage of the test areas named in the assignment: navigation (V-03, T3-08, T3-26, T3-28); three-language switching (V-05…V-09, T3-03, T3-04, T3-34); responsive layouts (V-24, T3-02, T3-09, T3-33); links (V-03, V-18); forms (none exist by design, V-19 asserts that); accessibility (V-13…V-17, T3-26…T3-29); browser compatibility (T3-33); error handling (V-21, T3-31, T3-32); deployed-site checks (AC-13: T3-42 … T3-44).

## Structural checks (V-01 … V-37)

`python3 scripts/verify_site.py` → **37 passed, 0 failed** (5 Dec 2026). V-36 and V-37 (iteration 3.4 player card and 3.11 label capsules) are listed in the T3 rows that use them.

| V | Check | V | Check |
|---|---|---|---|
| 01 | UTF-8, `lang`, title, description | 18 | External links use `noopener noreferrer` |
| 02 | Semantic landmarks, one `h1` | 19 | No forms, trackers, secrets or phone number |
| 03 | Every fragment link has a target | 20 | Privacy statement present |
| 04 | All required TSIS sections exist | 21 | Modules fail independently; no-JS fallback |
| 05 | Switcher offers KK / RU / EN | 22 | Canvas renders on demand |
| 06 | Every text key has KK and RU | 23 | BFS is a real breadth-first search |
| 07 | Runtime UI strings in all locales | 24 | Responsive breakpoints |
| 08 | Language persists; storage failure tolerated; `?lang=` | 25 | Referenced assets exist |
| 09 | Title and description localised | 26 | BFS click filter does not swallow `main` |
| 10 | Experience matches CV dates | 27 | Rate limiter and chaos mode, strings in 3 languages |
| 11 | Project metrics match CV | 28 | X-ray labels point at real functions |
| 12 | Education and coursework | 29 | Spine; trace hidden on hero |
| 13 | Skip link, focus, reduced motion | 30 | Build stamp placeholder; no card tilt |
| 14 | Decorative layers hidden from assistive tech | 31 | Top-bar backdrop; chaos above the fold |
| 15 | Keyboard-operable widgets | 32 | Hero hint removed; calmer project cards |
| 16 | Touch targets; cursor only for fine pointers | 33 | Rail, headline scale, orange discipline |
| 17 | Split hero name keeps its accessible label | 34 | "Request completed" uses real time |
|  |  | 35 | Iteration 3.3/3.4: skill tree, details, counters, icons, CEFR, roadmap |
|  |  | 36 | Iteration 3.4: player card, XP, free-throw dialog, privacy text |

## Iteration 3.2 compliance run (4 Dec 2026, `scripts/browser_extra_check.py` and runtime scan)

| ID | Check | Method | Result |
|---|---|---|---|
| T3-26 | Skip link is the first tab stop and focuses `main` | Playwright keyboard | Pass |
| T3-27 | Course tabs: ArrowLeft moves selection, focus and the SQL query | Playwright keyboard | Pass |
| T3-27b | Timeline rows: ArrowDown selects the next role, one card visible | Playwright keyboard | Pass |
| T3-28 | Mobile Menu opens; Escape closes it and returns focus (Russian) | Playwright, 390×844 touch | Pass |
| T3-29 | Reduced motion: 0 packets, no custom cursor, 0 hidden reveals (Kazakh) | Playwright `reduced_motion=reduce` | Pass |
| T3-30 | Copy email: clipboard holds the address; toast "Email скопирован" | Playwright with clipboard permission | Pass |
| T3-31 | Google Fonts and Medeo CDN blocked: Kazakh page renders, no JS errors | Playwright request blocking | Pass |
| T3-32 | JavaScript disabled: all 9 sections present and visible | Playwright `java_script_enabled=False` | Pass |
| T3-33 | Chromium, Firefox and WebKit: load, switch to Kazakh, no overflow or errors at 1280 and 390 | Playwright, 3 engines | Pass |
| T3-34 | Runtime scan: no human-language string left untranslated in KK/RU (labels, metadata, `aria-label`) | Playwright DOM diff EN vs KK vs RU | Fail (10 strings: brand label, `og:` metadata, "now", header values, pipeline words, "Almaty", TRACE, ops) → translated → Pass. Remaining identical strings are code (routes, `x-` headers, SQL, tech names) or official course titles. |
| T3-35 | `package_site.py` writes the git commit into the footer of the zip (`-dirty` while uncommitted) | Run the script; read `index.html` from the zip | Pass (`ca12b2e-dirty` before commit; clean hash after commit) |
| T3-36 | Hero hint removed (iteration 3.3): no `hero.hint*` keys in HTML or `i18n.js`, hero layout intact in RU desktop (1440px) and KK mobile | V-32 plus headless Chrome screenshots | Pass |
| T3-37 | Iteration 3.3 visual sections: layers, details, counters, hobby icons, CEFR bars, roadmap (V-35) | `verify_site.py` | Pass (35/35) |
| T3-38 | Iteration 3.3 in 3 languages × desktop/mobile: no JS errors, no overflow; reduced motion, no-JS and 3 engines | `browser_check.py`, `browser_extra_check.py` | Pass (11/11) |
| T3-39 | Runtime scan of the new sections: only names and numbers identical across EN/KK/RU | Playwright DOM diff | Pass |
| T3-40 | Project `details` opens with Enter and shows the translated text (RU) | Playwright keyboard | Pass |
| T3-41 | Visual review EN/KK 1440px, RU/KK 390px | Screenshots | Fail (KK "ана тілі" wrapped; mobile bars misaligned) → fixed → Pass |
| T3-46 | Iteration 3.4 structure: skill tree parents exist, player card, hoop dialog, runtime strings in 3 locales (V-35, V-36) | `verify_site.py` | Pass (36/36) |
| T3-47 | Iteration 3.4 in 3 languages × desktop/mobile: no JS errors, no overflow; keyboard, reduced motion, no-JS, 3 engines | `browser_check.py`, `browser_extra_check.py` | Pass; 11/11 |
| T3-48 | Free throws: keyboard shots at 10 power levels ×3; Escape closes; mobile tap opens | Playwright | Pass: 200, 201, 404 and 409 all reached; 10/25 made |
| T3-49 | Visual review of every section EN 1440px and KK 390px | Screenshots | Fail (Redis chip double border; DapMeet numbers overlapped; "800 +" gap; email wrapped on phone) → fixed → Pass |
| T3-50 | Rate limiter: 6 clicks on the grid 250 ms apart → hero card line changes `→ 200` to `→ 429`, card turns red, 429 toast; resets after 5 s | Playwright (local) | Pass |
| T3-51 | Role card: 5 fast clicks on ▶ advance 1/7 → 6/7 with no delay | Playwright (local) | Pass |
| T3-52 | Iteration 3.5 structure and runtime: 5 project details, no CEFR block, no pixel-font request; 3 languages × desktop/mobile, keyboard, reduced motion, no-JS, 3 engines | `verify_site.py`, `browser_check.py`, `browser_extra_check.py` | Pass (36/36; pass; 11/11) |
| T3-53 | Visual review EN 1440px and RU 390px of home, work, experience, education | Screenshots | Fail (RU "мобильное приложение" overflowed its diagram box) → shortened → Pass |
| T3-54 | Iteration 3.6 hero card: no PLAYER 1, handle, online dot or HTTP/2; role eyebrow → name → request/location row; KK role wraps inside the card at 390px; 6 clicks on the grid turn the status pill to red `429` | `verify_site.py` (V-36), Playwright (local) | Pass |
| T3-55 | Tech stack: 6 categories, 25 tools each with a caption in EN/KK/RU; clicking AI sets `aria-expanded=true`, shows 4 tools and closes Backend; all 6 categories connected to the root at 1440 and 1000px; elbow tree at 390px | `verify_site.py` (V-06/07, V-36), Playwright, screenshots | Fail (3-column layout: second category row not connected; "tool calling" untranslated) → one-row accordion, caption translated → Pass |
| T3-56 | Iteration 3.6 runtime: 3 languages × desktop/mobile, no JS errors or overflow; keyboard, reduced motion, no-JS, 3 engines | `browser_check.py`, `browser_extra_check.py` | Pass (11/11) |
| T3-57 | Deployed iteration 3.6 (build `c37c7ff`) at https://ibrayev-miras.vercel.app/: HTTP→HTTPS, every request succeeds, lang/UTF-8/Kazakh letters/translated title in 3 languages × desktop/mobile, links, build stamp; browser check; keyboard, reduced motion, no-JS, 3 engines | `live_check.py`, `browser_check.py`, `browser_extra_check.py` against the public URL | Pass (27/27; pass; 11/11) |
| T3-58 | Iteration 3.7 cream hero card: role, name, one-sentence intro and request row in EN 1440, RU 1280, KK 390; no overflow; 6 grid clicks → red 429 pill on cream; x-ray button on one line at 390px | Playwright (local), screenshots | Pass |
| T3-59 | Iteration 3.7 runtime: 3 languages × desktop/mobile, keyboard, reduced motion, no-JS, 3 engines | `verify_site.py`, `browser_check.py`, `browser_extra_check.py` | Pass (36/36; pass; 11/11) |
| T3-60 | Deployed iteration 3.7 (build `f957f5d`) at https://ibrayev-miras.vercel.app/: HTTP→HTTPS, every request succeeds, lang/UTF-8/Kazakh letters/translated title in 3 languages × desktop/mobile, links, build stamp; browser check; keyboard, reduced motion, no-JS, 3 engines | `live_check.py`, `browser_check.py`, `browser_extra_check.py` against the public URL | Pass (27/27; pass; 11/11) |
| T3-61 | Iteration 3.8 ember card: EN 1440, RU 1280, KK 390 screenshots, no overflow, 429 pill red on the dark card; full suites | `verify_site.py`, `browser_check.py`, `browser_extra_check.py`, Playwright (local) | Pass (36/36; pass; 11/11) |
| T3-62 | Deployed iteration 3.8 (build `0ed53db`) at https://ibrayev-miras.vercel.app/: HTTP→HTTPS, every request succeeds, lang/UTF-8/Kazakh letters/translated title in 3 languages × desktop/mobile, links, build stamp; browser check; keyboard, reduced motion, no-JS, 3 engines | `live_check.py`, `browser_check.py`, `browser_extra_check.py` against the public URL | Pass (27/27; pass; 11/11) |
| T3-63 | Iteration 3.9 graph (replaced in 3.10): 8 component types present; connectors start on the card edge and end on the block edge (straight or one elbow) at 1440 and 1280px; no overflow at 390px | `verify_site.py` (V-36), Playwright screenshots | Fail (390px: type tags and bars overflowed) → tags hidden below 520px → Pass |
| T3-64 | Iteration 3.9 runtime: 3 languages × desktop/mobile, keyboard, reduced motion, no-JS, 3 engines | `browser_check.py`, `browser_extra_check.py` | Pass (11/11) |
| T3-65 | Deployed iteration 3.9 (build `c6774c2`) at https://ibrayev-miras.vercel.app/: HTTP→HTTPS, every request succeeds, lang/UTF-8/Kazakh letters/translated title in 3 languages × desktop/mobile, links, build stamp; browser check; keyboard, reduced motion, no-JS, 3 engines | `live_check.py`, `browser_check.py`, `browser_extra_check.py` against the public URL | Pass (27/27; pass; 11/11) |
| T3-66 | Graph lines after the draw-in: resize the window → every edge has `stroke-dasharray: none` (no hidden segment) | Playwright (local) | Fail (owner screenshot: Experience line missing its elbow) → class removed on `animationend` → Pass (8/8) |
| T3-67 | Minimal graph: 8 labels (route + title), no type tags, round ports; EN 1440, RU 1280, KK 390 without overflow | `verify_site.py` (V-36), screenshots | Pass |
| T3-68 | Tech tree: neutral root and lines, open category orange, tool cards brand-tinted, Vercel/Next.js icons cream (`fill` rgb(243,236,226)); switching fades out then draws in | Playwright (local), mid-animation screenshot | Fail (Vercel icon black: `--c` grid variable leaked into fill) → `currentColor` → Pass |
| T3-69 | Iteration 3.10 runtime: 3 languages × desktop/mobile, keyboard, reduced motion, no-JS, 3 engines | `browser_check.py`, `browser_extra_check.py` | Pass (11/11) |
| T3-70 | Deployed iteration 3.10 (build `67c8c3e`) at https://ibrayev-miras.vercel.app/: HTTP→HTTPS, every request succeeds, lang/UTF-8/Kazakh letters/translated title in 3 languages × desktop/mobile, links, build stamp; browser check; keyboard, reduced motion, no-JS, 3 engines | `live_check.py`, `browser_check.py`, `browser_extra_check.py` against the public URL | Pass (27/27; pass; 11/11) |
| T3-71 | Iteration 3.11: desktop nodes are one-line capsules (`/route │ Title`, radius 999px, 44px tall); 8 routes stay English code | `verify_site.py` (V-37), `browser_nodes_check.py` | Pass |
| T3-72 | Keyboard focus on a capsule: visible outline, route segment orange, its wire lit; hover lights the wire too | `browser_nodes_check.py` | Fail (first run read the colour mid-transition) → test waits 450 ms → Pass |
| T3-73 | Dragging a capsule moves it by the pointer delta, the wire re-routes, no navigation | `browser_nodes_check.py` | Pass (dx = −60) |
| T3-74 | "inject a failure": a capsule goes down (red route segment, `503` badge, same 44px height), then recovers with a green ring | `browser_nodes_check.py` | Pass |
| T3-75 | 390px in EN/RU/KK: one column of capsules ≥44px (48px), nothing clipped, no overflow, no JS errors | `browser_nodes_check.py`, screenshots `3.11-mobile-*.png` | Pass (3/3) |
| T3-76 | Reduced motion: all 8 capsules visible, no packets | `browser_nodes_check.py` | Pass |
| T3-77 | JavaScript off: 8 capsules render as plain links inside the viewport, clear of the trace rail | `browser_nodes_check.py`, `3.11-nojs.png` | Fail (rail covered /achievements at 1440px) → `.no-js .graph` margin → Pass |
| T3-78 | 901, 960, 1100, 1280px in EN/RU/KK: every capsule ≥12px from the card, on screen, no overlaps | `browser_nodes_check.py` | Fail (901–960px: /achievements and /education off-screen or touching the card) → side capsules pinned, compact text, card 43% → Pass |
| T3-79 | Deployed iteration 3.11 (build `736f6e6`) at https://ibrayev-miras.vercel.app/: HTTP→HTTPS, every request succeeds, lang/UTF-8/Kazakh letters/translated title in 3 languages × desktop/mobile, links, build stamp; browser check; keyboard, reduced motion, no-JS, 3 engines; capsule checks | `live_check.py`, `browser_check.py`, `browser_extra_check.py`, `browser_nodes_check.py` against the public URL | Pass (27/27; pass; 11/11; 13/13) |
| T3-80 | Agentic review fixes, local: `dist/` served with the `vercel.json` headers; CSP present, fonts load, no console errors or CSP violations at 1440×900 and 390×844; a downed capsule is `aria-disabled` and recovers | `scripts/browser_security_check.py http://127.0.0.1:8799/` (test server adding the headers) | Pass |
| T3-81 | Agentic review fixes on the public URL after deploy, plus the existing live suite | `browser_security_check.py`, `live_check.py`, `browser_check.py`, `browser_extra_check.py`, `browser_nodes_check.py` against https://ibrayev-miras.vercel.app/ | Pass (security check pass, CSP header present, no console errors; 27/27; pass; 11/11; 13/13; build `6c81f40`) |
| T3-45 | Roadmap dots sit on the track (owner report: dots below the line) | Playwright: dot centre − track centre at 1265px RU, 1440px KK, 390px EN | Fail (≈7px below; label height varied) → fixed label row height → Pass (0px, 0px, 0px) |
| T3-42 | Deployed site https://ibrayev-miras.vercel.app/ (build `0ae107b`): HTTP→HTTPS, every request succeeds, lang/UTF-8/Kazakh letters/translated title in 3 languages × desktop/mobile, fragment links, HTTPS external links, real build stamp | `scripts/live_check.py` | Pass (27/27) |
| T3-43 | Deployed site: 3 languages × desktop/mobile, no JS errors or overflow, timeline shows one card | `browser_check.py` against the public URL | Pass |
| T3-44 | Deployed site: keyboard, reduced motion, copy, blocked CDNs, no JavaScript, Chromium/Firefox/WebKit | `browser_extra_check.py` against the public URL | Pass (11/11) |

## Security and dependability review

| Area | Finding |
|---|---|
| HTTPS | Vercel serves the site over HTTPS and redirects plain HTTP to HTTPS (T3-42). The site loads its fonts only over `https://`. |
| Input validation | The site accepts no user input: no forms, no query parameters except `?lang=`, which is checked against an allow-list (`SITE.languages.includes`). |
| Secret handling | No keys, tokens or passwords in the source (V-19); the demo file contains none. |
| Authentication | None, by design; no private content exists. |
| Injection | Dynamic text is set with `textContent`, never `innerHTML` (V-19 asserts `innerhtml` is absent). |
| Graceful failure | Each module runs inside `safe()`; blocked CDNs (T3-31), disabled JavaScript (T3-32) and blocked localStorage (V-08) still leave a usable page. |
| Third parties | Google Fonts only (the Medeo CDN was dropped in iteration 3.5); no analytics or cookies; external links use `noopener noreferrer`. |
| Backup of source | Git history on GitHub (`SsToRR/portfolio`) plus the release zip in `submission/`. |

## Open items

- Teacher checkpoint feedback: not supplied.

## Manual review by people (reported by Miras, 4 Dec 2026)

| Check | Result | Limits of the record |
|---|---|---|
| Manual test of iteration 3.2 with another person | Miras reported that it went well. | Tester identity, tasks and notes were not recorded. |
| Kazakh and Russian wording of iterations 3.1–3.2 | Reviewed by Miras and approved without changes. | — |

## History: iteration 2 (folder explorer)

On 3 December 2026 a 35-check structural suite passed against the folder-explorer design, but browser checks of that version could not run (no browser in that environment). Miras reported a successful second-person usability test and good KK/RU feedback; tester identities and notes were not kept. These results do not cover the current design. The full iteration 2 record is in git (`5cb5ca8:docs/05-testing.md`).

## Iteration 3 results (4 Dec 2026, run by Claude Code on the local build)

| ID | Check | Method | Result |
|---|---|---|---|
| T3-01 | 25 structural checks (at that time) (semantics, fragment links, KK/RU key coverage, CV facts, safe external links, no forms/trackers/secrets, reduced motion, breakpoints) | `python3 scripts/verify_site.py` | Pass (25/25) |
| T3-02 | No JS errors, no horizontal overflow at 1440×900 and 390×844 | `scripts/browser_check.py` (Playwright + Chrome) | Pass |
| T3-03 | `?lang=kk` sets `<html lang="kk">`, Kazakh title/description, Kazakh course table headers | Headless Chrome DOM dump | Pass |
| T3-04 | Language button switches to Kazakh and persists in localStorage | Playwright click | Pass |
| T3-05 | Selecting a timeline row shows exactly one detail card | Playwright click | Fail → fixed (`.span-card[hidden]`) → Pass |
| T3-06 | Endpoint card reveals response headers on hover | Playwright hover + screenshot | Pass |
| T3-07 | Background click runs BFS wave | Playwright click + screenshot | Pass |

| T3-08 | Service-graph hero: dragging a node moves it and redraws edges without navigating | Playwright mouse drag at 1440 and 1200 wide; URL unchanged | Pass |
| T3-09 | Graph at 390px becomes a 2-column tree with no overflow (Kazakh) | Playwright screenshot | Pass |
| T3-10 | Edge labels clipped into boxes on short edges | Screenshot review | Fail → replaced with numbered badges → Pass |


## Iteration 3.1 results (4 Dec 2026, run by Claude Code on the local build)

| ID | Check | Method | Result |
|---|---|---|---|
| T3-11 | 30 structural checks (adds BFS click filter, chaos/rate-limit/x-ray strings in 3 languages, x-ray labels point at real functions, spine, build stamp, no tilt) | `python3 scripts/verify_site.py` | Pass (30/30) |
| T3-12 | Background click runs BFS inside `main` | Playwright click + DOM probe | Fail (filter matched `main[tabindex]`, bug present since iteration 3) → fixed → Pass |
| T3-13 | 8 rapid background clicks show `429 Too Many Requests · retry in 5s` | Playwright | Pass |
| T3-14 | "Inject a failure" marks a node 503, incident line goes detecting → rerouting → recovered with a measured MTTR (2.8–3.7 s seen) | Playwright + screenshots | Fail (downed node invisible) → fixed → Pass |
| T3-15 | Kazakh incident text appears in Kazakh | Playwright `?lang=kk` | Pass |
| T3-16 | Trace panel hidden while the hero is on screen, shown after scrolling; spine nodes light as sections pass | Playwright class checks + screenshot | Pass |
| T3-17 | X-ray via key X labels components; no overflow at 390px with x-ray on | Playwright + screenshots | Fail (labels overlapped topbar / off-screen) → fixed → Pass |
| T3-18 | No JS errors or console warnings; no horizontal overflow; 3 languages × desktop/mobile | `scripts/browser_check.py` + feature script | Pass |


## Iteration 3.2 results: design audit (4 Dec 2026, Claude Code, local build)

| ID | Check | Method | Result |
|---|---|---|---|
| T3-19 | 34 structural checks (adds tests 31–34 for the audit items) | `python3 scripts/verify_site.py` | Pass (34/34) |
| T3-20 | Top bar gets a solid surface on scroll; nothing shows through the controls | Screenshots at 1440 and 390 | Pass |
| T3-21 | "Inject a failure" visible without scrolling at 1440×900 and 1280×720 | Screenshots | Fail at 1280×720 with a shrunken graph → moved to the top row → Pass |
| T3-22 | Project pipelines never wrap; metrics visible without hover | Screenshots desktop + mobile | Pass |
| T3-23 | Trace rail collapsed by default, expands on hover (Kazakh) | Playwright hover + screenshots | Pass |
| T3-24 | "Request completed in N s" appears at contact and follows language switches (EN/KK/RU) | Playwright | Pass |
| T3-25 | 3 languages × desktop/mobile: no JS errors, no overflow | `scripts/browser_check.py` | Pass |

