/* 599 · Karşı Duruş + Kül İnfazı (Opus · 5 büyük gelişim, 1/5)
 Neden: PoE2/D4 dövüşü "takla at, vur" üstüne kurulu; bizde de öyleydi. Burada her yakın saldırı
 vuruştan hemen önce pirinç bir parıltıyla haber verir. O anda (vuruşa ~0,22 sn kala; dokunmatikte 0,28)
 saldırı ya da beceri tuşuna YENİ basarsan darbe savuşur: hasar yok, kısa durma, karşı vuruş (sonraki
 darbe ×2 ve kritik, 17_gfx P.pdBuff), mana iadesi ve düşmana denge hasarı. Basılı tutmak ve tuşa
 ezmek sayılmaz (iki basış arası en az 0,35 sn). Patron/seçkin dengesi kırılınca "Zincir İnfazı" açılır:
 süre bitmeden yakına gelip vurduğun ilk darbe patrona ×4, seçkine ×6 ve kritik.
 Kancalar: ON 'hurt' (prio 120, yalnız kind==='attack'), ON 'preHit' (infaz), XTICK (parıltı + kırılma izleme).
 Çok oyunculuda misafir (guestNet) düşman durumuna dokunmaz: orada kapalı.
 Ayar: SET.kd599 (false = kapalı). 602 (tepkili patronlar) KD599.on(...) ile karşı duruş / kırılma olayını dinler. */
