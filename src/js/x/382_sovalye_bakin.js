/* 382 · Durağan Kül Şövalyesi çevreye bakış.
   ACCAD / The Ohio State University Open Motion Project,
   Male1_A4_LookAround.bvh, 12–71, CC BY 3.0; source retargeted for the Knight.
   https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
   https://creativecommons.org/licenses/by/3.0/ */
const BAKIN382={
 clip:/*CLIP382*/{"frames":60,"span":2.05,"names":["pelvis","spine_01","spine_02","spine_03","neck_01","head","thigh_l","thigh_r","calf_l","calf_r","foot_l","foot_r"],"raw":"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"}/*END382*/,
 gate(r,K,p){
  return IDLE375.gate(r,K,p)&&SET.bakin382!==false&&K.idle375?.weight===1&&
   K.pin>.95&&Z===TOWN&&!r.kmPickup380&&!K.gecis381?.play&&!K.run379?.weight&&
   FULLWALK377.mix<.001&&(p.moving||0)<.07&&(r.st12?.lsp||0)<.14&&
   !p.act&&!r.vA&&!PANEL&&Math.abs(angDiff(p.face,r.yaw.rotation.y))<.11&&
   Math.hypot(INP.mv.x,INP.mv.z)<.10;
 },
 init(K,stamp){
  const c=this.clip, tracks=c.names.map(n=>K.bones.find(x=>x.n===n)?.b);
  if(tracks.some(x=>!x))return null;
  const gaze=c.names.map((name,i)=>({bone:tracks[i],name,q:new THREE.Quaternion()})).filter(x=>x.name==='head'||x.name==='neck_01');
  if(!this.keys){
   const data=atob(c.raw);
   if(data.length!==c.frames*(c.names.length*4+3)*2)return null;
   this.keys=Float32Array.from({length:data.length/2},(_,i)=>((data.charCodeAt(2*i)|(data.charCodeAt(2*i+1)<<8))<<16>>16)/32767);
  }
  return K.bakin382={tracks,gaze,from:stamp,tail:-1,used:false,w:0,q:new THREE.Quaternion(),b:new THREE.Quaternion(),pos:new THREE.Vector3()};
 },
 step(r,K,p,stamp){
  let s=K.bakin382;
  if(!this.gate(r,K,p)||!Number.isFinite(stamp)){
   if(!s)return;
   if(s.w>.001)s.tail=stamp;
   s.from=-1;s.used=false;s.w=0;
   // Only the visible gaze eases out on simple movement. Feet, body and all
   // action/input mechanics hand off immediately. No writes in fallback modes.
   if(s.tail>=0&&stamp-s.tail<115&&!LOW&&!KOR182.reduce.matches&&!p.act&&!p.hurt&&
      Z===TOWN&&IDLE375.gate(r,K,p)&&!K.run379?.weight){
    const w=ease180(1-(stamp-s.tail)/115);
    for(const x of s.gaze)x.bone.quaternion.slerp(x.q,w);
    K.s.updateMatrixWorld(true);
   }else s.tail=-1;
   return;
  }
  if(!s){s=this.init(K,stamp);if(!s)return;}
  if(s.from<0){s.from=stamp;s.tail=-1;}
  const c=this.clip,age=(stamp-s.from)*.001-6.8;
  if(age<0||s.used){s.w=0;return;}
  if(age>=c.span){s.w=0;s.used=true;return;}
  const w=s.w=ease180(age/.31)*ease180((c.span-age)/.32);
  if(w<=0)return;
  const x=(c.frames-1)*age/c.span,i=Math.min(c.frames-2,Math.floor(x)),u=x-i, stride=c.names.length*4+3,F=this.keys;
  let a=i*stride,b=a+stride;
  const q=s.q,Q=s.b,target=s.pos.fromArray(F,a);
  target.x+=(F[b]-target.x)*u;target.y+=(F[b+1]-target.y)*u;target.z+=(F[b+2]-target.z)*u;
  target.multiplyScalar(K.s.scale.y);target.y+=K.idle375.ground;
  K.s.position.lerp(target,w);
  a+=3;b+=3;
  for(let j=0;j<s.tracks.length;j++,a+=4,b+=4){
   q.fromArray(F,a).normalize().slerp(Q.fromArray(F,b).normalize(),u);
   s.tracks[j].quaternion.slerp(q,w);
  }
  for(const x of s.gaze)x.q.copy(x.bone.quaternion);
  K.s.updateMatrixWorld(true);
 }
};
{const before382=applyStance180;applyStance180=function(r,K,p=P,stamp=last){
 const out=before382.apply(this,arguments);
 if(r&&K?.s&&p===P&&p?.cls==='sovalye')BAKIN382.step(r,K,p,stamp);
 return out;
};}
