# Design audit: iteration 3.1 → 3.2

Audit written 4 Dec 2026 by Claude Code (Opus 5.5) after a first-time-visitor review of every screen at 1440×900 and 390×844. Miras asked for each item to be fixed one by one, with its status and decision recorded here.

**Status key:** ⬜ not started · 🟡 in progress · ✅ done · ⏭️ skipped (with reason)

## Summary

| Priority | Items | Status |
|---|---|---|
| P0: looks broken | A1–A3 | ✅ done |
| P1: overwhelming / taste | A4–A9 | ✅ done |
| P2: originality | A10–A11 | ✅ done |

---

## P0: things that look broken

### A1. The top bar has no background ✅
**Problem:** headlines and cards slide under the name, the X button and the language pill. Visible in almost every scrolled screenshot, desktop and mobile.
**Plan:** add a blurred translucent backdrop and a hairline border once the page has scrolled.
**Decision / result:** Done. After 8px of scroll the page gets a `scrolled` class; the bar becomes 78% opaque with a 14px blur and a hairline border, and tightens its padding. At the very top it stays transparent so the hero is not boxed in. Verified on desktop and 390px mobile: content no longer shows through the controls.

### A2. The best feature sits below the fold ✅
**Problem:** at 1440×900 the hint line and "inject a failure" are cut off at the bottom of the hero, so most visitors never discover chaos mode or that the graph is interactive.
**Plan:** fit the graph height to the viewport so the hero foot is always visible.
**Decision / result:** Done, with a changed plan. Shrinking the graph to fit worked at 1440×900, but at 1280×720 the core card overlapped the nodes and the button was still cut off. Decision: move "inject a failure" and its incident line up to the `GET /miras` row, which is always on screen; the graph keeps a safe minimum of 620px and grows up to 780px. The hint stays under the graph.

### A3. Wrong or cryptic hints on phones ✅
**Problem:** the phone hint says "drag the services", but dragging is desktop-only. The bare "X" button in the mobile top bar means nothing.
**Plan:** use a separate touch hint (3 languages); give the mobile x-ray button a recognisable label or icon.
**Decision / result:** Done. On touch devices (`hover: none`) the hint reads "tap a service to open it · tap the empty grid to run a breadth-first search" (new key `hero.hintTouch` in KK/RU/EN). The mobile x-ray button now shows its word ("x-ray" / "рентген") instead of a bare X, and the keyboard-key badge is hidden on touch, where there is no keyboard.
**Update (iteration 3.3, 4 Dec 2026):** at my request the hero hint line was removed in all three languages (keys `hero.hint` and `hero.hintTouch`, the `.hint` styles and the `.hero-foot` wrapper). The graph nodes look clickable on their own, and the line added clutter under the graph.

## P1: overwhelming sections and visual taste

### A4. Project cards are too dense ✅
**Problem:** six layers per card (verb/route/org, title, 5-line paragraph, pipeline chips, hidden headers, tech chips). The tech chips repeat the pipeline and the About stack. The pipeline wraps mid-flow, leaving a stray connector line. On a phone each card is more than a screen tall.
**Plan:** shorter descriptions, the pipeline on one line with no stray connectors, the key numbers always visible, the tech-chip row dropped.
**Decision / result:** Done. Cards went from six layers to four: route row, title, a 1–2 sentence description (rewritten in EN/KK/RU), the pipeline, and the response headers. Headers are now always visible in a two-column grid with neutral labels, instead of appearing only on hover, so phones and keyboard users see the numbers too. Cards are no longer focus stops, because nothing in them is interactive any more. The tech-chip row was removed (the About stack already lists it). The pipeline never wraps; on narrow screens it scrolls sideways with a fade at the edge. Nothing was lost: details cut from the descriptions remain in the headers, in Experience and in About. The subtitle now says "Each project as an endpoint: what flows through it and what it returned." Mobile page height: 11,930px → 11,383px.

### A5. The same facts repeat ✅
**Problem:** "Building at Arqa CC" appears in the top bar *and* the hero card footer. The Experience details repeat the project card texts almost word for word.
**Plan:** remove the duplicate status; make the Experience details shorter and point to the project where one exists.
**Decision / result:** Done. Removed the hero card footer: it repeated the top-bar status *and* "Almaty · UTC+5" from the `GET /miras` line. The Arqa CC and KTL school-AI details are now one short sentence each, and the Arqa CC, Robolabs and KTL school-AI details end with a "project details → /work" link (new key `exp.see`, 3 languages). The republican-exhibition fact, which appears only in Experience, was kept.

