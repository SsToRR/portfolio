# Software Engineering Portfolio — Assignment Report

**Student:** Miras Ibrayev  
**Role shown on site:** Software Engineer  
**Review date:** 1 December 2026 (Asia/Almaty)  
**Status:** implementation, source checks, and GitHub push complete; private preview refresh, public InfinityFree deployment, and some human reviews remain pending.

## 1. Goal and scope

The portfolio is for recruiters, engineering teams, collaborators, and the course assessor. It presents the engineer’s role, current employment, project evidence, work history, education, achievements, contact routes, and privacy choices. The implementation is a dependency-free static site with English, Kazakh, and Russian content. The source package includes requirements, design diagrams, privacy inventory, AI evidence register, a test record, report, demo instructions, and presentation.

The CV confirms KBTU Information Systems study (2024–2028), Software Engineer at Arqa CC (October 2026–present), prior work and internships, DapMeet and 2GIS projects, technical skills, languages, and competition achievements. Miras supplied his high school, course record, activities, teaching/channel audience, Olympiad participation, and future focus for this assignment. The site does not use a “Full Stack” label. DapMeet’s CV-backed figures include about 500 users, 150 monthly active users, 4,000+ meetings, 9.5M+ transcript segments, and about 7GB of transcript data. The 2GIS automation is stated as used at 27 locations with 1,400+ reviews processed.

## 2. Requirements and content decisions

The site has a clear hero and contact route, project case-study details, a current-first employment timeline, secondary and university education, completed university coursework through Spring 2026, a separate Fall 2026 in-progress course list, applied-learning examples, achievements, teaching/community evidence, interests, future focus, languages, and responsive navigation. A language selector updates page text, metadata, accessible labels, the document language, and its selected state. Official course names remain in English while term headings and status translate. A copy-email button provides translated live status.

The supplied CV did not include a high school, course list, hobbies, teaching/channel audience, or future study goal. Miras supplied those facts and screenshots. The site lists courses from four completed terms ending Spring 2026; it marks Fall 2026 as in progress. The additional entries include Oskemen Bilim Innovation School (September 2019–May 2024), his Telegram teaching channel (800+ subscribers at peak), TikTok account (1,300+ followers), sports and technical interests, Republican Informatics Olympiad participation in Grade 10, and his goal to build deep expertise in backend engineering, AI, and system design. The course screenshots also contained GPA and credit totals; those are not displayed.

The privacy decision is to show a professional email and public GitHub/LinkedIn links while excluding unnecessary personal identifiers. The page has no analytics, contact form, account, or backend. It stores only the language preference in local storage when available. The visible notice describes the font request and external links. The original grid, shield, favicon, and interface illustrations are inventoried in `docs/02-content-privacy.md`.

## 3. Design and implementation

The visual system keeps a warm-black background, warm-white type, restrained lime accent, and fine grid. The cursor-reactive WebGL shield and opening character decryption are concentrated in the hero; project and work sections stay calmer for scanning. The grid remains decorative, has a CSS fallback, caps render resolution, and pauses while idle or when the hero is off-screen. Reduced-motion preferences suppress active animation.

The source separates semantic content, styling, localization, and interaction into `dist/index.html`, `dist/styles.css`, `dist/translations.js`, and `dist/app.js`. No framework or runtime dependency is needed. More detailed sitemap, low-fidelity wireframes, language sequence, component diagram, and trade-offs are in `docs/03-design-architecture.md`.

## 4. Verification

The dependency-free structural suite contains 29 checks. All passed on 1 December 2026. Checks cover encoding, title and role, landmarks, anchors, locale coverage, translated accessible labels, breakpoints, focus/reduced-motion rules, clipboard fallback, safe external links, project controls, shader lifecycle, privacy copy, source separation, CV-backed facts, the new education/coursework and community entries, unsupported-content/secret scans, submission archive integrity, and the AI evidence register. JavaScript syntax parsing also passed for `app.js` and `translations.js`.

