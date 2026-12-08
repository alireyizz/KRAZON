(() => {
  "use strict";

  const root = document.documentElement;
  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
  const round2 = (v) => Math.round(v * 100) / 100;
  const roundPx = (v) => Math.round(v);

  // Hidden probe to read resolved CSS env(safe-area-inset-*) in pixels
  let probe = null;
  function ensureProbe() {
    if (probe && probe.isConnected) return probe;
    if (!document.body) return null;
    probe = document.createElement("div");
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText = [
      "position:fixed",
      "left:0",
      "top:0",
      "width:0",
      "height:0",
      "visibility:hidden",
      "pointer-events:none",
      "padding-top:env(safe-area-inset-top,0px)",
      "padding-right:env(safe-area-inset-right,0px)",
      "padding-bottom:env(safe-area-inset-bottom,0px)",
      "padding-left:env(safe-area-inset-left,0px)",
    ].join(";");
    document.body.appendChild(probe);
    return probe;
  }

  function readSafeArea() {
    const el = ensureProbe();
    if (!el) return { t: 0, r: 0, b: 0, l: 0 };
    const cs = getComputedStyle(el);
    return {
      t: parseFloat(cs.paddingTop) || 0,
      r: parseFloat(cs.paddingRight) || 0,
      b: parseFloat(cs.paddingBottom) || 0,
      l: parseFloat(cs.paddingLeft) || 0,
    };
  }

  function isTouchDevice() {
    const coarse =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: coarse)").matches;
    const anyCoarse =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(any-pointer: coarse)").matches;
    return !!(
      coarse ||
      anyCoarse ||
      "ontouchstart" in window ||
      (navigator.maxTouchPoints && navigator.maxTouchPoints > 0)
    );
  }

  function classifyDevice(vw, vh, touch) {
    const minDim = Math.min(vw, vh);
    const maxDim = Math.max(vw, vh);
    const aspect = vw / Math.max(1, vh);

    let device = "desktop";
    if (touch) {
      if (minDim <= 430 && maxDim <= 960) device = "phone";
      else if (minDim <= 560 && maxDim <= 1050) device = "phablet";
      else if (minDim <= 1100) device = "tablet";
      else device = "desktop";
    } else {
      if (vw >= 3000 || vh >= 1700) device = "4k";
      else if (aspect >= 2.15 && vw >= 1600) device = "ultrawide";
      else if (vw <= 640) device = "phone";
      else if (vw <= 1024) device = "tablet";
      else if (vw <= 1440) device = "laptop";
      else device = "desktop";
    }

    let aspectClass = "standard";
    if (aspect >= 2.1) aspectClass = "ultrawide";
    else if (aspect >= 1.55) aspectClass = "wide";
    else if (aspect >= 1.15) aspectClass = "standard";
    else if (aspect >= 0.85) aspectClass = "square";
    else aspectClass = "portrait";

    let compact = "tall";
    if (vh < 430) compact = "short";
    else if (vh < 620) compact = "medium";

    return {
      device,
      orient: vw >= vh ? "landscape" : "portrait",
      aspectClass,
      compact,
      aspect,
      minDim,
      maxDim,
    };
  }

  function computeMetrics() {
    const vv = window.visualViewport;
    const vw = roundPx(vv ? vv.width : window.innerWidth || root.clientWidth || 1280);
    const vh = roundPx(vv ? vv.height : window.innerHeight || root.clientHeight || 720);
    const dpr = clamp(window.devicePixelRatio || 1, 1, 3);
    const safe = readSafeArea();
    const touch = isTouchDevice();
    const info = classifyDevice(vw, vh, touch);

    // Usable inner viewport inside hardware notches / home indicators
    const usableW = Math.max(280, vw - safe.l - safe.r);
    const usableH = Math.max(220, vh - safe.t - safe.b);

    // Reference baseline: 1280x720 desktop / 844x390 mobile landscape
    const refScale = Math.min(usableW / 1280, usableH / 720);
    const uiScale = clamp(
      info.device === "phone" || info.device === "phablet"
        ? Math.min(usableW / 780, usableH / 380) * 0.96
        : refScale,
      0.58,
      1.65
    );

    // Main menu scale (ensures zero overflow from 320px phones to 4K monitors)
    let titleScale = 1;
    if (info.orient === "portrait") {
      titleScale = clamp(Math.min(usableW / 440, usableH / 780), 0.72, 1.25);
    } else {
      titleScale = clamp(Math.min(usableW / 1180, usableH / 680), 0.62, 1.45);
    }

    // HUD scale (keeps HUD crisp, legible, and collision-free)
    const hudScale = clamp(
      info.orient === "portrait"
        ? Math.min(usableW / 460, usableH / 820)
        : Math.min(usableW / 1120, usableH / 620),
      0.66,
      1.45
    );

    // Bike-specific SVG dashboard scale
    const dashScale = clamp(
      usableH < 440
        ? (usableH / 440) * 0.86
        : Math.min(usableW / 1280, usableH / 720),
      0.56,
      1.32
    );

    // Arc angle gauge exact pixel dimensions
    const gaugeW = roundPx(clamp(Math.min(usableW * 0.16, usableH * 0.21), 86, 176));
    const gaugeH = roundPx(gaugeW * 0.56);

    // Modal panel sizing
    const panelW = roundPx(clamp(usableW * 0.88, 300, 740));
    const panelPad = roundPx(clamp(Math.min(usableW, usableH) * 0.038, 14, 34));

    // Garage panel sizing
    let garageW = roundPx(clamp(usableW * 0.42, 310, 540));
    if (info.orient === "portrait") {
      garageW = usableW;
    } else if (usableW < 760) {
      garageW = roundPx(clamp(usableW * 0.54, 270, 400));
    }

    // Pixel-calibrated touch controls (guaranteed zero overlap on any screen)
    const tEdgeX = roundPx(clamp(usableW * 0.022, 10, 28));
    const tEdgeB = roundPx(clamp(usableH * 0.032, 10, 26));
    const tEdgeT = roundPx(clamp(usableH * 0.024, 10, 20));
    const tMain = roundPx(clamp(Math.min(usableW * 0.125, usableH * 0.235), 64, 118));
    const tPop = roundPx(clamp(tMain * 0.68, 46, 82));
    const tTrick = roundPx(clamp(Math.min(usableW * 0.072, usableH * 0.145), 42, 68));
    const tGap = roundPx(clamp(tTrick * 0.16, 6, 14));
    const tUtil = roundPx(clamp(Math.min(usableW * 0.056, usableH * 0.105), 34, 48));

    // Check if 4 vertical trick buttons fit below top-right utility buttons
    const rightTopReserved = safe.t + tEdgeT + 4 * (tUtil + tGap) + 12;
    const rightBottomAvail = vh - safe.b - tEdgeB - rightTopReserved;
    const trickRows = rightBottomAvail >= 4 * tTrick + 3 * tGap ? 4 : 3;

    return {
      vw,
      vh,
      dpr,
      safe,
      touch,
      usableW,
      usableH,
      uiScale: round2(uiScale),
      titleScale: round2(titleScale),
      hudScale: round2(hudScale),
      dashScale: round2(dashScale),
      gaugeW,
      gaugeH,
      panelW,
      panelPad,
      garageW,
      tEdgeX,
      tEdgeB,
      tEdgeT,
      tMain,
      tPop,
      tTrick,
      tGap,
      tUtil,
      trickRows,
      ...info,
    };
  }

  function applyMetrics(m) {
    root.dataset.device = m.device;
    root.dataset.orient = m.orient;
    root.dataset.aspect = m.aspectClass;
    root.dataset.compact = m.compact;
    root.dataset.touch = m.touch ? "true" : "false";
    root.dataset.trickRows = String(m.trickRows);

    const vars = {
      "--app-w": m.vw + "px",
      "--app-h": m.vh + "px",
      "--vw": m.vw + "px",
      "--vh": m.vh + "px",
      "--dpr": String(m.dpr),
      "--safe-t": roundPx(m.safe.t) + "px",
      "--safe-r": roundPx(m.safe.r) + "px",
      "--safe-b": roundPx(m.safe.b) + "px",
      "--safe-l": roundPx(m.safe.l) + "px",
      "--ui-scale": String(m.uiScale),
      "--title-scale": String(m.titleScale),
      "--hud-scale": String(m.hudScale),
      "--dash-scale": String(m.dashScale),
      "--gauge-w": m.gaugeW + "px",
      "--gauge-h": m.gaugeH + "px",
      "--panel-w": m.panelW + "px",
      "--panel-pad": m.panelPad + "px",
      "--garage-w": m.garageW + "px",
      "--touch-edge-x": m.tEdgeX + "px",
      "--touch-edge-b": m.tEdgeB + "px",
      "--touch-edge-t": m.tEdgeT + "px",
      "--touch-main": m.tMain + "px",
      "--touch-pop": m.tPop + "px",
      "--touch-trick": m.tTrick + "px",
      "--touch-gap": m.tGap + "px",
      "--touch-util": m.tUtil + "px",
    };

    for (const k in vars) {
      root.style.setProperty(k, vars[k]);
    }

    // Sync #app exact pixel box
    const app = document.getElementById("app");
    if (app) {
      app.style.width = m.vw + "px";
      app.style.height = m.vh + "px";
    }

    // Sync touch layout preference (left/right)
    syncTouchLayout();

    // Clamp any custom HUD box positions inside current screen bounds
    clampHudPositions(m);

    // Resize endGraph canvas bitmap if visible
    resizeEndGraph();
  }

  function syncTouchLayout() {
    if (typeof W === "undefined" || !W.data) return;
    const layout = W.data.touchLayout === "left" ? "left" : "right";
    root.dataset.touchLayout = layout;
    const seg = document.getElementById("segTouchLayout");
    if (seg) {
      for (const btn of seg.querySelectorAll("button")) {
        btn.setAttribute("aria-pressed", btn.dataset.v === layout ? "true" : "false");
      }
    }
  }

  function bindTouchLayoutSetting() {
    const seg = document.getElementById("segTouchLayout");
    if (!seg || seg.dataset.adaptiveBound) return;
    seg.dataset.adaptiveBound = "1";
    seg.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn || typeof W === "undefined" || !W.data) return;
      W.data.touchLayout = btn.dataset.v === "left" ? "left" : "right";
      if (typeof W.save === "function") W.save();
      if (typeof ns !== "undefined" && typeof ns.click === "function") ns.click();
      syncTouchLayout();
    });
    syncTouchLayout();
  }

  function clampHudPositions(m) {
    const hud = document.getElementById("hud");
    if (!hud || hud.hidden) return;
    const boxes = hud.querySelectorAll(".hb");
    for (const el of boxes) {
      if (!el.style.left || el.style.left === "auto") continue;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) continue;
      const minX = m.safe.l;
      const minY = m.safe.t;
      const maxX = Math.max(minX, m.vw - m.safe.r - rect.width);
      const maxY = Math.max(minY, m.vh - m.safe.b - rect.height);
      const clampedX = clamp(rect.left, minX, maxX);
      const clampedY = clamp(rect.top, minY, maxY);
      if (Math.abs(clampedX - rect.left) > 1 || Math.abs(clampedY - rect.top) > 1) {
        el.style.left = roundPx(clampedX) + "px";
        el.style.top = roundPx(clampedY) + "px";
      }
    }
  }

  function resizeEndGraph() {
    const eg = document.getElementById("endGraph");
    if (!eg || eg.closest("[hidden]")) return;
    const rect = eg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = clamp(window.devicePixelRatio || 1, 1, 2);
    const targetW = roundPx(rect.width * dpr);
    const targetH = roundPx(rect.height * dpr);
    if (eg.width !== targetW || eg.height !== targetH) {
      // Preserve existing aspect ratio CSS while keeping bitmap crisp
      eg.style.imageRendering = "auto";
    }
  }

  let rafId = 0;
  let lastMetrics = null;

  function updateNow(triggerCanvasResize = false) {
    const m = computeMetrics();
    lastMetrics = m;
    applyMetrics(m);
    if (triggerCanvasResize && typeof window.$t === "function") {
      try {
        window.$t();
      } catch (_) {}
    }
  }

  function scheduleUpdate(triggerCanvasResize = false) {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      updateNow(triggerCanvasResize);
    });
  }

  // Initial synchronous + post-DOM pass
  updateNow(false);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      updateNow(false);
      bindTouchLayoutSetting();
    });
  } else {
    bindTouchLayoutSetting();
  }

  window.addEventListener("load", () => {
    updateNow(true);
    bindTouchLayoutSetting();
  });

  window.addEventListener("resize", () => scheduleUpdate(true), { passive: true });
  window.addEventListener("orientationchange", () => {
    setTimeout(() => updateNow(true), 60);
    setTimeout(() => updateNow(true), 240);
  }, { passive: true });

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", () => scheduleUpdate(true), { passive: true });
    window.visualViewport.addEventListener("scroll", () => scheduleUpdate(false), { passive: true });
  }

  document.addEventListener("fullscreenchange", () => scheduleUpdate(true));

  if (typeof window.matchMedia === "function") {
    const coarseMQ = window.matchMedia("(pointer: coarse)");
    if (coarseMQ.addEventListener) {
      coarseMQ.addEventListener("change", () => scheduleUpdate(true));
    }
  }

  window.KRAZON_UI = {
    getMetrics: () => lastMetrics || computeMetrics(),
    refresh: () => updateNow(true),
  };
})();
