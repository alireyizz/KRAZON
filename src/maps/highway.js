(() => {
  "use strict";
  window.KRAZON_MAPS.register("highway", () => {
    // Orijinal highway haritası (arabasız)
    (function(){const{roadTop:t,walkTop:e,wallTop:o,hy:s}=Xt();Zt("night");const a=Lt.createLinearGradient(0,s-60*Gt,0,s+30*Gt);a.addColorStop(0,"rgba(255,170,110,0)"),a.addColorStop(1,"rgba(255,170,110,0.25)"),Lt.fillStyle=a,Lt.fillRect(0,s-60*Gt,Dt,90*Gt);const i=Bt.x*Ot*.04,l=54*Gt;for(let t=Math.floor((i-100)/l);t<=Math.ceil((i+Dt+100)/l);t++){const e=t*l-i,o=(60+150*r(t+3))*Gt;Lt.fillStyle="#141A2E",Lt.fillRect(e,s+40*Gt-o,.85*l,o),Lt.fillStyle="rgba(255,220,150,0.6)";for(let a=s+40*Gt-o+6*Gt;a<s+34*Gt;a+=8*Gt)for(let o=e+4*Gt;o<e+.85*l-4*Gt;o+=7*Gt)r(17*t+.3*o+.7*a)<.12&&Lt.fillRect(o,a,2*Gt,3*Gt)}Lt.fillStyle="#1C2236",Lt.fillRect(0,s+40*Gt,Dt,o-s-40*Gt);const n=Bt.x*Ot*.55,h=520*Gt;for(let t=Math.floor((n-h)/h);t<=Math.ceil((n+Dt+h)/h);t++){if(r(t+41)<.4)continue;const e=t*h-n;Lt.fillStyle="#2A3046",Lt.fillRect(e,s-10*Gt,.7*h,28*Gt),Lt.fillStyle="#343B55",Lt.fillRect(e,s-10*Gt,.7*h,6*Gt);for(const t of[.1,.55])Lt.fillStyle="#262C42",Lt.fillRect(e+.7*h*t,s+18*Gt,22*Gt,o-s-18*Gt)}Lt.fillStyle="#5A5C66",Lt.fillRect(0,o,Dt,e-o+6*Gt),Lt.fillStyle="#6E707A",Lt.fillRect(0,o,Dt,4*Gt),Lt.fillStyle="rgba(0,0,0,0.25)";const c=3*Vt;for(let t=(_t(0)%c+c)%c-c;t<Dt;t+=c)Lt.fillRect(t,o,2,e-o+6*Gt);te(e+6*Gt,t,"#45464E"),Se(e,t,46,!0)})();
    // Geliştirilmiş atmosfer, ışık ve çevre detayları
    const { roadTop, walkTop, hy } = Xt();
    const { addHorizonGlow, addLampGlowCones } = window.KRAZON_MAPS.fx;
    addHorizonGlow(hy, 60 * Gt, "255,165,100", 0.22);
    // Overhead green reflective directional gantries (no cars!)
    const gScroll = Bt.x * Ot * 0.55;
    const gGap = 820 * Gt;
    const gSigns = [["MƏRKƏZ  4 km", "SAHİL  12 km"], ["BAKI  EXIT 7", "OTOYOL  M1"], ["LİMAN  6 km", "HAVA LİMANI"]];
    for (let i = Math.floor((gScroll - 220) / gGap); i <= Math.ceil((gScroll + Dt + 220) / gGap); i++) {
      const gx = i * gGap - gScroll;
      const ay = walkTop - 165 * Gt;
      Lt.fillStyle = "#2A2E38";
      Lt.fillRect(gx, ay, 8 * Gt, walkTop - ay);
      Lt.fillRect(gx, ay, 195 * Gt, 8 * Gt);
      const sg = gSigns[Math.abs(i) % gSigns.length];
      Lt.fillStyle = "#0F5E38";
      Me(gx + 26 * Gt, ay - 20 * Gt, 145 * Gt, 42 * Gt, 4 * Gt);
      Lt.fill();
      Lt.strokeStyle = "#E8ECEF";
      Lt.lineWidth = 1.8 * Gt;
      Lt.stroke();
      Lt.fillStyle = "#FFFFFF";
      Lt.font = `800 ${10.5 * Gt}px ${y}`;
      Lt.textAlign = "center";
      Lt.textBaseline = "middle";
      Lt.fillText(sg[0], gx + 98 * Gt, ay - 5 * Gt);
      Lt.fillStyle = "#FFE066";
      Lt.font = `700 ${9 * Gt}px ${y}`;
      Lt.fillText(sg[1], gx + 98 * Gt, ay + 11 * Gt);
    }
    // Concrete barrier reflectors
    const rfScroll = Bt.x * Ot * 0.85;
    const rfGap = 28 * Gt;
    for (let i = Math.floor(rfScroll / rfGap); i <= Math.ceil((rfScroll + Dt) / rfGap); i++) {
      Lt.fillStyle = i % 2 === 0 ? "#FF3B30" : "#FFD166";
      Lt.fillRect(i * rfGap - rfScroll, walkTop + 2 * Gt, 5 * Gt, 3 * Gt);
    }
    window.KRAZON_MAPS.fx.addHorizonGlow(hy, 54 * Gt, "255,155,85", 0.16);
    window.KRAZON_MAPS.fx.addBlinkingBeacons(0.04, 210 * Gt, (i) => hy - (60 + r(i * 3.1) * 70) * Gt, "#FF3B30");
    addLampGlowCones(walkTop, roadTop, 46, 250, "255,214,150", 0.21);
    // Otoyol üst geçit yeşil yön tabelaları
    const signSc = Bt.x * Ot * 0.6;
    const signGap = 680 * Gt;
    for (let i = Math.floor((signSc - 200) / signGap); i <= Math.ceil((signSc + Dt + 200) / signGap); i++) {
      if (r(i + 3.7) < 0.35) continue;
      const gx = i * signGap - signSc;
      const gy = hy - 34 * Gt;
      Lt.fillStyle = "#1E2434";
      Lt.fillRect(gx + 10 * Gt, gy, 5 * Gt, walkTop - gy);
      Lt.fillRect(gx + 130 * Gt, gy, 5 * Gt, walkTop - gy);
      Lt.fillStyle = "#145A3C";
      Lt.fillRect(gx + 22 * Gt, gy + 4 * Gt, 96 * Gt, 28 * Gt);
      Lt.strokeStyle = "rgba(255,255,255,0.75)";
      Lt.lineWidth = 1.5 * Gt;
      Lt.strokeRect(gx + 24 * Gt, gy + 6 * Gt, 92 * Gt, 24 * Gt);
      Lt.fillStyle = "rgba(255,255,255,0.8)";
      Lt.fillRect(gx + 34 * Gt, gy + 13 * Gt, 54 * Gt, 3 * Gt);
      Lt.fillRect(gx + 34 * Gt, gy + 20 * Gt, 38 * Gt, 2.5 * Gt);
    }
  });
})();
