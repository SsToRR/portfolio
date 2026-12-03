# Test plan, traceability, and results

**Run date:** 3 December 2026 (Asia/Almaty)

**Static test command:** `python3 scripts/verify_site.py`  
**JavaScript syntax check:** JavaScriptCore parses `dist/app.js` and `dist/translations.js` without executing browser globals.

## Acceptance-criteria traceability

| Requirement / story | Test coverage | Result |
|---|---|---|
| FR-01 / US-01: correct Software Engineer profile | TC-01, TC-02, TC-16; current Chrome desktop/mobile walkthrough | Pass: hero title and role visible at desktop, 390px, and 320px |
| FR-02 / US-02: project evidence and metrics | TC-12, TC-13, TC-17, TC-31; current Chrome project walkthrough | Pass: DapMeet data flow and unfolding architecture work; 2GIS project evidence and controls are present |
| FR-03 / US-03: current-first experience | TC-16; current Chrome desktop/mobile walkthrough | Pass: Arqa CC current role visible on desktop and at 320px |
| FR-04: secondary/university education, course history, and applied learning | TC-17, TC-18, TC-28 | Pass |
| FR-05 / US-04: three complete locales and language state | TC-05, TC-06, TC-07, TC-33, TC-34; current Chrome Kazakh and Russian switches; owner reports language review was good | Pass for observed locale switches and static coverage; reviewer identities and detailed notes not retained |
| FR-06 / US-06: navigation, project flow, email/profile controls | TC-04, TC-10, TC-11, TC-12, TC-30, TC-31; current Chrome Work fragment, DapMeet disclosure and flow controls; earlier email-copy interaction; owner-reported second-person usability test | Pass for tested actions; owner reports successful second-person usability test. Tester notes and full-page interaction sweep were not retained |
| FR-07 / US-05: cursor shield and decryption | TC-09, TC-13, TC-21, TC-22, TC-25; current Chrome hero and grid rendering | Pass: hero and grid render in current build; pointer displacement and decryption timing not measured in this walkthrough |
| FR-08: privacy/contact behavior | TC-10, TC-14 | Pass by source inspection |
| FR-09: personal-data minimization | TC-15, TC-16, TC-18 | Pass by source/content inspection |
| FR-10: assignment records/package | TC-20, TC-26 and deliverable inventory | Pass for local artifacts; the owner-only preview still shows the prior release, and public InfinityFree evidence is pending |
| NFR-01: responsive layout | TC-08, TC-24, TC-35; earlier Chrome check at 320px and 390px; current CSS includes localized pixel-title scaling | Partial: earlier mobile layout passed; latest font, title sizing, and tablet layout still need a browser check |
| NFR-02: keyboard/accessibility | TC-07, TC-09, TC-12, TC-23, TC-24 | Source-checked; keyboard-only walkthrough pending |
| NFR-03: reduced motion | TC-09, TC-21 | Source-checked; runtime preference test pending |
| NFR-04: maintainable static structure | TC-20 | Pass |
| NFR-05: mobile performance/fallback | TC-13, TC-21, TC-22, TC-25 | Source-checked; mobile layout rendered; GPU performance/fallback behavior not profiled |
| NFR-06: privacy/no secrets | TC-14, TC-15, TC-19 | Pass |
| NFR-07: UTF-8 and language metadata | TC-01, TC-05 | Pass; Chrome title/lang behavior observed |
| NFR-08: public InfinityFree HTTPS | — | Pending account, subdomain, upload, and deployed URL |

## Executed structural checks

