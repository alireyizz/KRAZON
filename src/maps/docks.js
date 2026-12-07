(() => {
  "use strict";
  window.KRAZON_MAPS.register("docks", () => {
    // Orijinal docks haritası (arabasız)
    (function(){const{roadTop:t,walkTop:e,wallTop:o,hy:a}=Xt();Lt.drawImage(ge("docks",[[0,"#04060B"],[.55,"#0B111C"],[1,"#2A2630"]],"rgba(255,150,70,0.25)"),0,0,Dt,.62*Wt),Nt();const i=Bt.x*Ot*.03;Lt.fillStyle="#0B0E15",Lt.fillRect(0,a-6*Gt,Dt,12*Gt);for(let t=Math.floor(i/(14*Gt))-2;t<(i+Dt)/(14*Gt)+2;t++){if(r(t+.3)<.55)continue;const e=14*t*Gt-i;Lt.fillStyle=r(t)<.3?"rgba(255,90,60,0.8)":"rgba(255,214,150,0.75)",Lt.fillRect(e,a-4*Gt-6*r(t+2)*Gt,2*Gt,2*Gt)}const l=a+.075*Wt;let n=Lt.createLinearGradient(0,a,0,l);n.addColorStop(0,"#0C121C"),n.addColorStop(1,"#070A10"),Lt.fillStyle=n,Lt.fillRect(0,a+6*Gt,Dt,l-a);for(let t=0;t<40;t++){const e=((r(t)*Dt*1.4-Bt.x*Ot*.05*(.6+r(t+1)))%Dt+Dt)%Dt,o=a+8*Gt+r(t+3)*(l-a-10*Gt),s=.25+.25*Math.sin(1.8*Bt.t+t);Lt.fillStyle=`rgba(255,190,120,${s.toFixed(3)})`,Lt.fillRect(e,o,(6+20*r(t+5))*Gt,1.2*Gt)}const h=Bt.x*Ot*.16,c=520*Gt;for(let t=Math.floor((h-c)/c);t<=Math.ceil((h+Dt+c)/c);t++)r(t+51)<.25||ke(t*c-h+160*r(t+52)*Gt,l+4*Gt,Gt*(.9+.25*r(t+53)),t);n=Lt.createLinearGradient(0,l,0,o),n.addColorStop(0,"#15171C"),n.addColorStop(1,"#1D1F25"),Lt.fillStyle=n,Lt.fillRect(0,l,Dt,o-l+2);const d=Bt.x*Ot*.5,f=150*Gt,p=30*Gt;for(let t=Math.floor((d-400*Gt)/f);t<=Math.ceil((d+Dt+400*Gt)/f);t++){if(r(t+61)<.18)continue;const o=t*f-d,s=1+(4*r(t+62)|0);for(let a=0;a<s;a++)me(o+8*(r(7*t+a)-.5)*Gt,e-8*Gt-(a+1)*p,.96*f,p-1,ue[r(5*t+11*a)*ue.length|0],10*t+a)}Lt.fillStyle="#26282E",Lt.fillRect(0,e-8*Gt,Dt,8*Gt),Lt.fillStyle="#C9A232",Lt.fillRect(0,e-8*Gt,Dt,2*Gt),te(e,t,"#33353B");const y=Bt.x*Ot,g=9*Ot;for(let o=Math.floor((y-100)/g);o<=Math.ceil((y+Dt+100)/g);o++){const a=o*g-y+30*Gt;Lt.fillStyle="#C9A232",Me(a,s(e,t,.2)-16*Gt,10*Gt,18*Gt,3*Gt),Lt.fill(),Lt.fillStyle="#16181D",Lt.fillRect(a,s(e,t,.2)-10*Gt,10*Gt,3*Gt)}!function(t,e){for(const o of we(42,!0,Te)){const a=s(t,e,.3),i=o.x-41*Gt;Lt.fillStyle="#1F2229",Lt.fillRect(i-3*Gt,o.y-12*Gt,6*Gt,a-o.y+12*Gt),Lt.fillStyle="#2A2E36",Lt.fillRect(i-6*Gt,o.y-14*Gt,70*Gt,6*Gt),Lt.fillStyle="#F4F7FF";for(let t=0;t<3;t++)Me(i+(18+16*t)*Gt,o.y-9*Gt,12*Gt,5*Gt,2*Gt),Lt.fill()}}(e,t)})();
    // Geliştirilmiş atmosfer, ışık ve çevre detayları
    const { roadTop, walkTop, hy } = Xt();
    const { addLampGlowCones, addWaterGlints, addBlinkingBeacons } = window.KRAZON_MAPS.fx;
    addWaterGlints(hy + 6 * Gt, hy + 0.075 * Wt, "255,205,135", 28, 0.05);
    addBlinkingBeacons(0.14, 340 * Gt, (i) => walkTop - (210 + r(i * 1.4) * 50) * Gt, "#FF2A38");
    // Yellow/black harbor dock bollards
    const bScroll = Bt.x * Ot * 0.85;
    const bGap = 110 * Gt;
    for (let i = Math.floor(bScroll / bGap); i <= Math.ceil((bScroll + Dt) / bGap); i++) {
      const bx = i * bGap - bScroll;
      Lt.fillStyle = "#D99B16";
      Lt.fillRect(bx, walkTop - 10 * Gt, 5 * Gt, 10 * Gt);
      Lt.fillStyle = "#181A1F";
      Lt.fillRect(bx, walkTop - 6 * Gt, 5 * Gt, 3 * Gt);
    }
    window.KRAZON_MAPS.fx.addHorizonGlow(hy, 48 * Gt, "255,150,70", 0.17);
    window.KRAZON_MAPS.fx.addWaterGlints(hy + 6 * Gt, hy + 0.065 * Wt, "255,195,125", 22, 0.05);
    window.KRAZON_MAPS.fx.addBlinkingBeacons(0.16, 260 * Gt, (i) => hy - (110 + r(i * 2.7) * 60) * Gt, "#FF453A");
    addLampGlowCones(walkTop, roadTop, 46, 250, "220,232,255", 0.2);
    // Liman ufkunda yük gemisi silüeti ve güverte ışıkları
    const shipSc = Bt.x * Ot * 0.04;
    const shipGap = 920 * Gt;
    for (let i = Math.floor((shipSc - 300) / shipGap); i <= Math.ceil((shipSc + Dt + 300) / shipGap); i++) {
      if (r(i + 8.3) < 0.4) continue;
      const sx = i * shipGap - shipSc + 160 * Gt;
      const sy = hy + 6 * Gt;
      Lt.fillStyle = "#0D121B";
      Lt.fillRect(sx, sy - 12 * Gt, 150 * Gt, 12 * Gt);
      Lt.fillRect(sx + 108 * Gt, sy - 30 * Gt, 26 * Gt, 18 * Gt);
      Lt.fillStyle = "rgba(255,214,130,0.85)";
      Lt.fillRect(sx + 114 * Gt, sy - 24 * Gt, 14 * Gt, 3 * Gt);
      Lt.fillStyle = "#E11D2A";
      Lt.fillRect(sx + 6 * Gt, sy - 14 * Gt, 140 * Gt, 2 * Gt);
    }
  });
})();
