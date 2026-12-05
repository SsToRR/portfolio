# Design and architecture

Current design: iteration 3.2 ("Trace"), 4 December 2026. The iteration 2 folder-explorer design is preserved in git (`5cb5ca8:docs/03-design-architecture.md`).

**Concept.** The site is Miras's system architecture, and reading it follows one request through that system. The first screen is a service diagram: Miras is the central service and the eight sections are connected services. Below it, a "spine" carries the request down the page, and the contact section returns the final `200 OK`.

## Sitemap

One page with hash routes, so every section is deep-linkable and the language switcher in the fixed top bar is reachable from every screen.

```mermaid
flowchart TD
  Home["/ (hero: service graph)"] --> About["/about: how I work + tech stack"]
  Home --> Work["/work: Arqa CC featured + 4 projects as endpoints"]
  Home --> Exp["/experience: 7 roles on a timeline"]
  Home --> Edu["/education: KBTU, school, SQL coursework console"]
  Home --> Ach["/achievements: ICPC, Codeforces, exhibition, olympiad"]
  Home --> Beyond["/beyond: audience counters, hobby inventory"]
  Home --> Next["/next: future plans on a roadmap (now → 2028 → open)"]
  Home --> Contact["/contact: email, GitHub, LinkedIn + privacy"]
  Exp -. "project details" .-> Work
  Chrome["Top bar on every screen: brand · status · x-ray · ҚАЗ / РУС / ENG · Menu (mobile)"] -.-> Home
  Rail["Trace rail (desktop) / Menu sheet (mobile): jump to any section"] -.-> Home
```

## Low-fidelity wireframes

### Desktop (≥1181px)

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ ■ miras.ibrayev                 ● status   [X x-ray]   [ҚАЗ | РУС | ENG]       │  fixed top bar
├──────────────────────────────────────────────────────────────────────────────┤
│ GET /miras HTTP/2 → 200 · Almaty · UTC+5      (incident line)  [↯ inject failure]│
│   ┌/about┐            ┌/work┐             ┌/experience┐                      │
│        ╲   ①            │②             ③  ╱                                  │
│ ┌/education┐④── ┌─────────────────────┐ ──⑤┌/achievements┐                   │
│               │ M miras-ibrayev ● online │                                    │
│               │ MIRAS IBRAYEV            │   hero = service graph             │
│               │ [Full-stack engineer]    │   (nodes draggable, packets move)  │
│               │ summary…                 │                                    │
│        ╱   ⑥  └─────────────────────┘ ⑧ ╲                                    │
│ ┌/beyond┐            ┌▤ /next┐            ┌200 OK contact┐                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ │                                                                     ┌──┐    │
│ ■── (/about)  Section headline                                      │▬▬│ rail│
│ │   text + list; stack drawn as layers client→server→data + ai/ops  │▬▬│    │
│ ◆ packet rides the spine                                            │▬ │    │
│ ■── (/work)   Systems running in production.                        │  │    │
│ │   [card][card]  route · title · pipeline · [+ details] · x-headers └──┘    │
│ │   [card][card]                                                             │
│ ■── (/experience) timeline: label │ bars on a year axis → one detail card    │
│ ■── (/education) 2 school cards + SQL console with semester tabs            │
│ ■── (/achievements) 4 pixel-numeral tiles                                   │
│ ■── (/beyond) [800+][1,300+] counters · 3×2 hobby inventory               │
│ ■── (/next) roadmap ●now ──── ◆2028 ──── ◌open (dashed)                    │
│ ■── (200 OK) headline + response block (x-email copy, GitHub, LinkedIn)     │
│        "· request completed in N s"   + privacy.txt                         │
├──────────────────────────────────────────────────────────────────────────────┤
│ served in N ms · build <hash> · © 2026 · built with Claude Code             │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Mobile (≤640px)

