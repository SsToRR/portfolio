# Content, privacy, and asset inventory

## Content inventory

| Section | English | Қазақша | Русский | Source / status |
|---|---|---|---|---|
| Home (service graph) | Name, "Full-stack software engineer", summary, eight section nodes, hints (mouse and touch), status line | Translated; routes such as `/about` kept as code | Translated; routes kept as code | CV (title approved by Miras on 4 Dec 2026) |
| About | Working approach, four principles, tech stack by layer | Translated; technology names retained | Translated; technology names retained | CV |
| Work | DapMeet, 2GIS review automation, Arqa mobile backend, implementation details and metrics | Translated summaries and labels; product/technology names retained | Translated summaries and labels; product/technology names retained | CV project/work entries |
| Experience | Current and previous CV roles plus the two KTL entries shown in the supplied screenshot | Translated role, date, and description copy | Translated role, date, and description copy | Five positions from the CV; school safety project and Olympiad coaching entries from the screenshot shared in this conversation |
| Coursework | Four completed terms through Spring 2026 (24 courses); Fall 2026 term shown separately as in progress | Term headings and status translated; official course names and codes retained in English | Term headings and status translated; official course names and codes retained in English | Course records supplied by Miras via screenshots on 1 Dec 2026; GPA and credit totals omitted |
| Education | Oskemen Bilim Innovation School for Gifted Children, Sep 2019–May 2024; KBTU, Information Systems, BSc, 2024–2028 | Descriptive labels translated; school and university names retained | Descriptive labels translated; school and university names retained | School and dates supplied by Miras; KBTU from CV |
| Achievements | ICPC quarterfinalist, 650+ Codeforces problems, first place at regional exhibition, grant, Republican Informatics Olympiad participant in Grade 10 | Translated descriptions | Translated descriptions | CV plus Olympiad participation supplied by Miras; participation is not described as a placement |
| Teaching and creation | Free Telegram channel teaching programming, algorithms, and data structures; 800+ subscribers at peak; TikTok account with 1,300+ followers | Translated summaries; platform names retained | Translated summaries; platform names retained | Reach and teaching activity supplied by Miras; channel and TikTok URLs/handles were not supplied, so text is not linked |
| Interests and future focus | Basketball, snowboarding, volleyball, vibe coding, MMA, gym; goal to gain deep expertise in backend, AI, and system design | Translated descriptions | Translated descriptions | Supplied by Miras |
| Languages | Kazakh native, English C1, Russian C1 | Translated labels | Translated labels | CV |
| Contact | Professional email, GitHub, LinkedIn, availability statement | Translated labels and copy feedback | Translated labels and copy feedback | CV for contact/profile links; availability retained from existing portfolio |
| Privacy | Static page, local language preference, no analytics/form, both font sources, external links | Translated | Translated | Implementation inventory |
| Interface and system messages | Language/menu/x-ray labels, chaos incident lines, 429 message, copy feedback, "request completed", footer | Translated (runtime scan T3-34) | Translated (runtime scan T3-34) | Written for the site; numbers are measured at runtime, never invented |
| Code-like labels | Routes (`/work`), HTTP header names (`x-email`), SQL keywords, verbs (STREAM, AUTH), technology and company names, course codes | Kept identical on purpose: they are code or proper names | Kept identical | Design decision; documented here so it is not mistaken for missing translation |

### Additional facts supplied for the assignment

Miras supplied the school name and attendance dates, course records, interests, online teaching and creator activity, Informatics Olympiad participation, and future expertise goal on 1 December 2026. The screenshot shared in this conversation documents a school safety project role and programming Olympiad coaching at KTL in Oskemen, each listed for nine months; the timeline uses those dates and details. Completed coursework is limited to the four terms through Spring 2026. The Fall 2026 term is separated and labeled in progress. Course titles remain in their official English wording when the site switches language; term/status labels and surrounding content are translated. GPA and credit totals visible in the course screenshots are omitted because they are unnecessary for the portfolio. TikTok and Telegram counts are presented as text because public URLs or handles were not supplied. Career availability remains the wording already present on the site and is not represented as a CV quotation.

## Personal data classification

| Data | Classification | Decision |
|---|---|---|
| Name, professional role, city/country | Public professional | Displayed. |
| Current and prior employers, role titles, dates | Public professional | CV roles and screenshot-supplied KTL entries displayed with their provided dates. |
| KBTU program and attendance dates | Public education | Displayed; no grade or student ID. |
| Project details and outcome figures | Public professional | Displayed only when supplied by the CV. |
| Email and GitHub/LinkedIn | Public contact | Displayed because they are the intended contact route. |
| Home address, phone, government/student identifiers, private references | Private or unnecessary | Not collected or displayed. |
| High school, coursework, interests, study plans, community activity | Supplied by Miras for this assignment | Displayed using his wording and scope; course terms are clearly dated and the current term is marked in progress. |
| Third-party names, faces, testimonials, client screenshots, certificates | Not used | No permission or asset was supplied. |

