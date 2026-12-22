/* 676 · Kül Yükü görünür (522 sayacı üstüne)
 Yük artık yalnız ganimet yüzdesi değil: beden küllenir, fener soğuyup daralır, düşman kokuyu alır.
   1+  omuzlardan kül savrulur · 3+ beden solar, görüş hattındaki düşman daha uzaktan uyanır
   6+  katta "Küle Uyanmış" düşmanlar (yük−4 kadar, en çok 6): daha dayanıklı, fazladan altın bırakır
 Kasabada kül üstünden dökülür, renkler geri gelir. Kapatma: SET.kul676=false. Sarmalayıcı yok. */
const KUL676=(()=>{
 const S={n:0,z:null,t:0,zt:0,slow:0,emit:0,lit:false,mats:new Map(),woke:0};
 const ASH=new THREE.Color(0x4c5a60),WARM=new THREE.Color(0xffb070),COLD=new THREE.Color(0x86cfc6),COAT=new THREE.Color(0x26363a),C=new THREE.Color();
 const on=()=>typeof SET==='undefined'||SET.kul676!==false;
 const load=()=>on()&&MODE==='play'&&P&&P.rig&&!P.dead&&Z&&Z.kind==='dungeon'&&!Z.train&&!Z.pvp?Math.min(10,P.ash522|0):0;
 /* Yalnız kendi yazdığım renge dokun: başka katman değiştirdiyse onun rengi yeni taban olur. */
 function body(n){
  const k=n>=3?Math.min(.92,.3+(n-3)*.09):0,seen=new Set();
  if(P&&P.rig&&k)P.rig.root.traverse(o=>{
   if(!o.isMesh||!o.material||!(o.layers.mask&1))return;
   for(const m of Array.isArray(o.material)?o.material:[o.material]){
    if(!m.color||!m.isMeshStandardMaterial||seen.has(m))continue;seen.add(m);
    let r=S.mats.get(m);
    if(!r||m.color.getHex()!==r.now){r={base:m.color.clone(),now:0,em:m.emissive?m.emissive.clone():null,en:0};S.mats.set(m,r);}
    m.color.copy(r.base).lerp(ASH,k);r.now=m.color.getHex();
    if(r.em&&(!r.en||m.emissive.getHex()===r.en)){m.emissive.copy(r.em).lerp(COAT,k*.85);r.en=m.emissive.getHex();}
   }
  });
  for(const [m,r] of S.mats)if(!seen.has(m)){if(m.color.getHex()===r.now)m.color.copy(r.base);if(r.em&&m.emissive.getHex()===r.en)m.emissive.copy(r.em);S.mats.delete(m);}
 }
 function wake(n){
  if(guestNet()||!realFloor(Z)||Z.boss)return;
  const want=n>=6?Math.min(6,n-4):0;if(!want)return;
  const L=Z.enemies.filter(e=>!e.dead&&!e.boss&&!e.summon&&!e.ally&&!e.nem&&!e.lord&&e.rar===0&&e.rig&&dist(e.x,e.z,P.x,P.z)>9);
  let c=0;while(c<want&&L.length){
   const e=L.splice(RI(0,L.length-1),1)[0];
   e.kul676=1;e.max*=1.5;e.hp=e.max;e.dmg*=1.15;e.name=T16('Küle Uyanmış ','Ash-Woken ')+e.name;
   e.rig.root.scale.multiplyScalar(1.1);c++;
  }
  S.woke=c;
  if(c)msg(T16(`<b style="color:#86cfc6">Taşıdığın kül uyandırdı</b> · bu katta ${c} Küle Uyanmış var`,`<b style="color:#86cfc6">Your ash woke them</b> · ${c} Ash-Woken on this floor`));
 }
 function scent(n){
  if(n<3||guestNet())return;const r=8+n*.5;
  for(const e of Z.enemies)if(!e.dead&&!e.aggro&&!e.ally&&!e.boss&&!e.ev&&dist(e.x,e.z,P.x,P.z)<r&&losClear(e.x,e.z,P.x,P.z)){aggro(e);return;}
 }
 function mote(x,y,z,s){PN.emit(x+R(-.3,.3),y,z+R(-.3,.3),R(-.25,.25),R(.25,.7),R(-.25,.25),R(.9,1.7),s||.055,[.46,.48,.49],-.15,.6,.3,.7);}
 function spark(x,y,z){PA.emit(x+R(-.25,.25),y,z+R(-.25,.25),R(-.2,.2),R(.5,1.1),R(-.2,.2),R(.6,1.1),.05,[.2,.85,.75],-.2,.8,0,.9);}
 XTICK.push(dt=>{
  if(!P||!Z)return;
  const n=load();
  if(S.z!==Z){
   if(Z.kind==='town'&&S.n>=3&&P.rig){for(let i=0;i<S.n*5;i++)mote(P.x,gY10(P.x,P.z)+R(.3,1.7),P.z,.08);}
   S.z=Z;S.zt=1.6;S.woke=0;S.slow=0;
  }
  if(n!==S.n){S.n=n;S.slow=0;}
  S.slow-=dt;if(S.slow<=0){S.slow=1;if(n||S.mats.size)body(n);}
  if(n){
   C.copy(WARM).lerp(COLD,Math.max(0,n-2)/10);LANT.color.lerp(C,1-Math.exp(-3*dt));LANT.distance*=1-.02*n;S.lit=true;
  }else if(S.lit){LANT.color.copy(WARM);S.lit=false;}
  if(!n)return;
  if(S.zt>0){S.zt-=dt;if(S.zt<=0)wake(n);}
  S.t-=dt;if(S.t<=0){S.t=.6;scent(n);}
  if(typeof LOW!=='undefined'&&LOW)return;
  S.emit+=dt*(1+n*.9);
  while(S.emit>=1){
   S.emit--;const y=gY10(P.x,P.z);mote(P.x,y+R(.5,1.6),P.z);
   if(n>=6){
    if(Math.random()<.35)spark(P.x,y+R(.6,1.5),P.z);
    for(const e of Z.enemies)if(e.kul676&&!e.dead&&Math.abs(e.x-P.x)<14&&Math.abs(e.z-P.z)<14)spark(e.x,gY10(e.x,e.z)+R(.5,1.7),e.z);
   }
  }
 });
 ON.add('kill',e=>{if(e&&e.kul676&&!guestNet())dropGold(R(14,26)*(1+(Z.alvl||1)*.5),e.x,e.z);},0,'kul676');
 return {S,load,body,wake};
})();
