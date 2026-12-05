# Software Engineering Portfolio - Assignment Report (TSIS #01)

**Student:** Ibrayev Miras

**Lesson:** Tuesday 16:00–19:00

**Programme:** KBTU, Information Systems (2024–2028)

**Role shown on my site:** Full-stack software engineer

**Report date:** 5 December 2026 (Asia/Almaty)

**Vibe-coding platform:** Claude Code (Anthropic), model `claude-opus-5-5`, for iterations 3 to 3.11 (4–5 December 2026). Iterations 1–2 (27 November – 3 December 2026) were built with Codex Luna 6 MAX.

**Project status:** Released as `v1.0.9` (iteration 3.11 with the agentic-review fixes, "Trace"; first release `v1.0`) at **https://ibrayev-miras.vercel.app/**, launched 5 December 2026. Tested locally and on the public HTTPS URL in Chrome, Firefox and WebKit, and tested by another person. No teacher checkpoint feedback was given during the project, so none is recorded.

**Hosting deviation:** TSIS #01 asks for an InfinityFree free subdomain. InfinityFree did not work for me, so I host the site on Vercel's free Hobby plan instead, on a free `vercel.app` subdomain with HTTPS; nothing was bought. This differs from the brief and is recorded as a hosting limitation.

**Contents:** sections 1–7 are the report. The appendices reproduce the full engineering records: A requirements, user stories and backlog; B content, privacy and ethics; C design, UML diagrams and decisions; D traceability, tests and security review; E design-audit log.

## 1. Goal and scope

The site introduces me to recruiters, engineering teams, collaborators and my course assessor in Kazakh, Russian and English. It must show who I am and what I build, then give a clear route to the evidence: projects, experience, education, achievements, interests, future plans and contact.

Scope: a dependency-free static site (HTML, CSS, JavaScript) hosted for free over HTTPS (Vercel; see the hosting deviation above). Out of scope: accounts and authentication, analytics, contact forms, a backend, paid hosting and private identifiers (phone, address, grades, documents).

## 2. Requirements, planning and content decisions

The current baseline has 12 functional requirements (FR-01…FR-12), 10 non-functional requirements (NFR-01…NFR-10), 10 user stories with 14 Given/When/Then acceptance criteria (AC-01…AC-14), seven named risks and a prioritized backlog (Appendix A). The project went through these iterations:

- Iteration 1: content and structure (single page, CV-backed evidence, three languages).
- Iteration 2: a Finder-style folder explorer with a WebGL cursor grid, pixel typography and supplied details (school, coursework, teaching, interests, KTL roles).
- Iteration 3 ("Trace", 4 December 2026): a full redesign for originality. The old version is preserved in git (`5cb5ca8`).
- Iteration 3.1: the system metaphor carried down the whole page, plus engineering easter eggs (below).
- Iteration 3.2: a first-visitor design audit with 11 fixes, and a compliance pass against this assignment.

Content comes from my CV and details I supplied (see `docs/02-content-privacy.md`). My CV now calls me a Full Stack developer, so iteration 3 uses "Full-stack software engineer" instead of the earlier "Software Engineer" title. GPA, credit totals, phone and address are omitted. Official course titles stay in English in all languages; every surrounding label is translated.

## 3. Design and architecture

**Concept.** The site is my system architecture. The first screen is a service diagram, like a Railway canvas or a whiteboard sequence diagram: I am the central service, and eight numbered edges connect me to the sections (about, projects, experience, education, achievements, beyond code, future plans as a Kafka-style queue, and contact as the final `200 OK`). Packets travel along the edges, nodes can be dragged on desktop, and clicking a node opens its section. Further down, navigation is a trace waterfall: each section is a span whose bar is proportional to its real length and fills as you read.

**Signature interactions.** The hero name gets heavier near the cursor (variable font weight). The background is a dot graph that links to the pointer; clicking empty space runs a real breadth-first search across it, a nod to my ICPC background. Project cards reveal their metrics as HTTP response headers. Experience is drawn as a real-time timeline. Coursework is a SQL console with semester tabs. Switching language "re-transcribes" short text with a scramble effect.

**Iteration 3.1: the system metaphor through the whole page.** After an AI design critique I removed the generic card tilt and made the concept carry further. A "spine" continues the graph's edge down the page, with every section header as a node and a packet that rides it as you read; the trace panel now hides while the graph is on screen. "Inject a failure" takes a random service down with a 503 and an incident line, then it recovers and reports its measured MTTR. Spam-clicking the background returns `429 Too Many Requests`. Pressing X opens an architecture X-ray that labels each component with the real function that implements it, and the footer shows the commit hash of the deployed build. A pixel font (Medeo Pixel) appears only where it is large enough to read as pixels: the achievement numbers and a brief "low-res" flash when you hover my name.

