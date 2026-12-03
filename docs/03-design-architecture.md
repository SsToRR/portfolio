# Design and architecture

## Information architecture

```mermaid
flowchart TD
  Root[Ibrayev Miras / Software Engineer] --> Overview[Overview]
  Root --> AboutMe[About me]
  Root --> Projects[Projects]
  Projects --> DapMeet[DapMeet]
  Projects --> Reviews[2GIS reviews]
  Projects --> Arqa[Mobile backend]
  Root --> Career[Career]
  Career --> Current[Arqa CC]
  Career --> Previous[Robolabs / AMORIX / internships]
  Career --> KTL[School safety AI / KTL]
  Career --> Coach[Olympiad coaching / KTL]
  Root --> Education[Education]
  Education --> School[Bilim Innovation School]
  Education --> University[KBTU and coursework]
  Education --> LearningLab[Learning lab / BFS]
  Root --> Skills[Skills]
  Root --> Interests[Interests and community]
  Root --> Contact[Contact]
  Sidebar[Folder tree] -->|selects one folder| View[Active content pane]
  View --> Learning[Learning cards and BFS playground]
  View --> About[Education, skills, awards, and interests]
```

The left folder tree selects one view on the right. Nested links open a specific project, job, education block, skill group, or interest section. The breadcrumb shows the selected folder; URL fragments allow direct links and browser back/forward navigation. With JavaScript unavailable, sidebar links work as normal in-page anchors and the document shows every section in order. Contact actions open a `mailto:` link, copy the email, or visit public profiles.

## Low-fidelity wireframes

### Desktop

```text
┌────────────────────────────────────────────────────────────────────────┐
│ MI. / Ibrayev Miras                                      EN ҚАЗ RU      │
├───────────────────┬────────────────────────────────────────────────────┤
│ Ibrayev Miras     │ Ibrayev Miras / Overview                            │
│ Software Engineer│                                                    │
│                   │ Software Engineer                                   │
│ Overview          │ Cursor-reactive grid + decrypting title             │
│ About me          │ Profile, skills, and interests                        │
│ Projects          │ Production engineering summary                       │
│   DapMeet         │ [Selected work] [Contact]                            │
│   2GIS reviews    │                                                    │
│   Mobile backend  │ Profile snapshot / current Arqa CC role              │
│ Career            │                                                    │
│   Arqa CC         │                                                    │
│   Robolabs        │ Only the selected folder's content appears here     │
│   KTL / coaching  │                                                    │
│ Education         │                                                    │
│   Coursework      │                                                    │
│   Learning lab    │                                                    │
│ Skills            │                                                    │
│ Interests         │                                                    │
│ Contact           │                                                    │
└───────────────────┴────────────────────────────────────────────────────┘
```

### Mobile

```text
┌──────────────────────────────┐
│ MI.   Ibrayev Miras   EN ҚАЗ RU│
├──────────────────────────────┤
│ Ibrayev Miras / Overview     │
│ Software Engineer            │
│ short role summary            │
│ [Selected work]               │
│ profile snapshot              │
│ [Browse folders ▾]            │
│                               │
│ The folder drawer opens as a  │
│ two-column list. Selecting a  │
│ folder closes it and opens    │
│ that content below.           │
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
  HTML[dist/index.html<br/>content and folder links]
  CSS[dist/styles.css<br/>layout, focus, responsive, reduced motion]
  I18N[dist/translations.js<br/>locales, labels, metadata, local preference]
  APP[dist/app.js<br/>folder navigation, project flows, BFS, copy, WebGL]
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

This is a static, dependency-free site. HTML contains semantic content and anchor targets. CSS owns the two-pane layout, responsive folder drawer, focus states, view transitions, and reduced-motion behavior. `translations.js` owns locale strings, metadata, accessible labels, and best-effort local language persistence. `app.js` handles folder selection, URL fragments, project controls, copy feedback, and the cursor shield. There is no server API or database. The only persisted value is the language code in browser local storage.

## Design decisions and trade-offs

1. **Use a folder tree as the main navigation.** Recruiters and assessors can scan a familiar hierarchy, then open one focused content pane. Deep links point directly to a project or role. The sidebar stays available while desktop content scrolls; on phones the folder list becomes a compact two-column drawer.
2. **Keep the existing technical identity calm.** Warm black, warm white, a restrained lime accent, subtle borders, and rounded panels support the explorer metaphor without imitating a complete operating system. The cursor-reactive grid and decryption remain the main visual moment.
3. **Use pixel type as a small accent.** Medeo Pixel gives the hero role title its square-pixel character. IBM Plex Mono handles section headings, paragraphs, project titles, controls, and labels for legibility. Medeo’s documentation lists Kazakh and Russian alphabet coverage; the font is distributed under SIL Open Font License 1.1.
4. **Keep content evidence-led.** Projects retain their concrete workflow diagrams and outcome figures. The career view includes the CV roles plus the two KTL roles shown in the supplied screenshot. Education, skills, coursework, achievements, and interests stay grouped in their own views or subfolders.
5. **Respect motion and fallback behavior.** Folder transitions are brief and disappear under `prefers-reduced-motion`. With JavaScript unavailable, all content remains in document order and the folder links act as regular anchors. The WebGL shader stays decorative and falls back to the CSS grid.
6. **Keep the site static.** There is no account, analytics, contact form, or backend. HTML, CSS, translations, and interaction logic remain separate so the site can be packaged for a static host.