### A6. The trace panel is still a second navigation ✅
**Problem:** the spine already shows reading progress, and a 300px panel with nine near-identical bars takes width from the content.
**Plan:** shrink it to a slim rail of bars that expands on hover/focus; the content gets the width back.
**Decision / result:** Done. On desktop (>1180px) the panel is now a 56px rail. Each row is a progress bar for one section, so it reads as a "how far through each section" ladder. Hovering it, or tabbing into it with the keyboard, expands it to the full 252px panel with routes, names, trace id and read depth; it overlays the content instead of reserving space. The content column gained about 200px. It stays hidden on the hero, as in 3.1. Under 1180px the "Menu" sheet is unchanged.

### A7. Every headline shouts ✅
**Problem:** eight section headlines at about 72px; the contact headline runs three lines at 96px, bigger than anything except the name.
**Plan:** bring section headlines down to about 44–52px; keep the contact headline large but no larger than the name.
**Decision / result:** Done. Section headlines: max 72px → 52px. Projects is the one loud section, at 68px. Contact: max 96px → 64px, capped at 15 characters per line. The name (78px) is again the largest text on the page.

### A8. Orange is everywhere, so it means nothing ✅
**Problem:** section pills, the spine, packets, x-headers, course codes, stack keys and language levels are all orange.
**Plan:** reserve orange for live things (current section, packets, hover, the moving request); static labels go neutral.
**Decision / result:** Done. Now neutral: section route pills (they turn white once the spine reaches them), stack keys, the VISION verb, course codes, language levels, the contact `x-` keys, project header keys and the hint arrow. Orange is kept only for live or brand elements: packets, the spine's fill and passed nodes, the `GET` of the request, the selected timeline role, the current-term dot, the running SQL query keywords, the brand mark, the rail's progress, and hover or focus states.

### A9. Too many metaphors ✅
**Problem:** HTTP, tracing, SQL, OS processes ("pid 03 ● running" for hobbies), job queues and CI builds; together they start to read as costume.
**Plan:** keep the request story (routes → trace → 200 OK) and the SQL console; soften the "pid" framing in Beyond (handled together with A11).
**Decision / result:** Done together with A11. Kept: routes, the trace, response headers, `200 OK`, the SQL console (it carries real data) and the "queued jobs" for plans (it matches the queue node in the graph). Removed: the "pid 0x ● running" labels on the Beyond cards. The one remaining nod there is the headline "Background processes."

## P2: originality

### A10. Close the loop: "request completed" ✅
**Idea:** the page opens with `GET /miras`. When the spine's packet reaches the contact section, stamp the response `200 OK · request completed in 2m 14s`, using the visitor's real time on the page (3 languages).
**Decision / result:** Done. When the spine's fill reaches the contact node, the response line becomes `HTTP/2 200 OK · request completed in 9s`; the box briefly gets a green border (not with reduced motion). The time is the real `performance.now()` since the page started loading, shown as seconds or minutes and seconds. It is announced politely to screen readers and re-rendered in the right language if the visitor switches language afterwards. KK: «сұраныс 9 с ішінде орындалды», RU: «запрос выполнен за 9 с». Decision: it fires once per visit; jumping straight to contact gives an honest short time rather than a fake one.

### A11. Beyond code feels thin and uneven ✅
**Problem:** four uneven cards; the TikTok card is one line in a big box, and the Moving card is half empty.
**Plan:** one compact, even layout.
**Decision / result:** Done. The four uneven cards became one list of four even rows (label on the left, content on the right; stacked on phones), in the same visual language as the "Queued jobs" list. The "pid 0x ● running" labels were removed (see A9), and the languages sit on one line. No text or facts changed, so no new translations were needed.

---

## Verification log

All results below were run by Claude Code on the local build on 4 Dec 2026.

- `python3 scripts/verify_site.py`: **34/34 pass**. New tests 31–34 cover A1–A3, A4, A6–A8/A9 and A10.
- `scripts/browser_check.py`: **pass** in EN/KK/RU at 1440×900 and 390×844 (no JS errors, no horizontal overflow, timeline shows one card).
- Feature script: chaos, the 429 limiter, x-ray (14 visible tags), the hidden-on-hero rail, the spine and the mobile x-ray: **pass, no console errors**.
- "Request completed" checked in all three languages (`9s` / `9 с` / `9 с`).
- Screenshots reviewed after each item at 1440×900, 1280×720 and 390×844.
- Page length: desktop 8,129px → 7,538px (−7%), mobile 11,958px → 11,190px (−6%).

Changed plans, recorded above: A2 (chaos moved to the top row instead of squeezing the graph) and A9 (done through A11).

