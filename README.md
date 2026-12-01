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
- `dist/app.js` — navigation, title decryption, project-flow interaction, email copying, and the cursor-reactive WebGL grid.
- `dist/translations.js` — English/Kazakh/Russian text, accessible labels, and language preference.
- `dist/favicon.svg` — original SVG favicon.
- `docs/` — requirements, design, privacy, AI evidence, and verification records.
- `submission/` — assignment deliverables.

## Content rules

Professional facts are taken from Miras’s CV. The page uses “Software Engineer”. The CV confirms the current Arqa CC role (October 2026–present), previous roles, KBTU Information Systems study (2024–2028), project scale, achievements, languages, and technical skills. It does not provide a previous high school, completed university subjects, hobbies, or future study plans. Those details are intentionally omitted until Miras confirms them. The project-based learning portfolio is a truthful substitute for a course list where the assignment allows either option.

## Privacy and third-party assets

The page contains a professional email address and public GitHub/LinkedIn links. It does not contain the CV’s private contact/address fields, analytics, a contact form, or any credentials. The selected language is stored in local storage when available. The grid, interactions, SVG favicon, and interface visuals are original. IBM Plex Mono is loaded from Google Fonts; see `docs/02-content-privacy.md` for the asset and privacy inventory.

## Deployment status

The project is packaged for static hosting. The assignment requires a public HTTPS URL on an InfinityFree free subdomain. That account and subdomain have not been supplied, so no public InfinityFree deployment is claimed. `submission/04_Demo.txt` records the preview and remaining deployment step. Do not include passwords in the submission.

## Assignment records

Read `docs/` for the requirements/backlog, content/privacy inventory, design and architecture diagrams, AI evidence register, and test traceability. The reflection is in the report. Items needing student input, manual confirmation, or hosting access are marked as such rather than presented as completed.
