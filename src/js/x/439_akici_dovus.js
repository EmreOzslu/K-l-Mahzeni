/* 439 · Akıcı dövüş: düşmandan düşmana kısa atılma (Emre, 13 Ara: "Spider-Man ve Batman'deki gibi çoklu düşmanda
   ondan ona atlasın ama onun %35'i seviyesinde").
   • Yakın dövüş saldırısı (beceri etiketi melee): hedef menzilin biraz dışındaysa oyuncu ona kısa ve hızlı atılır.
     Arkham tarzı serbest akışta karakter odanın öbür ucuna uçar; burada en çok 2,4 birimlik boşluk kapanır,
     hız 14 birim/sn, süre en çok 0,22 sn (vuruşun hazırlık süresine yakın). Yani mesafe ve hız o etkinin üçte biri dolayı.
   • Hedef seçimi: oyuncu kolu/tuşları bir yöne itiyorsa o yöndeki (±50°) düşman, yoksa oyunun kendi nişanı
     (kilit, fare, akıllı hedef, yapışkanlık). Açık nişan (kilit, fare nişanı, kumanda nişanı, yönlü atış) hiç değişmez.
   • Atılmaz: duvar arkasındaki düşmana (görüş çizgisi), patronun bağışık fazına (inv11), müttefike, gizli düşmana,
     PvP ve düelloda, binekteyken. Hareket moveEnt ile adım adım: duvardan, kayadan, boşluktan geçmez; takılırsa durur.
   • Takla, sersemleme, donma, ölüm ya da bölge değişimi atılmayı keser. 62_impact'in hedefe adımı ve 438'in yarım
     adımı aynı hedefe bakar (atılma sırasında nişan aynı hedefi döndürür), üst üste binmez. Vuruş düşmana değdiği
     için 436 öfke zinciri sürer; zincir kuralları değişmez.
   • Menzilli/büyücü sınıflar (cadı, avcı, arbaletçi): temel atışta hareket yok, yalnız kol itilen yöndeki (±35°)
     düşmana hafif nişan. Kol düşmandan uzağa itiliyorsa (kaçarken ateş) oyunun kendi nişanı kalır.
   • Çok oyunculu: yalnız yerel oyuncunun konumu değişir; konum paketi zaten yüz ve konumu taşıyor, uzak oyuncularda
     12_net'in yumuşatmasıyla kayarak görünür (ışınlanma eşiği 9 birim, atılma en çok 2,4).
   Kare başına iş yalnız atılma sürerken (tek moveEnt, tahsis yok). Kapatma: SET.akici439=false (Ayarlar → Akıcı dövüş). */
