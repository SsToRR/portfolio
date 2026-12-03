# Software Engineering Portfolio - Assignment Report

**Student:** Miras Ibrayev

**Role shown on my site:** Software Engineer

**Review date:** 3 December 2026 (Asia/Almaty)

**Project status:** I completed the static site, documentation, source checks, and GitHub push. My public InfinityFree deployment and final public-host walkthrough, teacher checkpoint reviews, and keyboard/reduced-motion checks are still pending.

## 1. Goal and scope

I built this portfolio for recruiters, engineering teams, collaborators, and my course assessor. I wanted the first screen to identify me as a Software Engineer, show my current role, summarize the kind of systems I build, and give visitors a clear route to my selected work and contact details. I reorganized the site as a folder explorer: a tree on the left contains projects, career, education, skills, interests, and contact; the selected folder opens in the content pane on the right. Visitors can open specific projects, jobs, and profile sections from nested folders.

I chose a dependency-free static site with English, Kazakh, and Russian versions. I kept accounts, analytics, a contact form, a backend, paid hosting, and private CV identifiers out of scope. The site contains project evidence from my CV, including DapMeet and 2GIS review automation. My CV reports approximately 500 DapMeet users, 150 monthly active users, 4,000+ meetings, 9.5M+ transcript segments, and about 7 GB of transcript data. It also says the 2GIS automation was used at 27 business locations and processed 1,400+ reviews. I used these figures only in the context described by my CV.

## 2. Requirements, planning, and content decisions

I translated the assignment into 10 functional requirements, 8 non-functional requirements, 7 Given/When/Then user stories, and a prioritized backlog split into two iterations. The first iteration covered evidence, structure, translations, navigation, and content decisions. The second covered quality, testing, submission materials, repository delivery, and the required public deployment. I recorded the full requirements and acceptance evidence in `docs/01-requirements-and-backlog.md`.

My CV did not contain my secondary school, university course list, hobbies, teaching-channel audience, TikTok audience, or future study focus. I supplied those details separately and shared course-record screenshots. I added Oskemen Bilim Innovation School for Gifted Children (September 2019 to May 2024), my KBTU course history through Spring 2026, and a separate Fall 2026 group marked in progress. I also added my interests, my free Telegram programming channel (800+ subscribers at its peak), my TikTok account (1,300+ followers), my Grade 10 participation in the Republican Informatics Olympiad, and my goal of gaining deep expertise in backend engineering, AI, and system design. I omitted the GPA and credit totals shown in the screenshots. The experience screenshot I shared adds two KTL entries: school-safety AI work from September 2023 to May 2024 and programming Olympiad coaching from September 2022 to May 2023. I did not invent public account links because I was not given their URLs or handles.

I use the title Software Engineer throughout the portfolio. I identify Arqa CC as my current role, Software Engineer, from October 2026 to the present, based on my CV. I display my professional email and public GitHub and LinkedIn links, but omit my home address, phone number, and other unnecessary identifiers. The site has no analytics or message form. It stores only the chosen language in the visitor's browser when local storage is available.

## 3. Design and architecture

I kept a warm-black background, warm-white text, subtle panel borders, and one lime accent. The two-pane layout takes its cue from a file browser: the left tree stays available while one selected view fills the right pane, and a breadcrumb names the current folder. On mobile the tree opens from a compact folder button and closes after selection. The hero keeps the cursor-reactive WebGL shield and decryption title. Medeo Pixel gives the role title its square-pixel finish; IBM Plex Mono handles section headings, paragraphs, labels, and controls so the text stays readable. The projects keep the DapMeet data flow and architecture disclosure, the 2GIS review wall, and the Arqa backend case study; the learning folder keeps the working BFS playground. These interactions support real work evidence. The cursor grid is decorative; content remains in the document and the CSS grid remains as a fallback. I capped WebGL rendering resolution, stopped idle/off-screen rendering, and respected reduced motion.

I organized the implementation into semantic HTML, CSS, translation strings, and interaction code. `dist/index.html` holds content and controls, `dist/styles.css` holds layout and states, `dist/translations.js` holds locale copy and metadata, and `dist/app.js` holds interactions. I chose static files because the portfolio needs no server data or account features, which also makes the site easy to package for a static host. My design diagrams, wireframes, language-switch sequence, architecture notes, and trade-offs are in `docs/03-design-architecture.md`.

## 4. Implementation and quality evidence

The portfolio has English, Kazakh, and Russian language states. The language switcher updates page copy, metadata, accessible labels, the selected state, breadcrumb, and document language, with a brief grid transition. Folder links update the content pane and URL fragment, support nested deep links, and respond to browser back/forward navigation. On mobile, a labeled folder button opens the tree and Escape closes it. The page also includes visible focus styles, a skip link, project implementation disclosures, DapMeet and 2GIS workflow controls, a BFS search animation, and a copy-email action with a status announcement.

I ran `python3 scripts/verify_site.py` after this update. All 35 structural checks passed. The suite covers locale text and labels, valid navigation targets, folder views and deep links, both KTL roles, responsive breakpoints, focus and reduced-motion rules, clipboard fallback, project controls, WebGL fallbacks, privacy, course status, the submission archive, the AI-evidence register, BFS, and pixel typography. I could not run JavaScript syntax or browser interaction checks because this environment has no JavaScript runtime and the browser access host was unavailable. An earlier independent source review prompted fixes to idle GPU rendering, mobile touch targets, skip-link focus, and the ResizeObserver fallback.

