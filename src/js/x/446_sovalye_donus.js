/* 446 · Şövalye: Yarma'nın son temasından beklemeye geçerken tabanları
   bir karede açma. Son pozun iki basışını yalnız kısa görsel çıkışta bırak. */
const DONUS446=(()=>{
 const toe=new THREE.Vector3(),goal=new THREE.Vector3(),inv=new THREE.Matrix4(),q=new THREE.Quaternion();
 function draw(r,K,p){
  let m=K.donus446;
  if(m)m.active=false;
  if(p!==P||p.cls!=='sovalye'||p.rig!==r||r.kg170!==K||!K.s?.visible||
     p.combo!==2||p.actSk!==SKILLS.s_yarma||p.actContactStamp07!==p.actStamp||
     Z?.kind!=='dungeon'||!gate180(p,r)||SET.nf12||KOR182.reduce.matches||
     p.hurt>0||p.moving>.05||r.gm||r.whiff324?.on||CHG10.on||!CLS17.on||VK72.cur||VK72.preview||
     r.wm10!=='sword'||p.eq?.weapon?.base!=='Kül Kılıcı'||!r.weapon?.visible||
     r.weapon.parent!==r.handR||r.weaponL10?.visible||r.book2?.visible||K.sole?.length!==2){
   if(m)m.ready=false;
   return;
  }
  const legs=K.yarma396?.legs;
  if(p.act){
   if(m)m.ready=false;
   const hit=currentCast271;
   if(!(p.actDur-p.actT>=0&&p.actDur-p.actT<.085)||!legs||!DUEL279.owns()||
      r.m215?.stamp!==p.actStamp||r.m215.view?.act!=='c17_267_sword_2'||
      !hit?.confirmed||!hit.fin||hit.stamp!==p.actStamp||hit.z!==Z||hit.r!==r||
      hit.cast?.sk!==p.actSk||hit.w!==r.weapon||hit.cast.combo!==2)return;
   if(!m)m=K.donus446={from:[new THREE.Vector3(),new THREE.Vector3()]};
   for(let i=0;i<2;i++)m.from[i].copy(K.sole[i].fl).applyMatrix4(legs[i].f.matrixWorld);
   m.zone=Z;m.stamp=p.actStamp;m.t=T;m.x=p.x;m.z=p.z;m.yaw=r.yaw.rotation.y;m.w=r.weapon;m.ready=true;
   return;
  }
  if(!m?.ready)return;
  const elapsed=T-m.t;
  if(!legs||!(elapsed>=0&&elapsed<.166)||p.actT<p.actDur||m.zone!==Z||m.stamp!==p.actStamp||
     m.w!==r.weapon||Math.abs(p.x-m.x)+Math.abs(p.z-m.z)>.004||
     Math.abs(angDiff(r.yaw.rotation.y,m.yaw))>.035){m.ready=false;return;}
  const w=.70*(1-ease180(elapsed/.166));
  for(let i=0;i<2;i++){
   const L=legs[i],v=m.from[i];
   toe.copy(K.sole[i].fl).applyMatrix4(L.f.matrixWorld);
   // Dizi ikinci kez çözme. Her bacağın mevcut şeklini koruyup kalça
   // yuvasının yerel uzayında yalnız taban yönünü birkaç derece yumuşat.
   goal.copy(toe).lerp(v,w);goal.y=toe.y;
   inv.copy(L.u.parent.matrixWorld).invert();
   toe.applyMatrix4(inv).sub(L.u.position).normalize();
   goal.applyMatrix4(inv).sub(L.u.position).normalize();
   if(toe.dot(goal)<.996)continue;
   q.setFromUnitVectors(toe,goal);
   L.u.quaternion.premultiply(q).normalize();
   L.u.updateWorldMatrix(false,true);
  }
  m.active=true;
 }
 return {draw};
})();
{const before446=applyStance180;applyStance180=function(r,K,p=P){
 const out=before446.apply(this,arguments);
 if(r&&K&&p?.cls==='sovalye'&&(K.donus446?.ready||p.actSk===SKILLS.s_yarma&&p.combo===2))
  DONUS446.draw(r,K,p);
 return out;
};}