```text
┌──────────────────────────────┐
│ ■ [x-ray] [ҚАЗ|РУС|ENG] [Menu]│  fixed; Menu opens the trace sheet
├──────────────────────────────┤
│ GET /miras … → 200            │
│ [↯ inject a failure]          │
│ ┌──────────────────────────┐ │
│ │ M miras-ibrayev ● online │ │
│ │ MIRAS                    │ │
│ │ IBRAYEV                  │ │
│ │ [Full-stack engineer]    │ │
│ │ summary…                 │ │
│ └────────────┬─────────────┘ │
│   ①──────────┼──────────②    │  tree routing down the
│ [/about]     │     [/work]   │  centre gutter
│   ③──────────┼──────────④    │
│ [/experience]│ [/education]  │
│   …          │     …         │
├──────────────────────────────┤
│▌■ (/about) headline           │  spine on the left edge
│▌  text, layers stacked, rails │
│▌  below them                  │
│▌■ (/work) cards one per row,  │
│▌  pipeline scrolls sideways,  │
│▌  [+ details] opens the text  │
│▌■ /beyond: counters, 2×3 icons│
│▌  language name above its bar │
│▌■ /next: vertical roadmap     │
│▌■ timeline: label above bar   │
│▌  …                           │
│▌■ 200 OK · response block     │
└──────────────────────────────┘
```

## Language-switch sequence

```mermaid
sequenceDiagram
  actor V as Visitor
  participant B as Language button (top bar)
  participant A as app.js applyLanguage()
  participant D as i18n.js (SITE.dict / SITE.ui)
  participant DOM as Document
  participant LS as localStorage
  V->>B: click / Enter on ҚАЗ, РУС or ENG
  B->>A: applyLanguage(lang, animate)
  A->>D: look up every data-i18n key (English captured from HTML at load)
  A->>DOM: set html lang, title, meta and og: description, aria-labels
  A->>DOM: replace text (short strings scramble, long ones swap)
  A->>DOM: re-render course table, incident and "request completed" lines
  A->>LS: save "miras-trace-lang" (failure ignored)
  DOM-->>V: same page and position, new language
```

## Component diagram

```mermaid
flowchart LR
  subgraph Content
    HTML["index.html<br/>semantic structure + English copy<br/>data-i18n keys, data-src tags"]
    I18N["i18n.js<br/>KK/RU dictionaries, runtime UI strings,<br/>coursework data"]
  end
  subgraph Presentation
    CSS["styles.css<br/>tokens, layout, rail, spine,<br/>responsive, reduced motion"]
  end
  subgraph Behaviour["app.js: independent modules, each in safe()"]
    L[initLanguage] --- N[initNameWeight]
    F["initField<br/>BFS + 429 limiter"] --- G[initGraph] --- C[initChaos]
    K[initCards] --- T[initTimeline] --- R[renderCourses]
    TR[initTrace] --- SP["initSpine<br/>request completed"] --- X[initXray]
    CP[initCopy] --- SV[initServed]
  end
  PKG["scripts/package_site.py<br/>zip + build stamp"]
  Store[("localStorage<br/>language only")]
  Ext["Google Fonts<br/>mailto · GitHub · LinkedIn"]
  HTML --> CSS
  HTML --> I18N --> L
  HTML --> Behaviour
  L --> Store
  HTML --> Ext
  PKG --> HTML
```

## Architecture, navigation and storage

- **Architecture.** A static, dependency-free site: there is no server, API or database. `index.html` holds the structure and the English copy, so the page is complete without JavaScript (the `.no-js` class shows every section). `i18n.js` holds the Kazakh and Russian text and the coursework. `styles.css` holds presentation. `app.js` holds 14 independent modules, each wrapped in `safe()` so that one failure cannot break the rest.
- **Navigation.** On the first screen, the graph nodes are ordinary links to `#sections`. While reading, the trace rail (desktop) or Menu sheet (under 1180px) offers every section, and the spine shows progress. A skip link jumps to the content. Hash routes make sections deep-linkable.
- **Language switching.** See the sequence above. Priority: `?lang=` → saved choice → browser language → English.
- **Storage.** Only the language code, in `localStorage` under `miras-trace-lang`. No cookies.
- **Build and hosting.** Vercel (free Hobby plan) imports the GitHub repository and redeploys on every push to `main`. `vercel.json` serves `dist/` with no build step except writing the commit hash into the footer build stamp. `scripts/package_site.py` produces the same five files as a zip for any other static host (it was made for InfinityFree).

## Design decisions and trade-offs

