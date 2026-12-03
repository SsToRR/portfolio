# Requirements and delivery plan

## Product brief

**Audience:** recruiters, engineering teams, collaborators, and the course assessor.  
**Goal:** make Miras’s Software Engineer profile, current Arqa CC role, strongest evidence, and contact route understandable on the first screen, with supporting experience and education below.  
**In scope:** public professional portfolio content, three languages, project evidence, contact and public profiles, a Finder-inspired folder tree with a focused content pane, responsive folder drawer, accessible navigation, cursor-reactive grid, reduced-motion fallback, interactive engineering visualizations, and assignment documentation.
**Out of scope:** account/login, analytics, a message form or backend, private CV details, invented coursework or biographical details, and paid hosting/domain purchase.

## Constraints and risks

- The only factual source available for biography is the supplied CV plus existing owner-approved portfolio content.
- The assignment names InfinityFree and HTTPS. An account, selected free subdomain, upload, and public deployment are still required.
- The CV did not include high school, university course history, hobbies, teaching-channel reach, or future study focus. Miras supplied these details on 1 December 2026; course records are shown through Spring 2026 as completed and Fall 2026 as in progress.
- IBM Plex Mono loads from Google Fonts and Medeo Pixel from the Medeo font CDN. Local monospace fallbacks remain available if either request fails. Medeo Pixel uses a square pixel shape and supports the page’s English, Russian, and Kazakh text.
- WebGL support and clipboard permissions vary by browser; neither is needed to read the content or use mail/social links.
- On 3 December 2026, the owner reported that a second-person usability test succeeded and that the Kazakh and Russian translations were judged good. Tester/reviewer identities, task script, and detailed notes were not recorded. Teacher checkpoint feedback remains pending.

## Functional requirements

| ID | Requirement | Priority | Acceptance evidence |
|---|---|---:|---|
| FR-01 | Identify Miras as a **Software Engineer** in the page title and hero. | Must | Hero and document title use the correct role in all languages. |
| FR-02 | Present selected projects with role, implementation detail, technology, and available scale/outcomes. | Must | DapMeet, 2GIS automation, and Arqa project evidence appear without unsupported metrics. |
| FR-03 | Show current and previous work chronologically, including Arqa CC as current and the two KTL entries from the supplied screenshot. | Must | Career folder includes five CV-backed positions and screenshot-backed KTL experience and coaching entries. |
| FR-04 | Show secondary and university education, course history, and work-based applied learning. | Must | Oskemen Bilim Innovation School and KBTU dates appear; courses through Spring 2026 are listed, and Fall 2026 is marked in progress. |
| FR-05 | Provide English, Kazakh, and Russian page versions and a keyboard-operable language switcher. | Must | Every visible content string, metadata title/description, and accessible label is translated; `<html lang>` changes. |
| FR-06 | Provide working folder navigation, a compact mobile folder drawer, email link/copy action, social links, and project-flow interaction. | Must | Selecting a folder updates the content pane and breadcrumb; deep links, browser history, keyboard state, and contact feedback work. |
| FR-07 | Provide a cursor-reactive grid shield and an opening decryption title. | Should | WebGL interaction is decorative; reduced-motion and unsupported-WebGL paths preserve page content. |
| FR-08 | Provide a privacy statement and contact without a message form. | Must | No analytics or form; privacy copy describes local language storage and external links. |
| FR-09 | Use the supplied professional profile while omitting private address/phone fields. | Must | Public content inventory records the decision. |
| FR-10 | Provide assignment source, design, privacy, AI, test, report, and demo records. | Must | Deliverables appear under `docs/` and `submission/`; incomplete evidence is labeled. |

## Non-functional requirements

| ID | Requirement | Acceptance evidence |
|---|---|---|
| NFR-01 | Responsive from 320px through desktop; no avoidable horizontal overflow. | Mobile/tablet/desktop viewport checks. |
| NFR-02 | Semantic HTML, landmarks, heading order, keyboard access, visible focus, and descriptive names. | Static and manual accessibility checks. |
| NFR-03 | Respect `prefers-reduced-motion`; motion never blocks content or navigation. | Reduced-motion code path review and browser check. |
| NFR-04 | Maintainable source with content separated from presentation and locale strings separated from interaction logic. | HTML/CSS/JS/translation files separated; no build tooling. |
| NFR-05 | Keep performance and failure behavior reasonable on mobile. | WebGL resolution capped; low-power context; page remains usable without it. |
| NFR-06 | Protect privacy and avoid secrets, analytics, and unnecessary personal data. | Source/content scan and documented inventory. |
| NFR-07 | Use UTF-8 and correct language metadata. | UTF-8 meta tag and language switch updates document language. |
| NFR-08 | Public release must use the required free host and HTTPS; do not buy a domain/plan. | Pending until owner supplies InfinityFree account/subdomain and deployment is checked. |

## User stories and acceptance criteria

### US-01 — Understand the engineer’s profile

**As a recruiter**, I want to know Miras’s role and focus immediately so that I can decide whether to review the work.

