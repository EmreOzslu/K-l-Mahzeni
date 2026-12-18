/* 527 · Görev 2 (5 Detaylı Bugfix + 5 Büyük Optimizasyon):
   Bugfixler:
   1) Korunmasız localStorage.setItem çökmesi (33 nokta): QuotaExceededError / gizli sekme koruması + eski yedek temizliği.
   2) Düşman/oyuncu NaN/Infinity yayılımı koruması (P.hp, P.mp, P.es, ST, Z.enemies).
   3) Panel–HUD çakışması ve hayalet toplanma oku temizliği (99h_ntf10 + 65_combat2 ile eşgüdümlü).
   4) Bölge geçişi yarış durumu ve kopuk geçici DOM/RATS temizliği.
   5) Kayıt göçü dayanıklılığı (eksik P.mats/cur/eq/inv/cds/buff/ail/mods onarımı + 523 Kodeks salvage kancası).
   Optimizasyonlar:
   1) XTICK sıcak DOM noktaları kirli-bayraklandı (56_flow, 99h_ntf10, 17_gfx, 118_kacis).
   2) 11 sıcak killEnemy/dealHit sarmalayıcısı ON.add('kill'/'hit') olayına taşındı (15_big×4, 17_gfx×3, 56_flow×1, 65_combat2×2, 165_glif×1).
   3) Sekme arka plandayken (document.hidden) >=150ms arayüz zamanlayıcılarını atlayarak CPU/pil tasarrufu.
   4) Yakın hedef taramalarında kare mesafe + erken çıkış (56_flow).
   5) Bölge geçişinde kopuk geçici DOM düğümleri ve öksüz sahne listesi temizliği. */