## Privacy and ethical risk assessment

- **Contact exposure:** the email is public and may receive spam. There is no form, server-side submission, or analytics collection.
- **Preference storage:** the selected language is stored as `miras-trace-lang` in the visitor’s local storage when available. The site does not send this value to a server; storage failures are ignored and English remains usable.
- **External requests:** Google Fonts receives requests for Inter Tight, Unbounded and JetBrains Mono (the Medeo Pixel request was removed in iteration 3.5). GitHub/LinkedIn and the email protocol leave the site when activated. System font fallbacks remain configured if font requests fail. The footer build stamp is a commit hash written into the HTML at packaging time; nothing is fetched to produce it.
- **CV accuracy:** claims and figures should remain tied to the CV. No credentials, secrets, personal identifiers, or third-party personal data appear in the static site.
- **AI authorship:** generated or AI-assisted copy must be checked against the CV and by Miras before final assessment. Translation phrasing should receive a human Kazakh/Russian review before the public launch.
- **Security:** no form, authentication, server code, secrets, or user-generated input exists. Keep external profile links `noopener noreferrer` when opened in a new tab.
- **Oversharing:** only professional facts are published. GPA, credit totals, phone, address, student ID and documents are omitted even though they appear in the source screenshots and CV. The Telegram channel and TikTok are described without handles, because Miras did not choose to publish them.
- **Copyright:** the graph, canvas, diagrams, game, hobby and interface icons and the favicon are original code. Third-party assets (inventory below): three fonts under SIL OFL 1.1, technology logos from Simple Icons (CC0), and the KBTU and school logos supplied by me for identification. The privacy note on the site names these exceptions.
- **False claims:** every metric (4,000+ meetings, 9.5M+ segments, 27 locations, 1,400+ reviews, ₸1,850,000, 650+ problems) comes from the CV and is checked by tests V-10 to V-12. The olympiad entry says "participant", not a placing. Runtime numbers (load time, MTTR, request time) are measured, not invented.
- **Bias in generated text:** AI drafted much of the copy. Risks are inflated tone ("world-class"), stereotyped wording, and Kazakh text that is grammatical but unnatural. Mitigation: plain first-person claims backed by facts, no superlatives about other people, and a human review of the KK/RU text by Miras, completed on 4 Dec 2026 including the 3.1–3.2 additions (approved without changes).
- **Account security:** the GitHub and email accounts used for publishing are protected by Miras's own credentials; no passwords or tokens are in the repository or the submission (`04_Demo.txt` states this). Two-factor authentication on GitHub and email is recommended to Miras.

## Asset and license inventory

| Asset | Source / owner | License or permission | Use |
|---|---|---|---|
| 2D canvas dot grid with BFS, service graph, chaos mode, x-ray overlay, spine | Original project code | Created for this portfolio | Decorative background and interface effects |
| Layout, CSS effects, project flow diagram | Original project code | Created for this portfolio | Interface and case-study illustration |
| `dist/favicon.svg` | Original project SVG | Created for this portfolio | Browser tab icon |
| Inter Tight font | Google Fonts delivery | SIL Open Font License 1.1 (Google Fonts) | Body and headings; variable weight drives the hero-name effect |
| JetBrains Mono font | Google Fonts delivery; font by JetBrains | SIL Open Font License 1.1 | Labels, routes, code-like UI |
| Unbounded font | Google Fonts delivery; font by NaN | SIL Open Font License 1.1 | Name, headings and big numbers (iteration 3.4); variable weight drives the hero-name effect; covers Kazakh Cyrillic |
| Company/product names and profile links | Respective organizations / owner | Nominative use and public profile links; no screenshots copied | Text labels and buttons |
| Technology logos (Python, FastAPI, PostgreSQL, React, Docker, Kubernetes, GitHub, Telegram, TikTok and others) | [Simple Icons](https://simpleicons.org) 16.x via jsDelivr, inlined as an SVG sprite in `index.html` | CC0 1.0 for the SVG data; marks remain their owners' trademarks, used nominatively to name the tools | Skill tree, project chips, role chips, counters, contact buttons |
| OpenAI, LinkedIn, Vue and Playwright glyphs | Original project SVG (Simple Icons does not ship them) | Created for this portfolio | Same places as above |
| `dist/img/kbtu.png` (KBTU logo), `dist/img/school.png` (Oskemen Bilim Innovation School logo) | Supplied by me (owner); marks of the institutions | Used only to identify the institutions I attend/attended | /education cards |
| Photos, certificates, client media | None | No external content included | Not applicable |

This is a static portfolio privacy notice, not a legal privacy policy. It describes the actual behavior implemented by this project.
