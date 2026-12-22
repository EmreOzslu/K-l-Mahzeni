/* 413 · Kül Hamlesi. Başlangıç Kül Kılıcı: prova 355 / 371'in iniş yayı.
   Oyun konumu, takla, hasar, tutuş grupları ve zemin olayı değişmez. */
const KUL413=(()=>{
 const q=new THREE.Quaternion(),d=new THREE.Quaternion(),parent=new THREE.Quaternion(),
 axis=new THREE.Vector3(),move=new THREE.Vector3(),v=new THREE.Vector3(),inv=new THREE.Matrix4();
 function step(r,K,p){
  let m=K.kul413;
  const arm=r.armR;
  if(m&&m.arm===arm&&arm.quaternion.equals(m.out)){
   arm.quaternion.copy(m.base);arm.updateWorldMatrix(false,true);
  }
  if(!arm?.parent||p!==P||p.rig!==r||p.cls!=='sovalye'||p.actSk!==SKILLS.s_hamle||
   MODE!=='play'||LOW||!enabled173()||SET.motion180===false||p.dead||p.riding||p.jump||p.whirl||p.dashS||p.ail?.frozen||r.roll10||!p.act||p.act==='rollstrike'||(!p.leap&&!gate180(p,r))||SET.nf12||KOR182.reduce.matches||!CLS17.on||
   p.hurt>0||p.roll||r.gm||CHG10.on||Z?.kind!=='dungeon'||!K.s?.visible||
   K!==r.kg170||r.wm10!=='sword'||p.eq?.weapon?.base!=='Kül Kılıcı'||
   !r.weapon?.visible||r.weapon.parent!==r.handR||r.weaponL10?.visible||
   VK72.cur||VK72.preview)return;
  const l=p.leap,mark=K.kul371;
  if(!mark||mark.serial!==p.actStamp||mark.zone!==Z||l&&l.s?.sk!==p.actSk)return;
  const span=p.actDur-mark.dur;
  if(!(span>.11))return;
  const t=l?l.t-l.dur:p.actT-mark.dur;
  // Unit-interval curves keep the original 355 torso arc and rest frames.
  // The first grounded simulation frame is allowed a short contact hold.
  const inW=ease180((t+.103)/.101);
  const outW=1-ease180((t-.006)/Math.min(.13,span-.012));
  const w=inW*(1-ease180((t-.004)/Math.min(.076,span-.012)));
  if(w<=.0001&&(l||outW<=.0001))return;
  if(!m||m.arm!==arm)m=K.kul413={arm,base:new THREE.Quaternion(),out:new THREE.Quaternion()};
  if(w>.0001){
  m.base.copy(arm.quaternion);
  r.yaw.getWorldQuaternion(q);arm.parent.getWorldQuaternion(parent);
  axis.set(1,0,0).applyQuaternion(q).applyQuaternion(parent.invert());
  arm.quaternion.premultiply(d.setFromAxisAngle(axis,.69*w));
  m.out.copy(arm.quaternion);
  arm.updateWorldMatrix(false,true);
  }
  if(l||t<0||K.sole?.length!==2)return;
  // Visual-only compression after impact. Keep both original foot offsets,
  // and never force a low animation to sink through the floor.
  let low=Infinity;
  for(const f of K.sole)low=Math.min(low,v.copy(f.fl).applyMatrix4(f.f.matrixWorld).y);
  const floor=r.root.matrixWorld.elements[13];
  const delta=clamp(low-floor-.029,0,.13)*ease180(t/.029)*outW;
  if(delta<.0001)return;
  inv.copy(K.s.parent.matrixWorld).invert();
  move.set(0,-delta,0).applyMatrix4(inv).sub(v.set(0,0,0).applyMatrix4(inv));
  K.s.position.add(move);K.s.updateWorldMatrix(false,true);
 }
 return {step};
})();
{const before413=applyStance180;applyStance180=function(r,K,p=P){
 const out=before413.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='sovalye'&&(p.actSk===SKILLS.s_hamle||K.kul413))KUL413.step(r,K,p);
 return out;
};}
