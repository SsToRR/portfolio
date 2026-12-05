# AI evidence register

**Student:** Ibrayev Miras · Tuesday 16:00–19:00

## Evidence method and limits

I used an AI assistant for portfolio planning, CV-content comparison, design direction, implementation, and quality review. The exact user prompts below are quoted from the visible conversation record. The AI-action column is an outcome summary reconstructed from the current source files and documentation; it is not a verbatim copy of every assistant reply. The working directory does not contain the complete conversation export, exact per-message timestamps, or model/version labels. I have marked those gaps instead of recreating dialogue that is not available. **Complete transcripts:** for the Claude Code exchanges (AI-17 … AI-23) the exact prompts and complete visible responses are in [`docs/08-ai-transcripts.md`](08-ai-transcripts.md), exported from the session logs; they are also included in `03_AI_Evidence.pdf`. The iteration 1–2 exchanges (AI-01 … AI-16) were made with Codex Luna 6 MAX, whose full replies were not kept.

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

**Outcome summary:** I added the scroll-linked portfolio path, a work/education/community career map, DapMeet’s data river and architecture disclosure, the 2GIS review wall, the BFS playground, and the language transition. Tiny5 was my first display face. I adjusted the Kazakh and Russian title sizes after seeing the Kazakh title overlap the map in Chrome.

**My evaluation:** Accepted after reviewing the English, Kazakh, and Russian states and testing the BFS and disclosure controls in local Chrome. The current layout fix is source-checked; its mobile rendering remains to be reviewed. Evidence: `dist/index.html`, `dist/styles.css`, `dist/app.js`, `dist/translations.js`, and `docs/05-testing.md`.

### AI-15 - Readable pixel typography

**My prompt:** “The font is unreadable. Make it pixelated, but readable too.”

**Outcome summary:** I replaced Tiny5 with square-shaped Medeo Pixel for the hero and section headings. In the later folder-explorer redesign, I kept the pixel face on the role title and returned section headings, body text, labels, and controls to IBM Plex Mono. I adjusted title sizes for the new face; the license and language coverage are recorded in the asset inventory.

**My evaluation:** The source change and structural checks pass. I could not visually confirm the final rendering in this run because the browser access host was unavailable, so desktop and localized mobile typography remain to be checked. Evidence: `dist/index.html`, `dist/styles.css`, `docs/02-content-privacy.md`, and `docs/05-testing.md`.

### AI-16 - Folder-based portfolio and added experience

**My prompt excerpt:** “Может сделать мой опыт, мои навыки, и другие секции как архитектуру папок, и вкладка папок будет слева экрана, а содержание справа? Например как Ibrayev Miras, туда нажимает пользователь, выходит например about me, interests, university, career, contact me… добавь анимации и чистый дизайн. Еще добавь в мой опыт это в скриншоте.”

**Outcome summary:** I reorganized the site into a Finder-inspired explorer with a left folder tree, a right content pane, a breadcrumb, nested links to specific projects and roles, a mobile folder drawer, and short transitions. I added the two KTL entries from the screenshot: school-safety AI work and programming Olympiad coaching, each dated for nine months. The page and assignment records now distinguish these screenshot-backed details from CV-backed roles.

**My evaluation:** Accepted. The site remains dependency-free and keeps the grid shield, decrypting hero, three languages, and reduced-motion support. Source verification is recorded in `docs/05-testing.md`; I could not confirm this redesign visually because browser access is unavailable in this session. Evidence: `dist/index.html`, `dist/styles.css`, `dist/app.js`, `dist/translations.js`, `docs/02-content-privacy.md`, and `docs/03-design-architecture.md`.

### AI-17 - Redesign brief (Claude Code, Opus 5.5, 4 Dec 2026)

**My prompt:** “In downloads Ibrayev Miras Full-stack.pdf and in downloads/telegram desktop/Lesson 14 - Software Engineering - TSIS 01.pdf look at these files, and write me portfolio website. It has to follow TSIS 01, but also has to be unique, aesthetic, minimalistic, clean, related to programming website portfolio. […] For example website damir.top is cool. But don't copy him. […] Let's generate ideas”

