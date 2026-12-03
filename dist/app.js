(() => {
  document.documentElement.classList.add("js-enabled");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-navigation");

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuButton.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    }, { passive: true });
  }

  const revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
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
  }

  const systemMap = document.querySelector("[data-system-map]");
  if (systemMap) {
    const lanes = Array.from(systemMap.querySelectorAll("[data-trace-lane]"));
    const setActiveLane = (activeLane) => {
      systemMap.dataset.activeLane = activeLane?.dataset.traceLane || "";
      lanes.forEach((lane) => lane.classList.toggle("is-active", lane === activeLane));
    };

    lanes.forEach((lane) => {
      lane.addEventListener("pointerenter", () => setActiveLane(lane));
      lane.addEventListener("focus", () => setActiveLane(lane));
      lane.addEventListener("click", () => setActiveLane(lane));
    });
    systemMap.addEventListener("pointerleave", () => setActiveLane(null));
    systemMap.addEventListener("focusout", (event) => {
      if (!(event.relatedTarget instanceof Node) || !systemMap.contains(event.relatedTarget)) setActiveLane(null);
    });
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
      if (!(event.relatedTarget instanceof Node) || !flowDiagram.contains(event.relatedTarget)) activateNode(pinnedNode);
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
})();
