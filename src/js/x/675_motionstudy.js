/* AshEngine · contact-relative visual motion, evaluated after the body layers.
   No gameplay displacement. Rapier samples baked by tools/motion675/spring.cjs. */
const MOTION675=(()=>{
 const V=()=>new THREE.Vector3(),Q=()=>new THREE.Quaternion();
 const up=V().set(0,1,0),axis=V(),shift=V(),tmp=V(),inv=new THREE.Matrix3(),rot=Q(),parent=Q(),pitch=Q();
 const springs=[[0,.818,1,.828,.53,.249,.048,-.061,-.098,-.09,-.042,-.011,0],
                [0,1,.999,.495,-.006,-.255,-.251,-.123,.003,.065,.042,.01,0]];
 function init(K,mage){
  const bone=n=>K.bones.find(b=>b.n===n)?.b;
  const torso=['pelvis','spine_01','spine_03','head'].map(bone);
  const legs=['l','r'].map(s=>({link:leg180(K,s),ankle:V(),pole:V(),shoe:Q()}));
  const proxy=new THREE.Object3D(),mixer=new THREE.AnimationMixer(proxy),samples=springs[+mage];
  const track=new THREE.NumberKeyframeTrack('.position[x]',samples.map((_,i)=>i/12),samples);
  mixer.clipAction(new THREE.AnimationClip('settle675',1,[track])).play();
  return {proxy,mixer,legs,torso,ok:torso.every(Boolean)&&legs.every(l=>l.link?.direct)};
 }
 function turn(b,yaw,lean){
  b.parent.getWorldQuaternion(parent).invert();
  rot.setFromAxisAngle(up,yaw).multiply(pitch.setFromAxisAngle(axis,lean));
  b.quaternion.premultiply(rot.premultiply(parent).multiply(parent.invert()));
  b.updateWorldMatrix(false,false);
 }
 function enabled(){
  return SET.motion675!==false&&!LOW&&Z?.kind==='dungeon'&&!SET.nf12&&!KOR182.reduce.matches;
 }
 function pose(r,K,p){
  const tail=K.flow675?.tail;
  if(tail&&(p.moving||p.hurt>0||p.dead||p.roll>0||tail.zone!==Z||p.actStamp!==tail.stamp||T>=tail.end))K.flow675.tail=null;
  const follow=K.flow675?.tail&&!p.act&&tail&&tail.zone===Z&&tail.stamp===p.actStamp&&T<tail.end&&!p.moving;
  if((!p.act&&!follow)||!enabled()||!K.s?.visible||K!==r.kg170||!gate180(p,r)||p.hurt>0||r.gm||
     CHG10.on||VK72.cur||VK72.preview||p.act==='rollstrike'||(!follow&&!(p.actDur>.15)))return;
  const sk=follow?SKILLS.s_ezici:p.actSk,mage=p.cls==='cadi',fire=sk===SKILLS.c_atestopu;
  if(mage?(!fire&&sk!==SKILLS.c_kivilcim):
    (p.cls!=='sovalye'||(r.wm10!=='sword'&&r.wm10!=='great')||
     (sk!==SKILLS.s_yarma&&sk!==SKILLS.s_ezici&&sk!==SKILLS.s_deprem)||
     (sk===SKILLS.s_yarma&&p.combo>=2)))return;
  const m=K.flow675||(K.flow675=init(K,mage));
  if(!m.ok)return;
  // Ezici can schedule contact beyond the last body key (350 ms vs 390 ms).
  // Finish the draw at the old boundary. Only resume on the actual event clock.
  const contact=p.actContactStamp07===p.actStamp&&p.actContact07>0?p.actContact07:p.actDur*.46;
  const late=!follow&&sk===SKILLS.s_ezici&&contact>=p.actDur;
  if(late&&(!tail||tail.stamp!==p.actStamp||tail.zone!==Z)){
   const start=T-p.actT+contact;
   m.tail={start,end:start+.21,stamp:p.actStamp,zone:Z};
  }
  const u=follow?1:unit180(TEMAS272.phase(p)/p.actDur);
  const at=late?1:follow?0:clamp(contact/p.actDur,.14,.98);
  const a=follow?1:u/at,b=follow?unit180((T-tail.start)/.21):late?0:unit180((u-at)/(1-at));
  const load=ease180(a/.58)*(1-ease180((a-.58)/.42));
  if(!load&&(b<=0||b>=1))return;
  m.mixer.setTime(b);
  const kick=m.proxy.position.x;
  const reverse=!mage&&sk===SKILLS.s_yarma&&p.combo===1?-1:1;
  const power=mage?(fire?1:.61):sk===SKILLS.s_yarma?.7:1;
  const yaw=r.yaw.rotation.y,s=Math.sin(yaw),c=Math.cos(yaw);
  axis.set(c,0,-s);
  // Opposing shoulders on the draw. Sword follows through, cast pushes back.
  const twist=reverse*power*(mage?-.23*load+.16*kick:.31*load-.29*kick);
  const lean=power*(mage?.115*load-.19*kick:-.13*load+.17*kick);
  const travel=power*(mage?.864:.948)*(mage?.03*load-.066*kick:-.065*load+.057*kick);
  for(const l of m.legs){
   const {u,l:k,f}=l.link;
   l.ankle.setFromMatrixPosition(f.matrixWorld);
   l.pole.setFromMatrixPosition(k.matrixWorld).sub(tmp.setFromMatrixPosition(u.matrixWorld)).normalize();
   readQuat180(f,l.shoe,true);
  }
  shift.set(s*travel,-Math.abs(travel)*.76,c*travel);
  K.s.position.add(shift.applyMatrix3(inv.setFromMatrix4(K.s.parent.matrixWorld).invert()));
  const [pelvis,waist,chest,head]=m.torso;
  turn(pelvis,.22*twist,0);
  turn(waist,.32*twist,.55*lean);
  turn(chest,.46*twist,.45*lean);
  turn(head,-.84*twist,-.72*lean);
  for(const l of m.legs){
   l.link.u.updateWorldMatrix(false,true);
   solveLeg180(l.link,l.ankle,1,.16,l.pole,l.shoe);
  }
  K.s.updateMatrixWorld(true);
  return true;
 }
 // Pose and predicted motion matching inside one semantic slot. Respect shuffle without replacement.
 function score(B,row){
  let sum=0;
  const raw=MOCAP588.raw;
  for(let j=0,i=row[5];j<B.length;j++,i+=4){
   const q=B[j].quaternion;
   sum+=1-Math.min(1,Math.abs(q.x*raw[i]+q.y*raw[i+1]+q.z*raw[i+2]+q.w*raw[i+3])/32767);
  }
  return sum+COMBAT740.velocityCost(B,row);
 }
 const pick=MOCAP588.pick;
 MOCAP588.pick=function(y){
  const first=pick.call(this,y);
  if(!first||!enabled()||!P.rig?.kg170)return first;
  const c=this.cls(),bag=this.bag[c+y];
  if(!bag.length)return first;
  const rows=this.by[c][y],B=MOCAP455.bones(P.rig.kg170);
  if(!B.length)return first;
  const index=rows.findIndex(r=>r.d===first);
  if(index<0)return first;
  let best=score(B,rows[index]),slot=-1;
  for(let i=0;i<bag.length;i++){
   const cost=score(B,rows[bag[i]]);
   if(cost<best){best=cost;slot=i;}
  }
  if(slot<0)return first;
  const winner=bag[slot];bag[slot]=index;
  return this.clip(rows[winner]);
 };
 return {pose,score};
})();
{
 const prev675=applyStance180;
 applyStance180=function(r,K,p=P){
  const out=prev675.apply(this,arguments);
  if(p===P&&r===p?.rig&&K?.bones){
   COMBAT740.pose(r,K,p);
   MOTION675.pose(r,K,p);
  }
  return out;
 };
}
