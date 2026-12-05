# Requirements and delivery plan

Current baseline: iteration 3.11 ("Trace"), released as `v1.0.9` on 5 December 2026 (`v1.0.9` adds the agentic-review security fixes) (first release `v1.0`, same day). Earlier baselines (iterations 1–2, the single page and the folder explorer) are summarised in the history section at the end and preserved in git (`5cb5ca8`).

## Product brief

**Audience:** recruiters, engineering teams, collaborators and the course assessor.
**User goals:** understand within seconds who Miras is (a full-stack software engineer with backend depth); inspect real evidence (projects, roles, metrics); check education and coursework; read in Kazakh, Russian or English; contact him without a form.
**Scope:** a dependency-free static site (HTML, CSS, JavaScript) in three languages: a service-graph home page, projects, experience timeline, education with coursework, achievements, interests and extracurricular activities, future plans, contact with a privacy note, and the assignment documentation.
**Exclusions:** accounts or authentication, analytics, contact forms, a backend, paid hosting or domain, private identifiers (phone, address, GPA, grades, documents) and invented facts.

## Constraints and risks

| ID | Constraint / risk | Mitigation |
|---|---|---|
| R-01 | The only factual sources are the CV and details Miras supplied (`docs/02-content-privacy.md`). | Tests 10–12 check CV facts; no metric appears without a CV source. |
| R-02 | The brief asks for a free InfinityFree subdomain over HTTPS; nothing may be bought. InfinityFree did not work for Miras (4 Dec 2026). | Static site with no server code, so it runs on any static host. Deployed to Vercel's free Hobby plan instead (HTTPS, free `*.vercel.app` subdomain, nothing bought); the deviation is recorded in the report. The InfinityFree upload archive is kept at `submission/portfolio-static-upload.zip`. |
| R-03 | Similar sites from other students are failed. | An original concept (the site as a system architecture); damir.top was used only as a bar for originality. |
| R-04 | Fonts come from Google Fonts and can fail. | System fallbacks; test T3-31 blocks the font CDNs (Medeo CDN until iteration 3.5). |
| R-05 | Rich motion can hurt accessibility and slow devices. | Reduced-motion path, canvas renders only on demand, every module wrapped in `safe()`. |
| R-06 | Machine translation can mislead. | Miras reviews KK/RU; course titles stay in official English. |
| R-07 | AI-generated code or claims can be wrong. | Tests, screenshots and a recorded review of every AI change (`docs/04`). |

## Functional requirements

| ID | Requirement | Priority |
|---|---|---:|
| FR-01 | The home page introduces Miras: name, role "Full-stack software engineer", a one-sentence introduction and location in one card, with a service graph whose eight nodes link to every section. | Must |
| FR-02 | Projects show four production systems, each with route, organisation and dates, a short description, a data pipeline and CV-backed metrics. | Must |
| FR-03 | Experience shows seven roles on a real timeline (Sep 2022 → present); selecting a role shows its details. Arqa CC is current. | Must |
| FR-04 | Education shows KBTU (Information Systems, 2024–2028), the previous school, and completed coursework by semester, with Fall 2026 marked in progress. | Must |
| FR-05 | Every screen offers a Kazakh / Russian / English switcher; the choice updates all content, title, meta description and accessible labels, sets `<html lang>`, persists locally and can be deep-linked with `?lang=`. | Must |
| FR-06 | Navigation: graph nodes, a trace rail (desktop) or Menu sheet (mobile), a skip link and in-page anchors work with mouse, touch and keyboard. | Must |
| FR-07 | Achievements, hobbies, extracurricular activities (teaching channel, TikTok) are presented. (Spoken languages were removed in iteration 3.5 as extra.) | Must |
| FR-08 | Future study and career plans are presented. | Must |
| FR-09 | Contact offers email (with copy and feedback), GitHub and LinkedIn, plus a short privacy statement, and no form. | Must |
| FR-10 | Decorative engineering interactions (BFS background with a 429 rate limiter, chaos mode, architecture x-ray, spine, "request completed") never block content and have reduced-motion and no-JavaScript fallbacks. | Should |
| FR-11 | The footer shows real data only: page load time from Navigation Timing and the commit hash of the packaged build. | Should |
| FR-12 | Assignment records (requirements, privacy, design, AI evidence, tests, reflection, report, demo, slides) are kept in `docs/` and `submission/`. | Must |