const OPT527=(()=>{
 let quotaWarns=0,lastZone=null,sanAcc=0;

 /* 1) Güvenli Storage.prototype.setItem: QuotaExceededError / gizli sekmede oyunu çökertmez */
 function installStorageGuard(){
  if(typeof Storage==='undefined'||!Storage.prototype||Storage.prototype._g527)return;
  const orig=Storage.prototype.setItem;
  Storage.prototype._g527=1;
  Storage.prototype.setItem=function(k,v){
   try{return orig.call(this,k,v);}
   catch(err){
    try{
     /* Önce bozuk/eski geçici yedek anahtarlarını temizleyip bir kez daha dene */
     for(let i=this.length-1;i>=0;i--){
      const key=this.key(i);
      if(key&&/_bozuk25$|_tmp$|_cache$/i.test(key)&&key!==k){this.removeItem(key);}
     }
     return orig.call(this,k,v);
    }catch(err2){
     if(!quotaWarns++){try{console.warn('opt527:storage',k,err2&&err2.name);}catch(_){}}
    }
   }
  };
 }

 /* 2) NaN / Infinity koruması: oyuncu, stat ve aktif düşman can/kaynaklarını güvenli tut */
 function finiteOr(v,fb){return typeof v==='number'&&Number.isFinite(v)?v:fb;}
 function sanitizePlayer(){
  if(!P)return;
  const maxHp=Math.max(1,finiteOr(ST&&ST.maxHp,100));
  const maxMp=Math.max(0,finiteOr(ST&&ST.maxMp,0));
  const maxEs=Math.max(0,finiteOr(ST&&ST.maxEs,0));
  if(!Number.isFinite(P.hp))P.hp=P.dead?0:maxHp;
  else if(P.hp>maxHp)P.hp=maxHp;
  if(P.mp!=null&&!Number.isFinite(P.mp))P.mp=maxMp;
  if(P.es!=null&&!Number.isFinite(P.es))P.es=maxEs;
  if(P.gold!=null&&!Number.isFinite(P.gold))P.gold=0;
 }
 function sanitizeEnemies(){
  if(!Z||!Array.isArray(Z.enemies))return;
  for(let i=0;i<Z.enemies.length;i++){
   const e=Z.enemies[i];if(!e||e.dead)continue;
   if(!Number.isFinite(e.max)||e.max<=0)e.max=100;
   if(!Number.isFinite(e.hp))e.hp=e.max;
  }
 }

 /* 5) Kayıt göçü ve eksik alan onarımı */
 function repairSave(p){
  if(!p||typeof p!=='object')return p;
  if(!p.mats||typeof p.mats!=='object')p.mats={};
  if(!p.cur||typeof p.cur!=='object')p.cur={};
  if(!p.eq||typeof p.eq!=='object')p.eq={};
  if(!Array.isArray(p.inv))p.inv=[];
  if(!p.cds||typeof p.cds!=='object')p.cds={};
  if(!p.buff||typeof p.buff!=='object')p.buff={};
  if(!p.ail||typeof p.ail!=='object')p.ail={};
  if(!p.gems||typeof p.gems!=='object')p.gems={};
  if(!Number.isFinite(p.gold)||p.gold<0)p.gold=0;
  if(!Number.isFinite(p.lvl)||p.lvl<1)p.lvl=1;
  const fixIt=it=>{
   if(!it||typeof it!=='object')return;
   if(it.kind==='gear'&&!Array.isArray(it.mods))it.mods=[];
   if(Array.isArray(it.mods)){
    for(let i=it.mods.length-1;i>=0;i--){
     const m=it.mods[i];
     if(!m||typeof m!=='object'||!m.k)it.mods.splice(i,1);
     else if(typeof m.v==='number'&&!Number.isFinite(m.v))m.v=1;
    }
   }
  };
  for(const s in p.eq)fixIt(p.eq[s]);
  for(let i=0;i<p.inv.length;i++)fixIt(p.inv[i]);
  return p;
 }

 /* 4 + Opt 5) Bölge geçişinde kopuk geçici DOM / ping / fare temizliği */
 function onZoneSwitch(z){
  try{
   if(typeof NTF10!=='undefined'){
    if(Array.isArray(NTF10.pings))NTF10.pings.length=0;
    if(NTF10.arrow&&NTF10.ashow){NTF10.ashow=0;NTF10.arrow.style.display='none';}
   }
   if(typeof RATS!=='undefined'&&Array.isArray(RATS)){
    for(let i=RATS.length-1;i>=0;i--)if(!RATS[i]||RATS[i].z!==z)RATS.splice(i,1);
   }
   if(typeof document!=='undefined'){
    const auto=document.getElementById('auto522');if(auto)auto.remove();
    const stale=document.querySelectorAll('.xdc,.ph5');
    for(let i=0;i<stale.length;i++)stale[i].remove();
   }
  }catch(_){}
 }

 /* Opt 3) Sekme arka plandayken >=150ms arayüz setInterval çağrılarını atla */
 function installIdleIntervalThrottle(){
  if(typeof window==='undefined'||typeof window.setInterval!=='function'||window._si527)return;
  const orig=window.setInterval;
  window._si527=1;
  window.setInterval=function(fn,ms){
   if(typeof fn==='function'&&Number(ms)>=150){
    const args=Array.prototype.slice.call(arguments,2);
    return orig.call(window,function(){
     if(typeof document!=='undefined'&&document.hidden)return;
     return fn.apply(this,args);
    },ms);
   }
   return orig.apply(window,arguments);
  };
 }

 return {installStorageGuard,installIdleIntervalThrottle,sanitizePlayer,sanitizeEnemies,repairSave,onZoneSwitch,tick(dt){
  if(Z&&Z!==lastZone){lastZone=Z;onZoneSwitch(Z);}
  sanAcc+=dt||.016;
  if(sanAcc>=.5){sanAcc=0;sanitizePlayer();sanitizeEnemies();}
 }};
})();

OPT527.installStorageGuard();
OPT527.installIdleIntervalThrottle();

/* Kayıt yüklenirken (startGame) eksik alanları onar */
if(typeof startGame==='function'){
 const _sg527=startGame;
 startGame=function(p){try{OPT527.repairSave(p);}catch(_){}return _sg527.apply(this,arguments);};
}

