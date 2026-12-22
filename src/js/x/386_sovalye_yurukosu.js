/* 386 · Knight walk to run. ACCAD / The Ohio State University.
   Male1_C05_WalkToRun.bvh 27-56, 30 Hz, CC BY 3.0.
   https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
   https://creativecommons.org/licenses/by/3.0/
   Cropped and mapped onto the Knight. The two lead feet are the same
   transition, not separate animations. No gameplay root displacement. */
const YURUKOSU386={
 clips:/*CLIP386*/[{"n":30,"lift":11,"down":11,"off":18,"raw":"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"},{"n":30,"lift":11,"down":11,"off":18,"raw":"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"}]/*END386*/,
 q:new THREE.Quaternion(),b:new THREE.Quaternion(),v:new THREE.Vector3(),pole:new THREE.Vector3(),qv:new THREE.Vector3(),
 gate(r,K,p){
  return SET.yurukosu386!==false&&SET.kosu379!==false&&SET.omuz385!==false&&
   IDLE375.gate(r,K,p)&&Z===TOWN&&!PANEL&&!r.kmPickup380&&!K.gecis381?.play&&!K.gecis381?.tail&&
   !K.donus384?.play&&!K.bakin382?.w&&!p.tpCast&&!p.tpBack&&!p.dashS&&
   !(K.idle375?.weight>0)&&(K.yurukosu386?.play||Math.abs(angDiff(p.face,r.yaw.rotation.y))<.16);
 },
 // The town shield follows spine_03 through a non-uniformly scaled parent.
 // Recover the polar rotation of this socket during C05 only; the original
 // elbow parent, scale, visibility and the 388 restore path stay intact.
 bindSocket(){
  if(this.bound||typeof SIRTKALKAN388==='undefined')return;
  const before=u170,m=new THREE.Matrix3(),n=new THREE.Matrix3(),M=new THREE.Matrix4(),q=new THREE.Quaternion();
  u170=function(r){
   const out=before.apply(this,arguments);
   const s=r?.kg170?.yurukosu386;
   if(!s?.play||!s.weight||!r.shield||r!==P?.rig||P.cls!=='sovalye')return out;
   const g=r.shield,state=SIRTKALKAN388.state.get(g);
   if(!state?.active)return out;
   m.setFromMatrix4(SIRTKALKAN388.local);
   if(!(m.determinant()>1e-6))return out;
   for(let j=0;j<4;j++){
    n.copy(m).invert().transpose();
    for(let i=0;i<9;i++)m.elements[i]=(m.elements[i]+n.elements[i])*.5;
   }
   q.setFromRotationMatrix(M.setFromMatrix3(m)).normalize();
   const l=g.quaternion.length();
   g.quaternion.normalize().slerp(q,s.weight);
   const k=l+(1-l)*s.weight;
   g.quaternion.set(g.quaternion.x*k,g.quaternion.y*k,g.quaternion.z*k,g.quaternion.w*k);
   g.updateMatrix();g.updateWorldMatrix(false,true);
   return out;
  };
  this.bound=true;
 },
 init(K){
  this.bindSocket();
  const tracks=K.gecis381?.tracks;
  if(tracks?.length!==20)return;
  const legs=['l','r'].map((side,i)=>{
   const L=leg180(K,side),sole=K.sole?.find(o=>o.f===L?.f);
   if(!L||!sole)return;
   return {L,sole,i,ank:new THREE.Vector3(),point:new THREE.Vector3(),hold:new THREE.Vector3(),
    a:new THREE.Quaternion(),b:new THREE.Quaternion(),c:new THREE.Quaternion(),
    pole:new THREE.Vector3(),boot:new THREE.Quaternion(),world:new THREE.Quaternion()};
  });
  if(legs.some(x=>!x))return;
  const carry=[15,17].map(i=>({bone:tracks[i],q:new THREE.Quaternion()}));
  return K.yurukosu386={tracks,legs,carry,stamp:-1,ready:false,play:false,weight:0,
   hold:tracks.map(()=>new THREE.Quaternion()),pos:new THREE.Vector3()};
 },
 step(r,K,p,stamp){
  let s=K.yurukosu386;
  if(!Number.isFinite(stamp)||!this.gate(r,K,p)){
   if(s){s.stamp=-1;s.ready=s.play=false;s.weight=0;}
   return;
  }
  const speed=p.moving,walk=speed>=1.64&&speed<=2.23&&K.omuz385?.weight===1,
   run=speed>=3.85&&speed<=5.4;
  if(!s){if(!walk)return;s=this.init(K);if(!s)return;}
  if(s.stamp!==stamp){
   const dt=stamp-s.stamp;
   if(dt<=0||dt>85){s.ready=s.play=false;s.weight=0;}
   if(s.ready&&run){
    s.play=true;s.start=s.stamp;s.lead=s.legs[0].ank.y<s.legs[1].ank.y?0:1;
    s.stop=0;s.heading=p.face;
   }
   s.stamp=stamp;
   if(s.play){
    const t=s.t=(stamp-s.start)*.001;
    if((!run||Math.abs(angDiff(p.face,s.heading))>.35)&&!s.stop){s.stop=stamp;s.gain=s.weight;}
    const cut=s.stop?ease180(1-(stamp-s.stop)/168):1;
    if(t>=.51||!cut){
     s.play=false;s.weight=0;
    }else{
     s.weight=ease180(t/.156)*ease180((.51-t)/.177);
     if(s.stop)s.weight=Math.min(s.weight,s.gain*cut);
     // One-shot key selection never wraps the last frame to the first.
     s.key=3+t*26/.51;
     s.phase=s.key/30;
    }
   }
   s.ready=walk&&!s.play;
   if(s.ready){
    for(let i=0;i<20;i++)s.hold[i].copy(s.tracks[i].quaternion);
    s.pos.copy(K.s.position);
    for(const l of s.legs){
     l.ank.setFromMatrixPosition(l.L.f.matrixWorld);
     readQuat180(l.L.f,l.boot,l.L.direct);
     l.plant=false;
    }
   }
  }
  if(s.play&&s.weight>0)this.pose(r,K,s);
 },
 pose(r,K,s){
  this.clip=this.clips[s.lead];this.keys=GECIS381.decode(this.clip);
  if(!this.keys)return;
  const capture=this.clip;
  // If the first contact is interrupted, fade both the captured guard
  // and the sole correction. A late second pin must not snap into place.
  const interrupted=s.stop>0&&s.stop-s.start<240;
  const release=interrupted?ease180(1-(s.stamp-s.stop)/168):1;
  const enter=interrupted?(s.stop-s.start<160?release:0):Number(s.t<.16);
  // Use the previous frame's displayed stride during the entry. The native
  // Omuzlu controller is no longer selected on the first sprint tick.
  for(const c of s.carry)readQuat180(c.bone,c.q,true);
  if(enter){
   for(let i=0;i<20;i++)s.tracks[i].quaternion.slerp(s.hold[i],enter);
   K.s.position.lerp(s.pos,enter);
  }
  RUN379.draw.call(this,r,K,s);
  for(const c of s.carry){
   const actual=readQuat180(c.bone,this.q,true);
   c.q.slerp(actual,Math.min(1,.049*s.weight/Math.max(1e-6,c.q.angleTo(actual))));
   c.bone.quaternion.copy(readQuat180(c.bone.parent,this.b,true).invert().multiply(c.q));
   c.bone.updateWorldMatrix(false,true);
  }
  const a=r.yaw.rotation.y;
  this.pole.set(Math.sin(a),0,Math.cos(a));
  for(const l of s.legs){
   const L=l.L,goal=l.point.setFromMatrixPosition(L.f.matrixWorld);
   const q=readQuat180(L.f,l.world,L.direct);
   const hip=this.v.setFromMatrixPosition(L.u.matrixWorld);
   l.pole.setFromMatrixPosition(L.l.matrixWorld).sub(hip);
   this.qv.subVectors(goal,hip).normalize();
   l.pole.addScaledVector(this.qv,-l.pole.dot(this.qv)).normalize();
   if(l.i===s.lead&&s.key<capture.lift+3){
    const w=interrupted&&s.stop-s.start<95?release:ease180((capture.lift+3-s.key)/6)*release;
    goal.lerp(l.ank,w);q.slerp(l.boot,w);
   }else if((!interrupted||l.plant)&&l.i!==s.lead&&s.key>=capture.down-1&&s.key<capture.off+4){
    if(!l.plant){l.hold.copy(goal);l.plant=true;}
    goal.lerp(l.hold,release*ease180((capture.off+4-s.key)/6));
   }
   const scale=this.v.setFromMatrixColumn(L.f.matrixWorld,1).length();
   let edge=this.v.copy(l.sole.fl).applyQuaternion(q).y;
   for(const vertex of YON384.toe[l.i?'r':'l'])edge=Math.min(edge,this.v.fromArray(vertex).applyQuaternion(q).y);
   const y=r.root.matrixWorld.elements[13]+.008-edge*scale;
   if(interrupted){
    const swing=s.stop-s.start>=95?s.lead:1-s.lead;
    if(l.i===swing)goal.y+=.11*scale*Math.sin(Math.PI*release);
    goal.y=Math.max(y,goal.y);
   }else if(goal.y<y)goal.y+=(y-goal.y)*(s.t<.1?Math.max(s.weight,.78):s.weight);
   if(s.t<.22)l.pole.lerp(this.pole,ease180((.22-s.t)/.095));
   // A nearly straight incoming knee can otherwise pick the opposite
   // pole from a residual millimetre of floor correction at the tail.
   const blend=interrupted?ease180(release/.18):s.t<.24?1:ease180((s.weight-.09)/.79);
   if(blend<1){
    l.a.copy(L.u.quaternion);l.b.copy(L.l.quaternion);l.c.copy(L.f.quaternion);
   }
   if(blend>0&&solveLeg180(L,goal,1,.43,l.pole,q)&&blend<1){
    L.u.quaternion.slerp(l.a,1-blend);L.l.quaternion.slerp(l.b,1-blend);
    L.f.quaternion.slerp(l.c,1-blend);L.u.updateWorldMatrix(false,true);
   }
  }
 }
};
{const before386c5=applyStance180;
 applyStance180=function(r,K,p=P,stamp=last){
  const out=before386c5.apply(this,arguments);
  if(r&&K?.s&&p===P&&p?.cls==='sovalye'&&p.rig===r)YURUKOSU386.step(r,K,p,stamp);
  return out;
 };
}
