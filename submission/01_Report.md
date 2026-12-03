# Software Engineering Portfolio - Assignment Report (TSIS #01)

**Student:** Miras Ibrayev

**Programme:** KBTU, Information Systems (2024–2028)

**Role shown on my site:** Full-stack software engineer

**Report date:** 4 December 2026 (Asia/Almaty)

**Project status:** Iteration 3 ("Trace") is built, tested locally in a real browser and committed to GitHub. The InfinityFree HTTPS deployment, deployed-site checks and teacher checkpoint feedback are still pending and are not claimed here.

## 1. Goal and scope

The site introduces me to recruiters, engineering teams, collaborators and my course assessor in Kazakh, Russian and English. It must show who I am and what I build, then give a clear route to the evidence: projects, experience, education, achievements, interests, future plans and contact.

Scope: a dependency-free static site (HTML, CSS, JavaScript) hosted on a free InfinityFree subdomain over HTTPS. Out of scope: accounts and authentication, analytics, contact forms, a backend, paid hosting and private identifiers (phone, address, grades, documents).

## 2. Requirements, planning and content decisions

I wrote 10 functional requirements, 8 non-functional requirements, 7 Given/When/Then user stories and a prioritized backlog (`docs/01-requirements-and-backlog.md`). The project went through three iterations:

- Iteration 1: content and structure (single page, CV-backed evidence, three languages).
- Iteration 2: a Finder-style folder explorer with a WebGL cursor grid, pixel typography and supplied details (school, coursework, teaching, interests, KTL roles).
- Iteration 3 ("Trace", 4 December 2026): a full redesign for originality. The old version is preserved in git (`5cb5ca8`).

Content comes from my CV and details I supplied (see `docs/02-content-privacy.md`). My CV now calls me a Full Stack developer, so iteration 3 uses "Full-stack software engineer" instead of the earlier "Software Engineer" title. GPA, credit totals, phone and address are omitted. Official course titles stay in English in all languages; every surrounding label is translated.

## 3. Design and architecture

**Concept.** The site is my system architecture. The first screen is a service diagram, like a Railway canvas or a whiteboard sequence diagram: I am the central service, and eight numbered edges connect me to the sections (about, projects, experience, education, achievements, beyond code, future plans as a Kafka-style queue, and contact as the final `200 OK`). Packets travel along the edges, nodes can be dragged on desktop, and clicking a node opens its section. Further down, navigation is a trace waterfall: each section is a span whose bar is proportional to its real length and fills as you read.

**Signature interactions.** The hero name gets heavier near the cursor (variable font weight). The background is a dot graph that links to the pointer; clicking empty space runs a real breadth-first search across it, a nod to my ICPC background. Project cards tilt in 3D and reveal their metrics as HTTP response headers. Experience is drawn as a real-time timeline. Coursework is a SQL console with semester tabs. Switching language "re-transcribes" short text with a scramble effect.

**Architecture.** `index.html` holds structure and English copy with `data-i18n` keys; `i18n.js` holds the Kazakh and Russian dictionaries and coursework data; `styles.css` holds tokens, layout and the reduced-motion path; `app.js` holds independent modules wrapped in a `safe()` guard so one failure cannot break the page. The UML component diagram (Mermaid), sitemap, wireframes, language-switch sequence and design trade-offs are in `docs/03-design-architecture.md`.

**Key trade-offs.** (1) A graph and trace-waterfall navigation are original but less conventional, so every node and span also carries a plain translated label, and on phones the graph becomes a tree and the waterfall a normal menu. (2) A 2D canvas replaced WebGL: simpler, renders only on demand, and cannot fail on GPUs without WebGL, at the cost of 3D depth. (3) I avoided every signature idea of the site I took inspiration from (damir.top: terminal framing, shell-command links, numbered comment headers, bracketed links, uptime counter).

## 4. Implementation and quality evidence

