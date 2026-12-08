(() => {
  "use strict";

  const FLAGS = [
    {
      id: "none",
      name: "Bayrak Yok",
      sub: "Klasik sade arka kuyruk görünümü",
      svg: `<svg viewBox="0 0 90 60" class="flag-svg"><rect width="90" height="60" rx="5" fill="#14161D"/><path d="M26 16 L64 44 M64 16 L26 44" stroke="#5E6573" stroke-width="4" stroke-linecap="round"/></svg>`,
    },
    {
      id: "tr",
      name: "Türkiye Bayrağı",
      sub: "Al bayrak · Ay ve 5 köşeli yıldız",
      svg: `<svg viewBox="0 0 90 60" class="flag-svg" aria-hidden="true">
        <defs>
          <linearGradient id="fgWaveTR" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#000" stop-opacity=".18"/>
            <stop offset=".25" stop-color="#fff" stop-opacity=".14"/>
            <stop offset=".55" stop-color="#000" stop-opacity=".16"/>
            <stop offset=".8" stop-color="#fff" stop-opacity=".12"/>
            <stop offset="1" stop-color="#000" stop-opacity=".2"/>
          </linearGradient>
        </defs>
        <rect width="90" height="60" rx="4" fill="#E30A17"/>
        <circle cx="33.5" cy="30" r="14.5" fill="#FFFFFF"/>
        <circle cx="37.2" cy="30" r="11.6" fill="#E30A17"/>
        <polygon fill="#FFFFFF" points="58.0,30.0 53.1,31.6 53.1,36.8 50.0,32.6 45.1,34.2 48.1,30.0 45.1,25.8 50.0,27.4 53.1,23.2 53.1,28.4"/>
        <rect width="90" height="60" rx="4" fill="url(#fgWaveTR)"/>
      </svg>`,
    },
    {
      id: "az",
      name: "Azerbaycan Bayrağı",
      sub: "Üç renkli bayrak · Hilal ve 8 köşeli yıldız",
      svg: `<svg viewBox="0 0 90 60" class="flag-svg" aria-hidden="true">
        <defs>
          <linearGradient id="fgWaveAZ" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#000" stop-opacity=".18"/>
            <stop offset=".25" stop-color="#fff" stop-opacity=".14"/>
            <stop offset=".55" stop-color="#000" stop-opacity=".16"/>
            <stop offset=".8" stop-color="#fff" stop-opacity=".12"/>
            <stop offset="1" stop-color="#000" stop-opacity=".2"/>
          </linearGradient>
        </defs>
        <clipPath id="azClip"><rect width="90" height="60" rx="4"/></clipPath>
        <g clip-path="url(#azClip)">
          <rect y="0" width="90" height="20" fill="#00B5E2"/>
          <rect y="20" width="90" height="20" fill="#EF3340"/>
          <rect y="40" width="90" height="20" fill="#509E2F"/>
          <circle cx="43.5" cy="30" r="8.6" fill="#FFFFFF"/>
          <circle cx="45.8" cy="30" r="6.9" fill="#EF3340"/>
          <polygon fill="#FFFFFF" points="55.5,24.2 57.1,27.8 61.0,27.2 58.6,30.0 61.0,32.8 57.1,32.2 55.5,35.8 53.9,32.2 50.0,32.8 52.4,30.0 50.0,27.2 53.9,27.8"/>
          <rect width="90" height="60" fill="url(#fgWaveAZ)"/>
        </g>
      </svg>`,
    },
  ];

  // Custom rear-fender mount coordinates & pole angle per bike model
  const BIKE_MOUNTS = {
    lbx:   { x: -0.020, y: 0.635, angle: 0.24, baseScale: 1.00 },
    eride: { x: -0.020, y: 0.635, angle: 0.24, baseScale: 1.00 },
    tal:   { x: -0.040, y: 0.600, angle: 0.26, baseScale: 0.98 },
    ub:    { x: -0.190, y: 0.652, angle: 0.28, baseScale: 1.04 },
    varg:  { x: -0.240, y: 0.655, angle: 0.28, baseScale: 1.06 },
    tut:   { x: -0.075, y: 0.460, angle: 0.22, baseScale: 0.86 },
    etm:   { x: -0.095, y: 0.570, angle: 0.24, baseScale: 0.92 },
    zoma:  { x: -0.095, y: 0.548, angle: 0.23, baseScale: 0.92 },
    rogue: { x: -0.045, y: 0.570, angle: 0.24, baseScale: 0.92 },
    ktm450:{ x: -0.140, y: 0.675, angle: 0.27, baseScale: 1.04 },
    r1m:   { x: -0.095, y: 0.725, angle: 0.25, baseScale: 1.02 },
  };

  function getActiveFlag() {
    return (typeof W !== "undefined" && W.data && W.data.flag) || "none";
  }

  function getFlagScale() {
    const raw = typeof W !== "undefined" && W.data && Number(W.data.flagScale);
    return raw >= 0.7 && raw <= 1.8 ? raw : 1.0;
  }

  function setFlag(id) {
    if (typeof W === "undefined" || !W.data) return;
    W.data.flag = id;
    if (typeof W.save === "function") W.save();
    if (typeof ns !== "undefined" && ns.click) ns.click();
    if (typeof showMech === "function") {
      if (id === "tr") showMech("Türkiye bayrağı arka kuyruğa takıldı!");
      else if (id === "az") showMech("Azerbaycan bayrağı arka kuyruğa takıldı!");
      else showMech("Bayrak çıkarıldı.");
    }
  }

  function setFlagScale(val) {
    if (typeof W === "undefined" || !W.data) return;
    const clamped = Math.max(0.7, Math.min(1.8, Number(val) || 1.0));
    W.data.flagScale = Math.round(clamped * 100) / 100;
    if (typeof W.save === "function") W.save();
  }

  function renderTab(container, refreshFn) {
    const cur = getActiveFlag();
    const curScale = getFlagScale();

    const wrap = document.createElement("div");
    wrap.className = "flag-grid";

    for (const f of FLAGS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "flag-card";
      btn.setAttribute("aria-pressed", f.id === cur ? "true" : "false");
      btn.innerHTML = `
        <div class="flag-prev">${f.svg}</div>
        <div class="flag-info">
          <b>${f.name}</b>
          <small>${f.sub}</small>
        </div>
        <span class="flag-tag">${f.id === cur ? "TAKILI" : "SEÇ"}</span>
      `;
      btn.addEventListener("click", () => {
        setFlag(f.id);
        if (typeof refreshFn === "function") refreshFn();
      });
      wrap.appendChild(btn);
    }

    // Flag size slider control
    const sizeBox = document.createElement("div");
    sizeBox.className = "flag-size-box";
    const pct = Math.round(curScale * 100);
    const head = document.createElement("div");
    head.className = "flag-size-head";
    const lbl = document.createElement("span");
    lbl.textContent = "Bayrak Boyutu";
    const outEl = document.createElement("output");
    outEl.id = "flagSizeOut";
    outEl.textContent = pct + "%";
    head.appendChild(lbl);
    head.appendChild(outEl);
    const rangeEl = document.createElement("input");
    rangeEl.type = "range";
    rangeEl.id = "flagSizeRange";
    rangeEl.min = "70";
    rangeEl.max = "180";
    rangeEl.step = "5";
    rangeEl.value = String(pct);
    sizeBox.appendChild(head);
    sizeBox.appendChild(rangeEl);
    rangeEl.addEventListener("input", (e) => {
      const v = Number(e.target.value);
      outEl.textContent = v + "%";
      setFlagScale(v / 100);
    });
    wrap.appendChild(sizeBox);

    container.appendChild(wrap);
  }

  function drawStar(ctx, cx, cy, outerR, innerR, points, rotOffset) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = rotOffset + (i * Math.PI) / points;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }

  function drawOnBike(bikeDef) {
    const id = getActiveFlag();
    if (id !== "tr" && id !== "az") return;
    if (typeof Lt === "undefined") return;

    const bikeId = bikeDef && bikeDef.id;
    const mount = (bikeId && BIKE_MOUNTS[bikeId]) || {
      x: ((bikeDef && bikeDef.b && bikeDef.b.geo && bikeDef.b.geo.tail && bikeDef.b.geo.tail[0]) || -0.1) + 0.04,
      y: ((bikeDef && bikeDef.b && bikeDef.b.geo && bikeDef.b.geo.tail && bikeDef.b.geo.tail[1]) || 0.6) - 0.02,
      angle: 0.24,
      baseScale: 1.0,
    };

    const totalScale = (mount.baseScale || 1.0) * getFlagScale();
    const speed = typeof et !== "undefined" ? Math.max(0, et.v || 0) : 0;
    const t = typeof Bt !== "undefined" ? Bt.t || 0 : 0;
    const waveFreq = 7.5 + Math.min(18, speed * 0.85);
    const waveAmp = (0.012 + Math.min(0.022, speed * 0.0012)) * totalScale;

    const isGarage = typeof Hs !== "undefined" && (Hs.state === "garage" || Hs.state === "build");
    const bikePitch = !isGarage && typeof et !== "undefined" ? (et.th || 0) : 0;
    const windTilt = Math.min(0.24, speed * 0.011);
    const springSway = Math.sin(t * 3.6) * (0.015 + Math.min(0.03, speed * 0.0015));
    // Counter-rotate with wheelie pitch so the pole always points upward-backward and never touches the ground
    const worldAngle = Math.min(0.82, Math.max(0.14, mount.angle + windTilt + springSway + bikePitch * 0.22));
    const dynAngle = worldAngle - bikePitch;

    Lt.save();
    Lt.translate(mount.x, mount.y);
    Lt.rotate(dynAngle);

    // Chrome/Carbon flag pole (scales gently with flag size)
    const poleH = 0.24 + 0.12 * totalScale;
    Lt.strokeStyle = "#181A20";
    Lt.lineWidth = 0.014;
    Lt.lineCap = "round";
    Lt.beginPath();
    Lt.moveTo(0, 0);
    Lt.lineTo(0, poleH);
    Lt.stroke();

    Lt.strokeStyle = "#D4D8DF";
    Lt.lineWidth = 0.007;
    Lt.beginPath();
    Lt.moveTo(0, 0.01);
    Lt.lineTo(0, poleH);
    Lt.stroke();

    // Finial chrome tip
    Lt.fillStyle = "#F0F4FA";
    Lt.beginPath();
    Lt.arc(0, poleH + 0.006, 0.009, 0, 7);
    Lt.fill();

    // Flag dimensions scaled by user's size slider + bike scale
    const fw = 0.30 * totalScale;
    const fh = 0.19 * totalScale;
    const yTop = poleH - 0.01;
    const yBot = yTop - fh;
    const segs = 12;

    const waveY = (u) => Math.sin(t * waveFreq - u * 5.2) * waveAmp * Math.pow(u, 0.85);

    for (let s = 0; s < segs; s++) {
      const u0 = s / segs;
      const u1 = (s + 1) / segs;
      const x0 = -u0 * fw;
      const x1 = -u1 * fw;
      const w0 = waveY(u0);
      const w1 = waveY(u1);

      const slope = Math.cos(t * waveFreq - ((u0 + u1) * 0.5) * 5.2);
      const shade = slope * 0.14 * Math.min(1, u0 * 2 + 0.2);

      if (id === "tr") {
        Lt.fillStyle = "#E30A17";
        Lt.beginPath();
        Lt.moveTo(x0, yTop + w0);
        Lt.lineTo(x1 - 0.002, yTop + w1);
        Lt.lineTo(x1 - 0.002, yBot + w1);
        Lt.lineTo(x0, yBot + w0);
        Lt.closePath();
        Lt.fill();
      } else {
        const band = fh / 3;
        const cols = ["#00B5E2", "#EF3340", "#509E2F"];
        for (let b = 0; b < 3; b++) {
          const bTop = yTop - b * band;
          const bBot = bTop - band;
          Lt.fillStyle = cols[b];
          Lt.beginPath();
          Lt.moveTo(x0, bTop + w0);
          Lt.lineTo(x1 - 0.002, bTop + w1);
          Lt.lineTo(x1 - 0.002, bBot + w1);
          Lt.lineTo(x0, bBot + w0);
          Lt.closePath();
          Lt.fill();
        }
      }

      if (Math.abs(shade) > 0.01) {
        Lt.fillStyle = shade > 0 ? `rgba(255,255,255,${shade.toFixed(3)})` : `rgba(0,0,0,${(-shade).toFixed(3)})`;
        Lt.beginPath();
        Lt.moveTo(x0, yTop + w0);
        Lt.lineTo(x1 - 0.002, yTop + w1);
        Lt.lineTo(x1 - 0.002, yBot + w1);
        Lt.lineTo(x0, yBot + w0);
        Lt.closePath();
        Lt.fill();
      }
    }

    if (id === "tr") {
      const cu = 0.36;
      const cy = (yTop + yBot) * 0.5 + waveY(cu);
      const cx = -cu * fw;
      Lt.fillStyle = "#FFFFFF";
      Lt.beginPath();
      Lt.arc(cx, cy, 0.044 * totalScale, 0, 7);
      Lt.fill();
      Lt.fillStyle = "#E30A17";
      Lt.beginPath();
      Lt.arc(cx - 0.011 * totalScale, cy, 0.035 * totalScale, 0, 7);
      Lt.fill();
      const su = 0.58;
      const sx = -su * fw;
      const sy = (yTop + yBot) * 0.5 + waveY(su);
      Lt.fillStyle = "#FFFFFF";
      drawStar(Lt, sx, sy, 0.022 * totalScale, 0.0088 * totalScale, 5, Math.PI);
    } else {
      const cu = 0.46;
      const cy = (yTop + yBot) * 0.5 + waveY(cu);
      const cx = -cu * fw;
      Lt.fillStyle = "#FFFFFF";
      Lt.beginPath();
      Lt.arc(cx, cy, 0.026 * totalScale, 0, 7);
      Lt.fill();
      Lt.fillStyle = "#EF3340";
      Lt.beginPath();
      Lt.arc(cx - 0.007 * totalScale, cy, 0.021 * totalScale, 0, 7);
      Lt.fill();
      const su = 0.59;
      const sx = -su * fw;
      const sy = (yTop + yBot) * 0.5 + waveY(su);
      Lt.fillStyle = "#FFFFFF";
      drawStar(Lt, sx, sy, 0.016 * totalScale, 0.0072 * totalScale, 8, 0);
    }

    Lt.restore();
  }

  window.KRAZON_FLAGS = {
    FLAGS,
    BIKE_MOUNTS,
    getActiveFlag,
    getFlagScale,
    setFlag,
    setFlagScale,
    renderTab,
    drawOnBike,
  };
})();
