# AI evidence register

## Evidence method and limits

I used an AI assistant for portfolio planning, CV-content comparison, design direction, implementation, and quality review. The exact user prompts below are quoted from the visible conversation record. The AI-action column is an outcome summary reconstructed from the current source files and documentation; it is not a verbatim copy of every assistant reply. The working directory does not contain the complete conversation export, exact per-message timestamps, or model/version labels. I have marked those gaps instead of recreating dialogue that is not available. If my assessor requires complete prompt-and-response transcripts, I must attach an export of the original conversation.

## Meaningful prompt and outcome register

The prompt text below is quoted from the visible user conversation. Where I quote only a material excerpt, I label it as an excerpt. Each outcome is a concise reconstruction from the project files, not the original full assistant response.

### AI-01 — Initial brief

**My prompt:** “we need to create portfolio website. Write me Software Engineer, not full stack. Make some 3d background, that reacts to cursor.”

**Outcome summary:** The site uses Software Engineer as my role and a cursor-reactive hero.

**My evaluation:** Accepted after checking the document title and hero. Evidence: `dist/index.html`, `dist/app.js`.

### AI-02 — CV comparison

**My prompt:** “check my CV with website. If some things are not sufficient, then write them”

**Outcome summary:** My CV-backed projects, outcomes, employment, education, skills, and achievements were compared with the existing portfolio. Missing biography details were identified for me to supply.

**My evaluation:** Accepted with factual review. Evidence: `docs/02-content-privacy.md`, `docs/01-requirements-and-backlog.md`.

### AI-03 — Current role

**My prompt:** “what about my current job?”

**Outcome summary:** I added my current Arqa CC Software Engineer role (October 2026–present) from my CV.

**My evaluation:** Accepted after checking the dates and role wording. Evidence: `dist/index.html`.

### AI-04 — UX/UI guidance

**My prompt:** “What best UX/UI designers use? What techniques or layouts, color palettes they use to make best portfolio websites? What the most beautiful portfolio websites look like, animations, hovers, layouts, etc?”

**Outcome summary:** The advice emphasized hierarchy, scannable projects, restrained color, purposeful motion, focus, and reduced-motion support. My later excerpt mentioned Figma, GSAP, Three.js, Bruno Simon, and W3C guidance.

**My evaluation:** I used it as design input. The complete reply is not retained. Evidence: `docs/03-design-architecture.md`.

### AI-05 — Redesign

**My prompt excerpt:** “Redesign my website and use the techniques you told me.” I prefaced this request by quoting the UX/UI advice from AI-04 in my message.

**Outcome summary:** I kept a technical visual identity, focused motion in the hero, and calm project sections.

**My evaluation:** Accepted. Evidence: `dist/index.html`, `dist/styles.css`.

### AI-06 — Grid and title motion

**My prompt:** “do in a background some grid, and when user moves cursor, the cursor has some energy shield that moves away that grid. Also, when the website opens, it should show my name and my job title like transforming from random chars to the text. like in a movies it is decrypting. What kind of cool ideas would you add?”

**Outcome summary:** A WebGL cursor-displacement grid and a character-decryption title were implemented. Page content remains in normal document elements and reduced-motion behavior is included.

**My evaluation:** Accepted with a later performance review. Evidence: `dist/app.js`, `dist/styles.css`.

### AI-07 — Continue

**My prompt:** “continue”

**Outcome summary:** Work continued from the portfolio implementation already in progress.

**My evaluation:** Continuation prompt; no standalone assistant response transcript is available.

### AI-08 — Repository delivery

**My prompt:** “commit and push to this repo: https://github.com/SsToRR/portfolio.git”

**Outcome summary:** The source and assignment package were pushed to the `main` branch.

**My evaluation:** Accepted. Evidence: repository and commit history.

### AI-09 — Assignment criteria

**My prompt:** “check my website with this pdf, this is criteria”

**Outcome summary:** The supplied assignment PDF was reviewed and its criteria were mapped against the portfolio and deliverables.

**My evaluation:** Accepted. Requirements, tests, report, AI register, demo file, and presentation were updated.

### AI-10 — Assignment implementation

**My prompt:** “make my website as in the assignment says. Also, if it asks to write some kind of report, write it”

**Outcome summary:** The site and assignment artifacts were aligned to the brief. I was asked to supply missing facts rather than have them invented.

**My evaluation:** Accepted. Evidence: `docs/01` through `docs/06` and `submission/`.

### AI-11 — Source-of-facts request

**My prompt:** “write which of them is in CV. Which of them is not sufficient, then write me and I will write info to you”

