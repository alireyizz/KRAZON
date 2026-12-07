(() => {
  "use strict";
  window.KRAZON_MAPS.register("doku", () => {
    // Orijinal doku haritası (arabasız)
    (function(){const{roadTop:t,walkTop:e,hy:o}=Xt();Lt.drawImage(ge("doku",[[0,"#1E1036"],[.4,"#3F2170"],[.75,"#7A3F9E"],[1,"#C86FB8"]],"rgba(255,150,210,0.3)"),0,0,Dt,.62*Wt),Nt();const a=.78*Dt-Bt.x*Ot*.004%(2*Dt),i=.32*o,l=Lt.createRadialGradient(a,i,0,a,i,90*Gt);l.addColorStop(0,"rgba(255,236,250,0.35)"),l.addColorStop(1,"rgba(255,200,240,0)"),Lt.fillStyle=l,Lt.fillRect(a-90*Gt,i-90*Gt,180*Gt,180*Gt),Lt.fillStyle="#F6E9F5",Lt.beginPath(),Lt.arc(a,i,34*Gt,0,7),Lt.fill(),Lt.fillStyle="rgba(200,170,220,0.35)",Lt.beginPath(),Lt.arc(a-10*Gt,i-6*Gt,7*Gt,0,7),Lt.arc(a+12*Gt,i+9*Gt,5*Gt,0,7),Lt.fill();const n=Bt.x*Ot*.025,h=2600*Gt;for(let t=Math.floor((n-600*Gt)/h);t<=Math.ceil((n+Dt+600*Gt)/h);t++)he(t*h-n+.3*Dt,o-20*Gt,.85*Gt);const c=Bt.x*Ot*.07,d=62*Gt;for(let t=Math.floor((c-100*Gt)/d);t<=Math.ceil((c+Dt+100*Gt)/d);t++){const e=t*d-c,s=(60+130*r(t+3))*Gt,a=d*(.72+.28*r(t)),i=o+10*Gt-s;Lt.fillStyle="#3A2360",Lt.fillRect(e,i,a,s),r(t+6)<.22&&(Lt.beginPath(),Lt.moveTo(e+.2*a,i),Lt.lineTo(e+.5*a,i-50*Gt),Lt.lineTo(e+.8*a,i),Lt.fill(),Lt.fillRect(e+.48*a,i-80*Gt,2*Gt,32*Gt)),Lt.fillStyle="rgba(255,212,107,0.7)";for(let s=i+8*Gt;s<o;s+=10*Gt)for(let o=e+5*Gt;o<e+a-5*Gt;o+=9*Gt)r(31*t+.7*o+s)<.2&&Lt.fillRect(o,s,3*Gt,4*Gt)}{const t=Dt+400*Gt;!function(t,e,o){Lt.save(),Lt.translate(t,e),Lt.scale(o,o),Lt.fillStyle="#C9C3D9",Lt.beginPath(),Lt.ellipse(0,0,64,19,0,0,7),Lt.fill(),Lt.fillStyle="rgba(70,40,110,0.35)",Lt.beginPath(),Lt.ellipse(0,6,60,12,0,0,Math.PI),Lt.fill(),Lt.fillStyle="#ECE7F6",Lt.beginPath(),Lt.ellipse(-6,-7,44,6,0,0,7),Lt.fill(),Lt.fillStyle="#A89CC2",Lt.beginPath(),Lt.moveTo(-50,-4),Lt.lineTo(-72,-20),Lt.lineTo(-66,-2),Lt.closePath(),Lt.fill(),Lt.beginPath(),Lt.moveTo(-50,4),Lt.lineTo(-72,18),Lt.lineTo(-66,2),Lt.closePath(),Lt.fill(),Lt.fillStyle="#4A3468",Me(-12,17,24,7,3),Lt.fill(),Lt.fillStyle="#FFE08A";for(let t=0;t<4;t++)Lt.fillRect(5*t-9,19,3,2.5);Lt.fillStyle="#3A2457",Me(-30,-6,60,12,5),Lt.fill(),Lt.fillStyle="#FF7FD0",Lt.font=`800 9px ${y}`,Lt.textAlign="center",Lt.textBaseline="middle",Lt.fillText("DOKU CITY",0,.5),Lt.restore()}(((.3*Dt+9*Bt.t*Gt-Bt.x*Ot*.012)%t+t)%t-200*Gt,.3*o+4*Math.sin(.4*Bt.t)*Gt,1.1*Gt)}const f=e;let p=Lt.createLinearGradient(0,o+8*Gt,0,f);p.addColorStop(0,"#4B2D7E"),p.addColorStop(1,"#2A1A4E"),Lt.fillStyle=p,Lt.fillRect(0,o+8*Gt,Dt,f-o-8*Gt);for(let t=0;t<36;t++){const e=((r(t)*Dt*1.4-Bt.x*Ot*.1*(.6+r(t+1)))%Dt+Dt)%Dt,s=o+12*Gt+r(t+3)*(f-o-14*Gt),a=.25+.2*Math.sin(1.6*Bt.t+t);Lt.fillStyle=`rgba(255,${r(t+5)<.4?130:210},${r(t+5)<.4?220:120},${a.toFixed(3)})`,Lt.fillRect(e,s,(10+24*r(t+7))*Gt,1.6*Gt)}const g=Bt.x*Ot*.12,k=1500*Gt;for(let t=Math.floor((g-400*Gt)/k);t<=Math.ceil((g+Dt+400*Gt)/k);t++)ce(t*k-g+500*Gt,o+14*Gt,.9*Gt);const u=Bt.x*Ot*.45,m=250*Gt,x=e;for(let t=Math.floor((u-m)/m);t<=Math.ceil((u+Dt+m)/m);t++){const e=t*m-u,o=.94*m,s=(150+80*r(t+7))*Gt,a=(t%5+5)%5;if(3!==a)1===a?pe(e,x,o,Math.max(s,220*Gt),t):ye(e,x,o,s,t);else{Lt.fillStyle="#2E2050",Lt.fillRect(e-4*Gt,x-26*Gt,m+8*Gt,26*Gt),Lt.fillStyle="#1C1430",Lt.fillRect(e-4*Gt,x-30*Gt,m+8*Gt,4*Gt);for(let t=0;t<=12;t++)Lt.fillRect(e+t*m/12-1.5*Gt,x-30*Gt,3*Gt,30*Gt)}}te(e,t,"#6E5D8A"),Lt.fillStyle="#4A3A66",Lt.fillRect(0,t-4*Gt,Dt,4*Gt);const v=26,w=Math.floor((Bt.x-Ut/Vt-6)/v),T=Math.ceil((Bt.x+(Dt-Ut)/Vt+6)/v);for(let o=w;o<=T;o++)fe(_t(o*v+3),s(e,t,.3))})();
    // Geliştirilmiş atmosfer, ışık ve çevre detayları
    const { roadTop, walkTop, hy } = Xt();
    const { addHorizonGlow, addLampGlowCones, addBlinkingBeacons } = window.KRAZON_MAPS.fx;
    addHorizonGlow(hy, 68 * Gt, "255,120,210", 0.22);
    addBlinkingBeacons(0.12, 260 * Gt, (i) => walkTop - (165 + r(i * 3.1) * 75) * Gt, "#38E8FF");
    // Neon rail trim along cyber boulevard
    Lt.fillStyle = "rgba(255,85,196,0.45)";
    Lt.fillRect(0, walkTop - 2 * Gt, Dt, 2 * Gt);
    window.KRAZON_MAPS.fx.addHorizonGlow(hy, 58 * Gt, "255,110,210", 0.2);
    window.KRAZON_MAPS.fx.addWaterGlints(hy + 10 * Gt, walkTop - 8 * Gt, "255,140,230", 20, 0.09);
    window.KRAZON_MAPS.fx.addBlinkingBeacons(0.07, 160 * Gt, (i) => hy - (65 + r(i * 2.1) * 95) * Gt, "#FF55C4");
    addLampGlowCones(walkTop, roadTop, 26, 170, "255,190,235", 0.19);
    // Doku Şehri yüksek hızlı monoray hattı ve neon gökdelen antenleri
    const monoY = hy - 14 * Gt;
    Lt.fillStyle = "#21123B";
    Lt.fillRect(0, monoY, Dt, 6 * Gt);
    Lt.fillStyle = "rgba(92,242,255,0.45)";
    Lt.fillRect(0, monoY + 1 * Gt, Dt, 1.5 * Gt);
    const trainX = ((Bt.t * 140 * Gt - Bt.x * Ot * 0.08) % (Dt + 400 * Gt) + (Dt + 400 * Gt)) % (Dt + 400 * Gt) - 200 * Gt;
    Lt.fillStyle = "#3E2668";
    Lt.fillRect(trainX, monoY - 10 * Gt, 120 * Gt, 10 * Gt);
    Lt.fillStyle = "#7CF5FF";
    for (let w = 0; w < 6; w++) {
      Lt.fillRect(trainX + (10 + w * 18) * Gt, monoY - 7 * Gt, 11 * Gt, 4 * Gt);
    }
  });
})();