**Outcome summary:** The agent read both PDFs and the existing repository, inspected damir.top only to list its signature ideas to avoid (terminal/zsh framing, shell-command contact links, `// 01` headers, bracketed links, uptime counter), and proposed five original concepts. It recommended "The Request / Trace" concept and asked four decisions.

**My evaluation:** Accepted the direction; I chose a mix of concepts, allowed either role title, and asked to commit the previous iteration first.

### AI-18 - Trace implementation (Claude Code, Opus 5.5, 4 Dec 2026)

**My prompt (excerpt):** “You can start writing from Scratch if you want. Or you may continue building from my current website. It is for your expertise as an world's best UX/UI designer. […] mix […] yes”

**Outcome summary:** Previous iteration committed (`5cb5ca8`). New static build: trace-waterfall navigation, proximity-weight hero name, dot-graph canvas with a real breadth-first search on click, live-caption hero text, endpoint cards with response headers and 3D tilt, experience timeline waterfall, SQL-console coursework, KK/RU/EN dictionaries in `dist/i18n.js`. Agent-found defects fixed during its own browser review: all experience cards visible at once (`hidden` overridden by `display:grid`), misaligned year axis, opaque cursor covering card text, and one wrong test assertion.

**My evaluation:** Accepted after my review of the Kazakh and Russian wording on 4 Dec 2026 (see AI-19 to AI-22 and `docs/05-testing.md`).

### AI-19 - Service-graph home and submission refresh (Claude Code, Opus 5.5, 4 Dec 2026)

**My prompt:** “yes. Also, maybe we should make it like in some graphs like here? [image of a microservice diagram] Like, in the main page, there is like blocks connected to each other, and in the center info about me, and the blocks that are connected are the sections. Like in railway you know? What do you think about this idea?”

**Outcome summary:** The agent agreed the idea fits the Trace concept and built a service-graph hero (center card + eight numbered, draggable section nodes, packets on edges, queue-shaped `/next`, `200 OK` contact; tree layout on mobile). It first tried full-text edge labels, saw in screenshots that they clipped on short edges, and replaced them with numbered badges. It then rewrote the report, reflection, demo file and slides for iteration 3, regenerated the PDFs and presentation, and pushed to GitHub.

**My evaluation:** Accepted the design. Report wording to be checked by me before submission.

### AI-20 - Design critique and iteration 3.1 (Claude Code, Opus 5.5, 4 Dec 2026)

**My prompt:** “How else can we make it more unique and original? What features can we add that look niche? What would world's best UX/UI designer would say about our design? What do you think about layout? Maybe we should change font into some pixelated?” I then asked the agent to build its four proposals.

**Outcome summary:** The agent's critique: two navigations competed on the hero, the concept faded below the hero, there were too many effects, and the type had no personality. It built: (1) the trace panel slides away while the graph is on screen, and a "spine" carries the graph's edge down the page with every section header as a node; (2) chaos mode ("inject a failure" takes a random service down with a 503, an incident line and a measured MTTR, then it recovers) and a 429 rate limiter on the BFS background; (3) an architecture X-ray (key X or the topbar button) that labels 16 components with the real `app.js` function that drives them, plus a footer build stamp filled with the commit hash at packaging time; (4) Medeo Pixel accents, a "low-res" pixel flash when hovering the name, and the card tilt removed.

**Defects the agent found while testing:** the background BFS never ran, because the click filter `[tabindex]` also matched `<main tabindex="-1">` (fixed and covered by test 26); a downed node became invisible because a new animation replaced its entrance animation (fixed); X-ray labels overlapped the top bar and ran off the screen edge (fixed).

**My evaluation:** Accepted after my review on 4 Dec 2026, including the KK/RU wording of the new strings.

### AI-21 - First-visitor design audit and fixes (Claude Code, Opus 5.5, 4 Dec 2026)

**My prompts:** “act as if you are seeing my website for the first time. Do a design audit. What should we change? How can we make website more aesthetic or original? Maybe some pages are overwhelming?” and then “write all of the things in some file. Then, fix them one by one and mark it in that file.”

**Outcome summary:** The agent screenshotted every screen and listed 11 findings by priority in `docs/07-design-audit.md` (P0 looks broken, P1 overwhelming/taste, P2 originality), then fixed them one at a time, writing the decision under each. Main changes: a top-bar surface on scroll, the chaos button moved above the fold, a touch-specific hint, project cards cut from six layers to four, duplicate facts removed, the trace panel turned into a slim rail, calmer headlines, orange reserved for live states, Beyond as one even list, and a real "request completed in N s" stamp at the contact.

