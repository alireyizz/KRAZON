const Z={stage:R.beach,features:[],genX:0,rng:h(7),wind:0,windTarget:0,gust:{phase:"idle",t:8,dir:1,mag:0},marks:[],reset(t,e){this.stage=R[e],this.stageId=e,this.rng=h(t),this.features.length=0,this.genX=0,this.wind=0,this.windTarget=0,this.gust.phase="idle",this.gust.t=16+6*this.rng(),this.marks.length=0},ensure(t){for(;this.genX<t+140;)this.genChunk();for(;this.features.length&&this.features[0].x1<t-60;)this.features.shift();for(;this.marks.length&&this.marks[0].x1<t-60;)this.marks.shift()},blob(t){const e=[];for(let o=0;o<t;o++)e.push(.78+.3*this.rng());return e},genChunk(){const x=this.genX;this.genChunk0();this.features=this.features.filter(f=>f.x1<x);if(x>=90&&this.rng()<.105&&!this.features.some(f=>"ramp"===f.type&&x-f.x1<90)){const rx=x+6+14*this.rng();this.features.push({type:"ramp",x0:rx,x1:rx+3.4,h:.72});this.features.sort((a,b)=>a.x0-b.x0)}},genChunk0(){const t=this.genX,e=30,o=()=>this.rng();if(this.genX+=e,t<64)return;const s=o(),a=this.stageId,i=this.features;if("beach"===a){if(s<.38){const s=5+9*o(),a=t+o()*(e-s);i.push({type:"sand",x0:a,x1:a+s,shape:this.blob(16)})}else if(s<.62){const e=t+6+18*o();i.push({type:"bump",x0:e,x1:e+1.1,h:.075})}}else if("downtown"===a){const a=[];s<.35&&a.push({type:"cross",w:3.2}),o()<.6&&a.push({type:"manhole",w:.7}),o()<.4&&a.push({type:"pothole",w:.8}),o()<.25&&a.push({type:"bump",w:1.1});let l=t+3;for(const s of a.sort(()=>o()-.5)){if(l+=2+6*o(),l+s.w>t+e)break;i.push({type:s.type,x0:l,x1:l+s.w,h:"bump"===s.type?.07:"manhole"===s.type?.012:-.045}),l+=s.w}i.sort((t,e)=>t.x0-e.x0)}else if("docks"===a){if(s<.4){const e=t+4+18*o();i.push({type:"rail",x0:e,x1:e+.12,h:.016}),i.push({type:"rail",x0:e+1.43,x1:e+1.55,h:.016})}if(o()<.35){const e=t+2+20*o();i.push({type:"plate",x0:e,x1:e+2.4,h:.012})}if(o()<.25){const s=2+4*o(),a=t+o()*(e-s-4);i.push({type:"puddle",x0:a,x1:a+s,shape:this.blob(14)})}i.sort((t,e)=>t.x0-e.x0);for(let t=1;t<i.length;t++)i[t].x0<i[t-1].x1&&(i.splice(t,1),t--)}else if("sunset"===a){if(s<.3){const e=t+6+18*o();i.push({type:"bump",x0:e,x1:e+1.1,h:.07})}if(o()<.5){const s=t+e-2-3*o();i.push({type:"joint",x0:s,x1:s+.18,h:.012})}i.sort((t,e)=>t.x0-e.x0);for(let t=1;t<i.length;t++)i[t].x0<i[t-1].x1&&(i.splice(t,1),t--)}else if("underpass"===a){if(s<.35){const s=2+5*o(),a=t+o()*(e-s-4);i.push({type:"puddle",x0:a,x1:a+s,shape:this.blob(14)})}if(o()<.5){const e=t+3+20*o();i.push({type:"drain",x0:e,x1:e+.6,h:-.01})}if(o()<.6){const s=t+e-2-3*o();i.push({type:"joint",x0:s,x1:s+.18,h:.012})}if(o()<.2){const e=t+5+14*o();i.push({type:"bump",x0:e,x1:e+1.1,h:.07})}i.sort((t,e)=>t.x0-e.x0);for(let t=1;t<i.length;t++)i[t].x0<i[t-1].x1&&(i.splice(t,1),t--)}else{if(s<.45){const s=3+6*o(),a=t+o()*(e-s-4);i.push({type:"puddle",x0:a,x1:a+s,shape:this.blob(14)})}if(o()<.7){const s=t+e-2-3*o();i.push({type:"joint",x0:s,x1:s+.18,h:.012})}i.sort((t,e)=>t.x0-e.x0)}},heightAt(t){const e=this.features;for(let o=0;o<e.length;o++){const s=e[o];if(s.x0>t)break;if(t>=s.x1)continue;const a=(t-s.x0)/(s.x1-s.x0);if("bump"===s.type||"pothole"===s.type||"joint"===s.type||"rail"===s.type)return.5*s.h*(1-Math.cos(2*Math.PI*a));if("plate"===s.type||"drain"===s.type)return s.h*l(Math.min(a,1-a)*("plate"===s.type?20:8));if("manhole"===s.type)return s.h*l(8*Math.min(a,1-a));if("ramp"===s.type)return s.h*Math.pow(a,1.35)}return 0},surfaceAt(t){const e=this.features;for(let o=0;o<e.length;o++){const s=e[o];if(s.x0>t)break;if(!(t>=s.x1)){if("sand"===s.type&&t>s.x0+.3&&t<s.x1-.3)return C;if("puddle"===s.type&&t>s.x0+.2&&t<s.x1-.2)return P;if("manhole"===s.type||"rail"===s.type||"plate"===s.type||"drain"===s.type)return A;if("cross"===s.type)return E}}return this.stage.base},stepWind(t,e){const o=this.gust;e&&this.stage.gusts?(o.t-=t,"idle"===o.phase&&o.t<=0?(o.phase="warn",o.t=1.6,o.dir=this.rng()<.6?1:-1,o.mag=3.5+4.5*this.rng(),this.windTarget=0):"warn"===o.phase&&o.t<=0?(o.phase="blow",o.t=1.8+1.2*this.rng(),this.windTarget=o.dir*o.mag):"blow"===o.phase&&o.t<=0&&(o.phase="idle",o.t=9+10*this.rng(),this.windTarget=0)):this.windTarget=0,this.wind=a(this.wind,this.windTarget,1.6,t)}};let tt=O[W.data.bike];const et={x:0,v:0,a:0,th:0,om:0,tp:0,thr:0,brk:0,fork:{c:0,v:0},shock:{c:0,v:0},angR:0,angF:0,omR:0,omF:0,spin:0,chain:0,hr:0,hf:0,popT:-1,popCd:0,tail:0,crashed:!1,torso:.45,torsoV:0,wheelieBlend:0,lastKick:-9,surf:M,stand:0,standOn:!1,bal:0,tailLim:1,knee:0,oh:0,ohLatch:!1,ohL:0,lhLatch:!1,drag:0,scrapeSum:0,scrThr:0,scrNoBrk:0,tailDyn:1,hang:0,calmT:0,alT:0,sp:0,osp:0,spb:0,fb:0,fbv:0,scraping:!1},ot={side:0,popU:0,sp:0,x:0,th:0,tp:0,fc:0,sc:0,angR:0,angF:0,torso:0,wb:0,chain:0,stand:0,knee:0,oh:0,ohL:0,hang:0};function st(){ot.side=et.side||0,ot.popU=et.popU||0,ot.sp=et.sp,ot.x=et.x,ot.th=et.th,ot.tp=et.tp,ot.fc=et.fork.c,ot.sc=et.shock.c,ot.angR=et.angR,ot.angF=et.angF,ot.torso=et.torso,ot.wb=et.wheelieBlend,ot.chain=et.chain,ot.stand=et.stand,ot.knee=et.knee,ot.oh=et.oh,ot.ohL=et.ohL,ot.hang=et.hang,ot.cross=et.cross||0,ot.ssw=et.ssw||0,ot.hook=et.hook||0,ot.fs=et.fs||0,ot.fob=et.fob||0,ot.bsurf=et.bsurf||0,ot.ks=et.ks||0,ot.ksAir=et.ksAir||0,ot.s2k=et.s2k||0,ot.k2s=et.k2s||0,ot.xsu=et.xs?et.xs.u:0,kt.savePrev()}function at(t,e){Object.assign(et,{ssw:0,ssT:0,ssQ:0,ssN:0,hook:0,_ohS:0,fs:0,fsT:0,fsN:0,fob:0,bsurf:0,_fbPrev:0,_sfPrev:0,cross:0,ks:0,ksT:0,ksN:0,ksPh:null,ksQ:0,ksAir:0,ksHold:0,_lv:null,xs:null,popPk:0,popHold:0,side:0,popAt:null,popU:0,s2k:0,k2s:0,kneeOffT:9,lastWantKnee:!1,standOffT:9,fenderBroken:!1,sp:0,osp:0,spb:0,fb:0,fbv:0,scraping:!1,x:t,v:e,a:0,th:0,om:0,tp:0,thr:0,brk:0,angR:0,angF:0,omR:0,omF:0,spin:0,chain:0,popT:-1,popCd:0,tail:0,crashed:!1,torso:.45,torsoV:0,wheelieBlend:0,lastKick:-9,stand:0,standOn:!1,bal:tt.bal,tailLim:tt.tailAngle,knee:0,oh:0,ohLatch:!1,ohL:0,lhLatch:!1,drag:0,scrapeSum:0,scrThr:0,scrNoBrk:0,tailDyn:tt.tailAngle,hang:0,calmT:0,alT:0}),et.fork.c=tt.forkSag,et.fork.v=0,et.shock.c=tt.shockSag,et.shock.v=0,et.vy=0,et.air=!1,et.prevRampH=0,et.hr=Z.heightAt(t),et.hf=Z.heightAt(t+tt.b.L),st()}function it(t,e,o,s,a,i,l){const n=2*Math.PI*o,r=t.c/i,h=Math.max(0,r-.68)/.32,c=t.v<0?1.6*s:s;t.v+=(n*n*(e-t.c)-n*n*i*.9*h*h*h-2*c*n*t.v)*a,t.c+=t.v*a,t.c>i&&(t.v>.5&&l&&l(t.v),t.c=i,t.v>0&&(t.v*=-.3)),t.c<0&&(t.c=0,t.v<0&&(t.v*=-.08))}function lt(t){
  const n=tt,r=n.b,h=n.m,c=m.g,d=r.L,f=m.assist[Hs.autopilot?"rookie":W.data.assist];
  let p=0,y=0,g=!1,k=!1,u=!1,x=!1;
  if(Hs.autopilot){
    gt.update(t),p=gt.thr,y=gt.brk,g=gt.pop,gt.pop=!1,k=gt.stand,u=gt.knee,x=gt.oh;
  }else if("play"===Hs.state){
    p=_.throttle(),y=_.brake(),et.ohL>.5&&(et.stand>.3||et.knee>.3)&&(y=0),g=_.popQueued&&!((et.fob||0)>.05),_.popQueued=!1,k=_.stand(),u=_.knee();
    {
      const t=!(!_.keys.KeyE&&!_.touch.oh),e=!(!_.keys.KeyQ&&!_.touch.lh),o=!(!_.keys.KeyR&&!_.touch.nh),s=et.stand>.2||et.knee>.2||k||u;
      "hold"===_.mode("oh")&&(_.ohTap=!1,t!==!!et._hE&&(et.ohLatch=t)),"hold"===_.mode("lh")&&(_.lhTap=!1,e!==!!et._hQ&&(et.lhLatch=e)),"hold"===_.mode("nh")&&(_.nhTap=!1,o===!!et._hR||s||(et.ohLatch=et.lhLatch=o)),et._hE=t,et._hQ=e,et._hR=o;
    }
    if(_.ohTap&&(et.ohLatch=!et.ohLatch,_.ohTap=!1,ds.add(et.ohLatch?"Gaz eli bırakıldı":"Gaz eli gidonda","#8E8E96")),_.lhTap&&(_.lhTap=!1,et.lhLatch=!et.lhLatch,ds.add(et.lhLatch?n.footbrake?"Fren eli bırakıldı":"Fren eli bırakıldı: fren yok!":"Fren eli gidonda","#8E8E96")),_.nhTap){
      if(_.nhTap=!1,et.stand>.2||et.knee>.2||k||u)ds.add("Sele üstü veya diz kırda eller serbest yapılmaz","#FF5A36");
      else{const t=et.ohLatch&&et.lhLatch;et.ohLatch=et.lhLatch=!t,ds.add(t?"Eller gidona döndü":"Eller serbest","#8E8E96");}
    }
    (et.stand>.2||et.knee>.2||k||u)&&et.ohLatch&&et.lhLatch&&(et.lhLatch=!1,ds.add("Fren eli geri döndü","#8E8E96")),et.oh>.3&&(p=0),(et.bsurf||0)>.3&&(p=0,y=0),et.ohL>.3&&!n.footbrake&&(y=0),_.tcTap&&(_.tc=!_.tc,_.tcTap=!1,ds.add(_.tc?"Çekiş kontrolü açık":"Çekiş kontrolü kapalı","#8E8E96")),x=et.ohLatch;
  }
  et.thr=i(et.thr,p,m.throttleRate,t),et.brk=i(et.brk,y,25,t),Z.ensure(et.x),Z.stepWind(t,"play"===Hs.state&&"free"===Hs.mode||Hs.autopilot);
  if(et.crashed)return void kt.step(t);

  const b=Math.cos(et.th),S=Math.sin(et.th),v=et.x,w=et.x+d*b,T=Z.surfaceAt(v);
  et.surf=T;
  const _F0=Z.heightAt(v),_M0=Z.heightAt(w);

  // Ramp launch detection with slope-aware vertical velocity and pitch kick
  if(!et.air&&et.prevRampH>.22&&_F0<et.prevRampH-.12&&et.v>5){
    const slope=o((et.prevRampH-Z.heightAt(Math.max(0,v-.35)))/.35,.22,.52);
    et.air=!0;
    et.vy=Math.max(2.9,Math.min(8.2,et.v*slope*1.05));
    et.hr=et.prevRampH;
    et.hf=et.prevRampH+.14;
    et.om+=Math.min(1.5,.11*et.v);
    et.shock.v+=.45;
  }
  et.prevRampH=_F0;

  let F=_F0,M=_M0;
  if(et.air){
    et.vy-=m.g*t;
    et.hr+=et.vy*t;
    const pitch=Math.sin(o(et.vy/Math.max(6,et.v),-.42,.46))*.44;
    et.hf=Math.max(_M0,et.hr+pitch);
    if(et.hr<=_F0&&et.vy<=0){
      const imp=-et.vy;
      const rearBias=o(.45+.55*Math.sin(Math.max(0,et.th)),.35,1);
      const frontBias=1.15-.65*rearBias;
      et.hr=_F0;et.hf=_M0;et.vy=0;et.air=!1;
      et.shock.v+=Math.min(2.8,.45*imp*rearBias);
      et.fork.v+=Math.min(2.8,.38*imp*frontBias);
      if(imp>1.2){
        ns.thump(Math.min(1,imp/5.2));
        const burstKind=T===P?"water":T===C?"sand":"smoke";
        Et.burst(et.x,_F0,burstKind,Math.min(18,Math.round(6+2*imp)));
        if(imp>4.2)Bt.trauma=Math.min(.45,Bt.trauma+.06*(imp-3.5));
        if("play"===Hs.state&&!Hs.autopilot){
          Mt.score+=350;
          Pt.add("HAVALI ZIPLAYIŞ +350","#FFD166",1.1);
        }
      }
    }else{
      F=et.hr;M=et.hf;
    }
  }

  const A=!Hs.autopilot&&"play"===Hs.state&&_.side();
  const calmPose=!et.air&&!et.crashed&&et.v>3&&et.th>.25&&et.th<.95&&Math.abs(et.om)<.55&&et.stand<.2&&et.knee<.2;et.calmT=calmPose?Math.min(8,et.calmT+t):Math.max(0,et.calmT-2*t),et.hang=et.calmT>5?i(et.hang,1,1/.9,t):i(et.hang,0,1/.18,t);
  const E=et.standOn;
  if(et.lastWantKnee&&!u&&et.knee>.5&&(et.kneeOffT=0),et.lastWantKnee=u,et.kneeOffT=(null==et.kneeOffT?9:et.kneeOffT)+t,!(et.k2s>0)&&!(et.s2k>0)&&k&&!et.standOn&&et.knee>.3&&et.th>.2&&et.v>1&&(et.k2s=.001,et.swFrom=et.knee),et.k2s>0&&(!k||et.th<.12||et.v<1?et.k2s=0:(et.k2s=Math.min(1,et.k2s+t/.9),et.knee=1-et.k2s,et.stand=et.k2s,et.k2s>=1&&(et.k2s=0,et.knee=0,et.stand=1,et.standOn=!0))),!k||et.th<.12||et.v<1||(et.fob||0)>.02||(et.bsurf||0)>.02?et.standOn=!1:!(et.th>.3&&et.hang<.15)||et.s2k>0||et.k2s>0||et.xs||(et.side||0)>.5||(et.cross||0)>.5||(et.standOn=!0),E&&!et.standOn&&(et.standOffT=0),et.standOffT=(null==et.standOffT?9:et.standOffT)+t,!(et.s2k>0)&&!(et.k2s>0)&&u&&!k&&!et.standOn&&et.stand>.3&&et.th>.15&&et.v>1&&(et.s2k=.001,et.swFrom=et.stand),et.s2k>0&&(!u||et.th<.1||et.v<1?et.s2k=0:(et.s2k=Math.min(1,et.s2k+t/.8),et.stand=1-et.s2k,et.knee=et.s2k,et.s2k>=1&&(et.s2k=0,et.stand=0,et.knee=1))),et.xs||et.s2k>0||et.k2s>0||!(et.th>.2)||!(et.v>1)||((et.side||0)>.6&&(k||u)&&!A?et.xs={a:"side",b:k?"stand":"knee",u:0}:(et.stand>.6||et.knee>.6)&&A&&!k&&!u&&(et.xs={a:et.stand>.6?"stand":"knee",b:"side",u:0})),et.xs){
    const e=et.xs,o=(t,e)=>{"side"===t?et.side=e:"stand"===t?et.stand=e:et.knee=e};
    !("side"===e.b?A:"stand"===e.b?k:u)||et.th<.12||et.v<1?et.xs=null:(e.u=Math.min(1,e.u+t/("side"===e.a&&"stand"===e.b||"stand"===e.a&&"side"===e.b?1.25:.95)),o(e.a,1-e.u),o(e.b,e.u),e.u>=1&&(o(e.a,0),o(e.b,1),"stand"===e.b&&(et.standOn=!0),et.xs=null),_.lat[e.a]&&(_.lat[e.a]=!1));
  }
  et.s2k>0||et.k2s>0||et.xs||(et.stand=i(et.stand,et.standOn?1:0,.8,t));
  const _stP=l(Math.max(et.stand,et.bsurf||0)),B=o(((et.th-n.bal)/(n.standBal-n.bal)-.1)/.9,0,1),R=s(n.bal,n.standBal,_stP*B),L=s(Math.hypot(n.comX,n.comY),Math.hypot(n.sComX,n.sComY),_stP);
  et.s2k>0||et.k2s>0||et.xs||(et.knee=i(et.knee,!u||et.standOn||(et.fob||0)>.05||(et.bsurf||0)>.05||(et.side||0)>.5||(et.cross||0)>.5||!(et.hang<.15)||!(et.th>.15)||!(et.v>1)?0:1,1/.6,t));
  const D=!Hs.autopilot&&"play"===Hs.state&&_.cross()&&!((et.fob||0)>.05)&&!((et.bsurf||0)>.05)&&et.stand<.5&&et.knee<.5&&(et.side||0)<.5&&!et.xs&&!(et.s2k>0)&&!(et.k2s>0)&&et.th>.2&&et.v>1;
  et.cross=i(et.cross||0,D?1:0,D?1:1/1.5,t);
  {
    const e=!et.xs&&!(et.s2k>0)&&!(et.k2s>0)&&et.knee<.5&&(et.side||0)<.5&&(et.cross||0)<.5&&et.v>1.5,o=!Hs.autopilot&&"play"===Hs.state&&_.fob()&&e&&!((et.bsurf||0)>.05)&&et.th>((et.fob||0)>.05?.06:.15);
    (et.sp||0)>.002&&(et._spLast=Hs.time);
    const s=(et.sp||0)>.002||Hs.time-(null==et._spLast?-9:et._spLast)<.6,a=!Hs.autopilot&&"play"===Hs.state&&_.surf()&&e&&!((et.fob||0)>.05)&&!(s&&!((et.bsurf||0)>.05))&&et.th<((et.bsurf||0)>.05?.12:.04);
    et.fob=i(et.fob||0,o?1:0,o?1/.75:1/.65,t),et.bsurf=i(et.bsurf||0,a?1:0,a?1/.9:1.25,t),(et.fob>.02||et.bsurf>.02)&&(et.standOn=!1,_.lat.stand&&(_.lat.stand=!1));
    for(const[t,e]of[["fob","_fbPrev"],["bsurf","_sfPrev"]]){
      const o=et[t],s=et[e]||0;
      for(const t of[.3,.8])s<t!=o<t&&(et.shock.v+=1.15);
      et[e]=o;
    }
  }
  _.ksTap&&et.side>.9&&et.stand<.3&&et.knee<.3&&!et.xs&&(_.ksTap=!1,ns.click(),Math.abs((et.ssw||0)-(et.ssT||0))<.02?(et.ssT=et.ssT?0:1,et.ssDir=et.ssT,et.ssN=(et.ssN||0)+1,et.shock.v+=.55):et.ssQ=1),et.side<.5&&!et.xs&&(et.ssT=0,et.ssQ=0);
  {
    const e=et.ssw||0,o=et.ssT||0;
    et.ssw=i(e,o,1/.7,t);
    const s=o?.88:.12,a=o?.12:.88;
    (e-s)*(et.ssw-s)<0?(et.shock.v+=.75,et.fork.v+=.25):(e-a)*(et.ssw-a)<0&&(et.shock.v+=.3),et.ssw===(et.ssT||0)&&et.ssQ&&(et.ssQ=0,et.ssT=et.ssT?0:1,et.ssDir=et.ssT,et.ssN=(et.ssN||0)+1,et.shock.v+=.55);
  }
  {
    const e=et.oh>.5?1:et.ohL>.5?-1:0;
    et.stand>.9&&e!==(et._ohS||0)&&(1===e?et.fsT=0:-1===e&&(et.fsT=1)),et._ohS=e,et.hook=i(et.hook||0,et.stand>.9&&0!==e?1:0,1/.38,t);
  }
  _.ksTap&&et.stand>.6&&et.knee<.3&&!et.xs&&(_.ksTap=!1,et.fsT=et.fsT?0:1,et.shock.v+=.6,et.fsN=(et.fsN||0)+1,ns.click()),_.ksTap&&(_.ksTap=!1,et.knee>.6&&!et.xs&&(null==et.ksPh?(et.ksPh=0,et.ksN=(et.ksN||0)+1):et.ksQ=1,ns.click())),et.stand<.7&&(et.fsT=0);
  {
    const e=et.fs||0;
    et.fs=i(e,et.fsT||0,5,t),(e-.5)*(et.fs-.5)<0&&(et.shock.v+=.5);
  }
  const q=et.knee>.6&&!et.xs;
  if(q||(et.ksPh=null,et.ksQ=0),null!=et.ksPh){
    const e=et.ksPh;
    et.ksPh+=t/.78,e<.5&&et.ksPh>=.5&&(et.shock.v+=.55),et.ksPh>=1&&(et.shock.v+=.55,et.ksQ>0?(et.ksQ--,et.ksPh-=1,et.ksN=(et.ksN||0)+1):et.ksPh=null),et.ksHold=.05;
  }else et.ksHold=Math.max(0,(et.ksHold||0)-t);
  et.ksAir=i(et.ksAir||0,q&&(null!=et.ksPh||et.ksHold>0)?1:0,q&&null!=et.ksPh?6.25:1/.14,t);
  {
    const e=null==et.ksPh?0:.5-.5*Math.cos(et.ksPh*Math.PI*2);
    et.ks=null==et.ksPh?i(et.ks||0,0,4,t):e;
  }
  {
    const t=et.side||0,e=t>(et._sdPrev||0)+1e-4,o=et.stand>(et._stPrev||0)+1e-4;
    e&&!et._sdGo&&(et.shock.v+=.95),et._sdGo=e,o&&!et._stGo&&et.stand<.2&&(et.shock.v+=.7),et._stGo=o,et._sdPrev=t,et._stPrev=et.stand;
  }
  {
    const t=et.cross||0,e=et._crPrev||0;
    for(const o of[.34,.7])e<o!=t<o&&(et.shock.v+=1.1);
    et._crPrev=t;
  }
  {
    const e=et.stand+et.knee+(et.side||0)+(et.cross||0)+(et.fob||0)+(et.bsurf||0)+.6*(et.fs||0)+(et.ssw||0)+.6*(et.hook||0)+(et.ks||0)+(et.popU||0)+.3*(et.oh||0)+.5*(et.hang||0)+.8*(et.torso||0);
    null!=et._lv&&t>0&&(et.shock.v+=1.9*Math.min(3,Math.abs(e-et._lv)/t)*t),et._lv=e;
  }
  et.xs||(et.side=i(et.side||0,!A||(et.fob||0)>.05||(et.bsurf||0)>.05||!(et.stand<.5)||!(et.knee<.5)||(et.cross||0)>.5||et.s2k>0||et.k2s>0||!(et.th>.2)||!(et.v>1)?0:1,1/.9,t)),et.oh=i(et.oh,x&&!((et.bsurf||0)>.05)&&et.th>.1&&et.v>1?1:0,1/.22,t),et.ohL=i(et.ohL,!Hs.autopilot&&et.lhLatch&&!((et.bsurf||0)>.05)&&et.th>.1&&et.v>1?1:0,1/.22,t);

  const G=R+(n.kneeBal-n.bal)*l(et.knee)*(1-_stP)+1.5*e*et.oh,O=L*Math.sin(G),H=L*Math.cos(G);
  et.tailLim=s(n.tailAngle,Math.max(n.tailAngle,n.standTail),_stP);
  const $=O*b-H*S,z=O*S+H*b,I=et.th<=5e-4;

  // Stoppie physics
  if(!Hs.autopilot&&I&&!et.air&&(et.sp>0||y>.5&&et.v>2.5&&!_.tc&&!((et.bsurf||0)>.05))){
    return void function(t,n,r,h,c,d,f){
      const p=n.b,y=n.m,g=m.g,k=p.L;
      et.spb=f>et.spb?i(et.spb,f,nt.squeeze,t):i(et.spb,f,16,t),et.brk=et.spb;
      const u=et.sp>.004,x=et.v,b=h.mu*(h===C?n.sandMu:n.mu),S=Math.min(et.spb*p.frontBrake*nt.lift*(n.brakeF||1),1.15*g*Math.min(1,b))*o(x/2,0,1),v=u?0:Math.pow(et.thr,p.thrCurve),w=gs.fx(n),T=v*Math.min(n.force*w.fo,n.power*w.pw/Math.max(x,.5))*o((w.top-x)/(.015*w.top),0,1),F=x+Z.wind,M=.5*m.airDensity*p.cdA*n.aero*F*Math.abs(F),A=(p.crr+h.roll)*y*g*(x>.05?1:0);
      let E=(T-M-A)/y-(u?S*nt.roll:S);
      x<=.02&&E<0&&(E=0);
      et.v=Math.max(0,x+E*t),et.a=E,et.x+=et.v*t;
      const P=n.spBal,B=P-et.sp,R=n.spR*Math.sin(B),L=n.spR*Math.cos(B),D=y*(.12+n.spR*n.spR)*r.inertia*(p.calm||1);
      let W=y*S*L-y*g*R;
      if(W+=nt.kick*y*g*n.spR*et.spb*(1-l(et.sp/(.45*P)))*o(x/3,0,1),u){
        if(et.sp<P)W+=r.stabilize*y*g*L*(P-et.sp)*l(et.sp/(.25*P))*.6*et.spb;
        else{const t=et.sp-P;W-=nt.save*y*g*L*t*(1-l(t/(nt.saveDeg*e)));}
      }
      W-=D*(u?nt.damp:.35)*et.osp;
      !u&&W<=0&&et.osp<=0?(et.sp=0,et.osp=0):(et.osp+=W/D*t,et.sp+=et.osp*t);
      if(et.sp<0){
        const t=-et.osp*k;
        et.sp=0,et.osp=0,et.shock.v+=.8*t,Mt.onStoppieLand(t),t>.6&&ns.thump(Math.min(1,t/3)),t>1.3&&Et.burst(et.x,c,"dust",Math.min(14,4*t));
      }
      if(et.sp>P+nt.over*e)return void kt.start("endo");
      et.th=0,et.om=0;
      const q=d-et.hf,G=c-et.hr;
      et.hf=d,et.hr=c,et.fork.c+=.45*q,u||(et.shock.c+=.5*G);
      et.tp=a(et.tp,Math.atan2(d-c,k),25,t);
      const O=p.fork,H=p.shock;
      it(et.fork,O.travel*o(.25+.55*S/g+(u?.2:0),0,.92),O.freq,O.zeta,t,O.travel,t=>ns.thump(Math.min(1,t/2)));
      it(et.shock,u?0:.12*H.travel,.87*H.freq,.92*H.zeta,t,H.travel,t=>ns.thump(Math.min(1,t/2.5)));
      et.omR=u?et.omR*Math.exp(-1.2*t):et.v/p.rR,et.omF=et.v/p.rF,et.angR+=et.omR*t,et.angF+=et.omF*t,et.chain+=.1*et.omR*t,et.spin=0,et.tail=0,et.scraping=!1,et.wheelieBlend=a(et.wheelieBlend,0,4,t);
      const $=s(.5-.014*o(E,-8,8),.2,l(et.sp/(.6*P))),z=2*Math.PI*2.8;
      et.torsoV+=(z*z*($-et.torso)-1*z*et.torsoV)*t,et.torso+=et.torsoV*t,u||Et.emitRide(t,h,c);
      Mt.step(t,n.bal,r),"play"===Hs.state&&At.record(t);
    }(t,n,f,T,F,M,y);
  }

  et.spb=0;
  const j=et.v,N=Math.pow(et.thr,r.thrCurve),K=gs.fx(n);
  let V=et.air?0:N*Math.min(n.force*K.fo,n.power*K.pw/Math.max(j,.5));
  V*=o((K.top-j)/(.015*K.top),0,1),n.front&&!I&&(V*=1-n.front);

  // Progressive tire warmth & surface grip
  et._gripWarm=et._gripWarm||0;
  const warmTarget=(!et.air&&T!==C&&T!==P&&j>4&&et.spin<.1)?0.04:(T===P||T===C?-0.03:0);
  et._gripWarm=a(et._gripWarm,warmTarget,.35,t);
  const U=I?o(h*c*(1-O/d)+h*et.a*z/d,.15*h*c,h*c):h*c;
  const Q=T.mu*(T===C?n.sandMu:n.mu)*(1+et._gripWarm);
  const J=1.15*Q*(U+(n.front&&I?h*c-U:0));
  let X=0;
  const Y=_.tc&&!Hs.autopilot;
  if(!et.air&&V>J){
    Y?(V=.985*J):(X=o((V-J)/J,0,1.5),V=.85*J);
  }
  et.spin=a(et.spin,X,10,t);

  const ot=n.footbrake&&et.ohL>.3?n.brakeFoot||1:n.brake||1;
  let st=et.air?0:(I?et.brk*r.frontBrake*(n.brakeF||1):et.brk*r.rearBrake*ot);
  st=Math.min(st,I?1.05*c*Math.min(1,Q):Q*c);

  // Angle-dependent aerodynamic drag (higher wheelie catches more wind)
  const at=j+Z.wind,lt_b=I?st:.15*st;
  const aeroAngle=1+.28*Math.sin(Math.max(0,et.th));
  const aeroDrag=.5*m.airDensity*r.cdA*n.aero*aeroAngle*at*Math.abs(at);
  const rollRes=et.air?0:(r.crr+T.roll)*h*c*(j>.05?1:0);
  let rt=(V-aeroDrag-rollRes)/h-(j>.02?lt_b:0);
  et.scraping&&(rt-=o(.7+.025*j,.65,1.25)),j<=.02&&rt<0&&(rt=0);
  const ht=!I&&rt>0?.6*rt:rt;
  et.v=Math.max(0,j+ht*t),et.a=rt;
  rt+=((!I&&V>0&&(n.mod||1)>1?1+.3*Math.min(1.5,n.mod-1)/n.mod:1)-1)*V/h,et.x+=et.v*t;

  const ct=h*(.12+O*O+H*H)*f.inertia*(r.calm||1),dt=Math.atan2(O,H);
  et.bal=dt;
  let ft=0;
  if(et.air){
    // Mid-air gyroscopic pitch control: throttle revs rear wheel up (slight pitch up), brake slows wheel (pitch down)
    const gyroUp=N>0.1?1.8*N*ct:0;
    const gyroDown=et.brk>0.1?3.6*et.brk*ct:0;
    ft=gyroUp-gyroDown-0.25*ct*et.om+Z.wind*m.windTorquePerMS*0.4;
  }else{
    ft=h*(rt-(j>.02?st-lt_b:0))*z-h*c*$+Z.wind*m.windTorquePerMS;
    const pt=(n.power||r.power)/r.mass,yt=.3+.7*l((pt-120)/260);
    if(!Y&&!Hs.autopilot&&V>0&&et.th<.35*dt)ft+=V*z*.9*yt*l((N-.6)/.35)*(1-l(et.th/(.35*dt)));
    I||(ft+=et.th<dt?f.stabilize*h*c*z*(dt-et.th)*l(et.th/(.25*dt))*(.4+.6*et.thr):-f.stabilizeOver*h*c*z*(et.th-dt));
    !I&&j<1.5&&et.brk>0&&(ft-=3.2*h*et.brk*z*(1-j/1.5));
    if(!I&&et.brk>0){
      const overBoost=l((et.th-dt-.18)/.3);
      ft-=ot*h*c*z*(1.35*overBoost+.25*Math.max(0,et.om>0?1:0))*et.brk;
    }
    const gyroDamp=(.35+.014*Math.min(28,j))*ct*et.om;
    ft-=gyroDamp;
    n.perfect&&!I&&et.th>.05&&et.brk<.3&&(ft=-ct*(40*(et.th-dt)+12*et.om));
  }

  et.popCd-=t,g&&Y&&(g=!1),g&&et.popCd<=0&&!et.air&&et.th<.02&&et.v>1&&(et.popT=.11,et.popCd=.65,et.fork.v+=.9,et.shock.v+=.7,ns.whoosh(.4),et.popAt=0,et.popPk=0,et.popHold=0);
  if(null!=et.popAt){
    const e=Math.max(et.stand,et.knee,et.side||0);
    if(e>.02||et.popPk>0)et.popPk=Math.max(et.popPk||0,e),e<et.popPk-.02?et.popU=et.popHold*o(e/et.popPk,0,1):et.popU=et.popHold,e<.03&&et.popPk>.1&&(et.popAt=null,et.popU=0,et.popPk=0);
    else{
      et.popAt+=t;
      const e=et.popAt;
      et.popU=e<.14?vt(e/.14):e<.42?1:e<.9?1-vt((e-.42)/.48):0,et.popHold=et.popU,e>=.9&&(et.popAt=null);
    }
  }else et.popU=0;

  const pt=(n.power||r.power)/r.mass;
  !I||et.popT>0||et.air||(ft=Math.min(ft,0),et.om=Math.min(et.om,0));
  et.popT>0&&(et.popT-=t,et.popT<=0&&(et.om+=r.pop*(.6+.4*et.thr)*(T===C?.75:1)*(1+.2*Math.tanh((pt-170)/200)),et.th=Math.max(et.th,.001)));

  const ut=M-et.hf,mt=F-et.hr;
  if(et.air||(et.hf=M,et.hr=F),et.air&&(et.tp=a(et.tp,Math.atan2(et.vy,Math.max(6,et.v))*.52,12,t)),I&&!et.air){
    if(et.fork.c+=.45*ut,et.shock.c+=.5*mt,ut>0&&et.v>3&&!Y){
      const e=ut/t/d*.7;
      e>et.om&&(et.om=e,et.lastKick=Hs.time);
    }
  }else if(!et.air){
    et.shock.c+=.6*mt;
    if(Math.abs(mt)>.003)et.shock.v+=o(mt*16,-.8,.8);
  }

  if(Y&&I&&!et.air&&(ft=Math.min(ft,0),et.om=Math.min(et.om,0)),I&&!et.air&&ft<=0&&et.om<=0?(et.th=0,et.om=0):(et.om+=ft/ct*t,et.th+=et.om*t),et.th<0){
    const t=-et.om*d;
    if(et.th=0,et.om=0,Mt.onLand(t),t>n.slam)return void kt.start("slam");
    et.fork.v+=.85*t,et.shock.v+=.4*t;
  }

  if(et.tailDyn=function(t,s,a,i){
    const l=t.b,n=a-t.shockSag,r=s-t.forkSag,h=Math.asin(o((t.pivot.y-n)/t.saLen,-1,1)),c=t.pivot.x-t.saLen*Math.cos(h),d=n,f=t.fa0.x+r*t.u.x-c,p=t.fa0.y+r*t.u.y-d,y=Math.hypot(f,p),g=l.rF-l.rR,k=Math.atan2(g,Math.sqrt(Math.max(0,y*y-g*g)))-Math.atan2(p,f),u=Math.cos(k),m=Math.sin(k);
    let x=100*e;
    for(const e of i?t.candsNoF:t.cands){
      const t=e[0]-c,o=e[1]-d,s=t*u-o*m,a=t*m+o*u,i=Math.hypot(s,a);
      if(i<=l.rR+.005)continue;
      const n=Math.PI+Math.asin(l.rR/i)-Math.atan2(a,s);
      n>.6&&n<x&&(x=n);
    }
    return o(x-et.tp,55*e,100*e);
  }(n,et.fork.c,et.shock.c,et.fenderBroken),et.tailLim=s(et.tailDyn,Math.max(et.tailDyn,n.standTail),_stP),et.th>et.tailLim){
    if(0===et.tail){
      const t=Math.max(0,et.om);
      if(!n.perfect&&!Hs.autopilot&&(t>3.3||et.v>.85*n.top&&t>2.9))return void kt.start("loop");
      if(et.fenderBroken&&!n.perfect&&!Hs.autopilot)return void kt.start("loop");
      n.sparks&&Et.burst(et.x-.3,et.hr,"spark",10),Bt.trauma=Math.min(.35,Bt.trauma+.1+.08*t),ns.thump(.3+.25*t),et.fbv+=Math.min(5,.3+1.1*t);
    }
    if(et.th=et.tailLim,et.om>0&&(et.om*=-.15),et.tail+=t,et.scraping=!0,et.shock.v+=.25*Math.sin(42*Hs.time)*Math.min(1,et.v/10),et.scrGas=p>.3?(et.scrGas||0)+t:Math.max(0,(et.scrGas||0)-2*t),!n.perfect&&!Hs.autopilot&&et.scrGas>.25)return void kt.start("loop");
    if(!n.perfect&&(et.tail>m.scrapeMax||et.th>100*e||Hs.autopilot&&gt.sendIt&&et.tail>.5))return void kt.start("loop");
  }else et.scraping=!1,et.scrGas=0,et.noSaveT=0,et.tail=Math.max(0,et.tail-1.5*t);

  const xt=et.scraping?o(.5+.6*et.thr+et.v/25,0,1.4):0,bt=et.scraping?.045+.02*xt+.007*Math.sin(47*Hs.time)*Math.min(1,et.v/6):0,St=2*Math.PI*5;
  et.fbv+=(St*St*(bt-et.fb)-.56*St*et.fbv)*t,et.fb=o(et.fb+et.fbv*t,-.025,.2),et.air||(et.tp=a(et.tp,et.th<.02?Math.atan2(M-F,d):0,25,t));

  const wt=r.fork,Tt=r.shock,Ft=I&&!et.air?o((h*c*O/d-h*rt*z/d)/(h*c),0,2):0;
  it(et.fork,I&&!et.air?wt.travel*o(.08+.62*Ft,0,1):0,wt.freq,wt.zeta,t,wt.travel,t=>ns.thump(Math.min(1,t/2)));
  const Ct=I&&!et.air?U/(h*c):1,_Pt=Math.min(1,(et.stand||0)+.7*(et.knee||0)+(et.cross||0)+.7*(et.fob||0)+.5*(et.side||0)+(et.bsurf||0)+.5*(et.ks||0)),Rt=Math.min(1,(et.popU||0)+Math.sin(Math.PI*o(et.ssw||0,0,1))+(et.ksAir||0)+.7*Math.sin(Math.PI*o(et.fs||0,0,1))+.8*Math.sin(Math.PI*o(((et.cross||0)-.32)/.4,0,1))+.4*(et.hook||0));
  it(et.shock,et.air?0:Tt.travel*o(.1+.4*Ct+.12*et.thr+.17*_Pt+.09*Rt,0,1),.87*Tt.freq,.92*Tt.zeta,t,Tt.travel,t=>ns.thump(Math.min(1,t/2.5)));

  if(et.air){
    // Realistic free-spinning rear wheel in mid-air
    const targetOmR=et.brk>.1?0:(et.thr>.05?et.omR+45*et.thr*t:et.omR*Math.exp(-.4*t));
    et.omR=o(a(et.omR,targetOmR,8,t),0,1.6*K.top/r.rR);
    et.omF*=Math.exp(-.25*t);
  }else{
    et.omR=et.v/r.rR+30*et.spin;
    et.th<.02?et.omF=et.v/r.rF:et.omF*=Math.exp(-.2*t);
  }
  et.angR+=et.omR*t,et.angF+=et.omF*t,et.chain+=.1*et.omR*t,et.wheelieBlend=a(et.wheelieBlend,et.th>.08?1:0,4,t);
  const Lt=s(.5,.1,et.wheelieBlend)-.008*o(rt,-8,8),Dt=2*Math.PI*2.4;
  et.torsoV+=(Dt*Dt*(Lt-et.torso)-1.7*Dt*et.torsoV)*t,et.torso+=et.torsoV*t,et.torso>.56?(et.torso=.56,et.torsoV=Math.min(et.torsoV,0)):et.torso<0&&(et.torso=0,et.torsoV=Math.max(et.torsoV,0)),et.air||Et.emitRide(t,T,F),Mt.step(t,dt,f),Hs.autopilot||"play"!==Hs.state||At.record(t);
}m.scrapeMax=1;