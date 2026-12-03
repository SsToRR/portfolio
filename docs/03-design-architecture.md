# Design and architecture

## Information architecture / sitemap

```mermaid
flowchart TD
  Home[Home / hero] --> Work[Selected work]
  Home --> PortfolioMap[Scroll-to-compile portfolio map]
  Home --> Experience[Experience timeline]
  Experience --> CareerMap[Branching work / education / community map]
  Home --> Learning[Coursework and applied learning]
  Learning --> BFS[Breadth-first-search playground]
  Work --> DapMeet[DapMeet data river and unfolding architecture]
  Work --> Reviews[2GIS review-volume wall and workflow stages]
  Home --> About[About and approach]
  About --> Education[Education]
  About --> Skills[Technical skills]
  About --> Achievements[Achievements and languages]
  About --> Community[Teaching and creator activity]
  About --> Interests[Interests and future focus]
  Home --> Contact[Contact, email, profiles, privacy]
```

Primary navigation anchors directly to Work, Experience, Learning, About, and Contact. The logo returns to Home. Contact actions open a `mailto:` link, copy the email, or visit public profiles.

## Low-fidelity wireframes

### Desktop

```text
┌────────────────────────────────────────────────────────────────────────┐
│ MI.     Work  Experience  Learning  About  Contact          EN ҚАЗ RU │ sticky
├────────────────────────────────────────────────────────────────────────┤
│ [name / location]                    scroll-to-compile route map      │
│ Software Engineer                    cursor-reactive grid shield     │
│ concise production engineering summary                               │
│ [Selected work] [Contact]                                               │
│ current Arqa role                                                       │
├────────────────────────────────────────────────────────────────────────┤
│ Selected work / DapMeet data river + interactive flow + scale          │
│ Unfoldable Capture / Process / Access architecture                      │
│ 2GIS 1,400+ review wall + workflow stages   Arqa backend card          │
├────────────────────────────────────────────────────────────────────────┤
│ Career map branches work, education, and community                      │
│ Experience timeline                                                    │
├────────────────────────────────────────────────────────────────────────┤
│ Applied-learning cards + interactive BFS playground                    │
│ Completed course terms                                                 │
│ Current semester clearly marked in progress                            │
├────────────────────────────────────────────────────────────────────────┤
│ About / Education                    Skills                            │
│ achievements, community, interests, future focus, and languages        │
├────────────────────────────────────────────────────────────────────────┤
│ Contact links                                                          │
│ Footer + privacy / asset note                                          │
└────────────────────────────────────────────────────────────────────────┘
```

### Mobile

```text
┌──────────────────────────────┐
│ MI.       Menu     EN ҚАЗ RU │ sticky; menu expands below
├──────────────────────────────┤
│ name / location              │
│ Software Engineer            │
│ short role summary           │
│ [Selected work]              │
│ compact portfolio map        │
│ current Arqa role            │
│ grid interaction is subtle   │
├──────────────────────────────┤
│ DapMeet                      │
│ description                  │
│ compact three-step data river│
│ architecture disclosure     │
│ metrics                      │
│ 2GIS project                 │
│ review wall and stage buttons│
│ Arqa project                 │
│ branching career map         │
│ Experience entries           │
│ Learning cards, BFS, and     │
│ coursework                   │
│ About / education / skills   │
│ Achievements / community     │
│ Interests / future focus     │
│ Languages                    │
│ Contact and privacy          │
└──────────────────────────────┘
```

## Language-switch sequence

```mermaid
sequenceDiagram
  actor Visitor
  participant Button as Language button
  participant I18N as translations.js
  participant DOM as Document
  participant Storage as localStorage
  Visitor->>Button: Activate kk or ru
  Button->>I18N: applyLanguage(locale)
  I18N->>DOM: replace text, labels, title, metadata
  I18N->>DOM: set html lang and pressed state
  I18N->>Storage: save locale (best effort)
  I18N-->>DOM: dispatch languagechange event
  DOM-->>Visitor: updated readable page
```

## Component / file diagram

```mermaid
flowchart LR
  HTML[dist/index.html<br/>semantic content and controls]
  CSS[dist/styles.css<br/>layout, focus, responsive, reduced motion]
  I18N[dist/translations.js<br/>locales, labels, metadata, local preference]
  APP[dist/app.js<br/>menu, decryption, maps, BFS, project flows, copy, WebGL]
  Browser[Browser DOM / WebGL / Clipboard]
  Store[localStorage<br/>language only]
  External[Google Fonts / Medeo CDN / mail app / GitHub / LinkedIn]
  HTML --> CSS
  HTML --> I18N
  HTML --> APP
  I18N <--> Browser
  APP <--> Browser
  I18N <--> Store
  CSS --> External
  HTML --> External
```

## Architecture and content storage

This is a static, dependency-free site. HTML contains semantic page content and anchors. CSS owns responsive layout, focus styles, hover states, and reduced-motion behavior. `translations.js` owns locale strings, metadata, labels, and best-effort local language persistence. `app.js` owns interactions. There is no server API or database. The only persisted value is the language code in browser local storage. Email, social links, and font delivery are external destinations/requests.

## Design decisions and trade-offs

1. **Keep the technical visual language, but calm the work sections.** Warm black, warm white, fine grid lines, and one lime signal color preserve the earlier identity. Cursor energy is confined to the hero; project evidence stays static and easy to scan. This gives the site a memorable opening without motion everywhere.
2. **Use a static page rather than a framework.** The page has no dynamic data or server feature, so static HTML/CSS/JS keeps the source small and deployable to a free host. The trade-off is that localization is explicit and needs a coverage check when copy changes.
3. **Keep the WebGL shader decorative.** The cursor shield gives depth and feedback, while all content and actions remain DOM elements. The shader resolution is capped and uses a low-power context; reduced motion removes the active cursor effect. If WebGL is unavailable, text and links still work.
4. **Keep the pixel effect on the big type.** Medeo Pixel uses square pixel shapes for the hero and section headings. IBM Plex Mono stays on paragraphs, project titles, controls, and labels so dense information remains easy to read. Medeo’s documentation lists Kazakh and Russian alphabet coverage, and the font is distributed under the SIL Open Font License 1.1. Both font faces have local system fallbacks; IBM Plex Mono loads from Google Fonts and Medeo Pixel from its CDN.
5. **Show both formal and applied learning.** Miras supplied university course screenshots after the CV review. Four completed terms are listed through Spring 2026; the active Fall 2026 term is clearly separated. Four work-derived examples retain context beyond course names. GPA and credit totals are excluded from the public page.
6. **Tie motion to the story.** The portfolio path compiles as sections enter view, DapMeet batches move along a data river, 2GIS stages show collection through storage, and the BFS playground animates a real shortest-path search. All sections remain directly navigable and reduced-motion behavior stays in place.
