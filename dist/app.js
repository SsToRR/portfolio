(() => {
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

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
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
    let pinnedNode = flowNodes.find((node) => node.getAttribute("aria-pressed") === "true") || flowNodes[0];

    const activateNode = (activeNode) => {
      if (!activeNode) return;
      flowDiagram.dataset.activeStep = activeNode.dataset.flowStep;
      flowNodes.forEach((node) => node.classList.toggle("flow-node-active", node === activeNode));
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

    flowDiagram.addEventListener("pointerleave", () => activateNode(pinnedNode));
    flowDiagram.addEventListener("focusout", (event) => {
      if (!(event.relatedTarget instanceof Node) || !flowDiagram.contains(event.relatedTarget)) {
        activateNode(pinnedNode);
      }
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
