(() => {
  "use strict";
  window.KRAZON_MAPS.register("doku", () => {
    const { roadTop, walkTop, hy } = Xt();
    const { addHorizonGlow, addLampGlowCones, addWaterGlints, addBlinkingBeacons, addWetRoadSheen, addFloatingParticles } = window.KRAZON_MAPS.fx;

    Lt.drawImage(ge("doku", [[0, "#1E1036"], [0.4, "#3F2170"], [0.75, "#7A3F9E"], [1, "#C86FB8"]], "rgba(255,150,210,0.3)"), 0, 0, Dt, 0.62 * Wt);
    Nt();

    // Sweeping synthwave sky searchlights
    for (let b = 0; b < 3; b++) {
      const bx = (0.2 + 0.3 * b) * Dt, ang = Math.sin(Bt.t * (0.45 + 0.12 * b) + b * 2.1) * 0.32;
      Lt.save(); Lt.translate(bx, hy); Lt.rotate(ang);
      const sg = Lt.createLinearGradient(0, 0, 0, -hy * 0.95);
      sg.addColorStop(0, b === 1 ? "rgba(92,242,255,0.18)" : "rgba(255,85,196,0.18)");
      sg.addColorStop(1, "rgba(255,85,196,0)");
      Lt.fillStyle = sg;
      Lt.beginPath(); Lt.moveTo(-8 * Gt, 0); Lt.lineTo(-44 * Gt, -hy * 0.95); Lt.lineTo(44 * Gt, -hy * 0.95); Lt.lineTo(8 * Gt, 0); Lt.closePath(); Lt.fill();
      Lt.restore();
    }

    // Neon moon
    const a = 0.78 * Dt - Bt.x * Ot * 0.004 % (2 * Dt), i = 0.32 * hy;
    const l = Lt.createRadialGradient(a, i, 0, a, i, 95 * Gt);
    l.addColorStop(0, "rgba(255,236,250,0.38)"); l.addColorStop(1, "rgba(255,200,240,0)");
    Lt.fillStyle = l; Lt.fillRect(a - 95 * Gt, i - 95 * Gt, 190 * Gt, 190 * Gt);
    Lt.fillStyle = "#F6E9F5"; Lt.beginPath(); Lt.arc(a, i, 34 * Gt, 0, 7); Lt.fill();
    Lt.fillStyle = "rgba(200,170,220,0.35)"; Lt.beginPath(); Lt.arc(a - 10 * Gt, i - 6 * Gt, 7 * Gt, 0, 7); Lt.arc(a + 12 * Gt, i + 9 * Gt, 5 * Gt, 0, 7); Lt.fill();

    // Cyber volcano/reactor
    const n = Bt.x * Ot * 0.025, h = 2600 * Gt;
    for (let t = Math.floor((n - 600 * Gt) / h); t <= Math.ceil((n + Dt + 600 * Gt) / h); t++) {
      he(t * h - n + 0.3 * Dt, hy - 20 * Gt, 0.85 * Gt);
    }

    // Far cyber skyscrapers + holographic sky billboards
    const c = Bt.x * Ot * 0.07, d = 62 * Gt;
    for (let t = Math.floor((c - 100 * Gt) / d); t <= Math.ceil((c + Dt + 100 * Gt) / d); t++) {
      const ex = t * d - c, sH = (60 + 135 * r(t + 3)) * Gt, bw = d * (0.72 + 0.28 * r(t)), topY = hy + 10 * Gt - sH;
      Lt.fillStyle = "#3A2360"; Lt.fillRect(ex, topY, bw, sH);
      if (r(t + 6) < 0.24) {
        Lt.beginPath(); Lt.moveTo(ex + 0.2 * bw, topY); Lt.lineTo(ex + 0.5 * bw, topY - 50 * Gt); Lt.lineTo(ex + 0.8 * bw, topY); Lt.fill();
        Lt.fillRect(ex + 0.48 * bw, topY - 82 * Gt, 2 * Gt, 34 * Gt);
      }
      if (t % 9 === 0) {
        // Floating holographic neon sign above tower
        const holoY = topY - 34 * Gt + Math.sin(Bt.t * 2 + t) * 2.5 * Gt;
        Lt.fillStyle = "rgba(92,242,255,0.16)"; Me(ex - 10 * Gt, holoY, 64 * Gt, 20 * Gt, 4 * Gt); Lt.fill();
        Lt.strokeStyle = "rgba(92,242,255,0.72)"; Lt.lineWidth = 1.4 * Gt; Lt.stroke();
        Lt.fillStyle = "#7CF5FF"; Lt.font = `800 ${8.5 * Gt}px ${y}`; Lt.textAlign = "center"; Lt.textBaseline = "middle";
        Lt.fillText(t % 18 === 0 ? "TURBO" : "KRAZON", ex + 22 * Gt, holoY + 10 * Gt);
      }
      Lt.fillStyle = "rgba(255,212,107,0.72)";
      for (let wy = topY + 8 * Gt; wy < hy; wy += 10 * Gt) {
        for (let wx = ex + 5 * Gt; wx < ex + bw - 5 * Gt; wx += 9 * Gt) {
          if (r(31 * t + 0.7 * wx + wy) < 0.2) Lt.fillRect(wx, wy, 3 * Gt, 4 * Gt);
        }
      }
    }

    // DOKU CITY airship
    const blimpSpan = Dt + 400 * Gt;
    const bx = ((0.3 * Dt + 9 * Bt.t * Gt - Bt.x * Ot * 0.012) % blimpSpan + blimpSpan) % blimpSpan - 200 * Gt;
    const by = 0.3 * hy + 4 * Math.sin(0.4 * Bt.t) * Gt;
    Lt.save(); Lt.translate(bx, by); Lt.scale(1.1 * Gt, 1.1 * Gt);
    Lt.fillStyle = "#C9C3D9"; Lt.beginPath(); Lt.ellipse(0, 0, 64, 19, 0, 0, 7); Lt.fill();
    Lt.fillStyle = "rgba(70,40,110,0.35)"; Lt.beginPath(); Lt.ellipse(0, 6, 60, 12, 0, 0, Math.PI); Lt.fill();
    Lt.fillStyle = "#ECE7F6"; Lt.beginPath(); Lt.ellipse(-6, -7, 44, 6, 0, 0, 7); Lt.fill();
    Lt.fillStyle = "#A89CC2";
    Lt.beginPath(); Lt.moveTo(-50, -4); Lt.lineTo(-72, -20); Lt.lineTo(-66, -2); Lt.closePath(); Lt.fill();
    Lt.beginPath(); Lt.moveTo(-50, 4); Lt.lineTo(-72, 18); Lt.lineTo(-66, 2); Lt.closePath(); Lt.fill();
    Lt.fillStyle = "#4A3468"; Me(-12, 17, 24, 7, 3); Lt.fill();
    Lt.fillStyle = "#FFE08A"; for (let k = 0; k < 4; k++) Lt.fillRect(5 * k - 9, 19, 3, 2.5);
    Lt.fillStyle = "#3A2457"; Me(-30, -6, 60, 12, 5); Lt.fill();
    Lt.fillStyle = "#FF7FD0"; Lt.font = `800 9px ${y}`; Lt.textAlign = "center"; Lt.textBaseline = "middle";
    Lt.fillText("DOKU CITY", 0, 0.5);
    Lt.restore();

    // Cyber bay water
    let p = Lt.createLinearGradient(0, hy + 8 * Gt, 0, walkTop);
    p.addColorStop(0, "#4B2D7E"); p.addColorStop(1, "#2A1A4E");
    Lt.fillStyle = p; Lt.fillRect(0, hy + 8 * Gt, Dt, walkTop - hy - 8 * Gt);
    for (let t = 0; t < 36; t++) {
      const ex = ((r(t) * Dt * 1.4 - Bt.x * Ot * 0.1 * (0.6 + r(t + 1))) % Dt + Dt) % Dt;
      const ey = hy + 12 * Gt + r(t + 3) * (walkTop - hy - 14 * Gt);
      const al = 0.25 + 0.2 * Math.sin(1.6 * Bt.t + t);
      Lt.fillStyle = `rgba(255,${r(t + 5) < 0.4 ? 130 : 210},${r(t + 5) < 0.4 ? 220 : 120},${al.toFixed(3)})`;
      Lt.fillRect(ex, ey, (10 + 24 * r(t + 7)) * Gt, 1.6 * Gt);
    }

    // Suspension bridge
    const g = Bt.x * Ot * 0.12, k = 1500 * Gt;
    for (let t = Math.floor((g - 400 * Gt) / k); t <= Math.ceil((g + Dt + 400 * Gt) / k); t++) {
      ce(t * k - g + 500 * Gt, hy + 14 * Gt, 0.9 * Gt);
    }

    // Elevated high-speed monorail track + sleek neon train
    const monoY = hy - 12 * Gt;
    Lt.fillStyle = "#21123B"; Lt.fillRect(0, monoY, Dt, 6 * Gt);
    Lt.fillStyle = "rgba(92,242,255,0.5)"; Lt.fillRect(0, monoY + 1 * Gt, Dt, 1.5 * Gt);
    const monoPylSc = Bt.x * Ot * 0.15;
    for (let iP = Math.floor((monoPylSc - 100) / (180 * Gt)); iP <= Math.ceil((monoPylSc + Dt + 100) / (180 * Gt)); iP++) {
      Lt.fillStyle = "#261545"; Lt.fillRect(iP * 180 * Gt - monoPylSc, monoY + 6 * Gt, 7 * Gt, 26 * Gt);
    }
    const trainSpan = Dt + 420 * Gt;
    const trainX = ((Bt.t * 155 * Gt - Bt.x * Ot * 0.08) % trainSpan + trainSpan) % trainSpan - 210 * Gt;
    Lt.fillStyle = "#3E2668"; Me(trainX, monoY - 11 * Gt, 130 * Gt, 11 * Gt, 4 * Gt); Lt.fill();
    Lt.fillStyle = "#FF4FD8"; Lt.fillRect(trainX + 6 * Gt, monoY - 2 * Gt, 118 * Gt, 1.5 * Gt);
    Lt.fillStyle = "#7CF5FF"; for (let w = 0; w < 6; w++) Lt.fillRect(trainX + (12 + w * 18) * Gt, monoY - 8 * Gt, 12 * Gt, 4 * Gt);

    // Boulevard buildings & cinema marquees
    const u = Bt.x * Ot * 0.45, m = 250 * Gt;
    for (let t = Math.floor((u - m) / m); t <= Math.ceil((u + Dt + m) / m); t++) {
      const ex = t * m - u, bw = 0.94 * m, bh = (150 + 80 * r(t + 7)) * Gt, tp = (t % 5 + 5) % 5;
      if (tp !== 3) {
        if (tp === 1) pe(ex, walkTop, bw, Math.max(bh, 220 * Gt), t);
        else ye(ex, walkTop, bw, bh, t);
      } else {
        Lt.fillStyle = "#2E2050"; Lt.fillRect(ex - 4 * Gt, walkTop - 26 * Gt, m + 8 * Gt, 26 * Gt);
        Lt.fillStyle = "#1C1430"; Lt.fillRect(ex - 4 * Gt, walkTop - 30 * Gt, m + 8 * Gt, 4 * Gt);
        for (let idx = 0; idx <= 12; idx++) Lt.fillRect(ex + idx * m / 12 - 1.5 * Gt, walkTop - 30 * Gt, 3 * Gt, 30 * Gt);
      }
    }

    Lt.fillStyle = "rgba(255,85,196,0.5)"; Lt.fillRect(0, walkTop - 2 * Gt, Dt, 2 * Gt);
    te(walkTop, roadTop, "#6E5D8A");
    Lt.fillStyle = "#4A3A66"; Lt.fillRect(0, roadTop - 4 * Gt, Dt, 4 * Gt);

    const v = 26, w0 = Math.floor((Bt.x - Ut / Vt - 6) / v), w1 = Math.ceil((Bt.x + (Dt - Ut) / Vt + 6) / v);
    for (let idx = w0; idx <= w1; idx++) fe(_t(idx * v + 3), s(walkTop, roadTop, 0.3));

    addHorizonGlow(hy, 64 * Gt, "255,115,210", 0.22);
    addWaterGlints(hy + 10 * Gt, walkTop - 8 * Gt, "255,140,230", 22, 0.09);
    addBlinkingBeacons(0.07, 160 * Gt, (idx) => hy - (65 + r(idx * 2.1) * 95) * Gt, "#FF55C4");
    addBlinkingBeacons(0.12, 260 * Gt, (idx) => walkTop - (165 + r(idx * 3.1) * 75) * Gt, "#38E8FF");
    addLampGlowCones(walkTop, roadTop, 26, 170, "255,190,235", 0.2);
    addWetRoadSheen(roadTop, 26 * Gt, "255,120,220", 0.13);
    addFloatingParticles(18, hy + 10 * Gt, walkTop, "255,150,230", 12);
  });
})();