## Non-functional requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | Usable from 320px to wide desktop with no horizontal overflow. |
| NFR-02 | Accessibility | Semantic landmarks, one `h1`, keyboard operation, visible focus, 44px touch targets, decorative layers hidden from assistive technology. |
| NFR-03 | Motion | `prefers-reduced-motion` removes non-essential motion; content never depends on animation. |
| NFR-04 | Maintainability | Content (HTML + `i18n.js`) separate from presentation (CSS) and behaviour (independent `app.js` modules); no build step or dependencies. |
| NFR-05 | Performance | No framework; canvas draws only while something moves; works when third-party fonts fail. |
| NFR-06 | Privacy and security | No analytics, cookies, forms, secrets or private identifiers; external links use `noopener noreferrer`; only the language choice is stored locally. |
| NFR-07 | Internationalisation | UTF-8; correct `lang`; Kazakh letters render in every font used. |
| NFR-08 | Hosting | Published on free hosting over HTTPS with nothing bought: Vercel (`https://ibrayev-miras.vercel.app/`), replacing InfinityFree, which did not work. |
| NFR-09 | Usability | A first-time visitor can see who Miras is and how to reach every section without scrolling or instructions. |
| NFR-10 | Compatibility | Works in current Chromium, Firefox and WebKit (Safari) engines. |

## User stories and acceptance criteria

**US-01 — Understand the profile (recruiter).** As a recruiter, I want to see who Miras is immediately, so I can decide whether to read further.
- **AC-01** — *Given* the home page loads at 1440×900 or 390×844, *when* I look at the first screen, *then* I see the name, the role "Full-stack software engineer", a one-sentence introduction, the location (Almaty), and links to every section.

**US-02 — Inspect evidence (engineering lead).** As an engineering lead, I want to see real systems with scale, so I can assess relevant experience.
- **AC-02** — *Given* I open Projects, *when* I scan the four cards, *then* each shows a description, a data pipeline and CV-backed numbers without needing hover.

**US-03 — See the current job (visitor).** As a visitor, I want to tell the current role from past ones.
- **AC-03** — *Given* I open Experience, *when* it loads, *then* Arqa CC (Oct 2026 — present) is selected first, and selecting another role by click or arrow key shows exactly one detail card.

**US-04 — Read in my language (Kazakh- or Russian-speaking visitor).** As a Kazakh- or Russian-speaking visitor, I want the whole site in my language.
- **AC-04** — *Given* any page state, *when* I press ҚАЗ, РУС or ENG, *then* content, title, meta description, accessible labels and `<html lang>` change, and the choice is kept after reload.
- **AC-05** — *Given* a link with `?lang=kk` or `?lang=ru`, *when* I open it, *then* the site opens in that language.

**US-05 — Review coursework (assessor).** As an assessor, I want to tell completed courses from the current semester.
- **AC-06** — *Given* the Education console, *when* I change the semester with a click or the arrow keys, *then* the table and the SQL query show that term, and Fall 2026 is marked in progress.

**US-06 — Use a phone or reduced motion (visitor).** As a visitor on a phone or with reduced motion, I want everything to stay usable.
- **AC-07** — *Given* a 390px screen, *when* I browse every section and open the Menu, *then* there is no horizontal overflow, and the Menu closes with Escape.
- **AC-08** — *Given* `prefers-reduced-motion: reduce`, *when* the page loads, *then* packets and the custom cursor are off and all content is visible.

**US-07 — Contact safely (recruiter).** As a recruiter, I want to reach Miras without submitting data into a form.
- **AC-09** — *Given* Contact, *when* I press copy, *then* the address is copied with feedback in my language; GitHub and LinkedIn open safely in a new tab; there is no form.

**US-08 — Verify the engineering (assessor).** As an assessor, I want to see how the site is built.
- **AC-10** — *Given* any screen, *when* I press X or the x-ray button, *then* the main components are outlined and labelled with the real file and function that implement them.
- **AC-11** — *Given* the packaged release, *when* I read the footer, *then* it shows the commit hash the release was built from.

**US-09 — Trust the privacy (visitor).** As a visitor, I want to know what the site does with my data.
- **AC-12** — *Given* the privacy note, *when* I read it, *then* it states local language storage and both font sources, and the site contains no phone, address, grades or documents.

**US-10 — Open the public site (anyone).** As anyone, I want to open the public site securely.
- **AC-13** — *Given* the public HTTPS URL on Vercel, *when* I open it on desktop and phone, *then* every language, section and asset loads with no broken links.
- **AC-14** — *Given* the site, *when* the font CDNs fail or JavaScript is disabled, *then* the content is still readable.

## Prioritized backlog and iterations

