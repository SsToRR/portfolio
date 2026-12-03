# Test plan, traceability, and results

**Run date:** 3 December 2026 (Asia/Almaty)

**Static test command:** `python3 scripts/verify_site.py`

**Result:** 35 passed, 0 failed.

**Browser/runtime status:** The current folder-explorer revision was not visually verified. `cua_repl` reported no available browser and `Browsers: Error: The browser access host is unavailable`. No JavaScript runtime (`node`, `jsc`, `bun`, `qjs`, or `js`) is installed in this execution environment, so JavaScript parsing and runtime interaction checks could not be run here. Earlier Chrome results refer to the previous single-page design and do not verify the current layout.

## Acceptance-criteria traceability

| Requirement / story | Source checks | Current result |
|---|---|---|
| FR-01: correct Software Engineer profile | TC-01, TC-02, TC-16 | Pass by source inspection. |
| FR-02: project evidence and metrics | TC-12, TC-13, TC-17, TC-31 | Pass by source inspection; project interactions need a browser run. |
| FR-03: current and previous roles, including KTL | TC-16, TC-30 | CV and screenshot-backed entries are present with supplied dates and details. |
| FR-04: education, coursework, and applied learning | TC-17, TC-18, TC-28 | Pass by source inspection. |
| FR-05: complete English, Kazakh, and Russian states | TC-05, TC-06, TC-07, TC-33, TC-34 | Static copy and label coverage passes; runtime switching in the current revision is pending. |
| FR-06: folder selection, deep links, browser history, contact, and project controls | TC-04, TC-10, TC-11, TC-12, TC-30, TC-31 | Markup, targets, and handlers are source-checked; browser interaction is pending. |
| FR-07: cursor shield and decryption | TC-09, TC-13, TC-21, TC-22, TC-25 | Code paths and fallbacks are source-checked; current rendering is pending. |
| FR-08: privacy/contact behavior | TC-10, TC-14 | Pass by source inspection. |
| FR-09: personal-data minimization | TC-15, TC-16, TC-18 | Pass by source inspection. |
| FR-10: assignment records and package | TC-20, TC-26, TC-27 | Source records and package contents are checked locally. Public launch and teacher review remain pending. |
| NFR-01: responsive layout | TC-08, TC-24, TC-35 | Breakpoints and control sizes are source-checked; desktop/tablet/mobile rendering of this redesign is pending. |
| NFR-02: keyboard/accessibility | TC-07, TC-09, TC-12, TC-23, TC-24, TC-30 | Landmarks, labels, focus styles, tap targets, and navigation state are source-checked; keyboard-only walkthrough is pending. |
| NFR-03: reduced motion | TC-09, TC-21 | Reduced-motion rules are source-checked; runtime preference test is pending. |
| NFR-04: maintainable static structure | TC-20 | Pass by source inspection. |
| NFR-05: mobile performance/fallback | TC-13, TC-21, TC-22, TC-25 | Source paths are checked; GPU/mobile behavior is not profiled. |
| NFR-06: privacy/no secrets | TC-14, TC-15, TC-19 | Pass by source inspection. |
| NFR-07: UTF-8 and language metadata | TC-01, TC-05 | Pass by source inspection. |
| NFR-08: public HTTPS hosting | — | Pending account, subdomain, upload, and deployed URL. |

## Executed structural checks

`python3 scripts/verify_site.py` ran 35 independent checks. **35 passed, 0 failed.** The suite covers:

1. UTF-8 and document title.
2. Correct Software Engineer role and no full-stack claim.
3. Semantic header, navigation, main, and footer landmarks.
4. Valid in-page navigation targets.
5. English, Kazakh, and Russian controls and selected state.
6. Translation coverage for visible copy, excluding proper names and technical names.
7. Translations for accessible labels.
8. Mobile, tablet, and desktop breakpoints.
9. Keyboard focus and reduced-motion code paths.
10. Email-copy path, fallback, and live status.
11. Safe external profile links.
12. Keyboard-accessible project disclosures and flow controls.
13. WebGL cursor interaction and low-power context.
14. Privacy statement, no form, and no analytics.
15. No secrets or unsupported private profile data.
16. Current role, CV experience, and both screenshot-backed KTL entries.
17. Project outcomes and applied-learning section.
18. School/university dates and achievement evidence.
19. Non-blocking local-storage failure.
20. Separate HTML, CSS, locale, and interaction sources with current cache versions.
21. WebGL loop stops when idle or the hero view is hidden.
22. Guarded observer APIs and resize fallback.
23. Skip link targets the focusable main landmark.
24. Mobile language, social, and footer tap-target minimums.
25. CSS grid fallback without WebGL.
26. Assignment PDFs, demo, PowerPoint, and static upload archive.
27. Sixteen AI interaction records and decision log.
28. Completed and current coursework are distinguished.
29. Teaching, TikTok, interests, and future-focus details.
30. Folder explorer links, six content views, deep items, breadcrumb, and browser-history handler.
31. DapMeet data flow, architecture, and 2GIS stages.
32. Breadth-first-search implementation and reduced-motion path.
33. Medeo Pixel heading source and language transition.
34. Kazakh and Russian translations for added folder and KTL copy.
35. Locale-specific headline sizes for long Kazakh and Russian text.