## Iteration 3.3: show data instead of text rows (5 Dec 2026)

Owner feedback after launch on Vercel: "don't you think it is overwhelming? … in /beyond we could show the info using a diagram or some icons." The agent took screenshots of every section and found the cause: below the hero, /about, /beyond and /next all used the same headline-plus-text-rows pattern. It proposed five options; Miras chose B1–B4 and rejected a second graph for /beyond (it would repeat the hero).

### B1. /beyond as counters, icons and a CEFR scale ✅
**Decision / result:** Done. 800+ and 1,300+ count up in the pixel font; six hand-drawn SVG icons (basketball bounces, snowboard carves, volleyball spins, glove jabs, dumbbell lifts, code blinks on hover); Kazakh native, English C1 and Russian C1 as bars on A1…C2 + native. On phones the language name sits above its bar. Rejected: bars for "time per hobby", because those numbers do not exist.

### B2. /about stack as a layer diagram ✅
**Decision / result:** Done. client → server → data bands joined by labelled links (`REST · JWT / OTP`, `SQL · cache · queue`), a packet runs down the layers, `ai` and `ops` are dashed side rails. Six descriptive stack terms ("background workers", "indexes", …) that had stayed English are now translated.

### B3. /next as a roadmap ✅
**Decision / result:** Done. Three stops on a track: now (pulsing, in progress) → 2028 (milestone diamond, KBTU graduation) → next (dashed, open). Vertical on phones.

### B4. /work: descriptions behind "details" ✅
**Decision / result:** Done. A native `details` element per card ("details" / «толығырақ» / «подробнее»); works with Enter/Space and without JavaScript.

**Verification (local, 5 Dec 2026):** `verify_site.py` 35/35 (new test 35); `browser_check.py` pass; `browser_extra_check.py` 11/11 in Chromium, Firefox and WebKit; runtime scan shows only names and numbers identical across EN/KK/RU; `details` opens with Enter; screenshots reviewed in EN and KK at 1440px and RU at 390px. Two defects found in review and fixed: "ана тілі" wrapped in the Kazakh language meter, and on phones the bars did not line up when a language name wrapped.

### B5. Roadmap dots below the line (owner report, 5 Dec 2026) ✅
**Problem:** the track was drawn at a fixed 37px while each dot's position depended on the height of the label above it, so the dots sat about 7px below the line.
**Decision / result:** Done. The label row has a fixed 20px height and the track is drawn at `--track-y` through the dots' centres; measured offset 0px at 1265px, 1440px and on mobile (T3-45).

### B6. "Make it ours" — identity pass, iteration 3.4 (owner request, 5 Dec 2026) ✅
**Problem:** the site looked like a generic dark developer template and the first screen was crowded (9 boxes, 3 lines each, 8 numbered edges). Several sections explained how to use them instead of being obvious.
**Decision / result:** Done; see `docs/03-design-architecture.md`, "Iteration 3.4". I rejected a ski-trail-map concept and a character that runs along the timeline (I preferred a role card). Kept from the old design: the service graph, spine, trace rail, SQL console and the "request → 200 OK" story.
**Verification (local, 5 Dec 2026):** `verify_site.py` 36/36; `browser_check.py` pass; `browser_extra_check.py` 11/11; 30 scripted free throws produced every outcome (10/25 made).

### B7. Review of iteration 3.4 (owner, 5 Dec 2026) ✅
**Problem:** pills lost the "block" feel; the hero paragraph and pixel hover were noise; the rate limiter was invisible; Arqa tiles had uneven heights and the card looked plain; three small project cards left an empty slot; the role card was off-centre and felt slow; logos looked off-centre; languages felt extra.
**Decision / result:** Done; see `docs/03-design-architecture.md`, "Iteration 3.5".
**Follow-up:** I found the top row too wordy (request line, quota badge, failure button) and did not know what LVL meant. The request line moved into the card, the quota badge and XP bar were removed, and the 429 now shows inside the card.
**Verification (local, 5 Dec 2026):** `verify_site.py` 36/36; `browser_check.py` pass; `browser_extra_check.py` 11/11; 6 clicks 250 ms apart → card line `→ 429` and toast; 5 fast ▶ clicks moved 1/7 → 6/7.

