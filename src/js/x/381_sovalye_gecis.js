/* 381 · Kül Şövalyesi · ACCAD Open Motion Project, The Ohio State University.
   https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
   CC BY 3.0 https://creativecommons.org/licenses/by/3.0/
   Workshop Male1_B1_StandToWalk and Male1_B2_WalkToStand, activity windows only.
   Retargeted and time-scaled on sovalye.glb. Bake: tools/mocap_gecis381.py.
   Animation-only: do not write the player's position, velocity, gait clock or camera. */
const GECIS381={
 clips:/*CLIP381*/{"walk_start":{"n":19,"raw":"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"},"walk_stop":{"n":20,"raw":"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"}}/*END381*/,
 q:new THREE.Quaternion(),b:new THREE.Quaternion(),v:new THREE.Vector3(),pole:new THREE.Vector3(),target:new THREE.Vector3(),
 gate(r,K,p){
  return p?.cls==='sovalye'&&K?.s&&Z===TOWN&&SET.gecis381!==false&&
   !r.kmPickup380&&!PANEL&&!p.tpCast&&!p.tpBack&&!p.dashS&&
   Math.abs(angDiff(p.face,r.yaw.rotation.y))<.28&&IDLE375.gate(r,K,p);
 },
 bind(K){
  const tracks=IDLE375.clip.names.map(n=>K.bones.find(e=>e.n===n)?.b);
  if(tracks.length!==20||tracks.some(b=>!b)||K.sole?.length!==2)return;
  const foot=leg180(K,'r'),sole=K.sole.find(e=>e.f===foot?.f);
  if(!foot||!sole)return;
  return K.gecis381={stamp:-1,mode:0,play:'',weight:0,t:0,tracks,foot,sole,
   tail:0,prev:tracks.map(()=>new THREE.Quaternion()),origin:new THREE.Vector3(),
   hold:tracks.map(()=>new THREE.Quaternion()),pos:new THREE.Vector3(),anchor:new THREE.Vector3()};
 },
 decode(c){
  if(c.keys)return c.keys;
  const data=atob(c.raw);
  if(data.length!==c.n*83*2)return null;
  return c.keys=Float32Array.from({length:data.length/2},(_,i)=>((data.charCodeAt(2*i)|(data.charCodeAt(2*i+1)<<8))<<16>>16)/32767);
 },
 step(r,K,p,stamp){
  let s=K.gecis381;
  if(!this.gate(r,K,p)||!Number.isFinite(stamp)){
   if(s){s.stamp=-1;s.play='';s.mode=s.weight=s.tail=0;}
   return;
  }
  const speed=p.moving||0,mode=speed<.08?1:speed>=1.35&&speed<=2.32?2:0;
  if(!s){if(!mode)return;s=this.bind(K);if(!s)return;}
  if(stamp!==s.stamp){
   const dt=stamp-s.stamp;
   if(dt>85||dt<0||!mode){s.play='';s.mode=s.weight=s.tail=0;}
   // Arm only from a settled bank pose. A tap, reversal or urgent action
   // does not create a second pending transition. Never queue movement.
   if(s.play&&mode!==s.to){
    // A short tap or quick restart relinquishes the source immediately.
    // Blend out the last displayed frame, never a future pose or stale input.
    s.play='';s.weight=0;s.tail=1;s.released=stamp-dt;s.mode=0;
   }
   if(s.tail>0)s.tail=ease180(1-(stamp-s.released)/160);
   if(!s.play&&!s.tail&&s.mode&&mode&&mode!==s.mode&&(mode===1||speed>=1.64&&speed<=2.23)){
    s.play=mode===2?'walk_start':'walk_stop';s.to=mode;s.start=stamp-dt;
    s.yaw=r.yaw.rotation.y;s.mode=0;
   }
   s.stamp=stamp;
   if(s.play){
    const enter=s.to===2,dt=(stamp-s.start)*.001;
    s.t=dt/(enter?.51:.58);
    if(s.t>=1||Math.abs(angDiff(s.yaw,r.yaw.rotation.y))>.30){
     s.play='';s.weight=0;
    }else{
     s.into=dt<(enter?.165:.22);
     s.weight=s.into?ease180(dt/(enter?.165:.22)):ease180((1-s.t)/(enter?.35:.34));
    }
   }
   if(!s.play&&!s.tail){
    s.mode=mode===1&&K.idle375?.weight>.96?1:mode===2&&FULLWALK377.mix>.98?2:0;
    if(s.mode){
     s.pos.copy(K.s.position);
     for(let i=0;i<20;i++)s.hold[i].copy(s.tracks[i].quaternion);
     s.anchor.setFromMatrixPosition(s.foot.f.matrixWorld);
    }
   }
  }
  if(s.play&&s.weight>0){
   this.pose(r,K,s);
   s.origin.copy(K.s.position);
   for(let i=0;i<20;i++)s.prev[i].copy(s.tracks[i].quaternion);
  }else if(s.tail>0){
   K.s.position.lerp(s.origin,s.tail);
   for(let i=0;i<20;i++)s.tracks[i].quaternion.slerp(s.prev[i],s.tail);
   K.s.updateMatrixWorld(true);
  }
 },
 pose(r,K,s){
  const c=this.clips[s.play],F=this.decode(c);if(!F)return;
  const x=s.t*(c.n-1),i=Math.floor(x),u=x-i,w=s.weight;
  let a=83*i,b=a+83;
  const target=this.v.fromArray(F,a);
  target.x+=(F[b]-target.x)*u;target.y+=(F[b+1]-target.y)*u;target.z+=(F[b+2]-target.z)*u;
  target.multiplyScalar(K.s.scale.y);
  const m=r.body.matrixWorld.elements;
  target.y+=(r.root.matrixWorld.elements[13]+.014-m[13])/Math.max(.01,m[5]);
  // The leading edge fades from the last displayed stance, not the incoming
  // loop. In the middle the captured pose owns all 20 local tracks outright.
  if(s.into)K.s.position.copy(s.pos);
  if(w===1)K.s.position.copy(target);else K.s.position.lerp(target,w);
  a+=3;b+=3;
  for(let k=0;k<20;k++,a+=4,b+=4){
   const q=s.tracks[k].quaternion;
   this.q.fromArray(F,a).normalize().slerp(this.b.fromArray(F,b).normalize(),u);
   if(s.into)q.copy(s.hold[k]);
   if(w===1)q.copy(this.q);else q.slerp(this.q,w);
  }
  K.s.updateMatrixWorld(true);
  const pin=s.to===2?ease180((.67-s.t)/.14):ease180((.5-s.t)/.29);
  if(pin>0){
   const L=s.foot;
   this.pole.setFromMatrixPosition(L.l.matrixWorld).sub(this.v.setFromMatrixPosition(L.u.matrixWorld));
   const target=this.target.copy(s.anchor);
   const off=this.v.copy(s.sole.fl).applyMatrix4(L.f.matrixWorld).y-L.f.matrixWorld.elements[13];
   target.y+=(r.root.matrixWorld.elements[13]+.012-off-target.y)*ease180(s.t/.2);
   solveLeg180(L,target,pin,.31,this.pole);
  }
 }
};
if(typeof IDLE375!=='undefined'&&typeof FULLWALK377!=='undefined'&&typeof RUN379!=='undefined'){
 const before381=applyStance180;
 applyStance180=function(r,K,p=P,stamp=last){
  const out=before381.apply(this,arguments);
  if(r&&K?.s&&p?.cls==='sovalye'&&r===p.rig)GECIS381.step(r,K,p,stamp);
  return out;
 };
}