The source check caught two small issues during this redesign: missing locale copy for the new snapshot description and a skip-link assertion that still expected the old `<main>` markup. I added the translations and updated the assertion to recognize the explorer main element; the final run then passed all 35 checks.

## Previous browser evidence and current limits

Earlier local Chrome checks on the previous layout confirmed Kazakh/Russian switching, DapMeet's architecture disclosure, BFS completion (56 cells visited; 13 steps), and 2GIS processing state. They are not evidence for the current folder explorer. The browser provider is unavailable in this session, so I could not inspect the redesigned desktop/mobile view, test folder switching or history behavior in a live browser, or confirm the current font rendering. JavaScript execution is also pending because this environment has no installed JavaScript runtime.

The owner reports that a second-person usability test succeeded and Kazakh/Russian copy was judged good; identities, tasks, and detailed notes were not retained. The owner-only hosted preview still shows the previous release. Public InfinityFree hosting, keyboard-only checks, a reduced-motion runtime test, cross-browser review, and teacher checkpoint feedback remain open.

## Pending verification

- Open the current source in a supported browser and review desktop, tablet, 390px, and 320px layouts.
- Select every folder and nested role/project link; confirm the breadcrumb, URL, browser back/forward, and scroll position update correctly.
- Test mobile folder drawer, Escape behavior, keyboard focus order, skip-link focus, and reduced-motion preference.
- Run browser-console/runtime checks for JavaScript errors, language switching, project controls, clipboard feedback, and WebGL fallback.
- Review Kazakh and Russian typography in the current explorer layout.
- Refresh the owner-only preview only through its approved source workflow; the preview remains on an older release.
- Upload the archive to the required InfinityFree free subdomain and verify its public HTTPS URL.
- Record teacher checkpoint feedback and the second-person user-test details if they are needed for assessment.


## Iteration 3 results (4 Dec 2026, run by Claude Code on the local build)

| ID | Check | Method | Result |
|---|---|---|---|
| T3-01 | 25 structural checks (semantics, fragment links, KK/RU key coverage, CV facts, safe external links, no forms/trackers/secrets, reduced motion, breakpoints) | `python3 scripts/verify_site.py` | Pass (25/25) |
| T3-02 | No JS errors, no horizontal overflow at 1440×900 and 390×844 | `scripts/browser_check.py` (Playwright + Chrome) | Pass |
| T3-03 | `?lang=kk` sets `<html lang="kk">`, Kazakh title/description, Kazakh course table headers | Headless Chrome DOM dump | Pass |
| T3-04 | Language button switches to Kazakh and persists in localStorage | Playwright click | Pass |
| T3-05 | Selecting a timeline row shows exactly one detail card | Playwright click | Fail → fixed (`.span-card[hidden]`) → Pass |
| T3-06 | Endpoint card reveals response headers on hover | Playwright hover + screenshot | Pass |
| T3-07 | Background click runs BFS wave | Playwright click + screenshot | Pass |

| T3-08 | Service-graph hero: dragging a node moves it and redraws edges without navigating | Playwright mouse drag at 1440 and 1200 wide; URL unchanged | Pass |
| T3-09 | Graph at 390px becomes a 2-column tree with no overflow (Kazakh) | Playwright screenshot | Pass |
| T3-10 | Edge labels clipped into boxes on short edges | Screenshot review | Fail → replaced with numbered badges → Pass |

Not yet done: manual test with another person, real phone test, deployed-site checks on InfinityFree over HTTPS.
