(() => {
  "use strict";
  window.KRAZON_MAPS.register("underpass", () => {
    const { roadTop, walkTop, hy } = Xt();
    const { addHorizonGlow, addLampGlowCones, addWetRoadSheen } = window.KRAZON_MAPS.fx;

    Lt.drawImage(ge("under", [[0, "#05060A"], [1, "#191820"]], "rgba(255,140,60,0.3)"), 0, 0, Dt, 0.62 * Wt);
    Nt();

    const ceilY = 0.17 * Wt, wallTopY = hy - 0.14 * Wt, n = Bt.x * Ot * 0.42;
    let h = Lt.createLinearGradient(0, wallTopY, 0, walkTop);
    h.addColorStop(0, "#2B2C31");
    h.addColorStop(1, "#1E1F24");
    Lt.fillStyle = h;
    Lt.fillRect(0, wallTopY, Dt, walkTop - wallTopY);

    // Concrete wall panel seams + tiled lower wainscot
    const c = 120 * Gt;
    Lt.fillStyle = "rgba(0,0,0,0.3)";
    for (let x = -(n % c + c) % c; x < Dt; x += c) Lt.fillRect(x, wallTopY, 2 * Gt, walkTop - wallTopY);
    Lt.fillRect(0, s(wallTopY, walkTop, 0.5), Dt, 1.5 * Gt);
    Lt.fillStyle = "rgba(210,215,225,0.06)";
    Lt.fillRect(0, walkTop - 28 * Gt, Dt, 28 * Gt);

    // Street art / graffiti murals
    const d = 340 * Gt;
    for (let t = Math.floor((n - d) / d); t <= Math.ceil((n + Dt + d) / d); t++) {
      const ex = t * d - n;
      if (r(t + 71) < 0.72) xe(ex + 30 * Gt, s(wallTopY, walkTop, 0.3), (180 + 90 * r(t + 72)) * Gt, s(wallTopY, walkTop, 0.62) - s(wallTopY, walkTop, 0.3), t);
      if (r(t + 73) < 0.8) be(ex + 220 * Gt, s(wallTopY, walkTop, 0.18), 1.1 * Gt, t + 5);
    }

    // Moisture stains on concrete wall
    Lt.fillStyle = "rgba(0,0,0,0.18)";
    for (let t = Math.floor(n / (90 * Gt)) - 1; t < (n + Dt) / (90 * Gt) + 1; t++) {
      const ex = 90 * t * Gt - n + 40 * r(t) * Gt;
      Lt.fillRect(ex, wallTopY, (6 + 20 * r(t + 1)) * Gt, (walkTop - wallTopY) * (0.3 + 0.5 * r(t + 2)));
    }

    // Tunnel amber safety stripe, green EXIT signs & emergency beacons
    Lt.fillStyle = "rgba(255,170,60,0.26)";
    Lt.fillRect(0, walkTop - 36 * Gt, Dt, 3 * Gt);
    for (let idx = Math.floor((n - 120) / (260 * Gt)); idx <= Math.ceil((n + Dt + 120) / (260 * Gt)); idx++) {
      const ex = idx * 260 * Gt - n + 80 * Gt;
      const pulse = Math.sin(Bt.t * 4.2 + idx) > 0;
      Lt.fillStyle = pulse ? "rgba(255,70,40,0.92)" : "rgba(120,35,20,0.4)";
      Lt.fillRect(ex, walkTop - 40 * Gt, 8 * Gt, 4 * Gt);
      if (idx % 2 === 0) {
        Lt.fillStyle = "#126E3F"; Me(ex + 30 * Gt, walkTop - 56 * Gt, 34 * Gt, 14 * Gt, 2 * Gt); Lt.fill();
        Lt.fillStyle = "#FFFFFF"; Lt.font = `800 ${7.5 * Gt}px ${y}`; Lt.textAlign = "center"; Lt.textBaseline = "middle";
        Lt.fillText("ÇIKIŞ →", ex + 47 * Gt, walkTop - 49 * Gt);
      }
    }

    // Ceiling & cross-beams + overhead cable trays & jet-fans
    Lt.fillStyle = "#0D0E11"; Lt.fillRect(0, 0, Dt, ceilY);
    const f = Bt.x * Ot * 0.9, p = 70 * Gt;
    for (let x = -(f % p + p) % p; x < Dt + p; x += p) {
      Lt.fillStyle = "#16171B"; Lt.fillRect(x, 0, 26 * Gt, ceilY + 10 * Gt);
      Lt.fillStyle = "rgba(255,255,255,0.04)"; Lt.fillRect(x, ceilY + 6 * Gt, 26 * Gt, 4 * Gt);
    }
    Lt.fillStyle = "#1B1C21"; Lt.fillRect(0, ceilY, Dt, 12 * Gt);

    const tScroll = Bt.x * Ot * 0.72, vGap = 280 * Gt;
    Lt.fillStyle = "#22252E"; Lt.fillRect(0, ceilY + 11 * Gt, Dt, 4 * Gt);
    Lt.fillStyle = "rgba(225,29,42,0.55)"; Lt.fillRect(0, ceilY + 12 * Gt, Dt, 1.5 * Gt);
    for (let idx = Math.floor(tScroll / vGap); idx <= Math.ceil((tScroll + Dt) / vGap); idx++) {
      const vx = idx * vGap - tScroll;
      Lt.fillStyle = "#2B303B"; Me(vx + 60 * Gt, ceilY + 16 * Gt, 48 * Gt, 16 * Gt, 3 * Gt); Lt.fill();
      Lt.fillStyle = "#101216";
      for (let sI = 0; sI < 5; sI++) Lt.fillRect(vx + (66 + sI * 8) * Gt, ceilY + 19 * Gt, 4 * Gt, 10 * Gt);
    }

    h = Lt.createLinearGradient(0, ceilY + 12 * Gt, 0, ceilY + 0.2 * Wt);
    h.addColorStop(0, "rgba(0,0,0,0.6)"); h.addColorStop(1, "rgba(0,0,0,0)");
    Lt.fillStyle = h; Lt.fillRect(0, ceilY + 12 * Gt, Dt, 0.2 * Wt);

    // Massive tunnel support pillars + SOS call boxes + sodium lamps
    const yP = Bt.x * Ot * 0.9, gGap = 7.5 * Ot;
    for (let t = Math.floor((yP - 200) / gGap); t <= Math.ceil((yP + Dt + 200) / gGap); t++) {
      const ex = t * gGap - yP, pw = 70 * Gt;
      h = Lt.createLinearGradient(ex, 0, ex + pw, 0);
      h.addColorStop(0, "#2E3035"); h.addColorStop(0.6, "#3A3C42"); h.addColorStop(1, "#232428");
      Lt.fillStyle = h; Lt.fillRect(ex, ceilY, pw, walkTop - ceilY);
      Lt.fillStyle = "#26272C"; Lt.fillRect(ex - 10 * Gt, ceilY, pw + 20 * Gt, 16 * Gt);
      if (r(t + 81) < 0.6) be(ex + 6 * Gt, s(ceilY, walkTop, 0.62), 0.7 * Gt, t + 31);
      if (r(t + 29) < 0.4) {
        Lt.fillStyle = "#B81D24"; Me(ex + 18 * Gt, walkTop - 68 * Gt, 18 * Gt, 26 * Gt, 3 * Gt); Lt.fill();
        Lt.fillStyle = "#3DDC84"; Lt.fillRect(ex + 24 * Gt, walkTop - 74 * Gt, 6 * Gt, 3 * Gt);
      }
      if (r(t + 44) < 0.5) {
        Lt.fillStyle = "#1A1B1F"; Me(ex + pw - 6 * Gt, ceilY + 46 * Gt, 26 * Gt, 12 * Gt, 3 * Gt); Lt.fill();
        Lt.fillStyle = "#FFB25A"; Me(ex + pw + 2 * Gt, ceilY + 55 * Gt, 16 * Gt, 4 * Gt, 2 * Gt); Lt.fill();
      }
    }

    te(walkTop, roadTop, "#3A3B40");

    // Chain-link shoulder fence
    Lt.strokeStyle = "rgba(160,165,175,0.18)"; Lt.lineWidth = 1;
    const k = Bt.x * Ot, u = 10 * Gt, m = walkTop - 60 * Gt;
    Lt.beginPath();
    for (let x = -(k % u + u) % u; x < Dt; x += u) { Lt.moveTo(x, m); Lt.lineTo(x + 60 * Gt, walkTop); Lt.moveTo(x + 60 * Gt, m); Lt.lineTo(x, walkTop); }
    Lt.stroke();
    Lt.fillStyle = "#2B2D33"; Lt.fillRect(0, m - 2 * Gt, Dt, 3 * Gt);
    le(walkTop, roadTop, true);

    addHorizonGlow(walkTop - 10 * Gt, 42 * Gt, "255,165,75", 0.16);
    addLampGlowCones(walkTop, roadTop, 28, 170, "255,170,80", 0.24);
    addWetRoadSheen(roadTop, 28 * Gt, "255,180,95", 0.16);
  });
})();
