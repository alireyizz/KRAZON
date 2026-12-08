(() => {
  "use strict";

  let rootEl = null;
  let scoreVal, multVal, flowLeds = [], wDistVal, wBestVal, wLed, wUnitEl;
  const cache = {
    score: -1,
    mult: -1,
    flowN: -1,
    wd: -999,
    wUnit: "",
    wBest: "",
    wLive: null,
  };

  function ensureDom() {
    if (rootEl) return rootEl;
    const hud = document.getElementById("hud");
    if (!hud) return null;

    rootEl = document.createElement("div");
    rootEl.id = "kzHud";
    rootEl.innerHTML = `
      <div class="kz-pod kz-tl" id="kzScorePod">
        <div class="kz-head">
          <span class="kz-kicker">TELEMETRİ · SKOR</span>
          <span class="kz-mult" id="kzMult">×1</span>
        </div>
        <div class="kz-num-row">
          <b class="kz-big" id="kzScore">0</b>
          <small class="kz-unit">PTS</small>
        </div>
        <div class="kz-leds" id="kzFlowLeds" aria-hidden="true"></div>
      </div>

      <div class="kz-pod kz-tr" id="kzWheeliePod">
        <div class="kz-head">
          <span class="kz-led-dot" id="kzWLed"></span>
          <span class="kz-kicker">TEK TEKER</span>
        </div>
        <div class="kz-num-row kz-right">
          <b class="kz-big" id="kzWDist">0</b>
          <small class="kz-unit" id="kzWUnit">m</small>
        </div>
        <div class="kz-sub" id="kzWBest">REKOR 0 m</div>
      </div>
    `;
    hud.appendChild(rootEl);

    scoreVal = rootEl.querySelector("#kzScore");
    multVal = rootEl.querySelector("#kzMult");
    wDistVal = rootEl.querySelector("#kzWDist");
    wUnitEl = rootEl.querySelector("#kzWUnit");
    wBestVal = rootEl.querySelector("#kzWBest");
    wLed = rootEl.querySelector("#kzWLed");

    const fWrap = rootEl.querySelector("#kzFlowLeds");
    if (fWrap) {
      for (let i = 0; i < 10; i++) {
        const s = document.createElement("i");
        fWrap.appendChild(s);
        flowLeds.push(s);
      }
    }
    return rootEl;
  }

  function update() {
    if (typeof Hs === "undefined" || Hs.state !== "play") return;
    const el = ensureDom();
    if (!el) return;

    if (typeof Mt !== "undefined") {
      const sc = Math.round(Mt.score || 0);
      if (sc !== cache.score) {
        cache.score = sc;
        if (scoreVal) scoreVal.textContent = sc.toLocaleString();
      }

      const mult = Mt.mult || 1;
      if (mult !== cache.mult) {
        cache.mult = mult;
        if (multVal) multVal.textContent = "×" + mult;
      }

      const flowN = Math.round((Mt.flow || 0) * 10);
      if (flowN !== cache.flowN) {
        cache.flowN = flowN;
        for (let i = 0; i < flowLeds.length; i++) {
          flowLeds[i].className = i < flowN ? (i >= 7 ? "on red" : i >= 4 ? "on amber" : "on") : "";
        }
      }

      if (typeof G !== "undefined") {
        const wd = Math.round(G.dist(Mt.wActive ? Mt.wDist : Mt.lastW));
        if (wd !== cache.wd) {
          cache.wd = wd;
          if (wDistVal) wDistVal.textContent = String(wd);
        }

        const wU = G.distLabel();
        if (wU !== cache.wUnit) {
          cache.wUnit = wU;
          if (wUnitEl) wUnitEl.textContent = wU;
        }

        if (typeof W !== "undefined") {
          const best = W.best();
          const bestTxt = "REKOR " + G.fmtDist(Math.max(best.wheelie || 0, Mt.wActive ? Mt.wDist : 0));
          if (bestTxt !== cache.wBest) {
            cache.wBest = bestTxt;
            if (wBestVal) wBestVal.textContent = bestTxt;
          }
        }
      }

      const live = !!Mt.wActive;
      if (live !== cache.wLive) {
        cache.wLive = live;
        if (wLed) wLed.className = "kz-led-dot" + (live ? " live" : "");
      }
    }
  }

  // Brand-new realistic Motorsport Digital Inclinometer drawn on Canvas
  function drawInclinometer() {
    if (typeof Hs === "undefined" || (Hs.state !== "play" && Hs.state !== "crashed")) return;
    if (typeof Lt === "undefined" || typeof et === "undefined" || typeof tt === "undefined") return;

    const isStoppie = (et.sp || 0) > 0.004 && !et.crashed;
    const rad = isStoppie ? et.sp : Math.max(0, et.th || 0);
    const deg = Math.round((rad * 180) / Math.PI);
    const balRad = isStoppie ? tt.spBal : et.bal || tt.bal;
    const limRad = isStoppie ? tt.spBal + 0.45 : et.tailLim || tt.tailAngle;
    const assist = m.assist[W.data.assist];
    const sweet = Mt.sweetHalf(assist);

    const cx = Dt * 0.5;
    const cy = Math.max(14, (typeof Gt !== "undefined" ? 16 * Gt : 16)) + 52 * Gt;
    const r = Math.min(54 * Gt, Dt * 0.12);
    const maxA = 100 * (Math.PI / 180);
    const mapA = (a) => Math.PI + Math.max(0, Math.min(1, a / maxA)) * Math.PI;

    Lt.save();
    Lt.fillStyle = "rgba(10,12,17,0.86)";
    Lt.beginPath();
    Lt.arc(cx, cy, r + 6 * Gt, Math.PI, 0);
    Lt.closePath();
    Lt.fill();
    Lt.strokeStyle = "rgba(255,42,56,0.45)";
    Lt.lineWidth = 1.6 * Gt;
    Lt.stroke();

    Lt.lineWidth = 6 * Gt;
    Lt.lineCap = "butt";
    Lt.strokeStyle = "rgba(255,255,255,0.10)";
    Lt.beginPath();
    Lt.arc(cx, cy, r - 6 * Gt, Math.PI, 0);
    Lt.stroke();

    Lt.strokeStyle = "#3DDC84";
    Lt.beginPath();
    Lt.arc(cx, cy, r - 6 * Gt, mapA(balRad - sweet), mapA(balRad + sweet));
    Lt.stroke();

    Lt.strokeStyle = "#FF2A38";
    Lt.beginPath();
    Lt.arc(cx, cy, r - 6 * Gt, mapA(limRad), 0);
    Lt.stroke();

    Lt.strokeStyle = "rgba(255,255,255,0.45)";
    Lt.lineWidth = 1.2 * Gt;
    for (let d = 0; d <= 90; d += 15) {
      const ang = mapA((d * Math.PI) / 180);
      Lt.beginPath();
      Lt.moveTo(cx + Math.cos(ang) * (r - 1 * Gt), cy + Math.sin(ang) * (r - 1 * Gt));
      Lt.lineTo(cx + Math.cos(ang) * (r - 9 * Gt), cy + Math.sin(ang) * (r - 9 * Gt));
      Lt.stroke();
    }

    const nAng = mapA(rad);
    Lt.strokeStyle = "#FF2A38";
    Lt.lineWidth = 2.6 * Gt;
    Lt.lineCap = "round";
    Lt.beginPath();
    Lt.moveTo(cx, cy);
    Lt.lineTo(cx + Math.cos(nAng) * (r - 2 * Gt), cy + Math.sin(nAng) * (r - 2 * Gt));
    Lt.stroke();

    Lt.fillStyle = "#FFFFFF";
    Lt.beginPath();
    Lt.arc(cx, cy, 3.5 * Gt, 0, 7);
    Lt.fill();

    Lt.fillStyle = "rgba(12,14,19,0.92)";
    Me(cx - 24 * Gt, cy - 22 * Gt, 48 * Gt, 18 * Gt, 4 * Gt);
    Lt.fill();
    Lt.strokeStyle = Math.abs(rad - balRad) < sweet ? "#3DDC84" : "#E11D2A";
    Lt.lineWidth = 1.3 * Gt;
    Lt.stroke();
    Lt.fillStyle = "#FFFFFF";
    Lt.font = `900 ${Math.round(12 * Gt)}px ${y}`;
    Lt.textAlign = "center";
    Lt.textBaseline = "middle";
    Lt.fillText(deg + "°", cx, cy - 13 * Gt);

    if (et.scraping && !et.crashed) {
      const rem = Math.max(0, m.scrapeMax - et.tail) / m.scrapeMax;
      Lt.fillStyle = "rgba(10,12,17,0.9)";
      Me(cx - 40 * Gt, cy + 5 * Gt, 80 * Gt, 7 * Gt, 3 * Gt);
      Lt.fill();
      Lt.fillStyle = rem > 0.35 ? "#FFB800" : "#FF2A38";
      Me(cx - 39 * Gt, cy + 6 * Gt, 78 * Gt * rem, 5 * Gt, 2 * Gt);
      Lt.fill();
    }

    Lt.restore();
  }

  window.KRAZON_SPORT_HUD = {
    update,
    drawInclinometer,
  };
})();
