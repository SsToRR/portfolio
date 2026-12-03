# Project guidance

- Dependency-free static site in `dist/`. No framework, bundler or package unless Miras asks.
- Role title: "Full-stack software engineer" (matches the current CV). Never invent employers, dates, metrics, courses, hobbies or plans; source of truth is the CV and `docs/02-content-privacy.md`.
- English copy lives in `dist/index.html`; every visible string has a `data-i18n` key with Kazakh and Russian values in `dist/i18n.js`. Add all three languages in the same change. Official course titles stay in English.
- Keep: visible focus, 44px touch targets, semantic landmarks, `aria-hidden` on decorative layers, the `prefers-reduced-motion` path, and the no-JS fallback (`.no-js`).
- Every `app.js` module runs inside `safe()` so one failure cannot break the page.
- No analytics, forms, tracking, cookies or secrets. Record any new third-party asset with source and license in `docs/02-content-privacy.md`.
- Do not copy damir.top's terminal framing, shell-command links, `// 01` headers, bracketed nav or uptime counter.
- After edits run `python3 scripts/verify_site.py` (and `scripts/browser_check.py` when Playwright is available) and record real results in `docs/05-testing.md`. Never claim a test that was not run.

Acceptance: all three languages complete, no console errors, no horizontal overflow at 390px, all fragment links resolve, tests pass.