### B8. Hero card and tech stack (owner, 5 Dec 2026) ✅
**Problem:** the hero card still carried four small labels (PLAYER 1, handle, online, HTTP/2) competing with the name; the tech stack grouped tools loosely, so it read like a list of buzzwords.
**Decision / result:** Done; see `docs/03-design-architecture.md`, "Iteration 3.6". The card is role eyebrow → name (surname in orange) → one meta row; the stack is six categories with a purpose line per tool. **Follow-up:** the plain role line looked weak and the second row of categories (AI, DevOps, Testing) was not connected to the root, so the categories became one row of open/close buttons with the tools shown under the open one.
**Verification (local, 5 Dec 2026):** `verify_site.py` 36/36; `browser_check.py` pass; `browser_extra_check.py` 11/11; screenshots at 1440, 1100 and 390px; 429 still shown in the card.

### B9. Make the main block white? (owner, 5 Dec 2026) ✅
**Problem:** the hero card was the same dark material as the eight nodes, so it stood out only by size; the brief's "short introduction" depended on the role line alone.
**Decision / result:** Done; see `docs/03-design-architecture.md`, "Iteration 3.7". The agent mocked a cream card before changing code (pure white rejected as glaring), then applied it with a one-sentence intro, plain nodes and a line icon for /next.
**Verification (local, 5 Dec 2026):** `verify_site.py` 36/36; `browser_check.py` pass; `browser_extra_check.py` 11/11; screenshots EN 1440, RU 1280, KK 390; 429 still visible on cream.
**Follow-up (iteration 3.8):** on the live site the cream felt too contrasting. Three mock-ups were compared and the "ember" card (dark, lit from inside by an orange glow and edge) replaced it; see `docs/03-design-architecture.md`, "Iteration 3.8". Verified: `verify_site.py` 36/36, `browser_check.py` pass, `browser_extra_check.py` 11/11, screenshots EN/RU/KK, 429 visible.

### B10. First-screen critique (owner asked "what flaws does this design have?", 5 Dec 2026) ✅
**Problem (agent's list):** orange on ~10 elements; glow brighter in one corner; content left-heavy in a centred card; route + title duplicated and all eight blocks equal; lines stopping short of blocks and hitting corners; uneven spacing; four type treatments in the card; intro breaking after the dash; `GET /miras` unclear to non-developers; no obvious call to action.
**Decision / result:** Done; see `docs/03-design-architecture.md`, "Iteration 3.9". Rejected by me: grey `GET` (it stays orange), grey packets (they stay orange), narrowing or centring the card, changing "inject a failure". Instead of a call-to-action button, the blocks became distinct system-design components and Contact is the green `200 OK` response.
**Verification (local, 5 Dec 2026):** `verify_site.py` 36/36; `browser_check.py` pass; `browser_extra_check.py` 11/11; screenshots EN 1440, RU 1280, KK 390 (first KK shot: tags and bars overflowed the two-column grid → tags hidden below 520px, min-width removed → pass).

### B11. Blocks, tree colour, disappearing arrows (owner, 5 Dec 2026) ✅
**Problem:** some graph lines lost a segment; the component-shaped blocks looked awful; the tech tree was mostly orange and its tools looked alike; switching categories jumped.
**Decision / result:** Done; see `docs/03-design-architecture.md`, "Iteration 3.10". The agent proposed an isometric 3D home and mocked it twice; I rejected it and chose a minimal version of the graph instead.
**Verification (local, 5 Dec 2026):** after a resize all 8 lines report `stroke-dasharray: none`; `verify_site.py` 36/36; `browser_check.py` pass; `browser_extra_check.py` 11/11; screenshots EN 1440, RU 1280, KK 390; tree open/switch captured mid-animation.

### B12. Section nodes redesign (owner, 5 Dec 2026) ✅
**Problem:** the eight section nodes were the weakest part of the page; five earlier treatments had been rejected (hatched boxes, component shapes, isometric scene, bare labels with ports in empty air, hairline outline boxes).
**Decision / result:** Done; see `docs/03-design-architecture.md`, "Iteration 3.11". The agent studied reference sites, rendered three directions on the real page before touching `dist/` (A node-editor block, B label capsule, C selection frame) and recommended B. I chose B and asked for capsules on phones as well; since two capsules do not fit side by side at 390px, phones get one column on a trunk wire.
**Verification (local, 5 Dec 2026):** `verify_site.py` 37/37; `browser_check.py` pass; `browser_extra_check.py` 11/11; `browser_nodes_check.py` 13/13 (capsule shape, focus and hover light the wire, drag, chaos 503 and recovery, 390px in EN/RU/KK, 901–1280px clearance, reduced motion, no-JS). First runs failed at 901–960px (side capsules off-screen / touching the card) and without JS (trace rail over /achievements) → fixed → pass. Screenshots `docs/screenshots/3.11-*.png`.
