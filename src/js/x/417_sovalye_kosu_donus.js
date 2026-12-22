/* 417 · Kül Şövalyesi · Atölyedeki dört ayrı koşu dönüşü.
   ACCAD / The Ohio State University, Male1 C12 / C15 / C11 / C14, CC BY 3.0.
   Eleven local tracks. RUN379 keeps both feet, hips, translation and cadence.
   See tools/mocap_kosudonus417.py and docs/fikir/KOSUDONUS417.md. */
const KOSUDONUS417=(()=>{
 const clips=/*CLIP417*/{"L45":{"name":"L45","n":19,"span":396,"raw":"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"},"R45":{"name":"R45","n":19,"span":408,"raw":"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"},"L90":{"name":"L90","n":21,"span":502,"raw":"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"},"R90":{"name":"R90","n":19,"span":462,"raw":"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"}}/*END417*/,states=new WeakMap();
 const slots=[1,2,3,4,5,18,19,12,13,14,15],gain=[1,1,1,.63,.64,.85,.85,.19,.19,.14,.14];
 const q=new THREE.Quaternion(),b=new THREE.Quaternion(),stride=slots.length*4;
 function keys(c){
  if(c.keys)return c.keys;
  const a=atob(c.raw);
  if(a.length!==c.n*stride*2)return;
  return c.keys=Float32Array.from({length:a.length/2},(_,i)=>((a.charCodeAt(2*i)|(a.charCodeAt(2*i+1)<<8))<<16>>16)/32767);
 }
 function reset(s){
  s.stamp=s.pending=-1;s.c=null;s.w=0;s.applied=-1;
 }
 function select(s,face,stamp){
  const step=angDiff(face,s.face),size=Math.abs(step);
  if(size>1.94){s.pending=-1;return;}
  if(size>=.56){
   s.pending=-1;
   if(size<=1.03)return step>0?clips.L45:clips.R45;
   if(size>=1.23)return step>0?clips.L90:clips.R90;
   return;
  }
  // The stick can cross the same angle in a handful of short packets.
  if(s.pending>=0&&stamp-s.pending>155)s.pending=-1;
  if(s.pending<0&&size>.06){s.pending=s.stamp;s.origin=s.face;}
  if(s.pending<0)return;
  const swept=angDiff(face,s.origin),arc=Math.abs(swept);
  if(arc>1.94){s.pending=-1;return;}
  if(arc>=1.23){s.pending=-1;return swept>0?clips.L90:clips.R90;}
  if(arc>=.56&&arc<=1.03&&(size<.055||stamp-s.pending>=110)){
   s.pending=-1;return swept>0?clips.L45:clips.R45;
  }
 }
 function update(r,K,p,stamp){
  let s=states.get(K);
  const run=K.run379;
  if(p!==P||p.rig!==r||K!==r.kg170||Z!==TOWN||SET.kosuDonus417===false||SET.kalkanSirt388===false||
     !run||run.tracks?.length!==20||!Number.isFinite(stamp)||!Number.isFinite(p.face)||
     !IDLE375.gate(r,K,p)||PANEL||r.kmPickup380||p.tpCast||p.tpBack||p.dashS||
     K.gecis381?.play||K.gecis381?.tail||K.donus384?.play||K.yurukosu386?.weight||K.atil399?.w){
   if(s)reset(s);return;
  }
  const go=run.stamp===stamp&&run.weight===1&&p.moving>=3.85&&p.moving<=5.4&&!K.fren387?.w&&!K.yavasla398?.w;
  if(!go&&!s?.c){if(s)reset(s);return;}
  if(!s){
   s={base:new THREE.Matrix4(),pos:new THREE.Vector3(),shown:new THREE.Quaternion(),rot:new THREE.Quaternion(),pose:slots.map(()=>new THREE.Quaternion())};states.set(K,s);reset(s);
  }
  if(s.stamp<0||stamp<s.stamp||stamp-s.stamp>85){
   reset(s);s.face=p.face;s.stamp=stamp;return;
  }
  if(stamp!==s.stamp){
   if(!s.c&&go){
    const c=select(s,p.face,stamp);
    if(c){s.c=c;s.start=s.stamp;s.goal=p.face;s.cut=-1;s.w=0;s.pending=-1;}
   }
   if(s.c){
    const t=stamp-s.start,span=s.c.span;
    if(s.cut<0&&(!go||Math.abs(angDiff(p.face,s.goal))>.40)){
     s.cut=s.stamp;s.anchor=s.key;s.out=s.w;
    }
    if(t>=span||s.cut>=0&&stamp-s.cut>=112){s.c=null;s.w=0;}
    else{
     s.key=(s.c.n-1)*t/span;
     s.w=.85*ease180(t/(span*.245))*ease180((span-t)/(span*.32));
     if(s.cut>=0){s.w=Math.min(s.w,s.out*ease180(1-(stamp-s.cut)/112));s.key=s.anchor;}
    }
   }
   s.stamp=stamp;s.face=p.face;
  }
  if(!s.c||!s.w)return;
  const data=keys(s.c);if(!data)return;
  const i=Math.floor(s.key),t=s.key-i,j=Math.min(i+1,s.c.n-1);
  let changed=false;
  for(let n=0;n<slots.length;n++){
   const dst=run.tracks[slots[n]].quaternion;
   if(s.applied===stamp&&Math.abs(dst.dot(s.pose[n]))>1-1e-12)continue;
   if(!changed)s.base.copy(run.tracks[3].matrixWorld);
   q.fromArray(data,i*stride+n*4).normalize();
   b.fromArray(data,j*stride+n*4).normalize();
   dst.slerp(q.slerp(b,t),s.w*gain[n]);s.pose[n].copy(dst);changed=true;
  }
  s.applied=stamp;
  if(changed)run.tracks[1].updateMatrixWorld(true);
 }
 // A back-mounted shield is parented to the procedural elbow. Legacy
 // bones7 samples its local Euler angles on the NEXT tick to decide whether
 // to slow the whole rig, including yaw. Keep the original socket transform
 // for that tick; the renderer still sees the captured chest and shield.
 const delta=new THREE.Matrix4(),inv=new THREE.Matrix4(),local=new THREE.Matrix4(),scale=new THREE.Vector3();
 function retain(r){
  const K=r?.kg170,s=K&&states.get(K),g=r?.shield;
  if(!s||!g||s.applied!==last||!s.w||!SIRTKALKAN388.state.get(g)?.active)return;
  delta.copy(s.base).multiply(inv.copy(K.run379.tracks[3].matrixWorld).invert());
  local.copy(g.parent.matrixWorld).invert().multiply(delta).multiply(SIRTKALKAN388.world);
  local.decompose(s.pos,s.rot,scale);s.shown.copy(g.quaternion);s.shield=g;
 }
 function restore(r){
  const s=r?.kg170&&states.get(r.kg170),g=s?.shield;
  if(!g)return;
  s.shield=null;
  if(g!==r.shield||!SIRTKALKAN388.state.get(g)?.active||!g.quaternion.equals(s.shown))return;
  g.quaternion.copy(s.rot);g.position.copy(s.pos);g.updateMatrix();
 }
 return {update,retain,restore,state:K=>states.get(K)};
})();
{const draw=u170,step=updatePlayerVisual;
 u170=function(r){
  const out=draw.apply(this,arguments);
  if(r===P?.rig&&P.cls==='sovalye')KOSUDONUS417.retain(r);
  return out;
 };
 updatePlayerVisual=function(){
  if(P?.cls==='sovalye')KOSUDONUS417.restore(P.rig);
  return step.apply(this,arguments);
 };
}
{const prev=applyStance180;applyStance180=function(r,K,p=P,stamp=last){
 const value=prev.apply(this,arguments);
 if(r&&K?.s&&p?.cls==='sovalye')KOSUDONUS417.update(r,K,p,stamp);
 return value;
};}
