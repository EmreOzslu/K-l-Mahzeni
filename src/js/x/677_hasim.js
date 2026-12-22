/* 677 · Hasım (61'deki intikamcı P.nem üstüne)
 Seni öldüren düşman artık yalnız güçlü bir kopya değil: silahının külden suretini taşır,
 öldüğün katta bekler, en çok kullandığın elementi öğrenmiştir ve seni her öldürüşünde büyür.
 Kasaba onu konuşur; devirince sınıfına uygun, daha güçlü bir silah düşer. GERÇEK silahın hiç eksilmez.
 Kapatma: SET.hasim677=false. */
PERSIST.push('hsm677');
const HASIM677=(()=>{
 const S={last:null,t:0,el:{phys:0,fire:0,cold:0,light:0},cur:null};
 const EL={phys:['çeliğini','steel'],fire:['ateşini','fire'],cold:['buzunu','frost'],light:['yıldırımını','lightning']};
 const COL={phys:0xb8c0c4,fire:0xff7a30,cold:0x8ae4ff,light:0xc8b0ff};
 const on=()=>typeof SET==='undefined'||SET.hasim677!==false;
 const strip=n=>String(n||'').replace(/^(İntikamcı |Hasım |Kinci |Nemesis )+/,'');
 function died(){
  const N=P.nem;if(!on()||!N||N.h)return;
  let el='phys';for(const k in S.el)if(S.el[k]>S.el[el])el=k;
  const w=P.eq&&P.eq.weapon,again=S.cur&&!S.cur.dead&&S.last&&S.last.h&&P.lastKT&&P.lastKT.n===S.cur.name;
  N.n=strip(N.n);
  N.h={k:again?Math.min(5,S.last.h.k+1):1,el,m:w&&w.m||(CLASSES[P.cls]?CLASSES[P.cls].wpn[0]:'sword'),w:w?(w.name||w.base||''):''};
  S.last=N;for(const k in S.el)S.el[k]=0;save();
 }
 function arm(e){
  const h=P.nem.h,k=h.k,w=weaponMesh(h.m,COL[h.el]);
  e.h677={k,el:h.el,w:h.w,n:P.nem.n};
  e.max*=1+.12*(k-1);e.hp=e.max;e.dmg*=1+.05*(k-1);
  e.name=T16('Hasım ','Nemesis ')+P.nem.n+(k>1?' ×'+k:'');e.champ=e.name;
  w.scale.multiplyScalar(1.15);
  if(e.rig.weapon&&e.rig.weapon.parent){e.rig.weapon.visible=false;}
  if(e.rig.handR)e.rig.handR.add(w);
  else{w.position.set(0,1.25,-.25);w.rotation.z=2.4;e.rig.root.add(w);}
  e.h677.g=w;S.cur=e;
 }
 function speak(e){
  const h=e.h677;h.said=1;const q=EL[h.el];
  bigMsg(T16('HASMIN SENİ TANIDI','YOUR NEMESIS KNOWS YOU'),'#ff6a4a');sfx('bgrowl');
  msg(T16(`<b style="color:#ff8a6a">${esc(e.name)}</b>: “${h.k>1?h.k+' kez düştün. ':''}${q[0][0].toLocaleUpperCase('tr')+q[0].slice(1)} öğrendim.” · bu elemente %25 dirençli`,`<b style="color:#ff8a6a">${esc(e.name)}</b>: “${h.k>1?'You fell '+h.k+' times. ':''}I learned your ${q[1]}.” · 25% resistant to it`));
 }
 const elem=s=>(s&&s.sk&&s.sk.el)||'phys';
 ON.add('preHit',(e,s,C)=>{if(e.h677&&elem(s)===e.h677.el)C.m*=.75;},0,'hasim677');
 ON.add('hit',(e,s,dmg)=>{const k=elem(s);if(k in S.el)S.el[k]+=dmg;},0,'hasim677h');
 ON.add('kill',e=>{
  const h=e&&e.h677;if(!h||guestNet())return;
  P.hsm677={n:h.n,k:h.k,t:Date.now()};S.cur=null;
  try{const it=makeGear((Z.alvl||1)+2+h.k,3,'weapon');if(it.cls&&it.cls!==P.cls){for(let i=0;i<12;i++){const o=makeGear((Z.alvl||1)+2+h.k,3,'weapon');if(!o.cls||o.cls===P.cls){dropItem(o,e.x,e.z);break;}}}else dropItem(it,e.x,e.z);}catch(_){}
  msg(T16(`<b style="color:#ffd070">Hesap kapandı</b> · ${esc(h.n)} silahının suretini bıraktı`,`<b style="color:#ffd070">Debt settled</b> · ${esc(h.n)} dropped the echo of your weapon`));
  save();
 },0,'hasim677k');
 XTICK.push(dt=>{
  if(!on()||!P||!Z||MODE!=='play')return;
  if(P.dead)return;
  S.t-=dt;if(S.t>0)return;S.t=.4;S.last=P.nem||null;
  if(!P.nem||!P.nem.h||Z.kind!=='dungeon'||guestNet())return;
  for(const e of Z.enemies)if(e.nem&&!e.dead&&e.rig){
   if(!e.h677)arm(e);
   else if(!e.h677.said&&dist(e.x,e.z,P.x,P.z)<9&&losClear(e.x,e.z,P.x,P.z)){if(!e.aggro)aggro(e);speak(e);}
  }
 });
 /* Kasaba: hasmını ve kapanan hesabı konuşur. */
 function lines(){
  if(!on())return null;
  const N=P.nem;
  if(N&&N.h){const n=N.n,f=N.f;return[
   T16(`${n} ${f}. katta bekliyormuş. Elinde seninkine benzeyen bir silahla.`,`They say ${n} waits on floor ${f}, holding a weapon like yours.`),
   T16(`Aşağıdan dönen biri ${n} adını duyunca sustu.`,`Someone back from below went quiet at the name ${n}.`),
   N.h.k>1?T16(`${n} seni ${N.h.k} kez devirmiş diyorlar. Doğru mu?`,`They say ${n} felled you ${N.h.k} times. True?`):T16(`Seni ${n} yere sermiş. Dönebilmene sevindim.`,`I heard ${n} put you down. Glad you made it back.`)];}
  const H=P.hsm677;
  if(H&&Date.now()-H.t<2*864e5)return[T16(`${H.n} ile hesabı kapatmışsın. Bu gece rahat uyuruz.`,`You settled it with ${H.n}. We sleep easy tonight.`),T16(`${H.n} artık yok ha? Meyhanede bunu anlatıyorlar.`,`${H.n} is gone? They tell it at the tavern.`)];
  return null;
 }
 if(typeof barkLine10==='function'){const _bl=barkLine10;barkLine10=function(){
  try{if(Math.random()<.35){const L=lines();if(L)return pick(L);}}catch(_){}
  return _bl.apply(this,arguments);};}
 return {S,lines,died,arm};
})();
