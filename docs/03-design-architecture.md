# Design and architecture

## Information architecture / sitemap

```mermaid
flowchart TD
  Home[Home / hero] --> Work[Selected work]
  Home --> Experience[Experience timeline]
  Home --> Learning[Coursework and applied learning]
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
│ [name / location]                               cursor-reactive grid   │
│ Software Engineer                               shield (decorative)   │
│ concise production engineering summary                               │
│ [Selected work] [Contact]                                               │
│ current Arqa role                                                       │
├────────────────────────────────────────────────────────────────────────┤
│ Selected work / DapMeet case study + interactive data-flow + scale     │
│ 2GIS automation card                     Arqa backend card              │
├────────────────────────────────────────────────────────────────────────┤
│ Experience timeline                                                    │
├────────────────────────────────────────────────────────────────────────┤
│ Applied-learning cards + completed course terms                       │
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
│ current Arqa role            │
│ grid interaction is subtle   │
├──────────────────────────────┤
│ DapMeet                      │
│ description                  │
│ compact three-step data flow │
│ metrics                      │
│ 2GIS project                 │
│ Arqa project                 │
│ Experience entries           │
│ Learning cards and coursework│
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
  APP[dist/app.js<br/>menu, decryption, flow, copy, WebGL]
  Browser[Browser DOM / WebGL / Clipboard]
  Store[localStorage<br/>language only]
  External[Google Fonts / mail app / GitHub / LinkedIn]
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
4. **Use IBM Plex Mono as a loaded font with fallbacks.** The monospaced type supports the engineering voice; using Google Fonts avoids bundling another asset, at the cost of one external request. A local monospace stack remains available.
5. **Show both formal and applied learning.** Miras supplied university course screenshots after the CV review. Four completed terms are listed through Spring 2026; the active Fall 2026 term is clearly separated. Four work-derived examples retain context beyond course names. GPA and credit totals are excluded from the public page.
