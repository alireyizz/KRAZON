(() => {
  "use strict";

  const MISSIONS = [
    { id: "w_80", title: "Denge Ustası", desc: "Tek seferde 80 m tek teker yap", type: "wDist", target: 80, reward: 350 },
    { id: "w_200", title: "Asfalt Kralı", desc: "Tek seferde 200 m tek teker yap", type: "wDist", target: 200, reward: 900 },
    { id: "sc_5k", title: "Skor Avcısı", desc: "Tek sürüşte 5,000 puan topla", type: "score", target: 5000, reward: 450 },
    { id: "sc_20k", title: "Efsane Sürüş", desc: "Tek sürüşte 20,000 puan topla", type: "score", target: 20000, reward: 1400 },
    { id: "st_3", title: "Sele Üstü Şov", desc: "Tek tekerde 3 sn sele üstünde dur", type: "standT", target: 3.0, reward: 550 },
    { id: "oh_2", title: "Eller Serbest!", desc: "Tek tekerde 2 sn eller serbest git", type: "nhT", target: 2.0, reward: 750 },
    { id: "sp_15", title: "Ön Teker Ustası", desc: "15 m stoppie (ön teker) yap", type: "spDist", target: 15, reward: 500 },
    { id: "air_2", title: "Hava Akrobatı", desc: "Bir sürüşte 2 kez rampadan atla", type: "jumps", target: 2, reward: 600 },
  ];

  let runJumps = 0;
  let wasAir = false;
  let nhTime = 0;
  let modalEl = null;

  function getStore() {
    if (typeof W === "undefined" || !W.data) return { prog: {}, claimed: {} };
    if (!W.data.missions || typeof W.data.missions !== "object") {
      W.data.missions = { prog: {}, claimed: {} };
    }
    if (!W.data.missions.prog) W.data.missions.prog = {};
    if (!W.data.missions.claimed) W.data.missions.claimed = {};
    return W.data.missions;
  }

  function resetRun() {
    runJumps = 0;
    wasAir = false;
    nhTime = 0;
  }

  function update() {
    if (typeof Hs === "undefined" || Hs.state !== "play" || Hs.autopilot) return;
    if (typeof et === "undefined" || typeof Mt === "undefined") return;

    if (wasAir && !et.air && et.v > 4) runJumps++;
    wasAir = !!et.air;

    if (et.oh > 0.6 && et.ohL > 0.6 && et.th > 0.09) nhTime += 1 / 60;
    else if (et.th <= 0.09) nhTime = 0;

    const st = getStore();
    let changed = false;

    for (const m of MISSIONS) {
      if (st.claimed[m.id]) continue;
      let cur = 0;
      if (m.type === "wDist") cur = Mt.wActive ? Mt.wDist : Mt.lastW || 0;
      else if (m.type === "score") cur = Mt.score || 0;
      else if (m.type === "standT") cur = Mt.standT || 0;
      else if (m.type === "nhT") cur = nhTime;
      else if (m.type === "spDist") cur = Mt.spDist || 0;
      else if (m.type === "jumps") cur = runJumps;

      const prev = st.prog[m.id] || 0;
      if (cur > prev) {
        st.prog[m.id] = Math.min(m.target, cur);
        if (prev < m.target && st.prog[m.id] >= m.target) {
          changed = true;
          if (typeof ds !== "undefined" && ds.add) {
            ds.add("GÖREV TAMAMLANDI: " + m.title + "!", "#3DDC84");
          }
          if (window.KRAZON_VFX && window.KRAZON_VFX.playFanfare) {
            window.KRAZON_VFX.playFanfare();
          }
        }
      }
    }
    if (changed && typeof W.save === "function") W.save();
  }

  function claim(id) {
    const m = MISSIONS.find((x) => x.id === id);
    if (!m) return;
    const st = getStore();
    if (st.claimed[id] || (st.prog[id] || 0) < m.target) return;

    const granted = window.__KRAZON_GRANT_MISSION ? window.__KRAZON_GRANT_MISSION("mis_" + id, m.reward) : m.reward;
    st.claimed[id] = 1;
    W.data.cash = (W.data.cash || 0) + granted;
    if (typeof W.save === "function") W.save();
    if (typeof cs !== "undefined" && cs.syncSettings) cs.syncSettings();
    if (typeof ns !== "undefined" && ns.ching) ns.ching();
    if (window.KRAZON_VFX && window.KRAZON_VFX.playFanfare) window.KRAZON_VFX.playFanfare();
    renderModal();
  }

  function ensureModal() {
    if (modalEl) return modalEl;
    const app = document.getElementById("app") || document.body;
    modalEl = document.createElement("section");
    modalEl.id = "scrMissions";
    modalEl.className = "screen panel-wrap";
    modalEl.hidden = true;
    modalEl.setAttribute("aria-label", "Günlük Görevler");

    const panel = document.createElement("div");
    panel.className = "panel";

    const h2 = document.createElement("h2");
    h2.textContent = "GÜNLÜK GÖREVLER";
    const sub = document.createElement("p");
    sub.textContent = "Görevleri tamamla, nakit ödülleri topla ve garajını güçlendir.";

    const list = document.createElement("div");
    list.id = "misList";
    list.className = "mis-list";

    const row = document.createElement("div");
    row.className = "row";
    const closeBtn = document.createElement("button");
    closeBtn.className = "btn primary";
    closeBtn.type = "button";
    closeBtn.textContent = "Geri";
    closeBtn.addEventListener("click", () => {
      if (typeof ns !== "undefined" && ns.click) ns.click();
      modalEl.hidden = true;
      if (typeof cs !== "undefined" && cs.show) cs.show("scrTitle");
    });
    row.appendChild(closeBtn);

    panel.appendChild(h2);
    panel.appendChild(sub);
    panel.appendChild(list);
    panel.appendChild(row);
    modalEl.appendChild(panel);
    app.appendChild(modalEl);
    modalEl._list = list;
    return modalEl;
  }

  function renderModal() {
    const el = ensureModal();
    const list = el._list;
    list.innerHTML = "";
    const st = getStore();

    for (const m of MISSIONS) {
      const prog = Math.min(m.target, st.prog[m.id] || 0);
      const done = prog >= m.target;
      const claimed = !!st.claimed[m.id];
      const pct = Math.round((prog / m.target) * 100);

      const card = document.createElement("div");
      card.className = "mis-card" + (done ? " done" : "") + (claimed ? " claimed" : "");

      const left = document.createElement("div");
      left.className = "mis-info";
      const t = document.createElement("b");
      t.textContent = m.title;
      const d = document.createElement("small");
      d.textContent = `${m.desc} (${Math.floor(prog * 10) / 10} / ${m.target})`;
      const bar = document.createElement("div");
      bar.className = "mis-bar";
      const fill = document.createElement("i");
      fill.style.width = pct + "%";
      bar.appendChild(fill);
      left.appendChild(t);
      left.appendChild(d);
      left.appendChild(bar);

      const right = document.createElement("button");
      right.type = "button";
      right.className = "mis-btn" + (done && !claimed ? " ready" : "");
      right.disabled = !done || claimed;
      right.textContent = claimed ? "ALINDI ✓" : done ? `+$${m.reward} AL` : `$${m.reward}`;
      if (done && !claimed) right.addEventListener("click", () => claim(m.id));

      card.appendChild(left);
      card.appendChild(right);
      list.appendChild(card);
    }
  }

  function open() {
    const el = ensureModal();
    renderModal();
    if (typeof cs !== "undefined" && cs.show) cs.show(null);
    el.hidden = false;
  }

  window.KRAZON_MISSIONS = {
    MISSIONS,
    resetRun,
    update,
    open,
    claim,
  };
})();