**Iteration 3.2: design audit.** I asked the AI agent to review the site as a first-time visitor. Its findings and each fix are tracked in `docs/07-design-audit.md`. Projects were the most overwhelming part, so each card now has a short description, a one-line data pipeline and always-visible numbers. The side navigation became a slim progress rail, headlines got calmer, and orange now marks only live things: the moving request, the current section and hover. The page also closes its own story: the `GET /miras` from the first screen gets its answer at the contact, `200 OK · request completed in N s`, measured from the visitor's real time on the page.

**Iteration 3.3: data instead of text rows.** After launch I felt the lower sections were overwhelming: almost every one was a headline and rows of text. Now the tech stack is drawn as an architecture (client → server → data, with AI and ops as cross-cutting rails), my teaching and creator audiences are counters, hobbies are six original line icons that each move differently on hover, languages sit on the real CEFR scale, future plans are a roadmap to my 2028 graduation, and project stories open from a "details" button so the cards lead with the pipeline and numbers. I rejected an idea to show "time per hobby" because those numbers would be invented.

**Iteration 3.4: making it mine.** The site still looked like a generic dark developer template, and the first screen was crowded. I kept the concept but gave it a personal identity: warm colours with basketball orange, a distinctive heading font, a **Player 1** card with an XP bar counted from 2022, and a hidden free-throws mini-game where a basket is `200 OK` and an airball is `404`. The home graph became small icon pills; /about became a NeetCode-style skill tree with technology logos; Arqa CC, my current job, leads /work with its real backend features; /experience became a game-style role card with ◀ ▶; the school logos, coloured hobby slots and a centred contact block followed, and instruction text that a visitor does not need was removed. I rejected a ski-map concept and a running character, and kept the design away from my classmate's pixel/terminal style.

**Iterations 3.5–3.11: removing what needs explaining.** Reviewing 3.4, I kept finding small labels that only made sense once explained: an XP bar, a PLAYER 1 badge, a handle, an online dot. The hero card is now just my role as a small orange label, my name (surname in orange) and one row with `GET /miras → 200` and my city; when the background is clicked too fast, that same row answers `429`. The tech stack became six honest categories (backend, data, frontend, AI, DevOps, testing) with one line per tool saying what I use it for, so it reads as experience instead of keywords; each category opens and closes, so the tree stays short. I tried putting the card on cream, but on the live site the jump from near-black was too hard, so after comparing three mock-ups it became an "ember" card: still dark, lit from inside by an orange glow and edge, with one sentence about what I do under my name. Last, I asked the agent to criticise the first screen; the eight identical blocks became the parts of a system-design diagram (a doc, a service with five replicas, a database, a package, metrics, an external system, a queue, and the green `200 OK` response for contact), joined by right-angle connectors. That turned out busy, and an isometric 3D version the agent mocked up did not look right to me either, so the home became minimal: the card and eight plain labels at the ends of thin wires. The labels still felt like the weakest part, so for 3.11 the agent rendered three node designs on the real page before writing code, and I chose the label capsule: each section is one pill, `/route │ Title`, that the wire plugs into, with the route filling orange on hover and red with `503` when chaos mode takes it down. On phones the capsules form one column on a trunk wire. /work gained a fifth project (AMORIX client websites) and an architecture diagram for Arqa CC, and the spoken-languages block was removed.

**Architecture.** `index.html` holds structure and English copy with `data-i18n` keys; `i18n.js` holds the Kazakh and Russian dictionaries and coursework data; `styles.css` holds tokens, layout and the reduced-motion path; `app.js` holds independent modules wrapped in a `safe()` guard so one failure cannot break the page. The sitemap, desktop and mobile wireframes, the language-switch sequence diagram and the component diagram (Mermaid source), with eight design decisions and their trade-offs, are in Appendix C.

**Key trade-offs.** (1) A graph and trace-waterfall navigation are original but less conventional, so every node and span also carries a plain translated label, and on phones the graph becomes a tree and the waterfall a normal menu. (2) A 2D canvas replaced WebGL: simpler, renders only on demand, and cannot fail on GPUs without WebGL, at the cost of 3D depth. (3) I avoided every signature idea of the site I took inspiration from (damir.top: terminal framing, shell-command links, numbered comment headers, bracketed links, uptime counter).

## 4. Implementation and quality evidence