1. **The site as a system diagram, not a classic navbar.** It is original and true to a backend engineer. Trade-off: it is less familiar, so every node and span also carries a plain translated label, and on phones the graph becomes a tree.
2. **A 2D canvas instead of WebGL** (iteration 2 used a WebGL shader). It is simpler, draws only while something moves, and cannot fail on GPUs without WebGL. Trade-off: no 3D depth.
3. **A real breadth-first search, not a fake ripple.** Clicking the background runs BFS over the dot grid (an ICPC nod), rate-limited to 5 searches per 4 seconds (6 per 3 s until iteration 3.5). Trade-off: slightly more code.
4. **Course titles stay in official English.** Trade-off: some English on KK/RU pages, so a translated note explains it and every surrounding label is translated.
5. **Pixel type only where it is large.** Medeo Pixel reads as pixels only from about 40px, so it is used for the benchmark numerals and the name's hover. Trade-off: a third font request, with a fallback.
6. **A visible chaos button instead of a hidden gesture.** It is discoverable and works with touch and keyboard. Trade-off: less of an easter egg.
7. **A slim rail instead of a side panel (iteration 3.2 audit).** The content gets about 200px back. Trade-off: labels appear only on hover or focus, and the Menu sheet stays the explicit option on smaller screens.
8. **Orange means "live".** Only the moving request, the current state and hover are orange. Trade-off: fewer colour accents on static labels.
9. **Show data, not rows of text (iteration 3.3).** Every section below the hero now has its own visual form built only from real facts: the stack as an architecture diagram, audience numbers as counters, hobbies as icons, languages on the real CEFR scale, plans on a roadmap. Trade-off: more markup and CSS; invented quantities (for example "time spent per hobby") were rejected because they would be false claims.
10. **Project descriptions behind a native `<details>`.** Cards show the pipeline and the numbers first; the paragraph opens on demand. Trade-off: one extra click to read the story, but it works without JavaScript and with the keyboard.

## Reuse and licences

No code library is reused; all layout, effects, the favicon and the six hobby icons (inline SVG drawn for this site) are original code. Reused assets are fonts only: Inter Tight and JetBrains Mono (Google Fonts, SIL OFL 1.1) and Medeo Pixel (Medeo CDN, SIL OFL 1.1). The asset inventory with sources is in `docs/02-content-privacy.md`; the project licence is in `LICENSE.md`.

**Originality note.** damir.top was studied only as an example of a site with one strong idea. Its terminal framing, shell-command contact links, `// 01` headers, bracketed nav and uptime counter were deliberately not used.

## Iteration notes

### Iteration 3 — "Trace" redesign (4 Dec 2026)

**Concept.** The visitor's scroll is a request travelling through Miras's system. Navigation is a distributed-trace waterfall: each section is a span whose bar is proportional to its real height on the page and fills as you read. The contact section is the final `200 OK` response.

**Sitemap (single page, hash routes).** `/` hero → `/about` → `/work` (4 endpoint cards) → `/experience` (timeline waterfall) → `/education` (schools + SQL-console coursework) → `/achievements` → `/beyond` (teaching, creator, hobbies, languages) → `/next` (future plans) → `200 OK` contact + privacy.

**Files.** `index.html` (semantic structure + English copy), `styles.css` (tokens, layout, responsive, reduced motion), `i18n.js` (Kazakh and Russian dictionaries, runtime UI strings, coursework data), `app.js` (independent modules wrapped in `safe()`: language, name weight, field/BFS + rate limiter, graph, chaos, cards, cursor, timeline, reveal, trace nav, spine, x-ray, copy, served-time).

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

**Iteration 3.1 layout.** On desktop the trace panel slides away while the hero graph is visible, so the graph uses the full width. Below the hero, a "spine" continues the graph's edge down the page: every section header is a node on it, the line fills as you read and a packet rides its tip. The architecture X-ray (key X or the top-bar button) outlines 16 components and labels each with the `app.js` function or file that implements it; test 28 fails if a label names a function that does not exist. The footer build stamp is written by `scripts/package_site.py` from `git rev-parse --short HEAD` (with `-dirty` for uncommitted changes), so the deployed page states which commit it came from.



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

### Iteration 3.2 — design audit

Eleven first-visitor findings and the decision made for each are recorded in `docs/07-design-audit.md`.

### Iteration 3.11 — label capsules (5 Dec 2026)