/* 523 Kalıcı Kodeks için gerçek salvage fonksiyonuna da bağla (15_big.js salvage() kullanıyor) */
if(typeof salvage==='function'){
 const _sv527=salvage;
 salvage=function(it){
  let u=null;
  try{if(typeof CRAFT523!=='undefined'&&it&&it.kind==='gear'&&it.rar>=3&&!it.lock)u=CRAFT523.unlockFromItem(it);}catch(_){}
  const r=_sv527.apply(this,arguments);
  if(u)try{msg(T16(`<b>Kodeks Açıldı:</b> ${u.n} (${u.d})`,`<b>Codex Unlocked:</b> ${u.n} (${u.d})`));}catch(_){}
  return r;
 };
}

/* Opt 2) 10 adet sıcak killEnemy/dealHit sonra sarmalayıcısının ON.add('kill'/'hit') göçü */
if(typeof ON!=='undefined'&&ON.add){
 /* 15_big:25 bestiary kill */
 ON.add('kill',e=>{if(!e||!Z)return;try{if(typeof X1==='function')X1();const k=e.boss?(ACTS[Z.act]&&ACTS[Z.act].boss):e.t;if(k&&k!=='kulsutun'&&P&&P.bk)P.bk[k]=(P.bk[k]||0)+1;}catch(_){}},5,'big15-bk');
 /* 15_big:57 deathStyle */
 ON.add('kill',e=>{if(!e||!e.rig)return;try{if(typeof deathStyle==='function')deathStyle(e);}catch(_){}},0,'big15-style');
 /* 15_big:146 sezon puanı & ruh kırıntısı */
 ON.add('kill',e=>{if(!e)return;try{if(typeof seasPts==='function')seasPts(e.boss?60:e.rar>=2?4:1);if(typeof inDungeon==='function'&&inDungeon()&&chance(e.rar>=2?.5:.06)){P.shards=(P.shards||0)+(e.rar>=2?3:1);}}catch(_){}},0,'big15-seas');
 /* 15_big:158 mücevher düşüşü */
 ON.add('kill',e=>{if(!e||(typeof guestNet==='function'&&guestNet()))return;try{if(typeof inDungeon==='function'&&inDungeon()&&chance(e.boss?1:e.rar>=2?.1:.006)&&typeof gemGive==='function')gemGive();}catch(_){}},0,'big15-gem');
 /* 17_gfx:44 stil rütbesi kill */
 ON.add('kill',e=>{if(!e||!(typeof inDungeon==='function'&&inDungeon()))return;try{if(typeof styAdd==='function')styAdd(e.boss?120:e.rar>=2?28:9);}catch(_){}},0,'gfx17-sty');
 /* 56_flow:19 akış hareket hızı */
 ON.add('kill',()=>{try{if(typeof FLW!=='undefined'&&(P&&P.streak||0)>=3)FLW.t=3;}catch(_){}},0,'flw56-kill');
 /* 65_combat2:24 öfke uzatma */
 ON.add('kill',e=>{if(!e||!P||!P.buff)return;try{if(P.buff.ofke>0)P.buff.ofke=Math.min(14,P.buff.ofke+.5);else if(typeof ofkAdd==='function')ofkAdd(e.rar>=2?6:1.2);}catch(_){}},0,'cmb65-ofk');

 /* 17_gfx:45 stil rütbesi hit + 17_gfx:60 wsT + 65_combat2:39 element sesleri */
 {let lt65=0;
  ON.add('hit',(e,s,dmg,crit,o)=>{
   try{
    if(e&&dmg>0&&typeof inDungeon==='function'&&inDungeon()&&s&&!s.cosm&&typeof styAdd==='function')styAdd(1.2);
    if(e&&e.wsT===1)e.wsT=.99;
    const now=performance.now();
    if(now-lt65>90&&s&&s.sk&&(!o||typeof cue262==='undefined'||!cue262.handled(s,o))){
     const el=s.sk.el;
     if(el==='fire'){sfx('fire');lt65=now;}else if(el==='cold'){sfx('ice');lt65=now;}else if(el==='light'){sfx('zap');lt65=now;}
    }
   }catch(_){}
  },0,'opt527-hit');}

 /* Bugfix 2: NaN hasar kalkanı */
 ON.add('hurt',dmg=>{if(!Number.isFinite(dmg)||dmg<0)return 0;return dmg;},99,'nan527-hurt');
}

if(typeof XTICK!=='undefined'){
 XTICK.push(dt=>{try{OPT527.tick(dt);}catch(_){}});
}