- `python3 scripts/verify_site.py`: 25 structural checks pass, covering semantics, fragment links, Kazakh and Russian coverage of every key, CV facts and dates, safe external links, no forms, trackers or secrets, reduced motion, keyboard widgets and breakpoints.
- `scripts/browser_check.py` (Playwright with Chrome): all three languages at 1440×900 and 390×844 set the correct `<html lang>`, produce no JavaScript errors and no horizontal overflow.
- Browser review by the AI agent with screenshots found and fixed four defects: all experience cards visible at once, a misaligned year axis, a cursor covering card text, and graph labels clipping into boxes. Dragging a node was verified not to trigger navigation.
- Accessibility: skip link, visible focus, semantic landmarks, one `h1`, decorative layers `aria-hidden`, keyboard-operable tabs and timeline (arrow keys), Escape closes the menu, 44px touch targets, and no custom cursor or heavy motion for touch or reduced-motion users.
- Security and privacy: static site with no input, forms or secrets; external links use `noopener noreferrer`; only the language choice is stored locally.

Earlier, I reported that a second-person usability test succeeded and that the Kazakh and Russian copy read well (iteration 2). Iteration 3 still needs a manual test with another person and my own review of the new Kazakh and Russian wording.

## 5. Checkpoint self-audit

This is my own evidence-based review, not teacher feedback.

| Checkpoint | Evidence | Status |
|---|---|---|
| 1 - Requirements | FRs, NFRs, user stories, risks, backlog with three iterations | Prepared; teacher review not recorded |
| 2 - Design | Sitemap, wireframes, Mermaid component diagram, language sequence, trade-offs | Prepared; teacher review not recorded |
| 3 - Prototype | Iteration 3 running locally, repository structure, identified risks | Done locally |
| 4 - Quality | 25 structural checks, browser checks in 3 languages, AI review with accepted, corrected and rejected findings | Done locally; manual test of iteration 3 pending |
| 5 - Launch | Upload archive ready | Pending InfinityFree deployment, live checks and screenshots |

## 6. Deployment and remaining limitations

Source: `https://github.com/SsToRR/portfolio` (branch `main`). The assessed deployment target is an InfinityFree free subdomain over HTTPS; the upload archive `submission/portfolio-static-upload.zip` contains the site with `index.html` at the root. I have not yet deployed it, so no public URL is claimed. Remaining work: deploy, test every language, route and asset on the public HTTPS URL, take launch screenshots, tag the release and record the final commit in `04_Demo.txt`. Known limitations: fonts depend on Google Fonts (system fallbacks exist); TikTok and Telegram are mentioned as text because I did not publish their handles.

## 7. Reflection

My first two versions were correct but not memorable. The first was a clean single page; the second turned the portfolio into a file explorer with a WebGL grid and a pixel font. Both covered the assignment, but the course warns that very similar websites fail, and I wanted something that felt like mine rather than like a template with my name on it. So the biggest change from my first prompt to launch was not a feature but the concept.

The idea came from my own work. I spend most of my time designing backends: services, queues, databases and the requests that travel between them. A diagram like the ones I draw before writing code became the home page: me in the centre, my sections as connected services, numbered like a sequence diagram, with future plans as a queue and contact as the final successful response. The rest of the site follows the same metaphor: navigation is a trace, experience is a timeline of spans, coursework is a SQL query, and the background grid runs a real breadth-first search when you click it. Every effect refers to something I have actually done, which is why I think it is original rather than decorative.

Working with an AI agent changed how I verified the work. In iteration 2 the browser was unavailable, so the report had to admit that the new layout had never been visually checked. In iteration 3 the agent drove a real Chrome browser, took screenshots in three languages and at two screen sizes, and found real defects: every experience card showing at once because a CSS rule overrode the `hidden` attribute, a year axis that did not match the bars, a custom cursor that covered card text, and diagram labels that clipped into boxes. It also wrote one wrong test assertion, which I caught when the test failed against correct code. I learned to treat AI output as a draft that must pass tests and visual review, not as a finished answer.

Accuracy stayed the main constraint. Every metric on the site comes from my CV: 4,000+ meetings, 9.5M+ transcript segments, 27 business locations, 1,400+ reviews, the ₸1,850,000 grant. The future-plans queue repeats only goals I actually stated. The three-language requirement meant every label, button, page title and description needed Kazakh and Russian versions, and I kept official course titles in English rather than inventing translations.

What I verified: the structural suite, browser checks without errors or overflow in all three languages, keyboard operation of the timeline and course tabs, and the reduced-motion path in code. What remains: my own review of the Kazakh and Russian text, a manual test of this version with another person, and the InfinityFree deployment with checks on the live HTTPS address. My next improvement would be a printable one-page CV view generated from the same content, so the site and my CV can never disagree.

*I reviewed this report against the project record. Where a statement describes my experience, I should confirm or edit it before submission.*
