(() => {
  "use strict";

  const root = (window.KRAZON_OPT = window.KRAZON_OPT || Object.create(null));

  let installed = false;
  let lastResizeSig = "";
  let skippedResizes = 0;

  function installContextHook() {
    if (typeof Lt !== "undefined" && Lt && root.RenderCache) {
      root.RenderCache.attachContextOptimizer(Lt);
    }
  }

  function installResizeHook() {
    if (typeof window.$t !== "function" || window.$t.__krazonOptWrapped) return;
    const origResize = window.$t;

    const wrappedResize = function () {
      const app = document.getElementById("app");
      const rect = app ? app.getBoundingClientRect() : null;
      const qual =
        typeof W !== "undefined" && W.data ? W.data.quality : "high";
      const tier =
        root.FrameScheduler && root.FrameScheduler.getTier
          ? root.FrameScheduler.getTier()
          : "ultra";
      const sig = rect
        ? `${Math.round(rect.width)}x${Math.round(rect.height)}@${window.devicePixelRatio || 1}:${qual}:${tier}`
        : "";

      if (sig && sig === lastResizeSig && typeof Rt !== "undefined" && Rt.width > 0) {
        skippedResizes++;
        return;
      }
      lastResizeSig = sig;
      origResize();

      // Apply adaptive DPR cap if FrameScheduler downgraded tier
      if (
        typeof Rt !== "undefined" &&
        typeof Dt !== "undefined" &&
        typeof Wt !== "undefined" &&
        typeof qt !== "undefined" &&
        root.FrameScheduler
      ) {
        const maxDpr = root.FrameScheduler.getMaxDpr();
        const targetQ = qual === "low" ? 1 : Math.min(window.devicePixelRatio || 1, maxDpr);
        if (Math.abs(qt - targetQ) > 0.05) {
          qt = targetQ;
          Rt.width = Math.round(Dt * qt);
          Rt.height = Math.round(Wt * qt);
        }
      }
    };

    wrappedResize.__krazonOptWrapped = true;
    window.$t = wrappedResize;
  }

  function installHudGuard() {
    if (typeof cs === "undefined" || !cs || typeof cs.updateHud !== "function") return;
    if (cs.updateHud.__krazonOptWrapped) return;
    const origUpdateHud = cs.updateHud.bind(cs);

    const guardedHud = function () {
      if (cs.el && cs.el.hud && cs.el.hud.hidden) return;
      return origUpdateHud();
    };
    guardedHud.__krazonOptWrapped = true;
    cs.updateHud = guardedHud;
  }

  function boot() {
    if (installed) return;
    installed = true;

    installContextHook();
    installResizeHook();
    installHudGuard();

    if (root.FrameScheduler && typeof root.FrameScheduler.start === "function") {
      root.FrameScheduler.start();
    }
  }

  root.boot = boot;
  root.flushCaches = function () {
    lastResizeSig = "";
    if (root.RenderCache && root.RenderCache.clearAll) {
      root.RenderCache.clearAll();
    }
  };
  root.getStats = function () {
    return {
      installed,
      skippedResizes,
      frame: root.FrameScheduler ? root.FrameScheduler.stats() : null,
      render: root.RenderCache ? root.RenderCache.stats() : null,
      memory: root.MemoryPool ? root.MemoryPool.stats() : null,
    };
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
  window.addEventListener("load", boot);
})();
