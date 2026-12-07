(() => {
  "use strict";
  window.KRAZON_MAPS.register("beach", () => {
    // Orijinal beach haritası (arabasız)
    (function(){const{gy0:t,roadTop:e,walkTop:o,wallTop:a,hy:i}=Xt();Zt("day","rgba(255,214,170,0.55)");const l=i+.065*Wt;let n=Lt.createLinearGradient(0,i,0,l);n.addColorStop(0,"#7FBDB4"),n.addColorStop(.15,"#3E9590"),n.addColorStop(1,"#2A7C7B"),Lt.fillStyle=n,Lt.fillRect(0,i,Dt,l-i+1);const h=Ht.sun||{x:.22*Dt};for(const t of Ht.glitter){const e=i+2+t.dy*(l-i-6),o=10*Gt+70*t.dy*Gt,s=.35+.35*Math.sin(2.6*Bt.t+t.ph);Lt.fillStyle=`rgba(255,236,190,${s.toFixed(3)})`,Lt.fillRect(h.x+t.dx*o,e,t.w*Gt,Math.max(1,1.6*Gt))}Lt.fillStyle="#E7D3B0",Lt.beginPath(),Lt.moveTo(0,l+4*Gt);for(let t=0;t<=Dt+20;t+=20)Lt.lineTo(t,l+2.5*Math.sin(.02*t+1.2*Bt.t)*Gt);Lt.lineTo(Dt,l+10*Gt),Lt.lineTo(0,l+10*Gt),Lt.fill(),n=Lt.createLinearGradient(0,l,0,a),n.addColorStop(0,"#EED3A2"),n.addColorStop(1,"#E2BC84"),Lt.fillStyle=n,Lt.fillRect(0,l+6*Gt,Dt,a-l);const c=300*Gt,d=Bt.x*Ot*.3;for(let t=Math.floor((d-200*Gt)/c);t<=Math.ceil((d+Dt+200*Gt)/c);t++){const e=t*c-d+120*r(t)*Gt,o=s(l,a,.55+.2*r(t+9));r(t+3)<.55?ee(e,o,Gt*(.85+.25*r(t+5)),t):oe(e,o,Gt,t)}Lt.fillStyle="#D7B183",Lt.fillRect(0,a,Dt,o-a),Lt.fillStyle="#EACB9C",Lt.fillRect(0,a,Dt,4*Gt),Lt.fillStyle="rgba(120,80,50,0.18)";const f=Bt.x*Ot*.65,p=46*Gt;for(let t=-(f%p+p)%p;t<Dt;t+=p)Lt.fillRect(t,a+4*Gt,2*Gt,o-a-4*Gt);const y=260*Gt;for(let t=Math.floor((f-300*Gt)/y);t<=Math.ceil((f+Dt+300*Gt)/y);t++)r(1.7*t)<.2||se(t*y-f+140*r(t+2)*Gt,a+6*Gt,(200+110*r(t+4))*Gt,.5*(r(t+6)-.5),t);te(o,e,"#DCCFBA"),le(o,e)})();
    // Geliştirilmiş atmosfer, ışık ve çevre detayları
    const { roadTop, walkTop, wallTop, hy } = Xt();
    const { addHorizonGlow, addWaterGlints, addBirds } = window.KRAZON_MAPS.fx;
    addHorizonGlow(hy, 48 * Gt, "255,220,175", 0.18);
    addBirds(hy - 18 * Gt, 6, "rgba(45,55,70,0.6)");
    if (wallTop > hy) {
      addWaterGlints(hy + 4 * Gt, wallTop - 4 * Gt, "255,255,255", 32, 0.04);
      // Channel buoys bobbing on the water
      const bScroll = Bt.x * Ot * 0.06;
      const bGap = 420 * Gt;
      for (let i = Math.floor((bScroll - 100) / bGap); i <= Math.ceil((bScroll + Dt + 100) / bGap); i++) {
        if (r(i + 6.4) < 0.45) continue;
        const bx = i * bGap - bScroll + 90 * Gt;
        const by = hy + (wallTop - hy) * 0.52 + Math.sin(Bt.t * 2.2 + i) * 2 * Gt;
        Lt.fillStyle = "#E11D2A";
        Lt.fillRect(bx - 3 * Gt, by - 7 * Gt, 6 * Gt, 7 * Gt);
        Lt.fillStyle = "#FFFFFF";
        Lt.fillRect(bx - 2 * Gt, by - 11 * Gt, 4 * Gt, 4 * Gt);
      }
    }
    // Seawall railing posts
    const rScroll = Bt.x * Ot * 0.85;
    const rGap = 38 * Gt;
    Lt.fillStyle = "rgba(95,82,68,0.55)";
    Lt.fillRect(0, wallTop - 7 * Gt, Dt, 2 * Gt);
    for (let i = Math.floor(rScroll / rGap); i <= Math.ceil((rScroll + Dt) / rGap); i++) {
      Lt.fillRect(i * rGap - rScroll, wallTop - 9 * Gt, 3 * Gt, 9 * Gt);
    }
    // Extra Sahil Bulvarı atmosferi: güneş parıltısı, martılar ve yol kenarı yansıtıcıları
    window.KRAZON_MAPS.fx.addHorizonGlow(hy, 44 * Gt, "255,222,175", 0.22);
    window.KRAZON_MAPS.fx.addWaterGlints(hy + 2 * Gt, hy + 0.065 * Wt, "255,245,210", 24, 0.08);
    window.KRAZON_MAPS.fx.addBirds(hy - 18 * Gt, 5, "rgba(45,55,75,0.62)");
    // Uzak yelkenliler ve sahil yürüyüş yolu ışıkları
    const sailSc = Bt.x * Ot * 0.025;
    for (let i = Math.floor((sailSc - 200) / (460 * Gt)); i <= Math.ceil((sailSc + Dt + 200) / (460 * Gt)); i++) {
      if (r(i + 4.2) < 0.45) continue;
      const sx = i * 460 * Gt - sailSc + 120 * Gt;
      const sy = hy + 3 * Gt;
      Lt.fillStyle = "rgba(255,250,240,0.82)";
      Lt.beginPath();
      Lt.moveTo(sx, sy - 2 * Gt);
      Lt.lineTo(sx + 2 * Gt, sy - 16 * Gt);
      Lt.lineTo(sx + 10 * Gt, sy - 3 * Gt);
      Lt.closePath();
      Lt.fill();
      Lt.fillStyle = "#3E4A5C";
      Lt.fillRect(sx - 5 * Gt, sy - 2 * Gt, 16 * Gt, 2.5 * Gt);
    }
  });
})();
