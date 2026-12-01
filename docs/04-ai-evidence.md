# AI evidence register

## Evidence method

This register summarizes real user prompts and the corresponding design/implementation decisions from the visible conversation history. The result notes are concise summaries, not verbatim assistant transcripts. A full conversation export and dated screenshots were not captured in the working directory; attach them separately if the assessor requires raw transcripts. Do not treat this register as a complete transcript.

## Meaningful interactions

| ID | User prompt / need | AI-assisted work and outcome | Evidence location |
|---|---|---|---|
| AI-01 — Plan | “we need to create portfolio website. Write me Software Engineer, not full stack. Make some 3d background, that reacts to cursor.” | Existing portfolio direction was set to Software Engineer with a cursor-reactive hero. The title and role remain the most prominent message. | `dist/index.html`, `dist/app.js`, initial source history |
| AI-02 — Content review | “check my CV with website. If some things are not sufficient, then write them” | CV details were compared to the site, including projects, metrics, experience, education, skills, and awards. Missing personal facts were separated from supported facts. | `docs/02-content-privacy.md`, `docs/01-requirements-and-backlog.md` |
| AI-03 — Current role | “what about my current job?” | Arqa CC was made the current Software Engineer role (Oct 2026–present), including mobile backend, OTP, admin tooling, Interpay, and Kaspi work from the CV. | `dist/index.html` hero, project and timeline |
| AI-04 — Design direction | “What best UX/UI designers use? What techniques or layouts, color palettes they use to make best portfolio websites?” | Chose clear hierarchy, scannable project evidence, restrained color, purposeful motion, accessible focus states, and reduced-motion support. | `docs/03-design-architecture.md`, `dist/styles.css` |
| AI-05 — Redesign | “Redesign my website and use the techniques you told me” | Kept the warm-black/lime technical identity, gave the hero a single visual moment, and made the project and experience content calmer and easier to scan. | `dist/index.html`, `dist/styles.css` |
| AI-06 — Cursor and title interaction | “do in a background some grid, and when user moves cursor, the cursor has some energy shield that moves away that grid. Also, when the website opens, it should show my name and my job title like transforming from random chars to the text.” | Implemented the WebGL grid displacement/shield and title decryption. The effect respects reduced-motion preferences and stays decorative. | `dist/app.js`, `dist/styles.css` |
| AI-07 — Test and polish | “check it yourself in browser, some things might be off place, maybe some buttons don't work well or the UI looks bad. Look, fix and in the end give me ready website” | Browser review checked the desktop hero, locale states, DapMeet controls, and email-copy feedback. An independent source review then found and prompted fixes to idle rendering, touch-target sizes, skip-link focus, and observer fallback. | `docs/05-testing.md`, independent source-review result |
| AI-08 — Assignment, CV gaps, and supplemental facts | “make my website as in the assignment says. Also, if it asks to write some kind of report, write it.” The user clarified: “write which of them is in CV. Which of them is not sufficient, then write me and I will write info to you” | Read assignment requirements, mapped CV evidence, added three locales, applied learning, privacy/design/test documentation and report. After Miras supplied school dates, course screenshots, hobbies, teaching/community reach, Olympiad participation, and future focus, the site and report were updated and pushed to GitHub. Completed courses run through Spring 2026; Fall 2026 remains marked in progress. The separate Sites preview refresh was rejected by automatic approval review because it would copy source to a distinct artifact repository. | `dist/index.html`, `dist/translations.js`, `docs/02-content-privacy.md`, `submission/01_Report.pdf` |

## AI suggestion decisions

### Accepted

1. Keep one distinctive cursor-reactive 3D moment in the hero and leave project evidence visually calm. Implemented in the shader and project layout.
2. Use a concise hero, project summaries with scale and implementation details, and direct navigation to Work, Experience, Learning, About, and Contact. Implemented in the page structure.
3. Respect reduced motion and provide visible keyboard focus and large touch targets. Implemented in CSS/JS and recorded in the test matrix.

### Corrected

1. The role wording was explicitly corrected to **Software Engineer**. No “Full Stack” label is used. The current Arqa CC position was also elevated to the current-role slot using the CV dates.
2. Localization behavior was refactored after review: locale changes now update decryption text and copy-button feedback as well as static page copy.

### Rejected

1. When the CV lacked the high-school name, course history, hobbies, or future goals, these were withheld and requested from Miras. After he supplied the information and screenshots, the page was updated. The active Fall 2026 courses are labeled in progress, GPA/credit totals are not displayed, and no TikTok/Telegram URLs or handles were invented.

## Code review and limits

- **Independent AI source review:** completed read-only review of `dist/index.html`, `styles.css`, `app.js`, `translations.js`, and the test script.
- Findings: the WebGL loop repainted continuously while idle; some mobile controls were below the 44px target; the skip link did not focus `<main>`; and `ResizeObserver` was used without a feature check.
- Changes accepted: stop rendering when the hero is idle or out of view, retain a one-time static grid, guard `ResizeObserver` and retain window-resize fallback, make `<main>` focusable, and raise mobile language/social/footer touch targets to at least 44px.
- Verification after fixes: the original 27-check Python suite and JavaScriptCore syntax parsing passed. After adding the supplemental education, coursework, and community content, the updated 29-check suite and syntax parsing passed. The Chrome visual pass predates the new content and is explicitly recorded as not repeated.
- The independent reviewer found no unsupported biography claims. No review edits were made by the reviewer.

- **Manual test by another person:** pending. No external tester was supplied.
- **Transcript fidelity:** this file captures prompt excerpts and work outcomes, not the complete message-by-message chat export.
- **AI translation quality:** machine-assisted Kazakh and Russian copy is implemented, but native-speaker review is still recommended before a public launch.
