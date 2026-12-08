(() => {
  "use strict";

  const BIKE_THEMES = {
    varg: {
      brand: "STARK VARG",
      sub: "CNC GÜÇ MODU",
      accent: "#FF3B2F",
      glow: "rgba(255, 59, 47, 0.45)",
      screenBg: "#0B0E14",
      bezel: "cnc-silver",
      hasSpeed: true,
    },
    sur: {
      brand: "WASP X",
      sub: "STOK LCD",
      accent: "#D7B56D",
      glow: "rgba(215, 181, 109, 0.4)",
      screenBg: "#0C1210",
      bezel: "anodized-dark",
      hasSpeed: true,
    },
    vtb: {
      brand: "WASP X · BAC",
      sub: "PRO TFT",
      accent: "#FF5A36",
      glow: "rgba(255, 90, 54, 0.48)",
      screenBg: "#090B10",
      bezel: "carbon-pro",
      hasSpeed: true,
    },
    swf: {
      brand: "E-RIDE PRO",
      sub: "YARIŞ TFT",
      accent: "#4AD7FF",
      glow: "rgba(74, 215, 255, 0.45)",
      screenBg: "#080D14",
      bezel: "carbon-pro",
      hasSpeed: true,
    },
    uw: {
      brand: "ULTRA WASP",
      sub: "ÇİFT TFT",
      accent: "#D7B56D",
      glow: "rgba(215, 181, 109, 0.45)",
      screenBg: "#090C11",
      bezel: "titanium",
      hasSpeed: true,
    },
    uwc: {
      brand: "ULTRA WASP · PRO",
      sub: "YARIŞ PANELİ",
      accent: "#3DDC84",
      glow: "rgba(61, 220, 132, 0.45)",
      screenBg: "#080E0C",
      bezel: "carbon-pro",
      hasSpeed: true,
    },
    egg: {
      brand: "TALARIA",
      sub: "OLED PANEL",
      accent: "#FF4D4D",
      glow: "rgba(255, 77, 77, 0.45)",
      screenBg: "#07090D",
      bezel: "anodized-dark",
      hasSpeed: true,
    },
    thr: {
      brand: "TUTTIO",
      sub: "SPOR LCD",
      accent: "#FF3B47",
      glow: "rgba(255, 59, 71, 0.45)",
      screenBg: "#0B0C12",
      bezel: "anodized-dark",
      hasSpeed: true,
    },
    rtr: {
      brand: "ETM RTR",
      sub: "SOKAK TFT",
      accent: "#5CE1E6",
      glow: "rgba(92, 225, 230, 0.45)",
      screenBg: "#080D12",
      bezel: "titanium",
      hasSpeed: true,
    },
    blk: {
      brand: "STEALTH",
      sub: "KARBON TFT",
      accent: "#A6E8C0",
      glow: "rgba(166, 232, 192, 0.42)",
      screenBg: "#07090B",
      bezel: "carbon-pro",
      hasSpeed: true,
    },
  };

  function getTheme(bikeId, kind) {
    if (bikeId === "ktm450") {
      return Object.assign({}, BIKE_THEMES.varg, {
        brand: "KTM 450 SMR",
        sub: "SUPERMOTO",
        accent: "#FF6B1A",
        glow: "rgba(255,107,26,0.45)",
      });
    }
    if (bikeId === "r1m") {
      return Object.assign({}, BIKE_THEMES.rtr, {
        brand: "APEX R1M",
        sub: "YARIŞ TFT",
        accent: "#38BDF8",
        glow: "rgba(56,189,248,0.45)",
      });
    }
    if (kind === "blk") {
      const name = bikeId === "rogue" ? "ROGUE" : "ZOMA";
      return Object.assign({}, BIKE_THEMES.blk, {
        brand: name,
        accent: bikeId === "rogue" ? "#3DDC84" : "#FF3B47",
        glow: bikeId === "rogue" ? "rgba(61,220,132,0.45)" : "rgba(255,59,71,0.45)",
      });
    }
    return BIKE_THEMES[kind] || BIKE_THEMES.sur;
  }

  function buildClusterHTML(bikeId, kind) {
    const modeSpec = typeof ys !== "undefined" && ys[bikeId];
    const names = modeSpec ? modeSpec.names : ["ECO", "SPORT"];
    const theme = getTheme(bikeId, kind);

    const pills = names
      .map(
        (n, idx) =>
          `<span class="kd-pill" data-idx="${idx}">${n}</span>`
      )
      .join("");

    const pips = names
      .map((_, idx) => `<i class="kd-pip" data-idx="${idx}"></i>`)
      .join("");

    const rpmSegs = Array.from({ length: 12 }, (_, i) => {
      const cls = i >= 9 ? "red" : i >= 6 ? "amber" : "norm";
      return `<i class="kd-rseg ${cls}" data-seg="${i}"></i>`;
    }).join("");

    if (kind === "varg") {
      // Stark Varg / KTM 450 CNC Billet Handlebar Map Switch + Integrated Speed OLED
      return `
        <div class="kd-cluster kd-varg kd-${theme.bezel}" style="--kd-accent:${theme.accent};--kd-glow:${theme.glow};--kd-scr:${theme.screenBg}">
          <div class="kd-bolts" aria-hidden="true"><span></span><span></span></div>
          <div class="kd-head">
            <span class="kd-brand">${theme.brand}</span>
            <span class="kd-sub">${theme.sub}</span>
          </div>
          <div class="kd-varg-body">
            <div class="kd-shift-col">
              <button type="button" class="dbtn kd-sbtn up" data-act="up" aria-label="Güç modunu artır">
                <span class="kd-cap">
                  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </span>
                <em class="kd-blbl">+ MOD</em>
              </button>
              <button type="button" class="dbtn kd-sbtn down" data-act="down" aria-label="Güç modunu azalt">
                <span class="kd-cap">
                  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </span>
                <em class="kd-blbl">− MOD</em>
              </button>
            </div>
            <div class="kd-oled">
              <div class="kd-glare" aria-hidden="true"></div>
              <div class="kd-pips dpips">${pips}</div>
              <div class="kd-spd-row">
                <span class="kd-spd spd">0</span>
                <span class="kd-unit unit">MPH</span>
              </div>
              <div class="kd-mode-big mode">${names[0]}</div>
              <div class="kd-rpm">${rpmSegs}</div>
              <div class="kd-pills">${pills}</div>
            </div>
          </div>
        </div>
      `;
    }

    // Full Motorsport Cockpit TFT/LCD Cluster with Integrated Gear/Mode Shifters
    return `
      <div class="kd-cluster kd-tft kd-${theme.bezel}" style="--kd-accent:${theme.accent};--kd-glow:${theme.glow};--kd-scr:${theme.screenBg}">
        <div class="kd-bolts" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
        <div class="kd-head">
          <span class="kd-brand">${theme.brand}</span>
          <div class="kd-flags">
            <span class="kd-flag" data-flag="whl">TKR</span>
            <span class="kd-flag" data-flag="tc">ÇKŞ</span>
            <span class="kd-flag" data-flag="brk">FRN</span>
          </div>
          <span class="kd-sub">${theme.sub}</span>
        </div>

        <div class="kd-main">
          <div class="kd-shift-rail">
            <button type="button" class="dbtn kd-paddle up" data-act="up" aria-label="Vites / Mod Yukarı">
              <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span>+</span>
            </button>
            <div class="kd-pips dpips">${pips}</div>
            <button type="button" class="dbtn kd-paddle down" data-act="down" aria-label="Vites / Mod Aşağı">
              <span>−</span>
              <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>

          <div class="kd-screen">
            <div class="kd-glare" aria-hidden="true"></div>
            <div class="kd-rpm">${rpmSegs}</div>
            <div class="kd-spd-row">
              <span class="kd-spd spd">0</span>
              <div class="kd-unit-col">
                <span class="kd-unit unit">MPH</span>
                <span class="kd-mode-tag mode">${names[0]}</span>
              </div>
            </div>
            <div class="kd-thr-track"><i class="kd-thr-fill"></i></div>
            <div class="kd-pills">${pills}</div>
          </div>
        </div>
      </div>
    `;
  }

  function enhanceSpeedBox() {
    const hSpeed = document.getElementById("hSpeed");
    if (!hSpeed || hSpeed.dataset.kdEnhanced) return;
    hSpeed.dataset.kdEnhanced = "1";

    const bar = document.createElement("div");
    bar.className = "ks-rpm-bar";
    bar.setAttribute("aria-hidden", "true");
    bar.innerHTML = Array.from({ length: 10 }, (_, i) => {
      const cls = i >= 8 ? "red" : i >= 5 ? "amber" : "norm";
      return `<i class="ks-seg ${cls}"></i>`;
    }).join("");
    hSpeed.appendChild(bar);
  }

  function installOverhaul() {
    if (typeof ms === "undefined" || typeof cs === "undefined") return;
    if (ms.__kdInstalled) return;
    ms.__kdInstalled = true;

    enhanceSpeedBox();

    const origBuild = ms.build.bind(ms);
    ms.build = function () {
      const dashEl = hs("hDash");
      const bikeId = W.data.bike;
      const kind = this.kindFor(bikeId);
      this.id = bikeId;
      this.kind = kind;
      this.last.sp = null;
      this.last.u = null;

      dashEl.classList.toggle("none", !kind);
      dashEl.dataset.kind = kind || "";
      document.body.classList.toggle("dashspd", !!kind);
      document.body.classList.toggle("hasdash", !!kind);
      document.body.classList.toggle("dash-egg", "egg" === kind);

      const wrap = dashEl.querySelector(".dwrap");
      if (wrap) {
        wrap.innerHTML = kind ? buildClusterHTML(bikeId, kind) : "";
      }
      this.refresh(false);
    };

    ms.refresh = function (flash) {
      if (!this.kind) return;
      const bikeId = this.id;
      const modeSpec = ys[bikeId];
      if (!modeSpec) return;
      const idx = gs.idx(bikeId);
      const dashEl = hs("hDash");

      dashEl.querySelectorAll(".mode").forEach((el) => {
        el.textContent = modeSpec.names[idx];
      });
      dashEl.querySelectorAll(".kd-pill").forEach((el, i) => {
        el.classList.toggle("active", i === idx);
      });
      dashEl.querySelectorAll(".kd-pip").forEach((el, i) => {
        el.classList.toggle("on", i <= idx);
      });

      if (flash) {
        dashEl.classList.remove("flash");
        void dashEl.offsetWidth;
        dashEl.classList.add("flash");
      }
    };

    ms.update = function () {
      if (!this.kind) return;
      if (this.id !== W.data.bike) this.build();

      const dashEl = hs("hDash");
      const speedVal = G.speed(et.v);
      const spStr =
        this.kind === "thr" || this.kind === "blk"
          ? speedVal.toFixed(1)
          : String(Math.round(speedVal));

      if (spStr !== this.last.sp) {
        this.last.sp = spStr;
        dashEl.querySelectorAll(".spd").forEach((el) => {
          el.textContent = spStr;
        });
      }

      const unitStr = G.speedLabel().toUpperCase();
      if (unitStr !== this.last.u) {
        this.last.u = unitStr;
        dashEl.querySelectorAll(".unit").forEach((el) => {
          el.textContent = unitStr;
        });
      }

      // Live RPM / Power segments
      const topSpd = tt && tt.b && tt.b.top ? tt.b.top : 30;
      const spdRatio = Math.min(1, Math.max(0, et.v / topSpd));
      const thrVal = typeof _ !== "undefined" && _.throttle ? _.throttle() : 0;
      const brkVal = typeof _ !== "undefined" && _.brake ? _.brake() : 0;
      const loadRatio = Math.min(1, Math.max(spdRatio, thrVal * 0.75));

      const segs = dashEl.querySelectorAll(".kd-rseg");
      const litCount = Math.round(loadRatio * segs.length);
      for (let i = 0; i < segs.length; i++) {
        segs[i].classList.toggle("on", i < litCount);
      }

      const thrFill = dashEl.querySelector(".kd-thr-fill");
      if (thrFill) {
        thrFill.style.width = Math.round(thrVal * 100) + "%";
      }

      const whlFlag = dashEl.querySelector('[data-flag="whl"]');
      if (whlFlag) whlFlag.classList.toggle("on", !!Mt.wActive);

      const tcFlag = dashEl.querySelector('[data-flag="tc"]');
      if (tcFlag) tcFlag.classList.toggle("on", !!(typeof _ !== "undefined" && _.tc));

      const brkFlag = dashEl.querySelector('[data-flag="brk"]');
      if (brkFlag) brkFlag.classList.toggle("on", brkVal > 0.08);
    };

    // Hook cs.updateHud for live speed bar, wheelie glow, flow heat, and throttle fill
    const origUpdateHud = cs.updateHud.bind(cs);
    cs.updateHud = function () {
      origUpdateHud();

      const hWheelie = hs("hWheelie");
      if (hWheelie) {
        hWheelie.classList.toggle("is-wheelie", !!Mt.wActive);
      }

      const hFlow = hs("hFlow");
      if (hFlow) {
        hFlow.classList.toggle("is-hot", Mt.mult >= 3 || Mt.flow > 0.72);
      }

      const hSpeed = hs("hSpeed");
      if (hSpeed && !document.body.classList.contains("dashspd")) {
        const topSpd = tt && tt.b && tt.b.top ? tt.b.top : 30;
        const ratio = Math.min(1, Math.max(0, et.v / topSpd));
        const segs = hSpeed.querySelectorAll(".ks-seg");
        const lit = Math.round(ratio * segs.length);
        for (let i = 0; i < segs.length; i++) {
          segs[i].classList.toggle("on", i < lit);
        }
        hSpeed.classList.toggle("is-fast", ratio > 0.8);
      }

      // Live touch gas fill bar
      const gasFill = hs("tGasFill");
      if (gasFill && typeof _ !== "undefined" && _.touch) {
        const g = _.touch.gasOn ? _.touch.gas : 0;
        gasFill.style.height = Math.round(g * 100) + "%";
      }
    };

    // Rebuild immediately if currently in gameplay or HUD edit
    if (!cs.el.hud.hidden) {
      ms.build();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installOverhaul);
  } else {
    installOverhaul();
  }
  window.addEventListener("load", installOverhaul);
})();
