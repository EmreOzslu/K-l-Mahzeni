/* 950 · Mobilde savaş odaklı göstergeler. Kontrol konumları, vuruşlar ve kayıtlar değişmez.
   Mevcut Ayarlar → Savaşta ikincil arayüzü soldur seçeneğine uyar. ?d950=0 eski görünüm. */
const HUD950=(()=>{
 const enabled=!/[?&]d950=0(?:&|$)/.test(location.search),S={t:0,hold:0,on:false,z:null};
 function eligible(){return enabled&&SET.cbt67!==false&&MODE==='play'&&P&&!P.dead&&!PANEL&&Z&&Z.kind==='dungeon'&&!BOON_OPEN&&!(typeof MAP114!=='undefined'&&MAP114.on)&&!(typeof DRW10!=='undefined'&&DRW10.on)&&!document.hidden&&document.body.classList.contains('hud-mob')&&!document.body.classList.contains('km-landscape-blocked');}
 function threat(){
  // 770 already maintains the authoritative, line-of-sight aware battle timer.
  // The legacy nearby mode is only a fallback when 770 itself is disabled.
  return (typeof DVS770!=='undefined'&&DVS770.acik?DVS770.dovuste():document.body.classList.contains('cbt67'))
    ||!!(P.act||P.whirl||P.leap||P.dashS||P.roll>0);
 }
 function mode(on){if(S.on!==on){S.on=on;document.body.classList.toggle('savas950',on);}}
 function tick(dt){
  if(!eligible()){S.hold=S.t=0;S.z=null;mode(false);return;}
  if(S.z!==Z){S.z=Z;S.hold=S.t=0;mode(false);}
  S.t-=dt;if(S.t>0)return;const elapsed=Math.min(.5,.10-S.t);S.t=.10;
  if(threat())S.hold=.85;else S.hold=Math.max(0,S.hold-elapsed);
  mode(S.hold>0);
 }
 addEventListener('pagehide',()=>{S.hold=0;mode(false);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){S.hold=0;mode(false);}});
 XTICK.push(tick);return{tick,eligible,threat,S};
})();
