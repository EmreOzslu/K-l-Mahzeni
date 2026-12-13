/* 314 · Zincir Bekçisi: üçüncü Zincir Savuruşu, tek bağımsız hareket pilotu.
   Yüklü ayak → diz → kalça → omuz → dirsek/bilek → menteşeli gürz başı.
   Girdi, hedef, temas, hasar, hareket kökü ve parçacık üretimi değişmez. */
const CHAIN314=(()=>{
 const states=new WeakMap(),legacy=new WeakMap(),V=new THREE.Vector3(),origin=new THREE.Vector3();
 const fields=['hips','chest','head','legR','legL','kneeR','kneeL','armR','elbowR','handR','armL','elbowL','handL'];
 // Visually ca. fixed native contact (0): hip drives in before contact; then
 // shoulder/palm lead first, the hinged head carries through and settles last.
 // Fields: pressure, lateral transfer, lead, shoulder, elbow, chain pitch/yaw.
 const keys=[
  [-1,0,0,0,0,0,0,0],
  [-.74,.24,-.35,-.38,-.31,-.37,.14,-.16],
  [-.43,.71,-.68,-.75,-.70,-.57,.18,-.41],
  [-.20,.86,-.09,.34,-.33,-.42,.05,-.35],
  [0,1,.71,.93,.56,.45,-.13,-.12],
  [.18,.96,.95,.83,.94,.81,-.24,.49],
  [.36,.75,.74,.67,.74,.66,-.16,.65],
  [.58,.37,.36,.30,.38,.36,.15,.33],
  [.77,.13,.11,.07,.12,.12,.10,-.10],
  [1,0,0,0,0,0,0,0]
 ];
 function sample(t,out=[]){
  t=Math.max(-1,Math.min(1,t));let i=1;
  while(i<keys.length-1&&keys[i][0]<t)i++;
  const a=keys[i-1],b=keys[i],u=ease180((t-a[0])/(b[0]-a[0]));
  for(let k=1;k<8;k++)out[k-1]=lerp(a[k],b[k],u);
  return out;
 }
 function hinge(r,p){
  const w=r?.weapon,c=w?.kor182?.chain;
  if(c?.parent===w)return c;
  if(!w||p?.eq?.weapon?.base!=='Zincirli Gürz')return null;
  if(legacy.has(w))return legacy.get(w);
  // The pre-equip starter keeps the established 13-piece art. Its visible
  // links/head are still separate meshes; group those with exactly the old
  // attachment translations. No appearance replacement or per-frame reparenting.
  const o=w.children;
  if(o.length!==13||o.some(m=>!m.isMesh)||Math.abs(o[0].position.z-.18)>1e-6||
   Math.abs(o[1].position.z-.45)>1e-6||Math.abs(o[6].position.z-.72)>1e-6)return null;
  const pivot=new THREE.Group();pivot.position.set(0,0,.405);
  for(const child of o.slice(1)){pivot.add(child);child.position.sub(pivot.position);}
  w.add(pivot);legacy.set(w,pivot);return pivot;
 }
 // Read only. TRACE271 runs inside draw(), after hand IK and while the
 // temporary hinge rotation is still active. Leave static and unknown art alone.
 function traceHead(w,out){
  if(!w)return false;
  const art=w.kor182,c=art?.chain,base=art?.kit?.base;
  if(c?.parent===w&&(base==='Zincirli Gürz'||base==='Kafes Gürzü')){
   c.updateWorldMatrix(true,false);
   if(base==='Kafes Gürzü'&&art.core?.parent===c)out.copy(art.core.position);
   else out.set(0,0,base==='Zincirli Gürz'?.396:.419);
   out.applyMatrix4(c.matrixWorld);return true;
  }
  const pivot=legacy.get(w),head=pivot?.children[5];
  if(pivot?.parent===w&&head?.isMesh){head.getWorldPosition(out);return true;}
  return false;
 }
 function valid(r,p){
  return p?.rig===r&&p.cls==='bekci'&&MODE==='play'&&Z?.kind==='dungeon'&&
   r.wm10==='flail'&&r.weapon?.visible&&
   r.weapon.parent===r.handR&&p.act&&p.act!=='rollstrike'&&p.combo===2&&p.actSk===SKILLS.z_savur&&
   p.actContactStamp07===p.actStamp&&!!p.actDur&&p.actContact07>0&&
   !SET.nf12&&SET.motion180!==false&&!KOR182.reduce.matches&&
   !p.dead&&!p.riding&&!(p.hurt>0)&&!p.jump&&!p.leap&&!p.dashS&&!p.whirl&&!(p.roll>0)&&!r.roll10&&!p.ail?.frozen;
 }
 function clear(r){
  const q=r&&states.get(r);if(!q?.on)return;q.on=false;
  q.hip.position.copy(q.pos);
  for(let i=0;i<q.bones.length;i++)q.bones[i].quaternion.copy(q.prev[i]);
 }
 function apply(r,p){
  if(!r||!valid(r,p)||fields.some(k=>!r[k]))return;
  const chain=hinge(r,p);if(!chain)return;
  const t=FLUID269.sample(TEMAS272.phase(p)/p.actDur,impact180(p));
  if(!(t>-1&&t<1))return;
  let q=states.get(r);
  if(!q){const bones=fields.map(k=>r[k]);q={hip:r.hips,bones,pos:r.hips.position.clone(),
   prev:bones.map(o=>o.quaternion.clone()),v:[],anchor:new THREE.Vector3(),rot:new THREE.Quaternion(),delta:new THREE.Quaternion(),angle:new THREE.Euler(0,0,0,'YXZ')};states.set(r,q);}
  if(q.on)return;
  if(q.stamp!==p.actStamp||q.zone!==Z||q.weapon!==r.weapon){
   q.stamp=p.actStamp;q.zone=Z;q.weapon=r.weapon;q.hasAnchor=false;
  }
  q.on=true;q.pos.copy(q.hip.position);
  for(let i=0;i<q.bones.length;i++)q.prev[i].copy(q.bones[i].quaternion);
  q.t=t;sample(t,q.v);
  const [load,transfer,drive,shoulder,elbow]=q.v;
  const order=(p.moving||0)<.75?1:.55,foot=order===1?1:.25;
  const a=r.hips.rotation,c=r.chest.rotation,h=r.head.rotation;
  r.hips.position.x+=transfer*.121*foot;
  r.hips.position.z+=drive*.079*foot;
  r.hips.position.y-=load*.020*foot;
  a.x+=(load*.08+drive*.043)*order;a.y+=drive*.174*order;a.z-=transfer*.097*order;
  c.x+=(load*.08+shoulder*.131)*order;c.y+=shoulder*.194*order;c.z-=transfer*.169*order;
  h.x-=(load*.073+shoulder*.124)*order;h.y-=shoulder*.13*order;h.z+=transfer*.125*order;
  // The bent support knee catches the load; the rear leg braces in the
  // opposite direction. No limb lengths or planted-foot orientation are edited.
  r.legL.rotation.x-=load*.050*foot;r.kneeL.rotation.x+=load*.104*foot;
  r.legR.rotation.x+=drive*.028*foot;r.kneeR.rotation.x+=load*.054*foot;
  r.armR.rotation.x-=shoulder*.128*order;r.armR.rotation.z+=elbow*.084*order;
  r.elbowR.rotation.x+=elbow*.112*order;r.handR.rotation.y+=elbow*.064*order;
  if(!r.shield?.visible){
   r.armL.rotation.x+=shoulder*.213*order;r.armL.rotation.z-=transfer*.205*order;
   r.elbowL.rotation.x-=load*.165*order;r.handL.rotation.y-=transfer*.051*order;
  }
 }
 function settle(r,K,p){
  const q=states.get(r),L=K?.motion180?.legs?.[1],f=L?.f||K?.ft?.[1];
  if(!q?.on||q.weapon!==r.weapon||!valid(r,p)||!f||(p.moving||0)>.17)return;
  const t=q.t;
  // leg_r is the visible left leg: the retarget map swaps the GLB names.
  V.setFromMatrixPosition(f.matrixWorld);origin.setFromMatrixPosition(r.root.matrixWorld);
  // The native sole alignment runs before this step, using the procedural
  // rig as its reference. Protect the actual weighted GLB boot from sinking
  // during the added compression; no change to the collision/actor root.
  if(t>=-.37&&t<=.69&&K.s?.parent){
   const by=K.s.parent.matrixWorld.elements[5],up=Math.min(.105,origin.y+.003-V.y);
   if(up>.001&&by>.25){K.s.position.y+=up/by;K.s.updateMatrixWorld(true);V.setFromMatrixPosition(f.matrixWorld);}
  }
  if(!L)return;
  if(!q.hasAnchor&&t>=-.05&&t<.24){q.hasAnchor=true;q.anchor.copy(V);q.ax=origin.x;q.az=origin.z;}
  if(!q.hasAnchor||Math.hypot(q.ax-origin.x,q.az-origin.z)>.18||t<-.05||t>.61)return;
  origin.set(q.anchor.x,V.y,q.anchor.z);
  const w=ease180((t+.05)/.18)*(1-ease180((t-.32)/.29));
  if(w>.01)solveLeg180(L,origin,w*.96,.18);
 }
 function draw(r,p,fn){
  const q=r&&states.get(r),chain=r&&(r.weapon?.kor182?.chain||legacy.get(r.weapon));
  if(!q?.on||q.weapon!==r.weapon||!chain||!valid(r,p))return fn();
  q.rot.copy(chain.quaternion);
  // Menteşenin mevcut çarpma parlaması/pozu kalır. Ekleme yalnız çizim
  // sırasında yereldir, eklemin konumu veya zincir boyu değiştirilmez.
  chain.quaternion.multiply(q.delta.setFromEuler(q.angle.set(q.v[5],q.v[6],0,'YXZ')));
  try{return fn();}finally{chain.quaternion.copy(q.rot);chain.updateMatrix();}
 }
 return {clear,apply,settle,draw,sample,hinge,traceHead};
})();
{
 const undo314=ACRO281.undo,acro314=ACRO281.apply,stance314=applyStance180,render314=renderer.render;
 // TURN310 restores its later contribution before the canonical ACRO undo.
 ACRO281.undo=function(r){CHAIN314.clear(r);return undo314.apply(this,arguments);};
 ACRO281.apply=function(r,p){const y=acro314.apply(this,arguments);CHAIN314.apply(r,p);return y;};
 applyStance180=function(r,K,p=P){const y=stance314.apply(this,arguments);CHAIN314.settle(r,K,p);return y;};
 renderer.render=function(sc){
  if(sc!==scene)return render314.apply(this,arguments);
  return CHAIN314.draw(P?.rig,P,()=>render314.apply(this,arguments));
 };
}
