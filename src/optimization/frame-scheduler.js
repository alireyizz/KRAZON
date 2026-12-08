(() => {
  "use strict";

  const root = (window.KRAZON_OPT = window.KRAZON_OPT || Object.create(null));

  const TIERS = {
    ultra: { maxDpr: 2.0, shadowScale: 1.0 },
    high: { maxDpr: 1.5, shadowScale: 0.75 },
    balanced: { maxDpr: 1.25, shadowScale: 0.4 },
    performance: { maxDpr: 1.0, shadowScale: 0.0 },
  };

  let currentTier = "ultra";
  let autoAdapt = true;
  let lastTs = 0;
  let rafHandle = 0;
  let lowFpsStreak = 0;
  let highFpsStreak = 0;
  let totalFrames = 0;
  let droppedFrames = 0;
  let frameBuf = null;

  function applyTier(tierName) {
    const spec = TIERS[tierName] || TIERS.ultra;
    if (currentTier === tierName) return;
    currentTier = tierName;

    if (root.RenderCache && typeof root.RenderCache.setShadowScale === "function") {
      root.RenderCache.setShadowScale(spec.shadowScale);
    }

    // Respect user's explicit "low" quality setting in W.data.quality
    if (typeof window.$t === "function" && typeof qt !== "undefined") {
      const targetMax =
        typeof W !== "undefined" && W.data && W.data.quality === "low"
          ? 1.0
          : Math.min(window.devicePixelRatio || 1, spec.maxDpr);
      if (Math.abs(qt - targetMax) > 0.12) {
        try {
          window.$t();
        } catch (_) {}
      }
    }
  }

  function evaluateThermalAndFps(avgMs) {
    if (!autoAdapt || avgMs <= 0) return;
    const fps = 1000 / avgMs;

    if (fps < 44) {
      lowFpsStreak++;
      highFpsStreak = 0;
      if (lowFpsStreak >= 3) {
        lowFpsStreak = 0;
        if (currentTier === "ultra") applyTier("high");
        else if (currentTier === "high") applyTier("balanced");
        else if (currentTier === "balanced") applyTier("performance");
      }
    } else if (fps >= 57) {
      highFpsStreak++;
      lowFpsStreak = 0;
      if (highFpsStreak >= 8) {
        highFpsStreak = 0;
        if (currentTier === "performance") applyTier("balanced");
        else if (currentTier === "balanced") applyTier("high");
        else if (currentTier === "high") applyTier("ultra");
      }
    } else {
      lowFpsStreak = Math.max(0, lowFpsStreak - 1);
    }
  }

  let evalTick = 0;
  function tick(ts) {
    if (!document.hidden) {
      if (lastTs > 0) {
        const dt = ts - lastTs;
        if (dt > 0 && dt < 250) {
          totalFrames++;
          if (dt > 24) droppedFrames++;
          if (frameBuf) frameBuf.push(dt);
          if (++evalTick >= 45) {
            evalTick = 0;
            if (frameBuf) evaluateThermalAndFps(frameBuf.avg());
          }
        }
      }
      lastTs = ts;
    } else {
      lastTs = 0;
    }
    rafHandle = window.requestAnimationFrame(tick);
  }

  function start() {
    if (rafHandle) return;
    if (!frameBuf && root.MemoryPool && root.MemoryPool.FloatRingBuffer) {
      frameBuf = new root.MemoryPool.FloatRingBuffer(90);
    }
    if (typeof W !== "undefined" && W.data && W.data.quality === "low") {
      applyTier("performance");
    }
    rafHandle = window.requestAnimationFrame(tick);
  }

  function stop() {
    if (!rafHandle) return;
    window.cancelAnimationFrame(rafHandle);
    rafHandle = 0;
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      lastTs = 0;
    } else if (root.RenderCache && typeof root.RenderCache.clearAll === "function") {
      // Refresh stale offscreen caches gently on return if needed
      lastTs = 0;
    }
  });

  root.FrameScheduler = {
    TIERS,
    start,
    stop,
    setTier(tierName) {
      if (!TIERS[tierName]) return false;
      autoAdapt = false;
      applyTier(tierName);
      return true;
    },
    setAutoAdapt(enabled) {
      autoAdapt = !!enabled;
    },
    getTier() {
      return currentTier;
    },
    getMaxDpr() {
      return (TIERS[currentTier] || TIERS.ultra).maxDpr;
    },
    stats() {
      const avgMs = frameBuf ? frameBuf.avg() : 16.67;
      return {
        tier: currentTier,
        autoAdapt,
        fps: avgMs > 0 ? Math.round((1000 / avgMs) * 10) / 10 : 60,
        avgFrameMs: Math.round(avgMs * 100) / 100,
        totalFrames,
        droppedFrames,
      };
    },
  };
})();