const AKICI439=(()=>{
 /* ayar: %35 düzeyi. gap = kapanan en büyük boşluk, spd = atılma hızı, maxT = en uzun süre,
    stop = düşman kenarından kalınan pay, cone/rcone = yakın/menzilli yön konisi (kosinüs), aimR = menzilli nişan menzili */
 const CFG={gap:2.4,spd:14,maxT:.22,stop:.85,cone:.64,rcone:.82,aimR:9,minGap:.35};
 const S={e:null,t:0,stop:0,z:null,force:null,stuck:0,n:0};
 const on=()=>SET.akici439!==false;
 const fxOk=()=>typeof FX13!=='undefined'&&FX13.on&&!SET.nf12&&fxLv110()>0;
 const blockedMode=()=>!Z||Z.kind==='town'||Z.pvp||(typeof DUEL279!=='undefined'&&DUEL279.owns?.());
 const explicitAim=()=>(INP.lockE&&!INP.lockE.dead)||(INP.mouse&&INP.mAim)||INP.padAim||(typeof AIMO!=='undefined'&&AIMO.fire)||(typeof TLOCK!=='undefined'&&TLOCK&&!TLOCK.dead);
 function valid(e){
  return !!e&&!e.dead&&!e.ally&&!e.hidden&&e.pvp==null&&!(e.owner&&e.owner===P)&&!(e.inv11>0)&&(!e.rig||!e.rig.root||e.rig.root.visible!==false)&&Z.enemies.indexOf(e)>=0;
 }
 function kind(sk){
  if(!sk||!sk.tags)return null;
  if(sk.tags.includes('melee')&&['arc','line','cone','circle'].includes(sk.a))return 'm';
  if(sk.tags.includes('projectile')||sk.a==='proj'||sk.a==='chain')return 'r';
  return null;
 }
 const reach=sk=>{const p=sk.p||{};return p.r||p.len||2.2;};
 /* kolun gösterdiği yöndeki en iyi düşman */
 function pickDir(dx,dz,maxR,cmin,rch){
  let best=null,bs=1e9;
  for(const e of Z.enemies){
   if(!valid(e))continue;const ex=e.x-P.x,ez=e.z-P.z,d=Math.hypot(ex,ez);
   if(d<.05)continue;const lim=rch==null?maxR:rch+(e.r||.5)+CFG.gap;if(d>lim)continue;
   const c=(ex*dx+ez*dz)/d;if(c<cmin)continue;
   const sc=d+(1-c)*4-(e.boss||e.lord?.3:0);if(sc>=bs)continue;
   if(d>1.5&&!losClear(P.x,P.z,e.x,e.z))continue;
   bs=sc;best=e;
  }
  return best;
 }
 function remember(e){const now=performance.now();
  try{if(typeof ROT21!=='undefined'){ROT21.e=e;ROT21.t=now;}}catch(_){}
  try{if(typeof STK17!=='undefined'){STK17.e=e;STK17.t=now;}}catch(_){}
  try{if(typeof TG15!=='undefined'){TG15.e=e;TG15.t=now;}}catch(_){}
 }
 function start(e,sk){
  const d=dist(e.x,e.z,P.x,P.z),r=reach(sk)+(e.r||.5);
  if(d<=r*.8)return false;/* zaten menzilde: atılma yok */
  if(d>r+CFG.gap)return false;
  const stop=Math.max(Math.min(r*.75,(e.r||.5)+CFG.stop),d-CFG.gap);if(d-stop<CFG.minGap)return false;/* en çok gap kadar yol: menzil+gap içindeki hedefte bitiş yine vuruş menzilinde */
  if(d>1.5&&!losClear(P.x,P.z,e.x,e.z))return false;
  S.e=e;S.t=0;S.stop=stop;S.z=Z;S.stuck=0;S.n++;
  P.face=Math.atan2(e.x-P.x,e.z-P.z);
  if(fxOk())try{smoke(P.x,.08,P.z,LOW?1:2,null,.3,.4,(typeof SURFACE_HAZE276!=='undefined'?SURFACE_HAZE276:1)*.7);}catch(_){}
  return true;
 }
 function end(){S.e=null;S.t=0;}
 XTICK.push(dt=>{
  const e=S.e;if(!e)return;
  if(!P||P.dead||MODE!=='play'||Z!==S.z||!on()||P.roll>0||P.leap||P.dashS||P.whirl||P.riding||(P.ail&&(P.ail.frozen>0||P.ail.stunned>0))||!valid(e)){end();return;}
  S.t+=dt;const ex=e.x-P.x,ez=e.z-P.z,d=Math.hypot(ex,ez);
  if(d<=S.stop||S.t>CFG.maxT){end();return;}
  const want=Math.min(CFG.spd*Math.min(dt,.05),Math.max(.03,(d-S.stop)*.75),d-S.stop+.001);
  const x0=P.x,z0=P.z;moveEnt(P,ex/d*want,ez/d*want,.3);
  P.face=Math.atan2(e.x-P.x,e.z-P.z);
  if(Math.hypot(P.x-x0,P.z-z0)<want*.3){if(++S.stuck>=2){end();return;}}else S.stuck=0;
  if(!LOW&&fxOk()&&(S.n+=1)%2===0)try{PA.emit(x0,.9,z0,0,.1,0,.18,.09,[.85,.8,.7],0,1,-.2,.35);}catch(_){}
 });
 /* nişan: atılma kararı verilen saldırı boyunca aynı hedef */
 {const _at=aimTarget;aimTarget=function(range){
  const f=S.force;if(f&&valid(f))return{x:f.x,z:f.z,e:f};
  return _at.apply(this,arguments);};}
 /* useSkill sıcak fonksiyon: sarmalamak yerine ON preSkill/postSkill (99zzzzzz_on.js) */
 const A={t:null,k:null,sk:null};
 ON.add('preSkill',i=>{
  A.t=A.k=A.sk=null;S.force=null;
  if(!on()||!P||P.dead||P.busy>0||P.pend||P.roll>0||P.riding||P.leap||P.dashS||P.whirl||blockedMode())return;
  const sk=SKILLS[P.load[i]];let k=kind(sk);if(k==='r'&&i!==0)k=null;if(!k)return;
  let t=null;const mx=INP.mv?INP.mv.x:0,mz=INP.mv?INP.mv.z:0,ml=Math.hypot(mx,mz);
  if(ml>.5&&!explicitAim())t=k==='m'?pickDir(mx/ml,mz/ml,0,CFG.cone,reach(sk)):pickDir(mx/ml,mz/ml,CFG.aimR,CFG.rcone,null);
  S.force=t;
  if(!t&&k==='m'){const b=aimTarget(12);if(b&&b.e&&valid(b.e))t=b.e;}
  A.t=t;A.k=k;A.sk=sk;
 },0,'akici439');
 ON.add('postSkill',(i,r)=>{
  const t=A.t,k=A.k,sk=A.sk;A.t=A.k=A.sk=null;
  if(r===false||!r||!t){S.force=null;return;}
  remember(t);if(k==='m')start(t,sk);
 },0,'akici439');
 /* başarılı denemede nişan 'skill' dinleyicileri (438 kombo adımı) bitene kadar aynı hedefte kalır */
 ON.add('skill',()=>{S.force=null;},-1000,'akici439');
 /* ayar satırı */
 {const _sh=setHTML;setHTML=function(){
  const v=on(),b=(x,t,o)=>`<button class="btn sm${o?' pri':''}" data-akici439="${x}">${t}</button>`;
  return _sh.apply(this,arguments)+`<div class="clw"><div class="row">${T16('Akıcı dövüş','Freeflow')} ${b(1,T16('açık','on'),v)}${b(0,T16('kapalı','off'),!v)}</div></div>`;};}
 document.addEventListener('click',ev=>{
  const t=ev.target.closest&&ev.target.closest('[data-akici439]');if(!t)return;
  SET.akici439=t.dataset.akici439==='1';if(!SET.akici439)end();saveSet();renderPanel();
 });
 return {CFG,S,pickDir,start,valid,kind};
})();
