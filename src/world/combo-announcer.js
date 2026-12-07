(() => {
  "use strict";

  const PHRASES_COMBO = {
    2: ["Güzel başlangıç, devam et!", "İkili kombo!"],
    3: ["Üçlü kombo, harika kontrol!", "Üçlü kombo, sokak senin!"],
    4: ["Dörtlü kombo! İnanılmaz denge!", "Durdurulamazsın, dörtlü kombo!"],
    5: ["Efsane akış! Sokak kralı!", "Beşli kombo! Kusursuz sürüş!"],
  };

  const PHRASES_WHEELIE = [
    "Müthiş tek teker mesafesi!",
    "Asfaltı yaktın, tam gaz devam!",
    "Denge ustası sahnede!",
  ];

  const PHRASES_AIR = [
    "Büyük sıçrayış!",
    "Havada tam kontrol!",
  ];

  const PHRASES_CHASE = [
    "Polis peşinde! Gazı bırakma!",
    "Sirenler yaklaşıyor, bas gaza!",
  ];

  let lastSpokenAt = 0;
  let lastMult = 1;
  let lastWheelieMilestone = 0;
  let wasAir = false;
  let announcedChase = false;
  let cachedTrVoice = null;

  function pickVoice() {
    if (cachedTrVoice) return cachedTrVoice;
    if (typeof window.speechSynthesis === "undefined") return null;
    const voices = window.speechSynthesis.getVoices() || [];
    cachedTrVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("tr")) ||
      voices[0] ||
      null;
    return cachedTrVoice;
  }

  function playHypeChime(level) {
    if (typeof ns === "undefined" || !ns.ok || !ns.ctx || !ns.sfx) return;
    if (typeof W !== "undefined" && W.data && W.data.muted) return;
    try {
      const ctx = ns.ctx;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      const f0 = 420 + Math.min(4, level) * 85;
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.exponentialRampToValueAtTime(f0 * 1.35, now + 0.11);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(g).connect(ns.sfx);
      osc.start(now);
      osc.stop(now + 0.18);
    } catch (_) {}
  }

  function speak(text, priority = false) {
    if (typeof W !== "undefined" && W.data) {
      if (W.data.muted || (W.data.sfx !== undefined && W.data.sfx <= 0.02)) return;
    }
    const now = Date.now();
    if (!priority && now - lastSpokenAt < 4400) return;
    if (priority && now - lastSpokenAt < 1800) return;
    lastSpokenAt = now;

    if (typeof window.speechSynthesis === "undefined") return;
    try {
      if (priority) window.speechSynthesis.cancel();
      else if (window.speechSynthesis.speaking) return;

      const u = new SpeechSynthesisUtterance(text);
      const v = pickVoice();
      if (v) u.voice = v;
      u.lang = "tr-TR";
      u.rate = 1.08;
      u.pitch = 0.94;
      const sfxVol = typeof W !== "undefined" && W.data && typeof W.data.sfx === "number" ? W.data.sfx : 0.8;
      u.volume = Math.max(0.25, Math.min(1, sfxVol));
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function resetRun() {
    lastMult = 1;
    lastWheelieMilestone = 0;
    wasAir = false;
    announcedChase = false;
  }

  function update() {
    if (typeof Hs === "undefined" || Hs.state !== "play" || Hs.autopilot) {
      if (typeof Hs !== "undefined" && Hs.state !== "play") {
        resetRun();
      }
      return;
    }

    if (Hs.mode === "chase" && !announcedChase) {
      announcedChase = true;
      playHypeChime(3);
      speak(pick(PHRASES_CHASE), true);
    }

    if (typeof Mt !== "undefined") {
      const m = Math.floor(Mt.mult || 1);
      if (m > lastMult && m >= 2) {
        lastMult = m;
        const key = Math.min(5, m);
        playHypeChime(key);
        const list = PHRASES_COMBO[key];
        if (list) speak(pick(list), m >= 4);
      } else if (m < lastMult) {
        lastMult = m;
      }

      const dist = Mt.wDist || 0;
      if (dist >= 100 && lastWheelieMilestone < 100) {
        lastWheelieMilestone = 100;
        playHypeChime(3);
        speak(pick(PHRASES_WHEELIE));
      } else if (dist >= 250 && lastWheelieMilestone < 250) {
        lastWheelieMilestone = 250;
        playHypeChime(5);
        speak("İki yüz elli metre! İnanılmazsın!", true);
      } else if (dist < 10) {
        lastWheelieMilestone = 0;
      }
    }

    if (typeof et !== "undefined") {
      const inAir = !!(et.air && et.v > 10);
      if (inAir && !wasAir && et.hr > 0.35) {
        wasAir = true;
        playHypeChime(2);
        speak(pick(PHRASES_AIR));
      } else if (!inAir) {
        wasAir = false;
      }
    }
  }

  if (typeof window.speechSynthesis !== "undefined" && window.speechSynthesis.addEventListener) {
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      cachedTrVoice = null;
      pickVoice();
    });
  }

  window.KRAZON_ANNOUNCER = {
    speak,
    update,
    reset: resetRun,
  };
})();
