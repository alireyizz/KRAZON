(() => {
  "use strict";
  window.KRAZON_MAPS.register("highway", () => {
    const { roadTop, walkTop, hy } = Xt();
    const { addHorizonGlow, addLampGlowCones, addBlinkingBeacons, addWetRoadSheen } = window.KRAZON_MAPS.fx;

    Zt("night");

    // Warm city light-dome on horizon
    const domG = Lt.createLinearGradient(0, hy - 70 * Gt, 0, hy + 30 * Gt);
    domG.addColorStop(0, "rgba(255,170,110,0)");
    domG.addColorStop(1, "rgba(255,170,110,0.28)");
    Lt.fillStyle = domG;
    Lt.fillRect(0, hy - 70 * Gt, Dt, 100 * Gt);

    // Distant night skyline
    const i = Bt.x * Ot * 0.04, l = 54 * Gt;
    for (let t = Math.floor((i - 100) / l); t <= Math.ceil((i + Dt + 100) / l); t++) {
      const ex = t * l - i, bh = (60 + 165 * r(t + 3)) * Gt;
      Lt.fillStyle = "#141A2E";
      Lt.fillRect(ex, hy + 40 * Gt - bh, 0.85 * l, bh);
      Lt.fillStyle = "rgba(255,220,150,0.62)";
      for (let wy = hy + 40 * Gt - bh + 6 * Gt; wy < hy + 34 * Gt; wy += 8 * Gt) {
        for (let wx = ex + 4 * Gt; wx < ex + 0.85 * l - 4 * Gt; wx += 7 * Gt) {
          if (r(17 * t + 0.3 * wx + 0.7 * wy) < 0.13) Lt.fillRect(wx, wy, 2 * Gt, 3 * Gt);
        }
      }
    }

    Lt.fillStyle = "#1C2236";
    Lt.fillRect(0, hy + 40 * Gt, Dt, walkTop - hy - 40 * Gt);

    // Midground highway overpasses
    const n = Bt.x * Ot * 0.55, h = 520 * Gt;
    for (let t = Math.floor((n - h) / h); t <= Math.ceil((n + Dt + h) / h); t++) {
      if (r(t + 41) < 0.4) continue;
      const ex = t * h - n;
      Lt.fillStyle = "#2A3046"; Lt.fillRect(ex, hy - 10 * Gt, 0.7 * h, 28 * Gt);
      Lt.fillStyle = "#343B55"; Lt.fillRect(ex, hy - 10 * Gt, 0.7 * h, 6 * Gt);
      for (const p of [0.1, 0.55]) {
        Lt.fillStyle = "#262C42";
        Lt.fillRect(ex + 0.7 * h * p, hy + 18 * Gt, 22 * Gt, walkTop - hy - 18 * Gt);
      }
    }

    // Overhead gantries: directional signs + LED matrix boards + radar arches
    const gScroll = Bt.x * Ot * 0.55, gGap = 760 * Gt;
    const gSigns = [
      ["MƏRKƏZ  4 km", "SAHİL  12 km"],
      ["BAKI  EXIT 7", "OTOYOL  M1"],
      ["LİMAN  6 km", "HAVA LİMANI"],
    ];
    for (let idx = Math.floor((gScroll - 220) / gGap); idx <= Math.ceil((gScroll + Dt + 220) / gGap); idx++) {
      const gx = idx * gGap - gScroll, ay = walkTop - 165 * Gt;
      Lt.fillStyle = "#2A2E38";
      Lt.fillRect(gx, ay, 8 * Gt, walkTop - ay);
      Lt.fillRect(gx, ay, 206 * Gt, 8 * Gt);

      if (idx % 3 === 0) {
        const sg = gSigns[Math.abs(idx) % gSigns.length];
        Lt.fillStyle = "#0F5E38"; Me(gx + 26 * Gt, ay - 20 * Gt, 150 * Gt, 42 * Gt, 4 * Gt); Lt.fill();
        Lt.strokeStyle = "#E8ECEF"; Lt.lineWidth = 1.8 * Gt; Lt.stroke();
        Lt.fillStyle = "rgba(255,244,200,0.22)"; Lt.fillRect(gx + 40 * Gt, ay - 24 * Gt, 120 * Gt, 4 * Gt);
        Lt.fillStyle = "#FFFFFF"; Lt.font = `800 ${10.5 * Gt}px ${y}`; Lt.textAlign = "center"; Lt.textBaseline = "middle";
        Lt.fillText(sg[0], gx + 101 * Gt, ay - 5 * Gt);
        Lt.fillStyle = "#FFE066"; Lt.font = `700 ${9 * Gt}px ${y}`;
        Lt.fillText(sg[1], gx + 101 * Gt, ay + 11 * Gt);
      } else if (idx % 3 === 1) {
        Lt.fillStyle = "#111318"; Me(gx + 24 * Gt, ay - 20 * Gt, 154 * Gt, 42 * Gt, 4 * Gt); Lt.fill();
        Lt.strokeStyle = "#3B404E"; Lt.lineWidth = 1.8 * Gt; Lt.stroke();
        const ledPulse = 0.72 + 0.28 * Math.sin(Bt.t * 4.5 + idx);
        Lt.fillStyle = `rgba(255,178,40,${ledPulse.toFixed(2)})`; Lt.font = `800 ${9.5 * Gt}px ${y}`; Lt.textAlign = "center"; Lt.textBaseline = "middle";
        Lt.fillText("DİKKAT · ISLAK ZEMİN", gx + 101 * Gt, ay - 5 * Gt);
        Lt.fillStyle = `rgba(255,59,71,${ledPulse.toFixed(2)})`; Lt.font = `800 ${8.5 * Gt}px ${y}`;
        Lt.fillText("TAM GAZ SERBEST", gx + 101 * Gt, ay + 11 * Gt);
      } else {
        // Toll / speed camera gantry with sensor LEDs
        Lt.fillStyle = "#20242E"; Me(gx + 20 * Gt, ay - 14 * Gt, 162 * Gt, 28 * Gt, 4 * Gt); Lt.fill();
        for (let cam = 0; cam < 3; cam++) {
          const cx = gx + (45 + cam * 55) * Gt;
          Lt.fillStyle = "#111318"; Lt.fillRect(cx, ay - 8 * Gt, 14 * Gt, 16 * Gt);
          Lt.fillStyle = Math.sin(Bt.t * 6 + cam * 2) > 0.7 ? "#FF2A38" : "#3DDC84";
          Lt.beginPath(); Lt.arc(cx + 7 * Gt, ay, 2.5 * Gt, 0, 7); Lt.fill();
        }
      }
    }

    // Concrete jersey barrier + joints + red/amber reflectors + chevron boards
    Lt.fillStyle = "#5A5C66"; Lt.fillRect(0, walkTop - 14 * Gt, Dt, 20 * Gt);
    Lt.fillStyle = "#6E707A"; Lt.fillRect(0, walkTop - 14 * Gt, Dt, 4 * Gt);
    Lt.fillStyle = "rgba(0,0,0,0.25)";
    const c = 3 * Vt;
    for (let x = (_t(0) % c + c) % c - c; x < Dt; x += c) Lt.fillRect(x, walkTop - 14 * Gt, 2, 20 * Gt);

    const rfScroll = Bt.x * Ot * 0.85, rfGap = 28 * Gt;
    for (let idx = Math.floor(rfScroll / rfGap); idx <= Math.ceil((rfScroll + Dt) / rfGap); idx++) {
      Lt.fillStyle = idx % 2 === 0 ? "#FF3B30" : "#FFD166";
      Lt.fillRect(idx * rfGap - rfScroll, walkTop - 8 * Gt, 5 * Gt, 3 * Gt);
      if (idx % 12 === 0) {
        // Roadside chevron sign
        const sx = idx * rfGap - rfScroll;
        Lt.fillStyle = "#E11D2A"; Lt.fillRect(sx - 6 * Gt, walkTop - 32 * Gt, 14 * Gt, 18 * Gt);
        Lt.strokeStyle = "#FFFFFF"; Lt.lineWidth = 2 * Gt;
        Lt.beginPath(); Lt.moveTo(sx - 2 * Gt, walkTop - 28 * Gt); Lt.lineTo(sx + 4 * Gt, walkTop - 23 * Gt); Lt.lineTo(sx - 2 * Gt, walkTop - 18 * Gt); Lt.stroke();
      }
    }

    te(walkTop + 6 * Gt, roadTop, "#45464E");
    Se(walkTop, roadTop, 46, true);

    addHorizonGlow(hy, 60 * Gt, "255,165,100", 0.22);
    addBlinkingBeacons(0.04, 210 * Gt, (idx) => hy - (60 + r(idx * 3.1) * 70) * Gt, "#FF3B30");
    addLampGlowCones(walkTop, roadTop, 46, 250, "255,214,150", 0.22);
    addWetRoadSheen(roadTop, 28 * Gt, "255,215,155", 0.14);
  });
})();