const KD599=(()=>{
 const S={t:0,press:-9,prevP:-9,edge:[0,0,0,0,0,0],glintT:0,stamp:new WeakMap(),seen:new WeakMap(),cnt:0,ls:{}};
 const CFG={win:.22,winTouch:.28,gap:.35,tele:.32,reach:4.2,face:1.4,faceTouch:1.75,bossStag:22,stag:34,infT:3.2,infR:3.4,infBoss:4,infElite:6};
 const fn=f=>typeof f==='function';
 const on=()=>!(typeof SET!=='undefined'&&SET&&SET.kd599===false);
 const live=()=>typeof MODE!=='undefined'&&MODE==='play'&&typeof P!=='undefined'&&P&&!P.dead&&typeof Z!=='undefined'&&Z&&Z.kind!=='town';
 const guest=()=>fn(typeof guestNet!=='undefined'?guestNet:null)&&guestNet();
 const touch=()=>typeof document!=='undefined'&&document.body&&document.body.classList&&document.body.classList.contains('mob');
 const big=e=>!!(e&&(e.boss||e.lord||e.rar>=2));
 const emit=(k,a,b)=>{const L=S.ls[k];if(L)for(const f of L)try{f(a,b);}catch(x){}};
 function listen(k,f){(S.ls[k]||(S.ls[k]=[])).push(f);}
 /* ---- girdi: yalnız yükselen kenar (basılı tutmak/otomatik saldırı sayılmaz) ---- */
 function input(){
  if(typeof INP==='undefined'||!INP)return;
  const h=INP.hold||[],w=[h[0]||(INP.mDown&&INP.forceAtk),h[1]||INP.rDown,h[2],h[3],h[4],INP.pad599];
  for(let i=0;i<w.length;i++){const v=w[i]?1:0;if(v&&!S.edge[i]){if(S.t-S.prevP>=CFG.gap)S.press=S.t;S.prevP=S.t;}S.edge[i]=v;}
 }
 function angOk(e){
  if(typeof P.face!=='number')return true;
  let d=Math.atan2(e.x-P.x,e.z-P.z)-P.face;d=Math.atan2(Math.sin(d),Math.cos(d));
  return Math.abs(d)<=(touch()?CFG.faceTouch:CFG.face);
 }
 /* ---- parıltı: vuruşa CFG.tele kala, saldırı başına bir kez ---- */
 function hitIn(e){const hz=e.aff&&e.aff.includes&&e.aff.includes('hiz')?1.35:1;return (e.actDur*(e.hitAt||.55)-e.actT)/hz;}
 function meleeAct(e){
  if(!e||e.dead||e.ally||!e.act||e.hitDone||!(e.actDur>0)||!e.d)return false;
  const ai=e.d.ai;if(ai==='ranged'||ai==='summoner'||ai==='exploder')return false;
  if((ai==='slammer'||ai==='leaper'||ai==='charger')&&!(e.act==='claw'||e.act==='swing'||e.act==='bite'))return false;
  return true;
 }
 function glint(e){
  const sc=(e.d&&e.d.sc)||1;
  if(fn(typeof flashFx!=='undefined'?flashFx:null))flashFx(e.x,1.45*sc,e.z,0xffd27a,.42+.12*sc,.2);
  if(!P.kd599tip&&fn(typeof msg!=='undefined'?msg:null)){P.kd599tip=1;msg(T16('<b>Parıltı gördün mü?</b> Darbe inmeden hemen önce saldırı tuşuna bas: <b>Karşı Duruş</b>. Basılı tutmak sayılmaz.','<b>See the glint?</b> Press attack just before the blow lands: <b>Counter Stance</b>. Holding does not count.'));}
 }
 function scan(){
  if(!Z.enemies)return;const r2=(CFG.reach+1.2)*(CFG.reach+1.2);
  for(const e of Z.enemies){
   if(!e||e.dead||e.ally)continue;const dx=e.x-P.x,dz=e.z-P.z,d2=dx*dx+dz*dz;
   if(d2<=r2&&meleeAct(e)){const st=e.actStamp||0,left=hitIn(e);
    if(left<=CFG.tele&&left>0&&S.stamp.get(e)!==st){S.stamp.set(e,st);if(S.t>=S.glintT){S.glintT=S.t+.1;glint(e);}}}
   if(big(e)&&d2<400){/* 17_gfx denge kırılmasını yakala: stag ≥50 → 0 ve ağır sersemlik */
    const pv=S.seen.get(e)||0,sg=e.stag||0;
    if(pv>=50&&sg<1&&e.ail&&(e.ail.stunned||0)>=2)openInfaz(e,'stag');
    S.seen.set(e,sg);
   }
  }
 }
 /* ---- Kül İnfazı ---- */
 let chip=null,chipOn=false;
 function chipShow(v){
  if(v===chipOn||typeof document==='undefined'||!document.body)return;chipOn=v;
  if(!chip&&v){chip=document.createElement('div');chip.id='inf599';chip.setAttribute('aria-hidden','true');chip.innerHTML=`<b>${T16('ZİNCİR İNFAZI','CHAIN EXECUTION')}</b><span>${T16('yaklaş ve vur','close in and strike')}</span>`;document.body.appendChild(chip);}
  if(chip)chip.classList.toggle('on',v);
 }
 function openInfaz(e,why){
  if(!e||e.dead||!big(e)||e.inf599>S.t)return;
  e.inf599=S.t+CFG.infT;emit('break',e,why);
  if(fn(typeof sfx!=='undefined'?sfx:null))sfx('break');
 }
 function infazTarget(){
  if(!Z||!Z.enemies)return null;let best=null,bd=1e9;
  for(const e of Z.enemies){if(!e||e.dead||!(e.inf599>S.t))continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<bd){bd=d;best=e;}}
  return best;
 }
 function preHit(e,s,C){
  if(!on()||!e||e.dead||!s||s.cosm||s.call||s.proc522||!(e.inf599>S.t)||!P||P.dead)return;
  if(Math.hypot(e.x-P.x,e.z-P.z)>CFG.infR)return;
  e.inf599=0;e.infazd599=1;C.m*=e.boss||e.lord?CFG.infBoss:CFG.infElite;C.crit=1;
  try{
   hitstop(.17);shake(.42);
   if(fn(typeof camPunch!=='undefined'?camPunch:null))camPunch(Math.sin(P.face||0),Math.cos(P.face||0),.22);
   flashFx(e.x,1.2,e.z,0xffb040,2.6,.3);ringFx(e.x,e.z,0xff8a20,.4,3.4,.55);
   sparks(e.x,1.2,e.z,[[1,.75,.3],[1,.45,.12],[.4,.35,.3]],26,5,.7,.14,-3);
   bigMsg(T16('ZİNCİR İNFAZI','CHAIN EXECUTION'),'#ffb040');sfx('crit');sfx('slam');
   if(fn(typeof styAdd!=='undefined'?styAdd:null))styAdd(80);
  }catch(x){}
  emit('infaz',e);
 }
 /* ---- Karşı Duruş: hasarı iptal et ---- */
 function hurt(dmg,src,el,kind){
  if(kind!=='attack'||!on()||guest()||!live())return;
  if(!src||src===P||src.dead||src.ally||typeof src.x!=='number')return;
  const win=touch()?CFG.winTouch:CFG.win;if(S.t-S.press>win)return;
  if(Math.hypot(src.x-P.x,src.z-P.z)>CFG.reach||!angOk(src))return;
  S.press=-9;S.cnt++;P.kd599n=(P.kd599n|0)+1;
  try{
   hitstop(.09);shake(.12);
   flashFx((P.x+src.x)/2,1.15,(P.z+src.z)/2,0xffe2a0,1.1,.16);
   sparks((P.x+src.x)/2,1.15,(P.z+src.z)/2,[[1,.9,.55],[1,.7,.3]],16,4.5,.4,.09,-2);
   sfx('clang');bigMsg(T16('KARŞI DURUŞ','COUNTER STANCE'),'#ffd27a');
   if(fn(typeof styAdd!=='undefined'?styAdd:null))styAdd(30);
  }catch(x){}
  P.pdBuff=Math.max(P.pdBuff||0,2.2);
  if(typeof ST!=='undefined'&&ST&&ST.maxMp>0)P.mp=Math.min(ST.maxMp,(P.mp||0)+ST.maxMp*.06);
  if(big(src)){
   src.stag=(src.stag||0)+(src.boss||src.lord?CFG.bossStag:CFG.stag);
   if(src.stag>=100){src.stag=0;src.stun=3;src.ail=src.ail||{};src.ail.stunned=Math.max(src.ail.stunned||0,3);S.seen.set(src,0);
    try{bigMsg(T16('DENGESİ KIRILDI','GUARD BROKEN'),'#ffb030');sfx('slam');ringFx(src.x,src.z,0xffb030,.4,2.5,.5);}catch(x){}
    openInfaz(src,'parry');}
  }else{src.ail=src.ail||{};src.ail.stunned=Math.max(src.ail.stunned||0,.8);}
  emit('parry',src);
  return 0;
 }
 /* ---- kayıt ---- */
 if(typeof ON!=='undefined'){ON.add('hurt',hurt,120,'kd599');ON.add('preHit',preHit,40,'kd599');}
 if(typeof PERSIST!=='undefined'&&PERSIST.push){PERSIST.push('kd599tip');PERSIST.push('kd599n');}
 if(typeof XTICK!=='undefined')XTICK.push(dt=>{
  S.t+=dt;if(!on()||!live()){chipShow(false);return;}
  input();if(!guest())scan();
  const t=infazTarget();chipShow(!!t);
 });
 /* ---- ayar satırı ---- */
 if(typeof setHTML==='function'){const _sh=setHTML;setHTML=function(){
  const v=on(),b=(x,t,o)=>`<button class="btn sm${o?' pri':''}" data-kd599="${x}">${t}</button>`;
  return _sh.apply(this,arguments)+`<div class="clw"><div class="row">${T16('Karşı Duruş','Counter Stance')} ${b(1,T16('açık','on'),v)}${b(0,T16('kapalı','off'),!v)}</div></div>`;};}
 if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',ev=>{
  const t=ev.target&&ev.target.closest&&ev.target.closest('[data-kd599]');if(!t)return;
  SET.kd599=t.dataset.kd599==='1';saveSet();if(typeof renderPanel==='function')renderPanel();
 });
 return {CFG,S,hurt,preHit,openInfaz,scan,input,on:listen,infazTarget};
})();