- **Why:** I still found the eight section nodes the weakest part of the page. Already rejected: hatched dark boxes with icons, a different component shape per node, an isometric scene, bare labels (3.10: the wires plugged into empty air) and hairline outline boxes.
- **Process:** before any code, the agent screenshotted reference sites (Railway, n8n, Linear, rauno.me, paco.me, emilkowal.ski) and rendered three directions on the real page at 1440×900 and 390×844 by injecting CSS: **A** node-editor block (header strip with the route and the section's real size in kB, socket on the edge), **B** label capsule, **C** selection frame (corner ticks, route as a frame name, port bar). It recommended B; I chose B and asked for capsules on the phone too.
- **What:** every section is one 44px capsule in two segments, `/route │ Title`, like a key/value label on a service map. The route segment is darker mono (code, so English in every language); the title is translated. The orthogonal wire ends on the capsule's rim. Hover or keyboard focus fills the route segment orange, rings the capsule and lights its wire; Contact keeps a green rim and route (the response). Chaos mode turns the route segment red with a `503` badge and strikes the title, then a green ring shows recovery. Dragging, x-ray and packets are unchanged.
- **Phones:** two capsules cannot fit side by side at 390px (`/achievements │ Achievements` needs about 230px, KK/RU similar), so below 900px the capsules stack in one column (48px tall, routes in an aligned 10.8em column) and one trunk wire runs down the left gutter from the card, branching into each capsule with a rounded elbow. This replaces the 2-column tiles.
- **Edge cases found while testing:** at 901–1040px the side capsules touched the card or left the screen, so there the side capsules pin to the graph edges, the capsule text is 1px smaller and the card is 43% wide; without JavaScript the trace rail never hides at the hero and covered /achievements, so `.no-js .graph` keeps clear of the rail.
- **Trade-off:** a capsule is a familiar UI shape (tags, badges), but as a node it is light, reads as a labelled endpoint, and needs no icons or subtitles. On phones the graph becomes a list on a trunk wire rather than a grid; it is taller by about one row but every capsule shows its full route and title.

### Iteration 3.10 — minimal graph, calmer tree (5 Dec 2026)

- **Bug: lines disappearing.** Each graph line draws itself in with a dash as long as the line at first layout. When a later layout made a line longer (fonts loading, resize, dragging), the dash kept the old length and part of the line was an invisible gap. The draw-in class is now removed when its animation ends.
- **Home graph, minimal.** The component shapes of 3.9 (folded page, cylinder, stacked replicas, lid, bars, slots) looked busy, so each section is now only a label: the route in small mono over the title (19px Inter), at the end of a thin orthogonal wire that ends in a round port instead of an arrowhead. No boxes, icons or tags. Hover lights the title and wire orange; Contact is the one green label. Phones keep small uniform tiles for 44px touch targets.
- **Rejected: an isometric home.** Two mock-ups (3D objects for each section around the card, then the card on a gateway platform) were built outside the site; I rejected them as not looking good. Decision: keep the graph and make it minimal.
- **Tech stack tree.** Lines and category icons are neutral; orange marks only the open category and its path; the root is neutral. Each tool card is tinted with its own logo colour (border, top edge and a soft gradient) with a bigger logo. Opening a category fades the old tools out (170 ms), draws the new lines down (500 ms, staggered), then the tools rise in one after another. Vercel and Next.js logos were black because the tree's `--c` grid-column variable leaked into their fill; icons without their own colour now use `currentColor`.

### Iteration 3.9 — the home page as an architecture diagram (5 Dec 2026, replaced by 3.10)

I asked the agent what was wrong with the first screen. It listed: orange used for about ten things, a hot corner in the card glow, eight identical blocks with no priority, lines that stopped short of the blocks or hit corners, uneven spacing, too many type treatments, and a line break after the dash. I accepted most of it but kept `GET` orange, the coloured packets on the lines, the card width and "inject a failure".

- **Card:** an even inner glow instead of a bright top-left corner; the role is normal-case Inter in muted cream (the dot stays orange); the intro keeps the dash with the following word (`&nbsp;—&nbsp;`).
- **Blocks as components.** Each section is drawn as the part it would be in a system-design diagram, with a small type tag: /about `doc` (folded page), /work `svc ×5` (stacked replicas, five projects), /experience `db` (cylinder: the record of roles), /education `pkg` (a box with a lid: a dependency), /achievements `metrics` (a small bar chart), /beyond `ext` (dashed: outside the system), /next `queue` (three job slots), /contact `200 OK` (green: the response, and the call to action). Tags are code tokens like the routes, so they are not translated; below 520px they are hidden to save width, and the shapes remain.
- **Connectors:** orthogonal lines with one rounded elbow, starting on the card's edge and ending exactly on the block's edge; straight when aligned. Blocks are placed symmetrically (corners at 15/85% × 16/86%, sides at 9/91%, centre 8/92%).
- **Trade-off:** eight different shapes are busier than eight identical boxes, but each now says what kind of section it is, and Contact stands out without a separate button.

### Iteration 3.8 — "ember" hero card (5 Dec 2026)

- **Why:** on the live site the cream card felt like too hard a jump from the near-black page. The agent rendered three alternatives on the real page (`ember`, `espresso` mid-brown, solid orange) and I chose **ember**.
- **What:** the card is dark again but lit from inside: a radial orange glow from the top-left corner, a 1px orange edge at 45% opacity and a soft orange halo. Name cream with the surname in `--acc`, role eyebrow in `--acc`, intro sentence in muted cream, the request row on a darker strip. It is still the only lit object on the first screen.
- **Trade-off:** less striking than cream, but it keeps one continuous dark material and the orange stays the single accent. The cream remains only at /contact, where the request ends.

### Iteration 3.7 — cream hero card (5 Dec 2026, replaced by 3.8 the same day)

- **One light object.** The hero card is printed on cream (`#f3ece2`, the site's text colour) with dark ink; it is the only light surface on the first screen, so it is the clear focal point, and the graph nodes become supporting navigation. It is the same material as the /contact block, so the request opens and closes on cream.
- **Contrast.** On cream the accent darkens to `#d9480f` (≈3.5:1, enough for the large surname and the bold eyebrow); the status pill becomes dark green / red.
- **Content.** One sentence returns under the name ("I design backends, data models and APIs — and take them all the way to production.", from the earlier lede, KK/RU reused) so the home page has the short introduction the brief requires; the technology list stays in /about.
- **Less noise around it.** The diagonal hatching on the eight nodes was removed, and the /next node's three yellow slots became a line flag icon like the other nodes. The x-ray button no longer wraps on phones.
- **Trade-off:** a light card on a dark page is a strong contrast jump; pure white glared in the mock-up, so the warm cream and a soft orange glow keep it part of the palette.

### Iteration 3.6 — hero card and tech stack (5 Dec 2026)

- **Hero card hierarchy.** The card now holds only three levels, each in a different typeface and size so the eye reads them in order: the role as a small uppercase orange eyebrow above the name (JetBrains Mono, wide letter-spacing, a glowing dot), the name (Unbounded, largest; the surname in accent orange), and one quiet meta row in a darker footer strip (JetBrains Mono). Removed as noise: the PLAYER 1 badge, the `miras-ibrayev` handle, the "online" dot and `HTTP/2`. The meta row is `GET /miras → [200]` on the left and a pin icon with `Almaty · UTC+5` on the right; the status is a small green pill that turns red with `429` while the rate limiter is active.
- **Tech stack as six categories.** The old tree mixed levels (a language next to a protocol next to a concept), so it read like buzzwords. It now goes Tech stack → **Backend** (Python, FastAPI, Django · DRF, JWT · OTP) · **Data** (PostgreSQL, Redis, ClickHouse) · **Frontend** (React, Next.js, Vue, Flutter Web, Figma, WebRTC) · **AI** (LLM APIs, RAG, MCP servers, AI agents) · **DevOps** (Docker, GitHub Actions, Kubernetes, Vercel) · **Testing & automation** (Playwright, Selenium, Postman, Swagger). Every tool has a short line saying what I use it for, translated into KK/RU. The categories are buttons (chevron + "4 tools" count, `aria-expanded`) that open one at a time; Backend starts open so the behaviour is visible. On desktop all six categories sit in one row, each connected to "Tech stack", and the open category's tools appear in a row beneath it; on phones it is an indented file tree with elbow lines. Without JavaScript every tool stays visible. Every tool is still one I used in a CV role or project.
- **Decision and trade-off:** captions add text, but they turn a logo wall into evidence ("cache · job queues" instead of just "Redis"); they are 11px and muted so the names still scan first.

### Iteration 3.5 — review of 3.4 (5 Dec 2026)

- **Home:** nodes are mini blocks again (icon + route + title, no description), with drawn icons instead of text glyphs. The hero paragraph was removed; the name's pixel "low-res" hover was removed (it felt like a glitch), and with it the Medeo Pixel font request.
- **Calmer hero, visible rate limiter:** the top row keeps only "inject a failure". The request line `GET /miras HTTP/2 → 200 · Almaty · UTC+5` moved into the main card, replacing the XP bar (removed: "LVL" needed explaining). The limiter is now 5 searches per 4 s (easier to reach); while throttled the card's own line answers `→ 429`, the card flashes red and the 429 toast counts down. A quota badge was tried and removed as extra text.
- **/about:** the tree root is "Tech stack".
- **/work:** Arqa CC tiles have equal height and short labels; the phone sketch became an animated architecture diagram (mobile app and admin → FastAPI in Kubernetes → auth/OTP, payments, AI agent → PostgreSQL; GitHub Actions deploys). A fifth project, AMORIX client websites (from the CV), makes the rest a 2×2 grid.
- **/experience:** the role card is centred; switching has no animation delay and the buttons use `touch-action: manipulation`.
- **/education:** KBTU logo re-cropped around its content and both logos centred against the text. **/beyond:** the languages block was removed as extra.

### Iteration 3.4 — personal identity and calmer sections (5 Dec 2026)

Owner feedback: make the site feel as personal as a "niche, clean, unique" portfolio without copying anyone, add programming, gaming and basketball, and cut what is overwhelming. Changes (all labels in EN/KK/RU, no invented facts or numbers):
- **Look:** warm "hardwood at night" neutrals, basketball orange accent, Unbounded (variable, Kazakh Cyrillic) for the name and headings; counters use it too instead of the pixel face.
- **Home:** the eight graph nodes are icon pills without subtitles or numbered edge labels; "inject a failure" is a quiet text button. The core card is a **Player 1** card with an XP bar computed from 2022 (`initXp`).
- **Free throws:** a mini-game in a `<dialog>` (ball button in the top bar): drag-and-release or arrows + Space; outcomes are HTTP statuses (200 swish, 201 bucket, 409 rattled out, 404 airball); best streak in `localStorage` (privacy text updated).
- **/about:** the layer diagram became a NeetCode-style **skill tree** (root → five branches → tools) with logos; edges are drawn by `initTree` and hovering a node lights its path to the root; on phones it is an indented list.
- **/work:** Arqa CC first as a featured card with its backend features (registration/OTP, auth, roles, payments, integrations, AI agent, REST API, databases, DevOps) and an animated phone sketch; other projects lead with big numbers.
- **/experience:** the detail is a role card with company badge, tech chips and ◀ ▶ buttons (also ←/→ keys).
- **/education:** KBTU and school logos supplied by me, on white tiles.
- **/beyond:** platform icons on the counters, hobbies as coloured inventory slots, greeting bubbles next to languages.
- **/contact:** renamed from "200 OK"; centred light block with the response line, open-to-work badge, big email and buttons, plus "restart from GET /".
- **Reuse note:** technology logos are Simple Icons (CC0); OpenAI, LinkedIn, Vue and Playwright glyphs were drawn here because Simple Icons does not ship them.

### Iteration 3.3 — data instead of text rows (5 Dec 2026)

Owner feedback: below the hero the page felt overwhelming, because almost every section was a headline plus rows of text. Changes (all facts unchanged, all labels in EN/KK/RU):
- **/about:** the five-row tech table became a layer diagram (client → server → data) with a packet travelling down it, and `ai` / `ops` as cross-cutting rails.
- **/work:** each description moved into a `details` disclosure, so a card shows route, title, pipeline and numbers first.
- **/beyond:** Telegram (800+) and TikTok (1,300+) are counters; hobbies are six original line icons with a small hover animation each; languages are bars on the CEFR scale (A1…C2, native).
- **/next:** the list became a roadmap: now (in progress) → 2028 KBTU graduation (milestone) → open roles (dashed, no invented date).