`python3 scripts/verify_site.py` ran 35 independent `unittest` checks. **35 passed, 0 failed.** The suite covers:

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
27. Fifteen AI-interaction records with accepted, corrected, and rejected/withheld suggestion log; transcript-completeness limits are explicit.
28. Four completed course terms through Spring 2026 and the separate in-progress Fall 2026 term.
29. Telegram teaching, TikTok audience, interests, and future focus.
30. Scroll-progress map anchors and section targets.
31. DapMeet data river, project architecture details, and 2GIS workflow stages.
32. A breadth-first-search implementation, fixed grid, and reduced-motion path.
33. Medeo Pixel square-pixel headings and the locale-transition treatment.
34. Kazakh/Russian translations for the added map, workflow, and BFS copy.
35. Locale-specific title sizes for long Kazakh and Russian headings at desktop and mobile breakpoints.

The earlier local Chrome walkthrough verified the desktop hero, the first pixel display font, the cursor-grid rendering, and the Arqa CC current-role line. I switched to Kazakh and Russian and confirmed that page text, accessible names, and browser titles changed. I opened DapMeet’s architecture disclosure, ran the BFS playground to completion (56 visited cells and a 13-step shortest path), and selected the 2GIS processing stage. During that visual review I found that the long Kazakh pixel headline could overlap the map. Locale-specific desktop and mobile sizing was added afterward. This revision replaces Tiny5 with Medeo Pixel for large headings and returns smaller text to IBM Plex Mono. The browser access host was unavailable during this latest pass, so I have not visually verified the new face, its Kazakh/Russian glyphs, or the updated sizing. Earlier Chrome checks at 390px and 320px apply to the previous layout and font. The owner reports a successful second-person usability test and positive Kazakh/Russian feedback; reviewer identities, tasks, and detailed notes were not retained. Keyboard-only and cross-browser checks remain open.

The owner-only hosted preview remains on the previous release. Earlier visual checks used the local server; the public InfinityFree URL has not been configured or tested. The source suite covers the current source, but the latest browser rendering and JavaScript runtime remain unverified. See the pending list below for the checks not yet performed.

## Defects found and corrected

- First static run: two checks failed. Two accessibility-label translations were missing (`DapMeet scale`, `Technical skills`); translations were added. The external-link test counted Google Fonts and the favicon as links; it was corrected to inspect only anchor elements.
- Latest browser layout review: the Kazakh title could extend into the portfolio map. Locale-specific font sizing was added to give both columns room; a browser check after that change remains pending.
- Readability revision: replaced Tiny5 with Medeo Pixel on large headings and returned small labels and project text to IBM Plex Mono. The browser access host was unavailable, so the latest appearance and the three-language glyph rendering remain unverified.
- Independent source review: continuous idle GPU repainting, 40px mobile language targets, 38px social/footer targets, skip-link focus, and unguarded `ResizeObserver` were found. The animation now stops when idle/off-screen, tap targets are 44px or larger, `<main>` accepts focus, observer usage is feature-detected, and window resize remains as fallback.

## Pending verification

- Check Medeo Pixel headings and the final localized title sizing at desktop, mobile, and tablet widths. Earlier 320px/390px checks apply to the prior layout and font.
- Revisit the owner-only preview after the latest coursework and profile update; the hosted tab currently shows the previous release. Automatic approval review rejected copying the source to its separate Sites artifact repository; refresh needs explicit authorization and must not be routed around.
- Complete a full-page interaction sweep on the current build; current checks cover the hero, Kazakh/Russian switching, DapMeet architecture, BFS, and 2GIS processing state.
- Walk the full page with keyboard only and confirm the skip-link focus in the supported browsers.
- Toggle the operating-system reduced-motion setting and verify the final animation state.
- Check a second browser (Safari or Firefox) and the final public HTTPS URL.
- Preserve the second-person usability test's tasks and findings if the assessor needs detailed evidence; the owner reports that the test succeeded.
- Preserve reviewer identities and language feedback if the assessor needs detailed translation-review evidence; the owner reports that Kazakh and Russian were judged good.
- Upload the archive to the user’s InfinityFree free subdomain and test links, assets, languages, and mobile layout there. No InfinityFree account or selected subdomain is available yet.

These checks are not marked complete until evidence is recorded.
