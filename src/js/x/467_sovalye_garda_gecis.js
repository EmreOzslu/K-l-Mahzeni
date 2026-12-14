/* 467 · Ezici Darbe ve Deprem: alt gövdeyi tek karede bekleme pozuna kapatma.
   Yalnız doğal bitişte, aynı yerde ve aynı beceride kısa yerel GLB karışımı.
   Yarma 446 ve Hamle 414 değişmez; yeni komut, dönüş veya yaralanma anında bırakılır. */
{
 const names467=['pelvis','thigh_l','calf_l','foot_l','thigh_r','calf_r','foot_r'];
 function carry467(r,K,p){
  let s=K.gard467;
  if(s)s.w=0;
  if(SET.gard467===false||p!==P||p.cls!=='sovalye'||p.rig!==r||r.kg170!==K||
     Z?.kind!=='dungeon'||!K.s?.visible||!gate180(p,r)||SET.nf12||KOR182.reduce.matches||
     r.gm||p.hurt>0||p.moving>.38||K.sole?.length!==2||
     INP.mv&&Math.hypot(INP.mv.x,INP.mv.z)>.18){
   if(s)s.at=-Infinity;return;
  }
  const sk=p.actSk;
  if(p.act){
   if(s)s.at=-Infinity;
   if((sk!==SKILLS.s_ezici&&sk!==SKILLS.s_deprem)||p.act==='rollstrike'||!(p.actDur>.25)||
      p.actT<p.actDur-.061||p.actT>=p.actDur)return;
   if(!s){
    const bones=names467.map(n=>K.bones.find(x=>x.n===n)?.b);
    if(bones.some(b=>!b?.parent))return;
    s=K.gard467={bones,q:bones.map(()=>new THREE.Quaternion()),root:new THREE.Vector3(),at:-Infinity,w:0};
   }
   for(let j=0;j<s.q.length;j++)s.q[j].copy(s.bones[j].quaternion);
   s.root.copy(K.s.position);
   s.at=T;s.x=p.x;s.z=p.z;s.stamp=p.actStamp;s.zone=Z;s.face=r.yaw.rotation.y;s.skill=sk;
   return;
  }
  if(!s||!Number.isFinite(s.at))return;
  const t=T-s.at;
  if(!(t>=0&&t<.145)||s.zone!==Z||s.stamp!==p.actStamp||s.skill!==sk||
     !(p.actT+1e-6>=p.actDur)||Math.hypot(p.x-s.x,p.z-s.z)>.025||
     Math.abs(angDiff(r.yaw.rotation.y,s.face))>.12){
   s.at=-Infinity;return;
  }
  const w=.86*(1-ease180(Math.max(0,t-.010)/.135));
  for(let j=0;j<s.q.length;j++)s.bones[j].quaternion.slerp(s.q[j],w);
  K.s.position.lerp(s.root,w*.80);
  K.s.updateWorldMatrix(false,true);
  s.w=w;
 }
 const pre467=applyStance180;
 applyStance180=function(r,K,p=P){
  const out=pre467.apply(this,arguments);
  if(r&&K?.bones&&p?.cls==='sovalye')carry467(r,K,p);
  return out;
 };
}
