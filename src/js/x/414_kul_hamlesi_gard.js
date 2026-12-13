/* 414 · Kül Hamlesi normal bitişi. Son çizilen üst gövdeyi ve kılıç
   yönünü kısa bir gard geçişiyle bırak. Ayak, temas ve komutlar değişmez. */
const GARD414=(()=>{
 const names=['spine_01','spine_02','spine_03','clavicle_l','clavicle_r',
  'upperarm_l','lowerarm_l','upperarm_r','lowerarm_r','neck_01','head'];
 const q=new THREE.Quaternion(),a=new THREE.Quaternion(),b=new THREE.Quaternion();
 const v=new THREE.Vector3();
 function step(r,K,p){
  let m=K.gard414;
  const arm=r.armR,elbow=r.elbowR;
  if(m)m.w=0;
  if(!arm?.parent||elbow?.parent!==arm||p!==P||p.cls!=='sovalye'||p.rig!==r||
   !gate180(p,r)||SET.nf12||KOR182.reduce.matches||!CLS17.on||p.hurt>0||r.gm||CHG10.on||
   Z?.kind!=='dungeon'||!K.s?.visible||K!==r.kg170||r.wm10!=='sword'||
   p.eq?.weapon?.base!=='Kül Kılıcı'||!r.weapon?.visible||r.weapon.parent!==r.handR||
   r.shield?.visible||r.weaponL10?.visible||VK72.cur||VK72.preview){
   if(m)m.last=-1;
   return;
  }
  if(p.act){
   if(p.actSk!==SKILLS.s_hamle||p.act==='rollstrike'||p.leap||
     !(p.actDur>.3&&p.actT>p.actDur-.048)||K.kul371?.serial!==p.actStamp){
    if(m)m.last=-1;
    return;
   }
   if(!m||m.arm!==arm){
    const joints=names.map(n=>K.bones.find(e=>e.n===n)?.b);
    if(joints.some(j=>!j?.parent))return;
    m=K.gard414={arm,joints,from:joints.map(()=>new THREE.Quaternion()),dir:new THREE.Quaternion(),grip:new THREE.Vector3(),bladeAt:-1,last:-1,w:0};
   }
   for(let j=0;j<m.joints.length;j++)m.from[j].copy(m.joints[j].quaternion);
   m.last=T;m.owner=p.actStamp;m.weapon=r.weapon;m.zone=Z;
   return;
  }
  if(!m||m.last<0||m.owner!==p.actStamp||m.zone!==Z||m.weapon!==r.weapon||
   p.actT<p.actDur||r.vA){if(m)m.last=-1;return;}
  const w=(1-ease180((T-m.last-.009)/.145))*(1-ease180(((p.moving||0)-.24)/.80));
  if(!(w>.002)){m.last=-1;return;}
  for(let j=0;j<m.joints.length;j++)m.joints[j].quaternion.slerp(m.from[j],w);
  m.joints[0].updateWorldMatrix(false,true);
  m.w=w;
 }
 function blade(r,W,grip,p=P){
  const K=r.kg170,m=K?.gard414;
  if(!m||m.last<0||m.weapon!==W||m.owner!==p.actStamp||m.zone!==Z)return;
  if(p.act){
   if(m.last!==T||p.actSk!==SKILLS.s_hamle)return;
   m.grip.copy(grip);r.yaw.worldToLocal(m.grip);
   r.yaw.getWorldQuaternion(q).invert();
   m.dir.copy(q).multiply(W.getWorldQuaternion(a));m.bladeAt=T;
   return;
  }
  const w=m.w;
  if(m.bladeAt!==m.last||!(w>.002))return;
  grip.lerp(r.yaw.localToWorld(v.copy(m.grip)),w);
  q.copy(m.dir).premultiply(r.yaw.getWorldQuaternion(a))
   .premultiply(W.parent.getWorldQuaternion(b).invert());
  // Blend inside the grip solver's input; both palms follow the new blade.
  W.quaternion.slerp(q,w);
  W.updateWorldMatrix(false,true);
 }
 return {step,blade};
})();
{const before414=applyStance180;applyStance180=function(r,K,p=P){
 const out=before414.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='sovalye'&&(p.actSk===SKILLS.s_hamle||K.gard414))GARD414.step(r,K,p);
 return out;
};}
