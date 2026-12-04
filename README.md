# Miras Ibrayev — "Trace" portfolio

A static, dependency-free personal website for TSIS #01 (Software Engineering, KBTU). It presents Miras Ibrayev — full-stack software engineer, KBTU Information Systems student — in **Kazakh, Russian and English**.

**Concept:** the home page is a service diagram — Miras is the central service and every section is a connected, draggable node with numbered edges; scrolling then follows the request through a trace waterfall. Navigation is a live trace waterfall, the hero name thickens toward the cursor, the background is a dot graph that runs a real breadth-first search when clicked, experience is drawn as a timeline waterfall, coursework is a SQL console, and contact is the final `200 OK`.

## Run locally

```sh
python3 -m http.server 8765 --directory dist
```

Open `http://localhost:8765` (add `?lang=kk` or `?lang=ru` to deep-link a language).

## Check

```sh
python3 scripts/verify_site.py            # 35 structural checks, no dependencies
python3 scripts/browser_check.py          # optional: Playwright + local Chrome, all 3 languages, desktop + mobile
python3 scripts/browser_extra_check.py    # optional: keyboard, reduced motion, error handling, Chromium/Firefox/WebKit
python3 scripts/live_check.py https://ibrayev-miras.vercel.app/ docs/screenshots   # deployed-site checks + screenshots
python3 scripts/build_pdfs.py             # report (with appendices) and AI-evidence PDFs
python3 scripts/package_site.py           # builds an upload zip for any static host
```

## Source map

- `dist/index.html` — semantic structure and English source copy (`data-i18n` keys).
- `dist/styles.css` — design tokens, layout, responsive breakpoints (1180 / 900 / 640px), reduced-motion path.
- `dist/i18n.js` — Kazakh and Russian dictionaries, runtime UI strings, coursework data.
- `dist/app.js` — independent modules: language switching, hero name weight, canvas field + BFS with a 429 rate limiter, service graph, chaos mode, work cards, cursor, timeline, reveals, trace navigation, spine, architecture x-ray, copy email, served time. `scripts/package_site.py` writes the commit hash into the footer build stamp.
- `dist/favicon.svg` — original icon.
- `docs/` — requirements and backlog, content/privacy inventory, design and UML, AI evidence, testing, reflection.
- `submission/` — assignment deliverables.

## Content and privacy

Facts come from Miras's CV and details he supplied (see `docs/02-content-privacy.md`). No phone, address, grades, IDs or documents are published. No analytics, cookies or forms; the language choice is stored in `localStorage` only. Fonts: Inter Tight and JetBrains Mono via Google Fonts (SIL OFL). All visuals are original code.

## Deployment

Live: **https://ibrayev-miras.vercel.app/** — Vercel (free Hobby plan) over HTTPS, redeployed on every push to `main`; `vercel.json` serves `dist/` and stamps the commit hash into the footer. Release tag: `v1.0`. The brief asks for InfinityFree, which did not work; the deviation is recorded in the report. Deployment evidence: `submission/04_Demo.txt` and `docs/screenshots/`.

## License

All rights reserved for the portfolio code and content; fonts are SIL OFL 1.1. See `LICENSE.md`.
