(() => {
  "use strict";
  window.KRAZON_MAPS.register("downtown", () => {
    const { roadTop, walkTop, hy } = Xt();
    const { addHorizonGlow, addLampGlowCones, addBlinkingBeacons, addWetRoadSheen } = window.KRAZON_MAPS.fx;

    Zt("dusk", "rgba(230,150,140,0.6)");

    // Layer 1: Distant dusk skyline with spires & cranes
    const a = Bt.x * Ot * 0.05, i = 66 * Gt;
    for (let t = Math.floor((a - 100) / i); t <= Math.ceil((a + Dt + 100) / i); t++) {
      const ex = t * i - a, bh = (130 + 220 * r(t + 3)) * Gt, bw = i * (0.72 + 0.28 * r(t)), topY = hy + 30 * Gt - bh;
      Lt.fillStyle = "#3B3455";
      Lt.fillRect(ex, topY, bw, bh);
      if (r(t + 9) < 0.38) {
        Lt.fillStyle = "#2E2945";
        Lt.fillRect(ex + bw * 0.45, topY - 28 * Gt, 2 * Gt, 28 * Gt);
      }
      Lt.fillStyle = "rgba(255,214,140,0.6)";
      for (let wy = topY + 8 * Gt; wy < hy + 20 * Gt; wy += 9 * Gt) {
        for (let wx = ex + 5 * Gt; wx < ex + bw - 5 * Gt; wx += 8 * Gt) {
          if (r(31 * t + 0.7 * wx + wy) < 0.22) Lt.fillRect(wx, wy, 3 * Gt, 4 * Gt);
        }
      }
    }

    // Layer 2: Mid-far silhouette blocks for depth
    const midSc = Bt.x * Ot * 0.18, midW = 110 * Gt;
    for (let t = Math.floor((midSc - 120) / midW); t <= Math.ceil((midSc + Dt + 120) / midW); t++) {
      const ex = t * midW - midSc, bh = (110 + 130 * r(t + 17)) * Gt;
      Lt.fillStyle = "#2D2742";
      Lt.fillRect(ex, walkTop - bh, midW * 0.88, bh);
      Lt.fillStyle = "rgba(255,205,130,0.28)";
      for (let wy = walkTop - bh + 12 * Gt; wy < walkTop - 20 * Gt; wy += 16 * Gt) {
        Lt.fillRect(ex + 10 * Gt, wy, midW * 0.65, 3 * Gt);
      }
    }

    // Layer 3: Avenue buildings with rooftop water towers, neon signs & glowing storefronts
    const l = Bt.x * Ot * 0.45, n = 230 * Gt, hY = walkTop;
    const palette = ["#9ED2C0", "#F2B3A6", "#F3D98B", "#A9C8E8", "#C7B5DE", "#F4C7A1"];
    for (let t = Math.floor((l - n) / n); t <= Math.ceil((l + Dt + n) / n); t++) {
      const ex = t * n - l, bw = 0.92 * n, bh = (190 + 95 * r(t + 7)) * Gt, topY = hY - bh;
      const col = palette[r(t + 1) * palette.length | 0];
      Lt.fillStyle = col;
      Lt.beginPath(); Lt.moveTo(ex, hY); Lt.lineTo(ex, topY + 26 * Gt); Lt.quadraticCurveTo(ex, topY, ex + 26 * Gt, topY); Lt.lineTo(ex + bw, topY); Lt.lineTo(ex + bw, hY); Lt.fill();

      // Rooftop water tower or billboard
      if (r(t + 14) < 0.45) {
        Lt.fillStyle = "#3A3248"; Lt.fillRect(ex + 22 * Gt, topY - 14 * Gt, 26 * Gt, 14 * Gt);
      } else if (r(t + 14) > 0.72) {
        Lt.fillStyle = "#181A24"; Lt.fillRect(ex + 28 * Gt, topY - 30 * Gt, 84 * Gt, 24 * Gt);
        Lt.strokeStyle = "#E11D2A"; Lt.lineWidth = 1.6 * Gt; Lt.strokeRect(ex + 28 * Gt, topY - 30 * Gt, 84 * Gt, 24 * Gt);
        Lt.fillStyle = "#FFFFFF"; Lt.font = `800 ${10 * Gt}px ${y}`; Lt.textAlign = "center"; Lt.textBaseline = "middle";
        Lt.fillText(t % 2 === 0 ? "KRAZON" : "SPORT", ex + 70 * Gt, topY - 18 * Gt);
      }

      const cx = ex + bw * (0.35 + 0.3 * r(t + 2));
      Lt.fillStyle = f(col, "#ffffff", 0.25);
      Lt.beginPath(); Lt.moveTo(cx - 14 * Gt, topY); Lt.lineTo(cx - 14 * Gt, topY - 40 * Gt); Lt.quadraticCurveTo(cx, topY - 58 * Gt, cx + 14 * Gt, topY - 40 * Gt); Lt.lineTo(cx + 14 * Gt, topY); Lt.fill();

      for (let k = 0; k < 3; k++) {
        const ly = topY + (40 + 55 * k) * Gt;
        if (ly > hY - 30 * Gt) break;
        Lt.fillStyle = f(col, "#ffffff", 0.4); Lt.fillRect(ex, ly, bw, 5 * Gt);
        Lt.fillStyle = "rgba(60,30,50,0.25)"; Lt.fillRect(ex, ly + 5 * Gt, bw, 6 * Gt);
      }
      for (let row = 0; row < 3; row++) {
        for (let colI = 0; colI < 6; colI++) {
          const wx = ex + 18 * Gt + colI * (bw - 30 * Gt) / 6, wy = topY + (20 + 55 * row) * Gt;
          if (wy > hY - 40 * Gt) continue;
          Lt.fillStyle = r(13 * t + 7 * row + colI) < 0.48 ? "#FFD98A" : "rgba(40,40,70,0.55)";
          Me(wx, wy, 16 * Gt, 18 * Gt, 3 * Gt); Lt.fill();
        }
      }

      if (r(t + 11) < 0.5) {
        Lt.strokeStyle = f(col, "#000000", 0.25); Lt.lineWidth = 3 * Gt;
        Lt.beginPath(); Lt.arc(cx, topY - 22 * Gt, 7 * Gt, 0, 7); Lt.stroke();
      }

      if (r(t + 19) < 0.45) {
        const sx = ex + bw - 26 * Gt;
        Lt.fillStyle = "#2B2333"; Me(sx, topY + 20 * Gt, 14 * Gt, 70 * Gt, 4 * Gt); Lt.fill();
        Lt.strokeStyle = r(t) < 0.5 ? "#FF4D58" : "#7FE3D2";
        Lt.lineWidth = 2 * Gt; Lt.shadowColor = Lt.strokeStyle; Lt.shadowBlur = 9 * Gt;
        for (let k = 0; k < 5; k++) {
          Lt.beginPath(); Lt.moveTo(sx + 4 * Gt, topY + (28 + 12 * k) * Gt); Lt.lineTo(sx + 10 * Gt, topY + (28 + 12 * k) * Gt); Lt.stroke();
        }
        Lt.shadowBlur = 0;
      }

      // Storefront awning + glowing window + festoon lights
      Lt.fillStyle = r(t + 5) < 0.5 ? "#1E7470" : "#DE4B3C";
      Lt.fillRect(ex + 20 * Gt, hY - 34 * Gt, 0.44 * bw, 8 * Gt);
      Lt.fillStyle = "rgba(255,220,145,0.32)";
      Lt.fillRect(ex + 24 * Gt, hY - 26 * Gt, 0.36 * bw, 22 * Gt);
      Lt.fillStyle = "rgba(30,20,30,0.35)";
      Lt.fillRect(ex + 20 * Gt, hY - 26 * Gt, 0.44 * bw, 26 * Gt);
    }

    // Illuminated glass bus shelters + street trees + traffic lights
    const busSc = Bt.x * Ot * 0.65, busGap = 520 * Gt;
    for (let idx = Math.floor((busSc - 120) / busGap); idx <= Math.ceil((busSc + Dt + 120) / busGap); idx++) {
      const bx = idx * busGap - busSc + 80 * Gt;
      if (r(idx + 2.8) >= 0.45) {
        Lt.fillStyle = "rgba(120,210,255,0.18)"; Lt.fillRect(bx, walkTop - 28 * Gt, 46 * Gt, 26 * Gt);
        Lt.fillStyle = "#2A2E3A"; Lt.fillRect(bx - 2 * Gt, walkTop - 30 * Gt, 50 * Gt, 3 * Gt);
        Lt.fillRect(bx, walkTop - 28 * Gt, 3 * Gt, 28 * Gt); Lt.fillRect(bx + 43 * Gt, walkTop - 28 * Gt, 3 * Gt, 28 * Gt);
        Lt.fillStyle = "#FF2A38"; Lt.fillRect(bx + 4 * Gt, walkTop - 24 * Gt, 10 * Gt, 16 * Gt);
      } else {
        // Traffic signal pole
        Lt.fillStyle = "#222630"; Lt.fillRect(bx, walkTop - 76 * Gt, 4 * Gt, 76 * Gt);
        Lt.fillRect(bx, walkTop - 76 * Gt, 22 * Gt, 4 * Gt);
        Lt.fillStyle = "#14161C"; Me(bx + 16 * Gt, walkTop - 74 * Gt, 10 * Gt, 24 * Gt, 2 * Gt); Lt.fill();
        const phase = Math.floor((Bt.t * 0.35 + idx) % 3);
        Lt.fillStyle = phase === 0 ? "#FF2A38" : "rgba(90,20,25,0.4)"; Lt.beginPath(); Lt.arc(bx + 21 * Gt, walkTop - 69 * Gt, 2.5 * Gt, 0, 7); Lt.fill();
        Lt.fillStyle = phase === 1 ? "#FFB800" : "rgba(90,70,20,0.4)"; Lt.beginPath(); Lt.arc(bx + 21 * Gt, walkTop - 62 * Gt, 2.5 * Gt, 0, 7); Lt.fill();
        Lt.fillStyle = phase === 2 ? "#3DDC84" : "rgba(20,90,45,0.4)"; Lt.beginPath(); Lt.arc(bx + 21 * Gt, walkTop - 55 * Gt, 2.5 * Gt, 0, 7); Lt.fill();
      }
    }

    te(walkTop, roadTop, "#C9BFB4");
    Se(walkTop, roadTop, 26, false);
    le(walkTop, roadTop);

    addHorizonGlow(hy, 64 * Gt, "255,145,105", 0.22);
    addBlinkingBeacons(0.05, 160 * Gt, (idx) => hy - (75 + r(idx * 2.3) * 110) * Gt, "#FF3B30");
    addLampGlowCones(walkTop, roadTop, 26, 170, "255,214,150", 0.19);
    addWetRoadSheen(roadTop, 26 * Gt, "255,190,130", 0.14);
  });
})();
