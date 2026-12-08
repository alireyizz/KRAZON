(() => {
  "use strict";

  let blurCanvas = null;
  let blurCtx = null;
  let hasPrevFrame = false;
  let emaDt = 1 / 60;
  let installed = false;

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function ensureBlurBuffer(w, h) {
    const tw = Math.max(1, Math.round(w * 0.5));
    const th = Math.max(1, Math.round(h * 0.5));
    if (!blurCanvas) {
      blurCanvas = document.createElement("canvas");
      if (!blurCanvas || typeof blurCanvas.getContext !== "function") return null;
      blurCtx = blurCanvas.getContext("2d", { alpha: false });
      if (!blurCtx) return null;
      hasPrevFrame = false;
    }
    if (blurCanvas.width !== tw || blurCanvas.height !== th) {
      blurCanvas.width = tw;
      blurCanvas.height = th;
      hasPrevFrame = false;
    }
    return blurCtx;
  }

  // Non-destructive memory & loop optimization: prune off-screen skid marks and passed features
  function pruneOffscreenWorld() {
    if (typeof Z === "undefined" || typeof Bt === "undefined") return;
    const cutMarks = Bt.x - 45;
    if (Z.marks && Z.marks.length > 24) {
      let drop = 0;
      while (drop < Z.marks.length && Z.marks[drop].x1 < cutMarks) drop++;
      if (drop > 0) Z.marks.splice(0, drop);
    }
    const cutFeat = Bt.x - 85;
    if (Z.features && Z.features.length > 16) {
      let dropF = 0;
      while (dropF < Z.features.length && Z.features[dropF].x1 < cutFeat) dropF++;
      if (dropF > 0) Z.features.splice(0, dropF);
    }
  }

  function install() {
    if (installed) return;
    if (typeof window.Yt !== "function" || typeof Lt === "undefined") return;
    installed = true;

    const origYt = window.Yt;
    window.Yt = function (t, dt) {
      const safeDt = dt > 0 && dt < 0.1 ? dt : 1 / 60;
      emaDt = emaDt * 0.88 + safeDt * 0.12;

      pruneOffscreenWorld();
      origYt(t, dt);

      // Natural FPS-adaptive directional motion blur during active riding
      if (
        typeof Hs === "undefined" ||
        (Hs.state !== "play" && Hs.state !== "title") ||
        typeof et === "undefined" ||
        typeof tt === "undefined" ||
        typeof Rt === "undefined" ||
        (typeof k !== "undefined" && k)
      ) {
        hasPrevFrame = false;
        return;
      }

      const speed = Math.max(0, et.v || 0);
      if (speed <= 6.0 || et.crashed) {
        hasPrevFrame = false;
        return;
      }

      try {
      const bctx = ensureBlurBuffer(Rt.width, Rt.height);
      if (!bctx || typeof Lt.drawImage !== "function") return;

      const speedNorm = clamp((speed - 6.0) / 22.0, 0, 1);
      // Frame-rate-independent shutter exposure: looks identical at 30fps, 60fps, 120fps, 144fps
      const fpsNorm = clamp(1 - Math.exp(-emaDt * 45), 0.25, 1.0);
      const blurAlpha = 0.26 * speedNorm * fpsNorm;

      if (hasPrevFrame && blurAlpha > 0.02 && typeof _t === "function" && typeof Jt === "function") {
        const w = typeof Dt !== "undefined" ? Dt : Rt.width;
        const h = typeof Wt !== "undefined" ? Wt : Rt.height;
        const scalePx = typeof Vt !== "undefined" ? Vt : 90;
        const shiftPx = clamp(speed * 0.0125 * scalePx, 2.5, 22);

        // Keep bike & rider 100% razor sharp via evenodd ellipse cutout
        const bx = _t(et.x + (tt.center ? tt.center[0] : 0.6) * 0.75);
        const by = Jt((et.hr || 0) + (tt.center ? tt.center[1] : 0.4) + Math.sin(Math.max(0, et.th || 0)) * 0.4);
        const rx = Math.max(85, 1.48 * scalePx);
        const ry = Math.max(75, 1.28 * scalePx);

        Lt.save();
        if (typeof qt !== "undefined") Lt.setTransform(qt, 0, 0, qt, 0, 0);
        Lt.beginPath();
        Lt.rect(0, 0, w, h);
        if (typeof Lt.ellipse === "function") {
          Lt.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2);
        }
        try {
          Lt.clip("evenodd");
        } catch (_) {
          Lt.clip();
        }

        Lt.globalAlpha = blurAlpha;
        Lt.drawImage(blurCanvas, -shiftPx, 0, w, h);
        Lt.globalAlpha = blurAlpha * 0.55;
        Lt.drawImage(blurCanvas, -shiftPx * 0.45, 0, w, h);
        Lt.restore();
      }

      // Capture current clean frame at 50% resolution for next frame's directional pass
      try {
        bctx.drawImage(Rt, 0, 0, blurCanvas.width, blurCanvas.height);
        hasPrevFrame = true;
      } catch (_) {
        hasPrevFrame = false;
      }
      } catch (_) {
        hasPrevFrame = false;
      }
    };
  }

  window.KRAZON_MOTION_BLUR = {
    getFps: () => Math.round(1 / Math.max(0.004, emaDt)),
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", install);
  } else {
    install();
  }
  setTimeout(install, 0);
})();
