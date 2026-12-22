/* 545 · Mahzen yaratıkları: regular pack substitutions, never extra spawns.
   Nadirlik, ganimet, oda ve ilk iki katın Bekçileri bu modülde değişmez. */
const KMYAR545=(()=>{
 const data={
  kemik_kamburu:{rig:'golem',base:'zombie',n:'Kemik Kamburu',hp:38,dmg:7,spd:1.68,sc:1.05,col:0x594b3e,skin:0x8a775c,eye:0xb08050,pose:'hunch',reach:1.15,dmax:2.0,act:'claw',wait:1.42},
  ayna_yavrusu:{rig:'beast',base:'ghoul',n:'Ayna Yavrusu',hp:27,dmg:7,spd:2.75,sc:.82,col:0x59656b,skin:0x555864,eye:0x7092b2,reach:.90,dmax:5.35,act:'claw',wait:1.92},
  ters_omur:{rig:'beast',base:'drowned',n:'Ters Omur',hp:41,dmg:8,spd:1.82,sc:1.03,col:0x594d45,skin:0x85725e,eye:0xc28a54,pose:'hunch',reach:1.04,dmax:3.65,act:'slam',wait:2.18},
  kul_muhafizi:{rig:'hum',base:'knight',n:'Kül Muhafızı',hp:57,dmg:10,spd:1.52,sc:1.09,col:0x514943,eye:0xb96143,reach:1.30,dmax:3.90,act:'swing',wait:2.09},
  mezar_kandili:{rig:'wraith',base:'caster',n:'Mezar Kandili',hp:30,dmg:8,spd:2.12,sc:.94,col:0x524842,skin:0x88725a,eye:0xd69249,el:'fire',reach:.96,dmax:6.25,act:'cast',wait:2.42},
  muhurcam:{rig:'golem',base:'shade',n:'Mühürcam',hp:36,dmg:9,spd:1.91,sc:.94,col:0x494751,skin:0x716979,eye:0xa283b0,reach:1.02,dmax:5.70,act:'cast',wait:2.81}
 };
 const ids=Object.freeze(Object.keys(data));
 for(const id of ids){const {base,dmax,act,wait,...props}=data[id],src=ENEMY[base];
  ENEMY[id]={...src,...props,ai:'crypt545'};}
 // A coordinate/ordinal hash is not a call to the gameplay RNG.
 function eligible(z){return z?.kind==='dungeon'&&z.act===0&&!z.boss&&!z.world&&!z.kuyu&&!z.sea&&!z.heart&&!z.pvp&&!z.train&&!z.rift&&z.atlasN==null&&
   Number.isInteger(z.floor)&&z.floor>=3&&z.floor<=12;}
 function choose(z,ordinal,placed){
  if(!eligible(z)||placed>=Math.min(4,2+Math.floor((z.floor-3)/3)))return '';
  const h=(Math.imul((z.seed|0)^Math.imul(ordinal+11,747796405),1103515245)>>>0);
  if(ordinal>0&&(h>>>16)%7>1)return '';
  const lead=(z.floor-3)%ids.length;
  return ids[(lead+(placed%2)*(1+Math.floor((z.floor-3)/6)))%ids.length];
 }
 function spec(id,x,z,px,pz){
  const d=Math.hypot(px-x,pz-z)||.001,a=Math.atan2(px-x,pz-z);
  switch(id){
   case 'kemik_kamburu':return [{shape:'cone',x,z,ang:a,arc:1.67,r:2.17,delay:.64,mul:.87,col:0xd56848}];
   case 'ayna_yavrusu':return [{shape:'line',x,z,ang:a,len:Math.min(d+.9,6.2),w:.60,delay:.65,mul:.81,col:0x9c9bd0}];
   case 'ters_omur':return [{shape:'ring',x,z,r:4.05,r2:1.38,delay:.82,mul:.91,col:0xd87852}];
   case 'kul_muhafizi':return [{shape:'line',x,z,ang:a,len:4.12,w:1.24,delay:.87,mul:.98,col:0xe4784b}];
   case 'mezar_kandili':return [{shape:'circle',x:px,z:pz,r:1.35,delay:.91,mul:.93,col:0xdd904a}];
   case 'muhurcam':return [
    {shape:'line',x,z,ang:a-.13,len:Math.min(d+1.15,6.6),w:.64,delay:.73,mul:.45,col:0xb48bb6},
    {shape:'line',x,z,ang:a+.13,len:Math.min(d+1.15,6.6),w:.64,delay:.99,mul:.48,col:0xc19bc6}];
  }return [];
 }
 // Opt-in native warning gate. Ordinary hazards and enemy warnings retain original behavior.
 function clearHit(o,px,pz){
  if(!losClear(o.x,o.z,px,pz)||o.shape==='circle'&&Number.isFinite(o.sx545)&&!losClear(o.sx545,o.sz545,px,pz))return false;
  const e=o.src;
  return !e||(!e.dead&&!e.gone&&!!e.act&&!(e.ail?.frozen>0||e.ail?.stunned>0)&&e.actStamp===o.stamp545);
 }
 // Preserve the complete stock generation pass, including both early thinning and
 // all its RNG draws. Three UUID allocation for new rigs runs in an isolated stream.
 let context=null;
 const zone=spawnZone,spawn=spawnEnemy;
 function repaint(z,st){
  if(!st.ordinary.size)return;
  let i=0,placed=0;
  for(let j=0,n=z.enemies.length;j<n;j++){
   const old=z.enemies[j];
   if(!st.ordinary.has(old)||old.dead||old.guard||old.boss||old.rar!==0)continue;
   const id=choose(z,i++,placed);if(!id)continue;
   const d=ENEMY[id],prev=old.d,oldRig=old.rig;
   let r=null;
   try{
    r=seeded((z.seed|0)^Math.imul((old.nid??j)+1,0x1b873593),()=>{
     const rig=buildNativeRig545({rig:d.rig,col:d.col,skin:d.skin,eye:d.eye,sc:d.sc,pose:d.pose});
     return KMEN544.build({t:id,rig})?rig:null;
    });
   }catch(err){console.warn('KMYAR545 görünüm',err);}
   if(!r)continue;
   // Same host object, order, identity and rewards; do not call spawn or its caches again.
   r.root.position.copy(oldRig.root.position);
   if(old.bar){old.bar.position.y=(d.rig==='golem'?2.2:1.8)*(d.sc||1)+.15;r.root.add(old.bar);}
   const group=oldRig.root.parent;if(group){group.add(r.root);group.remove(oldRig.root);}
   old.rig=r;old.t=id;old.name=d.n;old.r=.32*(d.sc||1);
   old.max=old.hp=old.max*d.hp/prev.hp;old.dmg=old.dmg*d.dmg/prev.dmg;old.spd=old.spd*d.spd/prev.spd;
   old.d={...d,xp:prev.xp};placed++;
  }
 }
 spawnZone=function(z){
  const prior=context;
  if(!eligible(z)||z.netReady||NET.on)return zone.apply(this,arguments);
  const st={z,ordinary:new Set()};context=st;
  try{const r=zone.apply(this,arguments);context=prior;repaint(z,st);return r;}finally{context=prior;}
 };
 spawnEnemy=function(z,t,x,y,rar,o){
  const e=spawn.apply(this,arguments),st=context;
  if(e&&st?.z===z&&rar===0&&o&&Object.prototype.hasOwnProperty.call(o,'aff')&&!o.boss&&!o.summon&&!o.hpMul&&!o.aggro)
   st.ordinary.add(e);
  return e;
 };
 const inFlight=new WeakMap(),previous=basicAI;
 function step(e,dt,d,dx,dz,slow){
  const id=e.t,D=data[id];if(!D)return previous.apply(this,arguments);
  if(e.lock16>0){e.lock16-=dt;e.act=null;return 0;}
  if(typeof ALT16!=='undefined'&&ALT16.fast>0)slow*=1.3;
  const a=Math.atan2(dx,dz);let run=inFlight.get(e);
  if(e.act&&run&&run.stamp===e.actStamp){
   e.actT+=dt;
   if(id==='ayna_yavrusu'&&e.actT>.68&&!run.stepped){
    run.stepped=true;const turn=(e.tm.lane||1);moveEnt(e,Math.cos(a)*turn*.62,-Math.sin(a)*turn*.62,e.r);e.tm.lane=-turn;
   }
   if(e.actT>=e.actDur){e.act=null;e.cd=D.wait;inFlight.delete(e);}
   return 0;
  }else if(run){inFlight.delete(e);e.cd=Math.max(e.cd,.35);}
  e.face=a;const los=d<9&&losClear(e.x,e.z,P.x,P.z);
  // Safe center is the intended counter: Ters Omur only starts its ring at outer melee range.
  if(e.cd<=0&&los&&d<=D.dmax&&(id!=='ters_omur'||d>=1.55)){
   const warnings=spec(id,e.x,e.z,P.x,P.z);enemyAct(e,D.act,warnings[warnings.length-1].delay+.31);
   run={stamp:e.actStamp,stepped:false};inFlight.set(e,run);
   for(const w of warnings)tele({...w,el:e.d.el,own:'e',src:e,dmg:e.dmg*w.mul,cancelOnDeath:true,los545:true,sx545:e.x,sz545:e.z,stamp545:e.actStamp});
   return 0;
  }
  const s=e.spd*slow*dt,ux=dx/(d||1),uz=dz/(d||1);
  if(id==='mezar_kandili'&&los&&d<2.75&&e.cd>0){
   if(!blocked(e.x-ux*.55,e.z-uz*.55,e.r))moveEnt(e,-ux*s,-uz*s,e.r);
   else{const l=e.tm.lane||1;moveEnt(e,uz*l*s,-ux*l*s,e.r);}return e.spd;
  }
  if(id==='ters_omur'&&los&&d<1.55){
   if(!blocked(e.x-ux*.55,e.z-uz*.55,e.r)){moveEnt(e,-ux*s,-uz*s,e.r);return e.spd;}
   const l=e.tm.lane||1;moveEnt(e,uz*l*s,-ux*l*s,e.r);return e.spd;
  }
  const station=id==='mezar_kandili'||id==='ayna_yavrusu'||id==='muhurcam';
  // Stop at viable range, otherwise use the same collision/flow steering as stock enemies.
  if(!los||d>(station?D.dmax-.25:id==='ters_omur'?2.65:D.dmax-.32)){chase(e,dx,dz,d,s,los);return e.spd;}
  return 0;
 }
 basicAI=step;
 return Object.freeze({ids,eligible,choose,spec,clearHit,step});
})();
