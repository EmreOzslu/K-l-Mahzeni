/* 852 · Son pozda hareket teması ve ivme karşılığı (Kül Şövalyesi / Fırtına Cadısı).
   180'in ayak düzeltmesinden sonra 432/687 gibi mutlak mocap katmanları gelebilir.
   Bu çözüm SON hareket pozunda çalışır; gerçek kat edilen mesafeyi okur, oyun hızını,
   yönünü, çarpışmayı, hasarı, rastgeleliği, zamanlamayı ya da kayıtları değiştirmez.
   Görsel kapılar: SET.temas852=false / SET.agirlik852=false. */
const HAREKET852=(()=>{
 const V=()=>new THREE.Vector3(),Q=()=>new THREE.Quaternion();
 const right=V(),front=V(),turn=Q(),world=Q(),inv=Q();
 const scratch=V(),scale=V(),sample=V(),mountDelta=new THREE.Matrix4(),mountInv=new THREE.Matrix4(),mountLocal=new THREE.Matrix4(),weights=[.30,.34,.36,-.34,-.38];
 const smooth=(a,b,dt,rate)=>a+(b-a)*(1-Math.exp(-dt*rate));
 // 955 · Külün Ağırlığı. Qualitative, authored load profiles, not kilograms
 // or stat buffs. Read equipment base family (not rarity/rolled defense).
 // Reference-cache per real rig so lookup is only paid on equipment change.
 const ARM955={arm:.80,armes:.22,eva:-.35,es:-.75};
 const WPN955={sword:.12,great:.85,axe:.46,mace:.66,hammer:1,spear:.35,blades:-.55,flail:.62,
   wand:-.40,twand:-.48,staff:.32,lstaff:.90,orb:.28,tome:.20,scepter:.65,athame:-.60,dagger:-.60};
 function base955(it){return it&&typeof baseOf==='function'?baseOf(it.km222?.from||it.base):null;}
 function armor955(it){if(!it)return 0;
  const d=base955(it)?.d;if(d&&Object.hasOwn(ARM955,d))return ARM955[d];
  // Legacy bases use their own base defenses, never affix or ST totals.
  const f=it.def;return f?.armor>0?(f.es>0?ARM955.armes:ARM955.arm):
    f?.eva>0?ARM955.eva:f?.es>0?ARM955.es:0;
 }
 function load955(s,r,p){
  if(SET.yuk955===false)return 0;
  const eq=p.eq||{},a=eq.armor,h=eq.helm,g=eq.gloves,b=eq.boots,w=eq.weapon,m=w?(w.m||r.wm10||base955(w)?.m):'';
  if(s.a955!==a||s.h955!==h||s.g955!==g||s.b955!==b||s.w955!==w||s.m955!==m||s.mass955==null){
   s.a955=a;s.h955=h;s.g955=g;s.b955=b;s.w955=w;s.m955=m;
   s.armor955=armor955(a)*.60+armor955(h)*.10+armor955(g)*.12+armor955(b)*.18;
   s.weapon955=Object.hasOwn(WPN955,m)?WPN955[m]:0;
   s.mass955=clamp(s.armor955*.56+s.weapon955*.44,-.75,.87);
  }
  return s.mass955;
 }
 function gate(r,K,p){
  return p===P&&r===p?.rig&&K===r?.kg170&&K?.s?.visible&&K.s.parent===r.body&&
   (p.cls==='sovalye'||p.cls==='cadi')&&(Z?.kind==='town'||Z?.kind==='dungeon')&&gate180(p,r)&&
   !SET.nf12&&!KOR182.reduce.matches&&!r.gm&&!r.vA&&!p.act&&!p.pend&&!(p.hurt>0)&&!(p.busy>0)&&
   !(p.tpCast>0)&&!(p.tpBack>0)&&!r.ev215?.left&&!r.roll10&&!r.tool&&!r.kmPickup380&&
   !CHG10.on&&!VK72.cur&&!VK72.preview&&!PANEL;
 }
 // Pick up to four low bind vertices along each actual shoe. Prepare in
 // small deterministic slices, even while idle: the first step must not pay
 // for thousands of skin-weight checks. The gait and inertia work meanwhile.
 function edgeJob(K){
  const jobs=[];
  for(const n of ['kg_shoes','kg_boots','kg_start_boots']){
   const m=K.parts?.[n],a=m?.geometry?.attributes,b=m?.skeleton?.bones;
   if(!m?.isSkinnedMesh||!a?.position||!a.skinIndex||!a.skinWeight||!b)continue;
   const p=a.position,mask=Uint8Array.from(b,o=>o.name.endsWith('_l')?1:o.name.endsWith('_r')?2:0);
   jobs.push({m,p,mask,si:a.skinIndex.array,sw:a.skinWeight.array,side:new Uint8Array(p.count),lo:[Infinity,Infinity],hi:[-Infinity,-Infinity],q:new Int32Array(8).fill(-1),y:new Float32Array(8).fill(Infinity),i:0,pass:0});
  }
  return jobs.length?{jobs,at:0}:null;
 }
 function edgeSlice(s){
  const E=s.edgeJob;if(!E)return;
  for(let work=0;work<384&&E.at<E.jobs.length;work++){
   const e=E.jobs[E.at],i=e.i++,p=e.p;
   if(e.pass===0){
    let l=0,r=0,total=0;
    for(let j=i*4;j<i*4+4;j++){const w=e.sw[j],m=e.mask[e.si[j]];total+=w;if(m===1)l+=w;else if(m===2)r+=w;}
    const side=total>0&&l>=total*.51?1:total>0&&r>=total*.51?2:0;e.side[i]=side;
    if(side){const k=side-1,z=p.getZ(i);e.lo[k]=Math.min(e.lo[k],z);e.hi[k]=Math.max(e.hi[k],z);}
   }else if(e.side[i]){
    const side=e.side[i]-1,k=side*4+Math.min(3,Math.floor(4*(p.getZ(i)-e.lo[side])/Math.max(.001,e.hi[side]-e.lo[side]))),v=p.getY(i);
    if(v<e.y[k]){e.y[k]=v;e.q[k]=i;}
   }
   if(e.i>=p.count){
    if(!e.pass){e.i=0;e.pass=1;}
    else{for(let k=0;k<8;k++)if(e.q[k]>=0)s.feet[k<4?0:1].edges.push({m:e.m,p,i:e.q[k]});E.at++;}
   }
  }
  if(E.at>=E.jobs.length)s.edgeJob=null;
 }
 function init(K){
  const body=['spine_01','spine_02','spine_03','neck_01','head'].map(n=>K.bones.find(b=>b.n===n)?.b);
  const feet=['l','r'].map(n=>{
   const l=leg180(K,n),sole=K.sole?.find(o=>o.f===l?.f);
   return l&&sole?{l,sole,edges:[],raw:V(),at:V(),goal:V(),previous:V(),pole:V(),shoe:Q(),lag:0,weight:0,score:0,y:0}:null;
  });
  if(!body.every(Boolean)||!feet.every(f=>f?.l.direct))return null;
  return K.hareket852={body,feet,time:-1,zone:null,x:0,z:0,vx:0,vz:0,pitch:0,bank:0,side:-1,age:0,speed:0,mountBase:new THREE.Matrix4(),mountPos:V(),mountRot:Q(),mountShown:Q()};
 }
 function reset(s,p,stamp){
  s.time=stamp;s.zone=Z;s.x=p.x;s.z=p.z;s.vx=s.vz=s.pitch=s.bank=s.speed=s.age=0;s.side=-1;
  for(const f of s.feet){f.raw.setFromMatrixPosition(f.l.f.matrixWorld);f.previous.copy(f.raw);f.weight=f.lag=0;}
 }
 function rotate(b,amount,side){
  if(Math.abs(amount)+Math.abs(side)<1e-5)return;
  // Axes in the world, then convert through the current parent pose. Child
  // local pose is unchanged until its own turn (especially the wrist bones).
  b.parent.matrixWorld.decompose(scratch,inv,scale);inv.normalize().invert();
  world.setFromAxisAngle(right,amount).multiply(turn.setFromAxisAngle(front,side));
  b.quaternion.premultiply(world.premultiply(inv).multiply(inv.invert())).normalize();
 }
 function lean(s,r){
  if(Math.abs(s.pitch)+Math.abs(s.bank)<1e-4)return;
  s.mountBase.copy(s.body[2].matrixWorld);s.mountActive=true;
  const yaw=r.yaw.rotation.y;right.set(Math.cos(yaw),0,-Math.sin(yaw));front.set(Math.sin(yaw),0,Math.cos(yaw));
  // Shares of the body's flex are distributed through all three spine joints.
  // Keep the eyes closer to the horizon while the arm chain remains native.
  for(let i=0;i<s.body.length;i++){
   const b=s.body[i];b.parent.updateWorldMatrix(true,false);rotate(b,s.pitch*weights[i],s.bank*weights[i]);
  }
  s.body[0].updateWorldMatrix(false,true);
 }
 function advance(s,r,p,stamp){
  const dt=(stamp-s.time)*.001,dx=p.x-s.x,dz=p.z-s.z,d=Math.hypot(dx,dz);
  if(s.time<0||s.zone!==Z||!Number.isFinite(dt+d)||dt<0||dt>.105||d>.50){reset(s,p,stamp);return;}
  if(dt<=0)return;
  s.time=stamp;s.x=p.x;s.z=p.z;
  const vx=dx/dt,vz=dz/dt,speed=d/dt,moving=speed>.36&&p.moving>.28;
  // Delayed torso follows only real velocity. A key held at a wall supplies
  // no forward load. Convert the lag to the visible facing frame; direction
  // changes bank the torso without rotating the player's movement vector.
  const mass=load955(s,r,p),follow=9*(1-.22*mass),settle=17*(1-.24*mass);
  s.vx=smooth(s.vx,vx,dt,follow);s.vz=smooth(s.vz,vz,dt,follow);
  const yaw=r.yaw.rotation.y,c=Math.cos(yaw),sin=Math.sin(yaw);
  const ax=vx-s.vx,az=vz-s.vz,fore=ax*sin+az*c,lateral=ax*c-az*sin;
  const heavy=(p.cls==='sovalye'?1:.80)*(1+.22*mass),forward=vx*sin+vz*c;
  // A loaded dungeon guard settles forward slightly; light cloth and a
  // small weapon stay freer. The arms, hand IK, root and gait are untouched.
  const brace=Z.kind==='dungeon'&&p.eq?.weapon?Math.max(0,mass)*.045*(1-unit180(speed/.85)):0;
  const pitch=clamp((fore*.055+clamp(forward,0,5)*.012)*heavy+brace,-.135,.165);
  const bank=clamp(-lateral*.060*heavy,-.16,.16);
  // Knight town already owns authored 417/577 turns and 687 gait; an
  // extra torso bank there would feed its old procedural yaw limiter.
  // Keep its choreography intact, but still solve the final foot contacts.
  if(p.cls==='sovalye'&&Z.kind==='town')s.pitch=s.bank=0;
  else{s.pitch=smooth(s.pitch,pitch,dt,settle);s.bank=smooth(s.bank,bank,dt,settle);}
  if(Math.abs(s.pitch)<.0001)s.pitch=0;if(Math.abs(s.bank)<.0001)s.bank=0;
  s.speed=speed;
  let low=Infinity;
  const dirx=d>.001?dx/d:0,dirz=d>.001?dz/d:0;
  for(const f of s.feet){
   f.raw.setFromMatrixPosition(f.l.f.matrixWorld);
   f.y=scratch.copy(f.sole.fl).applyMatrix4(f.l.f.matrixWorld).y;
   low=Math.min(low,f.y);
   const footTravel=(f.raw.x-f.previous.x)*dirx+(f.raw.z-f.previous.z)*dirz;
   const localBack=clamp((d-footTravel)/dt,-8,8);
   f.lag=smooth(f.lag,localBack,dt,26);f.previous.copy(f.raw);
  }
  for(const f of s.feet)f.score=f.lag-14*(f.y-low);
  let choice=-1;
  // A lower foot moving back relative to the pelvis is in its load phase.
  // Do not count high or almost motionless ankle samples as contacts.
  if(moving&&low-r.root.matrixWorld.elements[13]<.14){
   const candidate=s.feet[0].score>s.feet[1].score?0:1;
   const old=s.feet[s.side];
   s.age+=dt;
   if(old&&s.age<.26&&old.y-low<.078&&old.score>.05&&s.feet[candidate].score-old.score<.75)choice=s.side;
   else if(s.feet[candidate].score>.35&&s.feet[candidate].y-low<.073)choice=candidate;
  }else if(s.side>=0&&s.feet[s.side].y-low<.025&&s.age<.12){choice=s.side;s.age+=dt;}
  if(choice!==s.side){s.side=choice;s.age=0;if(choice>=0){const f=s.feet[choice];f.at.copy(f.raw);}}
  for(let i=0;i<2;i++){
   const f=s.feet[i],on=choice===i;
   let weight=on?1:0;
   const err=Math.hypot(f.at.x-f.raw.x,f.at.z-f.raw.z);
   if(err>.22||f.y-low>.10)weight=0;
   if(on)weight*=1-ease180((err-.105)/.115);
   f.weight=smooth(f.weight,weight,dt,weight>f.weight?24:35);
   if(f.weight<.004||f.y-low>.115||err>.30)f.weight=0;
   if(!on||err>.15){f.at.lerp(f.raw,Math.min(1,dt*(on?8:19)));}
  }
 }
 function contact(s,r){
  const floor=r.root.matrixWorld.elements[13];
  for(const f of s.feet){
   if(f.weight>=.025){f.goal.copy(f.at);f.goal.y=f.raw.y;solveLeg180(f.l,f.goal,f.weight*.88,.14);}
   // The ankle marker is not necessarily the lowest boot vertex, especially
   // with issued armor. Lift a slightly penetrating sole, never an airborne
   // swing. No per-frame full skin scan, raycasting or collision modification.
   if((s.speed<.36&&f.weight<.025)||f.y-floor>.18||!f.edges.length)continue;
   let y=Infinity;
   for(const e of f.edges)if(e.m.visible){sample.fromBufferAttribute(e.p,e.i);e.m.boneTransform(e.i,sample);y=Math.min(y,sample.applyMatrix4(e.m.matrixWorld).y);}
   const rise=clamp(floor-.009-y,0,.075);if(!(rise>.004))continue;
   const {u,l:k,f:foot}=f.l;
   f.goal.setFromMatrixPosition(foot.matrixWorld);f.goal.y+=rise;
   f.pole.setFromMatrixPosition(k.matrixWorld).sub(sample.setFromMatrixPosition(u.matrixWorld));
   readQuat180(foot,f.shoe,true);solveLeg180(f.l,f.goal,1,.09,f.pole,f.shoe);
  }
 }
 function pose(r,K,p,stamp){
  let s=K?.hareket852;if(s)s.mountActive=false;
  if(!gate(r,K,p)||(SET.temas852===false&&SET.agirlik852===false)||!Number.isFinite(stamp)){
   if(s)s.time=-1;return;
  }
  if(!s){s=init(K);if(!s)return;}
  if(SET.temas852!==false){if(s.edgeJob===undefined)s.edgeJob=edgeJob(K);edgeSlice(s);}
  advance(s,r,p,stamp);
  if(SET.temas852!==false)contact(s,r);
  if(SET.agirlik852!==false)lean(s,r);
 }
 // The knight's 388 shield back mount is an Object3D under the procedural
 // elbow. The old 77 pose limiter reads its local Euler angles on the NEXT
 // update, including yaw. Compensate only this layer's draw-only spine delta
 // for that read; leave the actual visible mounted shield on the final spine.
 function retain(r){
  const K=r?.kg170,s=K?.hareket852,g=r?.shield;
  if(!s?.mountActive||!g||typeof SIRTKALKAN388==='undefined')return;
  const m=SIRTKALKAN388.state.get(g);
  if(!m?.active||m.bone!==s.body[2])return;
  // Existing 417/577 capture already removes all later spine deltas.
  if((typeof KOSUDONUS417!=='undefined'&&KOSUDONUS417.state(K)?.shield)||K.gecit577?.shield)return;
  mountDelta.copy(s.mountBase).multiply(mountInv.copy(m.bone.matrixWorld).invert());
  mountLocal.copy(g.parent.matrixWorld).invert().multiply(mountDelta).multiply(SIRTKALKAN388.world);
  mountLocal.decompose(s.mountPos,s.mountRot,scale);s.mountShown.copy(g.quaternion);s.mountShield=g;
 }
 function restore(r){
  const s=r?.kg170?.hareket852,g=s?.mountShield;
  if(!g)return;s.mountShield=null;
  if(g!==r.shield||!SIRTKALKAN388.state.get(g)?.active||!g.quaternion.equals(s.mountShown))return;
  g.position.copy(s.mountPos);g.quaternion.copy(s.mountRot);g.updateMatrix();
 }
 const original=applyStance180;
 applyStance180=function(r,K,p=P,stamp=last){const out=original.apply(this,arguments);pose(r,K,p,stamp);return out;};
 if(typeof u170==='function'&&typeof updatePlayerVisual==='function'){
  const draw=u170,step=updatePlayerVisual;
  u170=function(r){const out=draw.apply(this,arguments);if(r===P?.rig&&P.cls==='sovalye')retain(r);return out;};
  updatePlayerVisual=function(){if(P?.cls==='sovalye')restore(P.rig);return step.apply(this,arguments);};
 }
 return {pose,gate,retain,restore,load955};
})();