**Corrected during the work:** squeezing the graph to fit the viewport broke the layout at 1280×720, so the agent changed the plan and moved the control instead (A2 in the audit file).

**My evaluation:** Accepted; I reviewed the new Kazakh and Russian texts on 4 Dec 2026.

### AI-22 - Assignment compliance check (Claude Code, Opus 5.5, 4 Dec 2026)

**My prompt:** “check the project with assignment, fix if something is off, then commit”

**Outcome summary:** The agent compared the project with the TSIS #01 brief and found these gaps: requirement, test and design documents still described iteration 2 (folder explorer, WebGL); acceptance criteria had no IDs and no traceability to tests; ten strings were still English on the KK/RU pages (`og:` metadata, a brand label, pipeline words, "Almaty", header values); the report PDF did not contain the required appendices; the slides file name differed from `05_presentation.pptx`; there was no licence information; the demo script was outdated; and keyboard, reduced-motion, error-handling and cross-browser tests had not been executed. It rewrote docs 01, 03 and 05 (FR/NFR/US with AC-01…AC-14, a traceability table, current sitemap and wireframes), translated the strings, added `scripts/browser_extra_check.py` (11/11 pass in Chromium, Firefox and WebKit), built the report PDF with appendices A–E, renamed and updated the slides, and added `LICENSE.md` and a new demo script.

**Transcripts:** the first export attempt was blocked by the tool's permission check. After I explicitly asked for the prompts and answers to be saved, they were exported to `docs/08-ai-transcripts.md` (see AI-23).

**My evaluation:** Accepted. I named the earlier tool (Codex Luna 6 MAX) for the report and reviewed the KK/RU wording. InfinityFree did not work for me, so I chose GitHub Pages; the agent added a deployment workflow and recorded the deviation.

### AI-23 - Final answers, GitHub Pages, push and transcripts (Claude Code, Opus 5.5, 4 Dec 2026)

**My prompts:** “1. Codex Luna 6 MAX 2. they are alright 3. it is good bro 4. I will do it on github pages. InfinityFree not working 5. push it for me” and then “save the prompts and answers as the assignment asks”

**Outcome summary:** The agent named Codex Luna 6 MAX as the iteration 1–2 platform in the report, recorded my KK/RU approval and the second-person test (without inventing tester details), and pointed out that the brief requires InfinityFree, so GitHub Pages is recorded as a hosting deviation in the requirements, report, demo file and slides. It added `.github/workflows/pages.yml`, which runs the structural checks, writes the commit hash into the footer and publishes `dist/`. The complete transcripts were exported to `docs/08-ai-transcripts.md`, and the PDFs were rebuilt, committed and pushed.

**My evaluation:** Accepted. I still have to enable Pages (Source: GitHub Actions) and check the live site.

### AI-24 - Final compliance check, Vercel and hint removal (Claude Code, Opus 5.5, 4 Dec 2026)

**My prompts:** “check my website […] with Lesson 14 - Software Engineering - TSIS 01.pdf […] tell me the status of website, can I deploy it and send to my teacher”, then “how to deploy on vercel?”, then “перетаскивайте сервисы · кликните, чтобы открыть · клик по пустой сетке запускает поиск в ширину (BFS) remove this”

**Outcome summary:** The agent re-read the brief and checked every task. Documents and site passed; the blockers were launch evidence and hosting: the GitHub Pages deploy had failed because Pages was not enabled and the repository is private. It fixed two stale "KK/RU review pending" notes, explained Vercel deployment through the dashboard (no Node.js locally), and added `vercel.json` (serves `dist/`, stamps the commit hash). It then removed the hero hint line in all three languages and updated test V-32, T3-36 and the design audit.

**My evaluation:** Accepted. I deployed to Vercel myself (`https://ibrayev-miras.vercel.app/`). The hint removal was my own design call.

### AI-25 - "Is it overwhelming?": data instead of text (Claude Code, Opus 5.5, 5 Dec 2026)

