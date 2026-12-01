# Test plan, traceability, and results

**Run date:** 1 December 2026 (Asia/Almaty)  
**Static test command:** `python3 scripts/verify_site.py`  
**JavaScript syntax check:** JavaScriptCore parses `dist/app.js` and `dist/translations.js` without executing browser globals.

## Acceptance-criteria traceability

| Requirement / story | Test coverage | Result |
|---|---|---|
| FR-01 / US-01: correct Software Engineer profile | TC-01, TC-02, TC-16; Chrome title/hero inspection | Pass |
| FR-02 / US-02: project evidence and metrics | TC-12, TC-13, TC-17; Chrome content inspection | Pass |
| FR-03 / US-03: current-first experience | TC-16; Chrome AX tree showed Arqa CC current role | Pass |
| FR-04: secondary/university education, course history, and applied learning | TC-17, TC-18, TC-28 | Pass |
| FR-05 / US-04: three complete locales and language state | TC-05, TC-06, TC-07; Chrome Kazakh/Russian switches | Pass |
| FR-06 / US-06: navigation, project flow, email/profile controls | TC-04, TC-10, TC-11, TC-12; Chrome email copy interaction | Partial: browser copy passed; anchor targets and safe links passed source checks |
| FR-07 / US-05: cursor shield and decryption | TC-09, TC-13, TC-21, TC-22, TC-25; Chrome rendered the grid/shield before final performance refinements | Partial: rendered once in Chrome; latest idle/visibility changes source-checked |
| FR-08: privacy/contact behavior | TC-10, TC-14 | Pass by source inspection |
| FR-09: personal-data minimization | TC-15, TC-16, TC-18 | Pass by source/content inspection |
| FR-10: assignment records/package | TC-20, TC-26 and deliverable inventory | Pass for local artifacts; the owner-only preview still shows the prior release, and public InfinityFree evidence is pending |
| NFR-01: responsive layout | TC-08, TC-24 | Source-checked; mobile runtime not tested |
| NFR-02: keyboard/accessibility | TC-07, TC-09, TC-12, TC-23, TC-24 | Source-checked; keyboard-only walkthrough pending |
| NFR-03: reduced motion | TC-09, TC-21 | Source-checked; runtime preference test pending |
| NFR-04: maintainable static structure | TC-20 | Pass |
| NFR-05: mobile performance/fallback | TC-13, TC-21, TC-22, TC-25 | Source-checked; latest performance fix not re-run in browser |
| NFR-06: privacy/no secrets | TC-14, TC-15, TC-19 | Pass |
| NFR-07: UTF-8 and language metadata | TC-01, TC-05 | Pass; Chrome title/lang behavior observed |
| NFR-08: public InfinityFree HTTPS | — | Pending account, subdomain, upload, and deployed URL |

## Executed structural checks

`python3 scripts/verify_site.py` ran 29 independent `unittest` checks. **29 passed, 0 failed.** The suite covers:

1. UTF-8 and document title.
2. Correct role label and absence of a full-stack claim.
3. Semantic header, navigation, main, and footer landmarks.
4. Valid in-page navigation targets.
5. English/Kazakh/Russian controls and selected state.
6. Translation coverage for visible copy (with names, brands, and technical terms intentionally retained).
7. Translations for accessible labels.
8. Mobile/tablet/desktop breakpoints.
9. Keyboard focus and reduced-motion code paths.
10. Email-copy path, fallback, and live status.
11. Safe target/rel values on external profile links.
12. Project disclosures and button interaction wiring.
13. WebGL cursor interaction and low-power context.
14. Privacy statement, no form, and no analytics.
15. Secret and unsupported personal-detail scan.
16. Arqa current role and CV-backed experience entries.
17. Project metrics and applied-learning section.
18. Secondary and university education, dates, and Olympiad evidence.
19. Local-storage failure fallback.
20. Separation of HTML, CSS, locale, and interaction files.
21. WebGL frame loop stops when idle or hero is hidden.
22. Resize/visibility observer guards and window-resize fallback.
23. Skip link target can receive focus.
24. Mobile language/social/footer tap-target minimums.
25. CSS grid fallback when WebGL is unavailable.
26. Required assignment PDFs, demo note, PowerPoint deck, and upload archive contents.
27. Eight AI-interaction records and accepted/corrected/rejected suggestion log.
28. Four completed course terms through Spring 2026 and the separate in-progress Fall 2026 term.
29. Telegram teaching, TikTok audience, interests, and future focus.

JavaScriptCore reported syntax OK for both `app.js` and `translations.js`. The earlier browser pass was on Google Chrome for macOS using a local `file://` URL. The hero and cursor shield rendered, Kazakh and Russian changed the document title and accessible content, and email copy announced localized success. A source review then changed the grid idle lifecycle, observer fallback, skip-link target, and touch-target sizes. The latest update adds school, coursework, teaching/community, interests, and future-focus content. The 29 structural tests and syntax checks passed after these changes, but the updated page has not received a new Chrome walkthrough.

## Defects found and corrected

- First static run: two checks failed. Two accessibility-label translations were missing (`DapMeet scale`, `Technical skills`); translations were added. The external-link test counted Google Fonts and the favicon as links; it was corrected to inspect only anchor elements.
- First browser layout review: the Kazakh title split over three lines. The phrase was rebalanced to keep the title to two lines.
- Independent source review: continuous idle GPU repainting, 40px mobile language targets, 38px social/footer targets, skip-link focus, and unguarded `ResizeObserver` were found. The animation now stops when idle/off-screen, tap targets are 44px or larger, `<main>` accepts focus, observer usage is feature-detected, and window resize remains as fallback.

## Pending verification

- Check the final version in mobile viewport sizes (320px and 390px) and a tablet width in a browser.
- Revisit the owner-only preview after the latest coursework and profile update; the earlier Chrome pass predates this content change. Automatic approval review rejected copying the source to its separate Sites artifact repository; refresh needs explicit authorization.
- Walk the full page with keyboard only and confirm the skip-link focus in the supported browsers.
- Toggle the operating-system reduced-motion setting and verify the final animation state.
- Check a second browser (Safari or Firefox) and the final public HTTPS URL.
- Ask one other person to test whether the page and project responsibilities are clear.
- Ask a fluent Kazakh and Russian reader to check the translations.
- Upload the archive to the user’s InfinityFree free subdomain and test links, assets, languages, and mobile layout there. No InfinityFree account or selected subdomain is available yet.

These checks are not marked complete until evidence is recorded.