- `python3 scripts/verify_site.py`: 37 structural checks pass, covering semantics, fragment links, Kazakh and Russian coverage of every key, CV facts and dates, safe external links, no forms, trackers or secrets, reduced motion, keyboard widgets and breakpoints.
- `scripts/browser_check.py` (Playwright with Chrome): all three languages at 1440×900 and 390×844 set the correct `<html lang>`, produce no JavaScript errors and no horizontal overflow.
- `scripts/browser_extra_check.py`: keyboard operation (skip link, course tabs, timeline, Menu with Escape), reduced motion, copy feedback in Russian, error handling (font CDNs blocked, JavaScript disabled) and cross-browser runs in Chromium, Firefox and WebKit: 11/11 pass.
- `scripts/browser_nodes_check.py`: the home-page capsules in EN/RU/KK: focus and hover light the wire, drag, 503 and recovery, 390px single column, 901–1280px clearance, reduced motion, no JavaScript: 13/13 pass.
- A runtime scan compared every visible string, label and metadata value in EN, KK and RU and found 10 untranslated strings, which were then translated (T3-34).
- Every acceptance criterion, including AC-13 (the public URL), maps to executed tests in the traceability table (Appendix D).
- Live checks on https://ibrayev-miras.vercel.app/ (5 Dec 2026, build `736f6e6`, iteration 3.11): `scripts/live_check.py` 27/27 (HTTP → HTTPS redirect, every request 200, `<html lang>` and UTF-8 per language, Kazakh letters әғқңөұүі rendered, translated title and description, every in-page link has a target, external links HTTPS, build stamp is a real commit), `browser_check.py` pass, `browser_extra_check.py` 11/11 in Chromium, Firefox and WebKit, `browser_nodes_check.py` 13/13.
- Agentic code review (AI-34, 5 Dec 2026): Claude Code reviewed `dist/` and `vercel.json` against the requirements, security, accessibility and maintainability. I verified each finding: 3 accepted (security headers with a Content-Security-Policy, `aria-disabled` on a capsule that chaos mode has taken down, a stale build id in this report), 1 corrected (a strict `style-src 'self'` would block the 51 inline style attributes, so only styles allow `'unsafe-inline'`; scripts stay `'self'`), 2 rejected with reasons (self-hosting Google Fonts; automating the `?v=` cache key). Details are in `03_AI_Evidence.pdf`, "Agentic code review"; tests T3-80 and T3-81.
- Browser review by the AI agent with screenshots found and fixed four defects: all experience cards visible at once, a misaligned year axis, a cursor covering card text, and graph labels clipping into boxes. Dragging a node was verified not to trigger navigation. In iteration 3.1 it found that the background search had never actually run (the click filter matched `<main tabindex="-1">`), fixed it and added a regression test.
- Accessibility: skip link, visible focus, semantic landmarks, one `h1`, decorative layers `aria-hidden`, keyboard-operable tabs and timeline (arrow keys), Escape closes the menu, 44px touch targets, and no custom cursor or heavy motion for touch or reduced-motion users.
- Security and privacy: static site with no input, forms or secrets; external links use `noopener noreferrer`; only the language choice is stored locally. Vercel sends a Content-Security-Policy (scripts only from the site itself, no framing, no forms), `nosniff`, a referrer policy and a permissions policy.

Earlier, I reported that a second-person usability test succeeded and that the Kazakh and Russian copy read well (iteration 2). For iteration 3.2, another person tested the site and it went well, and I reviewed the new Kazakh and Russian wording and approved it (4 December 2026). I did not record the tester's notes.

## 5. Checkpoint self-audit

This is my own evidence-based review, not teacher feedback.

| Checkpoint | Evidence | Status |
|---|---|---|
| 1 - Requirements | 12 FR, 10 NFR, 10 user stories, AC-01…AC-14, risks, backlog | Prepared; no teacher feedback given |
| 2 - Design | Sitemap, desktop/mobile wireframes, Mermaid sequence and component diagrams, 8 decisions | Prepared; no teacher feedback given |
| 3 - Prototype | Iteration 3.2 running locally, repository structure, identified risks | Done locally |
| 4 - Quality | Traceability for every AC, 37 structural checks, browser checks in 3 languages and 3 engines, security review, AI review with accepted, corrected and rejected findings | Done; second-person test reported good |
| 5 - Launch | https://ibrayev-miras.vercel.app/, live checks, screenshots, tags `v1.0` → `v1.0.9` | Done; no teacher feedback given |

## 6. Launch evidence and remaining limitations

**Launch evidence**

