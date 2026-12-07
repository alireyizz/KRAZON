(() => {
  "use strict";
  window.KRAZON_MAPS.register("downtown", () => {
    // Orijinal downtown haritası (arabasız)
    (function(){const{roadTop:t,walkTop:e,wallTop:o,hy:s}=Xt();Zt("dusk","rgba(230,150,140,0.6)");const a=Bt.x*Ot*.06,i=70*Gt;for(let t=Math.floor((a-100)/i);t<=Math.ceil((a+Dt+100)/i);t++){const e=t*i-a,o=(120+200*r(t+3))*Gt,l=i*(.7+.3*r(t));Lt.fillStyle="#4A4466",Lt.fillRect(e,s+30*Gt-o,l,o),Lt.fillStyle="rgba(255,214,140,0.55)";for(let a=s+30*Gt-o+8*Gt;a<s+20*Gt;a+=9*Gt)for(let o=e+5*Gt;o<e+l-5*Gt;o+=8*Gt)r(31*t+.7*o+a)<.18&&Lt.fillRect(o,a,3*Gt,4*Gt)}const l=Bt.x*Ot*.45,n=230*Gt,h=e,c=["#9ED2C0","#F2B3A6","#F3D98B","#A9C8E8","#C7B5DE","#F4C7A1"];for(let t=Math.floor((l-n)/n);t<=Math.ceil((l+Dt+n)/n);t++){const e=t*n-l,o=.92*n,s=h-(190+90*r(t+7))*Gt,a=c[r(t+1)*c.length|0];Lt.fillStyle=a,Lt.beginPath(),Lt.moveTo(e,h),Lt.lineTo(e,s+26*Gt),Lt.quadraticCurveTo(e,s,e+26*Gt,s),Lt.lineTo(e+o,s),Lt.lineTo(e+o,h),Lt.fill();const i=e+o*(.35+.3*r(t+2));Lt.fillStyle=f(a,"#ffffff",.25),Lt.beginPath(),Lt.moveTo(i-14*Gt,s),Lt.lineTo(i-14*Gt,s-40*Gt),Lt.quadraticCurveTo(i,s-58*Gt,i+14*Gt,s-40*Gt),Lt.lineTo(i+14*Gt,s),Lt.fill();for(let t=0;t<3;t++){const i=s+(40+55*t)*Gt;if(i>h-30*Gt)break;Lt.fillStyle=f(a,"#ffffff",.4),Lt.fillRect(e,i,o,5*Gt),Lt.fillStyle="rgba(60,30,50,0.25)",Lt.fillRect(e,i+5*Gt,o,6*Gt)}for(let a=0;a<3;a++)for(let i=0;i<6;i++){const l=e+18*Gt+i*(o-30*Gt)/6,n=s+(20+55*a)*Gt;n>h-40*Gt||(Lt.fillStyle=r(13*t+7*a+i)<.45?"#FFD98A":"rgba(40,40,70,0.55)",Me(l,n,16*Gt,18*Gt,3*Gt),Lt.fill())}if(r(t+11)<.5&&(Lt.strokeStyle=f(a,"#000000",.25),Lt.lineWidth=3*Gt,Lt.beginPath(),Lt.arc(i,s-22*Gt,7*Gt,0,7),Lt.stroke()),r(t+19)<.35){const a=e+o-26*Gt;Lt.fillStyle="#2B2333",Me(a,s+20*Gt,14*Gt,70*Gt,4*Gt),Lt.fill(),Lt.strokeStyle=r(t)<.5?"#FF7A8A":"#7FE3D2",Lt.lineWidth=2*Gt,Lt.shadowColor=Lt.strokeStyle,Lt.shadowBlur=8*Gt;for(let t=0;t<5;t++)Lt.beginPath(),Lt.moveTo(a+4*Gt,s+(28+12*t)*Gt),Lt.lineTo(a+10*Gt,s+(28+12*t)*Gt),Lt.stroke();Lt.shadowBlur=0}Lt.fillStyle=r(t+5)<.5?"#1E7470":"#DE4B3C",Lt.fillRect(e+20*Gt,h-34*Gt,.4*o,8*Gt),Lt.fillStyle="rgba(30,20,30,0.35)",Lt.fillRect(e+20*Gt,h-26*Gt,.4*o,26*Gt)}te(e,t,"#C9BFB4"),Se(e,t,26,!1),le(e,t)})();
    // Geliştirilmiş atmosfer, ışık ve çevre detayları
    const { roadTop, walkTop, hy } = Xt();
    const { addHorizonGlow, addLampGlowCones, addBlinkingBeacons } = window.KRAZON_MAPS.fx;
    addHorizonGlow(hy, 62 * Gt, "255,145,105", 0.2);
    addBlinkingBeacons(0.06, 180 * Gt, (i) => walkTop - (140 + r(i * 2.3) * 90) * Gt, "#FF3B30");
    addLampGlowCones(walkTop, roadTop, 26, 170, "255,214,150", 0.18);
    // Yol kenarı sıcak asfalt yansıması
    const dtGlow = Lt.createLinearGradient(0, roadTop, 0, roadTop + 26 * Gt);
    dtGlow.addColorStop(0, "rgba(255,190,130,0.12)");
    dtGlow.addColorStop(1, "rgba(255,190,130,0)");
    Lt.fillStyle = dtGlow;
    Lt.fillRect(0, roadTop, Dt, 26 * Gt);
    // Şehir merkezi mağaza vitrini ve kaldırım ışık yansımaları
    const winSc = Bt.x * Ot * 0.45;
    for (let i = Math.floor((winSc - 120) / (230 * Gt)); i <= Math.ceil((winSc + Dt + 120) / (230 * Gt)); i++) {
      if (r(i + 9.1) < 0.35) continue;
      const wx = i * 230 * Gt - winSc + 28 * Gt;
      Lt.fillStyle = "rgba(255,220,145,0.22)";
      Lt.fillRect(wx, walkTop - 22 * Gt, 54 * Gt, 18 * Gt);
    }
  });
})();
