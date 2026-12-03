(() => {
  const explorer = document.querySelector("[data-portfolio-explorer]");
  const folderLinks = Array.from(document.querySelectorAll(".folder-tree [data-folder-target]"));
  const folderTriggers = Array.from(document.querySelectorAll("[data-folder-target]"));
  const folderViews = Array.from(document.querySelectorAll("[data-folder-view]"));
  const folderBreadcrumb = document.querySelector("[data-folder-breadcrumb]");
  const folderSidebar = document.querySelector(".folder-sidebar");
  const folderToggle = document.querySelector(".folder-sidebar-toggle");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (explorer && folderLinks.length && folderViews.length) {
    const translate = (message) => window.portfolioI18n?.translate(message) || message;
    const closeFolderMenu = () => {
      folderSidebar?.classList.remove("is-open");
      folderToggle?.setAttribute("aria-expanded", "false");
    };

    const activateFolder = (link, { updateHistory = false, scroll = true } = {}) => {
      const view = document.getElementById(link?.dataset.folderTarget || "top");
      if (!view?.matches("[data-folder-view]")) return;
      const label = link?.dataset.folderLabel || view.dataset.folderLabel || view.id;
      folderViews.forEach((item) => item.classList.toggle("is-folder-active", item === view));
      folderLinks.forEach((item) => item.removeAttribute("aria-current"));
      const matchingLink = folderLinks.includes(link)
        ? link
        : folderLinks.find((item) => item.dataset.folderTarget === view.id && !item.dataset.folderAnchor);
      matchingLink?.setAttribute("aria-current", "page");
      if (folderBreadcrumb) folderBreadcrumb.textContent = translate(label);
      closeFolderMenu();

      if (updateHistory && link?.getAttribute("href")) {
        window.history.pushState({ portfolioFolder: view.id }, "", link.getAttribute("href"));
      }
      window.dispatchEvent(new CustomEvent("portfolio:folderchange", { detail: { view: view.id } }));

      if (scroll) {
        window.requestAnimationFrame(() => {
          const anchor = link?.dataset.folderAnchor ? document.getElementById(link.dataset.folderAnchor) : view;
          if (anchor) anchor.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
        });
      }
    };

    const linkForHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const target = hash && document.getElementById(hash);
      if (target) {
        const exactLink = folderLinks.find((item) => item.dataset.folderAnchor === target.id || item.dataset.folderTarget === target.id);
        if (exactLink) return exactLink;
        const view = target.closest("[data-folder-view]");
        if (view) return folderLinks.find((item) => item.dataset.folderTarget === view.id && !item.dataset.folderAnchor);
      }
      return folderLinks.find((item) => item.dataset.folderTarget === "top");
    };

    folderTriggers.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetView = document.getElementById(link.dataset.folderTarget);
        if (!targetView?.matches("[data-folder-view]")) return;
        event.preventDefault();
        activateFolder(link, { updateHistory: true });
      });
    });

    folderToggle?.addEventListener("click", () => {
      const isOpen = folderToggle.getAttribute("aria-expanded") === "true";
      folderToggle.setAttribute("aria-expanded", String(!isOpen));
      folderSidebar?.classList.toggle("is-open", !isOpen);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && folderToggle?.getAttribute("aria-expanded") === "true") {
        closeFolderMenu();
        folderToggle.focus();
      }
    });

    window.addEventListener("popstate", () => activateFolder(linkForHash(), { scroll: true }));
    window.addEventListener("hashchange", () => activateFolder(linkForHash(), { scroll: true }));
    document.body.classList.add("explorer-ready");
    activateFolder(linkForHash(), { scroll: Boolean(window.location.hash) });
    window.addEventListener("portfolio:languagechange", () => {
      const selected = folderLinks.find((item) => item.getAttribute("aria-current") === "page");
      if (folderBreadcrumb && selected) folderBreadcrumb.textContent = translate(selected.dataset.folderLabel || "Overview");
    });
  }

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-navigation");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
        menuButton.focus();
      }
    });
  }

  const decodeFrames = new WeakMap();
  window.addEventListener("portfolio:languagechange", () => {
    document.querySelectorAll("[data-decrypt]").forEach((item) => {
      const frame = decodeFrames.get(item);
      if (frame) cancelAnimationFrame(frame);
      decodeFrames.delete(item);
      item.textContent = item.dataset.decrypt || item.textContent;
    });
  });

  if (!reducedMotion.matches) {
    const glyphs = "01<>/?#%+=-";
    const decodeItems = document.querySelectorAll("[data-decrypt]");

    decodeItems.forEach((item) => {
      const finalText = item.dataset.decrypt || item.textContent || "";
      const characters = Array.from(finalText);
      const delay = Number(item.dataset.decryptDelay || 0);
      const startedAt = performance.now() + delay;
      let previousStep = -1;

      const decodeFrame = (now) => {
        const progress = Math.max(0, Math.min(1, (now - startedAt) / 920));
        const revealed = Math.floor(progress * characters.length);
        const step = Math.floor((now - startedAt) / 36);

        if (step !== previousStep || progress === 1) {
          item.textContent = characters.map((character, index) => {
            if (character === " " || index < revealed || progress === 1) return character;
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          }).join("");
          previousStep = step;
        }

        if (progress < 1) decodeFrames.set(item, requestAnimationFrame(decodeFrame));
        else {
          decodeFrames.delete(item);
          item.textContent = finalText;
        }
      };

      decodeFrames.set(item, requestAnimationFrame(decodeFrame));
    });
  }

  const revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const revealVisibleItems = () => {
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      revealItems.forEach((item) => {
        if (item.classList.contains("is-revealed")) return;
        const bounds = item.getBoundingClientRect();
        if (bounds.top < viewportHeight + 120 && bounds.bottom > -80) {
          item.classList.add("is-revealed");
        }
      });
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

    revealItems.forEach((item) => {
      item.classList.add("will-reveal");
      revealObserver.observe(item);
    });

    window.addEventListener("scroll", revealVisibleItems, { passive: true });
    window.addEventListener("resize", revealVisibleItems);
    requestAnimationFrame(revealVisibleItems);
  }

  const flowDiagram = document.querySelector("[data-dapmeet-flow]");
  if (flowDiagram) {
    const flowNodes = Array.from(flowDiagram.querySelectorAll("[data-flow-step]"));
    const flowCopy = document.querySelector("[data-flow-copy]");
    const flowDescriptions = {
      capture: "Browser extensions and caption channels collect live captions from Zoom and Teams.",
      pipeline: "Batches every five seconds; PostgreSQL queries and indexes tuned for scale.",
      search: "An MCP server exposes meetings, participants, and transcripts for Claude queries.",
    };
    let pinnedNode = flowNodes.find((node) => node.getAttribute("aria-pressed") === "true") || flowNodes[0];
    const translate = (message) => window.portfolioI18n?.translate(message) || message;

    const activateNode = (activeNode) => {
      if (!activeNode) return;
      flowDiagram.dataset.activeStep = activeNode.dataset.flowStep;
      flowNodes.forEach((node) => node.classList.toggle("flow-node-active", node === activeNode));
      if (flowCopy) flowCopy.textContent = translate(flowDescriptions[activeNode.dataset.flowStep]);
    };

    flowNodes.forEach((node) => {
      node.addEventListener("pointerenter", () => activateNode(node));
      node.addEventListener("focus", () => activateNode(node));
      node.addEventListener("click", () => {
        pinnedNode = node;
        flowNodes.forEach((item) => item.setAttribute("aria-pressed", String(item === pinnedNode)));
        activateNode(node);
      });
    });
    window.addEventListener("portfolio:languagechange", () => activateNode(pinnedNode));

    flowDiagram.addEventListener("pointerleave", () => activateNode(pinnedNode));
    flowDiagram.addEventListener("focusout", (event) => {
      if (!(event.relatedTarget instanceof Node) || !flowDiagram.contains(event.relatedTarget)) {
        activateNode(pinnedNode);
      }
    });
  }

  const reviewWall = document.querySelector("[data-review-wall]");
  if (reviewWall) {
    const reviewButtons = Array.from(reviewWall.querySelectorAll("[data-review-stage]"));
    const reviewCopy = reviewWall.querySelector("[data-review-copy]");
    const reviewDescriptions = {
      collect: "Playwright automated review processing across 27 business locations.",
      process: "Redis workers handled review-processing jobs in the AI workflow.",
      store: "PostgreSQL stored the processing results.",
    };
    let activeStage = "collect";
    const translate = (message) => window.portfolioI18n?.translate(message) || message;
    const setReviewStage = (stage) => {
      if (!reviewDescriptions[stage]) return;
      activeStage = stage;
      reviewWall.dataset.activeStage = stage;
      reviewButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.reviewStage === stage)));
      if (reviewCopy) reviewCopy.textContent = translate(reviewDescriptions[stage]);
    };
    reviewButtons.forEach((button) => button.addEventListener("click", () => setReviewStage(button.dataset.reviewStage)));
    window.addEventListener("portfolio:languagechange", () => setReviewStage(activeStage));
  }

  const portfolioMap = document.querySelector("[data-portfolio-map]");
  if (portfolioMap) {
    const nodes = new Map(Array.from(portfolioMap.querySelectorAll("[data-map-node]"), (node) => [node.dataset.mapNode, node]));
    const sections = Array.from(nodes.keys()).map((id) => document.getElementById(id)).filter(Boolean);
    const edges = Array.from(portfolioMap.querySelectorAll("[data-map-edge]"));
    const compiled = new Set();
    let scrollFrame = 0;

    const updateMap = () => {
      scrollFrame = 0;
      const reference = Math.min(window.innerHeight * 0.38, 300);
      let current = sections[0];
      sections.forEach((section) => {
        const bounds = section.getBoundingClientRect();
        if (bounds.top <= reference) compiled.add(section.id);
        if (bounds.top <= reference && bounds.bottom > reference) current = section;
      });

      nodes.forEach((node, id) => {
        node.classList.toggle("is-compiled", compiled.has(id));
        if (id === current?.id) node.setAttribute("aria-current", "location");
        else node.removeAttribute("aria-current");
      });
      edges.forEach((edge) => {
        const [from, to] = edge.dataset.mapEdge.split("-");
        edge.classList.toggle("is-compiled", compiled.has(from) && compiled.has(to));
      });
    };
    const scheduleMapUpdate = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateMap);
    };
    nodes.get("work")?.setAttribute("aria-current", "location");
    window.addEventListener("scroll", scheduleMapUpdate, { passive: true });
    window.addEventListener("resize", scheduleMapUpdate, { passive: true });
    scheduleMapUpdate();
  }

  const garden = document.querySelector("[data-algorithm-garden]");
  if (garden) {
    const board = garden.querySelector("[data-garden-board]");
    const runButton = garden.querySelector("[data-garden-run]");
    const resetButton = garden.querySelector("[data-garden-reset]");
    const status = garden.querySelector("[data-garden-status]");
    const result = garden.querySelector("[data-garden-result]");
    const visitedOutput = garden.querySelector("[data-garden-visited]");
    const lengthOutput = garden.querySelector("[data-garden-length]");
    const columns = 10;
    const rows = 7;
    const start = 30;
    const goal = 39;
    const walls = new Set([4, 14, 24, 34, 54, 17, 27, 37, 47, 67]);
    const cells = [];
    let runToken = 0;
    const translate = (message) => window.portfolioI18n?.translate(message) || message;

    if (board) {
      for (let index = 0; index < columns * rows; index += 1) {
        const cell = document.createElement("span");
        cell.className = "garden-cell";
        if (walls.has(index)) cell.classList.add("is-wall");
        if (index === start) cell.classList.add("is-start");
        if (index === goal) cell.classList.add("is-goal");
        board.append(cell);
        cells.push(cell);
      }
    }

    const clearGarden = () => cells.forEach((cell, index) => {
      cell.classList.remove("is-visited", "is-path");
      if (walls.has(index)) cell.classList.add("is-wall");
    });
    const findPath = () => {
      const queue = [start];
      const parent = new Map([[start, null]]);
      const visited = [];
      const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

      for (let head = 0; head < queue.length; head += 1) {
        const current = queue[head];
        visited.push(current);
        if (current === goal) break;
        const row = Math.floor(current / columns);
        const column = current % columns;
        directions.forEach(([rowStep, columnStep]) => {
          const nextRow = row + rowStep;
          const nextColumn = column + columnStep;
          const next = nextRow * columns + nextColumn;
          if (nextRow < 0 || nextRow >= rows || nextColumn < 0 || nextColumn >= columns || walls.has(next) || parent.has(next)) return;
          parent.set(next, current);
          queue.push(next);
        });
      }

      const path = [];
      if (parent.has(goal)) {
        for (let step = goal; step !== null; step = parent.get(step)) path.push(step);
        path.reverse();
      }
      return { visited, path };
    };
    const pause = (milliseconds) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));

    runButton?.addEventListener("click", async () => {
      const token = ++runToken;
      clearGarden();
      result?.setAttribute("hidden", "");
      if (status) status.textContent = translate("Breadth-first search is exploring the grid.");
      if (runButton) runButton.disabled = true;
      const { visited, path } = findPath();
      const stepDelay = reducedMotion.matches ? 0 : 18;

      for (const index of visited) {
        if (token !== runToken) return;
        if (index !== start && index !== goal) cells[index]?.classList.add("is-visited");
        if (stepDelay) await pause(stepDelay);
      }
      for (const index of path) {
        if (token !== runToken) return;
        if (index !== start && index !== goal) cells[index]?.classList.add("is-path");
        if (stepDelay) await pause(stepDelay);
      }

      if (visitedOutput) visitedOutput.textContent = String(visited.length);
      if (lengthOutput) lengthOutput.textContent = String(Math.max(0, path.length - 1));
      result?.removeAttribute("hidden");
      if (status) status.textContent = translate("Breadth-first search is complete.");
      if (runButton) runButton.disabled = false;
    });

    resetButton?.addEventListener("click", () => {
      runToken += 1;
      clearGarden();
      result?.setAttribute("hidden", "");
      if (runButton) runButton.disabled = false;
      if (status) status.textContent = translate("Breadth-first search was reset.");
    });
  }

  const copyEmailButton = document.querySelector("[data-copy-email]");
  if (copyEmailButton) {
    const copyLabel = copyEmailButton.querySelector("[data-copy-label]");
    const copyStatus = document.querySelector("#copy-email-status");
    const email = copyEmailButton.dataset.copyEmail;
    let restoreCopyState;
    let copyState = "idle";
    const translate = (message) => window.portfolioI18n?.translate(message) || message;
    const updateCopyState = () => {
      const labelByState = { idle: "Copy email", copied: "Copied", failed: "Copy failed" };
      const statusByState = {
        idle: "",
        copied: "Email copied to clipboard.",
        failed: "Copy failed. Use the email link to open a message.",
      };
      if (copyLabel) copyLabel.textContent = translate(labelByState[copyState]);
      if (copyStatus) copyStatus.textContent = translate(statusByState[copyState]);
    };
    window.addEventListener("portfolio:languagechange", updateCopyState);

    const copyText = async (value) => {
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(value);
          return;
        } catch {}
      }

      const fallback = document.createElement("textarea");
      fallback.value = value;
      fallback.setAttribute("readonly", "");
      fallback.style.position = "fixed";
      fallback.style.opacity = "0";
      document.body.append(fallback);
      fallback.select();
      const copied = document.execCommand("copy");
      fallback.remove();
      if (!copied) throw new Error("Clipboard unavailable");
    };

    copyEmailButton.addEventListener("click", async () => {
      window.clearTimeout(restoreCopyState);
      try {
        await copyText(email);
        copyState = "copied";
      } catch {
        copyState = "failed";
      }
      updateCopyState();

      restoreCopyState = window.setTimeout(() => {
        copyState = "idle";
        updateCopyState();
      }, 1800);
    });
  }

  const canvas = document.querySelector(".depth-field");
  const gl = canvas?.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });

  if (!canvas || !gl) return;

  const vertexSource = `
    attribute vec2 a_position;
    void main() {
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  const fragmentSource = `
    precision mediump float;
    uniform vec2 u_resolution;
    uniform vec2 u_pointer;
    uniform float u_time;
    uniform float u_active;
    uniform float u_speed;

    float gridLine(vec2 point, float density) {
      vec2 cell = abs(fract(point * density + 0.5) - 0.5);
      float nearestLine = min(cell.x, cell.y);
      return 1.0 - smoothstep(0.012, 0.034, nearestLine);
    }

    void main() {
      vec2 screen = gl_FragCoord.xy / u_resolution;
      float aspect = u_resolution.x / u_resolution.y;
      vec2 plane = (screen - 0.5) * vec2(aspect, 1.0);
      vec2 cursor = u_pointer * vec2(aspect * 0.5, 0.5);
      vec2 away = plane - cursor;
      float speed = clamp(u_speed, 0.0, 1.0);
      float radius = 0.118 + sin(u_time * 2.2) * 0.004 + speed * 0.006;
      float distanceFromCursor = length(away);
      vec2 direction = away / max(distanceFromCursor, 0.001);
      float shieldBand = exp(-pow((distanceFromCursor - radius) / (0.038 + speed * 0.004), 2.0));
      float wave = sin(distanceFromCursor * (58.0 + speed * 10.0) - u_time * (3.0 + speed * 5.0)) * exp(-distanceFromCursor * 9.0) * 0.012 * (1.0 + speed * 0.7);
      float wake = sin(distanceFromCursor * 78.0 - u_time * 6.0) * exp(-distanceFromCursor * 6.0) * 0.008 * speed;
      float corePush = exp(-distanceFromCursor * distanceFromCursor / 0.004) * 0.006;

      vec2 gridPlane = plane;
      gridPlane.x *= 1.0 + plane.y * 0.14;
      gridPlane.y += plane.x * plane.x * 0.065;
      gridPlane += direction * (shieldBand * (0.068 + speed * 0.045) + wave + wake + corePush) * u_active;

      float fineGrid = gridLine(gridPlane, 14.0);
      float majorGrid = gridLine(gridPlane, 3.5);
      float shieldEdge = 1.0 - smoothstep(0.003, 0.012, abs(distanceFromCursor - radius));
      float shieldGlow = exp(-pow((distanceFromCursor - radius) / 0.034, 2.0));
      float cursorGlow = exp(-distanceFromCursor * 8.0);
      vec3 color = vec3(0.043, 0.047, 0.039);
      vec3 signal = vec3(0.78, 1.0, 0.29);
      color += signal * (fineGrid * 0.32 + majorGrid * 0.16);
      color += signal * u_active * (shieldEdge * (0.78 + speed * 0.3) + shieldGlow * 0.16 + cursorGlow * (0.055 + speed * 0.03));
      gl_FragColor = vec4(color, 1.0);
    }
  `;

  const compileShader = (type, source) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const vertexShader = compileShader(gl.VERTEX_SHADER, vertexSource);
  const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertexShader || !fragmentShader) return;

  const program = gl.createProgram();
  if (!program) return;
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const resolution = gl.getUniformLocation(program, "u_resolution");
  const pointerUniform = gl.getUniformLocation(program, "u_pointer");
  const timeUniform = gl.getUniformLocation(program, "u_time");
  const activeUniform = gl.getUniformLocation(program, "u_active");
  const speedUniform = gl.getUniformLocation(program, "u_speed");
  const pointerTarget = { x: 0, y: 0 };
  const pointer = { x: 0, y: 0 };
  let activeTarget = 0;
  let active = 0;
  let speedTarget = 0;
  let speed = 0;
  let lastPointerAt = 0;
  const start = performance.now();
  let frame = 0;
  let paused = document.hidden;
  let heroVisible = true;

  const requestRender = () => {
    if (!paused && heroVisible && !frame) frame = requestAnimationFrame(render);
  };
  window.addEventListener("portfolio:folderchange", (event) => {
    heroVisible = event.detail?.view === "top";
    if (!heroVisible) {
      activeTarget = 0;
      active = 0;
      speedTarget = 0;
      speed = 0;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      return;
    }
    resize();
    requestRender();
  });

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.25) * 0.72;
    const width = Math.max(1, Math.floor(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.floor(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  };

  window.addEventListener("resize", () => {
    resize();
    requestRender();
  }, { passive: true });
  if ("ResizeObserver" in window) {
    const canvasResizeObserver = new ResizeObserver(() => {
      resize();
      requestRender();
    });
    canvasResizeObserver.observe(canvas);
  }
  const heroSection = canvas.closest(".hero");
  if (heroSection && "IntersectionObserver" in window) {
    const heroVisibilityObserver = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      if (!heroVisible) {
        activeTarget = 0;
        active = 0;
        speedTarget = 0;
        speed = 0;
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        return;
      }
      requestRender();
    });
    heroVisibilityObserver.observe(heroSection);
  }
  window.addEventListener("pointermove", (event) => {
    if (reducedMotion.matches || event.pointerType === "touch") return;
    const bounds = canvas.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
      activeTarget = 0;
      speedTarget = 0;
      lastPointerAt = 0;
      requestRender();
      return;
    }
    activeTarget = 1;
    const nextX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2.0;
    const nextY = (0.5 - (event.clientY - bounds.top) / bounds.height) * 2.0;
    const now = performance.now();
    if (lastPointerAt) {
      const elapsed = Math.max(now - lastPointerAt, 16);
      speedTarget = Math.min(1, Math.hypot(nextX - pointerTarget.x, nextY - pointerTarget.y) / elapsed * 180);
    }
    pointerTarget.x = nextX;
    pointerTarget.y = nextY;
    lastPointerAt = now;
    requestRender();
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    activeTarget = 0;
    speedTarget = 0;
    lastPointerAt = 0;
    requestRender();
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    paused = document.hidden;
    requestRender();
  });

  reducedMotion.addEventListener("change", () => {
    if (!reducedMotion.matches) requestRender();
    if (reducedMotion.matches && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      render(performance.now());
    }
  });

  const render = (now) => {
    frame = 0;
    if (paused) {
      return;
    }
    if (!heroVisible) return;

    resize();
    const motion = !reducedMotion.matches;
    pointer.x += (pointerTarget.x - pointer.x) * (motion ? 0.035 : 0.02);
    pointer.y += (pointerTarget.y - pointer.y) * (motion ? 0.035 : 0.02);
    active += (activeTarget - active) * (motion ? 0.075 : 0.02);
    speed += (speedTarget - speed) * (motion ? 0.18 : 0.02);
    speedTarget *= motion ? 0.91 : 0.0;
    gl.uniform2f(resolution, canvas.width, canvas.height);
    gl.uniform2f(pointerUniform, pointer.x, pointer.y);
    gl.uniform1f(timeUniform, motion ? (now - start) * 0.001 : 0.0);
    gl.uniform1f(activeUniform, motion ? active : 0.0);
    gl.uniform1f(speedUniform, motion ? speed : 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    const stillAnimating = !reducedMotion.matches && (activeTarget > 0.001 || active > 0.002 || speedTarget > 0.002 || speed > 0.002);
    if (stillAnimating) frame = requestAnimationFrame(render);
  };

  resize();
  requestRender();
})();