**My prompts:** “don't you think it is overwhelming? I think in /beyond for example we could show the info using diagramm or some icons i don't know. Maybe we can change how data is presented/showed in the website? What ideas you can propose?”, then “1. ok 2. ok 3. ok 4. good Do them”

**Outcome summary:** The agent paused the launch work (no tag or final screenshots, so they would match the final design), screenshotted every section of the live site and diagnosed the problem: below the hero, /about, /beyond and /next all repeated "headline + rows of text". It proposed five options with ASCII mock-ups and a recommendation, warning that "time per hobby" bars would be invented data. After my choice it built them (see `docs/07-design-audit.md`, B1–B4): /beyond with counters, six original SVG hobby icons and CEFR language bars; the /about stack as a client → server → data layer diagram with ai/ops rails; /next as a roadmap to 2028; project descriptions behind `details`. It translated six stack terms that had stayed English, added structural test 35, and found and fixed two layout defects in its own screenshot review (Kazakh "ана тілі" wrapping; misaligned language bars on phones).

**My evaluation:** Accepted B1–B4; rejected the alternative of a second graph in /beyond (it would repeat the hero). Evidence: `dist/`, tests T3-37 … T3-41, screenshots in `docs/screenshots/`.

### AI-26 - "Make it unique like hers, not a copy": identity pass, iteration 3.4 (Claude Code, Opus 5.5, 5 Dec 2026)

**My prompts:** “This is my gf's website… niche, clean, aesthetic and unique… Not to copy her idea… How can we do it like that?”, “no, not ski trail map bro… redesign it a little bit… add something related to programming, gaming, basketball”, then section-by-section feedback (home overwhelming, /about icons like GitHub READMEs, Arqa CC first, role switching like in video games, school logos, /beyond plain, rename 200 OK, a NeetCode-like tree, “remove text… without [which a] person could intuitively understand”) and “push it”.

**Outcome summary:** The agent screenshotted both sites, explained what makes hers work (one personal world, one strong typeface, two colours, hand-made art, theme in the copy) and warned that she is in the same course, so the site must borrow the approach, not the look (no pixel art, pink or terminal theme). After I rejected its ski-map concept it offered options; I chose the Player 1 card, the free-throw game and a warm palette refresh, then the section changes. It placed the tree in /about as a skill tree with logos, used Simple Icons (CC0) and drew the missing ones, used my logos for KBTU and the school and updated the privacy text, and found four layout defects in its own screenshot review (T3-49).

**My evaluation:** Accepted, except a running character in /experience (I preferred a role card) and the ski-map concept. I supplied the Arqa CC feature list and the logos; no numbers were invented (the API card says “many endpoints”). Evidence: `dist/`, tests T3-46 … T3-49, `docs/07-design-audit.md` B6.

### AI-27 - Review of iteration 3.4 (Claude Code, Opus 5.5, 5 Dec 2026)

**My prompts:** “add icons for pills and make pills mini blocks like it used to be, just without description… remove this: I design backends… why when I navigate my cursor near my name, it suddenly becomes pixelated… Name the tree branch… tech stack… blocks look not same… Arqa block looks plain… center the role card. Where is rate limiting… no cooldown… logos not looks centered… remove languages… Add another block in /work… 2x2”, then “Fix these things”.

**Outcome summary:** The agent explained the pixelation (a deliberate 0.4 s "low-res" easter egg in the Medeo Pixel face) and removed it together with the now-unused font request. It found the rate limiter still worked but was invisible, so it added a live quota badge instead of a hint sentence. It rebuilt the Arqa CC card with equal tiles and an animated architecture diagram drawn only from facts I gave, chose AMORIX client websites (already in my CV) as the fifth project, measured that role switching had no real cooldown but removed the 0.5 s entry animation and double-tap delay, re-cropped the KBTU logo, and recorded the Simple Icons, Unbounded and logo assets in `docs/02-content-privacy.md`, which it had missed in AI-26.

**Follow-up prompt:** “there become lots of texts… there should be just inject a failure. GET /miras… put into main block, and what does lvl represent? Maybe we should remove it? Where is rate limiter when I click lots of times?” The agent explained LVL (years since 2022), removed it and the quota badge it had added, moved the request line into the card, lowered the limit to 5 per 4 s and made the card itself answer 429.

