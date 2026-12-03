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


## Iteration 3 — "Trace" redesign (4 Dec 2026)

**Concept.** The visitor's scroll is a request travelling through Miras's system. Navigation is a distributed-trace waterfall: each section is a span whose bar is proportional to its real height on the page and fills as you read. The contact section is the final `200 OK` response.

**Sitemap (single page, hash routes).** `/` hero → `/about` → `/work` (4 endpoint cards) → `/experience` (timeline waterfall) → `/education` (schools + SQL-console coursework) → `/achievements` → `/beyond` (teaching, creator, hobbies, languages) → `/next` (future plans) → `200 OK` contact + privacy.

**Files.** `index.html` (semantic structure + English copy), `styles.css` (tokens, layout, responsive, reduced motion), `i18n.js` (Kazakh and Russian dictionaries, runtime UI strings, coursework data), `app.js` (independent modules wrapped in `safe()`: language, name weight, field/BFS, cursor, magnetic, tilt, timeline, reveal, trace nav, copy, served-time).

```mermaid
flowchart LR
  HTML[index.html<br/>EN source + data-i18n keys] --> APP[app.js]
  I18N[i18n.js<br/>kk / ru dictionaries + courses] --> APP
  APP -->|applyLanguage| DOM[(DOM text, title, meta, html lang)]
  APP -->|localStorage miras-trace-lang| LS[(Browser storage)]
  APP --> CANVAS[canvas field: dot graph + BFS]
  APP --> NAV[trace waterfall nav]
  CSS[styles.css] --> DOM
```

**Language switching.** English is captured from the HTML at load, so the page is complete without JavaScript. `applyLanguage` sets `<html lang>`, the title, the meta description and every `data-i18n` node; short strings use a scramble "re-transcription" animation, long paragraphs swap instantly. Priority: `?lang=` URL parameter → saved choice → browser language → English.

**Design decisions and trade-offs.**

1. *Trace waterfall instead of a classic navbar.* Unique and on-theme for a backend engineer; trade-off: less familiar, so every span also shows a plain translated label, and on screens under 1180px it collapses into a normal "Menu" sheet.
2. *2D canvas instead of WebGL.* The previous iteration used a WebGL shader. A 2D dot grid is simpler to reason about, renders only while the pointer moves or a BFS wave is running, and cannot fail on GPUs without WebGL; trade-off: no 3D depth.
3. *Real BFS, not a fake ripple.* Clicking the background runs breadth-first search over the dot grid with random walls (an ICPC nod); trade-off: slightly more code, kept under 30 lines.
4. *Course titles stay in official English.* Avoids inventing unofficial translations; surrounding labels are translated and a note explains it.
5. *Typography.* Inter Tight (variable weight, enables the cursor-proximity weight effect) + JetBrains Mono, both SIL OFL via Google Fonts, both with Cyrillic-ext coverage for Kazakh letters.

**Originality note.** damir.top was studied only as an example of a site with a single strong idea. Its terminal framing, shell-command contact links, `// 01` headers, bracketed nav and uptime counter were deliberately not used.


### Iteration 3b — Service-graph home (4 Dec 2026)

Requested by Miras with a reference sketch of a microservice diagram (Client → Order Service → Payment / Kafka / Success page). The hero became an architecture diagram: the central `miras-ibrayev` service card holds the name, role and summary; eight section nodes are connected by numbered edges (1 `/about` … 7 `/next` as a queue … 8 `200 OK` contact). Edges are SVG lines recomputed from real element positions, so they follow resizing, language changes and dragging. Packets use SVG `animateMotion` and are skipped with reduced motion. On screens under 900px the nodes form a two-column grid and edges are routed as a tree through the centre gutter.

Trade-off: dragging conflicts with "click to open", so a drag of more than 5px cancels the click; keyboard users open nodes normally because they are plain links.

```mermaid
sequenceDiagram
  actor V as Visitor
  participant G as Service graph (hero)
  participant A as app.js initGraph
  participant S as Section
  V->>G: hover node
  G->>A: pointerenter
  A-->>G: highlight edge + badge
  V->>G: drag node
  A-->>G: recompute edge paths (layout)
  V->>G: click node (no drag)
  G->>S: follow #fragment link
  S-->>V: section scrolls into view, trace span becomes current
```