Earlier Chrome checks on the previous single-page design covered Kazakh/Russian switching, DapMeet’s architecture disclosure, the BFS result (56 visited cells and a 13-step path), and the 2GIS processing state. Those checks do not verify this folder explorer. The browser provider was unavailable in this session, so I have not visually checked this revision at desktop, tablet, or mobile widths, nor tested folder switching, history, or the current font rendering. I also received positive feedback that a second-person usability test succeeded and Kazakh/Russian read well. Those results are owner-reported; tester details were not retained. Keyboard-only, reduced-motion runtime, cross-browser, and public-host checks remain open. See `docs/05-testing.md`.

## 5. Checkpoint self-audit

This is my evidence-based self-review of the assignment checkpoints. It is not teacher feedback. I did not receive or record teacher checkpoint comments, so I have not marked any checkpoint as teacher-approved.

| Checkpoint | My evidence and self-review | Status |
|---|---|---|
| 1 - Requirements | I documented the audience, scope, 10 functional requirements, 8 non-functional requirements, 7 user stories, risks, and two-iteration backlog. | Evidence prepared; teacher review not recorded. |
| 2 - Design | I prepared the sitemap, desktop/mobile wireframes, language sequence, component diagram, architecture, and design trade-offs. | Evidence prepared; teacher review not recorded. |
| 3 - Prototype | I built the static three-language portfolio with a Finder-style folder tree and content pane, the grid shield, decrypting title, project evidence, interactive project flows, BFS playground, coursework, and profile sections. | The current design needs a fresh visual browser check. Teacher review not recorded. |
| 4 - Quality | I updated the structural checks to cover folder selection, deep links, current-role content, translation coverage, and responsive behavior. | I record actual local source-test results in `docs/05-testing.md`; browser layout, keyboard-only, runtime reduced-motion, cross-browser, and public-host checks are still separate. User-test details were not retained. |
| 5 - Launch | I prepared the static upload archive and demo checklist. | Not complete: I still need the specified public HTTPS InfinityFree deployment, live tests, screenshots, and launch evidence. |

## 6. Deployment and remaining limitations

I pushed the source and submission materials to `https://github.com/SsToRR/portfolio` on the `main` branch. GitHub Pages can serve a static site, but my assignment specifies InfinityFree and a free InfinityFree subdomain over HTTPS. I am treating GitHub as the source repository, not as evidence that I have completed the required assessed deployment.

My owner-only preview at `https://miras-ibrayev-software-engineer.yellowbox4096.chatgpt.site` is stale. An automatic approval review rejected copying the update to the separate Sites artifact repository that feeds that preview. The public InfinityFree launch is also still pending because no account or chosen free subdomain was available in this project. I have not included an account password or claimed a public deployment. The demo instructions and upload archive are prepared, but the deployed URL, live checks, screenshots, and release tag are not.

I received positive usability and Kazakh/Russian language feedback, but retained no detailed review notes. Keyboard-only, tablet, reduced-motion, and Safari/Firefox checks remain. My AI appendix summarizes prompts and outcomes rather than full responses; I can attach the original chat export if required.

## 7. Reflection

I began with a content problem: the portfolio needed to make my Software Engineer role and current work clear without presenting my profile as a list of technologies. My CV gave me concrete evidence to organize around: backend work at Arqa CC, the DapMeet platform, the 2GIS review automation, earlier internships, KBTU, and competition results. I used the strongest evidence to lead the page and kept employment history and education available to visitors who want more context.

The project also showed why a CV and an assignment brief do not always contain the same information. My CV includes my university program and applied work, but I had to supply my high school, course history, interests, teaching activity, and future focus separately. I added Oskemen Bilim Innovation School and its dates, along with my KBTU coursework through Spring 2026. I kept Fall 2026 in a separate in-progress group so that current classes are not presented as completed. The course section shows official course names and codes; the surrounding headings follow the selected site language. I left GPA and credit totals off the public portfolio.

For the visual direction, I kept warm black, lime, and a fine grid, then changed the navigation to a folder explorer after considering how visitors scan a portfolio. A persistent desktop tree leads into one focused content view; the mobile tree becomes a folder drawer. Selecting a nested folder can open a precise role or project and updates the breadcrumb and URL. I kept the cursor shield and decryption in the hero, used Medeo Pixel for the role title, and left body and section text in IBM Plex Mono for readability. Project evidence stays easy to scan through the DapMeet data flow, 2GIS review wall, and case-study disclosures. A static implementation avoids accounts and live data and keeps HTML, CSS, interactions, and translation separate; the trade-off is checking each copy change in three languages.

The assignment’s Kazakh, Russian, and English requirement expanded the work beyond translating a few headings. Navigation, project descriptions, metadata, accessible labels, and button feedback all need to follow the selected language. The language choice is stored only in the visitor’s browser when storage is available. I also added my teaching channel, TikTok audience, sports and technical interests, Informatics Olympiad participation, and goal to develop deeper expertise in backend engineering, AI, and system design. I kept contact simple: a mail link, a copy button, and public profiles instead of a form that would collect submitted messages.

Testing covered the 35-check structural suite. I could not run JavaScript syntax checks or inspect the current design in a browser because the runtime and browser provider were unavailable. Earlier Chrome checks applied to the previous layout. I also received positive feedback on the Kazakh and Russian copy and confirmation that a second-person usability test succeeded, though detailed review records were not preserved. The assignment also requires the public site to run on InfinityFree over HTTPS. I did not have the account and chosen free subdomain during implementation, so the upload package and demo steps are prepared, but I cannot claim a public deployment or test of that URL yet.

The main lesson from this work is that a portfolio has to be both expressive and accountable. Motion and visual style can earn attention, but specific work, accurate dates, and transparent evidence are what help a visitor judge the engineering. Before I submit this as complete, I need to complete keyboard and reduced-motion checks, validate every route on the deployed HTTPS site, and show this evidence to my teacher for feedback at the required checkpoints.

*This first-person report was drafted from the project record and the details I supplied. I should review the reflection and correct any wording that does not match my experience before submitting it.*