**My evaluation:** Accepted, including dropping the agent's own quota badge. Evidence: `dist/`, T3-50 … T3-53, `docs/07-design-audit.md` B7.

### AI-28 - Hero card and tech stack (Claude Code, Opus 5.5, 5 Dec 2026)

**My prompt:** “PLAYER 1, miras-ibrayev, online, HTTP/2 remove this. Then my name, my job position and GET /miras -> 200 Almaty thing polish it. Use techniques that best UX/UI designers use… tech stack part looks good, but info distribution is not correct… it feels like some buzz words. Maybe categorize them better?… check the assignment and docs, maybe some of them needs update. Push changes to github.”

**Outcome summary:** The agent cut the card to three typographic levels (name, role with an orange rule, one footer meta row with a status pill and a location pin) and kept the 429 inside the pill. It regrouped the stack into six categories with a one-line purpose for each tool in all three languages, and drew the edges as a file tree. Its first 3-column layout drew lines through the tools; it caught this in screenshots and fixed it. It re-read the brief and found that FR-01/AC-01 still promised a summary and FR-07 still promised spoken languages, and updated both.

**Follow-up prompt:** “Maybe we should change font/color? Make it more accent. Also, I don't like how Full-stack engineer looks… maybe it would be cool to open or close the tech stack parts?… And why tech stack is not connected to AI, DevOps, Testing blocks?” The agent moved the role into an orange uppercase eyebrow above the name, coloured the surname orange, and turned the categories into a one-row accordion so every category connects to the root.

**My evaluation:** Accepted. Evidence: `dist/`, T3-54 … T3-56, `docs/07-design-audit.md` B8.

### AI-29 - Cream hero card (Claude Code, Opus 5.5, 5 Dec 2026)

**My prompts:** “maybe make the main block on the first page white? Or what? What would world's best UX/UI designers suggest for the main page”, then “okay, also, how would main block's info be changed?”

**Outcome summary:** Before editing, the agent rendered a mock-up with injected CSS and recommended warm cream over pure white (white glares on near-black), a darker orange for contrast on cream, no hatching on the nodes and a calmer /next icon. For the content it proposed restoring one sentence of the old introduction (not the technology list), which also satisfies the brief's "short introduction". It also found that the x-ray button wrapped on phones.

**My evaluation:** Accepted. Evidence: `dist/`, T3-58, T3-59, `docs/07-design-audit.md` B9.

### AI-30 - Softer hero accent (Claude Code, Opus 5.5, 5 Dec 2026)

**My prompt:** “white seems too contrast I think. Maybe another color? or maybe accent it in another way?”

**Outcome summary:** The agent rendered three full-screen mock-ups on the real page by injecting CSS (ember: dark card lit by an orange glow and edge; espresso: mid-brown card; solid orange card) and asked me to choose, recommending ember. I chose ember; it replaced the cream rules and kept the intro sentence and the 429 state.

