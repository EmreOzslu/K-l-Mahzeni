/* 566 · Fırtına Cadısı / beklerken bakış ve tek eşya alırken eğilme.
   ACCAD Open Motion Project / The Ohio State University, CC BY 3.0
   https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
   https://creativecommons.org/licenses/by/3.0/
   Female1_A04_Look.bvh 390–612, Female1_A05_PickUpBox.bvh 30–138 (30 Hz).
   tools/mocap_cadi566.py: Omurga ve başın göreli dönüşleri, 15 Hz. İkinci kayıt
   kısaltıldı; dizler, kalça, eller ve eşya toplama kuralı değişmez. SET.bakis566=false. */
;(function(){
 const clips=/* begin 566 */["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"]/* end 566 */;
 const joints=['spine_01','spine_02','spine_03','neck_01','head'];
 const part=[.20,.38,.42,.42,.58];
 const lookTime=222/30,bendTime=1.12;
 let bulk=0,tracks;
 function bind(K){
  const bones=joints.map(n=>K.bones.find(e=>e.n===n));
  if(bones.some(b=>!b?.qa||!b.b))return null;
  if(!tracks)tracks=clips.map(code=>{
   const bytes=atob(code);
   return Int16Array.from({length:bytes.length/2},(_,i)=>bytes.charCodeAt(i*2)|(bytes.charCodeAt(i*2+1)<<8));
  });
  return K.bakis566={bones,inv:bones.map(o=>o.qa.clone().invert()),q:new THREE.Quaternion(),
   value:new Float32Array(6),from:new Float32Array(6),zone:Z,wait:T+2.8,bend:-1,exit:-1,active:0};
 }
 function allowed(p,r,K){
  return p===P&&p?.cls==='cadi'&&r===p.rig&&K?.s?.parent===r.body&&gate180(p,r)&&
   !SET.bat&&!SET.nf12&&SET.bakis566!==false&&!KOR182.reduce.matches&&!VK72.cur&&!VK72.preview&&
   !PANEL&&!p.act&&!p.pend&&!r.vA&&!(p.busy>0||p.hurt>0||p.lastHit<3||p.tpCast>0||p.tpBack>0)&&
   !r.g15?.near&&!(r.g15?.cb>.2)&&!INP.forceAtk&&!INP.hold.some(Boolean);
 }
 function still(p,r,K){
  return K.pin>.90&&(p.moving||0)<.10&&(r.st12?.lsp||0)<.14&&
   Math.abs(angDiff(p.face,r.yaw.rotation.y))<.16&&Math.hypot(INP.mv.x,INP.mv.z)<.10;
 }
 function safe(p,z){
  for(const e of z.enemies||[])if(!e.dead&&(e.x-p.x)**2+(e.z-p.z)**2<64)return false;
  for(const q of PROJ)if(q.own!=='p'&&(q.x-p.x)**2+(q.z-p.z)**2<25)return false;
  return true;
 }
 function canBend(o,manual,p,r,z,K){
  if(bulk||manual!==true||o?.kind!=='item'||o.vy!=null||o.y>.09||!K||K.bakis566?.bend>=0||
    !(z?.kind==='town'||z?.kind==='dungeon'||z?.kind==='map')||!z.ground.includes(o)||
    !allowed(p,r,K)||!still(p,r,K)||!safe(p,z))return false;
  const dx=o.x-p.x,dz=o.z-p.z,d=Math.hypot(dx,dz),yaw=r.yaw.rotation.y;
  return d<=1.08&&(d<.18||dx*Math.sin(yaw)+dz*Math.cos(yaw)>=d*.68);
 }
 const collect=pickup;
 pickup=function(o,manual){
  const p=P,r=p?.rig,z=Z,K=r?.kg170;
  const cue=p?.cls==='cadi'&&canBend(o,manual,p,r,z,K);
  const result=collect.apply(this,arguments);
  if(cue&&P===p&&Z===z&&p.rig===r&&r.kg170===K&&!z.ground.includes(o)&&p.inv.includes(o.it)){
   const s=K.bakis566||bind(K);
   if(s){
    if(s.active&&s.zone===z)s.from.set(s.value);else s.from.fill(0);
    s.zone=z;s.bend=T;s.exit=-1;s.wait=T+bendTime+2.8;
    s.x=p.x;s.z=p.z;s.yaw=r.yaw.rotation.y;
   }
  }
  return result;
 };
 const all=pickAll;
 pickAll=function(){bulk++;try{return all.apply(this,arguments);}finally{bulk--;}};
 function reset(s){
  s.active=0;s.exit=s.bend=-1;s.wait=T+2.8;s.zone=Z;
 }
 function pose(s){
  for(let i=0;i<5;i++){
   const j=i<3?0:3,x=s.value[j],y=s.value[j+1],z=s.value[j+2];
   const a=Math.hypot(x,y,z);if(a<1e-7)continue;
   const half=a*part[i]*.5,k=Math.sin(half)/a,o=s.bones[i];
   s.q.set(x*k,y*k,z*k,Math.cos(half)).premultiply(s.inv[i]).multiply(o.qa);
   o.b.quaternion.multiply(s.q).normalize();
  }
  // Only descendants of the first spine bone, before 170 updates the live grip.
  s.bones[0].b.updateWorldMatrix(false,true);
 }
 function draw(r,K,p){
  let s=K.bakis566;
  if(!Z||!allowed(p,r,K)||(s&&s.zone!==Z)){if(s)reset(s);return;}
  if(!still(p,r,K)||(s&&s.exit>=0)){
   // Fade even if movement stops again before the end of the exit.
   if(!s)return;
   if(!s.active){reset(s);return;}
   if(s.exit<0){s.exit=T;s.bend=-1;s.from.set(s.value);}
   const weight=1-ease180((T-s.exit)/.12);
   if(weight<=0){reset(s);return;}
   for(let i=0;i<6;i++)s.value[i]=s.from[i]*weight;
   s.active=3;pose(s);return;
  }
  if(!s){
   if(Z.kind!=='town')return;
   s=bind(K);if(!s)return;
  }
  const bend=s.bend>=0;
  if(bend&&(T-s.bend>=bendTime||!safe(p,Z)||Math.hypot(p.x-s.x,p.z-s.z)>.05||Math.abs(angDiff(s.yaw,r.yaw.rotation.y))>.19)){
   reset(s);return;
  }
  const t=bend?T-s.bend:(T-s.wait)%19,d=bend?bendTime:lookTime;
  if(t<0||t>=d||(!bend&&Z.kind!=='town')){s.active=0;return;}
  const track=tracks[bend?1:0],n=track.length/6,f=t/d*(n-1),i=Math.min(n-2,Math.floor(f)),u=f-i;
  const alpha=ease180(t/(bend ? .14 : .32)),gain=alpha*ease180((d-t)/(bend ? .18 : .42))/16384;
  for(let k=0;k<6;k++){
   const j=i*6+k;
   s.value[k]=(track[j]+(track[j+6]-track[j])*u)*gain+(bend?s.from[k]*(1-alpha):0);
  }
  s.active=bend?2:1;pose(s);
 }
 const before=applyStance180;
 applyStance180=function(r,K,p=P){
  const result=before.apply(this,arguments);
  if(r&&K?.bones&&r===p?.rig&&p.cls==='cadi')draw(r,K,p);
  return result;
 };
})();
