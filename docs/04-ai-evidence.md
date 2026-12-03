# AI evidence register

## Evidence method and limits

I used an AI assistant for portfolio planning, CV-content comparison, design direction, implementation, and quality review. The exact user prompts below are quoted from the visible conversation record. The AI-action column is an outcome summary reconstructed from the current source files and documentation; it is not a verbatim copy of every assistant reply. The working directory does not contain the complete conversation export, exact per-message timestamps, or model/version labels. I have marked those gaps instead of recreating dialogue that is not available. If my assessor requires complete prompt-and-response transcripts, I must attach an export of the original conversation.

## Meaningful prompt and outcome register

The prompt text below is quoted from the visible user conversation. Where I quote only a material excerpt, I label it as an excerpt. Each outcome is a concise reconstruction from the project files, not the original full assistant response.

### AI-01 - Initial brief

**My prompt:** “we need to create portfolio website. Write me Software Engineer, not full stack. Make some 3d background, that reacts to cursor.”

**Outcome summary:** The site uses Software Engineer as my role and a cursor-reactive hero.

**My evaluation:** Accepted after checking the document title and hero. Evidence: `dist/index.html`, `dist/app.js`.

### AI-02 - CV comparison

**My prompt:** “check my CV with website. If some things are not sufficient, then write them”

**Outcome summary:** My CV-backed projects, outcomes, employment, education, skills, and achievements were compared with the existing portfolio. Missing biography details were identified for me to supply.

**My evaluation:** Accepted with factual review. Evidence: `docs/02-content-privacy.md`, `docs/01-requirements-and-backlog.md`.

### AI-03 - Current role

**My prompt:** “what about my current job?”

**Outcome summary:** I added my current Arqa CC Software Engineer role (October 2026-present) from my CV.

**My evaluation:** Accepted after checking the dates and role wording. Evidence: `dist/index.html`.

### AI-04 - UX/UI guidance

**My prompt:** “What best UX/UI designers use? What techniques or layouts, color palettes they use to make best portfolio websites? What the most beautiful portfolio websites look like, animations, hovers, layouts, etc?”

**Outcome summary:** The advice emphasized hierarchy, scannable projects, restrained color, purposeful motion, focus, and reduced-motion support. My later excerpt mentioned Figma, GSAP, Three.js, Bruno Simon, and W3C guidance.

**My evaluation:** I used it as design input. The complete reply is not retained. Evidence: `docs/03-design-architecture.md`.

### AI-05 - Redesign

**My prompt excerpt:** “Redesign my website and use the techniques you told me.” I prefaced this request by quoting the UX/UI advice from AI-04 in my message.

**Outcome summary:** I kept a technical visual identity, focused motion in the hero, and calm project sections.

**My evaluation:** Accepted. Evidence: `dist/index.html`, `dist/styles.css`.

### AI-06 - Grid and title motion

**My prompt:** “do in a background some grid, and when user moves cursor, the cursor has some energy shield that moves away that grid. Also, when the website opens, it should show my name and my job title like transforming from random chars to the text. like in a movies it is decrypting. What kind of cool ideas would you add?”

**Outcome summary:** A WebGL cursor-displacement grid and a character-decryption title were implemented. Page content remains in normal document elements and reduced-motion behavior is included.

**My evaluation:** Accepted with a later performance review. Evidence: `dist/app.js`, `dist/styles.css`.

### AI-07 - Continue

**My prompt:** “continue”

**Outcome summary:** Work continued from the portfolio implementation already in progress.

**My evaluation:** Continuation prompt; no standalone assistant response transcript is available.

### AI-08 - Repository delivery

**My prompt:** “commit and push to this repo: https://github.com/SsToRR/portfolio.git”

**Outcome summary:** The source and assignment package were pushed to the `main` branch.

**My evaluation:** Accepted. Evidence: repository and commit history.

### AI-09 - Assignment criteria

**My prompt:** “check my website with this pdf, this is criteria”

**Outcome summary:** The supplied assignment PDF was reviewed and its criteria were mapped against the portfolio and deliverables.

**My evaluation:** Accepted. Requirements, tests, report, AI register, demo file, and presentation were updated.

### AI-10 - Assignment implementation

**My prompt:** “make my website as in the assignment says. Also, if it asks to write some kind of report, write it”

**Outcome summary:** The site and assignment artifacts were aligned to the brief. I was asked to supply missing facts rather than have them invented.

**My evaluation:** Accepted. Evidence: `docs/01` through `docs/06` and `submission/`.

### AI-11 - Source-of-facts request

**My prompt:** “write which of them is in CV. Which of them is not sufficient, then write me and I will write info to you”

**Outcome summary:** CV-supported details were separated from facts that needed my confirmation.

