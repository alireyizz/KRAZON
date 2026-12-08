(() => {
  "use strict";

  const ADMIN_PASS = "5139";

  const state = {
    enabled: false,
    botActive: false,
    seqIdx: 0,
    seqTimer: 0,
    swapDone: false,
    thr: 0,
    brk: 0,
    noHandCooldown: 0,
    installed: false,
  };

  // Birbirine bağlı, akıcı ve sakin tempolu akrobasi sekansı (gaz kesmeden yüksek hız + sweet-spot)
  const STUNT_SEQ = [
    { key: "stand", hand: "none", dur: 4.5, swapAt: 2.2 }, // 1. Sele Üstü + Ayak Değişimi
    { key: "stand", hand: "lh",   dur: 4.8, swapAt: 0   }, // 2. Sele Üstü + Tek El (doğal devam)
    { key: "knee",  hand: "lh",   dur: 4.6, swapAt: 2.3 }, // 3. Diz Kır (akıcı geçiş) + Diz Değişimi + Tek El
    { key: "side",  hand: "lh",   dur: 4.8, swapAt: 2.4 }, // 4. Yan Oturuş (akıcı geçiş) + Yan Geçiş + Tek El
    { key: "cross", hand: "none", dur: 4.5, swapAt: 0   }, // 5. Çapraz (hız toplama)
    { key: "fob",   hand: "lh",   dur: 4.6, swapAt: 0   }, // 6. Ayak Gidona + Tek El
  ];

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function clearTrickLatches() {
    if (typeof _ !== "undefined" && _.lat) {
      _.lat.stand = false;
      _.lat.knee = false;
      _.lat.side = false;
      _.lat.cross = false;
      _.lat.fob = false;
      _.lat.surf = false;
      _.ksTap = false;
      _.ohTap = false;
      _.lhTap = false;
      _.nhTap = false;
    }
    if (typeof et !== "undefined") {
      et.ohLatch = false;
      et.lhLatch = false;
    }
  }

  function syncBodyAndUI() {
    document.body.classList.toggle("admin-mode", state.enabled);
    document.body.classList.toggle("admin-bot-on", state.enabled && state.botActive);

    const setBtn = document.getElementById("bAdminMode");
    if (setBtn) {
      setBtn.textContent = state.enabled ? "Admin Modu: Açık (Kapat)" : "Admin Modu: Kapalı";
      setBtn.classList.toggle("admin-on", state.enabled);
    }

    const hudBtn = document.getElementById("adminModeBtn");
    if (hudBtn) {
      hudBtn.hidden = !state.enabled;
      hudBtn.classList.toggle("active", state.enabled && state.botActive);
      hudBtn.setAttribute("aria-pressed", state.enabled && state.botActive ? "true" : "false");
      const sub = hudBtn.querySelector(".admin-btn-sub");
      if (sub) {
        sub.textContent = state.botActive ? "AKTİF · OTO AKROBASİ" : "BAŞLAT";
      }
    }
  }

  function setAdminEnabled(val) {
    state.enabled = !!val;
    if (!state.enabled) {
      setBotActive(false);
    }
    if (typeof W !== "undefined" && W.data) {
      W.data.adminMode = state.enabled;
      try { W.save(); } catch (e) {}
    }
    syncBodyAndUI();
  }

  function setBotActive(val) {
    const next = !!(val && state.enabled);
    if (state.botActive === next) return;
    state.botActive = next;
    state.seqIdx = 0;
    state.seqTimer = 0;
    state.swapDone = false;
    state.thr = 0;
    state.brk = 0;
    state.noHandCooldown = 0;
    if (!next) {
      clearTrickLatches();
    } else if (typeof Pt !== "undefined" && typeof Hs !== "undefined" && Hs.state === "play") {
      Pt.add("ADMIN MODE AKTİF · OTO AKROBASİ", "#FF3B2F", 1.25);
    }
    syncBodyAndUI();
  }

  function openPassModal() {
    const modal = document.getElementById("adminPassModal");
    const inp = document.getElementById("adminPassInput");
    const err = document.getElementById("adminPassErr");
    if (!modal || !inp) return;
    if (err) {
      err.textContent = "";
      err.hidden = true;
    }
    inp.value = "";
    modal.hidden = false;
    setTimeout(() => {
      try { inp.focus(); } catch (e) {}
    }, 30);
  }

  function closePassModal() {
    const modal = document.getElementById("adminPassModal");
    if (modal) modal.hidden = true;
  }

  function submitPass() {
    const inp = document.getElementById("adminPassInput");
    const err = document.getElementById("adminPassErr");
    if (!inp) return;
    if (inp.value.trim() === ADMIN_PASS) {
      closePassModal();
      setAdminEnabled(true);
      if (typeof ns !== "undefined" && ns.chime) ns.chime(2);
    } else {
      if (err) {
        err.textContent = "Hatalı şifre! Tekrar deneyin.";
        err.hidden = false;
      }
      inp.value = "";
      try { inp.focus(); } catch (e) {}
      if (typeof ns !== "undefined" && ns.click) ns.click();
    }
  }

  function stepAdminBot(dt) {
    if (typeof et === "undefined" || typeof tt === "undefined" || typeof _ === "undefined") return;
    if (et.crashed) {
      state.thr = 0;
      state.brk = 0;
      return;
    }

    state.noHandCooldown = Math.max(0, state.noHandCooldown - dt);

    // En yüksek puan veren denge açısı (sweet spot içinde agresif hızlanma eğimi)
    const baseBal = et.stand > 0.5 ? tt.standBal : tt.bal;
    const topTarget = Math.max(18, (tt.top || 24) * 0.85);
    const speedBias = et.v < topTarget ? -0.095 : -0.04;
    const targetTh = baseBal + speedBias;
    const predTh = et.th + 0.20 * et.om;
    const err = targetTh - predTh;

    // 1. Ön teker yerdeyse: yüksek hıza çıkıp kaldır (Pop)
    if (et.th < 0.14) {
      clearTrickLatches();
      state.thr = 1.0;
      state.brk = 0;
      const launchSpeed = Math.min(13.5, (tt.top || 20) * 0.65);
      if (et.v >= launchSpeed && et.popCd <= 0 && !et.air) {
        _.popQueued = true;
      }
      return;
    }

    // 2. Havadaysa (rampadan uçuş): inişte arka teker üstünde kalacak şekilde dengele
    if (et.air) {
      if (err > 0.03) {
        state.thr = 0.85;
        state.brk = 0;
      } else if (err < -0.03) {
        state.thr = 0;
        state.brk = 0.75;
      } else {
        state.thr = 0.25;
        state.brk = 0;
      }
      return;
    }

    // 3. Kaza önleme (Loop-out koruması)
    const tailLimit = (tt.tailAngle || 1.32) - 0.14;
    if (et.th > tailLimit || (et.om > 1.55 && et.th > baseBal + 0.06)) {
      et.ohLatch = false;
      et.lhLatch = false;
      state.noHandCooldown = 0.6;
      state.thr = 0;
      state.brk = 1.0;
      return;
    }

    // 4. Tek tekerdeyken sweet-spot PD kontrolü (gereksiz fren yapmadan maksimum hız)
    if (err > 0) {
      state.thr = clamp(0.62 + err * 20, 0.55, 1.0);
      state.brk = 0;
    } else if (err < -0.045 || (et.th > baseBal + 0.04 && et.om > 0.35)) {
      state.thr = 0;
      state.brk = clamp(-err * 10, 0.10, 0.85);
    } else {
      state.thr = 0.32;
      state.brk = 0;
    }

    // 5. Havalı akrobasi hareketlerini sırayla uygula (en az 0.24 rad ve hız > 4.0)
    if (et.th > 0.24 && et.v > 4.0) {
      state.seqTimer += dt;
      const cur = STUNT_SEQ[state.seqIdx];
      if (state.seqTimer >= cur.dur) {
        state.seqTimer = 0;
        state.swapDone = false;
        state.seqIdx = (state.seqIdx + 1) % STUNT_SEQ.length;
      }

      const active = STUNT_SEQ[state.seqIdx];
      // Geçişlerde sadece istenen pozu aktif et
      for (const k of ["stand", "knee", "side", "cross", "fob", "surf"]) {
        _.lat[k] = (k === active.key);
      }

      // Poz içi ekstra hareket (Ayak değişimi / Yan geçiş / Diz değişimi)
      if (active.swapAt > 0 && !state.swapDone && state.seqTimer >= active.swapAt) {
        if ((active.key === "stand" && et.stand > 0.85) ||
            (active.key === "side" && (et.side || 0) > 0.85) ||
            (active.key === "knee" && et.knee > 0.65)) {
          _.ksTap = true;
          state.swapDone = true;
        }
      }

      // El pozisyonları:
      // "nh": Eller serbest (3x çarpan) - gaz kesildiği için sadece açı yeterliyken bırak, düşerse tut!
      if (active.hand === "nh" && active.key !== "stand" && active.key !== "knee") {
        if (state.noHandCooldown <= 0 && et.th >= targetTh - 0.01 && et.om > -0.25 && et.v > 5.2) {
          et.ohLatch = true;
          et.lhLatch = true;
        } else if (et.th < targetTh - 0.045 || et.om < -0.45) {
          et.ohLatch = false;
          et.lhLatch = true;
          state.noHandCooldown = 0.55;
        }
      } else if (active.hand === "lh") {
        et.ohLatch = false;
        et.lhLatch = true;
      } else {
        et.ohLatch = false;
        et.lhLatch = false;
      }
    } else {
      clearTrickLatches();
    }
  }

  function installHooks() {
    if (state.installed) return;
    if (typeof window.lt !== "function" || typeof _ === "undefined" || typeof W === "undefined") return;
    state.installed = true;

    // Kayıtlı ayarı yükle
    state.enabled = !!(W.data && W.data.adminMode);

    // Ayarlar butonu
    const setBtn = document.getElementById("bAdminMode");
    if (setBtn) {
      setBtn.addEventListener("click", () => {
        if (typeof ns !== "undefined" && ns.click) ns.click();
        if (state.enabled) {
          setAdminEnabled(false);
        } else {
          openPassModal();
        }
      });
    }

    // Şifre modalı olayları
    const passOk = document.getElementById("adminPassOk");
    const passCancel = document.getElementById("adminPassCancel");
    const passInp = document.getElementById("adminPassInput");
    const passModal = document.getElementById("adminPassModal");
    if (passOk) passOk.addEventListener("click", submitPass);
    if (passCancel) passCancel.addEventListener("click", closePassModal);
    if (passModal) {
      passModal.addEventListener("click", (e) => {
        if (e.target === passModal) closePassModal();
      });
    }
    if (passInp) {
      passInp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          submitPass();
        } else if (e.key === "Escape") {
          e.preventDefault();
          closePassModal();
        }
      });
    }

    // Oyun içi en yandaki ADMIN MODE butonu
    const hudBtn = document.getElementById("adminModeBtn");
    if (hudBtn) {
      let lastToggleAt = 0;
      const toggleHandler = (e) => {
        e.stopPropagation();
        if (e.cancelable) e.preventDefault();
        const now = performance.now ? performance.now() : Date.now();
        if (now - lastToggleAt < 220) return;
        lastToggleAt = now;
        if (!state.enabled || typeof Hs === "undefined" || Hs.state !== "play") return;
        if (typeof ns !== "undefined") {
          ns.unlock && ns.unlock();
          ns.click && ns.click();
        }
        setBotActive(!state.botActive);
      };
      hudBtn.addEventListener("pointerdown", toggleHandler);
      hudBtn.addEventListener("touchstart", toggleHandler, { passive: false });
      hudBtn.addEventListener("click", toggleHandler);
      hudBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") toggleHandler(e);
      });
    }

    // Yeni sürüş başladığında botu sıfırla (butona basınca başlasın)
    if (typeof window.$s === "function") {
      const origStart = window.$s;
      window.$s = function (mode) {
        state.botActive = false;
        clearTrickLatches();
        const res = origStart.apply(this, arguments);
        syncBodyAndUI();
        return res;
      };
    }

    if (typeof window.js === "function") {
      const origTitle = window.js;
      window.js = function () {
        state.botActive = false;
        clearTrickLatches();
        const res = origTitle.apply(this, arguments);
        syncBodyAndUI();
        return res;
      };
    }

    // Fizik adımını sarmala (sadece admin modda ve bot aktifken inputları sür)
    const origLt = window.lt;
    const origThrottle = _.throttle.bind(_);
    const origBrake = _.brake.bind(_);
    const origMode = _.mode.bind(_);

    window.lt = function (dt) {
      if (state.enabled && state.botActive && typeof Hs !== "undefined" && Hs.state === "play" && !Hs.autopilot && typeof et !== "undefined" && !et.crashed) {
        stepAdminBot(dt);
        _.throttle = () => state.thr;
        _.brake = () => state.brk;
        _.mode = () => "toggle";
        try {
          return origLt(dt);
        } finally {
          _.throttle = origThrottle;
          _.brake = origBrake;
          _.mode = origMode;
        }
      }
      return origLt(dt);
    };

    syncBodyAndUI();
  }

  window.KRAZON_ADMIN = {
    isEnabled: () => state.enabled,
    isBotActive: () => state.enabled && state.botActive,
    sync: syncBodyAndUI,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installHooks);
  } else {
    installHooks();
  }
  setTimeout(installHooks, 0);
})();
