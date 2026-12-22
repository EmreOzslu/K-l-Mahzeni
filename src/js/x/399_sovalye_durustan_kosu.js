/* 399 · ACCAD Male1_C01_StandToRun.bvh (41–71), CC BY 3.0.
   Reference shoulder and trunk readying when sprinting directly from stand. The gameplay root is untouched. */
const ATIL399={
 clip:/*CLIP399*/{"n":31,"first":41,"raw":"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"}/*END399*/,
 q:new THREE.Quaternion(),b:new THREE.Quaternion(),
 gate(r,K,p){
  return SET.atil399!==false&&IDLE375.gate(r,K,p)&&Z===TOWN&&!PANEL&&!r.kmPickup380&&
   !K.gecis381?.play&&!K.donus384?.weight&&!K.yurukosu386?.weight&&!K.fren387?.w&&!K.yavasla398?.w&&!r.vA&&!p.act&&!p.hurt&&
   Math.abs(angDiff(p.face,r.yaw.rotation.y))<.15;
 },
 init(K){
  const tracks=IDLE375.clip.names.map(n=>K.bones.find(x=>x.n===n)?.b);
  if(tracks.some(x=>!x))return null;
  const names=IDLE375.clip.names;
  return K.atil399={tracks,names,stamp:-1,state:0,hot:0,w:0,start:-1,tail:-1,
   outPose:tracks.map(()=>new THREE.Quaternion()),previous:tracks.map(()=>new THREE.Quaternion())};
 },
 keys(){
  if(!this.data){
   const a=atob(this.clip.raw);
   if(a.length!==this.clip.n*83*2)return null;
   this.data=Float32Array.from({length:a.length/2},(_,i)=>((a.charCodeAt(2*i)|(a.charCodeAt(2*i+1)<<8))<<16>>16)/32767);
  }
  return this.data;
 },
 step(r,K,p,stamp){
  let s=K.atil399;
  if(!this.gate(r,K,p)||!Number.isFinite(stamp)){if(s){s.state=s.hot=s.w=0;s.tail=s.start=s.stamp=-1;}return;}
  if(!s){s=this.init(K);if(!s)return;}
  const speed=p.moving||0,stand=speed<.08,run=speed>=3.83&&speed<=5.42,span=.50;
  if(stamp!==s.stamp){
   if(s.stamp<0||stamp-s.stamp>85){s.hot=s.state=0;s.start=s.tail=-1;}
   const dt=s.stamp<0?16.67:Math.min(35,Math.max(0,stamp-s.stamp));s.stamp=stamp;
   if(stand&&s.start<0&&s.tail<0){
    s.hot=Math.min(300,s.hot+dt);
    if(!K.fren387?.w&&!K.gecis381?.play){
     s.state=3;
     for(let k=0;k<20;k++)s.previous[k].copy(s.tracks[k].quaternion);
    }
   }
   if(run&&s.state===3&&s.hot>=115&&s.start<0){s.start=stamp;s.state=s.hot=0;}
   if(!stand&&!run&&s.start<0)s.state=s.hot=0;
   if(s.start>=0&&!run){s.tail=stamp;s.gain=s.w;s.start=-1;}
   if(s.start>=0&&(stamp-s.start)*.001>=span)s.start=-1;
   if(s.tail>=0&&(stamp-s.tail)>155)s.tail=-1;
  }
  if(s.tail>=0){
   s.w=s.gain*ease180(1-(stamp-s.tail)/155);
   // A renewed run owns feet immediately. Only torso and arms ease out.
   for(let i=0;i<20;i++){const n=s.names[i];if(!/^(pelvis|thigh|calf|foot)/.test(n))s.tracks[i].quaternion.slerp(s.outPose[i],s.w);}
   if(s.w>0)K.s.updateMatrixWorld(true);return;
  }
  if(s.start<0){s.w=0;return;}
  const F=this.keys();if(!F)return;const c=this.clip,t=(stamp-s.start)*.001,x=t/span*(c.n-1),i=Math.min(c.n-2,Math.floor(x)),u=x-i;
  const rise=ease180(t/.15),w=s.w=rise*ease180((span-t)/.17),outgoing=t<.15;
  const a0=i*83,b0=a0+83;
  for(let k=0,a=a0+3,b=b0+3;k<20;k++,a+=4,b+=4){
   const q=s.tracks[k].quaternion;
   const name=s.names[k];
   if(!/^(spine|neck|head|clavicle|upperarm|lowerarm|hand)/.test(name)){
    // The standard running and standing layers own the legs.

    continue;
   }
   if(outgoing)q.slerp(s.previous[k],.55*(1-rise));
   q.slerp(this.q.fromArray(F,a).normalize().slerp(this.b.fromArray(F,b).normalize(),u),w*.58);
  }
  K.s.updateMatrixWorld(true);
  for(let k=0;k<20;k++)s.outPose[k].copy(s.tracks[k].quaternion);
 }
};
{const before399=applyStance180;applyStance180=function(r,K,p=P,stamp=last){
 const value=before399.apply(this,arguments);
 if(r&&K?.s&&p===P&&p?.rig===r&&p?.cls==='sovalye')ATIL399.step(r,K,p,stamp);
 return value;
};}