| Item | Value |
|---|---|
| Public HTTPS URL | https://ibrayev-miras.vercel.app/ |
| Hosting | Vercel, free Hobby plan, free `vercel.app` subdomain; redeploys from GitHub on every push to `main` |
| Launch date | 5 December 2026 (first deploy 4 December, final design 5 December) |
| Release | git tag `v1.0` (launch), then `v1.0.1` (roadmap alignment fix), `v1.0.2` (iteration 3.4), `v1.0.3` (iterations 3.5–3.6), `v1.0.4` (iteration 3.7), `v1.0.5` (iteration 3.8), `v1.0.6` (iteration 3.9), `v1.0.7` (iteration 3.10) and `v1.0.8` (iteration 3.11) and `v1.0.9` (agentic code review fixes); the final commit identifier is recorded in `04_Demo.txt` |
| Source | https://github.com/SsToRR/portfolio (branch `main`) |
| Live checks | Live checks on https://ibrayev-miras.vercel.app/ (5 Dec 2026, build `736f6e6`, iteration 3.11): `scripts/live_check.py` 27/27 (HTTP → HTTPS redirect, every request 200, `<html lang>` and UTF-8 per language, Kazakh letters әғқңөұүі rendered, translated title and description, every in-page link has a target, external links HTTPS, build stamp is a real commit), `browser_check.py` pass, `browser_extra_check.py` 11/11 in Chromium, Firefox and WebKit. |

Screenshots of the deployed site (taken by `scripts/live_check.py` and Playwright on 5 December 2026; files in `docs/screenshots/`):

![Desktop, English](../docs/screenshots/desktop-en.png) ![Desktop, Kazakh](../docs/screenshots/desktop-kk.png)

![Desktop, Russian](../docs/screenshots/desktop-ru.png) ![/beyond, desktop, English](../docs/screenshots/section-d-en-beyond.png)

![Mobile, EN](../docs/screenshots/mobile-en.png) ![Mobile, KK](../docs/screenshots/mobile-kk.png) ![Mobile, RU](../docs/screenshots/mobile-ru.png) ![/beyond, mobile, RU](../docs/screenshots/section-m-ru-beyond.png)

![/about skill tree, EN](../docs/screenshots/section-d-en-about.png) ![/work, EN](../docs/screenshots/section-d-en-work.png)

![/next roadmap, Kazakh](../docs/screenshots/section-d-kk-next.png)

**Hosting limitation:** the brief asks for InfinityFree, which did not work for me, so the site runs on Vercel instead (free, HTTPS, nothing bought). The InfinityFree upload archive (`submission/portfolio-static-upload.zip`) is still included. **Known limitations:** fonts depend on Google Fonts (system fallbacks exist and were tested); TikTok and Telegram are mentioned as text because I did not publish their handles; course titles stay in official English on the KK/RU pages.

## 7. Reflection

My first two versions were correct but not memorable. The first was a clean single page; the second turned the portfolio into a file explorer with a WebGL grid and a pixel font. Both covered the assignment, but the course warns that very similar websites fail, and I wanted something that felt like mine rather than like a template with my name on it. So the biggest change from my first prompt to launch was not a feature but the concept.

The idea came from my own work. I spend most of my time designing backends: services, queues, databases and the requests that travel between them. A diagram like the ones I draw before writing code became the home page: me in the centre, my sections as connected services, numbered like a sequence diagram, with future plans as a queue and contact as the final successful response. The rest of the site follows the same metaphor: navigation is a trace, experience is a timeline of spans, coursework is a SQL query, and the background grid runs a real breadth-first search when you click it. Every effect refers to something I have actually done, which is why I think it is original rather than decorative.

Working with an AI agent changed how I verified the work. In iteration 2 the browser was unavailable, so the report had to admit that the new layout had never been visually checked. In iteration 3 the agent drove a real Chrome browser, took screenshots in three languages and at two screen sizes, and found real defects: every experience card showing at once because a CSS rule overrode the `hidden` attribute, a year axis that did not match the bars, a custom cursor that covered card text, and diagram labels that clipped into boxes. It also wrote one wrong test assertion, which I caught when the test failed against correct code. I learned to treat AI output as a draft that must pass tests and visual review, not as a finished answer.

Accuracy stayed the main constraint. Every metric on the site comes from my CV: 4,000+ meetings, 9.5M+ transcript segments, 27 business locations, 1,400+ reviews, the ₸1,850,000 grant. The future-plans queue repeats only goals I actually stated. The three-language requirement meant every label, button, page title and description needed Kazakh and Russian versions, and I kept official course titles in English rather than inventing translations.

What I verified: the structural suite, browser checks without errors or overflow in all three languages, keyboard operation of the timeline and course tabs, and the reduced-motion path in code. Another person also tested this version, and I reviewed the Kazakh and Russian text. After launch on Vercel, which I used because InfinityFree did not work for me, the same checks ran against the public HTTPS address in Chrome, Firefox and WebKit. One more round of my own feedback, that the lower sections felt like walls of text, turned them into a stack diagram, icons, a language scale and a roadmap. What remains: teacher checkpoint feedback, and the fonts still come from external CDNs. My next improvement would be a printable one-page CV view generated from the same content, so the site and my CV can never disagree.

*I reviewed this report against the project record. Where a statement describes my experience, I should confirm or edit it before submission.*