| Iteration | Date | Goal | Status |
|---|---|---|---|
| 1 | Nov 2026 | Content and structure: single page, CV-backed evidence, three languages | Done (history) |
| 2 | 1–3 Dec 2026 | Folder-explorer redesign, pixel typography, supplied school/coursework details, first test suite | Done; saved as `5cb5ca8` |
| 3 | 4 Dec 2026 | "Trace" redesign for originality: trace navigation, timeline, SQL console, service-graph home | Done (`0166a2f`, `c90025f`) |
| 3.1 | 4 Dec 2026 | Spine, chaos mode, 429 limiter, x-ray, build stamp, pixel accents; fixed the BFS click bug | Done |
| 3.2 | 4 Dec 2026 | First-visitor design audit, 11 items (`docs/07-design-audit.md`); assignment compliance pass | Done |
| 3.3 | 5 Dec 2026 | Owner feedback "overwhelming": stack as layer diagram, /beyond counters + icons + CEFR bars, /next roadmap, project details collapsed (`docs/07`, B1–B4) | Done |
| 4 | 5 Dec 2026 | Launch: Vercel deploy, live checks (AC-13), screenshots, release tag `v1.0` | Done |
| 3.4 | 5 Dec 2026 | Owner feedback "make it ours, less overwhelming": warm palette + Unbounded headings, Player 1 card with XP bar, free-throw mini-game, home pills, /about skill tree with logos, Arqa CC featured in /work, ◀ ▶ role card, school logos, /beyond inventory, centred /contact block, instruction text removed (`docs/07`, B6) | Done; released as `v1.0.2` |
| 3.5 | 5 Dec 2026 | Owner review of 3.4: home nodes back to mini blocks with icons, hero lede, XP bar and pixel hover removed, request line inside the card which answers 429 when throttled, tree root "Tech stack", Arqa CC architecture diagram + equal tiles, AMORIX project card (2×2), centred role card with instant switching, centred logos, languages removed (`docs/07`, B7) | Done (local) |
| 3.6 | 5 Dec 2026 | Owner review: hero card reduced to name, role and one request/location row (PLAYER 1, handle, online dot and HTTP/2 removed); tech stack regrouped into six categories (Backend, Data, Frontend, AI, DevOps, Testing & automation) with a one-line purpose per tool; release `v1.0.3` | Done |
| 3.7 | 5 Dec 2026 | Owner question "make the main block white?": hero card on cream (the only light object on the page, same material as /contact) with darker orange for contrast, one-sentence introduction restored under the name (meets the brief's "short introduction"), hatching removed from graph nodes, /next node uses a line icon, x-ray button no longer wraps on phones; release `v1.0.4` | Done |
| 3.8 | 5 Dec 2026 | Owner: cream card "too contrast". Three mock-ups (ember, espresso, solid orange); owner chose "ember": dark card lit from inside with an orange corner glow, thin orange edge and halo; intro sentence kept; release `v1.0.5` | Done |
| 3.9 | 5 Dec 2026 | Owner-approved design critique: even card glow (no hot corner), role in normal case, intro line break fixed; graph blocks became system-design components (doc, svc ×5, db, pkg, metrics, ext, queue, 200 OK) with orthogonal connectors that touch block edges, symmetric spacing, Contact emphasised as the response; release `v1.0.6` | Done |
| 3.10 | 5 Dec 2026 | Owner: "the smaller blocks look awful", tree "everything looks orange", animation not smooth, some arrows disappear. Fixed the disappearing-line bug; tree with neutral lines, brand-tinted tool cards and a staged open animation; an isometric home was mocked up twice and rejected by the owner; the graph became minimal labels on wires with round ports; release `v1.0.7` | Done |
| 3.11 | 5 Dec 2026 | Owner: the section nodes are "the weakest part of the page". Three directions mocked on the real page (node-editor block, label capsule, selection frame); owner chose the label capsule `/route │ Title` and asked for capsules on phones too: one column of capsules on a trunk wire below 900px; tablet and no-JS edge cases fixed (`docs/07`, B12); release `v1.0.8` | Done |

Open backlog (priority order):
1. P1 — A printable one-page CV view generated from the same content (next improvement).

Done on 4 Dec 2026: Miras reviewed the Kazakh and Russian wording of iterations 3.1–3.2 and approved it; Miras reported that a manual test of iteration 3.2 with another person went well.

## Checkpoint log

No teacher comments or checkpoint approvals have been supplied, so none are recorded; this is a self-audit. What changed at each step is listed above and in the git history.

| Checkpoint | Self-review result | Outstanding |
|---|---|---|
| 1 — Requirements | Brief, 12 FR, 10 NFR, 10 user stories with AC-01…AC-14, risks, backlog | Teacher approval not recorded |
| 2 — Design | Sitemap, desktop and mobile wireframes, sequence and component diagrams, decisions (`docs/03`) | Teacher approval not recorded |
| 3 — Prototype | Iteration 3.2 running locally, then on Vercel; repository structure; risks R-01…R-07 | — |
| 4 — Quality | Traceability for every AC; 35 structural checks plus browser checks in 3 engines; AI review with accepted, corrected and rejected findings; second-person test and KK/RU review reported good by Miras | — |
| 5 — Launch | Public URL https://ibrayev-miras.vercel.app/, live checks 27/27 + 11/11, screenshots in `docs/screenshots/`, tag `v1.0`, demo script | Teacher approval not recorded |

## History: iterations 1–2

Iteration 2 required a folder-tree explorer with a WebGL "energy shield" grid, a decryption title and the role "Software Engineer". On 4 December 2026 Miras approved the title "Full-stack software engineer", matching his current CV, and chose a full redesign for originality. The iteration 2 requirements are preserved in git (`5cb5ca8:docs/01-requirements-and-backlog.md`). On 3 December 2026 Miras reported that a second-person usability test of iteration 2 succeeded and that the Kazakh and Russian translations were judged good; tester identities and notes were not recorded.
