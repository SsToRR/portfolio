# Miras Ibrayev — Software Engineer

A static portfolio for a Software Engineer in Almaty. It presents CV-backed work, current employment, education, achievements, and an applied-learning portfolio in English, Kazakh, and Russian.

## Preview

The site has no build step or runtime dependencies. From the repository root, run:

```sh
python3 -m http.server 8000 --directory dist
```

Then open `http://localhost:8000`. A local HTTP server is needed for browser features such as clipboard access and persisted language choice.

## Source map

- `dist/index.html` — semantic page structure and CV-backed copy.
- `dist/styles.css` — responsive layout, interaction states, and reduced-motion handling.
- `dist/app.js` — Finder-style folder navigation, title decryption, DapMeet data-flow interaction, 2GIS review stages, breadth-first-search playground, email copying, and cursor-reactive WebGL grid.
- `dist/translations.js` — English/Kazakh/Russian text, accessible labels, and language preference.
- `dist/favicon.svg` — original SVG favicon.
- `docs/` — requirements, design, privacy, AI evidence, and verification records.
- `submission/` — assignment deliverables.

## Content rules

Professional facts come from Miras’s CV, the experience screenshot, and details he supplied for this assignment. The page uses “Software Engineer” and includes the current Arqa CC role (October 2026–present), prior roles, two KTL entries from 2022–2024, KBTU Information Systems study (2024–2028), Oskemen Bilim Innovation School for Gifted Children (2019–2024), completed university coursework through Spring 2026, project outcomes, achievements, teaching/community work, interests, and future focus. Fall 2026 coursework is labeled in progress. No grades or GPA are published.

## Privacy and third-party assets

The page contains a professional email address and public GitHub/LinkedIn links. It does not contain the CV’s private contact/address fields, analytics, a contact form, or any credentials. The selected language is stored in local storage when available. The grid, interactions, SVG favicon, and interface visuals are original. Medeo Pixel gives the hero role title a square-pixel finish; IBM Plex Mono remains on section headings, paragraphs, project titles, labels, and controls for readability. The portfolio uses a two-pane folder explorer on desktop and a compact folder drawer on mobile. See `docs/02-content-privacy.md` for the font source, license, and privacy inventory.

## Deployment status

The current source and static upload archive are pushed to GitHub. The owner-only preview is published at `https://miras-ibrayev-software-engineer.yellowbox4096.chatgpt.site`, but it still shows the previous release. Automatic approval review rejected copying this source to the separate Sites artifact repository used by that preview; refresh is pending explicit authorization. The assignment also requires a public HTTPS URL on an InfinityFree free subdomain. That account and subdomain have not been supplied, so no public InfinityFree deployment is claimed. `submission/04_Demo.txt` records the preview and remaining deployment steps. Do not include passwords in the submission.

## Assignment records

Read `docs/` for the requirements/backlog, content/privacy inventory, design and architecture diagrams, AI evidence register, and test traceability. The reflection is in the report. Items needing student input, manual confirmation, or hosting access are marked as such rather than presented as completed.
