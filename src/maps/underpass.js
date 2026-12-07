(() => {
  "use strict";
  window.KRAZON_MAPS.register("underpass", () => {
    // Orijinal underpass haritası (arabasız)
    (function(){const{roadTop:t,walkTop:e,wallTop:o,hy:a}=Xt();Lt.drawImage(ge("under",[[0,"#05060A"],[1,"#191820"]],"rgba(255,140,60,0.3)"),0,0,Dt,.62*Wt),Nt();const i=.17*Wt,l=a-.14*Wt,n=Bt.x*Ot*.42;let h=Lt.createLinearGradient(0,l,0,e);h.addColorStop(0,"#2B2C31"),h.addColorStop(1,"#202125"),Lt.fillStyle=h,Lt.fillRect(0,l,Dt,e-l);const c=120*Gt;Lt.fillStyle="rgba(0,0,0,0.3)";for(let t=-(n%c+c)%c;t<Dt;t+=c)Lt.fillRect(t,l,2*Gt,e-l);Lt.fillRect(0,s(l,e,.5),Dt,1.5*Gt);const d=340*Gt;for(let t=Math.floor((n-d)/d);t<=Math.ceil((n+Dt+d)/d);t++){const o=t*d-n;r(t+71)<.7&&xe(o+30*Gt,s(l,e,.3),(180+90*r(t+72))*Gt,s(l,e,.62)-s(l,e,.3),t),r(t+73)<.8&&be(o+220*Gt,s(l,e,.18),1.1*Gt,t+5)}Lt.fillStyle="rgba(0,0,0,0.18)";for(let t=Math.floor(n/(90*Gt))-1;t<(n+Dt)/(90*Gt)+1;t++){const o=90*t*Gt-n+40*r(t)*Gt;Lt.fillRect(o,l,(6+20*r(t+1))*Gt,(e-l)*(.3+.5*r(t+2)))}Lt.fillStyle="#0D0E11",Lt.fillRect(0,0,Dt,i);const f=Bt.x*Ot*.9,p=70*Gt;for(let t=-(f%p+p)%p;t<Dt+p;t+=p)Lt.fillStyle="#16171B",Lt.fillRect(t,0,26*Gt,i+10*Gt),Lt.fillStyle="rgba(255,255,255,0.04)",Lt.fillRect(t,i+6*Gt,26*Gt,4*Gt);Lt.fillStyle="#1B1C21",Lt.fillRect(0,i,Dt,12*Gt),h=Lt.createLinearGradient(0,i+12*Gt,0,i+.2*Wt),h.addColorStop(0,"rgba(0,0,0,0.6)"),h.addColorStop(1,"rgba(0,0,0,0)"),Lt.fillStyle=h,Lt.fillRect(0,i+12*Gt,Dt,.2*Wt);const y=Bt.x*Ot*.9,g=7.5*Ot;for(let t=Math.floor((y-200)/g);t<=Math.ceil((y+Dt+200)/g);t++){const o=t*g-y,a=70*Gt;h=Lt.createLinearGradient(o,0,o+a,0),h.addColorStop(0,"#2E3035"),h.addColorStop(.6,"#3A3C42"),h.addColorStop(1,"#232428"),Lt.fillStyle=h,Lt.fillRect(o,i,a,e-i),Lt.fillStyle="#26272C",Lt.fillRect(o-10*Gt,i,a+20*Gt,16*Gt),r(t+81)<.6&&be(o+6*Gt,s(i,e,.62),.7*Gt,t+31),r(t+44)<.5&&(Lt.fillStyle="#1A1B1F",Me(o+a-6*Gt,i+46*Gt,26*Gt,12*Gt,3*Gt),Lt.fill(),Lt.fillStyle="#FFB25A",Me(o+a+2*Gt,i+55*Gt,16*Gt,4*Gt,2*Gt),Lt.fill())}te(e,t,"#3A3B40"),Lt.strokeStyle="rgba(160,165,175,0.18)",Lt.lineWidth=1;const k=Bt.x*Ot,u=10*Gt,m=e-60*Gt;Lt.beginPath();for(let t=-(k%u+u)%u;t<Dt;t+=u)Lt.moveTo(t,m),Lt.lineTo(t+60*Gt,e),Lt.moveTo(t+60*Gt,m),Lt.lineTo(t,e);Lt.stroke(),Lt.fillStyle="#2B2D33",Lt.fillRect(0,m-2*Gt,Dt,3*Gt),le(e,t,!0)})();
    // Geliştirilmiş atmosfer, ışık ve çevre detayları
    const { roadTop, walkTop } = Xt();
    const { addLampGlowCones } = window.KRAZON_MAPS.fx;
    // Overhead cable tray + ventilation fan grilles along tunnel ceiling
    const tScroll = Bt.x * Ot * 0.72;
    const vGap = 280 * Gt;
    const ceilY = Math.max(0, walkTop - 220 * Gt);
    Lt.fillStyle = "#1B1D24";
    Lt.fillRect(0, ceilY + 6 * Gt, Dt, 5 * Gt);
    for (let i = Math.floor(tScroll / vGap); i <= Math.ceil((tScroll + Dt) / vGap); i++) {
      const vx = i * vGap - tScroll;
      Lt.fillStyle = "#2A2E38";
      Me(vx + 60 * Gt, ceilY + 14 * Gt, 42 * Gt, 16 * Gt, 3 * Gt);
      Lt.fill();
      Lt.fillStyle = "#101216";
      for (let s = 0; s < 5; s++) {
        Lt.fillRect(vx + (64 + s * 7) * Gt, ceilY + 17 * Gt, 4 * Gt, 10 * Gt);
      }
    }
    const { addHorizonGlow } = window.KRAZON_MAPS.fx;
    addHorizonGlow(walkTop - 10 * Gt, 38 * Gt, "255,165,75", 0.15);
    addLampGlowCones(walkTop, roadTop, 28, 170, "255,170,80", 0.24);
    // Tünel zemini nem/ışık parıltısı
    const upGlow = Lt.createLinearGradient(0, roadTop, 0, roadTop + 28 * Gt);
    upGlow.addColorStop(0, "rgba(255,180,95,0.14)");
    upGlow.addColorStop(1, "rgba(255,180,95,0)");
    Lt.fillStyle = upGlow;
    Lt.fillRect(0, roadTop, Dt, 28 * Gt);
    // Tünel duvarı orta uyarı şeridi ve acil durum lambaları
    Lt.fillStyle = "rgba(255,170,60,0.22)";
    Lt.fillRect(0, walkTop - 36 * Gt, Dt, 3 * Gt);
    const emSc = Bt.x * Ot * 0.42;
    for (let i = Math.floor((emSc - 120) / (260 * Gt)); i <= Math.ceil((emSc + Dt + 120) / (260 * Gt)); i++) {
      const ex = i * 260 * Gt - emSc + 80 * Gt;
      Lt.fillStyle = Math.sin(Bt.t * 4 + i) > 0 ? "rgba(255,95,45,0.85)" : "rgba(120,40,20,0.4)";
      Lt.fillRect(ex, walkTop - 40 * Gt, 8 * Gt, 4 * Gt);
    }
  });
})();