**My evaluation:** Accepted. I supplied the missing facts listed below. Evidence: `docs/02-content-privacy.md`.

### AI-12 - Supplemental facts and course screenshots

**My supplied details:** “Oskemen Bilim innovation school for gifted children, 2019 september - 2024 may. I like playing basketball, snowboarding, volleyball, vibecoding, mma, gym. Also, I have my TikTok account with over 1300 subs and free Telegram channel where I teached programming and algorithms and data structures which in peak moment had over 800 subs. Also for achievement participating in republican olympiad informatics in 10th grade. Future plans: become expert with deep knowledge in Backend, AI and System design.” I also shared course-record screenshots.

**Outcome summary:** These facts and course names were added. Completed courses stop at Spring 2026; Fall 2026 remains marked in progress. GPA and credit totals were left out.

**My evaluation:** Accepted with dates and status preserved. I did not invent a TikTok or Telegram handle. Evidence: `dist/index.html`, `dist/translations.js`, `docs/02-content-privacy.md`.

### AI-13 - Check and polish

**My prompt:** “check it yourself in browser, some things might be off place, maybe some buttons don't work well or the UI looks bad. Look, fix and in the end give me ready website”

**Outcome summary:** An independent code review prompted fixes to idle rendering, touch targets, skip-link focus, and ResizeObserver fallback. I then checked the current build in local Chrome: desktop hero and navigation, DapMeet flow state, Russian translation/title, 390px and 320px layouts, and the 320px mobile menu. Chrome showed zero console messages. The owner later reported a successful second-person usability test and good Kazakh/Russian translation feedback. Public deployment and detailed test/review records remain pending.

**My evaluation:** Accepted and documented with limits. Evidence: `docs/05-testing.md`. I count the local Chrome desktop/mobile checks as passed, but not as public-host or cross-browser evidence.

### AI-14 - Originality concepts and pixel typography

**My prompt:** “1, 2, 3, 11, 5, 12, 16. Also, make the font like in minecraft.” I selected those numbered ideas from the brainstorm: DapMeet data river, algorithm garden, unfolding architecture, branching career map, scroll-to-compile page map, 2GIS review wall, and language transition.

**Outcome summary:** I added a linked portfolio path that responds to scroll progress, a work/education/community career map, DapMeet’s moving data-flow and architecture disclosure, an interactive review-volume wall with workflow controls, and a breadth-first-search grid that returns a shortest path. The locale switch uses a brief grid transition. Tiny5 is used for pixel-style display headings and IBM Plex Mono remains in body copy. I adjusted Kazakh and Russian title sizes after seeing the localized Kazakh title overlap the map in Chrome.

**My evaluation:** Accepted after reviewing the English, Kazakh, and Russian states and testing the BFS and disclosure controls in local Chrome. The current layout fix is source-checked; its mobile rendering remains to be reviewed. Evidence: `dist/index.html`, `dist/styles.css`, `dist/app.js`, `dist/translations.js`, and `docs/05-testing.md`.

## Decisions on AI suggestions

### Accepted

1. I kept one cursor-reactive hero and calm project sections.
2. I chose Tiny5 for a Minecraft-inspired pixel display style and kept IBM Plex Mono for readable body copy.
3. I used clear project evidence, accessible focus states, reduced motion, and larger touch targets.

### Corrected

1. I enforced the **Software Engineer** title, added my current Arqa CC role, and corrected dates.
2. I added supplied school and course facts, labeled Fall 2026 in progress, and updated dynamic translations.

### Rejected or withheld

1. I supplied missing personal facts myself and omitted GPA; I did not invent social links or teacher feedback.
2. I recorded the local browser pass and owner-reported usability/language feedback without claiming a public launch.
3. I did not retry the owner-only preview write after automatic approval review rejected it.

## Independent AI source review

An independent AI source reviewer checked the HTML, CSS, JavaScript, translations, and tests. I did not retain its model/version or timestamp. It found idle WebGL repainting, small tap targets, a skip link that did not focus `<main>`, and unguarded ResizeObserver use. I fixed these with idle/off-screen pausing, a static grid fallback, 44px targets, a focusable `<main>`, and a resize fallback. The reviewer did not edit files.

After those changes, 27 earlier checks passed; the suite then passed 34/34 with JavaScript parsing. This update adds a language-specific title-size check, bringing the suite to 35 cases. Current Chrome checks covered the desktop hero, the Kazakh and Russian switches, DapMeet architecture disclosure, and BFS completion. The source and screenshot showed the Kazakh title/map overlap; the updated responsive rule has not yet received a fresh browser check. Public hosting, mobile review of this change, keyboard, reduced-motion runtime, and cross-browser checks remain open. Usability and language-review results are owner-reported; detailed records were not retained.
