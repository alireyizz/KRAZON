(() => {
  "use strict";
  window.KRAZON_MAPS.register("sunset", () => {
    // Orijinal sunset haritası (arabasız)
    (function(){const{roadTop:t,walkTop:e,wallTop:o,hy:s}=Xt();Lt.drawImage(function(){if(Ht.sky.sunset)return Ht.sky.sunset;const t=document.createElement("canvas");t.width=Math.round(Dt*qt),t.height=Math.round(.62*Wt*qt);const e=t.getContext("2d");e.scale(qt,qt);const o=zt(),s=e.createLinearGradient(0,0,0,o);s.addColorStop(0,"#3E2A6E"),s.addColorStop(.28,"#8E3F86"),s.addColorStop(.52,"#E0638E"),s.addColorStop(.74,"#FF9A78"),s.addColorStop(.9,"#FFC36A"),s.addColorStop(1,"#FFE08A"),e.fillStyle=s,e.fillRect(0,0,Dt,.62*Wt);const a=.62*Dt,i=o-.035*Wt,l=.1*Wt;let n=e.createRadialGradient(a,i,.6*l,a,i,6*l);n.addColorStop(0,"rgba(255,214,140,0.75)"),n.addColorStop(.35,"rgba(255,150,130,0.28)"),n.addColorStop(1,"rgba(255,120,140,0)"),e.fillStyle=n,e.fillRect(0,0,Dt,o),n=e.createLinearGradient(0,i-l,0,i+l),n.addColorStop(0,"#FFF6C8"),n.addColorStop(.6,"#FFD36A"),n.addColorStop(1,"#FFAA55"),e.fillStyle=n,e.beginPath(),e.arc(a,i,l,0,7),e.fill();const r=h(31);for(let t=0;t<14;t++){const t=o*(.18+.72*r()),s=Dt*(.18+.4*r()),a=r()*(Dt+s)-.6*s,i=Wt*(.006+.012*r()),l=t/o,n=e.createLinearGradient(0,t-i,0,t+i);n.addColorStop(0,`rgba(${l>.6?"255,190,150":"210,120,170"},0.55)`),n.addColorStop(1,`rgba(${l>.6?"255,226,150":"255,160,170"},0.8)`),e.fillStyle=n,e.beginPath(),e.moveTo(a,t),e.bezierCurveTo(a+.2*s,t-1.6*i,a+.7*s,t-1.3*i,a+s,t),e.bezierCurveTo(a+.7*s,t+.9*i,a+.3*s,t+.9*i,a,t),e.fill()}e.strokeStyle="rgba(70,30,70,0.6)",e.lineWidth=1.4,e.lineCap="round";for(let t=0;t<6;t++){const t=Dt*(.3+.5*r()),s=o*(.25+.3*r()),a=4+4*r();e.beginPath(),e.moveTo(t-a,s-.3*a),e.quadraticCurveTo(t-.4*a,s-.6*a,t,s),e.quadraticCurveTo(t+.4*a,s-.6*a,t+a,s-.3*a),e.stroke()}return Ht.sunsetSun={x:a,y:i,r:l},Ht.sky.sunset=t}(),0,0,Dt,.62*Wt),Nt();const a=Ht.sunsetSun||{x:.62*Dt,r:.1*Wt};ne(s+1,30*Gt,Bt.x*Ot*.02,3,"#B4648F",12);const i=s+.075*Wt;let l=Lt.createLinearGradient(0,s,0,i);l.addColorStop(0,"#F4A08A"),l.addColorStop(.35,"#D9708F"),l.addColorStop(1,"#8E4A80"),Lt.fillStyle=l,Lt.fillRect(0,s,Dt,i-s+1);for(let t=0;t<46;t++){const e=r(1.7*t),o=s+2+e*(i-s-4),l=a.r*(.5+1.6*e),n=.35+.4*Math.sin(2.2*Bt.t+1.9*t);Lt.fillStyle=`rgba(255,${214+20*e|0},150,${Math.max(0,n).toFixed(3)})`,Lt.fillRect(a.x+(r(3.1*t)-.5)*l*2,o,(6+22*r(t))*Gt*(1-.4*e),1.6*Gt)}Lt.fillStyle="rgba(255,240,200,0.5)",Lt.fillRect(0,s,Dt,1.2*Gt),Lt.fillStyle="#7A3C6E",Lt.fillRect(0,i-1,Dt,o-i+2),ne(i+4*Gt,46*Gt,Bt.x*Ot*.12,11,"#7A3C6E",14),ne(o+10*Gt,48*Gt,Bt.x*Ot*.3,23,"#552A55",14),l=Lt.createLinearGradient(0,o-30*Gt,0,e),l.addColorStop(0,"rgba(255,170,120,0.18)"),l.addColorStop(1,"rgba(255,170,120,0)"),Lt.fillStyle=l,Lt.fillRect(0,o-30*Gt,Dt,e-o+30*Gt);const n=Bt.x*Ot*.65,c=300*Gt;for(let t=Math.floor((n-300*Gt)/c);t<=Math.ceil((n+Dt+300*Gt)/c);t++)r(2.3*t+5)<.35||se(t*c-n+160*r(t+8)*Gt,o+8*Gt,(190+90*r(t+6))*Gt,.3*(r(t+1)-.5),t,"#2E1733");Lt.fillStyle="#3E2440",Lt.fillRect(0,o,Dt,e-o),Lt.fillStyle="#D9876F",Lt.globalAlpha=.5,Lt.fillRect(0,o,Dt,2.5*Gt),Lt.globalAlpha=1;const d=Bt.x*Ot,f=2.4*Ot,p=o-22*Gt;Lt.fillStyle="#2A1630";for(let t=-(d%f+f)%f;t<Dt+f;t+=f)Lt.fillRect(t,p,4*Gt,o-p);Lt.fillRect(0,p,Dt,5*Gt),Lt.fillStyle="rgba(255,190,140,0.45)",Lt.fillRect(0,p,Dt,1.2*Gt),te(e,t,"#B58A8C"),Se(e,t,34,!1),le(e,t)})();
    // Geliştirilmiş atmosfer, ışık ve çevre detayları
    const { roadTop, walkTop, wallTop, hy } = Xt();
    const { addHorizonGlow, addWaterGlints, addLampGlowCones, addBirds } = window.KRAZON_MAPS.fx;
    addHorizonGlow(hy, 76 * Gt, "255,160,85", 0.26);
    addBirds(hy - 24 * Gt, 5, "rgba(65,35,45,0.65)");
    if (wallTop > hy) addWaterGlints(hy + 6 * Gt, wallTop - 4 * Gt, "255,215,135", 26, 0.035);
    // Steel canyon guardrail posts with amber reflectors
    const gScroll = Bt.x * Ot * 0.85;
    const gGap = 42 * Gt;
    Lt.fillStyle = "rgba(85,88,96,0.65)";
    Lt.fillRect(0, walkTop - 9 * Gt, Dt, 3 * Gt);
    for (let i = Math.floor(gScroll / gGap); i <= Math.ceil((gScroll + Dt) / gGap); i++) {
      const gx = i * gGap - gScroll;
      Lt.fillStyle = "#484B54";
      Lt.fillRect(gx, walkTop - 11 * Gt, 3.5 * Gt, 11 * Gt);
      Lt.fillStyle = "#FFB800";
      Lt.fillRect(gx, walkTop - 8 * Gt, 3.5 * Gt, 2.5 * Gt);
    }
    window.KRAZON_MAPS.fx.addHorizonGlow(hy, 56 * Gt, "255,168,110", 0.24);
    window.KRAZON_MAPS.fx.addWaterGlints(hy + 3 * Gt, hy + 0.068 * Wt, "255,220,145", 26, 0.06);
    window.KRAZON_MAPS.fx.addBirds(hy - 24 * Gt, 4, "rgba(55,24,52,0.68)");
    addLampGlowCones(walkTop, roadTop, 34, 170, "255,206,150", 0.17);
    // Uzak falez deniz feneri ve dönen ışık huzmesi
    const lhSc = Bt.x * Ot * 0.03;
    const lhGap = 1100 * Gt;
    for (let i = Math.floor((lhSc - 200) / lhGap); i <= Math.ceil((lhSc + Dt + 200) / lhGap); i++) {
      const lx = i * lhGap - lhSc + 240 * Gt;
      const ly = hy + 2 * Gt;
      Lt.fillStyle = "#2E1534";
      Lt.fillRect(lx - 4 * Gt, ly - 32 * Gt, 8 * Gt, 32 * Gt);
      const beamOn = Math.sin(Bt.t * 1.6 + i) > -0.2;
      if (beamOn) {
        Lt.fillStyle = "rgba(255,236,170,0.85)";
        Lt.beginPath();
        Lt.arc(lx, ly - 33 * Gt, 3.2 * Gt, 0, 7);
        Lt.fill();
      }
    }
  });
})();
