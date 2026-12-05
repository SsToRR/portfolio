# Handoff — Miras Ibrayev portfolio (TSIS #01)

Written 4 Dec 2026 at the end of a Claude Code session (Opus 5.5) so a new session can continue without re-deriving anything.

**DEADLINE: 6 December 2026, 23:59:59.** Status 5 Dec 2026: released (`v1.0.8`), iteration 3.11 (label-capsule nodes) live on Vercel. Sections below that describe the hero lede, online dot, XP bar or Medeo Pixel are history; see `docs/03-design-architecture.md` iterations 3.5–3.11 for the current design. Home nodes (3.11): `/route │ Title` capsules, one column on a trunk wire below 900px; tests in `scripts/browser_nodes_check.py`. The course fails students whose sites are identical or very similar to another student's, so originality matters.

---

## 1. Where things are

- Project folder: `/Users/miras/Projects/portfolio website/`
- **Git repo: `/Users/miras/Projects/portfolio website/.sites-checkout/`** (remote `https://github.com/SsToRR/portfolio.git`, branch `main`). The outer folder also has a stale `dist/` copy from an older tool; ignore it.
- The site is in `.sites-checkout/dist/`: `index.html`, `styles.css`, `i18n.js`, `app.js`, `favicon.svg`.
- Docs: `.sites-checkout/docs/` (01 requirements+backlog, 02 content/privacy, 03 design+UML, 04 AI evidence, 05 testing, 06 reflection).
- Submission: `.sites-checkout/submission/` (`01_Report.md/.pdf`, `02_Source.txt`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx`, `portfolio-static-upload.zip`).
- Source documents:
  - CV: `~/Downloads/Ibrayev Miras Full-stack.pdf` (Russian)
  - Assignment: `~/Downloads/Telegram Desktop/Lesson 14 - Software Engineering - TSIS 01.pdf`

### Git history (relevant)
- `5cb5ca8` saved iteration 2 (folder-explorer design) before the redesign.
- `0166a2f` iteration 3, the "Trace" redesign.
- `c90025f` service-graph home page plus refreshed report, slides and PDFs (**pushed**). This is the latest commit on GitHub.

---

## 2. Assignment requirements (TSIS #01, summarized)

- The site must be original, published on an **InfinityFree free subdomain over HTTPS** (do not buy hosting or a domain), and use a documented vibe-coding workflow.
- **Kazakh, Russian and English** for all essential content, navigation, buttons, validation messages and metadata. The language can be switched from every page. Correct `lang` attribute, UTF-8. Untranslated or misleading text counts as incomplete.
- Required content:
  - home with an intro and a language selector
  - education: KBTU, major, previous high school
  - completed subjects
  - hobbies, achievements, extracurricular activities
  - projects
  - future plans
  - contact plus a short privacy statement
  - accessible navigation, alt text, responsive layout
- Do **not** publish a phone number, home address, grades, private IDs or documents.
- Eight assessed tasks:
  1. Requirements (≥8 functional and ≥6 non-functional requirements, ≥6 user stories with Given/When/Then, IDs like FR-01, a backlog, ≥2 iterations)
  2. Content, privacy and ethics inventory
  3. Sitemap, wireframes, one use-case or sequence diagram and one component or class diagram (Mermaid/PlantUML), ≥2 design decisions with trade-offs
  4. Vibe-coded implementation: repo with README and AGENTS.md, meaningful commits
  5. Three-language experience
  6. Traceability table and ≥12 tests, a manual test with another person, a security review
  7. ≥6 AI exchanges with prompts and responses; ≥3 accepted, 1 corrected and 1 rejected AI suggestion
  8. Deploy, tag the release, record URL, commit, date and screenshots, and a 400–600-word reflection
- Submission files:
  - `01_Report.pdf`
  - `02_Source` (repo link)
  - `03_AI_Evidence.pdf`
  - `04_Demo.txt` (HTTPS URL, final commit, known limits, no passwords)
  - `05_presentation.pptx`
- Design references from the teacher: mihaileric.com, lexfridman.com, karpathy.ai. Miras's own inspiration is **damir.top**. Do NOT copy its terminal/zsh framing, shell-command contact links, `// 01` headers, `[ link ]` nav or "uptime" counter.

---

## 3. Facts (the only allowed content; never invent)

From the CV plus details Miras supplied earlier (see `docs/02-content-privacy.md`):

- **Name:** Miras Ibrayev / Мирас Ибраев. Almaty, UTC+5. Open to remote and international work.
- **Title:** Miras said "Software Engineer" or "Full stack" are both fine. The site uses **"Full-stack software engineer"**, matching the new CV.
- **Contact:** email `miras.ibraev.10@mail.ru` (public, professional), `github.com/SsToRR`, `linkedin.com/in/miras-ibrayev-119003375`.
- **Experience:**
  - **Arqa CC**, Software Engineer, Oct 2026 – now. Sole owner of a mobile app's architecture and backend: FastAPI, REST, OTP authentication with tokens and sessions, HTML/CSS admin panel integrated with Flutter Web, Interpay and Kaspi payments.
  - **Robolabs AI Solutions**, Software Engineer (Backend / Full-stack), Apr–Oct 2026.
    - DapMeet: ~500 users, 150 MAU, 4,000+ meetings.
    - PostgreSQL tuning on 9.5M+ transcript segments (~7 GB).
    - Real-time Zoom/Teams captions; moved from one request per segment to 5-second batches, which stopped the crashes.
    - MCP server for Claude.
    - CI/CD on GitHub Actions during the GitLab → GitHub migration.
    - Solo AI platform automating 2GIS reviews: 27 business locations, 1,400+ reviews (Playwright, Redis workers, PostgreSQL).
  - **AMORIX**, Web Developer & UX/UI Designer, Apr 2026 – now, remote freelance: Figma, React/Next.js, analytics, deployment.
  - **Kazakhtelecom**, Data Miner Intern, Nov 2025 – Jan 2026: Python, REST, BeautifulSoup, Selenium, SQL.
  - **BI Group / TOO BI Support**, Backend Developer Intern, Jun–Aug 2025, Astana: Django, DRF, PostgreSQL, Docker, JWT, Swagger; Telegram and Teams automations with OpenAI summaries.
  - **KTL, Oskemen**, school safety AI (self-employed), Sep 2023 – May 2024: face recognition; 1st place at the regional exhibition, ₸1,850,000 investment/grant, place at the republican exhibition. Python, NumPy, OpenCV, CMake.
  - **KTL, Oskemen**, Programming Olympiad Coach, Sep 2022 – May 2023: grades 7–8; several students placed at republican and international olympiads.
- **Education:**
  - KBTU, BSc Information Systems, 2024–2028.
  - Oskemen Bilim Innovation School for Gifted Children, Sep 2019 – May 2024. Keep the school name in English in every language.
- **Coursework:** 4 completed terms (24 courses) through Spring 2026, plus Fall 2026 in progress. The full list is in `dist/i18n.js` (`courses`). Course titles stay in official English.
- **Achievements:** ICPC quarterfinalist 2025; 650+ Codeforces problems; 1st place at the regional IT-startup exhibition; Republican Informatics Olympiad participant in grade 10 (participation, not a placing).
- **Beyond code:**
  - Free Telegram channel teaching programming, algorithms and data structures (800+ subscribers at peak).
  - TikTok with 1,300+ followers. No handles were given, so these are text only.
  - Hobbies: basketball, snowboarding, volleyball, vibe coding, MMA, gym.
  - Languages: Kazakh (native), English C1, Russian C1.
- **Future plans:** deep expertise in backend, AI and system design; finish KBTU in 2028; remote and international roles.
- **Omit:** GPA, credits, phone, address.

---

## 4. Current design: iteration 3, "Trace"

**Concept:** the site is Miras's system architecture, and reading it follows a request through that system.

- **Hero = service graph** (Miras's idea, from a microservice-diagram sketch and the Railway canvas).
  - A central `miras-ibrayev` service card holds the name, role tag, lede, an "online" dot and a region line.
  - Eight section nodes connect to it by SVG arrows with **numbered badges (1–8)** and packets moving along them (`animateMotion`).
  - Nodes:
    1. `/about`
    2. `/work`
    3. `/experience`
    4. `/education`
    5. `/achievements`
    6. `/beyond`
    7. `/next`, drawn as a Kafka-style queue with three slots
    8. `200 OK`, the contact node
  - Hover highlights the edge in orange. Nodes are **draggable** on desktop (a drag of more than 5px cancels the click). Click opens the section.
  - Under 900px the nodes form a two-column grid and the edges are routed as a tree down the centre gutter.
  - Node positions are set inline: `style="--x:..;--y:.."`.
- **Trace nav** (fixed on the right on desktop; a "Menu" sheet under 1180px): a waterfall of spans sized to each section's real length, filling as you scroll, plus a random trace id and a read-depth %.
- **Hero name:** the letters get heavier near the cursor (variable weight 300→800), with an intro weight wave.
- **Lede:** streams in word by word, like live captions.
- **Background:** a fixed 2D canvas dot grid. Dots near the cursor link to it. Clicking empty space runs a **real BFS** over the grid with random walls (an ICPC nod). It renders on demand only.
- **Custom cursor:** a dot plus a lagging ring, fine pointers only. The ring becomes a solid orange label for links/buttons and translucent ("soft") over cards and timeline rows.
- **Work:** four endpoint cards with verbs STREAM / QUEUE / AUTH / VISION.
  - Each shows a data-flow chip strip; its packets animate on hover.
  - "Response headers" (`x-meetings: 4,000+` …) reveal on hover or focus, or by tap (`.open`).
  - The cards also have 3D tilt.
- **Experience:** a timeline waterfall with real dates (Sep 2022 → Dec 2026) and year gridlines computed in JS. Row buttons (`aria-pressed`, arrow keys) show one detail card.
- **Education:** two school cards plus a **SQL console** with semester tabs (role=tab, arrow keys). It renders `SELECT code, title FROM courses WHERE term = '…'` and a result table.
- **Achievements:** four metric tiles (650 counts up).
- **Beyond:** process cards "pid 01 ● running".
- **Next:** queued jobs (in progress / open).
- **Contact:** an `HTTP/2 200 OK` response block with x-email (plus a copy button), x-github, x-linkedin, x-location, x-available, and a privacy.txt note.
- **Footer:** "served in N ms" (real Navigation Timing) and "designed & built with Claude Code · reviewed by me".
- **Language switching:**
  - Short strings scramble-animate; strings over 90 chars swap instantly.
  - Sets `<html lang>`, the title and the meta description.
  - Priority: `?lang=` → localStorage `miras-trace-lang` → browser language → en.

### Design system
- **Colours:** bg `#0a0a0b`, fg `#ededE8`, accent `#ff5b2e`, ok `#45d483`, warn `#f4c152`. Hatched node fills echo the Excalidraw sketch.
- **Fonts:** Inter Tight (variable 200–800) and JetBrains Mono, both from Google Fonts (SIL OFL), both with Cyrillic-ext for Kazakh letters.
- **Breakpoints:** 1180 (the trace becomes a menu), 1100, 900 (stacked graph), 640.
- `prefers-reduced-motion` removes motion; `.no-js` shows all content.

### Code architecture
- `index.html`: semantic structure plus English copy with `data-i18n="key"` and `data-i18n-attr="attr:key"`.
- `i18n.js`: `window.SITE = { dict: {kk, ru}, ui: {en, kk, ru}, courses, languages }`. English is captured from the DOM at load.
- `app.js`: modules, each wrapped in `safe()`. Order: language, name, field, graph, cursor, tilt, timeline, reveal, trace, copy, served.
- The magnetic-button module was removed because its buttons no longer exist.

---

## 5. Decisions made (and why)

1. Rebuilt from scratch instead of extending the folder explorer, for uniqueness. The old version is kept in git as iteration 2.
2. A 2D canvas instead of WebGL: simpler, renders on demand, can't fail on GPUs without WebGL.
3. Real BFS, not a fake ripple, so every effect refers to real work.
4. Course titles stay in English; all surrounding labels are translated.
5. Full-text edge labels were tried and clipped on short edges, so they became numbered badges.
6. Title changed to Full-stack, as Miras approved. AGENTS.md was updated.
7. damir.top was used only as a bar for originality; none of its signature ideas were copied.

---

## 6. Audit / critique (end of session; not acted on yet)

1. **Two navigations compete on the hero:** the graph and the trace panel. The panel also takes about 300px, so the graph is cramped at 1200px.
2. **The concept is strong at the top and weaker below:** the sections fall back to a fairly standard dark card grid.
3. **Too many effects at once:** name weight, BFS, scramble, tilt, packets, cursor, captions. Card tilt is the most generic; candidate to drop.
4. **Inter Tight is clean but anonymous.**
5. **Mobile hero** has extra empty space above the card (min-height 100svh with centring).
6. **Pixel font:** Miras asked about one. Recommendation: accents only, because iteration 2 already used Medeo Pixel (repeating it would look like the old version) and pixel type hurts long KK/RU paragraphs.
   - Apply it to routes, badges, status text, the trace panel and the response headers.
   - Niche touch: on hover the name briefly renders "low-res" in pixels, then snaps back to sharp.
   - Medeo Pixel (CDN `https://cdn.prtner.ai/1.1.0/medeo.css`, OFL, supports Kazakh) was the font used before. Record any font in `docs/02-content-privacy.md`.

## 7. Iteration 3.1 — BUILT (4 Dec 2026, later session), not yet committed

All four items below were built and tested (30/30 structural, browser_check pass, T3-11…T3-18, AI-20 written, report and PDFs regenerated). Deviations from the plan:
- Chaos is a visible "inject a failure" button, not double-click (nodes are links, so a double-click navigates first).
- Pixel font: only the achievement numerals plus the name's low-res hover. Medeo Pixel reads as pixels only from about 40px, so small labels stay JetBrains Mono. Loaded from `cdn.prtner.ai/1.1.0/pixel.css`; the privacy text (3 languages) now mentions the Medeo CDN.
- Fixed a pre-existing bug: BFS never ran because the click filter `[tabindex]` matched `<main tabindex=-1>`.
- Mobile hero gap fixed (≤900px: no min-height).
Next steps: Miras reviews it, then commit, then re-run `scripts/package_site.py` so the build stamp is a clean hash, then commit the zip.

**Iteration 3.2 (same day):** a first-visitor design audit with 11 items, all ✅, tracked with a decision under each in `docs/07-design-audit.md`. 34/34 tests pass; AI-21 and T3-19…T3-25 are recorded. Still uncommitted.

### Original plan (for reference)

Priority order:
1. **Layout coherence.**
   - Hide the trace panel while the graph is visible; slide it in after scrolling past (IntersectionObserver on `#top`). The graph then uses the full width.
   - Add a **"spine"**: the graph's edge continues down the page as one vertical line, every section header is a node on it, and a packet travels down it as you scroll.
2. **Chaos mode.** Double-click a graph node: it goes down (red, `503`), packets reroute, an incident card appears ("MTTR 3.1s"), then it auto-recovers.
   - **Rate limiter:** spam-clicking the grid (BFS) shows a `429 Too Many Requests` toast with a retry countdown.
   - Needs KK/RU strings.
3. **Architecture X-ray.** Press `X` (plus a visible toggle for touch and accessibility) to outline every component with its real source location, e.g. `app.js › initTimeline`.
   - **Build stamp:** the footer shows the real commit hash. Inject it at package time in `scripts/package_site.py`; never hard-code a fake one.
4. Pixel-font accents, the pixel-name hover, and removing the card tilt.

Other ideas offered:
- Codeforces-style "Accepted ✓ 46 ms" toasts.
- A `prod / staging` theme switch, where staging is a light theme with a watermark.

## 8. Remaining TSIS work (Miras's part, plus follow-up)

1. Done 4 Dec: Miras approved the KK/RU wording.
2. Done 4 Dec: Miras reported the second-person test went well (no notes recorded).
3. **Hosting: Vercel** (Miras's decision; InfinityFree did not work, GitHub Pages needed a public repo). Live at https://ibrayev-miras.vercel.app/, redeploys on every push to `main` via `vercel.json`. Launched and tagged `v1.0` on 5 Dec 2026; live checks: `scripts/live_check.py` (27/27), screenshots in `docs/screenshots/`.
4. Name the iteration 1–2 AI tool in `submission/01_Report.md` ("Vibe-coding platform" line); full AI transcripts could not be exported automatically (permission check), so attach a conversation export if the assessor requires one.
5. `05_presentation.pptx` has not been visually checked (no PowerPoint or LibreOffice here). Miras should open it once.
6. After any new feature, update `docs/04-ai-evidence.md` (next entry is **AI-34**), `docs/05-testing.md` (next row **T3-79**; also `docs/07` next is B13), the traceability table in `docs/05`, `docs/03-design-architecture.md` and `submission/01_Report.md`, then regenerate the outputs.

---

## 9. How to run, test and regenerate (macOS)

```sh
cd "/Users/miras/Projects/portfolio website/.sites-checkout"
python3 -m http.server 8765 --directory dist        # preview: http://localhost:8765  (?lang=kk / ?lang=ru)
python3 scripts/verify_site.py                       # 34 structural checks (must stay green; update when markup changes)
python3 scripts/browser_check.py http://localhost:8765/   # Playwright: 3 langs × desktop/mobile, JS errors, overflow, timeline
python3 scripts/package_site.py                      # rebuilds submission/portfolio-static-upload.zip (index.html, styles.css, app.js, i18n.js, favicon.svg)
python3 scripts/create_presentation.py               # rebuilds 05_presentation.pptx (slide text lives in the `slides` list)
python3 scripts/browser_extra_check.py               # Playwright: keyboard, reduced motion, copy, blocked CDNs, no-JS, Chromium/Firefox/WebKit (needs `playwright install firefox webkit`)
python3 scripts/browser_nodes_check.py [url]         # Playwright: home-page capsules (T3-71…T3-78), screenshots docs/screenshots/3.11-*.png
python3 scripts/build_pdfs.py                        # 01_Report.pdf (report + appendices A–E from docs) and 03_AI_Evidence.pdf
```

### Environment gotchas
- **No Node.js.** Use Python 3 and Chrome.
- **Playwright isn't installed globally.** Last session it lived in a scratchpad venv that may be gone. Recreate it with `python3 -m venv /tmp/pw && /tmp/pw/bin/pip install playwright`; it uses the local Chrome via `channel="chrome"`, so no browser download is needed.
- Screenshots of full pages: load, scroll through to trigger `.reveal`, then `full_page=True`.
- macOS `sed -i ''` (BSD).
- Claude Code's safety check rejected a long Python heredoc it couldn't parse. Write the script to a file and run it instead.
- `.span-card[hidden]` needs an explicit `display: none`, because `display: grid` overrides `hidden`.
- When adding text: put the English in HTML with a `data-i18n` key, and add `kk` and `ru` values in `i18n.js` in the same change. Test 06 fails otherwise.
- Push or deploy only when Miras asks. He approved pushing for the last batch; ask again for new pushes.
- Commits end with: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## 10. Miras's preferences (observed)
- Wants a unique, aesthetic, minimal, clean site in a programming theme: animations, cursor-following effects, hover effects, good information structure. Something niche, not a template.
- Likes being offered ideas with a clear recommendation, then deciding.
- Gives Claude design authority ("as world's best UX/UI designer").