- **Given** the home page has loaded, **when** I view the hero, **then** I see “Software Engineer”, location, a concise engineering summary, and a path to selected work.

### US-02 — Inspect evidence

**As an engineering lead**, I want to see project ownership, implementation, and scale so that I can assess relevant experience.

- **Given** I open Selected work, **when** I scan the three projects, **then** each has a clear role and technical description, and only CV-backed scale figures are shown.

### US-03 — Find current employment

**As a visitor**, I want to distinguish the current job from past roles so that the timeline is clear.

- **Given** I open Experience, **when** I read the first entry, **then** Arqa CC appears as Software Engineer from October 2026 to present.

### US-04 — Choose a language

**As a Kazakh- or Russian-speaking visitor**, I want to read the complete page in my language.

- **Given** the page is in any supported language, **when** I activate ҚАЗ or RU by mouse or keyboard, **then** content, metadata, accessible labels, and `<html lang>` update and the selected state is announced.

### US-05 — Review education and learning evidence

**As an assessor or recruiter**, I want to distinguish completed coursework from the current semester so that the academic record is clear.

- **Given** I open Learning, **when** I scan the semester groups, **then** completed terms run through Spring 2026 and Fall 2026 is explicitly marked in progress.

### US-06 — Use the page on a phone or without motion

**As a visitor on a small screen or with reduced-motion preferences**, I want the content and controls to remain usable.

- **Given** a 320px viewport or `prefers-reduced-motion: reduce`, **when** I navigate the page, **then** navigation, text, project details, and contact stay usable and unnecessary motion is suppressed.

### US-07 — Contact Miras safely

**As a recruiter**, I want a direct email and public professional links without submitting my data into a form.

- **Given** I reach Contact, **when** I activate the email, copy button, GitHub, or LinkedIn, **then** the expected mail/copy/external destination is available with clear feedback and no form submission.

## Prioritized backlog and iterations

### Iteration 1 — Content and structure

1. P0: inspect CV and assignment, define content/privacy boundaries.
2. P0: build semantic sections for hero, work, experience, applied learning, education, achievements, and contact.
3. P0: add three locale versions and language persistence.
4. P1: implement mobile navigation, project details, and contact feedback.
5. P1: document requirements, sitemap, design decisions, and privacy inventory.

### Iteration 2 — Quality and handoff

1. P0: review translation coverage, metadata, keyboard access, and reduced-motion handling.
2. P0: execute and record the test matrix; fix observed defects.
3. P0: create report, AI evidence register, demo instructions, source package, and slide deck.
4. P1: push the reviewed source and create a static upload archive.
5. P0 external: upload to InfinityFree, validate the public HTTPS URL on multiple devices, and attach screenshots.

### Iteration 3 — "Trace" redesign (4 Dec 2026)

- [x] Commit iteration 2 before the redesign (`5cb5ca8`).
- [x] New concept and visual system; role title updated to "Full-stack software engineer" per the current CV.
- [x] Trace-waterfall navigation, timeline waterfall, coursework console, endpoint cards.
- [x] KK / RU / EN for every visible string, title and meta description.
- [x] Structural test suite rewritten (`scripts/verify_site.py`, 25 checks) and browser check script added.
- [ ] Owner review of Kazakh/Russian wording.
- [ ] Manual test with another person; InfinityFree deployment; regenerate report PDF and presentation.

## Checkpoint log

This is a self-audit, not teacher feedback. No teacher comments or checkpoint approvals were supplied or recorded.

| Assignment checkpoint | Self-review result | Evidence / outstanding item |
|---|---|---|
| 1 — Requirements | Requirements, user stories, risks, and two-iteration backlog are documented. | This plan and `submission/01_Report.pdf`; teacher review not recorded. |
| 2 — Design | Sitemap, desktop/mobile wireframes, language sequence, component diagram, architecture, and trade-offs are documented. | `docs/03-design-architecture.md`; teacher review not recorded. |
| 3 — Prototype | Three-language static portfolio uses a desktop folder tree, a content pane, and a mobile folder drawer. | `dist/`; visual review of the current redesign still needs a supported browser session. |
| 4 — Quality | Structural checks cover folder selection, deep links, translations, touch targets, and reduced-motion states. | `docs/05-testing.md`; keyboard-only, browser layout, runtime reduced-motion, cross-browser, and public-host checks are recorded accurately as complete or pending. |
| 5 — Launch | Static upload archive and demo checklist are prepared. | Public InfinityFree HTTPS deployment, live tests, screenshots, release tag, and teacher review are not complete. |

Additional project-state records:

- The owner-only preview still serves the previous release. Automatic approval review rejected exporting the updated source to the separate Sites artifact repository. This action must not be retried through another route without explicit authorization.
- The assignment's named host is InfinityFree with its free HTTPS subdomain. GitHub is the source repository and does not, by itself, satisfy that hosting criterion.
- The owner reports a successful second-person usability test and good Kazakh/Russian translation feedback. The tester/reviewer identities and detailed evidence were not supplied. Teacher checkpoint feedback has not been supplied.
