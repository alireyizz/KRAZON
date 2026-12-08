(() => {
  "use strict";
  const registry = Object.create(null);

  function addHorizonGlow(y, h, colorRgb, alpha) {
    const g = Lt.createLinearGradient(0, y - h, 0, y + h * 0.45);
    g.addColorStop(0, `rgba(${colorRgb},0)`);
    g.addColorStop(0.65, `rgba(${colorRgb},${alpha})`);
    g.addColorStop(1, `rgba(${colorRgb},0)`);
    Lt.fillStyle = g;
    Lt.fillRect(0, y - h, Dt, h * 1.45);
  }

  function addLampGlowCones(t, e, step, heightPx, colorRgb, alpha) {
    const i = Math.floor((Bt.x - Ut / Vt - 6) / step);
    const l = Math.ceil((Bt.x + (Dt - Ut) / Vt + 6) / step);
    for (let n = i; n <= l; n++) {
      const lx = _t(n * step + 3) + 40 * Gt;
      const ly = s(t, e, 0.3) - heightPx * Gt + 8 * Gt;
      const coneH = heightPx * Gt + 32 * Gt;
      const g = Lt.createLinearGradient(lx, ly, lx, ly + coneH);
      g.addColorStop(0, `rgba(${colorRgb},${alpha})`);
      g.addColorStop(0.5, `rgba(${colorRgb},${(alpha * 0.34).toFixed(3)})`);
      g.addColorStop(1, `rgba(${colorRgb},0)`);
      Lt.fillStyle = g;
      Lt.beginPath();
      Lt.moveTo(lx - 10 * Gt, ly);
      Lt.lineTo(lx + 10 * Gt, ly);
      Lt.lineTo(lx + 92 * Gt, ly + coneH);
      Lt.lineTo(lx - 92 * Gt, ly + coneH);
      Lt.closePath();
      Lt.fill();
      Lt.fillStyle = `rgba(${colorRgb},${Math.min(0.85, alpha * 2.5).toFixed(2)})`;
      Lt.beginPath();
      Lt.ellipse(lx, ly + 1 * Gt, 11 * Gt, 3.5 * Gt, 0, 0, 7);
      Lt.fill();
    }
  }

  function addWaterGlints(yTop, yBot, colorRgb, count, speedMul) {
    const span = Math.max(8 * Gt, yBot - yTop);
    for (let i = 0; i < count; i++) {
      const wx = ((r(i * 2.3) * Dt * 1.35 - Bt.x * Ot * speedMul * (0.6 + r(i))) % Dt + Dt) % Dt;
      const wy = yTop + 4 * Gt + r(i + 3.1) * (span - 8 * Gt);
      const al = 0.2 + 0.22 * Math.sin(Bt.t * 2.1 + i);
      Lt.fillStyle = `rgba(${colorRgb},${al.toFixed(2)})`;
      Lt.fillRect(wx, wy, (12 + r(i + 5.7) * 26) * Gt, 1.8 * Gt);
    }
  }

  function addBirds(yBase, count, col) {
    Lt.strokeStyle = col || "rgba(40,46,60,0.65)";
    Lt.lineWidth = 1.6 * Gt;
    Lt.lineCap = "round";
    for (let i = 0; i < count; i++) {
      const bx = ((r(i * 4.1) * Dt * 1.2 + Bt.t * (14 + r(i) * 12) * Gt - Bt.x * Ot * 0.02) % Dt + Dt) % Dt;
      const by = yBase - (15 + r(i * 2.7) * 65) * Gt + Math.sin(Bt.t * 3.5 + i) * 4 * Gt;
      const flap = Math.sin(Bt.t * 6.5 + i * 1.7) * 3.5 * Gt;
      const w = (5 + r(i + 1) * 4) * Gt;
      Lt.beginPath();
      Lt.moveTo(bx - w, by + flap);
      Lt.quadraticCurveTo(bx - w * 0.4, by - 3 * Gt, bx, by);
      Lt.quadraticCurveTo(bx + w * 0.4, by - 3 * Gt, bx + w, by + flap);
      Lt.stroke();
    }
  }

  function addBlinkingBeacons(scrollMul, stepPx, yTopFn, col) {
    const sc = Bt.x * Ot * scrollMul;
    for (let i = Math.floor((sc - stepPx) / stepPx); i <= Math.ceil((sc + Dt + stepPx) / stepPx); i++) {
      if (r(i + 1.9) < 0.45) continue;
      const bx = i * stepPx - sc + stepPx * 0.5;
      const by = yTopFn(i);
      const on = Math.sin(Bt.t * 3.2 + i * 1.3) > 0;
      Lt.fillStyle = on ? col : "rgba(80,20,25,0.45)";
      Lt.beginPath();
      Lt.arc(bx, by, on ? 3.2 * Gt : 2 * Gt, 0, 7);
      Lt.fill();
    }
  }

  function addWetRoadSheen(roadTop, h, colorRgb, alpha) {
    const g = Lt.createLinearGradient(0, roadTop, 0, roadTop + h);
    g.addColorStop(0, `rgba(${colorRgb},${alpha})`);
    g.addColorStop(1, `rgba(${colorRgb},0)`);
    Lt.fillStyle = g;
    Lt.fillRect(0, roadTop, Dt, h);
  }

  function addFloatingParticles(count, yTop, yBot, colorRgb, speedX) {
    const span = Math.max(10 * Gt, yBot - yTop);
    for (let i = 0; i < count; i++) {
      const px = ((r(i * 3.7) * Dt * 1.3 + Bt.t * speedX * Gt - Bt.x * Ot * (0.04 + 0.04 * r(i))) % Dt + Dt) % Dt;
      const py = yTop + r(i + 7.3) * span + Math.sin(Bt.t * 1.8 + i) * 4 * Gt;
      const al = 0.18 + 0.25 * Math.sin(Bt.t * 2.5 + i * 1.9);
      Lt.fillStyle = `rgba(${colorRgb},${Math.max(0, al).toFixed(2)})`;
      Lt.beginPath();
      Lt.arc(px, py, (1.1 + r(i) * 1.2) * Gt, 0, 7);
      Lt.fill();
    }
  }

  window.KRAZON_MAPS = {
    register(id, fn) {
      registry[id] = fn;
    },
    draw(id) {
      const fn = registry[id];
      if (!fn) return false;
      fn();
      return true;
    },
    fx: {
      addHorizonGlow,
      addLampGlowCones,
      addWaterGlints,
      addBirds,
      addBlinkingBeacons,
      addWetRoadSheen,
      addFloatingParticles,
    },
  };
})();
