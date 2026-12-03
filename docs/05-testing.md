# Test plan, traceability, and results

**Run date:** 3 December 2026 (Asia/Almaty)

**Static test command:** `python3 scripts/verify_site.py`  
**JavaScript syntax check:** JavaScriptCore parses `dist/app.js` and `dist/translations.js` without executing browser globals.

## Acceptance-criteria traceability

| Requirement / story | Test coverage | Result |
|---|---|---|
| FR-01 / US-01: correct Software Engineer profile | TC-01, TC-02, TC-16; current Chrome desktop/mobile walkthrough | Pass: hero title and role visible at desktop, 390px, and 320px |
| FR-02 / US-02: project evidence and metrics | TC-12, TC-13, TC-17; current Chrome Work section walkthrough | Pass: DapMeet section visible and flow control changes selected state |
| FR-03 / US-03: current-first experience | TC-16; current Chrome desktop/mobile walkthrough | Pass: Arqa CC current role visible on desktop and at 320px |
| FR-04: secondary/university education, course history, and applied learning | TC-17, TC-18, TC-28 | Pass |
| FR-05 / US-04: three complete locales and language state | TC-05, TC-06, TC-07; current Chrome Russian switch, earlier Kazakh switch; owner reports Kazakh/Russian review was good | Pass by source/browser checks and owner-reported language review; reviewer identities and detailed notes not retained |
| FR-06 / US-06: navigation, project flow, email/profile controls | TC-04, TC-10, TC-11, TC-12; current Chrome Work navigation and DapMeet flow; earlier email-copy interaction; owner-reported second-person usability test | Pass for tested actions; owner reports successful second-person usability test. Tester notes and full-page interaction sweep were not retained |
| FR-07 / US-05: cursor shield and decryption | TC-09, TC-13, TC-21, TC-22, TC-25; current Chrome hero and grid rendering | Pass: hero and grid render in current build; pointer displacement and decryption timing not measured in this walkthrough |
| FR-08: privacy/contact behavior | TC-10, TC-14 | Pass by source inspection |
| FR-09: personal-data minimization | TC-15, TC-16, TC-18 | Pass by source/content inspection |
| FR-10: assignment records/package | TC-20, TC-26 and deliverable inventory | Pass for local artifacts; the owner-only preview still shows the prior release, and public InfinityFree evidence is pending |
| NFR-01: responsive layout | TC-08, TC-24; current Chrome at 320px and 390px | Pass for tested mobile widths; tablet and broader responsive sweep pending |
| NFR-02: keyboard/accessibility | TC-07, TC-09, TC-12, TC-23, TC-24 | Source-checked; keyboard-only walkthrough pending |
| NFR-03: reduced motion | TC-09, TC-21 | Source-checked; runtime preference test pending |
| NFR-04: maintainable static structure | TC-20 | Pass |
| NFR-05: mobile performance/fallback | TC-13, TC-21, TC-22, TC-25 | Source-checked; mobile layout rendered; GPU performance/fallback behavior not profiled |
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
27. Thirteen AI-interaction records with accepted, corrected, and rejected/withheld suggestion log; transcript-completeness limits are explicit.
28. Four completed course terms through Spring 2026 and the separate in-progress Fall 2026 term.
29. Telegram teaching, TikTok audience, interests, and future focus.

JavaScriptCore reported syntax OK for both `app.js` and `translations.js`. A current Chrome walkthrough over `http://localhost:8000/` verified the desktop hero, Software Engineer title, current Arqa CC role, and grid background. Work navigation reached `#work`; selecting a DapMeet flow node changed its selected state. Switching to Russian changed the page copy and browser title. At 390px and 320px the hero and current role wrapped within the viewport. At 320px the mobile menu opened and its links stayed readable. Chrome showed zero console messages. An earlier walkthrough had also checked localized email-copy feedback and Kazakh switching. On 3 December, the owner reported a successful second-person usability test and positive feedback on Kazakh and Russian. No tester/reviewer identities, test tasks, issue notes, or language-review notes were supplied, so those results are recorded as owner-reported rather than independently audited. Keyboard-only and cross-browser checks remain open.

The owner-only hosted preview remains on the previous release. The current local server was used for visual checks; the public InfinityFree URL has not been configured or tested. The source suite and JavaScript syntax checks cover the latest code. See the pending list below for the checks not yet performed.

## Defects found and corrected

- First static run: two checks failed. Two accessibility-label translations were missing (`DapMeet scale`, `Technical skills`); translations were added. The external-link test counted Google Fonts and the favicon as links; it was corrected to inspect only anchor elements.
- First browser layout review: the Kazakh title split over three lines. The phrase was rebalanced to keep the title to two lines.
- Independent source review: continuous idle GPU repainting, 40px mobile language targets, 38px social/footer targets, skip-link focus, and unguarded `ResizeObserver` were found. The animation now stops when idle/off-screen, tap targets are 44px or larger, `<main>` accepts focus, observer usage is feature-detected, and window resize remains as fallback.

## Pending verification

- Check the final version at a tablet width in a browser; 320px and 390px mobile widths were checked in Chrome.
- Revisit the owner-only preview after the latest coursework and profile update; the hosted tab currently shows the previous release. Automatic approval review rejected copying the source to its separate Sites artifact repository; refresh needs explicit authorization and must not be routed around.
- Complete a full-page interaction sweep on the current build; current checks covered Work, one DapMeet flow control, Russian switching, the mobile menu, and zero console messages.
- Walk the full page with keyboard only and confirm the skip-link focus in the supported browsers.
- Toggle the operating-system reduced-motion setting and verify the final animation state.
- Check a second browser (Safari or Firefox) and the final public HTTPS URL.
- Preserve the second-person usability test's tasks and findings if the assessor needs detailed evidence; the owner reports that the test succeeded.
- Preserve reviewer identities and language feedback if the assessor needs detailed translation-review evidence; the owner reports that Kazakh and Russian were judged good.
- Upload the archive to the user’s InfinityFree free subdomain and test links, assets, languages, and mobile layout there. No InfinityFree account or selected subdomain is available yet.

These checks are not marked complete until evidence is recorded.
