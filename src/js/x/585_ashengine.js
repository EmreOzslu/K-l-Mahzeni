/* AshEngine · oyun ve 3B prova aynı yerel eklem geçişini kullanır. */
const AshEngine585=(()=>{
 const upper=/^(spine_0[123]|neck_01|head|clavicle_[lr]|upperarm_[lr]|lowerarm_[lr]|hand_[lr])$/;
 function weight(t,curve='smooth'){
  t=Math.max(0,Math.min(1,t));
  return curve==='linear'?t:curve==='quick'?1-(1-t)**3:t*t*(3-2*t);
 }
 // Snapshot the last displayed local pose, including an interrupted blend.
 // Never interpolate root translation, world heading or the gameplay clock.
 function channels(bones,all=false){
  return bones.filter(b=>upper.test(b.name)||all&&/^(pelvis|thigh_[lr]|calf_[lr]|foot_[lr]|ball_[lr])$/.test(b.name))
   .map(b=>({b,from:b.quaternion.clone(),last:b.quaternion.clone()}));
 }
 function blend(list,w){
  for(let i=0;i<list.length;i++){
   const c=list[i],q=c.b.quaternion;
   if(w<1)q.slerp(c.from,1-w).normalize();
   c.last.copy(q);
  }
 }
 function apply(r,K,p,stamp){
  if(!K||!p||r!==p.rig)return;
  let s=K.ash585;
  if(!gate180(p,r)||SET.ash585===false||KOR182.reduce.matches||!K.s?.visible||
     p.hurt>0||p.act==='rollstrike'||(p.cls!=='sovalye'&&p.cls!=='cadi')){
   if(s)s.ready=false;
   return;
  }
  if(!s){
   const list=channels(K.bones.map(o=>o.b));
   s=K.ash585={list,ready:false,root:list.find(c=>c.b.name==='spine_01')?.b};
  }
  const action=!!p.act,clip=K.motion180?.clip;
  const mode=action?3:clip==='run'?2:clip==='walk'?1:clip==='idle'?0:p.moving>2.2?2:p.moving>.24?1:0;
  const fresh=!s.ready||p!==s.player||s.zone!==Z||stamp<s.stamp||stamp-s.stamp>220||
   Math.abs(p.x-s.x)+Math.abs(p.z-s.z)>1.6;
  if(fresh){
   s.ready=true;s.zone=Z;s.player=p;s.duration=0;s.w=1;
  }else if(mode!==s.mode||action&&p.actStamp!==s.id){
   for(const c of s.list)c.from.copy(c.last);
   s.start=stamp;
   s.duration=action?Math.min(90,(p.actDur||.3)*230):s.mode===3?130:155;
  }
  s.stamp=stamp;s.mode=mode;s.id=p.actStamp;s.x=p.x;s.z=p.z;
  let u=s.duration?(stamp-s.start)/s.duration:1;
  if(action){
   const at=p.actContactStamp07===p.actStamp?p.actContact07:null;
   if(Number.isFinite(at))u=at<=0?1:Math.max(u,(p.actT||0)/(at*.85));
  }
  s.w=weight(u,action?'quick':'smooth');
  blend(s.list,s.w);
  if(s.w<1&&s.root)s.root.updateWorldMatrix(true,true);
 }
 return {channels,weight,blend,apply};
})();
if(typeof applyStance180==='function'){
 const prev585=applyStance180;
 applyStance180=function(r,K,p=P,stamp=last){
  const out=prev585.apply(this,arguments);
  if(p===P)AshEngine585.apply(r,K,p,stamp);
  return out;
 };
}
