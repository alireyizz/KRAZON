(() => {
  "use strict";

  // Helper: draw 8-pointed Azerbaijan star
  function drawStar8(cx, cy, rOuter, rInner) {
    Lt.beginPath();
    for (let i = 0; i < 16; i++) {
      const ang = (i * Math.PI) / 8 - Math.PI / 2;
      const rad = i % 2 === 0 ? rOuter : rInner;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) Lt.moveTo(px, py);
      else Lt.lineTo(px, py);
    }
    Lt.closePath();
    Lt.fill();
  }

  // Helper: draw Crescent + 8-pointed star
  function drawCrescentStar(cx, cy, size, color) {
    Lt.save();
    Lt.fillStyle = color;
    Lt.beginPath();
    Lt.arc(cx, cy, size, 0, Math.PI * 2);
    Lt.fill();
    Lt.globalCompositeOperation = "destination-out";
    Lt.beginPath();
    Lt.arc(cx + size * 0.28, cy, size * 0.82, 0, Math.PI * 2);
    Lt.fill();
    Lt.globalCompositeOperation = "source-over";
    drawStar8(cx + size * 0.72, cy, size * 0.42, size * 0.18);
    Lt.restore();
  }

  // =========================================================================
  // 1. UPGRADED SHOES (court, skate, slides + mxb, high, runner)
  // =========================================================================
  window.no = function (t, e, o, a) {
    const i = o ? t.ank : t.ankF;
    const l = o ? t.toe : t.toeF;
    const n = ao[e.shoes] ? e.shoes : "court";
    const r = l.x - i.x;
    const h = l.y - i.y;
    const c = Math.hypot(r, h) || 1;
    const d = r / c;
    const p = h / c;
    const y = -p;
    const g = d;
    const k = 0.82;
    const u = (px, py) => [i.x + d * px * k + y * (py * k - 0.006), i.y + p * px * k + g * (py * k - 0.006)];
    const m = (pts) => {
      const out = [];
      for (let idx = 0; idx < pts.length; idx += 2) out.push(...u(pts[idx], pts[idx + 1]));
      return out;
    };
    const x = a ? e.bootsFar : e.boots;
    const b = a ? e.shoe2Far : e.shoe2;
    const S = !a;

    const sole = (topY, botY, col) =>
      oo(
        m([
          -0.1, topY + 0.004, -0.04, topY, 0.08, topY, 0.17, topY + 0.004,
          0.198, topY - 0.004, 0.2, botY + 0.012, 0.18, botY, 0.06, botY - 0.004,
          -0.07, botY - 0.004, -0.104, botY + 0.008, -0.108, topY - 0.01,
        ]),
        col,
        S
      );

    const drawLaces = (cnt, x0, x1, y0, y1, col) => {
      Lt.strokeStyle = col;
      Lt.lineWidth = 0.0055;
      Lt.lineCap = "round";
      for (let idx = 0; idx < cnt; idx++) {
        const frac = cnt > 1 ? idx / (cnt - 1) : 0;
        const p1 = u(s(x0, x1, frac) - 0.008, s(y0, y1, frac) + 0.005);
        const p2 = u(s(x0, x1, frac) + 0.011, s(y0, y1, frac) - 0.006);
        Lt.beginPath();
        Lt.moveTo(p1[0], p1[1]);
        Lt.lineTo(p2[0], p2[1]);
        Lt.stroke();
      }
    };

    const drawLine = (pts, col, lw) => {
      Lt.strokeStyle = col;
      Lt.lineWidth = lw;
      Lt.lineCap = "round";
      Lt.lineJoin = "round";
      Lt.beginPath();
      for (let idx = 0; idx < pts.length; idx += 2) {
        const pt = u(pts[idx], pts[idx + 1]);
        if (idx) Lt.lineTo(pt[0], pt[1]);
        else Lt.moveTo(pt[0], pt[1]);
      }
      Lt.stroke();
    };

    // --- SLIDES ---
    if (n === "slides") {
      const sockCol = io ? io.c : (a ? e.sockFar : e.sock) || b;
      oo(m([-0.08, 0.03, -0.03, 0.05, 0.05, 0.038, 0.13, 0.02, 0.17, 0, 0.168, -0.022, -0.085, -0.022, -0.09, 0.005]), sockCol, S);
      if (io) io.draw(false);
      sole(-0.018, -0.054, x);
      oo(m([0, -0.022, 0.014, 0.048, 0.065, 0.06, 0.122, 0.04, 0.142, -0.022]), x, S);
      drawLine([0.022, 0.046, 0.072, 0.054, 0.118, 0.034], b, 0.007);
      drawLine([-0.095, -0.036, 0.185, -0.036], f(x, "#000000", 0.3), 0.003);
      return;
    }

    // --- MX CROSS BOOTS (NEW) ---
    if (n === "mxb") {
      // Tall armored shin & ankle shell
      oo(
        m([
          -0.098, -0.02, -0.106, 0.16, -0.068, 0.195, -0.012, 0.18,
          0.022, 0.08, 0.075, 0.045, 0.145, 0.028, 0.188, 0.006, 0.192, -0.024, -0.098, -0.024,
        ]),
        x,
        S
      );
      // Molded shin plate & toe armor
      oo(m([-0.015, 0.172, 0.028, 0.165, 0.045, 0.075, -0.002, 0.07]), b, S);
      oo(m([0.112, -0.024, 0.118, 0.024, 0.165, 0.018, 0.19, -0.004, 0.19, -0.024]), f(b, "#000000", 0.2), false);
      // 3 Metallic alloy MX buckles
      for (const by of [0.055, 0.102, 0.148]) {
        drawLine([-0.082, by, 0.012, by - 0.006], "#B8BFC9", 0.011);
        drawLine([-0.035, by + 0.003, -0.015, by - 0.002], "#FFFFFF", 0.005);
      }
      // Lugged MX sole
      sole(-0.022, -0.062, "#14161A");
      drawLine([-0.09, -0.055, 0.18, -0.055], b, 0.004);
      return;
    }

    // --- HIGH-TOP SNEAKER (NEW) ---
    if (n === "high") {
      // High collar upper
      oo(
        m([
          -0.094, -0.02, -0.098, 0.115, -0.056, 0.132, -0.008, 0.112,
          0.035, 0.055, 0.115, 0.034, 0.172, 0.014, 0.192, -0.008, 0.188, -0.024, -0.094, -0.024,
        ]),
        x,
        S
      );
      // Heel & toe overlays
      oo(m([-0.094, -0.02, -0.094, 0.065, -0.045, 0.045, -0.045, -0.02]), b, false);
      oo(m([0.11, -0.024, 0.116, 0.025, 0.168, 0.016, 0.19, -0.008, 0.188, -0.024]), b, false);
      // Ankle strap & side swoosh stripe
      drawLine([-0.092, 0.095, -0.006, 0.088], b, 0.014);
      drawLine([-0.055, 0.012, 0.015, 0.022, 0.088, 0.032], b, 0.011);
      drawLaces(5, -0.008, 0.092, 0.1, 0.04, "#FFFFFF");
      // Chunky cupsole + air unit
      sole(-0.022, -0.058, "#F2F2EE");
      drawLine([-0.075, -0.04, -0.015, -0.04], b, 0.008);
      return;
    }

    // --- SPORT RUNNER (NEW) ---
    if (n === "runner") {
      // Sleek knit upper
      oo(
        m([
          -0.092, -0.018, -0.095, 0.052, -0.058, 0.076, -0.012, 0.062,
          0.055, 0.044, 0.128, 0.028, 0.18, 0.008, 0.195, -0.012, 0.188, -0.022, -0.092, -0.022,
        ]),
        x,
        S
      );
      // Heel stabilizer cage
      oo(m([-0.096, -0.022, -0.098, 0.038, -0.052, 0.028, -0.048, -0.022]), b, false);
      // Dynamic side ribs
      drawLine([-0.035, 0.005, 0.01, 0.042], b, 0.008);
      drawLine([0.005, 0.004, 0.045, 0.036], b, 0.008);
      drawLine([0.045, 0.002, 0.078, 0.028], b, 0.007);
      drawLaces(4, -0.004, 0.086, 0.062, 0.036, "#FFFFFF");
      // Sculpted foam midsole
      sole(-0.02, -0.06, "#F4F5F8");
      drawLine([-0.095, -0.054, 0.186, -0.044], b, 0.005);
      return;
    }

    // --- SKATE CLASSICS (UPGRADED) ---
    if (n === "skate") {
      const outsole = "#F2F2EE";
      oo(m([-0.088, 0, -0.092, 0.048, -0.062, 0.072, -0.016, 0.064, 0.05, 0.046, 0.12, 0.031, 0.17, 0.013, 0.189, -0.007, 0.185, -0.024, -0.088, -0.024]), x, S);
      oo(m([0.1, -0.024, 0.104, 0.024, 0.15, 0.02, 0.186, 0, 0.186, -0.024]), f(x, "#000000", 0.18), false);
      oo(m([-0.09, 0.04, -0.066, 0.07, -0.028, 0.07, -0.048, 0.044]), f(x, "#ffffff", 0.14), false);
      drawLine([-0.074, 0.006, -0.02, 0.016, 0.05, 0.03, 0.105, 0.02], b, 0.013);
      drawLaces(4, 0, 0.068, 0.068, 0.042, f(b, "#FFFFFF", 0.25));
      sole(-0.022, -0.056, outsole);
      drawLine([-0.098, -0.04, 0.19, -0.04], f(outsole, "#000000", 0.24), 0.004);
      return;
    }

    // --- COURT / CLASSIC CANVAS (UPGRADED) ---
    const F = "#F4F3EE";
    const M = a ? "rgba(0,0,0,0.3)" : "#14161A";
    oo(m([-0.09, 0, -0.093, 0.05, -0.062, 0.074, -0.02, 0.07, 0.04, 0.05, 0.11, 0.033, 0.158, 0.015, 0.18, -0.004, 0.178, -0.024, -0.09, -0.024]), x, S);
    if (!a) {
      for (const ex of [-0.035, -0.012]) {
        const pt = u(ex, 0.012);
        Lt.fillStyle = "#C3C7CC";
        Lt.beginPath();
        Lt.arc(pt[0], pt[1], 0.0046, 0, 7);
        Lt.fill();
        Lt.fillStyle = f(x, "#000000", 0.55);
        Lt.beginPath();
        Lt.arc(pt[0], pt[1], 0.0022, 0, 7);
        Lt.fill();
      }
      for (let idx = 0; idx < 4; idx++) {
        const frac = idx / 3;
        const pt = u(s(-0.004, 0.09, frac) - 0.006, s(0.064, 0.038, frac) - 0.004);
        Lt.fillStyle = "#D0D4DA";
        Lt.beginPath();
        Lt.arc(pt[0], pt[1], 0.0042, 0, 7);
        Lt.fill();
      }
    }
    drawLaces(4, -0.004, 0.09, 0.064, 0.038, b);
    sole(-0.022, -0.056, F);
    oo(m([0.1, -0.03, 0.116, 0.004, 0.15, 0.014, 0.18, 0.004, 0.197, -0.014, 0.199, -0.03]), F, false);
    drawLine([-0.104, -0.038, 0.196, -0.038], M, S ? 0.004 : 0.003);
  };

  // Helper: body build width multiplier
  function bodyScale(e) {
    const bt = (e && e.bodytype) || "athletic";
    return bt === "heavy" ? 1.15 : bt === "lean" ? 0.91 : 1.04;
  }

  // =========================================================================
  // 2. UPGRADED GLOVES, SLEEVES, ANATOMICAL ARMS & WRISTWATCH (ho)
  // =========================================================================
  window.ho = function (t, e, o, a, i, l) {
    const n = l || 0;
    if (n > 0.01) o = { x: o.x + 0.01 * n, y: o.y + 0.012 * n };
    const r = a.top || "tee";
    const h = i ? a.jerseyFar : a.jersey;
    const c = i ? a.skinFar : a.skin;
    const d = "off" === a.glove ? c : i ? a.glovesFar : a.gloves;
    const p = !i;
    const bs = bodyScale(a);

    if (Je(r)) {
      Ze(
        [
          [t.x, t.y, e.x, e.y, 0.073 * bs, 0.061 * bs, 0.009],
          [e.x, e.y, o.x, o.y, 0.061 * bs, 0.049 * bs, 0.01],
        ],
        c,
        p
      );

      // Subtle bicep & forearm muscle contour shading on bare arms
      if (!i) {
        Lt.save();
        Lt.strokeStyle = f(c, "#000000", 0.22);
        Lt.lineWidth = 0.0045;
        Lt.lineCap = "round";
        Lt.beginPath();
        Lt.moveTo(s(t.x, e.x, 0.35), s(t.y, e.y, 0.35) - 0.008);
        Lt.quadraticCurveTo(s(t.x, e.x, 0.58), s(t.y, e.y, 0.58) - 0.013, s(t.x, e.x, 0.85), s(t.y, e.y, 0.85) - 0.006);
        Lt.stroke();

        // Sleek sport wristwatch on near wrist
        const wx = s(e.x, o.x, 0.84);
        const wy = s(e.y, o.y, 0.84);
        const wang = Math.atan2(o.y - e.y, o.x - e.x);
        Lt.translate(wx, wy);
        Lt.rotate(wang);
        Lt.fillStyle = "#181B22";
        Me(-0.01, -0.028 * bs, 0.02, 0.056 * bs, 0.005);
        Lt.fill();
        Lt.fillStyle = "#C9CFD8";
        Me(-0.007, -0.012, 0.014, 0.024, 0.004);
        Lt.fill();
        Lt.fillStyle = "#111318";
        Me(-0.005, -0.009, 0.01, 0.018, 0.003);
        Lt.fill();
        Lt.restore();
      }

      const ax = s(t.x, e.x, 0.64);
      const ay = s(t.y, e.y, 0.64);
      Ze([[t.x, t.y, ax, ay, 0.132 * bs, 0.123 * bs, 0.004, 1]], h, p, false);
    } else {
      const sleeveBase = r === "azflag" ? (i ? "#0082A3" : "#00B5E2") : h;
      Ze(
        [
          [t.x, t.y, e.x, e.y, (Xe(r) ? 0.098 : 0.085) * bs, (Xe(r) ? 0.085 : 0.072) * bs, 0.01],
          [e.x, e.y, o.x, o.y, (Xe(r) ? 0.085 : 0.072) * bs, 0.062 * bs, 0.012],
        ],
        sleeveBase,
        p
      );

      // Sleeve crease & shoulder seam highlight
      if (!i) {
        Lt.save();
        Lt.strokeStyle = "rgba(255,255,255,0.16)";
        Lt.lineWidth = 0.005;
        Lt.lineCap = "round";
        Lt.beginPath();
        Lt.moveTo(s(t.x, e.x, 0.15), s(t.y, e.y, 0.15) + 0.018);
        Lt.lineTo(s(t.x, e.x, 0.78), s(t.y, e.y, 0.78) + 0.015);
        Lt.stroke();
        Lt.restore();
      }

      // Ribbed cuff & special sleeve stripes
      const dx = o.x - e.x;
      const dy = o.y - e.y;
      if (r === "tech" || r === "track" || r === "qarabag" || r === "baku" || r === "azflag") {
        const p1 = { x: e.x + 0.8 * dx, y: e.y + 0.8 * dy };
        const p2 = { x: e.x + 0.92 * dx, y: e.y + 0.92 * dy };
        Lt.strokeStyle =
          r === "azflag" ? (i ? "#A81D26" : "#EF3340") : i ? f(a.jersey2, "#1C2230", 0.38) : a.jersey2;
        Lt.lineWidth = 0.066 * bs;
        Lt.lineCap = "butt";
        Lt.beginPath();
        Lt.moveTo(p1.x, p1.y);
        Lt.lineTo(p2.x, p2.y);
        Lt.stroke();
      }
      if (r === "track" || r === "qarabag") {
        const stripeCol = i ? f(a.jersey2, "#1C2230", 0.38) : a.jersey2;
        Lt.strokeStyle = stripeCol;
        Lt.lineWidth = 0.007;
        Lt.lineCap = "round";
        for (const off of [0.018, 0.034]) {
          const perp = (pA, pB) => {
            const vx = pB.x - pA.x;
            const vy = pB.y - pA.y;
            const len = Math.hypot(vx, vy) || 1;
            return { x: (-vy / len) * off, y: (vx / len) * off };
          };
          const a1 = perp(t, e);
          const a2 = perp(e, o);
          Lt.beginPath();
          Lt.moveTo(t.x + a1.x, t.y + a1.y);
          Lt.lineTo(e.x + (a1.x + a2.x) / 2, e.y + (a1.y + a2.y) / 2);
          Lt.lineTo(e.x + 0.8 * dx + a2.x, e.y + 0.8 * dy + a2.y);
          Lt.stroke();
        }
      }
    }

    // Hand / Detailed Glove
    const ang = 0.8 * n - 0.3;
    Lt.save();
    Lt.translate(o.x + 0.004, o.y + 0.008);
    Lt.rotate(ang);

    if ("off" === a.glove) {
      Lt.fillStyle = c;
      Lt.beginPath();
      Lt.ellipse(0, 0, 0.04, 0.032, 0, 0, 7);
      Lt.fill();
      if (p) {
        Lt.strokeStyle = Ve;
        Lt.lineWidth = 0.006;
        Lt.stroke();
      }
    } else {
      const gStyle = a.glovestyle || "mx";
      Lt.fillStyle = d;
      Lt.beginPath();
      Lt.ellipse(0.003, 0, 0.045, 0.035, 0, 0, 7);
      Lt.fill();
      if (p) {
        Lt.strokeStyle = Ve;
        Lt.lineWidth = 0.006;
        Lt.stroke();
      }
      Lt.fillStyle = f(d, "#000000", 0.38);
      Me(-0.042, -0.025, 0.018, 0.05, 0.005);
      Lt.fill();
      if (gStyle === "mx") {
        Lt.fillStyle = f(d, "#111318", 0.55);
        Me(-0.004, 0.006, 0.032, 0.018, 0.006);
        Lt.fill();
        Lt.fillStyle = "rgba(255,255,255,0.28)";
        Me(0.001, 0.014, 0.022, 0.005, 0.002);
        Lt.fill();
      } else {
        Lt.strokeStyle = "rgba(255,255,255,0.28)";
        Lt.lineWidth = 0.0035;
        Lt.beginPath();
        Lt.moveTo(-0.01, -0.014);
        Lt.lineTo(0.025, -0.014);
        Lt.moveTo(-0.01, 0.012);
        Lt.lineTo(0.022, 0.012);
        Lt.stroke();
      }
      Lt.strokeStyle = "rgba(0,0,0,0.45)";
      Lt.lineWidth = 0.003;
      for (const fy of [-0.012, 0, 0.012]) {
        Lt.beginPath();
        Lt.moveTo(0.02, fy);
        Lt.lineTo(0.04, fy);
        Lt.stroke();
      }
    }
    Lt.restore();
  };

  // =========================================================================
  // 3. UPGRADED TORSO / ATHLETIC BODY CONTOUR + AZERBAIJAN OUTFITS (fo)
  // =========================================================================
  window.fo = function (t, e) {
    const o = t.torsoA;
    const sSin = Math.sin(o);
    const aCos = Math.cos(o);
    const i = aCos;
    const l = -sSin;
    const n = t.hip;
    const r = t.sh;
    const h = e.top || "tee";
    const bs = bodyScale(e);

    if (!((t.stand || 0) > 0.3)) {
      Lt.fillStyle = e.pants;
      Lt.beginPath();
      Lt.ellipse(n.x + 0.014 * i, n.y + 0.015, 0.094 * bs, 0.082, o, 0, 7);
      Lt.fill();
      Lt.strokeStyle = Ve;
      Lt.lineWidth = 0.006;
      Lt.stroke();
    }

    // Neck with subtle jaw shadow
    const neckCol = "on" === e.mask ? e.maskc : e.skin;
    Lt.strokeStyle = neckCol;
    Lt.lineWidth = 0.064 * Math.min(1.08, bs);
    Lt.lineCap = "butt";
    Lt.beginPath();
    Lt.moveTo(r.x + 0.015 * i, r.y + 0.015 * l);
    Lt.lineTo(t.head.x, t.head.y - 0.03);
    Lt.stroke();

    const c = (arr, u, v) => arr.push(n.x + i * u * bs + sSin * v, n.y + l * u * bs + aCos * v);
    const d = (arr, u, v) => arr.push(r.x + i * u * bs + sSin * v, r.y + l * u * bs + aCos * v);
    const p = [];

    if ("jersey" === h) {
      c(p, -0.095, -0.02); c(p, -0.115, 0.22); d(p, -0.095, -0.04); d(p, -0.06, 0.04);
      d(p, 0.05, 0.025); d(p, 0.135, -0.05); c(p, 0.125, 0.22); c(p, 0.115, 0.05);
      c(p, 0.11, -0.04); c(p, 0, -0.055); c(p, -0.11, -0.02);
    } else if (Xe(h)) {
      c(p, -0.11, -0.03); c(p, -0.14, 0.22); d(p, -0.11, -0.04); d(p, -0.065, 0.05);
      d(p, 0.055, 0.035); d(p, 0.14, -0.05); c(p, 0.125, 0.22); c(p, 0.12, 0.05);
      c(p, 0.115, -0.05); c(p, 0, -0.075);
    } else {
      c(p, -0.108, -0.05); c(p, -0.128, 0.22); d(p, -0.1, -0.045); d(p, -0.06, 0.04);
      d(p, 0.045, 0.028); d(p, 0.128, -0.06); c(p, 0.118, 0.22); c(p, 0.115, 0.05);
      c(p, 0.112, -0.07); c(p, 0, -0.085); c(p, -0.108, -0.05);
    }

    const baseFill = h === "azflag" ? "#EF3340" : e.jersey;
    Ye(p, baseFill);
    Lt.save();
    Lt.clip();

    // 3D Torso & Chest Contour Shading
    const shadeG = Lt.createLinearGradient(
      r.x - 0.14 * i, r.y - 0.14 * l,
      r.x + 0.15 * i, r.y + 0.15 * l
    );
    shadeG.addColorStop(0, "rgba(0,0,0,0.22)");
    shadeG.addColorStop(0.55, "rgba(255,255,255,0.08)");
    shadeG.addColorStop(1, "rgba(255,255,255,0.14)");
    Lt.fillStyle = shadeG;
    Lt.fillRect(Math.min(n.x, r.x) - 0.35, Math.min(n.y, r.y) - 0.35, 0.7, 0.7);

    if ("azflag" === h) {
      const bTop = [];
      d(bTop, -0.22, 0.12); d(bTop, 0.22, 0.12); d(bTop, 0.22, -0.09); d(bTop, -0.22, -0.09);
      Fe(bTop);
      Lt.fillStyle = "#00B5E2";
      Lt.fill();
      const bBot = [];
      c(bBot, -0.22, 0.14); c(bBot, 0.22, 0.14); c(bBot, 0.22, -0.15); c(bBot, -0.22, -0.15);
      Fe(bBot);
      Lt.fillStyle = "#009739";
      Lt.fill();
      const cx = r.x + 0.042 * i * bs - 0.155 * sSin;
      const cy = r.y + 0.042 * l * bs - 0.155 * aCos;
      Lt.save();
      Lt.translate(cx, cy);
      Lt.rotate(-o);
      drawCrescentStar(-0.008, 0, 0.028, e.jersey2 || "#FFFFFF");
      Lt.restore();
    } else if ("qarabag" === h) {
      const st = [];
      d(st, -0.2, -0.13); d(st, 0.2, -0.13); d(st, 0.2, -0.165); d(st, -0.2, -0.165);
      Fe(st);
      Lt.fillStyle = e.jersey2 || "#D4AF37";
      Lt.fill();
      const cx = r.x + 0.055 * i * bs - 0.135 * sSin;
      const cy = r.y + 0.055 * l * bs - 0.135 * aCos;
      Lt.save();
      Lt.translate(cx, cy);
      Lt.rotate(-o);
      Lt.fillStyle = e.jersey2 || "#D4AF37";
      Lt.beginPath();
      Lt.moveTo(-0.022, 0.026); Lt.lineTo(0.022, 0.026); Lt.lineTo(0.022, -0.008);
      Lt.lineTo(0, -0.032); Lt.lineTo(-0.022, -0.008);
      Lt.closePath();
      Lt.fill();
      Lt.fillStyle = "#101216";
      Lt.font = `900 0.022px ${g}`;
      Lt.textAlign = "center";
      Lt.textBaseline = "middle";
      Lt.scale(1, -1);
      Lt.fillText("Q", 0, 0.002);
      Lt.restore();
    } else if ("baku" === h) {
      const sl = [];
      c(sl, -0.18, 0.24); c(sl, 0.18, 0.04); c(sl, 0.18, -0.04); c(sl, -0.18, 0.16);
      Fe(sl);
      Lt.fillStyle = e.jersey2 || "#FF4733";
      Lt.globalAlpha *= 0.85;
      Lt.fill();
      Lt.globalAlpha /= 0.85;
      const cx = r.x + 0.048 * i * bs - 0.145 * sSin;
      const cy = r.y + 0.048 * l * bs - 0.145 * aCos;
      Lt.save();
      Lt.translate(cx, cy);
      Lt.rotate(-o);
      Lt.fillStyle = "#FFB800";
      for (const [fx, fh] of [[-0.018, 0.042], [0, 0.054], [0.018, 0.038]]) {
        Lt.beginPath();
        Lt.moveTo(fx - 0.007, -0.02);
        Lt.quadraticCurveTo(fx - 0.002, fh * 0.4, fx + 0.004, fh - 0.02);
        Lt.quadraticCurveTo(fx + 0.009, 0, fx + 0.007, -0.02);
        Lt.closePath();
        Lt.fill();
      }
      Lt.restore();
    } else if ("xaribulbul" === h) {
      const cx = r.x + 0.048 * i * bs - 0.145 * sSin;
      const cy = r.y + 0.048 * l * bs - 0.145 * aCos;
      Lt.save();
      Lt.translate(cx, cy);
      Lt.rotate(-o);
      Lt.fillStyle = e.jersey2 || "#F2EFE9";
      Lt.beginPath();
      Lt.ellipse(0, 0.018, 0.01, 0.02, 0, 0, 7);
      Lt.ellipse(-0.018, -0.002, 0.018, 0.009, -0.4, 0, 7);
      Lt.ellipse(0.018, -0.002, 0.018, 0.009, 0.4, 0, 7);
      Lt.fill();
      Lt.fillStyle = "#D4AF37";
      Lt.beginPath();
      Lt.arc(0, 0, 0.008, 0, 7);
      Lt.fill();
      Lt.restore();
    } else if ("jersey" === h) {
      Lt.fillStyle = e.jersey2;
      Lt.beginPath();
      const tArr = [];
      c(tArr, -0.2, 0); c(tArr, -0.04, 0); d(tArr, -0.02, -0.15); d(tArr, -0.2, -0.1);
      Fe(tArr); Lt.fill();
    } else if ("tech" === h) {
      Lt.fillStyle = e.jersey2;
      Lt.beginPath();
      const tArr = [];
      c(tArr, -0.2, -0.1); c(tArr, 0.02, -0.1); c(tArr, 0, 0.1); d(tArr, -0.04, -0.2); d(tArr, -0.2, -0.12);
      Fe(tArr); Lt.globalAlpha *= 0.85; Lt.fill(); Lt.globalAlpha /= 0.85;
    } else if ("ghood" === h) {
      go("goth", t, e);
    } else if ("track" === h) {
      Lt.strokeStyle = e.jersey2;
      Lt.lineWidth = 0.012;
      for (const uOff of [-0.03, 0]) {
        Lt.beginPath();
        const tArr = [];
        c(tArr, uOff, -0.08); d(tArr, uOff - 0.01, -0.06);
        Lt.moveTo(tArr[0], tArr[1]); Lt.lineTo(tArr[2], tArr[3]); Lt.stroke();
      }
    } else if ("tee" !== h) {
      go(h, t, e);
    }

    // Subtle chest-line / fabric fold for realistic body structure
    Lt.strokeStyle = "rgba(0,0,0,0.16)";
    Lt.lineWidth = 0.0045;
    Lt.lineCap = "round";
    const chestX1 = r.x + 0.02 * i * bs - 0.14 * sSin;
    const chestY1 = r.y + 0.02 * l * bs - 0.14 * aCos;
    const chestX2 = r.x + 0.095 * i * bs - 0.13 * sSin;
    const chestY2 = r.y + 0.095 * l * bs - 0.13 * aCos;
    Lt.beginPath();
    Lt.moveTo(chestX1, chestY1);
    Lt.quadraticCurveTo((chestX1 + chestX2) / 2, (chestY1 + chestY2) / 2 - 0.012, chestX2, chestY2);
    Lt.stroke();

    // Ribbed waist hem
    const hem = [];
    c(hem, -0.14, 0.01); c(hem, 0.14, 0.01); c(hem, 0.14, -0.09); c(hem, -0.14, -0.09);
    Fe(hem);
    Lt.fillStyle = "rgba(0,0,0,0.16)";
    Lt.fill();

    if (Xe(h)) {
      Lt.beginPath();
      const pkt = [];
      c(pkt, 0.02, 0.05); c(pkt, 0.145, 0.06); c(pkt, 0.145, 0.2); c(pkt, 0.055, 0.2);
      Fe(pkt);
      Lt.closePath();
      Lt.fillStyle = "rgba(0,0,0,0.18)";
      Lt.fill();
      Lt.strokeStyle = "rgba(255,255,255,0.14)";
      Lt.lineWidth = 0.0035;
      Lt.stroke();

      Lt.strokeStyle = e.jersey2 || "#F2F2EE";
      Lt.lineWidth = 0.006;
      Lt.lineCap = "round";
      for (const dt of [0.04, 0.072]) {
        const x1 = r.x + i * dt * bs;
        const y1 = r.y + l * dt * bs;
        const x2 = r.x + i * (dt + 0.01) * bs - 0.135 * sSin;
        const y2 = r.y + l * (dt + 0.01) * bs - 0.135 * aCos;
        Lt.beginPath();
        Lt.moveTo(x1, y1);
        Lt.lineTo(x2, y2);
        Lt.stroke();
        Lt.fillStyle = "#D4D8E0";
        Lt.beginPath();
        Lt.arc(x2, y2, 0.0045, 0, 7);
        Lt.fill();
      }
    }

    Lt.restore();

    if (Xe(h)) {
      const hoodCol = h === "azflag" ? "#00B5E2" : e.jersey;
      Ye(
        [
          r.x - 0.13 * i * bs + 0.02 * sSin, r.y - 0.13 * l * bs + 0.02 * aCos,
          r.x - 0.15 * i * bs + 0.105 * sSin, r.y - 0.15 * l * bs + 0.105 * aCos,
          r.x - 0.05 * i * bs + 0.082 * sSin, r.y - 0.05 * l * bs + 0.082 * aCos,
          r.x - 0.02 * i * bs + 0.04 * sSin, r.y - 0.02 * l * bs + 0.04 * aCos,
          r.x - 0.06 * i * bs, r.y - 0.06 * l * bs,
        ],
        hoodCol
      );
    }

    Lt.strokeStyle = "jersey" === h ? e.jersey2 : e.jerseyLo;
    Lt.lineWidth = 0.01;
    Lt.beginPath();
    Lt.ellipse(r.x + 0.015 * i, r.y + 0.015 * l, 0.038 * bs, 0.017, o, 0, 7);
    Lt.stroke();

    if ("on" === e.chain) {
      // Chunky Cuban-link metallic chain with specular gleam
      const cx = r.x + 0.022 * i - 0.022 * sSin;
      const cy = r.y + 0.022 * l - 0.022 * aCos;
      Lt.strokeStyle = "rgba(0,0,0,0.45)";
      Lt.lineWidth = 0.011;
      Lt.lineCap = "round";
      Lt.beginPath();
      Lt.arc(cx, cy, 0.04, 0.18, Math.PI - 0.18);
      Lt.stroke();
      Lt.strokeStyle = "#E8ECF4";
      Lt.lineWidth = 0.0075;
      Lt.setLineDash([0.009, 0.004]);
      Lt.beginPath();
      Lt.arc(cx, cy, 0.04, 0.18, Math.PI - 0.18);
      Lt.stroke();
      Lt.setLineDash([]);
    }
  };

  // =========================================================================
  // 4. UPGRADED CHARACTER HEAD/FACE + GANGSTER & BAKU STREET MASKS (uo, ko, mo, xo)
  // =========================================================================
  window.uo = function (t) {
    return "on" === t.mask || "twopiece" === t.mask ? t.maskc : t.skin;
  };

  window.ko = function (t, e, o) {
    // Sharp, confident street-rider eye + sculpted eyebrow
    Lt.fillStyle = "#F5F7FB";
    Lt.beginPath();
    Lt.ellipse(e, o, 0.012, 0.0064, -0.05, 0, 7);
    Lt.fill();
    Lt.fillStyle = "#241912";
    Lt.beginPath();
    Lt.arc(e + 0.0022, o, 0.005, 0, 7);
    Lt.fill();
    Lt.fillStyle = "#08090C";
    Lt.beginPath();
    Lt.arc(e + 0.0026, o, 0.0025, 0, 7);
    Lt.fill();
    Lt.fillStyle = "#FFFFFF";
    Lt.beginPath();
    Lt.arc(e + 0.0042, o + 0.0022, 0.0014, 0, 7);
    Lt.fill();

    // Confident angled brow
    Lt.strokeStyle = "rgba(22,16,12,0.92)";
    Lt.lineWidth = 0.0065;
    Lt.lineCap = "round";
    Lt.beginPath();
    Lt.moveTo(e - 0.017, o + 0.019);
    Lt.quadraticCurveTo(e + 0.002, o + 0.0235, e + 0.019, o + 0.014);
    Lt.stroke();
  };

  window.mo = function (t, e, o) {
    const m = t.mask || "off";
    if (m === "off") return;
    const mc = t.maskc || "#16181E";

    if (m === "on") {
      // Classic Full Street Balaclava with center seam & micro-mesh mouth panel
      Lt.fillStyle = "rgba(0,0,0,0.38)";
      Me(e - 0.036, o - 0.019, 0.074, 0.038, 0.015);
      Lt.fill();
      Lt.fillStyle = t.skin;
      Me(e - 0.031, o - 0.014, 0.064, 0.028, 0.011);
      Lt.fill();
      // Center vertical knit seam
      Lt.strokeStyle = "rgba(255,255,255,0.14)";
      Lt.lineWidth = 0.003;
      Lt.beginPath();
      Lt.moveTo(0.06, -0.11);
      Lt.quadraticCurveTo(0.09, -0.06, 0.105, -0.025);
      Lt.stroke();
      // Breathable mouth vent mesh
      Lt.fillStyle = "rgba(0,0,0,0.32)";
      Me(e - 0.014, o - 0.044, 0.032, 0.017, 0.006);
      Lt.fill();
      return;
    }

    if (m === "twopiece") {
      // Gangster 2-Hole Ski Mask (tight ribbed eye-port + stitched temple crest)
      Lt.fillStyle = "rgba(0,0,0,0.5)";
      Me(e - 0.032, o - 0.015, 0.064, 0.03, 0.013);
      Lt.fill();
      Lt.fillStyle = t.skin;
      Me(e - 0.026, o - 0.011, 0.052, 0.022, 0.009);
      Lt.fill();
      // Ribbed eye-port border stitch
      Lt.strokeStyle = f(mc, "#ffffff", 0.22);
      Lt.lineWidth = 0.004;
      Me(e - 0.031, o - 0.014, 0.062, 0.028, 0.012);
      Lt.stroke();
      // Subtle stitched knit ribs across cheek & jaw
      Lt.strokeStyle = f(mc, "#000000", 0.32);
      Lt.lineWidth = 0.003;
      for (const rx of [0.02, 0.045, 0.07]) {
        Lt.beginPath();
        Lt.moveTo(rx, -0.11);
        Lt.lineTo(rx + 0.015, -0.025);
        Lt.stroke();
      }
      // Small crimson street tag on cheek
      Lt.fillStyle = "#E11D2A";
      Me(0.015, -0.055, 0.022, 0.01, 0.003);
      Lt.fill();
      return;
    }

    Lt.save();
    if (m === "shiesty") {
      // Modern Youth / Baku Street Shiesty (fleece half-balaclava pulled over nose, hair/cap exposed on top)
      const poly = [
        -0.095, -0.01, -0.065, -0.118, 0.088, -0.122, 0.122, -0.064,
        0.134, -0.018, 0.112, 0.002, 0.048, -0.012, -0.04, -0.005
      ];
      oo(poly, mc, true);
      // Contrast fleece piping along top nose-bridge edge
      Lt.strokeStyle = "rgba(255,255,255,0.34)";
      Lt.lineWidth = 0.0045;
      Lt.lineCap = "round";
      Lt.beginPath();
      Lt.moveTo(-0.04, -0.006);
      Lt.quadraticCurveTo(0.048, -0.012, 0.112, 0.001);
      Lt.stroke();
      // Subtle fleece contour seam + mini street swoosh/crest on cheek
      Lt.strokeStyle = f(mc, "#000000", 0.3);
      Lt.lineWidth = 0.004;
      Lt.beginPath();
      Lt.moveTo(0.035, -0.016);
      Lt.quadraticCurveTo(0.06, -0.06, 0.055, -0.115);
      Lt.stroke();
      Lt.fillStyle = "#FFFFFF";
      Lt.beginPath();
      Lt.moveTo(0.008, -0.046);
      Lt.quadraticCurveTo(0.022, -0.056, 0.036, -0.042);
      Lt.quadraticCurveTo(0.02, -0.048, 0.008, -0.046);
      Lt.fill();
    } else if (m === "bandana") {
      // Gangster / Street Paisley Bandana tied over nose & jaw with back knot
      const poly = [
        -0.096, -0.022, -0.058, -0.124, 0.078, -0.126, 0.118, -0.068,
        0.133, -0.018, 0.108, 0.004, 0.045, -0.014, -0.052, -0.01
      ];
      oo(poly, mc, true);
      // Crisp paisley/street graphic dots & folded creases
      Lt.strokeStyle = "rgba(255,255,255,0.36)";
      Lt.lineWidth = 0.0042;
      Lt.lineCap = "round";
      Lt.beginPath();
      Lt.moveTo(0.005, -0.022);
      Lt.quadraticCurveTo(0.06, -0.03, 0.118, -0.038);
      Lt.moveTo(-0.02, -0.055);
      Lt.quadraticCurveTo(0.042, -0.072, 0.108, -0.076);
      Lt.stroke();
      // White paisley accent drops
      Lt.fillStyle = "rgba(255,255,255,0.45)";
      for (const [px, py] of [[0.045, -0.046], [0.082, -0.052], [0.062, -0.088], [0.02, -0.078]]) {
        Lt.beginPath();
        Lt.arc(px, py, 0.0038, 0, 7);
        Lt.fill();
      }
      // Tied bandana knot tails at back
      Lt.fillStyle = f(mc, "#000000", 0.22);
      Lt.beginPath();
      Lt.moveTo(-0.09, -0.028);
      Lt.lineTo(-0.135, -0.048);
      Lt.lineTo(-0.12, -0.068);
      Lt.closePath();
      Lt.fill();
    } else if (m === "gaiter") {
      // Baku Street Neck Gaiter / Buff (tight athletic fit with Baku red/gold trim)
      const poly = [
        -0.086, -0.015, -0.055, -0.12, 0.086, -0.122, 0.12, -0.065,
        0.132, -0.02, 0.108, 0.0, 0.045, -0.014, -0.04, -0.008
      ];
      oo(poly, mc, true);
      // Sleek Baku crimson/gold top trim stripe
      Lt.strokeStyle = "#E11D2A";
      Lt.lineWidth = 0.0055;
      Lt.lineCap = "round";
      Lt.beginPath();
      Lt.moveTo(-0.035, -0.01);
      Lt.quadraticCurveTo(0.045, -0.016, 0.106, -0.002);
      Lt.stroke();
      Lt.strokeStyle = "#D4AF37";
      Lt.lineWidth = 0.0025;
      Lt.beginPath();
      Lt.moveTo(-0.03, -0.017);
      Lt.quadraticCurveTo(0.045, -0.023, 0.104, -0.009);
      Lt.stroke();
    } else if (m === "chrome") {
      // Gangster / Street Art Chrome Fang & Grillz Half-Mask
      const poly = [
        -0.092, -0.016, -0.055, -0.122, 0.088, -0.122, 0.12, -0.064,
        0.133, -0.018, 0.11, 0.002, 0.045, -0.014, -0.042, -0.008
      ];
      oo(poly, mc, true);
      // Sleek chrome/silver street-art mouth print
      Lt.strokeStyle = "#E8ECF4";
      Lt.lineWidth = 0.0045;
      Lt.lineCap = "round";
      Lt.beginPath();
      Lt.moveTo(0.032, -0.052);
      Lt.quadraticCurveTo(0.075, -0.066, 0.114, -0.048);
      Lt.stroke();
      for (const gx of [0.052, 0.068, 0.084, 0.1]) {
        Lt.beginPath();
        Lt.moveTo(gx, -0.048);
        Lt.lineTo(gx - 0.002, -0.066);
        Lt.stroke();
      }
      // Subtle gold accent fang corner
      Lt.fillStyle = "#D4AF37";
      Lt.beginPath();
      Lt.moveTo(0.038, -0.052);
      Lt.lineTo(0.046, -0.072);
      Lt.lineTo(0.052, -0.055);
      Lt.closePath();
      Lt.fill();
    }
    Lt.restore();
  };

  window.xo = function (t) {
    const e = uo(t);
    const fullBalaclava = "on" === t.mask || "twopiece" === t.mask;
    oo(
      [
        -0.105, 0.02, -0.11, -0.05, -0.07, -0.1, -0.02, -0.125, 0.04, -0.13,
        0.085, -0.122, 0.1, -0.1, 0.103, -0.082, 0.112, -0.074, 0.11, -0.06,
        0.12, -0.048, 0.134, -0.028, 0.124, -0.012, 0.112, 0.004, 0.112, 0.03,
        0.106, 0.07, 0.085, 0.12, 0.02, 0.152, -0.06, 0.14, -0.105, 0.085,
      ],
      e,
      true
    );

    if (!fullBalaclava) {
      Lt.save();
      // Jawline & cheekbone contour for sharper face realism
      Lt.strokeStyle = f(t.skin, "#000000", 0.25);
      Lt.lineWidth = 0.0052;
      Lt.lineCap = "round";
      Lt.beginPath();
      Lt.moveTo(-0.026, -0.078);
      Lt.quadraticCurveTo(0.042, -0.108, 0.092, -0.098);
      Lt.stroke();
      // Detailed ear helix + inner shadow
      Lt.fillStyle = f(t.skin, "#000000", 0.12);
      Lt.beginPath();
      Lt.ellipse(-0.016, -0.012, 0.013, 0.02, -0.15, 0, 7);
      Lt.fill();
      Lt.strokeStyle = f(t.skin, "#000000", 0.28);
      Lt.lineWidth = 0.004;
      Lt.beginPath();
      Lt.arc(-0.016, -0.012, 0.014, 0.9, 4.3);
      Lt.stroke();
      // Nose bridge & confident mouth line (when unmasked)
      if ("off" === (t.mask || "off")) {
        Lt.strokeStyle = "rgba(80,40,30,0.58)";
        Lt.lineWidth = 0.0048;
        Lt.beginPath();
        Lt.moveTo(0.084, -0.078);
        Lt.lineTo(0.107, -0.075);
        Lt.stroke();
      }
      Lt.restore();
    }

    ko(0, 0.088, 0.004);
    mo(t, 0.09, 0.006);
  };

  // =========================================================================
  // 5. UPGRADED HELMETS, CARBON SHELL & IRIDIUM GOGGLES (Io)
  // =========================================================================
  const LENS_GRADS = {
    iridium: ["#00E5FF", "#7B2CBF", "#FF2A6D"],
    smoke: ["#4A5568", "#1A1D24", "#090A0D"],
    amber: ["#FFE066", "#FF8C00", "#8A2B00"],
    clear: ["rgba(225,245,255,0.45)", "rgba(180,210,235,0.25)", "rgba(120,150,180,0.35)"],
  };

  const origIo = window.Io;
  window.Io = function (t, e) {
    const hstyle = e.hstyle || "full";
    if (hstyle !== "full") {
      origIo(t, e);
      return;
    }

    // Ultra-detailed Full-Face MX Helmet
    Lt.save();
    Lt.translate(t.head.x, t.head.y);
    Lt.rotate(t.headRot);
    const pt = (arr) => eo(arr, bo.ox, bo.oy, bo.s, false);
    const shellPoly = pt(So);
    const solidMode = e.hsolid || "off";
    const secCol = solidMode === "on" ? e.helmet : e.helmet2;

    oo(shellPoly, e.helmet, true);
    Lt.save();
    Pe(shellPoly);
    Lt.clip();

    // Carbon Fiber Weave or Two-Tone lower shell
    if (solidMode === "carbon") {
      Lt.fillStyle = "rgba(0,0,0,0.38)";
      for (let gx = -0.18; gx < 0.18; gx += 0.016) {
        Lt.fillRect(gx, -0.16, 0.008, 0.34);
      }
      Lt.fillStyle = "rgba(255,255,255,0.06)";
      for (let gy = -0.16; gy < 0.18; gy += 0.016) {
        Lt.fillRect(-0.18, gy, 0.36, 0.008);
      }
    } else if (solidMode === "off") {
      Pe(pt(vo));
      Lt.fillStyle = secCol;
      Lt.fill();
    }

    // 3D Gloss Specular Highlight
    const sheen = Lt.createLinearGradient(0, 0.02, 0, 0.12);
    sheen.addColorStop(0, "rgba(255,255,255,0)");
    sheen.addColorStop(1, "rgba(255,255,255,0.38)");
    Lt.fillStyle = sheen;
    Lt.beginPath();
    Lt.ellipse(-0.02, 0.064, 0.145, 0.056, -0.08, 0, 7);
    Lt.fill();

    // Aero brow & crown intake vents
    Lt.fillStyle = "rgba(10,12,16,0.72)";
    Lt.beginPath();
    Lt.ellipse(-0.02, 0.095, 0.036, 0.008, 0.12, 0, 7);
    Lt.fill();
    Lt.restore();

    // Goggle strap & eye-port
    const frontGog = "on" === e.goggles && "front" === (e.gogpos || "front");
    if (!frontGog) {
      Lt.fillStyle = "#16181D";
      Pe(pt(To));
      Lt.fill();
      Lt.save();
      Pe(pt(Fo));
      Lt.clip();
      Lt.fillStyle = uo(e);
      Lt.fillRect(0, -0.1, 0.2, 0.2);
      const gx = (283 - bo.ox) * bo.s;
      const gy = (bo.oy - 190) * bo.s;
      mo(e, gx + 0.006, gy);
      ko(0, gx + 0.012, gy);
      Lt.restore();
    } else {
      const gc = e.goggc || "#16181D";
      const gx = 0.09;
      const gy = 0.006;
      const gw = 0.08;
      const gh = 0.064;

      // Woven silicone-grip strap
      Lt.save();
      Pe(shellPoly);
      Lt.clip();
      Lt.strokeStyle = f(gc, "#000000", 0.32);
      Lt.lineWidth = 0.036;
      Lt.lineCap = "butt";
      Lt.beginPath();
      Lt.moveTo(gx - gw / 2 + 0.006, gy + 0.002);
      Lt.quadraticCurveTo(-0.02, gy + 0.03, -0.17, gy + 0.012);
      Lt.stroke();
      Lt.strokeStyle = "rgba(255,255,255,0.22)";
      Lt.lineWidth = 0.004;
      Lt.beginPath();
      Lt.moveTo(gx - gw / 2 + 0.006, gy + 0.014);
      Lt.quadraticCurveTo(-0.02, gy + 0.042, -0.17, gy + 0.024);
      Lt.stroke();
      Lt.restore();

      // Dual-density goggle frame + iridium lens
      Lt.save();
      Lt.translate(gx, gy);
      Lt.fillStyle = gc;
      Me(-gw / 2, -gh / 2, gw, gh, 0.022);
      Lt.fill();
      Lt.strokeStyle = Ve;
      Lt.lineWidth = 0.005;
      Lt.stroke();

      const lensStops = LENS_GRADS[e.goglens || "iridium"] || LENS_GRADS.iridium;
      const lg = Lt.createLinearGradient(-0.01, gh / 2, 0.025, -gh / 2);
      lg.addColorStop(0, lensStops[0]);
      lg.addColorStop(0.5, lensStops[1]);
      lg.addColorStop(1, lensStops[2]);
      Lt.fillStyle = lg;
      Me(gw / 2 - 0.024, -gh / 2 + 0.005, 0.028, gh - 0.01, 0.01);
      Lt.fill();
      Lt.strokeStyle = "rgba(255,255,255,0.35)";
      Lt.lineWidth = 0.003;
      Lt.stroke();
      // Diagonal mirror reflection streak
      Lt.fillStyle = "rgba(255,255,255,0.52)";
      Lt.fillRect(gw / 2 - 0.012, -gh / 2 + 0.011, 0.0045, 0.42 * gh);
      Lt.restore();
    }

    // Chin-bar vent mesh
    Lt.fillStyle = "rgba(0,0,0,0.42)";
    Pe(pt(Mo));
    Lt.fill();
    Lt.strokeStyle = "rgba(255,255,255,0.18)";
    Lt.lineWidth = 0.003;
    for (let vi = 0; vi < 4; vi++) {
      const vp = pt([310 + 8 * vi, 266, 314 + 8 * vi, 284]);
      Lt.beginPath();
      Lt.moveTo(vp[0], vp[1]);
      Lt.lineTo(vp[2], vp[3]);
      Lt.stroke();
    }

    // Peak / Visor + Alloy Mounting Bolt
    const peakPts = pt(wo);
    oo(peakPts, secCol, true);
    Lt.save();
    Pe(peakPts);
    Lt.clip();
    Lt.strokeStyle = "rgba(255,255,255,0.35)";
    Lt.lineWidth = 0.004;
    Lt.beginPath();
    Lt.moveTo(peakPts[0] + 0.01, peakPts[1] - 0.004);
    Lt.lineTo(peakPts[6], peakPts[7] - 0.006);
    Lt.stroke();
    Lt.restore();

    // Titanium visor screw
    const boltPt = pt([236, 120]);
    Lt.fillStyle = "#D5DAE2";
    Lt.beginPath();
    Lt.arc(boltPt[0], boltPt[1], 0.0065, 0, 7);
    Lt.fill();
    Lt.strokeStyle = "#14161A";
    Lt.lineWidth = 0.002;
    Lt.stroke();

    Lt.restore();
  };

  // =========================================================================
  // 6. UPGRADED PANTS, SHORTS & AZERBAIJAN YOUTH STREETWEAR (ro)
  // =========================================================================
  if (typeof so !== "undefined") {
    so.classic = [0.138, 0.116, 0.112, 0.102];
    so.cargo = [0.166, 0.148, 0.144, 0.122];
    so.trackpants = [0.154, 0.134, 0.128, 0.106];
  }

  const origRo = window.ro;
  window.ro = function (t, e, o, a) {
    const d = e.pstyle || "jeans";
    const i = void 0 !== a ? a : !o;
    const l = o;
    const n = !l || (t.cross > 0.5 && !i);
    const r = i ? t.knee : t.kneeF;
    const h = i ? t.ank : t.ankF;
    const c = l ? e.pantsFar : e.pants;

    // Sweatshorts (Spor Şort — Mahalle / Baku street style)
    if (d === "sweatshorts") {
      const origStyle = e.pstyle;
      e.pstyle = "shorts";
      origRo(t, e, o, a);
      e.pstyle = origStyle;

      // Draw crisp side athletic stripe + hem trim along thigh
      const hipPt = i && t.hipN ? t.hipN : !i && t.hipF ? t.hipF : t.hip;
      const endX = s(hipPt.x, r.x, 0.82);
      const endY = s(hipPt.y, r.y, 0.82);
      const vx = endX - hipPt.x;
      const vy = endY - hipPt.y;
      const len = Math.hypot(vx, vy) || 1;
      const nx = -vy / len;
      const ny = vx / len;

      Lt.save();
      // White/contrast twin sport stripes on outer thigh
      Lt.strokeStyle = l ? "rgba(235,238,244,0.45)" : "rgba(255,255,255,0.88)";
      Lt.lineWidth = 0.008;
      Lt.lineCap = "round";
      for (const off of [-0.012, 0.006]) {
        Lt.beginPath();
        Lt.moveTo(hipPt.x + nx * off, hipPt.y + ny * off);
        Lt.lineTo(endX + nx * off, endY + ny * off);
        Lt.stroke();
      }
      // Crisp lower hem cuff
      Lt.strokeStyle = f(c, "#000000", 0.32);
      Lt.lineWidth = 0.007;
      Lt.beginPath();
      Lt.moveTo(endX - nx * 0.072, endY - ny * 0.072);
      Lt.lineTo(endX + nx * 0.072, endY + ny * 0.072);
      Lt.stroke();
      Lt.restore();
      return;
    }

    origRo(t, e, o, a);

    if (d === "jorts" || d === "shorts") return;

    // Extra realistic fabric & streetwear detailing for full-length pants
    const hipPt = i && t.hipN ? t.hipN : !i && t.hipF ? t.hipF : t.hip;
    const tx = r.x - hipPt.x;
    const ty = r.y - hipPt.y;
    const tLen = Math.hypot(tx, ty) || 1;
    const tnx = -ty / tLen;
    const tny = tx / tLen;

    const sx = h.x - r.x;
    const sy = h.y + 0.03 - r.y;
    const sLen = Math.hypot(sx, sy) || 1;
    const snx = -sy / sLen;
    const sny = sx / sLen;

    Lt.save();
    if (d === "trackpants") {
      // Iconic 3-stripe / twin-stripe Azerbaijani youth track pants
      const stripeCol = l ? "rgba(220,224,232,0.42)" : (e.jersey2 || "#F4F5F8");
      Lt.strokeStyle = stripeCol;
      Lt.lineWidth = 0.0065;
      Lt.lineCap = "round";
      for (const off of [-0.014, 0, 0.014]) {
        Lt.beginPath();
        Lt.moveTo(hipPt.x + tnx * off, hipPt.y + tny * off);
        Lt.lineTo(r.x + tnx * off, r.y + tny * off);
        Lt.lineTo(h.x + snx * off, h.y + 0.025 + sny * off);
        Lt.stroke();
      }
      // Ankle rib cuff
      Lt.strokeStyle = f(c, "#000000", 0.35);
      Lt.lineWidth = 0.011;
      Lt.beginPath();
      Lt.moveTo(h.x - snx * 0.046, h.y + 0.025 - sny * 0.046);
      Lt.lineTo(h.x + snx * 0.046, h.y + 0.025 + sny * 0.046);
      Lt.stroke();
    } else if (d === "cargo") {
      // 3D Cargo Thigh Pocket + Flap + Snap
      const px = s(hipPt.x, r.x, 0.52);
      const py = s(hipPt.y, r.y, 0.52);
      const ang = Math.atan2(ty, tx);
      Lt.save();
      Lt.translate(px, py);
      Lt.rotate(ang);
      Lt.fillStyle = f(c, "#000000", 0.16);
      Me(-0.055, -0.048, 0.105, 0.088, 0.012);
      Lt.fill();
      Lt.strokeStyle = f(c, "#000000", 0.42);
      Lt.lineWidth = 0.004;
      Lt.stroke();
      // Top pocket flap
      Lt.fillStyle = f(c, "#ffffff", 0.07);
      Me(-0.055, 0.012, 0.105, 0.028, 0.007);
      Lt.fill();
      Lt.stroke();
      // Metallic snap button
      Lt.fillStyle = "#C9CDD6";
      Lt.beginPath();
      Lt.arc(0, 0.022, 0.005, 0, 7);
      Lt.fill();
      Lt.restore();

      // Knee articulation seam + cuffed ankle
      Lt.strokeStyle = f(c, "#000000", 0.24);
      Lt.lineWidth = 0.004;
      Lt.beginPath();
      Lt.moveTo(r.x - tnx * 0.058, r.y - tny * 0.058);
      Lt.lineTo(r.x + tnx * 0.058, r.y + tny * 0.058);
      Lt.stroke();
    } else if (d === "classic") {
      // Tailored pressed trouser crease + sharp hem
      Lt.strokeStyle = f(c, "#ffffff", 0.14);
      Lt.lineWidth = 0.004;
      Lt.lineCap = "round";
      Lt.beginPath();
      Lt.moveTo(hipPt.x + tnx * 0.015, hipPt.y + tny * 0.015);
      Lt.lineTo(r.x + tnx * 0.015, r.y + tny * 0.015);
      Lt.lineTo(h.x + snx * 0.012, h.y + 0.028 + sny * 0.012);
      Lt.stroke();
    } else {
      // Denim seam & subtle knee fade for jeans / baggy / stacked
      Lt.strokeStyle = f(c, "#ffffff", 0.1);
      Lt.lineWidth = 0.005;
      Lt.lineCap = "round";
      Lt.beginPath();
      Lt.moveTo(s(hipPt.x, r.x, 0.2), s(hipPt.y, r.y, 0.2));
      Lt.lineTo(r.x, r.y);
      Lt.stroke();
      if (d === "stacked") {
        for (const frac of [0.76, 0.86, 0.94]) {
          const fx = s(r.x, h.x, frac);
          const fy = s(r.y, h.y + 0.03, frac);
          Lt.strokeStyle = f(c, "#000000", 0.25);
          Lt.lineWidth = 0.0045;
          Lt.beginPath();
          Lt.moveTo(fx - snx * 0.062, fy - sny * 0.062);
          Lt.lineTo(fx + snx * 0.062, fy + sny * 0.062);
          Lt.stroke();
        }
      }
    }
    Lt.restore();
  };

  // =========================================================================
  // 7. UPGRADED HELMETS + BASEBALL CAPS (FRONT/BACK) + BEANIE (Io)
  // =========================================================================
  const prevIo = window.Io;
  window.Io = function (t, e) {
    const hs = e.hstyle || "full";

    if (hs === "cap" || hs === "capback" || hs === "beanie") {
      Lt.save();
      Lt.translate(t.head.x, t.head.y);
      Lt.rotate(t.headRot);

      const isMask = "on" === e.mask || "twopiece" === e.mask;
      const headFill = uo(e);

      // Base head + neck/face
      Lt.fillStyle = headFill;
      Lt.beginPath();
      Lt.ellipse(-0.005, 0.025, 0.11, 0.115, 0.1, 0, 7);
      Lt.fill();
      Lt.strokeStyle = Ve;
      Lt.lineWidth = 0.006;
      Lt.stroke();
      xo(e);

      // Detailed fade haircut when no mask
      if (!isMask) {
        oo(
          [
            0.088, 0.045, 0.072, 0.105, 0, 0.142, -0.078, 0.122, -0.118, 0.058,
            -0.114, -0.015, -0.088, -0.045, -0.068, 0.012, -0.032, 0.042, 0.03, 0.06,
          ],
          e.hair || "#181412",
          true
        );
      }

      const capCol = e.helmet || "#14161C";
      const capTrim = e.helmet2 || "#E11D2A";

      if (hs === "beanie") {
        // Ribbed knit street beanie
        Lt.fillStyle = capCol;
        Lt.beginPath();
        Lt.ellipse(-0.008, 0.066, 0.118, 0.095, -0.06, -0.15, Math.PI + 0.15);
        Lt.closePath();
        Lt.fill();
        Lt.strokeStyle = Ve;
        Lt.lineWidth = 0.006;
        Lt.stroke();

        // Knit vertical rib lines
        Lt.strokeStyle = f(capCol, "#000000", 0.28);
        Lt.lineWidth = 0.0035;
        for (const rx of [-0.075, -0.04, 0, 0.04, 0.075]) {
          Lt.beginPath();
          Lt.moveTo(rx, 0.062);
          Lt.quadraticCurveTo(rx * 0.7, 0.12, rx * 0.35, 0.155);
          Lt.stroke();
        }

        // Folded ribbed cuff
        Lt.fillStyle = f(capCol, "#ffffff", 0.06);
        Me(-0.125, 0.034, 0.236, 0.048, 0.018);
        Lt.fill();
        Lt.strokeStyle = Ve;
        Lt.lineWidth = 0.0055;
        Lt.stroke();

        // Front woven street patch
        Lt.fillStyle = capTrim;
        Me(0.03, 0.044, 0.046, 0.026, 0.005);
        Lt.fill();
        Lt.strokeStyle = "rgba(255,255,255,0.4)";
        Lt.lineWidth = 0.0025;
        Lt.stroke();
      } else {
        const back = hs === "capback";
        Lt.save();
        if (back) Lt.scale(-1, 1);

        // 6-panel baseball cap crown
        Lt.fillStyle = capCol;
        Lt.beginPath();
        Lt.moveTo(-0.122, 0.038);
        Lt.bezierCurveTo(-0.125, 0.14, -0.04, 0.168, 0.02, 0.162);
        Lt.bezierCurveTo(0.088, 0.155, 0.118, 0.105, 0.112, 0.046);
        Lt.closePath();
        Lt.fill();
        Lt.strokeStyle = Ve;
        Lt.lineWidth = 0.006;
        Lt.stroke();

        // Top button & stitched panel seam
        Lt.fillStyle = capTrim;
        Lt.beginPath();
        Lt.arc(-0.004, 0.164, 0.009, 0, 7);
        Lt.fill();
        Lt.strokeStyle = f(capCol, "#ffffff", 0.18);
        Lt.lineWidth = 0.003;
        Lt.beginPath();
        Lt.moveTo(-0.004, 0.16);
        Lt.quadraticCurveTo(0.025, 0.11, 0.02, 0.046);
        Lt.stroke();

        // Curved cap brim / visor
        Lt.fillStyle = f(capCol, "#000000", 0.15);
        Lt.beginPath();
        Lt.moveTo(0.082, 0.056);
        Lt.quadraticCurveTo(0.168, 0.054, 0.225, 0.028);
        Lt.quadraticCurveTo(0.228, 0.015, 0.205, 0.012);
        Lt.quadraticCurveTo(0.145, 0.032, 0.082, 0.036);
        Lt.closePath();
        Lt.fill();
        Lt.strokeStyle = Ve;
        Lt.lineWidth = 0.0055;
        Lt.stroke();

        // Contrast under-brim trim
        Lt.strokeStyle = capTrim;
        Lt.lineWidth = 0.004;
        Lt.beginPath();
        Lt.moveTo(0.092, 0.034);
        Lt.quadraticCurveTo(0.155, 0.028, 0.208, 0.014);
        Lt.stroke();

        // Front embroidered crest or rear snapback strap
        if (!back) {
          Lt.fillStyle = capTrim;
          Me(0.042, 0.072, 0.036, 0.034, 0.006);
          Lt.fill();
          Lt.fillStyle = "#FFFFFF";
          Lt.font = `900 0.022px ${g}`;
          Lt.textAlign = "center";
          Lt.textBaseline = "middle";
          Lt.scale(1, -1);
          Lt.fillText("K", 0.06, -0.089);
        } else {
          // Rear snapback arch cutout & plastic strap
          Lt.fillStyle = headFill;
          Lt.beginPath();
          Lt.arc(-0.095, 0.044, 0.026, 0, Math.PI);
          Lt.fill();
          Lt.fillStyle = capTrim;
          Me(-0.122, 0.036, 0.054, 0.014, 0.004);
          Lt.fill();
        }
        Lt.restore();
      }

      Lt.restore();
      return;
    }

    // Call previous Io (handles "full" MX helmet + "half", "lid", "german", "none")
    prevIo(t, e);

    // Add extra crisp rim / visor gloss on half, lid, german helmets
    if (hs === "half" || hs === "lid" || hs === "german") {
      Lt.save();
      Lt.translate(t.head.x, t.head.y);
      Lt.rotate(t.headRot);
      const sheen = Lt.createLinearGradient(0, 0.05, 0, 0.14);
      sheen.addColorStop(0, "rgba(255,255,255,0)");
      sheen.addColorStop(1, "rgba(255,255,255,0.28)");
      Lt.fillStyle = sheen;
      Lt.beginPath();
      Lt.ellipse(-0.015, 0.095, 0.095, 0.032, -0.08, 0, 7);
      Lt.fill();
      Lt.restore();
    }
  };
})();
