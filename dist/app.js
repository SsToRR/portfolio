/* Trace — interaction layer.
   Every module is independent and wrapped so one failure never breaks the page. */
(() => {
  "use strict";

  const doc = document.documentElement;
  doc.classList.remove("no-js");

  const SITE = window.SITE || { dict: {}, ui: { en: {} }, courses: [], languages: ["en"] };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const STORE_KEY = "miras-trace-lang";
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const safe = (name, fn) => { try { fn(); } catch (err) { console.warn(`[trace] ${name} disabled:`, err); } };

  let lang = "en";
  const t = (key) => (SITE.ui[lang] && SITE.ui[lang][key]) || SITE.ui.en[key] || key;

  /* ---------------- Text scramble ---------------- */
  const GLYPHS = "▖▗▘▙▚▛▜▝▞▟/<>{}[]=+*01";
  const running = new WeakMap();
  function scramble(el, to, duration = 520) {
    const prev = running.get(el);
    if (prev) cancelAnimationFrame(prev);
    if (reduceMotion || to.length > 90) { el.textContent = to; return; }
    const from = el.textContent;
    const len = Math.max(from.length, to.length);
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      let out = "";
      for (let i = 0; i < len; i++) {
        const reveal = i / len < p;
        if (reveal) out += to[i] || "";
        else if (to[i] === " " || to[i] === undefined) out += to[i] === " " ? " " : "";
        else out += Math.random() < 0.5 && from[i] ? from[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (p < 1) running.set(el, requestAnimationFrame(step));
      else { el.textContent = to; running.delete(el); }
    };
    running.set(el, requestAnimationFrame(step));
  }

  /* ---------------- Hero name: proximity weight ---------------- */
  const nameEl = $("[data-weight]");
  let nameChars = [];
  function buildName(text) {
    if (!nameEl) return;
    nameEl.setAttribute("aria-label", text);
    nameEl.textContent = "";
    nameChars = [];
    text.split(" ").forEach((word, wi, words) => {
      const w = document.createElement("span");
      w.className = "word";
      w.setAttribute("aria-hidden", "true");
      for (const c of word) {
        const s = document.createElement("span");
        s.className = "ch";
        s.textContent = c;
        w.appendChild(s);
        nameChars.push(s);
      }
      nameEl.appendChild(w);
      if (wi < words.length - 1) nameEl.appendChild(document.createTextNode(" "));
    });
    if (!reduceMotion) {
      nameChars.forEach((s, i) => {
        s.style.fontWeight = 200;
        setTimeout(() => { s.style.fontWeight = 650; setTimeout(() => { s.style.fontWeight = ""; }, 380); }, 60 + i * 45);
      });
    }
  }
  function initNameWeight() {
    if (!nameEl || !finePointer || reduceMotion) return;
    let px = -1e4, py = -1e4, raf = 0;
    const update = () => {
      raf = 0;
      for (const s of nameChars) {
        const r = s.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - px, r.top + r.height / 2 - py);
        const k = Math.max(0, 1 - d / 260);
        s.style.fontWeight = k > 0 ? Math.round(300 + 500 * k * k) : "";
        s.style.color = k > 0.75 ? "var(--acc)" : "";
      }
    };
    window.addEventListener("pointermove", (e) => { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    document.addEventListener("pointerleave", () => { px = py = -1e4; if (!raf) raf = requestAnimationFrame(update); });
  }

  /* ---------------- Hero lede: live-caption stream ---------------- */
  const captionEl = $("[data-caption]");
  let captionTimer = 0;
  function caption(text) {
    if (!captionEl) return;
    clearInterval(captionTimer);
    if (reduceMotion) { captionEl.textContent = text; return; }
    captionEl.textContent = "";
    const words = text.split(" ").map((w, i, arr) => {
      const s = document.createElement("span");
      s.className = "w";
      s.textContent = w + (i < arr.length - 1 ? " " : "");
      captionEl.appendChild(s);
      return s;
    });
    let i = 0;
    captionTimer = setInterval(() => {
      if (i >= words.length) { clearInterval(captionTimer); return; }
      words[i++].classList.add("on");
    }, 42);
  }

  /* ---------------- i18n ---------------- */
  const source = new Map();      // element -> English text
  const attrSource = new Map();  // element -> [attr, key, English value]
  function captureSource() {
    $$("[data-i18n]").forEach((el) => source.set(el, el.textContent.trim().replace(/\s+/g, " ")));
    $$("[data-i18n-attr]").forEach((el) => {
      const [attr, key] = el.dataset.i18nAttr.split(":");
      attrSource.set(el, [attr, key, el.getAttribute(attr) || ""]);
    });
  }
  function lookup(key, fallback) {
    if (lang === "en") return fallback;
    const d = SITE.dict[lang] || {};
    return Object.prototype.hasOwnProperty.call(d, key) ? d[key] : fallback;
  }
  function applyLanguage(next, animate) {
    lang = SITE.languages.includes(next) ? next : "en";
    doc.lang = lang;
    source.forEach((en, el) => {
      const key = el.dataset.i18n;
      const text = lookup(key, en);
      if (el === nameEl) return buildName(text);
      if (el === captionEl) return caption(text);
      if (el.tagName === "TITLE") { document.title = text; return; }
      if (animate) scramble(el, text); else el.textContent = text;
    });
    attrSource.forEach(([attr, key, en], el) => el.setAttribute(attr, lookup(key, en)));
    $$(".lang [data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    try { localStorage.setItem(STORE_KEY, lang); } catch (_) { /* storage blocked: still works */ }
    renderCourses();
    renderDone();
  }
  function initLanguage() {
    captureSource();
    let initial = "en";
    const fromUrl = new URLSearchParams(location.search).get("lang");
    let stored = null;
    try { stored = localStorage.getItem(STORE_KEY); } catch (_) { /* ignore */ }
    if (SITE.languages.includes(fromUrl)) initial = fromUrl;
    else if (SITE.languages.includes(stored)) initial = stored;
    else {
      const nav = (navigator.language || "en").slice(0, 2);
      if (nav === "kk" || nav === "ru") initial = nav;
    }
    applyLanguage(initial, false);
    $$(".lang [data-lang]").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.lang !== lang) applyLanguage(b.dataset.lang, true);
    }));
  }

  /* ---------------- Background field: dot graph + BFS ---------------- */
  function initField() {
    const canvas = $("#field");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const GAP = 34;
    let W = 0, H = 0, cols = 0, rows = 0, dpr = 1;
    let blocked = new Uint8Array(0);
    let dist = new Int32Array(0);
    let waveStart = 0, waveMax = 0, waveActive = false;
    let px = -1e4, py = -1e4, lastMove = 0, raf = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / GAP) + 1; rows = Math.ceil(H / GAP) + 1;
      blocked = new Uint8Array(cols * rows);
      for (let i = 0; i < blocked.length; i++) blocked[i] = Math.random() < 0.16 ? 1 : 0;
      dist = new Int32Array(cols * rows).fill(-1);
      waveActive = false;
      kick();
    };

    const bfs = (sx, sy) => {
      dist.fill(-1);
      const start = sy * cols + sx;
      blocked[start] = 0;
      const q = new Int32Array(cols * rows);
      let head = 0, tail = 0;
      q[tail++] = start; dist[start] = 0; waveMax = 0;
      while (head < tail) {
        const cur = q[head++];
        const cx = cur % cols, cy = (cur / cols) | 0;
        const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        for (const [dx, dy] of nb) {
          const nx = cx + dx, ny = cy + dy;
          if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
          const ni = ny * cols + nx;
          if (blocked[ni] || dist[ni] !== -1) continue;
          dist[ni] = dist[cur] + 1;
          if (dist[ni] > waveMax) waveMax = dist[ni];
          q[tail++] = ni;
        }
      }
      waveStart = performance.now(); waveActive = true;
    };

    const draw = (now) => {
      raf = 0;
      ctx.clearRect(0, 0, W, H);
      const near = [];
      const front = waveActive ? (now - waveStart) / 38 : -1;
      if (waveActive && front > waveMax + 12) waveActive = false;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const gx = x * GAP, gy = y * GAP;
          const d = Math.hypot(gx - px, gy - py);
          let a = blocked[i] ? 0.05 : 0.11;
          let r = 1;
          let hot = false;
          if (d < 170) { a += (1 - d / 170) * 0.55; if (d < 130 && !blocked[i]) near.push([gx, gy, d]); }
          if (waveActive && dist[i] >= 0) {
            const lag = front - dist[i];
            if (lag >= 0 && lag < 10) { const k = 1 - lag / 10; a = Math.max(a, 0.25 + 0.75 * k); r = 1 + 1.4 * k; hot = k > 0.3; }
          }
          ctx.fillStyle = hot ? `rgba(255,107,26,${a})` : `rgba(243,236,226,${a})`;
          if (blocked[i]) ctx.fillRect(gx - 1.5, gy - 0.5, 3, 1);
          else { ctx.beginPath(); ctx.arc(gx, gy, r, 0, 6.2832); ctx.fill(); }
        }
      }
      if (near.length) {
        near.sort((p, q) => p[2] - q[2]);
        ctx.lineWidth = 1;
        for (const [gx, gy, d] of near.slice(0, 7)) {
          ctx.strokeStyle = `rgba(255,107,26,${0.5 * (1 - d / 130)})`;
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(gx, gy); ctx.stroke();
        }
      }
      if (waveActive || now - lastMove < 600) kick();
    };
    function kick() { if (!raf) raf = requestAnimationFrame(draw); }

    window.addEventListener("resize", resize);
    if (finePointer && !reduceMotion) {
      window.addEventListener("pointermove", (e) => { px = e.clientX; py = e.clientY; lastMove = performance.now(); kick(); }, { passive: true });
      document.addEventListener("pointerleave", () => { px = py = -1e4; kick(); });
    }
    // Rate limiter: a fixed window of 5 searches per 4 s; past that, 429 for 5 s.
    const WINDOW = 4000, LIMIT = 5, PENALTY = 5000;
    // While throttled, the hero card's own request line answers 429 instead of 200.
    const reqStatus = $("[data-req-status]"), core = $(".g-core");
    const throttle = () => {
      if (!reqStatus) return;
      reqStatus.textContent = "429";
      reqStatus.classList.add("bad");
      if (core) core.classList.add("throttled");
      setTimeout(() => { reqStatus.textContent = "200"; reqStatus.classList.remove("bad"); if (core) core.classList.remove("throttled"); }, PENALTY);
    };
    let hits = [], blockedUntil = 0, countdown = 0;
    const limited = (now) => {
      if (now < blockedUntil) return true;
      hits = hits.filter((h) => now - h < WINDOW);
      if (hits.length < LIMIT) { hits.push(now); return false; }
      blockedUntil = now + PENALTY; hits = [];
      throttle();
      clearInterval(countdown);
      const tick = () => {
        const left = Math.ceil((blockedUntil - performance.now()) / 1000);
        if (left <= 0) { clearInterval(countdown); return; }
        toast(t("rate.limit").replace("{s}", left), 1100, "err");
      };
      tick(); countdown = setInterval(tick, 1000);
      return true;
    };
    document.addEventListener("click", (e) => {
      if (reduceMotion) return;
      if (e.target.closest("a, button, input, [tabindex]:not(#main), .endpoint, .trace, .topbar, .console, .timeline, .response, .hero-top, dialog")) return;
      if (limited(performance.now())) return;
      const sx = Math.min(cols - 1, Math.max(0, Math.round(e.clientX / GAP)));
      const sy = Math.min(rows - 1, Math.max(0, Math.round(e.clientY / GAP)));
      bfs(sx, sy); kick();
    });
    resize();
  }

  /* ---------------- Custom cursor ---------------- */
  function initCursor() {
    if (!finePointer || reduceMotion) return;
    const root = $(".cursor"), dot = $(".cursor-dot"), ring = $(".cursor-ring"), label = $(".cursor-label");
    if (!root) return;
    doc.classList.add("has-cursor");
    const ICON = { open: "↗", copy: "⧉", mail: "@", home: "~", inspect: "{ }", select: "▸" };
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    window.addEventListener("pointermove", (e) => {
      x = e.clientX; y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px)`;
      const target = e.target.closest("[data-cursor], a, button, [data-card], .row");
      if (target) {
        const kind = target.dataset.cursor || (target.matches("[data-card]") ? "inspect" : target.matches(".row, .terms button") ? "select" : "open");
        label.textContent = ICON[kind] || "↗";
        root.classList.add("is-active");
        root.classList.toggle("is-soft", kind === "inspect" || kind === "select");
      } else root.classList.remove("is-active", "is-soft");
    }, { passive: true });
    window.addEventListener("pointerdown", () => root.classList.add("is-down"));
    window.addEventListener("pointerup", () => root.classList.remove("is-down"));
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ---------------- Architecture graph (hero) ---------------- */
  function initGraph() {
    const graph = $("[data-graph]");
    if (!graph) return;
    const svg = $(".graph-edges", graph);
    const core = $(".g-core", graph);
    const nodes = $$(".g-node", graph);
    const NS = "http://www.w3.org/2000/svg";
    const mobile = () => window.matchMedia("(max-width: 900px)").matches;
    const packets = [];
    const edges = nodes.map((node, i) => {
      const path = document.createElementNS(NS, "path");
      path.setAttribute("class", "edge");
      path.id = `edge-${i}`;
      path.setAttribute("marker-end", "url(#arrow)");
      // Step badge: a numbered circle sitting on the edge, like a numbered sequence diagram.
      const label = document.createElementNS(NS, "g");
      label.setAttribute("class", "edge-label");
      const ring = document.createElementNS(NS, "circle");
      ring.setAttribute("r", "10");
      const num = document.createElementNS(NS, "text");
      num.setAttribute("text-anchor", "middle");
      num.setAttribute("dy", "3.6");
      num.textContent = String(i + 1);
      label.append(ring, num);
      svg.append(path, label);
      if (!reduceMotion) {
        const packet = document.createElementNS(NS, "circle");
        packet.setAttribute("r", "2.6");
        packet.setAttribute("class", "packet");
        const move = document.createElementNS(NS, "animateMotion");
        move.setAttribute("dur", `${2.6 + (i % 3) * 0.5}s`);
        move.setAttribute("begin", `${1.2 + i * 0.35}s`);
        move.setAttribute("repeatCount", "indefinite");
        const mpath = document.createElementNS(NS, "mpath");
        mpath.setAttribute("href", `#edge-${i}`);
        move.appendChild(mpath);
        packet.appendChild(move);
        svg.appendChild(packet);
        packets[i] = packet;
      }
      node.style.setProperty("--d", `${0.25 + i * 0.07}s`);
      node.addEventListener("pointerenter", () => hot(i, true));
      node.addEventListener("pointerleave", () => hot(i, false));
      node.addEventListener("focus", () => hot(i, true));
      node.addEventListener("blur", () => hot(i, false));
      return { node, path, label };
    });
    function hot(i, on) {
      const e = edges[i];
      e.path.classList.toggle("hot", on);
      e.label.classList.toggle("hot", on);
      e.path.setAttribute("marker-end", on ? "url(#arrow-hot)" : "url(#arrow)");
    }
    // Point where the ray from a rect's centre towards (tx, ty) leaves the rect.
    const exitPoint = (r, tx, ty, pad) => {
      const cx = r.x + r.w / 2, cy = r.y + r.h / 2, dx = tx - cx, dy = ty - cy;
      const sx = dx ? (r.w / 2 + pad) / Math.abs(dx) : Infinity;
      const sy = dy ? (r.h / 2 + pad) / Math.abs(dy) : Infinity;
      const k = Math.min(sx, sy);
      return [cx + dx * k, cy + dy * k];
    };
    const box = (el, g) => { const r = el.getBoundingClientRect(); return { x: r.left - g.left, y: r.top - g.top, w: r.width, h: r.height }; };
    let first = true;
    function layout() {
      const g = graph.getBoundingClientRect();
      const c = box(core, g);
      const ccx = c.x + c.w / 2, ccy = c.y + c.h / 2;
      edges.forEach((e, i) => {
        const n = box(e.node, g);
        const ncx = n.x + n.w / 2, ncy = n.y + n.h / 2;
        let d, lx, ly;
        if (mobile()) {
          // Phones: one trunk wire runs down the left gutter from the card and branches into
          // each capsule's left rim with one rounded elbow.
          const tx = (c.x + n.x) / 2, R = 8;
          d = `M ${tx.toFixed(1)} ${(c.y + c.h).toFixed(1)} V ${(ncy - R).toFixed(1)} Q ${tx.toFixed(1)} ${ncy.toFixed(1)} ${(tx + R).toFixed(1)} ${ncy.toFixed(1)} H ${n.x.toFixed(1)}`;
          lx = tx; ly = ncy;
        } else {
          // Orthogonal connectors, as in an architecture diagram: they leave the card's edge
          // and end exactly on the block's edge (straight when aligned, one rounded elbow otherwise).
          const f = (v) => v.toFixed(1), R = 12;
          const above = n.y + n.h < c.y, below = n.y > c.y + c.h;
          const left = n.x + n.w < c.x, right = n.x > c.x + c.w;
          if ((above || below) && ncx > c.x + 20 && ncx < c.x + c.w - 20) {
            const y1 = above ? c.y : c.y + c.h, y2 = above ? n.y + n.h : n.y;
            d = `M ${f(ncx)} ${f(y1)} V ${f(y2)}`;
          } else if ((left || right) && !(above || below)) {
            const y = Math.min(Math.max(ncy, c.y + 20), c.y + c.h - 20);
            const x1 = left ? c.x : c.x + c.w, x2 = left ? n.x + n.w : n.x;
            d = `M ${f(x1)} ${f(y)} H ${f(x2)}`;
          } else {
            const sx = ncx < ccx ? c.x : c.x + c.w, dir = ncx < ccx ? -1 : 1;
            const sy = ncy < ccy ? c.y + c.h * 0.24 : c.y + c.h * 0.76, vdir = ncy < ccy ? -1 : 1;
            const ey = vdir < 0 ? n.y + n.h : n.y;
            if ((ey - sy) * vdir < R + 8) {
              const y = Math.min(Math.max(ncy, n.y + 14), n.y + n.h - 14);
              d = `M ${f(sx)} ${f(y)} H ${f(dir < 0 ? n.x + n.w : n.x)}`;
            } else {
              d = `M ${f(sx)} ${f(sy)} H ${f(ncx - dir * R)} Q ${f(ncx)} ${f(sy)} ${f(ncx)} ${f(sy + vdir * R)} V ${f(ey)}`;
            }
          }
          lx = ncx; ly = ncy;
        }
        e.path.setAttribute("d", d);
        e.label.setAttribute("transform", `translate(${lx.toFixed(1)} ${ly.toFixed(1)})`);
        if (first && !reduceMotion) {
          e.path.style.setProperty("--len", e.path.getTotalLength().toFixed(0));
          e.path.style.setProperty("--d", `${0.2 + i * 0.07}s`);
          e.path.classList.add("draw");
          // The dash length is only valid for this first layout; once drawn, show the full path
          // so later layouts (fonts, resize, dragging) can never leave part of a line invisible.
          e.path.addEventListener("animationend", () => e.path.classList.remove("draw"), { once: true });
        }
      });
      first = false;
    }
    // Railway-style dragging on desktop. A drag never triggers navigation.
    if (finePointer) {
      nodes.forEach((node) => {
        let sx = 0, sy = 0, ox = 0, oy = 0, moved = false, down = false;
        node.addEventListener("pointerdown", (e) => {
          if (mobile() || e.button !== 0) return;
          down = true; moved = false; sx = e.clientX; sy = e.clientY;
          ox = parseFloat(node.style.getPropertyValue("--dx")) || 0;
          oy = parseFloat(node.style.getPropertyValue("--dy")) || 0;
          node.setPointerCapture(e.pointerId);
        });
        node.addEventListener("pointermove", (e) => {
          if (!down) return;
          const dx = e.clientX - sx, dy = e.clientY - sy;
          if (!moved && Math.hypot(dx, dy) < 5) return;
          moved = true;
          node.classList.add("dragging");
          node.style.setProperty("--dx", `${ox + dx}px`);
          node.style.setProperty("--dy", `${oy + dy}px`);
          layout();
        });
        const end = () => { down = false; node.classList.remove("dragging"); };
        node.addEventListener("pointerup", end);
        node.addEventListener("pointercancel", end);
        node.addEventListener("click", (e) => { if (moved) { e.preventDefault(); moved = false; } });
        node.addEventListener("dragstart", (e) => e.preventDefault());
      });
    }
    window.addEventListener("resize", layout);
    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => layout());
      [graph, core, ...nodes].forEach((el) => ro.observe(el));
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    layout();
    graphApi = { edges: edges.map((e, i) => Object.assign(e, { packet: packets[i] || null })) };
  }

  /* ---------------- Request completed: the GET from the hero gets its 200 at the contact ---------------- */
  let doneMs = 0;
  function renderDone() {
    const el = $("#reqDone");
    if (!el || !doneMs) return;
    const total = Math.round(doneMs / 1000), m = Math.floor(total / 60), s = total % 60;
    const time = m ? t("t.min").replace("{m}", m).replace("{s}", s) : t("t.sec").replace("{s}", Math.max(1, s));
    el.textContent = t("done").replace("{t}", time);
  }
  function completeRequest() {
    if (doneMs) return;
    doneMs = performance.now();  // real time since the page started loading
    renderDone();
    const box = $(".response");
    if (box && !reduceMotion) { box.classList.add("arrived"); setTimeout(() => box.classList.remove("arrived"), 1600); }
  }

  /* ---------------- Chaos mode: take a service down, watch it recover ---------------- */
  let graphApi = null;
  function initChaos() {
    const btn = $("[data-chaos]"), out = $("#incident");
    if (!btn || !out || !graphApi) return;
    const down = new Set();
    const svc = (e) => `/${e.node.dataset.node}`;
    const fill = (key, vars) => Object.keys(vars).reduce((s, k) => s.replace(`{${k}}`, vars[k]), t(key));
    let clearTimer = 0;
    const say = (key, vars, state) => {
      clearTimeout(clearTimer);
      out.textContent = fill(key, vars);
      out.dataset.state = state;
    };
    function kill(i) {
      const e = graphApi.edges[i];
      if (!e || down.has(i)) return;
      down.add(i);
      const id = Math.floor(Math.random() * 0xffff).toString(16).padStart(4, "0");
      const t0 = performance.now();
      const vars = { id, svc: svc(e) };
      [e.node, e.path, e.label, e.packet].forEach((el) => el && el.classList.add("down"));
      e.node.setAttribute("aria-disabled", "true");
      say("chaos.down", vars, "down");
      setTimeout(() => { if (down.has(i)) say("chaos.reroute", vars, "down"); }, 900);
      setTimeout(() => {
        down.delete(i);
        [e.node, e.path, e.label, e.packet].forEach((el) => el && el.classList.remove("down"));
        e.node.removeAttribute("aria-disabled");
        e.node.classList.add("recovered");
        setTimeout(() => e.node.classList.remove("recovered"), 1200);
        say("chaos.ok", { ...vars, t: ((performance.now() - t0) / 1000).toFixed(1) }, "ok");
        clearTimer = setTimeout(() => { out.textContent = ""; out.dataset.state = ""; }, 6000);
      }, 2300 + Math.random() * 1500);
    }
    btn.addEventListener("click", () => {
      const alive = graphApi.edges.map((_, i) => i).filter((i) => !down.has(i));
      if (alive.length) kill(alive[(Math.random() * alive.length) | 0]);
    });
    graphApi.edges.forEach((e, i) => {
      e.node.addEventListener("click", (ev) => {
        if (!down.has(i)) return;
        ev.preventDefault();
        toast(fill("chaos.click", { svc: svc(e) }), 2200, "err");
      });
    });
  }

  /* ---------------- Work cards: pointer spotlight ---------------- */
  function initCards() {
    $$("[data-card]").forEach((el) => {
      if (finePointer && !reduceMotion) {
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
          el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
        });
      }
    });
  }

  /* ---------------- Reveal + counters ---------------- */
  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        $$("[data-count]", en.target).forEach(countUp);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => io.observe(el));
  }
  function countUp(el) {
    const end = Number(el.dataset.count);
    const start = performance.now(), dur = 1400;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------- Experience timeline ---------------- */
  function initTimeline() {
    const tl = $(".timeline");
    if (!tl) return;
    const toMonths = (s) => { const [y, m] = s.split("-").map(Number); return y * 12 + (m - 1); };
    const from = toMonths(tl.dataset.from), to = toMonths(tl.dataset.to), total = to - from + 1;
    const rows = $$(".row", tl);
    const pct = (m) => `${((m - from) / total) * 100}%`;
    const years = document.createElement("div");
    years.className = "years"; years.setAttribute("aria-hidden", "true");
    $$(".axis span", tl).forEach((lab) => {
      const m = Number(lab.textContent) * 12;
      const x = Math.max(0, Math.min(100, ((m - from) / total) * 100));
      lab.style.setProperty("--x", `${x}%`);
      if (m >= from) { const line = document.createElement("i"); line.style.setProperty("--x", pct(m)); years.appendChild(line); }
    });
    $(".rows", tl).appendChild(years);
    rows.forEach((row, i) => {
      const live = row.dataset.end === "now";
      const s = toMonths(row.dataset.start), e = live ? to : toMonths(row.dataset.end);
      const bar = $(".row-bar", row);
      bar.style.setProperty("--l", `${((s - from) / total) * 100}%`);
      bar.style.setProperty("--w", `${((e - s + 1) / total) * 100}%`);
      bar.style.transitionDelay = `${i * 70}ms`;
      if (live) row.classList.add("live");
      row.addEventListener("click", () => select(row));
      row.addEventListener("keydown", (ev) => {
        const k = ev.key === "ArrowDown" || ev.key === "ArrowRight" ? 1 : ev.key === "ArrowUp" || ev.key === "ArrowLeft" ? -1 : 0;
        if (!k) return;
        ev.preventDefault();
        const nxt = rows[(i + k + rows.length) % rows.length];
        nxt.focus(); select(nxt);
      });
    });
    const count = $("[data-role-count]", tl);
    function select(row) {
      rows.forEach((r) => r.setAttribute("aria-pressed", String(r === row)));
      $$(".span-card", tl).forEach((c) => { c.hidden = c.id !== row.dataset.target; });
      if (count) count.textContent = `${rows.indexOf(row) + 1} / ${rows.length}`;
    }
    // Game-style role switcher: ◀ ▶ buttons step through the same rows as the timeline.
    $$("[data-role-step]", tl).forEach((b) => b.addEventListener("click", () => {
      const cur = rows.findIndex((r) => r.getAttribute("aria-pressed") === "true");
      select(rows[(cur + Number(b.dataset.roleStep) + rows.length) % rows.length]);
    }));
    select(rows.find((r) => r.getAttribute("aria-pressed") === "true") || rows[0]);
  }

  /* ---------------- Coursework console ---------------- */
  let currentTerm = -1;
  function renderCourses() {
    const box = $("[data-courses]");
    if (!box || !SITE.courses.length) return;
    const tabs = $(".terms", box), panel = $("#course-panel"), foot = $("#course-foot"), qterm = $("#qterm");
    if (currentTerm < 0) currentTerm = SITE.courses.findIndex((c) => c.current);
    if (currentTerm < 0) currentTerm = 0;
    tabs.textContent = "";
    SITE.courses.forEach((c, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.id = `term-${i}`;
      b.setAttribute("aria-controls", "course-panel");
      b.setAttribute("aria-selected", String(i === currentTerm));
      b.tabIndex = i === currentTerm ? 0 : -1;
      if (c.current) b.classList.add("now");
      b.textContent = c.term;
      b.addEventListener("click", () => { currentTerm = i; renderCourses(); $(`#term-${i}`).focus(); });
      b.addEventListener("keydown", (e) => {
        const k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!k) return;
        e.preventDefault();
        currentTerm = (i + k + SITE.courses.length) % SITE.courses.length;
        renderCourses(); $(`#term-${currentTerm}`).focus();
      });
      tabs.appendChild(b);
    });
    const term = SITE.courses[currentTerm];
    panel.setAttribute("aria-labelledby", `term-${currentTerm}`);
    qterm.textContent = `'${term.term}'`;
    const table = document.createElement("table");
    const head = table.createTHead().insertRow();
    [t("courses.code"), t("courses.title")].forEach((h) => { const th = document.createElement("th"); th.scope = "col"; th.textContent = h; head.appendChild(th); });
    const body = table.createTBody();
    term.rows.forEach(([code, title], i) => {
      const tr = body.insertRow();
      tr.style.animationDelay = `${i * 55}ms`;
      tr.insertCell().textContent = code;
      const td = tr.insertCell(); td.textContent = title; td.lang = "en";
    });
    panel.textContent = "";
    panel.appendChild(table);
    foot.textContent = `${t("courses.rows").replace("{n}", term.rows.length)}${term.current ? " · " + t("courses.now") : ""} · ${t("courses.note")}`;
  }

  /* ---------------- Trace navigation ---------------- */
  function initTrace() {
    const links = $$(".spans a");
    const sections = links.map((a) => document.getElementById(a.dataset.span)).filter(Boolean);
    const depth = $("#elapsed");
    const idEl = $("#traceId");
    if (idEl) {
      const bytes = new Uint8Array(4);
      (window.crypto || {}).getRandomValues ? crypto.getRandomValues(bytes) : bytes.forEach((_, i) => { bytes[i] = (Math.random() * 256) | 0; });
      idEl.textContent = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    }
    let layout = [];
    const measure = () => {
      const total = Math.max(1, doc.scrollHeight);
      layout = sections.map((s) => ({ top: s.offsetTop, h: s.offsetHeight }));
      links.forEach((a, i) => {
        const b = $(".bar b", a);
        b.style.setProperty("--off", `${(layout[i].top / total) * 100}%`);
        b.style.setProperty("--w", `${Math.max(2, (layout[i].h / total) * 100)}%`);
      });
      update();
    };
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY, vh = window.innerHeight, probe = y + vh * 0.4;
      let current = 0;
      layout.forEach((l, i) => {
        const p = Math.min(1, Math.max(0, (y + vh - l.top) / (l.h + vh * 0.2)));
        $(".bar b", links[i]).style.setProperty("--p", p.toFixed(3));
        if (probe >= l.top) current = i;
      });
      links.forEach((a, i) => {
        a.classList.toggle("is-current", i === current);
        if (i === current) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      });
      doc.classList.toggle("at-hero", layout.length > 0 && y < layout[0].h * 0.55);
      doc.classList.toggle("scrolled", y > 8);
      const max = Math.max(1, doc.scrollHeight - vh);
      if (depth) depth.textContent = `${Math.round((y / max) * 100)}%`;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    measure();

    // Mobile menu
    const btn = $(".menu-btn"), trace = $("#trace");
    if (!btn || !trace) return;
    const setOpen = (open) => { trace.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
    btn.addEventListener("click", () => setOpen(!trace.classList.contains("open")));
    links.forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && trace.classList.contains("open")) { setOpen(false); btn.focus(); } });
    document.addEventListener("click", (e) => { if (!trace.contains(e.target) && e.target !== btn) setOpen(false); });
  }

  /* ---------------- Copy email + toast ---------------- */
  function toast(msg, ms = 2200, tone = "") {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.dataset.tone = tone;
    el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("show"), ms);
  }
  function initCopy() {
    $$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
      const text = b.dataset.copy;
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand("copy"); } catch (__) { ok = false; }
        ta.remove();
      }
      toast(ok ? t("toast.copied") : t("toast.fail"));
    }));
  }

  /* ---------------- Spine: the request continues down the page ---------------- */
  function initSpine() {
    const spine = $(".spine"), main = $("main"), first = $("#about");
    const heads = $$(".section .sec-head");
    if (!spine || !main || !first || !heads.length) return;
    let top = 0, height = 0, marks = [], ticking = false;
    const docY = (el) => el.getBoundingClientRect().top + window.scrollY;
    const measure = () => {
      const base = docY(main);
      top = docY(first) - base;
      marks = heads.map((h) => { const r = $(".route", h) || h; return docY(r) + r.offsetHeight / 2 - base - top; });
      height = Math.max(0, marks[marks.length - 1]);
      spine.style.top = `${top}px`;
      spine.style.height = `${height}px`;
      update();
    };
    const update = () => {
      ticking = false;
      const y = window.scrollY + window.innerHeight * 0.55 - docY(main) - top;
      const fill = Math.max(0, Math.min(height, y));
      spine.style.setProperty("--fill", `${fill.toFixed(0)}px`);
      spine.classList.toggle("live", fill > 0 && fill < height);
      heads.forEach((h, i) => h.classList.toggle("lit", marks[i] <= fill + 1));
      if (height > 0 && fill >= height - 1) completeRequest();
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    if ("ResizeObserver" in window) new ResizeObserver(measure).observe(main);
    measure();
  }

  /* ---------------- Architecture X-ray: every component labelled with its source ---------------- */
  function initXray() {
    const btn = $("[data-xray-toggle]");
    const targets = $$("[data-src]");
    if (!targets.length) return;
    const layer = document.createElement("div");
    layer.className = "xray-layer";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);
    let on = false, raf = 0;
    const place = () => {
      raf = 0;
      layer.textContent = "";
      if (!on) return;
      targets.forEach((el) => {
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0) return;
        const fixed = !!el.closest(".topbar, .trace, .field");
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const tag = document.createElement("span");
        tag.className = "xray-tag";
        const cls = (el.getAttribute("class") || "").split(" ")[0];
        const sel = el.tagName.toLowerCase() + (el.id ? `#${el.id}` : cls ? `.${cls}` : "");
        const b = document.createElement("b");
        b.textContent = sel;
        tag.append(b, ` ${el.dataset.src}`);
        if (el.matches("canvas")) { tag.style.position = "fixed"; tag.style.left = "16px"; tag.style.bottom = "16px"; }
        else if (fixed) { tag.style.position = "fixed"; tag.classList.add("below"); tag.style.left = `${r.left}px`; tag.style.top = `${r.bottom + 6}px`; }
        else { tag.style.left = `${r.left + window.scrollX}px`; tag.style.top = `${r.top + window.scrollY}px`; }
        layer.appendChild(tag);
        // Keep every tag inside the viewport horizontally.
        const over = tag.getBoundingClientRect().right - (document.documentElement.clientWidth - 8);
        if (over > 0) tag.style.left = `${Math.max(8, parseFloat(tag.style.left) - over)}px`;
      });
    };
    const schedule = () => { if (on && !raf) raf = requestAnimationFrame(place); };
    const set = (next, announce = true) => {
      on = next;
      doc.classList.toggle("xray", on);
      if (btn) btn.setAttribute("aria-pressed", String(on));
      requestAnimationFrame(place);
      if (announce) toast(on ? t("xray.on").replace("{n}", targets.length) : t("xray.off"), on ? 3200 : 1400);
    };
    if (btn) btn.addEventListener("click", () => set(!on));
    document.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable], dialog")) return;
      if (e.key === "x" || e.key === "X" || e.key === "ч" || e.key === "Ч") set(!on);
      else if (e.key === "Escape" && on) set(false);
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }

  /* ---------------- Skill tree (/about): edges drawn from each node to its parent ---------------- */
  function initTree() {
    const box = $(".skilltree");
    if (!box) return;
    const tree = $(".tree", box), svg = $(".tree-edges", box), NS = "http://www.w3.org/2000/svg";
    const nodes = $$(".tnode", box);
    const byId = new Map(nodes.map((n) => [n.dataset.tid, n]));
    const cats = nodes.filter((n) => n.classList.contains("tcat"));
    const leavesOf = (cat) => nodes.filter((n) => n.dataset.parent === cat.dataset.tid);
    const edges = new Map();
    const narrow = window.matchMedia("(max-width: 900px)");
    let open = null, timer = 0;
    // Each tool card is tinted with its own logo colour, so the cards differ without adding orange.
    nodes.filter((n) => n.classList.contains("tleaf")).forEach((n) => {
      const ic = $(".ic", n);
      const brand = ic && ic.style.getPropertyValue("--c").trim();
      n.style.setProperty("--brand", brand || "#cfc4b6");
    });
    const draw = (grow) => {
      const b = box.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
      svg.textContent = "";
      edges.clear();
      nodes.forEach((n) => {
        const parent = byId.get(n.dataset.parent);
        if (!parent || n.hidden) return;
        const p = parent.getBoundingClientRect(), c = n.getBoundingClientRect();
        const path = document.createElementNS(NS, "path");
        if (narrow.matches) {
          // Phones: a file-tree elbow down the parent's left rail, then across.
          const x = p.left - b.left + 18, y1 = p.bottom - b.top, y2 = c.top + c.height / 2 - b.top, x2 = c.left - b.left;
          path.setAttribute("d", `M${x} ${y1} V${y2 - 6} Q${x} ${y2} ${x + 6} ${y2} H${x2}`);
        } else {
          const x1 = p.left + p.width / 2 - b.left, y1 = p.bottom - b.top;
          const x2 = c.left + c.width / 2 - b.left, y2 = c.top - b.top;
          const my = (y1 + y2) / 2;
          path.setAttribute("d", `M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}`);
        }
        const leaf = n.classList.contains("tleaf");
        path.setAttribute("class", "tedge" + (leaf ? " leaf" : "") + (open && (n === open || parent === open) ? " on" : ""));
        svg.appendChild(path);
        if (grow && leaf && !reduceMotion) {
          // The line draws itself from the category down to the tool, then the tool rises in.
          path.style.setProperty("--len", path.getTotalLength().toFixed(0));
          path.style.setProperty("--i", n.style.getPropertyValue("--i") || 0);
          path.classList.add("grow");
          path.addEventListener("animationend", () => path.classList.remove("grow"), { once: true });
        }
        edges.set(n.dataset.tid, path);
      });
    };
    // Categories open and close like an accordion; one is open at a time so the tree stays readable.
    const setOpen = (cat) => {
      const prev = open;
      open = cat;
      cats.forEach((c) => {
        c.classList.toggle("open", c === cat);
        $(".tcat-btn", c).setAttribute("aria-expanded", String(c === cat));
      });
      const show = () => {
        const cols = Number(getComputedStyle(tree).getPropertyValue("--cols")) || 6;
        cats.forEach((c) => {
          const on = c === cat, kids = leavesOf(c);
          // Tools line up under their own category, shifted left or right only to stay inside the grid.
          const col = cats.indexOf(c) + 1;
          const start = Math.min(Math.max(1, col - Math.floor((kids.length - 1) / 2)), Math.max(1, cols - kids.length + 1));
          kids.forEach((k, i) => { k.hidden = !on; k.classList.remove("leaving"); k.style.setProperty("--pc", start + i); k.style.setProperty("--i", i); });
        });
        draw(true);
      };
      clearTimeout(timer);
      const old = prev ? leavesOf(prev).filter((k) => !k.hidden) : [];
      if (old.length && !reduceMotion) {
        // Fade the old tools and their lines out before the new set comes in.
        old.forEach((k) => k.classList.add("leaving"));
        $$(".tedge.leaf", svg).forEach((p) => p.classList.add("fade"));
        timer = setTimeout(show, 180);
      } else show();
    };
    cats.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tcat-btn";
      btn.setAttribute("aria-controls", leavesOf(c).map((k) => k.id).join(" "));
      while (c.firstChild) btn.appendChild(c.firstChild);
      c.appendChild(btn);
      btn.addEventListener("click", () => setOpen(open === c ? null : c));
    });
    tree.classList.add("acc");
    // Hover or focus a skill: light up its path back to the root, like a roadmap.
    const light = (n, on) => {
      for (let cur = n; cur; cur = byId.get(cur.dataset.parent)) {
        cur.classList.toggle("lit", on);
        const e = edges.get(cur.dataset.tid);
        if (e) e.classList.toggle("lit", on);
      }
    };
    nodes.forEach((n) => {
      n.addEventListener("pointerenter", () => light(n, true));
      n.addEventListener("pointerleave", () => light(n, false));
    });
    setOpen(cats[0]);
    const redraw = () => draw(false);
    if ("ResizeObserver" in window) new ResizeObserver(redraw).observe(box);
    else window.addEventListener("resize", redraw);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(redraw);
  }

  /* ---------------- Free throws: a basket is a 2xx, a miss is a 4xx ---------------- */
  function initHoop() {
    const dlg = $("#hoop"), open = $("[data-hoop-open]");
    if (!dlg || !open || typeof dlg.showModal !== "function") { if (open) open.hidden = true; return; }
    const cv = $(".hoop-court", dlg), ctx = cv.getContext("2d");
    const status = $("[data-hoop-status]", dlg);
    const out = { made: $("[data-hoop-made]", dlg), shots: $("[data-hoop-shots]", dlg), streak: $("[data-hoop-streak]", dlg), best: $("[data-hoop-best]", dlg) };
    const BEST_KEY = "miras-hoop-best";
    const W = 720, H = 420, R = 13, G = 980, FLOOR = 392;
    const RIM_Y = 168, RIM_L = 556, RIM_R = 616, BOARD_X = 628, BOARD_T = 92, BOARD_B = 196;
    const css = getComputedStyle(doc);
    const ACC = css.getPropertyValue("--acc").trim() || "#ff6b1a";
    let best = 0;
    try { best = Number(localStorage.getItem(BEST_KEY)) || 0; } catch (_) { /* storage blocked */ }
    const score = { made: 0, shots: 0, missed: 0, streak: 0 };
    let ball, state = "aim", aim = { angle: 58, power: 720 }, drag = null, raf = 0, last = 0, netWiggle = 0, endAt = 0;

    const say = (key, tone = "") => { status.textContent = t(key); status.className = `hoop-status mono ${tone}`; };
    const render = () => {
      out.made.textContent = score.made; out.shots.textContent = score.shots;
      out.streak.textContent = score.streak; out.best.textContent = best;
    };
    const newBall = () => {
      ball = { x: 90 + Math.random() * 250, y: 300, vx: 0, vy: 0, spin: 0, touched: false, scored: false, t: 0 };
      state = "aim";
    };
    const velocity = () => {
      const a = (aim.angle * Math.PI) / 180;
      return { vx: Math.cos(a) * aim.power, vy: -Math.sin(a) * aim.power };
    };
    const shoot = () => {
      if (state !== "aim") return;
      const v = velocity();
      ball.vx = v.vx; ball.vy = v.vy; state = "fly"; score.shots++; render();
      status.textContent = "";
    };
    const finish = () => {
      if (state !== "fly") return;
      state = "done"; endAt = performance.now();
      if (ball.scored) {
        score.made++; score.streak++;
        if (score.streak > best) { best = score.streak; try { localStorage.setItem(BEST_KEY, String(best)); } catch (_) { /* ignore */ } }
        say(ball.touched ? "hoop.bucket" : "hoop.swish", "ok");
      } else {
        score.streak = 0; score.missed++;
        say(ball.touched ? "hoop.rimout" : "hoop.airball", "err");
      }
      render();
    };

    const collidePoint = (px, py) => {
      const dx = ball.x - px, dy = ball.y - py, d = Math.hypot(dx, dy), min = R + 3;
      if (d >= min || d === 0) return;
      const nx = dx / d, ny = dy / d;
      ball.x = px + nx * min; ball.y = py + ny * min;
      const vn = ball.vx * nx + ball.vy * ny;
      if (vn < 0) { ball.vx -= 1.55 * vn * nx; ball.vy -= 1.55 * vn * ny; }
      ball.touched = true;
    };
    const step = (dt) => {
      if (state === "aim") return;
      const prevY = ball.y;
      ball.vy += G * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt; ball.t += dt;
      ball.spin += (ball.vx * dt) / R;
      collidePoint(RIM_L, RIM_Y); collidePoint(RIM_R, RIM_Y);
      if (ball.vx > 0 && ball.x + R > BOARD_X && ball.x < BOARD_X + 6 && ball.y > BOARD_T && ball.y < BOARD_B) {
        ball.x = BOARD_X - R; ball.vx *= -0.6; ball.touched = true;
      }
      if (!ball.scored && ball.vy > 0 && prevY < RIM_Y && ball.y >= RIM_Y && ball.x > RIM_L + 4 && ball.x < RIM_R - 4) {
        ball.scored = true; netWiggle = 1;
      }
      if (ball.y + R > FLOOR) {
        ball.y = FLOOR - R; ball.vy *= -0.58; ball.vx *= 0.86;
        if (Math.abs(ball.vy) < 60) ball.vy = 0;
        if (state === "fly" && (ball.scored || ball.t > 0.4)) finish();
      }
      if (ball.x < -40 || ball.x > W + 40 || ball.t > 5) finish();
    };

    const drawCourt = () => {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#120d09"); g.addColorStop(1, "#1f150d");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // hardwood floor
      ctx.fillStyle = "#3a2716"; ctx.fillRect(0, FLOOR, W, H - FLOOR);
      ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 48) { ctx.beginPath(); ctx.moveTo(x + 0.5, FLOOR); ctx.lineTo(x + 0.5, H); ctx.stroke(); }
      ctx.strokeStyle = "rgba(243,236,226,.5)"; ctx.beginPath(); ctx.moveTo(0, FLOOR + 0.5); ctx.lineTo(W, FLOOR + 0.5); ctx.stroke();
      // scoreboard: 200s vs 404s
      ctx.font = "500 12px 'JetBrains Mono', ui-monospace, monospace";
      ctx.fillStyle = "rgba(243,236,226,.45)"; ctx.fillText("2xx", 24, 34); ctx.fillText("4xx", 92, 34);
      ctx.font = "600 26px 'JetBrains Mono', ui-monospace, monospace";
      ctx.fillStyle = "#45d483"; ctx.fillText(String(score.made).padStart(2, "0"), 24, 64);
      ctx.fillStyle = "#ff4d5e"; ctx.fillText(String(score.missed).padStart(2, "0"), 92, 64);
      // pole, board, rim, net
      ctx.fillStyle = "#2b2219"; ctx.fillRect(660, BOARD_T + 30, 10, FLOOR - BOARD_T - 30);
      ctx.fillRect(BOARD_X + 6, BOARD_T + 40, 34, 8);
      ctx.fillStyle = "rgba(243,236,226,.9)"; ctx.fillRect(BOARD_X, BOARD_T, 6, BOARD_B - BOARD_T);
      ctx.strokeStyle = "rgba(243,236,226,.35)"; ctx.lineWidth = 1.5;
      const wig = Math.sin(performance.now() / 40) * 4 * netWiggle;
      for (let i = 0; i <= 4; i++) {
        const top = RIM_L + ((RIM_R - RIM_L) * i) / 4, bot = RIM_L + 10 + ((RIM_R - RIM_L - 20) * i) / 4;
        ctx.beginPath(); ctx.moveTo(top, RIM_Y); ctx.lineTo(bot + wig, RIM_Y + 42); ctx.stroke();
      }
      for (let k = 1; k <= 2; k++) {
        const y = RIM_Y + 14 * k, inset = 3.5 * k;
        ctx.beginPath(); ctx.moveTo(RIM_L + inset + wig * k / 3, y); ctx.lineTo(RIM_R - inset + wig * k / 3, y); ctx.stroke();
      }
      ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(RIM_L, RIM_Y); ctx.lineTo(BOARD_X, RIM_Y); ctx.stroke();
      ctx.lineCap = "butt";
    };
    const drawBall = () => {
      ctx.save(); ctx.translate(ball.x, ball.y); ctx.rotate(ball.spin);
      ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(12,10,8,.75)"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-R, 0); ctx.lineTo(R, 0); ctx.moveTo(0, -R); ctx.lineTo(0, R); ctx.stroke();
      ctx.beginPath(); ctx.arc(-R * 1.25, 0, R * 0.95, -0.85, 0.85); ctx.stroke();
      ctx.beginPath(); ctx.arc(R * 1.25, 0, R * 0.95, Math.PI - 0.85, Math.PI + 0.85); ctx.stroke();
      ctx.restore();
    };
    const drawAim = () => {
      if (state !== "aim") return;
      const v = velocity();
      ctx.fillStyle = "rgba(243,236,226,.55)";
      for (let i = 1; i <= 9; i++) {
        const s = i * 0.045;
        const x = ball.x + v.vx * s, y = ball.y + v.vy * s + 0.5 * G * s * s;
        ctx.beginPath(); ctx.arc(x, y, 2.4 - i * 0.18, 0, 6.2832); ctx.fill();
      }
      ctx.font = "500 11px 'JetBrains Mono', ui-monospace, monospace";
      ctx.fillStyle = "rgba(243,236,226,.5)";
      ctx.fillText(`${Math.round(aim.angle)}° · ${Math.round(aim.power / 10)}`, ball.x - 22, ball.y + 34);
    };
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.033, (now - (last || now)) / 1000); last = now;
      for (let i = 0; i < 8; i++) step(dt / 8);
      netWiggle = Math.max(0, netWiggle - dt * 1.6);
      if (state === "done" && now - endAt > 900) newBall();
      drawCourt(); drawAim(); drawBall();
    };

    const toCourt = (e) => {
      const r = cv.getBoundingClientRect();
      return { x: ((e.clientX - r.left) * W) / r.width, y: ((e.clientY - r.top) * H) / r.height };
    };
    cv.addEventListener("pointerdown", (e) => {
      if (state !== "aim") return;
      drag = toCourt(e); cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const p = toCourt(e), dx = drag.x - p.x, dy = drag.y - p.y;
      if (Math.hypot(dx, dy) < 6) return;
      aim.angle = Math.max(10, Math.min(85, (Math.atan2(-dy, dx) * 180) / Math.PI));
      aim.power = Math.max(250, Math.min(1000, Math.hypot(dx, dy) * 4.5));
    });
    const release = (e) => {
      if (!drag) return;
      const p = toCourt(e), moved = Math.hypot(drag.x - p.x, drag.y - p.y);
      drag = null;
      if (moved >= 6) shoot();
    };
    cv.addEventListener("pointerup", release);
    cv.addEventListener("pointercancel", () => { drag = null; });
    cv.addEventListener("keydown", (e) => {
      const k = e.key;
      if (k === "ArrowLeft") aim.angle = Math.min(85, aim.angle + 1);
      else if (k === "ArrowRight") aim.angle = Math.max(10, aim.angle - 1);
      else if (k === "ArrowUp") aim.power = Math.min(1000, aim.power + 10);
      else if (k === "ArrowDown") aim.power = Math.max(250, aim.power - 10);
      else if (k === " " || k === "Enter") shoot();
      else return;
      e.preventDefault();
    });

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    open.addEventListener("click", () => {
      newBall(); render(); say("hoop.ready");
      dlg.showModal(); cv.focus();
      last = 0; if (!raf) raf = requestAnimationFrame(frame);
    });
    $("[data-hoop-close]", dlg).addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => { cancelAnimationFrame(raf); raf = 0; open.focus(); });
  }

  /* ---------------- Real served time ---------------- */
  function initServed() {
    const out = $("#served");
    if (!out) return;
    const show = () => {
      const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
      const ms = nav && nav.loadEventEnd > 0 ? nav.loadEventEnd : performance.now();
      out.textContent = `${Math.round(ms)} ms`;
    };
    if (document.readyState === "complete") setTimeout(show, 0);
    else window.addEventListener("load", () => setTimeout(show, 0));
  }

  safe("language", initLanguage);
  safe("name", initNameWeight);
  safe("field", initField);
  safe("graph", initGraph);
  safe("cursor", initCursor);
  safe("chaos", initChaos);
  safe("cards", initCards);
  safe("timeline", initTimeline);
  safe("reveal", initReveal);
  safe("trace", initTrace);
  safe("spine", initSpine);
  safe("xray", initXray);
  safe("copy", initCopy);
  safe("served", initServed);
  safe("tree", initTree);
  safe("hoop", initHoop);
})();