**My evaluation:** Accepted (my choice among the agent's options). Evidence: `dist/styles.css` ("ember" block), T3-61, `docs/07-design-audit.md` B9.

### AI-31 - Design critique of the first screen (Claude Code, Opus 5.5, 5 Dec 2026)

**My prompt:** “What flaws does this design have? What is wrong with this?” (with a screenshot), then point-by-point answers: fix the glowing corner, keep GET and the coloured line dots, don't narrow the card, “I wanted it to look like scheme of system design”, fix the line break, “make the smaller blocks more unique from one another”.

**Outcome summary:** The agent gave a ranked critique (accent overuse, uneven glow, equal blocks with duplicated labels, lines not touching blocks, uneven spacing, type mix, dash line break, no call to action). After my answers it applied only the accepted points: even glow, quieter role, nbsp around the dash, eight distinct system-design components with type tags, orthogonal connectors and symmetric placement, Contact as the green 200 OK response. Its first mobile version overflowed; it found this in screenshots and fixed it.

**My evaluation:** Partly accepted (I kept GET, the packets, the card width and "inject a failure"). Evidence: `dist/`, T3-63, T3-64, `docs/07-design-audit.md` B10.

### AI-32 - Isometric proposal rejected; minimal graph (Claude Code, Opus 5.5, 5 Dec 2026)

**My prompts:** “Why some arrows disappear in some places? … The smaller blocks look awful. Maybe turn it into something like minecraft? … think about tree design? everything looks orange … animation has to be smoother”, then “fix the tree first, then try isometric mockup”, “in mockup the main block looks plain … 3d or graph?”, and finally “nah, it looks bad. I think go with our current graph thing … make minimalistic, clean, niche, unique”.

**Outcome summary:** The agent traced the disappearing lines to a stale dash length and fixed it. It advised against a Minecraft look (it would copy a game's style and come close to a classmate's pixel-art site) and proposed an isometric scene, which it mocked up twice and recommended. I rejected it. It then rebuilt the tree (neutral colours, brand-tinted tools, staged animation, a black-icon bug) and reduced the graph to labels on wires with round ports.

**My evaluation:** The tree and bug fixes accepted; the isometric recommendation rejected by me; the minimal graph accepted. Evidence: `dist/`, T3-66 … T3-69, `docs/07-design-audit.md` B11.

### AI-33 - Section nodes: three mock-ups, label capsules chosen (Claude Code, Opus 5.5, 5 Dec 2026)

**My prompts:** “Redesign the 8 section nodes on the home page of my portfolio. Mock-ups first, code only after I pick one. … The nodes are the weakest part of the page. I want them minimalistic, clean, niche and unique, and they must look like they belong to a system-design diagram without looking like a generic dev template.” The brief listed what I had already rejected (hatched boxes, component shapes, isometric, bare labels, hairline boxes, anything pixel/pink/terminal), what to keep, and asked for references first and three clearly different directions. After the mock-ups: “I like Label capsule. Also, make capsules on phone too”.

**Outcome summary:** The agent screenshotted Railway, n8n, Linear, rauno.me, paco.me and emilkowal.ski and named what it took from each (wires must plug into something; connection points make a diagram; quiet surfaces with colour only for state; precise small labels). It rendered three directions on the real page by injecting CSS, without editing `dist/`: a node-editor block, a label capsule and a selection frame, with hover, 503 and recovery states and phone layouts, and recommended the capsule. Its first version of A was a plain card, which it judged too close to the rejected boxes and reworked before showing me. After my choice it explained that two capsules cannot fit per row at 390px and stacked them in one column on a trunk wire. Its own tests then found two regressions (tablet widths, no-JS rail overlap), which it fixed.

**My evaluation:** Recommendation accepted (label capsule). The phone layout change was accepted as the consequence of my "capsules on phone too". Evidence: `dist/styles.css` "Iteration 3.11", `initGraph()` phone routing, T3-71 … T3-78, `docs/07-design-audit.md` B12.

### AI-34 - TSIS compliance check and agentic code review (Claude Code, Opus 5.5, 5 Dec 2026)

**My prompts:** “have you checked these submission documents with TSIS assignment?” and then “There was no checkpoint feedback from teacher. Remove my ID from docs, I will include it in email. Fix these things, then push them to github”.

**Outcome summary:** The agent read the TSIS #01 brief page by page and checked every task and submission file against it. Most items were covered; it reported five gaps: no written agentic code review with accepted, corrected and rejected findings; a stale build id in the report; the InfinityFree hosting deviation (I should ask the teacher); no checkpoint feedback recorded; and the student ID, which the brief treats as a private identifier, in public files. It then reviewed the code (below), fixed the accepted findings, tested them and rebuilt the submission files.

**My evaluation:** Accepted. I confirmed there was no checkpoint feedback, and I will send my student ID in the email instead of the documents. Evidence: "Agentic code review" below, `vercel.json`, `dist/app.js` `initChaos()`, T3-80, T3-81.

## Decisions on AI suggestions

### Accepted

1. I kept one cursor-reactive hero and calm project sections.
2. After I found Tiny5 hard to read, I limited Medeo Pixel to the role title and kept IBM Plex Mono for section headings and supporting text.
3. I retained project evidence, visible focus, reduced motion, and 44px touch targets.

### Accepted (iteration 3)

- Trace concept and service-graph home; numbered edge badges instead of long labels (screenshot evidence).
- `.span-card[hidden]` fix after the browser check showed all cards at once.
- Translucent cursor over cards so text stays readable.

### Corrected (iteration 3)

- An AI-written test asserted `role="tab"` in `app.js`, but the code sets it with `setAttribute("role", "tab")`. The test was wrong, not the code; I corrected the assertion.

### Corrected (iteration 3.1)

- The agent first applied the pixel font to every small system label. Its own zoomed screenshots showed Medeo Pixel only looks pixelated from about 40px, so at 11–13px it was just a third unrelated typeface. It reverted the labels to JetBrains Mono and kept pixels for the large achievement numerals and the name's hover.

### Rejected (iteration 3.1)

- "Double-click a node to break it" was dropped: nodes are links, so the first click of a double-click already navigates. A visible "inject a failure" button replaced it, which also works on touch screens and with a keyboard.

### Rejected (iteration 3)

- Copying any of damir.top's signature ideas (terminal framing, shell-command contact links, numbered comment headers, uptime counter) was rejected to keep the site original as TSIS requires.

### Corrected

1. I enforced the **Software Engineer** title, added my current Arqa CC role, and corrected dates.
2. I added supplied school and course facts, labeled Fall 2026 in progress, and updated dynamic translations.

### Rejected or withheld

1. I supplied personal facts myself, omitted GPA, and did not invent profile links or teacher feedback.
2. I reported the preview and deployment limits without claiming a public launch or retrying the blocked preview write.

## Agentic code review

### First review (iteration 2)

An independent read-only source review found idle WebGL work, small touch targets, a skip link that did not focus `<main>`, and unguarded ResizeObserver use. I fixed these in the source; the reviewer did not edit files. See `docs/05-testing.md` for the evidence and remaining checks.

### Final review (AI-34, Claude Code, Opus 5.5, 5 Dec 2026)

Scope: `dist/index.html`, `dist/app.js`, `dist/i18n.js`, `dist/styles.css` and `vercel.json`, reviewed against the requirements (`docs/01`), security, accessibility and maintainability. I verified each finding myself before deciding.

| # | Area | Finding | Decision | My reason and evidence |
|---|---|---|---|---|
| R1 | Security | The site sends no security headers, so nothing limits where scripts load from or who may frame the page. | **Accepted** | `vercel.json` now sends a Content-Security-Policy (`script-src 'self'`, fonts only from Google Fonts, `frame-ancestors 'none'`, `form-action 'none'`, `object-src 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy` and `Permissions-Policy`. T3-80 (local, headers served by a test server) and T3-81 (public URL). |
| R2 | Security | The reviewer proposed the strictest policy, including `style-src 'self'`. | **Corrected** | I checked: `index.html` has 51 inline `style` attributes (graph positions, bar widths) that this would block, breaking the layout. Styles allow `'unsafe-inline'`; scripts stay `'self'` because the page has no inline scripts, `eval`, `innerHTML` or `document.write` (checked with grep). |
| R3 | Accessibility | When chaos mode takes a capsule down, a click on it is blocked with a toast, but screen readers still announce a normal working link. | **Accepted** | `initChaos()` sets `aria-disabled="true"` while the node is down and removes it on recovery. The incident text was already announced through `role="status"`. T3-80. |
| R4 | Requirements / evidence | The report quoted the live checks for build `0ae107b`, not the released build `736f6e6`. | **Accepted** | Report section 4 now names `736f6e6` and includes the 13/13 capsule checks (T3-79). |
| R5 | Privacy | Self-host the three fonts so visitors' browsers never contact Google. | **Rejected** | The Google Fonts request is disclosed in the on-site privacy statement and in `docs/02`; the fonts are OFL; the page is fully readable with system fonts when the CDN is blocked (`browser_extra_check.py`). Self-hosting adds font files and licence notices one day before the deadline, so it is the next improvement rather than a launch fix. |
| R6 | Maintainability | The `?v=39` cache key on `app.js` and `i18n.js` is bumped by hand and could be forgotten. | **Rejected** | Checked on the public URL: Vercel serves both files with `cache-control: public, max-age=0, must-revalidate`, so browsers re-check them on every visit even if the key is not bumped. Automating it would add a build step to a deliberately dependency-free site for no visible gain. |

Also checked and found fine: the `?lang=` parameter is only used if it is one of the three known languages; `localStorage` access is wrapped in `try`; both `target="_blank"` links have `rel="noopener noreferrer"`; every `<img>` has `alt`; all scripts, images and fonts come from the site itself or Google Fonts.