**Outcome summary:** CV-supported details were separated from facts that needed my confirmation.

**My evaluation:** Accepted. I supplied the missing facts listed below. Evidence: `docs/02-content-privacy.md`.

### AI-12 — Supplemental facts and course screenshots

**My supplied details:** “Oskemen Bilim innovation school for gifted children, 2019 september - 2024 may. I like playing basketball, snowboarding, volleyball, vibecoding, mma, gym. Also, I have my TikTok account with over 1300 subs and free Telegram channel where I teached programming and algorithms and data structures which in peak moment had over 800 subs. Also for achievement participating in republican olympiad informatics in 10th grade. Future plans: become expert with deep knowledge in Backend, AI and System design.” I also shared course-record screenshots.

**Outcome summary:** These facts and course names were added. Completed courses stop at Spring 2026; Fall 2026 remains marked in progress. GPA and credit totals were left out.

**My evaluation:** Accepted with dates and status preserved. I did not invent a TikTok or Telegram handle. Evidence: `dist/index.html`, `dist/translations.js`, `docs/02-content-privacy.md`.

### AI-13 — Check and polish

**My prompt:** “check it yourself in browser, some things might be off place, maybe some buttons don't work well or the UI looks bad. Look, fix and in the end give me ready website”

**Outcome summary:** An independent code review prompted fixes to idle rendering, touch targets, skip-link focus, and ResizeObserver fallback. I then checked the current build in local Chrome: desktop hero and navigation, DapMeet flow state, Russian translation/title, 390px and 320px layouts, and the 320px mobile menu. Chrome showed zero console messages. The owner-only hosted preview is still stale, and public deployment and human reviews remain pending.

**My evaluation:** Accepted and documented with limits. Evidence: `docs/05-testing.md`. I count the local Chrome desktop/mobile checks as passed, but not as public-host or cross-browser evidence.

## Decisions on AI suggestions

### Accepted

1. I kept one distinctive cursor-reactive 3D moment in the hero and left the project evidence visually calm.
2. I used a concise hero, project summaries with implementation details and scale, and direct navigation to Work, Experience, Learning, About, and Contact.
3. I used reduced-motion handling, visible keyboard focus, larger touch targets, and static fallbacks for the decorative effect.

### Corrected

1. I explicitly corrected the role wording to **Software Engineer** and removed the Full Stack label. I also asked for my current Arqa CC role to be reflected accurately.
2. I reviewed the content added from my course screenshots, kept Spring 2026 as the last completed term, and labeled Fall 2026 in progress.
3. Translation behavior was refined so locale changes also update dynamic title text and copy-email feedback.

### Rejected or withheld

1. I did not let the AI fill CV gaps with guessed school, coursework, hobbies, or goals. I supplied those facts before they were added.
2. I omitted GPA and credit totals from the public portfolio because they were not needed for the assignment's portfolio purpose.
3. I did not invent a TikTok or Telegram URL/handle, teacher feedback, external usability result, or public deployment. I recorded the actual local Chrome walkthrough and its limits.
4. A suggested refresh of the separate owner-only Sites artifact preview was not carried out after automatic approval review rejected copying source to that destination. I recorded the preview as stale and did not attempt a workaround.

## Independent AI source review

An independent AI source reviewer performed a read-only review of `dist/index.html`, `dist/styles.css`, `dist/app.js`, `dist/translations.js`, and the structural test script. Its exact model/version and timestamp are not retained in the local record. The findings recorded were continuous WebGL repainting while idle, small mobile tap targets, a skip link that did not move focus to `<main>`, and unguarded ResizeObserver use. I accepted the fixes: stop drawing when the hero is idle or off-screen, keep a one-time static grid, add a window-resize fallback, make `<main>` focusable, and raise the relevant tap targets to at least 44px. The reviewer did not make edits.

After those changes, 27 earlier structural checks and JavaScript syntax parsing passed. Following my additional education, coursework, and community content, the 29-check suite and syntax parsing passed. A current local Chrome walkthrough also passed for the cases recorded in `docs/05-testing.md`; public-host, keyboard-only, runtime reduced-motion, cross-browser, and human reviews remain open.

## Evidence still required for a complete AI appendix

- Export and attach the complete conversation so the full original assistant responses can be preserved beside the prompts.
- Add the visible AI tool/model/version and timestamps from that export if the interface includes them.
- Keep my evaluation of suggestions and final factual corrections with the transcript.

The information in this register is a transparent summary based on the conversation prompts and project artifacts available to me. It is not a claim that a complete chat transcript is included.
