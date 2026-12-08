(() => {
  "use strict";
  window.KRAZON_MAPS.register("docks", () => {
    const { roadTop, walkTop, wallTop, hy } = Xt();
    const { addHorizonGlow, addLampGlowCones, addWaterGlints, addBlinkingBeacons, addWetRoadSheen } = window.KRAZON_MAPS.fx;

    Lt.drawImage(ge("docks", [[0, "#04060B"], [0.55, "#0B111C"], [1, "#2A2630"]], "rgba(255,150,70,0.25)"), 0, 0, Dt, 0.62 * Wt);
    Nt();

    // Distant harbor shoreline lights
    const i = Bt.x * Ot * 0.03;
    Lt.fillStyle = "#0B0E15";
    Lt.fillRect(0, hy - 6 * Gt, Dt, 12 * Gt);
    for (let t = Math.floor(i / (14 * Gt)) - 2; t < (i + Dt) / (14 * Gt) + 2; t++) {
      if (r(t + 0.3) < 0.55) continue;
      const ex = 14 * t * Gt - i;
      Lt.fillStyle = r(t) < 0.3 ? "rgba(255,90,60,0.8)" : "rgba(255,214,150,0.75)";
      Lt.fillRect(ex, hy - 4 * Gt - 6 * r(t + 2) * Gt, 2 * Gt, 2 * Gt);
    }

    // Harbor water
    const seaBot = hy + 0.075 * Wt;
    let n = Lt.createLinearGradient(0, hy, 0, seaBot);
    n.addColorStop(0, "#0C121C");
    n.addColorStop(1, "#070A10");
    Lt.fillStyle = n;
    Lt.fillRect(0, hy + 6 * Gt, Dt, seaBot - hy);

    for (let t = 0; t < 44; t++) {
      const ex = ((r(t) * Dt * 1.4 - Bt.x * Ot * 0.05 * (0.6 + r(t + 1))) % Dt + Dt) % Dt;
      const ey = hy + 8 * Gt + r(t + 3) * (seaBot - hy - 10 * Gt);
      const al = 0.25 + 0.25 * Math.sin(1.8 * Bt.t + t);
      Lt.fillStyle = `rgba(255,190,120,${al.toFixed(3)})`;
      Lt.fillRect(ex, ey, (6 + 20 * r(t + 5)) * Gt, 1.2 * Gt);
    }

    // Cargo ships & tugboats on horizon
    const shipSc = Bt.x * Ot * 0.04, shipGap = 900 * Gt;
    for (let idx = Math.floor((shipSc - 300) / shipGap); idx <= Math.ceil((shipSc + Dt + 300) / shipGap); idx++) {
      if (r(idx + 8.3) < 0.35) continue;
      const sx = idx * shipGap - shipSc + 160 * Gt, sy = hy + 6 * Gt;
      Lt.fillStyle = "#0D121B";
      Lt.fillRect(sx, sy - 13 * Gt, 155 * Gt, 13 * Gt);
      Lt.fillRect(sx + 112 * Gt, sy - 32 * Gt, 26 * Gt, 19 * Gt);
      Lt.fillStyle = "#2A364F"; Lt.fillRect(sx + 16 * Gt, sy - 20 * Gt, 24 * Gt, 7 * Gt);
      Lt.fillStyle = "#6E3428"; Lt.fillRect(sx + 44 * Gt, sy - 22 * Gt, 26 * Gt, 9 * Gt);
      Lt.fillStyle = "#2B585C"; Lt.fillRect(sx + 74 * Gt, sy - 19 * Gt, 24 * Gt, 6 * Gt);
      Lt.fillStyle = "rgba(255,214,130,0.88)"; Lt.fillRect(sx + 118 * Gt, sy - 26 * Gt, 14 * Gt, 3 * Gt);
      Lt.fillStyle = "#E11D2A"; Lt.fillRect(sx + 6 * Gt, sy - 14.5 * Gt, 145 * Gt, 2 * Gt);
      Lt.fillStyle = "#FF3B30"; Lt.beginPath(); Lt.arc(sx + 125 * Gt, sy - 35 * Gt, 2 * Gt, 0, 7); Lt.fill();
    }

    // Giant port gantry cranes with swaying suspended containers
    const h = Bt.x * Ot * 0.16, c = 520 * Gt;
    for (let t = Math.floor((h - c) / c); t <= Math.ceil((h + Dt + c) / c); t++) {
      if (r(t + 51) >= 0.22) {
        const kx = t * c - h + 160 * r(t + 52) * Gt;
        const sc = Gt * (0.9 + 0.25 * r(t + 53));
        ke(kx, seaBot + 4 * Gt, sc, t);
        // Hanging swaying container on crane cable
        const sway = Math.sin(Bt.t * 1.1 + t) * 5 * sc;
        const loadX = kx + 145 * sc + sway;
        const loadY = seaBot + 4 * Gt - 130 * sc;
        Lt.strokeStyle = "rgba(20,24,34,0.85)"; Lt.lineWidth = 1.5;
        Lt.beginPath(); Lt.moveTo(kx + 145 * sc, seaBot + 4 * Gt - 246 * sc); Lt.lineTo(loadX, loadY); Lt.stroke();
        Lt.fillStyle = "#C94B3A";
        Lt.fillRect(loadX - 24 * sc, loadY, 48 * sc, 16 * sc);
      }
    }

    n = Lt.createLinearGradient(0, seaBot, 0, wallTop);
    n.addColorStop(0, "#15171C");
    n.addColorStop(1, "#1D1F25");
    Lt.fillStyle = n;
    Lt.fillRect(0, seaBot, Dt, wallTop - seaBot + 2);

    // Corrugated port warehouses with illuminated loading bays + stacked containers
    const d = Bt.x * Ot * 0.5, f = 150 * Gt, p = 30 * Gt;
    for (let t = Math.floor((d - 400 * Gt) / f); t <= Math.ceil((d + Dt + 400 * Gt) / f); t++) {
      if (r(t + 61) < 0.16) continue;
      const ex = t * f - d;
      if (t % 7 === 0) {
        // Illuminated port warehouse
        Lt.fillStyle = "#1E222B"; Lt.fillRect(ex, walkTop - 96 * Gt, f * 1.1, 88 * Gt);
        Lt.fillStyle = "#2C313D"; Lt.fillRect(ex - 4 * Gt, walkTop - 102 * Gt, f * 1.1 + 8 * Gt, 8 * Gt);
        Lt.fillStyle = "rgba(255,214,130,0.28)"; Lt.fillRect(ex + 18 * Gt, walkTop - 52 * Gt, 44 * Gt, 44 * Gt);
        Lt.fillStyle = "#E11D2A"; Lt.fillRect(ex + 10 * Gt, walkTop - 84 * Gt, 60 * Gt, 4 * Gt);
      } else {
        const st = 1 + (4 * r(t + 62) | 0);
        for (let a = 0; a < st; a++) {
          me(ex + 8 * (r(7 * t + a) - 0.5) * Gt, walkTop - 8 * Gt - (a + 1) * p, 0.96 * f, p - 1, ue[r(5 * t + 11 * a) * ue.length | 0], 10 * t + a);
        }
      }
    }

    // Dock concrete curb & safety stripe
    Lt.fillStyle = "#26282E"; Lt.fillRect(0, walkTop - 8 * Gt, Dt, 8 * Gt);
    Lt.fillStyle = "#C9A232"; Lt.fillRect(0, walkTop - 8 * Gt, Dt, 2 * Gt);
    te(walkTop, roadTop, "#33353B");

    // Yellow/black harbor dock bollards
    const bScroll = Bt.x * Ot * 0.85, bGap = 110 * Gt;
    for (let idx = Math.floor(bScroll / bGap); idx <= Math.ceil((bScroll + Dt) / bGap); idx++) {
      const bx = idx * bGap - bScroll;
      Lt.fillStyle = "#D99B16"; Lt.fillRect(bx, walkTop - 11 * Gt, 5.5 * Gt, 11 * Gt);
      Lt.fillStyle = "#181A1F"; Lt.fillRect(bx, walkTop - 6.5 * Gt, 5.5 * Gt, 3 * Gt);
    }

    // High-mast dock floodlight towers
    for (const o of we(42, true, Te)) {
      const ay = s(walkTop, roadTop, 0.3), lx = o.x - 41 * Gt;
      Lt.fillStyle = "#1F2229"; Lt.fillRect(lx - 3 * Gt, o.y - 12 * Gt, 6 * Gt, ay - o.y + 12 * Gt);
      Lt.fillStyle = "#2A2E36"; Lt.fillRect(lx - 6 * Gt, o.y - 14 * Gt, 70 * Gt, 6 * Gt);
      Lt.fillStyle = "#F4F7FF";
      for (let k = 0; k < 3; k++) { Me(lx + (18 + 16 * k) * Gt, o.y - 9 * Gt, 12 * Gt, 5 * Gt, 2 * Gt); Lt.fill(); }
    }

    addHorizonGlow(hy, 50 * Gt, "255,150,70", 0.18);
    addWaterGlints(hy + 6 * Gt, seaBot - 2 * Gt, "255,205,135", 28, 0.05);
    addBlinkingBeacons(0.16, 260 * Gt, (idx) => hy - (110 + r(idx * 2.7) * 60) * Gt, "#FF453A");
    addLampGlowCones(walkTop, roadTop, 42, 250, "220,232,255", 0.22);
    addWetRoadSheen(roadTop, 26 * Gt, "210,225,255", 0.10);
  });
})();
