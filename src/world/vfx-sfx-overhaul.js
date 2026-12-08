(() => {
  "use strict";

  let prevThr = 0;
  let backfireCooldown = 0;
  let wasAir = false;
  const shockwaves = [];

  function playBackfire() {
    if (typeof ns === "undefined" || !ns.ok || !ns.ctx || !ns.sfx) return;
    try {
      const ctx = ns.ctx;
      const now = ctx.currentTime;
      if (ns.noiseHit) {
        ns.noiseHit(now, 420 + Math.random() * 260, 1.4, 0.28, 0.09, ns.sfx);
      }
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.11);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.16, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(g).connect(ns.sfx);
      osc.start(now);
      osc.stop(now + 0.13);
    } catch (_) {}
  }

  function playFanfare() {
    if (typeof ns === "undefined" || !ns.ok || !ns.ctx || !ns.sfx) return;
    try {
      const ctx = ns.ctx;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((hz, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        const t0 = now + idx * 0.07;
        osc.frequency.setValueAtTime(hz, t0);
        g.gain.setValueAtTime(0.001, t0);
        g.gain.exponentialRampToValueAtTime(0.14, t0 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.34);
        osc.connect(g).connect(ns.sfx);
        osc.start(t0);
        osc.stop(t0 + 0.36);
      });
    } catch (_) {}
  }

  function step(dt) {
    if (typeof Hs === "undefined" || Hs.state !== "play") return;
    if (typeof et === "undefined" || typeof tt === "undefined") return;

    backfireCooldown = Math.max(0, backfireCooldown - dt);

    // Exhaust backfire pop + flame burst when chopping throttle at high speed on gas bikes
    const isGas = tt.id === "ktm450" || tt.id === "r1m" || tt.id === "rogue";
    if (isGas && prevThr > 0.65 && et.thr < 0.25 && et.v > 12 && backfireCooldown <= 0) {
      backfireCooldown = 0.75;
      playBackfire();
      if (typeof Et !== "undefined" && Et.burst) {
        Et.burst(et.x - 0.15, (et.hr || 0) + 0.36, "spark", 8);
      }
      shockwaves.push({ x: et.x - 0.12, y: (et.hr || 0) + 0.36, r: 0.05, maxR: 0.42, life: 0.18, max: 0.18, col: "255,120,40" });
    }
    prevThr = et.thr || 0;

    // Landing shockwave ring
    if (wasAir && !et.air && et.v > 6) {
      shockwaves.push({ x: et.x + 0.4, y: et.hr || 0, r: 0.15, maxR: 1.6, life: 0.32, max: 0.32, col: "255,220,160" });
    }
    wasAir = !!et.air;

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.life -= dt;
      if (sw.life <= 0) shockwaves.splice(i, 1);
      else sw.r = sw.maxR * (1 - sw.life / sw.max);
    }
  }

  function draw() {
    if (typeof Lt === "undefined" || typeof Hs === "undefined") return;
    if (Hs.state !== "play" && Hs.state !== "crashed") return;
    if (typeof et === "undefined" || typeof _t === "undefined" || typeof Jt === "undefined") return;

    // 1. Dynamic Neon Underglow on night/dusk maps
    const stId = typeof Z !== "undefined" ? Z.stageId : "";
    const isDark = stId === "highway" || stId === "docks" || stId === "underpass" || stId === "doku" || stId === "downtown" || stId === "sunset";
    if (isDark && !et.crashed) {
      const gx = _t(et.x + (tt && tt.b ? tt.b.L * 0.45 : 0.6));
      const gy = Qt + 3 * Gt;
      const rad = 0.95 * Vt;
      const pulse = 0.24 + 0.06 * Math.sin(Bt.t * 5);
      const colRgb = stId === "doku" ? "255,60,210" : "225,29,42";
      const ug = Lt.createRadialGradient(gx, gy, 2, gx, gy, rad);
      ug.addColorStop(0, `rgba(${colRgb},${pulse.toFixed(2)})`);
      ug.addColorStop(1, `rgba(${colRgb},0)`);
      Lt.save();
      Lt.globalCompositeOperation = "lighter";
      Lt.fillStyle = ug;
      Lt.beginPath();
      Lt.ellipse(gx, gy, rad, 16 * Gt, 0, 0, 7);
      Lt.fill();
      Lt.restore();
    }

    // 2. Shockwaves & exhaust backfire glow
    for (const sw of shockwaves) {
      const al = Math.max(0, sw.life / sw.max) * 0.65;
      const sx = _t(sw.x);
      const sy = Jt(sw.y);
      Lt.save();
      Lt.strokeStyle = `rgba(${sw.col},${al.toFixed(2)})`;
      Lt.lineWidth = 2.5 * Gt;
      Lt.beginPath();
      Lt.ellipse(sx, sy, sw.r * Vt, sw.r * Vt * 0.28, 0, 0, 7);
      Lt.stroke();
      Lt.restore();
    }
  }

  window.KRAZON_VFX = {
    step,
    draw,
    playBackfire,
    playFanfare,
  };
})();
