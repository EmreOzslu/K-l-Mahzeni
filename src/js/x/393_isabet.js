/* 393 · Düşman üzerinde temas: yaşayan hedefte yönlü darbe, ölümde tek
   parça. Kök, iskelet fiziği, hasar ve rastgele sayı dizisine yazmaz. */
const DARBE393=(()=>{
 const A=[],B=[],limbs=new WeakMap(),inv=new THREE.Matrix4(),q=new THREE.Quaternion(),
  v=new THREE.Vector3(),p=new THREE.Vector3(),local=new THREE.Vector3(),
  warm=[1,.65,.29],bone=[.76,.70,.56],dark=[.51,.08,.065],silver=[.91,.83,.68];
 let zone,lastCut=-Infinity,visualSeed=0x3931b437,fx;
 // Three.js object/material UUID allocation reads Math.random. Keep only
 // these synchronous render-resource constructors on a cosmetic stream.
 function visualBuild(fn){
  const gameRandom=Math.random;
  Math.random=()=>((visualSeed=Math.imul(1664525,visualSeed)+1013904223>>>0)/4294967296);
  try{return fn();}finally{Math.random=gameRandom;}
 }
 const cap=()=>LOW?1:MOBILE||MID?2:4;
 function sparks(){
  if(!fx)fx=visualBuild(()=>{
   const ps=new PSys(LOW?32:MOBILE||MID?56:80,true);
   ps.pts.name='isabet393-contact';ps.pts.visible=false;
   ps.mat.uniforms.scale=PA.mat.uniforms.scale;
   return ps;
  });
  return fx;
 }
 function active(e,s,o){
  return !!(e?.rig&&e.rig.root.visible&&e.pvp==null&&!e.rise&&s?.key&&
   s.sk?.tags?.includes('melee')&&s.sk.tags.includes('attack')&&!s.cosm&&
   o?.cue262&&MODE==='play'&&Z?.kind==='dungeon'&&Z.group===e.rig.root.parent&&
   +SET.impact>0&&!SET.nf12&&SET.isabet393!==false&&!KOR182.reduce.matches&&FX13.on&&fxLv110()>0);
 }
 function profile(s){
  const w=P.rig?.wm10;
  if(w==='hammer'||w==='mace'||w==='flail')return 0;
  return s.sk.a==='line'||w==='spear'?1:2;
 }
 function spot(e,s,o){
  const root=e.rig.root;root.updateWorldMatrix(true,false);
  const x=Number.isFinite(o.fx)?o.fx:P.x,z=Number.isFinite(o.fz)?o.fz:P.z;
  const sc=clamp(e.rig.sc||e.d.sc||1,.45,2.6),dx=e.x-x,dz=e.z-z,l=Math.hypot(dx,dz);
  const ux=l>.05?dx/l:Math.sin(P.face||0),uz=l>.05?dz/l:Math.cos(P.face||0);
  const near=Math.min(e.r*.6,.35*sc),type=profile(s),floor=root.matrixWorld.elements[13];
  const trace=TRACE271.contact(s,e.x,e.z,sc);
  const tx=trace?.x??e.x-ux*near,tz=trace?.z??e.z-uz*near;
  const y=clamp(trace?.y??floor+(type===0?1.05:type===1?1.16:s.combo===1?1.30:1.18)*sc,
   floor+.66*sc,floor+1.58*sc);
  return {x:tx,y,z:tz,ux,uz,type,trace,sc};
 }
 function eligible(m,part){
  return m.isMesh&&!m.isSkinnedMesh&&!m.isInstancedMesh&&m.geometry&&m.material&&
   !m.userData.ol&&!m.userData.ol17&&!m.userData.outline&&
   (!Array.isArray(m.material)&&m.material.side!==THREE.BackSide)&&part.visible;
 }
 function plan(e,s,o,el){
  if(el!=='phys'||!active(e,s,o)||e.boss||e.lord||e.rar>=2||e.gone||e.ash||e.rig.gm||
   e.ail.frozen>0||!['hum','skel','golem','robe'].includes(e.rig.kind))return null;
  if(zone!==Z)reset();
  if(A.length>=cap()||T-lastCut<(MOBILE||LOW||MID?.19:.11))return null;
  const r=e.rig,h=spot(e,s,o),parts=[r.armL,r.armR,r.head];
  r.root.updateWorldMatrix(true,true);
  const trim=s.combo===1?1:-1,ray=e.rig.yaw.worldToLocal(local.set(h.x,h.y,h.z));
  // At center aim, prefer the arm on this swing's approach, not the skull.
  const side=Math.abs(ray.x)>.075*h.sc?Math.sign(ray.x):trim;
  let best=Infinity,part=null;
  for(const c of parts){
   if(!c?.parent||!c.visible)continue;
   c.getWorldPosition(v);
   if(c===r.head){if(!h.trace||h.y<v.y-.13*h.sc||h.type!==2)continue;}
   else v.y-=.105*h.sc;
   const score=(h.x-v.x)**2+1.5*(h.y-v.y)**2+(h.z-v.z)**2+
    (c===r.head?.035*h.sc*h.sc:c===(side<0?r.armL:r.armR)?0:.11*h.sc*h.sc);
   if(score<best){best=score;part=c;}
  }
  if(!part)return null;
  const src=[];
  part.traverseVisible(m=>{if(eligible(m,part))src.push(m);});
  if(!src.length||src.length>22)return null;
  return {h,part,src};
 }
 function hit(e,s,o,el,crit,hit){
  if(!active(e,s,o))return;
  if(zone!==Z)reset();
  const r=e.rig,h=hit?.h||spot(e,s,o);
  const fx=sparks(),qty=LOW||fxLv110()===1?2:MOBILE||MID?3:hit?7:5, power=(hit?1.16:crit?1.06:.86)*Math.min(1,+SET.impact);
  if(fx.alive+qty+1<=fx.n){
   fx.pts.visible=true;
   const col=r.kind==='skel'?bone:r.kind==='golem'?silver:el==='phys'?warm:IMPC[el]?.[0]||warm;
   const tangent=h.trace,side=s.combo===1?1:-1;
   const ax=tangent?.dx??(h.type===2?h.uz*side:h.ux),az=tangent?.dz??(h.type===2?-h.ux*side:h.uz);
   for(let j=0;j<qty;j++){
    const a=(j-(qty-1)*.5)*.33,sp=(2.75+j*.52)*power;
    fx.emit(h.x,h.y,h.z,ax*sp+h.ux*(.55+a),.75+(j%3)*.45,az*sp+h.uz*(.55+a),
     .16+j*.013,.062+(j%3)*.02,col,8,1.8,-.55,.86);
   }
   if(el==='phys'&&!LOW&&r.kind==='hum')
    fx.emit(h.x,h.y,h.z,h.ux*1.6,.89,h.uz*1.6,.24,.083,dark,6,2,.05,.56);
  }
  if(e.hp<=0||B.length>=cap()*3)return;
  const bone0=r.gm?.obj||r.chest||r.body;
  if(!bone0)return;
  let b=limbs.get(e);
  if(!b){b={e,bone:bone0,start:T,rx:0,rz:0,saved:new THREE.Quaternion()};limbs.set(e,b);B.push(b);}
  const yaw=r.yaw.rotation.y,weight=(e.boss||e.lord ? .41 : 1)*power;
  b.start=T;b.rx=-.18*weight*(h.ux*Math.sin(yaw)+h.uz*Math.cos(yaw));
  b.rz=-.30*weight*(h.ux*Math.cos(yaw)-h.uz*Math.sin(yaw));
 }
 function cut(e,k){if(k)visualBuild(()=>cutInner(e,k));}
 function cutInner(e,k){
  if(!k?.part?.parent)return;
  const r=e.rig,g=new THREE.Group();g.name='isabet393-fragment';
  k.part.updateWorldMatrix(true,true);k.part.getWorldPosition(g.position);
  inv.makeTranslation(-g.position.x,-g.position.y,-g.position.z);
  for(const m of k.src){
   // Real parts (including their visible equipped mesh), sharing their geometry.
   const c=new THREE.Mesh(m.geometry,m.material);c.matrixAutoUpdate=false;c.matrix.multiplyMatrices(inv,m.matrixWorld);
   c.matrixWorldNeedsUpdate=true;g.add(c);
  }
  const merged=!!r.sk17,ol=r.ol17c;
  if(merged)unsk17(r);
  k.part.traverse(m=>{if(m.isMesh)m.visible=false;});
  k.part.visible=false;
  if(merged){
   sk17(r);
   if(ol&&r.sk17){r.ol=null;outline(r,ol[0],ol[1]);}
  }
  const {h}=k,side=Math.sign(h.ux*g.position.z-h.uz*g.position.x+h.uz*e.x-h.ux*e.z)||1;
  const sx=h.trace?.dx??h.uz*side,sz=h.trace?.dz??-h.ux*side;
  scene.add(g);lastCut=T;
  A.push({g,t:0,ox:g.position.x,oy:g.position.y,oz:g.position.z,
    x:h.ux*1.1+sx*2.15,z:h.uz*1.1+sz*2.15,y:h.type===0?1.65:2.1,s:side});
 }
 function reset(){
  for(const p of A)scene.remove(p.g);
  if(fx){fx.clear();fx.pts.visible=false;}
  A.length=0;for(const b of B)limbs.delete(b.e);B.length=0;zone=Z;lastCut=-Infinity;
 }
 // Simulation time, separate from legacy debris to preserve every gameplay RNG draw.
 XTICK.push(dt=>{
  if(zone!==Z||MODE!=='play'||SET.nf12||KOR182.reduce.matches){if(A.length||B.length||fx?.alive||zone!==Z)reset();return;}
  if(fx?.alive){fx.update(Math.max(0,dt));fx.pts.visible=fx.alive>0;}
  for(let i=A.length-1;i>=0;i--){
   const a=A[i],t=a.t+=Math.max(0,dt);
   if(t>.77){scene.remove(a.g);A.splice(i,1);continue;}
   const k=Math.min(.49,t),sk=Math.max(.13,1-Math.max(0,t-.51)*3.33);
   a.g.position.set(a.ox+a.x*k,a.oy+a.y*k-4.3*k*k,a.oz+a.z*k);
   a.g.rotation.x=t*5.4;a.g.rotation.z=t*6.5*a.s;a.g.scale.setScalar(sk);
  }
  for(let i=B.length-1;i>=0;i--){
   const b=B[i];if(b.e.dead||T-b.start>.19||!b.e.rig.root.parent){limbs.delete(b.e);B.splice(i,1);}
  }
 });
 const show=render;
 render=function(){
  if(!B.length||zone!==Z||KOR182.reduce.matches)return show.apply(this,arguments);
  let n=0;
  try{
   for(const b of B){
    if(b.e.dead||!b.e.rig.root.visible)continue;
    const t=clamp((T-b.start)/.19,0,1),w=(1-t)*(1-t);
    b.saved.copy(b.bone.quaternion);b.live=1;n++;
    v.set(b.rx*w,0,b.rz*w);
    if(v.lengthSq()>.000001)b.bone.quaternion.multiply(q.setFromAxisAngle(p.copy(v).normalize(),v.length()));
   }
   return show.apply(this,arguments);
  }finally{
   if(n)for(const b of B)if(b.live){b.bone.quaternion.copy(b.saved);b.live=0;b.bone.updateWorldMatrix(true,true);}
  }
 };
 return {active,plan,hit,cut,reset,decoy:()=>visualBuild(()=>new THREE.Group()),fragments:A,count:()=>fx?.alive||0};
})();