A manual Chrome pass inspected the earlier release’s desktop hero and grid, switched to Kazakh and Russian, confirmed translated document titles and selected language states, and copied the email with Russian feedback. That pass predates the latest content update. The new school, coursework, community, interests, and future-focus content passed the 29 structural checks and JavaScript syntax parse, but has not received a new browser walkthrough. The owner-only preview still shows the earlier release. Mobile viewport emulation, keyboard-only browser walkthrough, Safari/Firefox, reduced-motion runtime, the public InfinityFree URL, and a second-person usability test are not recorded as completed. `docs/05-testing.md` gives the full traceability and pending list.

An independent AI code review found and prompted fixes for idle repainting, undersized touch targets, skip-link focus, and a missing ResizeObserver guard. The review was read-only; fixes were applied by the implementation agent. AI interaction summaries and the limits of the transcript evidence are recorded in `docs/04-ai-evidence.md`.

## 5. Deployment and limitations

The owner-only preview remains at `https://miras-ibrayev-software-engineer.yellowbox4096.chatgpt.site` and shows the previous release. Automatic approval review rejected copying the updated source to the separate Sites artifact repository attached to that preview; refresh is pending Miras’s explicit authorization. The assignment also specifies a public HTTPS site on a free InfinityFree subdomain. No InfinityFree account or chosen subdomain was available. The current source and static upload package are pushed to GitHub, but the public URL, upload verification, screenshots, release tag, and deployed-site tests remain pending. No password is included.

Kazakh and Russian text is machine-assisted and still needs native-speaker review. A second person should test navigation and content clarity before final submission. Public TikTok/Telegram links can be added if Miras supplies their URLs or handles. The AI evidence register summarizes actual prompts and outcomes; it is not a complete verbatim chat export.

<!-- pagebreak -->

## 6. Reflection (draft for Miras to review; 549 words)

I began with a content problem: the portfolio needed to make my Software Engineer role and current work clear without presenting my profile as a list of technologies. The CV gave me concrete evidence to organize around: backend work at Arqa CC, the DapMeet platform, the 2GIS review automation, earlier internships, KBTU, and competition results. I used the strongest evidence to lead the page and kept employment history and education available to visitors who want more context.

The project also showed why a CV and an assignment brief do not always contain the same information. My CV includes my university program and applied work, but I had to supply my high school, course history, interests, teaching activity, and future focus separately. I added Oskemen Bilim Innovation School and its dates, along with my KBTU coursework through Spring 2026. I kept Fall 2026 in a separate in-progress group so that current classes are not presented as completed. The course section shows official course names and codes; the surrounding headings follow the selected site language. I left GPA and credit totals off the public portfolio.

For the visual direction, I kept a warm-black background, restrained lime accent, monospaced typography, and fine grid. The cursor-reactive shield and character decryption make the opening memorable, while the project sections use quieter layouts so descriptions and outcomes are easy to scan. I chose a static implementation because this portfolio has no accounts, forms, or live data. Keeping HTML, CSS, interactions, and translations in separate files makes the page easy to deploy and review without a build system. The trade-off is that every content change must also be checked across all three languages.

The assignment’s Kazakh, Russian, and English requirement expanded the work beyond translating a few headings. Navigation, project descriptions, metadata, accessible labels, and button feedback all need to follow the selected language. The language choice is stored only in the visitor’s browser when storage is available. I also added my teaching channel, TikTok audience, sports and technical interests, Informatics Olympiad participation, and goal to develop deeper expertise in backend engineering, AI, and system design. I kept contact simple: a mail link, a copy button, and public profiles instead of a form that would collect submitted messages.

Testing focused on content, navigation, the three language states, responsive breakpoints, keyboard focus, reduced-motion behavior, project disclosures, and contact actions. The source checks can verify structure and interaction wiring, but they do not replace a native-speaker review of the translations or a second person’s manual usability test. Those remain requested follow-ups. The assignment also requires the public site to run on InfinityFree over HTTPS. The account and chosen free subdomain were not available during implementation, so the upload package and demo steps are prepared, but I cannot claim a public deployment or test of that URL yet.

The main lesson from this work is that a portfolio has to be both expressive and accountable. Motion and visual style can earn attention, but specific work, accurate dates, and transparent evidence are what help a visitor judge the engineering. I would ask a Kazakh and Russian speaker to review the copy, perform a test with another person, and then validate every route on the deployed HTTPS site before submitting the final package.
