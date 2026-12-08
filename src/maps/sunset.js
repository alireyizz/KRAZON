(() => {
  "use strict";
  window.KRAZON_MAPS.register("sunset", () => {
    const { roadTop, walkTop, wallTop, hy } = Xt();
    const { addHorizonGlow, addWaterGlints, addLampGlowCones, addBirds, addWetRoadSheen } = window.KRAZON_MAPS.fx;

    // Rich layered sunset sky + sun disc
    Lt.drawImage((() => {
      if (Ht.sky.sunset) return Ht.sky.sunset;
      const c = document.createElement("canvas");
      c.width = Math.round(Dt * qt);
      c.height = Math.round(0.62 * Wt * qt);
      const ctx = c.getContext("2d");
      ctx.scale(qt, qt);
      const o = zt();
      const skyG = ctx.createLinearGradient(0, 0, 0, o);
      skyG.addColorStop(0, "#2E1A59");
      skyG.addColorStop(0.28, "#8E3F86");
      skyG.addColorStop(0.52, "#E0638E");
      skyG.addColorStop(0.74, "#FF9A78");
      skyG.addColorStop(0.9, "#FFC36A");
      skyG.addColorStop(1, "#FFE498");
      ctx.fillStyle = skyG;
      ctx.fillRect(0, 0, Dt, 0.62 * Wt);

      const ax = 0.62 * Dt, ay = o - 0.035 * Wt, ar = 0.1 * Wt;
      let n = ctx.createRadialGradient(ax, ay, 0.6 * ar, ax, ay, 6.2 * ar);
      n.addColorStop(0, "rgba(255,214,140,0.82)");
      n.addColorStop(0.35, "rgba(255,135,115,0.32)");
      n.addColorStop(1, "rgba(255,120,140,0)");
      ctx.fillStyle = n;
      ctx.fillRect(0, 0, Dt, o);

      n = ctx.createLinearGradient(0, ay - ar, 0, ay + ar);
      n.addColorStop(0, "#FFF9D6");
      n.addColorStop(0.55, "#FFD36A");
      n.addColorStop(1, "#FF9840");
      ctx.fillStyle = n;
      ctx.beginPath();
      ctx.arc(ax, ay, ar, 0, 7);
      ctx.fill();

      const rng = h(31);
      for (let t = 0; t < 16; t++) {
        const cy = o * (0.16 + 0.74 * rng()), cw = Dt * (0.18 + 0.4 * rng()), cx = rng() * (Dt + cw) - 0.6 * cw, ch = Wt * (0.006 + 0.012 * rng()), f = cy / o;
        const cg = ctx.createLinearGradient(0, cy - ch, 0, cy + ch);
        cg.addColorStop(0, `rgba(${f > 0.6 ? "255,190,150" : "210,120,170"},0.58)`);
        cg.addColorStop(1, `rgba(${f > 0.6 ? "255,226,150" : "255,160,170"},0.84)`);
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.bezierCurveTo(cx + 0.2 * cw, cy - 1.6 * ch, cx + 0.7 * cw, cy - 1.3 * ch, cx + cw, cy);
        ctx.bezierCurveTo(cx + 0.7 * cw, cy + 0.9 * ch, cx + 0.3 * cw, cy + 0.9 * ch, cx, cy);
        ctx.fill();
      }
      Ht.sunsetSun = { x: ax, y: ay, r: ar };
      return (Ht.sky.sunset = c);
    })(), 0, 0, Dt, 0.62 * Wt);
    Nt();

    const sun = Ht.sunsetSun || { x: 0.62 * Dt, r: 0.1 * Wt };
    ne(hy + 1, 34 * Gt, Bt.x * Ot * 0.02, 3, "#B4648F", 12);

    // Dusk ocean & fiery sun reflection column
    const seaBot = hy + 0.075 * Wt;
    let g = Lt.createLinearGradient(0, hy, 0, seaBot);
    g.addColorStop(0, "#F4A08A");
    g.addColorStop(0.35, "#D9708F");
    g.addColorStop(1, "#8E4A80");
    Lt.fillStyle = g;
    Lt.fillRect(0, hy, Dt, seaBot - hy + 1);

    for (let t = 0; t < 54; t++) {
      const e = r(1.7 * t), ey = hy + 2 + e * (seaBot - hy - 4), sp = sun.r * (0.5 + 1.65 * e), al = 0.35 + 0.42 * Math.sin(2.2 * Bt.t + 1.9 * t);
      Lt.fillStyle = `rgba(255,${214 + 20 * e | 0},150,${Math.max(0, al).toFixed(3)})`;
      Lt.fillRect(sun.x + (r(3.1 * t) - 0.5) * sp * 2, ey, (6 + 22 * r(t)) * Gt * (1 - 0.4 * e), 1.6 * Gt);
    }

    // Distant pier with ferris wheel silhouette & warm festoon lights
    const pierSc = Bt.x * Ot * 0.18, pierGap = 1350 * Gt;
    for (let i = Math.floor((pierSc - 300) / pierGap); i <= Math.ceil((pierSc + Dt + 300) / pierGap); i++) {
      if (r(i + 7.1) < 0.4) continue;
      const px = i * pierGap - pierSc + 180 * Gt, py = seaBot + 14 * Gt;
      // Ferris wheel silhouette on pier
      const fx = px + 90 * Gt, fy = py - 24 * Gt, fr = 20 * Gt;
      Lt.strokeStyle = "#3B1C3D"; Lt.lineWidth = 1.6 * Gt;
      Lt.beginPath(); Lt.arc(fx, fy, fr, 0, 7); Lt.stroke();
      for (let sp = 0; sp < 8; sp++) {
        const ang = Bt.t * 0.35 + sp * Math.PI / 4;
        Lt.beginPath(); Lt.moveTo(fx, fy); Lt.lineTo(fx + Math.cos(ang) * fr, fy + Math.sin(ang) * fr); Lt.stroke();
        Lt.fillStyle = sp % 2 === 0 ? "#FF3B47" : "#FFD166";
        Lt.beginPath(); Lt.arc(fx + Math.cos(ang) * fr, fy + Math.sin(ang) * fr, 1.8 * Gt, 0, 7); Lt.fill();
      }
      Lt.fillStyle = "#3B1C3D";
      Lt.fillRect(px, py, 170 * Gt, 4.5 * Gt);
      for (let k = 0; k < 6; k++) {
        Lt.fillRect(px + (10 + k * 30) * Gt, py, 3 * Gt, 16 * Gt);
        Lt.fillStyle = "#FFD166";
        Lt.beginPath(); Lt.arc(px + (11.5 + k * 30) * Gt, py - 5 * Gt, 2.2 * Gt, 0, 7); Lt.fill();
        Lt.fillStyle = "#3B1C3D";
      }
    }

    // Cliffside lighthouse with sweeping translucent beam
    const lhSc = Bt.x * Ot * 0.03, lhGap = 1100 * Gt;
    for (let i = Math.floor((lhSc - 200) / lhGap); i <= Math.ceil((lhSc + Dt + 200) / lhGap); i++) {
      const lx = i * lhGap - lhSc + 240 * Gt, ly = hy + 2 * Gt;
      Lt.fillStyle = "#2E1534";
      Lt.beginPath(); Lt.moveTo(lx - 6 * Gt, ly); Lt.lineTo(lx - 3.5 * Gt, ly - 36 * Gt); Lt.lineTo(lx + 3.5 * Gt, ly - 36 * Gt); Lt.lineTo(lx + 6 * Gt, ly); Lt.closePath(); Lt.fill();
      Lt.fillStyle = "#E11D2A"; Lt.fillRect(lx - 4.5 * Gt, ly - 23 * Gt, 9 * Gt, 5 * Gt);
      const sweep = Math.sin(Bt.t * 1.4 + i);
      Lt.save(); Lt.translate(lx, ly - 37 * Gt); Lt.rotate(sweep * 0.35 - 0.15);
      const bm = Lt.createLinearGradient(0, 0, 150 * Gt, 0);
      bm.addColorStop(0, "rgba(255,236,170,0.45)"); bm.addColorStop(1, "rgba(255,236,170,0)");
      Lt.fillStyle = bm;
      Lt.beginPath(); Lt.moveTo(0, -2 * Gt); Lt.lineTo(150 * Gt, -20 * Gt); Lt.lineTo(150 * Gt, 20 * Gt); Lt.lineTo(0, 2 * Gt); Lt.closePath(); Lt.fill();
      Lt.restore();
      Lt.fillStyle = "rgba(255,244,195,0.95)"; Lt.beginPath(); Lt.arc(lx, ly - 37 * Gt, 3.2 * Gt, 0, 7); Lt.fill();
    }

    Lt.fillStyle = "rgba(255,240,200,0.5)"; Lt.fillRect(0, hy, Dt, 1.2 * Gt);
    Lt.fillStyle = "#7A3C6E"; Lt.fillRect(0, seaBot - 1, Dt, walkTop - seaBot + 2);

    // Layered coastal canyon ridges
    ne(seaBot + 4 * Gt, 50 * Gt, Bt.x * Ot * 0.12, 11, "#7A3C6E", 14);
    ne(walkTop + 10 * Gt, 52 * Gt, Bt.x * Ot * 0.3, 23, "#552A55", 14);

    g = Lt.createLinearGradient(0, walkTop - 32 * Gt, 0, roadTop);
    g.addColorStop(0, "rgba(255,170,120,0.22)"); g.addColorStop(1, "rgba(255,170,120,0)");
    Lt.fillStyle = g; Lt.fillRect(0, walkTop - 32 * Gt, Dt, roadTop - walkTop + 32 * Gt);

    // Silhouetted palms
    const n = Bt.x * Ot * 0.65, c = 280 * Gt;
    for (let t = Math.floor((n - 300 * Gt) / c); t <= Math.ceil((n + Dt + 300 * Gt) / c); t++) {
      if (r(2.3 * t + 5) >= 0.32) se(t * c - n + 160 * r(t + 8) * Gt, walkTop + 8 * Gt, (190 + 90 * r(t + 6)) * Gt, 0.3 * (r(t + 1) - 0.5), t, "#2E1733");
    }

    Lt.fillStyle = "#3E2440"; Lt.fillRect(0, walkTop, Dt, roadTop - walkTop);
    Lt.fillStyle = "#D9876F"; Lt.globalAlpha = 0.5; Lt.fillRect(0, walkTop, Dt, 2.5 * Gt); Lt.globalAlpha = 1;

    // Steel canyon guardrail with glowing red/amber reflectors
    const gScroll = Bt.x * Ot * 0.85, gGap = 42 * Gt;
    Lt.fillStyle = "#2A1630"; Lt.fillRect(0, walkTop - 16 * Gt, Dt, 4.5 * Gt);
    Lt.fillStyle = "rgba(255,190,140,0.45)"; Lt.fillRect(0, walkTop - 16 * Gt, Dt, 1.2 * Gt);
    for (let i = Math.floor(gScroll / gGap); i <= Math.ceil((gScroll + Dt) / gGap); i++) {
      const gx = i * gGap - gScroll;
      Lt.fillStyle = "#2A1630"; Lt.fillRect(gx, walkTop - 18 * Gt, 3.8 * Gt, 18 * Gt);
      Lt.fillStyle = i % 3 === 0 ? "#FF3B47" : "#FFB800";
      Lt.fillRect(gx, walkTop - 14.5 * Gt, 3.8 * Gt, 2.5 * Gt);
    }

    te(walkTop, roadTop, "#B58A8C");
    Se(walkTop, roadTop, 34, false);
    le(walkTop, roadTop);

    addHorizonGlow(hy, 68 * Gt, "255,165,100", 0.26);
    addWaterGlints(hy + 3 * Gt, seaBot - 2 * Gt, "255,220,145", 26, 0.05);
    addBirds(hy - 22 * Gt, 6, "rgba(55,24,52,0.68)");
    addLampGlowCones(walkTop, roadTop, 34, 170, "255,206,150", 0.18);
    addWetRoadSheen(roadTop, 22 * Gt, "255,180,120", 0.10);
  });
})();
