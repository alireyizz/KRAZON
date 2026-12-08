(() => {
  "use strict";

  // KRAZON Akrobasi Geliştirme Sistemi (Buton ve kısayollara dokunmaz)
  const STUNT_DEFS = [
    { key: "bsurf", check: () => (et.bsurf || 0) > 0.72, name: "MOTOR SÖRFÜ", color: "#38E8FF", flowBoost: 0.22 },
    { key: "fob",   check: () => (et.fob || 0) > 0.72,   name: "AYAK GİDONA", color: "#FF9F43", flowBoost: 0.2 },
    { key: "stand", check: () => et.stand > 0.65,        name: "SELE ÜSTÜ",   color: "#FFC651", flowBoost: 0.18 },
    { key: "cross", check: () => (et.cross || 0) > 0.72, name: "ÇAPRAZ",      color: "#A855F7", flowBoost: 0.18 },
    { key: "side",  check: () => (et.side || 0) > 0.62,  name: "YAN OTURUŞ",  color: "#54A0FF", flowBoost: 0.16 },
    { key: "knee",  check: () => et.knee > 0.62,         name: "DİZ KIR",     color: "#1DD1A1", flowBoost: 0.14 },
  ];

  const state = {
    chain: [],
    chainSet: new Set(),
    activeName: "",
    activeColor: "#FFC651",
    bannerAlpha: 0,
    bannerScale: 1,
    bannerText: "",
    bannerSub: "",
    bannerCol: "#FFC651",
    airStuntDone: false,
    wasAir: false,
    handSparkT: 0,
    trailT: 0,
    synergyCooldown: 0,
    lastSwapCount: 0,
    lastWheelieActive: false,
    prevActiveFlags: Object.create(null),
  };

  function resetState() {
    state.chain.length = 0;
    state.chainSet.clear();
    state.activeName = "";
    state.activeColor = "#FFC651";
    state.bannerAlpha = 0;
    state.bannerScale = 1;
    state.bannerText = "";
    state.bannerSub = "";
    state.airStuntDone = false;
    state.wasAir = false;
    state.handSparkT = 0;
    state.trailT = 0;
    state.synergyCooldown = 0;
    state.lastSwapCount = 0;
    state.lastWheelieActive = false;
    state.prevActiveFlags = Object.create(null);
  }

  function showBanner(title, sub, color) {
    state.bannerText = title;
    state.bannerSub = sub || "";
    state.bannerCol = color || "#FFC651";
    state.bannerAlpha = 1.35;
    state.bannerScale = 1.28;
  }

  function burstStuntFx(kind, count) {
    if (typeof Et === "undefined" || typeof et === "undefined") return;
    const x = et.x + (tt && tt.b ? tt.b.L * 0.35 : 0.45);
    const y = Math.max(0.15, (et.hr || 0) + 0.35);
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const spd = 1.6 + Math.random() * 2.8;
      Et.spawn(kind, x, y, Math.cos(ang) * spd - et.v * 0.15, Math.sin(ang) * spd + 0.8);
    }
  }

  function safeAward(pts, label, color, soundLevel) {
    if (typeof Mt === "undefined" || Hs.autopilot || Hs.state !== "play") return;
    const mult = Math.max(1, Mt.mult || 1);
    const total = Math.round(pts * mult);
    Mt.score += total;
    if (typeof Pt !== "undefined") {
      Pt.add(`${label}  +${total.toLocaleString()}`, color || "#FFC651", 1.15);
    }
    if (soundLevel && typeof ns !== "undefined" && ns.chime) {
      ns.chime(soundLevel);
    }
  }

  function installStuntOverhaul() {
    if (typeof Mt === "undefined" || typeof lt === "undefined" || typeof Yt === "undefined") return;
    if (window.__KRAZON_STUNT_OVERHAUL__) return;
    window.__KRAZON_STUNT_OVERHAUL__ = true;


    // 4. Ft.compute kancası — Akrobasi pozlarına canlı denge salınımı ve stil eklemesi
    if (typeof Ft !== "undefined" && typeof Ft.compute === "function") {
      const origCompute = Ft.compute.bind(Ft);
      Ft.compute = function (bikeState, pose) {
        const j = origCompute(bikeState, pose);
        if (!pose || pose.__inner || !j || !j.hip || !j.sh) return j;
        const t = pose.kt || (typeof Hs !== "undefined" ? Hs.time : 0) || 0;

        // Motor sörfü: canlı kol/gövde sörf dengesi
        if ((pose.bsurf || 0) > 0.65) {
          const w = Math.min(1, ((pose.bsurf || 0) - 0.65) / 0.35);
          const sway = Math.sin(4.2 * t) * 0.032 * w;
          j.sh.x += sway * 0.7;
          j.sh.y += Math.abs(sway) * 0.35;
          if (j.handF) j.handF.y += Math.sin(4.2 * t + 1.1) * 0.045 * w;
          if (j.hand) j.hand.y -= Math.sin(4.2 * t + 1.1) * 0.035 * w;
        }

        // Sele üstü: özgüvenli dik duruş ve mikro denge
        if ((pose.stand || 0) > 0.7 && (pose.bsurf || 0) < 0.2) {
          const w = Math.min(1, ((pose.stand || 0) - 0.7) / 0.3);
          j.sh.y += 0.022 * w;
          j.head.y += 0.024 * w;
          j.headRot = (j.headRot || 0) + 0.04 * w;
        }

        // Tek el / Eller serbest: omuz ve kafa stil açısı
        if ((pose.oh || 0) > 0.6 || (pose.ohL || 0) > 0.6) {
          const w = Math.max(pose.oh || 0, pose.ohL || 0);
          j.sh.y += 0.015 * w;
          j.headRot = (j.headRot || 0) + 0.05 * w * Math.sin(2.4 * t);
        }

        return j;
      };
    }

    // 1. Mt.reset kancası
    const origReset = Mt.reset.bind(Mt);
    Mt.reset = function () {
      origReset();
      resetState();
    };

    // 2. Mt.step kancası — Zincir kombo, sinerji bonusları, OP akış & kıvılcımlar
    const origStep = Mt.step.bind(Mt);
    Mt.step = function (dt, bal, assist) {
      origStep(dt, bal, assist);
      if (typeof Hs === "undefined" || Hs.autopilot || Hs.state !== "play" || et.crashed) return;

      state.synergyCooldown = Math.max(0, state.synergyCooldown - dt);
      state.bannerAlpha = Math.max(0, state.bannerAlpha - dt * 0.85);
      state.bannerScale = 1 + (state.bannerScale - 1) * Math.exp(-10 * dt);

      const inWheelie = et.th > 0.09;
      const moving = et.v > 1.8;

      // Wheelie bitince zinciri sıfırla (son büyük zincir bonusu ver)
      if (state.lastWheelieActive && !inWheelie && !et.air) {
        if (state.chain.length >= 3) {
          const chainBonus = state.chain.length * 140;
          safeAward(chainBonus, `${state.chain.length}'Lİ AKROBASİ ZİNCİRİ`, "#38E8FF", 2);
          showBanner(`${state.chain.length}'Lİ ZİNCİR TAMAMLANDI!`, `+${Math.round(chainBonus * Mt.mult).toLocaleString()} PUAN`, "#38E8FF");
        }
        state.chain.length = 0;
        state.chainSet.clear();
        state.prevActiveFlags = Object.create(null);
      }
      state.lastWheelieActive = inWheelie;

      // Aktif hareketleri tara
      let currentMain = null;
      for (const def of STUNT_DEFS) {
        const active = def.check() && moving && (inWheelie || def.key === "bsurf" || et.air);
        const wasActive = !!state.prevActiveFlags[def.key];
        state.prevActiveFlags[def.key] = active;

        if (active) {
          if (!currentMain) currentMain = def;

          // Yeni harekete geçiş anı: patlama + akış bonusu + zincire ekleme
          if (!wasActive) {
            Mt.flow = Math.min(1, Mt.flow + def.flowBoost);
            burstStuntFx("spark", 12);
            if (typeof Bt !== "undefined") {
              Bt.trauma = Math.min(0.28, (Bt.trauma || 0) + 0.09);
            }

            if (!state.chainSet.has(def.key)) {
              state.chainSet.add(def.key);
              state.chain.push(def.name);
              const n = state.chain.length;
              if (n >= 2) {
                safeAward(90 * n, `${n}× ZİNCİR: ${def.name}`, def.color, n >= 3 ? 2 : 1);
                showBanner(`${n}× AKROBASİ ZİNCİRİ`, state.chain.slice(-3).join(" → "), def.color);
              } else {
                showBanner(def.name, "DENGEYİ KORU", def.color);
              }
            } else {
              showBanner(def.name, state.chain.length >= 2 ? `${state.chain.length}× ZİNCİR AKTİF` : "", def.color);
            }
          }

          // Akrobasi yaparken Flow düşmesin, yavaşça dolsun (OP hissi)
          Mt.flow = Math.min(1, Mt.flow + 0.14 * dt);
        }
      }

      // Tek el / Eller serbest kontrolleri & Sinerji Bonusları
      const noHands = et.oh > 0.6 && et.ohL > 0.6;
      const oneHand = !noHands && (et.oh > 0.6 || et.ohL > 0.6);

      if (moving && (inWheelie || et.air)) {
        // Sinerji 1: Sele Üstü + Eller Serbest (veya Tek El)
        if (et.stand > 0.65 && (noHands || oneHand) && state.synergyCooldown <= 0) {
          if (noHands && !state.prevActiveFlags.syn_king_nh) {
            state.prevActiveFlags.syn_king_nh = true;
            state.synergyCooldown = 2.5;
            Mt.flow = Math.min(1, Mt.flow + 0.35);
            safeAward(420, "İMKANSIZ KRAL DENGESİ!", "#FF5A36", 2);
            showBanner("İMKANSIZ KRAL DENGESİ!", "SELE ÜSTÜ + ELLER SERBEST", "#FF5A36");
            burstStuntFx("spark", 18);
            if (typeof Hs.slowmo === "function") Hs.slowmo(0.55, 0.45);
          } else if (oneHand && !state.prevActiveFlags.syn_king_oh) {
            state.prevActiveFlags.syn_king_oh = true;
            state.synergyCooldown = 1.8;
            Mt.flow = Math.min(1, Mt.flow + 0.22);
            safeAward(220, "KRAL DENGESİ", "#FFC651", 1);
            showBanner("KRAL DENGESİ!", "SELE ÜSTÜ + TEK EL", "#FFC651");
          }
        }
        if (et.stand <= 0.4 || (!noHands && !oneHand)) {
          state.prevActiveFlags.syn_king_nh = false;
          state.prevActiveFlags.syn_king_oh = false;
        }

        // Sinerji 2: Yüksek Hızda Motor Sörfü
        if ((et.bsurf || 0) > 0.72 && et.v > 14 && !state.prevActiveFlags.syn_surf) {
          state.prevActiveFlags.syn_surf = true;
          Mt.flow = Math.min(1, Mt.flow + 0.25);
          safeAward(260, "TURBO SÖRF!", "#38E8FF", 2);
          showBanner("TURBO SÖRF!", "YÜKSEK HIZDA DENGE", "#38E8FF");
          burstStuntFx("spark", 14);
        } else if ((et.bsurf || 0) < 0.4) {
          state.prevActiveFlags.syn_surf = false;
        }
      }

      // El sürtme (Hand Drag) gerçek zamanlı kıvılcım ve ekstra flow
      if ((et.drag || 0) > 0 && inWheelie && moving) {
        Mt.flow = Math.min(1, Mt.flow + 0.25 * dt);
        state.handSparkT -= dt;
        if (state.handSparkT <= 0) {
          state.handSparkT = 0.045;
          if (typeof Et !== "undefined") {
            Et.spawn("spark", et.x - 0.15, (et.hr || 0) + 0.04, -et.v * 0.35 - Math.random() * 2, 0.9 + Math.random() * 1.8);
            if (et.drag2) {
              Et.spawn("spark", et.x - 0.25, (et.hr || 0) + 0.05, -et.v * 0.4 - Math.random() * 2, 1.1 + Math.random() * 2);
            }
          }
        }
      }

      // X tuşu (Switch / Değiştir) hızlı geçiş ödülü
      const swapTotal = (et.ssN || 0) + (et.fsN || 0) + (et.ksN || 0);
      if (swapTotal > state.lastSwapCount) {
        state.lastSwapCount = swapTotal;
        if (inWheelie) {
          Mt.flow = Math.min(1, Mt.flow + 0.12);
          burstStuntFx("spark", 8);
          showBanner("HIZLI GEÇİŞ!", "STİL PUANI +FLOW", "#A855F7");
        }
      }

      // Havada akrobasi (Rampa zıplaması + Stunt)
      if (et.air) {
        state.wasAir = true;
        if (currentMain || noHands || oneHand) {
          state.airStuntDone = true;
        }
      } else if (state.wasAir) {
        state.wasAir = false;
        if (state.airStuntDone) {
          state.airStuntDone = false;
          Mt.flow = Math.min(1, Mt.flow + 0.3);
          safeAward(350, "UÇAN AKROBASİ İNİŞİ!", "#38E8FF", 2);
          showBanner("UÇAN AKROBASİ!", "KUSURSUZ İNİŞ", "#38E8FF");
          burstStuntFx("spark", 18);
          if (typeof Hs.slowmo === "function") Hs.slowmo(0.6, 0.38);
        }
      }

      // Yüksek akış / OP Akrobasi hız izi parçacıkları
      if ((currentMain || noHands || (Mt.mult || 1) >= 3) && moving && (inWheelie || et.air || (et.bsurf || 0) > 0.7)) {
        state.trailT -= dt;
        if (state.trailT <= 0) {
          state.trailT = (Mt.mult || 1) >= 4 ? 0.03 : 0.06;
          if (typeof Et !== "undefined") {
            const pY = (et.hr || 0) + 0.55 + Math.random() * 0.55;
            Et.spawn("streak", et.x - 0.1, pY, -Math.max(4, et.v * 0.45), (Math.random() - 0.5) * 0.4);
          }
        }
      }

      state.activeName = currentMain ? currentMain.name : noHands ? "ELLER SERBEST" : oneHand ? "TEK EL" : "";
      state.activeColor = currentMain ? currentMain.color : noHands ? "#FF5A36" : "#FFC651";
    };

    // 3. Canvas üzerinde OP Akrobasi & Zincir Banner'ı (hud'a/butonlara dokunmadan)
    const origYt = Yt;
    window.Yt = function (interp, dt) {
      origYt(interp, dt);
      if (typeof Hs === "undefined" || Hs.state !== "play" || Hs.autopilot || et.crashed) return;
      if (typeof Lt === "undefined" || typeof Dt === "undefined" || typeof Wt === "undefined") return;

      // Aktif akrobasi varken sade, şık üst-orta stil göstergesi
      if (state.bannerAlpha > 0.02 || state.chain.length >= 2) {
        const a = Math.min(1, state.bannerAlpha > 0.02 ? state.bannerAlpha : 0.85);
        const text = state.bannerAlpha > 0.02 ? state.bannerText : `${state.chain.length}× ZİNCİR · ${state.activeName || "AKROBASİ"}`;
        const sub = state.bannerAlpha > 0.02 ? state.bannerSub : "";
        const col = state.bannerAlpha > 0.02 ? state.bannerCol : state.activeColor;

        Lt.save();
        Lt.globalAlpha = a;
        const cx = Dt * 0.5;
        const cy = Wt * 0.14;
        const sc = (typeof Gt !== "undefined" ? Gt : 1) * state.bannerScale;

        Lt.translate(cx, cy);
        Lt.scale(sc, sc);

        Lt.font = `900 18px ${typeof y !== "undefined" ? y : "sans-serif"}`;
        const tw = Math.max(160, Lt.measureText(text).width + 38);
        const bh = sub ? 44 : 30;

        Lt.fillStyle = "rgba(10, 12, 18, 0.72)";
        if (typeof Me === "function") {
          Me(-tw / 2, -bh / 2, tw, bh, 8);
          Lt.fill();
        } else {
          Lt.fillRect(-tw / 2, -bh / 2, tw, bh);
        }

        Lt.strokeStyle = col;
        Lt.lineWidth = 2;
        Lt.stroke();

        Lt.fillStyle = col;
        Lt.textAlign = "center";
        Lt.textBaseline = "middle";
        Lt.fillText(text, 0, sub ? -7 : 1);

        if (sub) {
          Lt.fillStyle = "#F1F0EC";
          Lt.font = `700 10px ${typeof y !== "undefined" ? y : "sans-serif"}`;
          Lt.fillText(sub, 0, 11);
        }
        Lt.restore();
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installStuntOverhaul);
  } else {
    installStuntOverhaul();
  }
  window.addEventListener("load", installStuntOverhaul);
})();
