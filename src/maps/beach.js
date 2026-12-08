(() => {
  "use strict";
  window.KRAZON_MAPS.register("beach", () => {
    const { roadTop, walkTop, wallTop, hy } = Xt();
    const { addHorizonGlow, addWaterGlints, addBirds } = window.KRAZON_MAPS.fx;

    Zt("day", "rgba(255,214,170,0.55)");

    // Distant coastal mountains & headlands (2 parallax layers)
    ne(hy + 1 * Gt, 28 * Gt, Bt.x * Ot * 0.012, 5, "#9BBEC0", 18);
    ne(hy + 2 * Gt, 18 * Gt, Bt.x * Ot * 0.022, 11, "#7DA9AB", 14);

    // High-altitude parasailer / glider in sky
    const paraX = ((0.72 * Dt + Bt.t * 8 * Gt - Bt.x * Ot * 0.008) % (Dt + 240 * Gt) + (Dt + 240 * Gt)) % (Dt + 240 * Gt) - 120 * Gt;
    const paraY = hy * 0.42 + Math.sin(Bt.t * 0.9) * 5 * Gt;
    Lt.fillStyle = "#E11D2A";
    Lt.beginPath();
    Lt.arc(paraX, paraY, 13 * Gt, Math.PI, 0);
    Lt.fill();
    Lt.fillStyle = "#FFD166";
    Lt.beginPath();
    Lt.arc(paraX, paraY, 7 * Gt, Math.PI, 0);
    Lt.fill();
    Lt.strokeStyle = "rgba(40,50,65,0.45)";
    Lt.lineWidth = 1;
    Lt.beginPath();
    Lt.moveTo(paraX - 11 * Gt, paraY); Lt.lineTo(paraX, paraY + 14 * Gt);
    Lt.moveTo(paraX + 11 * Gt, paraY); Lt.lineTo(paraX, paraY + 14 * Gt);
    Lt.stroke();

    // Ocean gradient
    const seaBot = hy + 0.068 * Wt;
    let g = Lt.createLinearGradient(0, hy, 0, seaBot);
    g.addColorStop(0, "#85C7BE");
    g.addColorStop(0.25, "#3E9590");
    g.addColorStop(1, "#22686B");
    Lt.fillStyle = g;
    Lt.fillRect(0, hy, Dt, seaBot - hy + 2);

    // Sun glitter
    const sun = Ht.sun || { x: 0.22 * Dt };
    for (const t of Ht.glitter) {
      const ey = hy + 2 + t.dy * (seaBot - hy - 6);
      const sp = 10 * Gt + 75 * t.dy * Gt;
      const al = 0.35 + 0.35 * Math.sin(2.6 * Bt.t + t.ph);
      Lt.fillStyle = `rgba(255,238,195,${al.toFixed(3)})`;
      Lt.fillRect(sun.x + t.dx * sp, ey, t.w * Gt, Math.max(1, 1.6 * Gt));
    }

    // Detailed sailboats & yachts with wake trails
    const sailSc = Bt.x * Ot * 0.024, sailGap = 420 * Gt;
    for (let i = Math.floor((sailSc - 200) / sailGap); i <= Math.ceil((sailSc + Dt + 200) / sailGap); i++) {
      if (r(i + 4.2) < 0.38) continue;
      const sx = i * sailGap - sailSc + 120 * Gt;
      const sy = hy + 4 * Gt + Math.sin(Bt.t * 1.4 + i) * 0.8 * Gt;
      // Wake foam
      Lt.fillStyle = "rgba(255,255,255,0.35)";
      Lt.fillRect(sx - 24 * Gt, sy, 18 * Gt, 1.4 * Gt);
      // Main sail + jib
      Lt.fillStyle = "rgba(255,250,242,0.92)";
      Lt.beginPath(); Lt.moveTo(sx, sy - 2 * Gt); Lt.lineTo(sx + 2 * Gt, sy - 21 * Gt); Lt.lineTo(sx + 13 * Gt, sy - 3 * Gt); Lt.closePath(); Lt.fill();
      Lt.fillStyle = r(i + 1) < 0.5 ? "rgba(225,29,42,0.88)" : "rgba(255,184,0,0.88)";
      Lt.beginPath(); Lt.moveTo(sx - 1 * Gt, sy - 2 * Gt); Lt.lineTo(sx + 1 * Gt, sy - 15 * Gt); Lt.lineTo(sx - 7 * Gt, sy - 3 * Gt); Lt.closePath(); Lt.fill();
      Lt.fillStyle = "#2E3A4A";
      Lt.fillRect(sx - 8 * Gt, sy - 2 * Gt, 22 * Gt, 2.8 * Gt);
    }

    // Animated rolling wave foam + wet sand line
    Lt.fillStyle = "rgba(255,252,244,0.7)";
    Lt.beginPath();
    Lt.moveTo(0, seaBot + 3 * Gt);
    for (let x = 0; x <= Dt + 20; x += 16) Lt.lineTo(x, seaBot + 2 * Math.sin(0.025 * x + 1.8 * Bt.t) * Gt);
    Lt.lineTo(Dt, seaBot + 8 * Gt);
    Lt.lineTo(0, seaBot + 8 * Gt);
    Lt.fill();

    // Sand beach
    Lt.fillStyle = "#E7D3B0";
    Lt.beginPath();
    Lt.moveTo(0, seaBot + 4 * Gt);
    for (let x = 0; x <= Dt + 20; x += 20) Lt.lineTo(x, seaBot + 2.5 * Math.sin(0.02 * x + 1.2 * Bt.t) * Gt);
    Lt.lineTo(Dt, seaBot + 10 * Gt);
    Lt.lineTo(0, seaBot + 10 * Gt);
    Lt.fill();

    g = Lt.createLinearGradient(0, seaBot, 0, wallTop);
    g.addColorStop(0, "#F0D7A8");
    g.addColorStop(1, "#DFB87E");
    Lt.fillStyle = g;
    Lt.fillRect(0, seaBot + 6 * Gt, Dt, wallTop - seaBot);

    // Channel buoys
    if (wallTop > hy) {
      addWaterGlints(hy + 3 * Gt, seaBot - 2 * Gt, "255,250,230", 26, 0.05);
      const bScroll = Bt.x * Ot * 0.06, bGap = 420 * Gt;
      for (let i = Math.floor((bScroll - 100) / bGap); i <= Math.ceil((bScroll + Dt + 100) / bGap); i++) {
        if (r(i + 6.4) < 0.45) continue;
        const bx = i * bGap - bScroll + 90 * Gt;
        const by = hy + (seaBot - hy) * 0.58 + Math.sin(Bt.t * 2.2 + i) * 1.8 * Gt;
        Lt.fillStyle = "#E11D2A"; Lt.fillRect(bx - 3 * Gt, by - 7 * Gt, 6 * Gt, 7 * Gt);
        Lt.fillStyle = "#FFFFFF"; Lt.fillRect(bx - 2 * Gt, by - 11 * Gt, 4 * Gt, 4 * Gt);
      }
    }

    // Beachfront boardwalk strip
    Lt.fillStyle = "#C49A6C";
    Lt.fillRect(0, wallTop - 10 * Gt, Dt, 10 * Gt);
    Lt.fillStyle = "rgba(90,60,35,0.25)";
    const bwSc = Bt.x * Ot * 0.5;
    for (let x = -(bwSc % (14 * Gt) + 14 * Gt) % (14 * Gt); x < Dt; x += 14 * Gt) {
      Lt.fillRect(x, wallTop - 10 * Gt, 1.5 * Gt, 10 * Gt);
    }

    // Beach tents, umbrellas, volleyball nets & wooden lifeguard towers
    const c = 280 * Gt, d = Bt.x * Ot * 0.3;
    for (let t = Math.floor((d - 200 * Gt) / c); t <= Math.ceil((d + Dt + 200 * Gt) / c); t++) {
      const ex = t * c - d + 110 * r(t) * Gt;
      const ey = s(seaBot, wallTop, 0.55 + 0.2 * r(t + 9));
      const pick = r(t + 3);
      if (pick < 0.4) ee(ex, ey, Gt * (0.85 + 0.25 * r(t + 5)), t);
      else if (pick < 0.72) oe(ex, ey, Gt, t);
      else if (pick < 0.86) {
        // Lifeguard tower
        Lt.save(); Lt.translate(ex, ey); Lt.scale(Gt, Gt);
        Lt.strokeStyle = "#7D6650"; Lt.lineWidth = 2.2;
        Lt.beginPath(); Lt.moveTo(-12, 0); Lt.lineTo(-9, -20); Lt.moveTo(12, 0); Lt.lineTo(9, -20); Lt.moveTo(-10, -10); Lt.lineTo(10, -10); Lt.stroke();
        Lt.fillStyle = "#F5F2EA"; Lt.fillRect(-13, -38, 26, 18);
        Lt.fillStyle = "#E11D2A"; Lt.fillRect(-15, -42, 30, 5);
        Lt.fillStyle = "#2E4A57"; Lt.fillRect(-8, -34, 16, 7);
        Lt.restore();
      } else {
        // Beach volleyball net + upright surfboards
        Lt.save(); Lt.translate(ex, ey); Lt.scale(Gt, Gt);
        Lt.strokeStyle = "#6E5A44"; Lt.lineWidth = 2;
        Lt.beginPath(); Lt.moveTo(-22, 0); Lt.lineTo(-22, -22); Lt.moveTo(22, 0); Lt.lineTo(22, -22); Lt.stroke();
        Lt.fillStyle = "rgba(255,255,255,0.45)"; Lt.fillRect(-22, -21, 44, 10);
        Lt.fillStyle = "#E11D2A"; Lt.fillRect(-22, -21, 44, 2);
        // Surfboards stuck in sand
        Lt.fillStyle = "#FF3B47"; Lt.beginPath(); Lt.ellipse(-36, -10, 3.2, 11, -0.15, 0, 7); Lt.fill();
        Lt.fillStyle = "#38E8FF"; Lt.beginPath(); Lt.ellipse(-30, -9, 3, 10, 0.1, 0, 7); Lt.fill();
        Lt.restore();
      }
    }

    // Seawall & promenade railing + fluttering red/white KRAZON flags
    Lt.fillStyle = "#D7B183"; Lt.fillRect(0, wallTop, Dt, walkTop - wallTop);
    Lt.fillStyle = "#EACB9C"; Lt.fillRect(0, wallTop, Dt, 4 * Gt);
    Lt.fillStyle = "rgba(120,80,50,0.18)";
    const f = Bt.x * Ot * 0.65, p = 46 * Gt;
    for (let x = -(f % p + p) % p; x < Dt; x += p) Lt.fillRect(x, wallTop + 4 * Gt, 2 * Gt, walkTop - wallTop - 4 * Gt);

    const rScroll = Bt.x * Ot * 0.85, rGap = 38 * Gt;
    Lt.fillStyle = "rgba(105,90,74,0.78)";
    Lt.fillRect(0, wallTop - 8 * Gt, Dt, 2.5 * Gt);
    for (let i = Math.floor(rScroll / rGap); i <= Math.ceil((rScroll + Dt) / rGap); i++) {
      const rx = i * rGap - rScroll;
      Lt.fillRect(rx, wallTop - 10 * Gt, 3 * Gt, 10 * Gt);
      if (i % 10 === 0) {
        // Coastal sport banner flag
        Lt.fillStyle = "#4A4E58"; Lt.fillRect(rx, wallTop - 32 * Gt, 2 * Gt, 24 * Gt);
        const wave = Math.sin(Bt.t * 5 + i) * 2.5 * Gt;
        Lt.fillStyle = "#E11D2A";
        Lt.beginPath(); Lt.moveTo(rx + 2 * Gt, wallTop - 32 * Gt); Lt.lineTo(rx + 18 * Gt, wallTop - 28 * Gt + wave); Lt.lineTo(rx + 2 * Gt, wallTop - 23 * Gt); Lt.closePath(); Lt.fill();
        Lt.fillStyle = "rgba(105,90,74,0.78)";
      }
    }

    // Palm trees
    const yGap = 250 * Gt;
    for (let t = Math.floor((f - 300 * Gt) / yGap); t <= Math.ceil((f + Dt + 300 * Gt) / yGap); t++) {
      if (r(1.7 * t) >= 0.2) se(t * yGap - f + 140 * r(t + 2) * Gt, wallTop + 6 * Gt, (200 + 110 * r(t + 4)) * Gt, 0.5 * (r(t + 6) - 0.5), t);
    }

    te(walkTop, roadTop, "#DCCFBA");
    le(walkTop, roadTop);

    addHorizonGlow(hy, 46 * Gt, "255,222,175", 0.2);
    addBirds(hy - 20 * Gt, 7, "rgba(45,55,75,0.62)");
  });
})();
