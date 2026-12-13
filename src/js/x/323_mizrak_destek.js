/* 323 · Kül Mızrakçısı. Sabit basışın uygun arka ayağını vuruş çevresinde
   kısa süre tut; öndeki ayağın adımını, silahı ve oyuncu konumunu değiştirme. */
const SPEAR323={
 kind(s){return s===SKILLS.m_durtus?1:s===SKILLS.m_supurge?2:0;},
 choose(v,x,z,yaw){
  const dx=Math.sin(yaw),dz=Math.cos(yaw);
  const a=(v[0].x-x)*dx+(v[0].z-z)*dz,b=(v[1].x-x)*dx+(v[1].z-z)*dz;
  const i=a<=b?0:1;
  return v[i].y-Math.min(v[0].y,v[1].y)<.108?i:-1;
 },
 gate(r,p){
  return p?.rig===r&&p.cls==='rahibe'&&r.wm10==='spear'&&MODE==='play'&&Z?.kind==='dungeon'&&
    p.act&&p.act!=='rollstrike'&&p.actStamp===p.actContactStamp07&&p.actContact07>0&&p.actDur>p.actContact07&&
    !SET.nf12&&SET.motion180!==false&&!KOR182.reduce.matches&&CLS17.on&&enabled173()&&!CHG10.on&&
    !p.dead&&!p.riding&&!p.jump&&!p.leap&&!p.whirl&&!p.dashS&&!(p.roll>0)&&!(p.hurt>0)&&
    !p.ail?.frozen&&!r.roll10&&!r.gm;
 },
 weight(t,k){return .87*ease180((t+.047)/.043)*(1-ease180((t-(k===1?.038:.072))/(k===1?.084:.102)));},
 apply(r,K,p){
  let S=r.plant323;if(S)S.on=false;
  if(!this.gate(r,p)){if(S&&S.lock){S.failed=true;S.lock=false;}return;}
  const k=this.kind(p.actSk);if(!k){if(S)S.lock=false;return;}
  const t=TEMAS272.phase(p)-p.actContact07;
  if(!(t>=-.048&&t<(k===1?.122:.174)))return;
  if(!S||S.K!==K){const legs=[leg180(K,'l'),leg180(K,'r')];if(legs.some(L=>!L))return;
   S=r.plant323={K,legs,feet:legs.map(()=>new THREE.Vector3()),anchor:new THREE.Vector3(),goal:new THREE.Vector3(),i:-1,stamp:-1,zone:null};}
  if(S.stamp!==p.actStamp||S.zone!==Z){S.lock=false;S.failed=false;S.stamp=p.actStamp;S.zone=Z;}
  const yaw=r.yaw.rotation.y;
  if(S.failed||(p.moving||0)>.17||(S.lock&&(Math.abs(angDiff(yaw,S.yaw))>.115||Math.hypot(p.x-S.x,p.z-S.z)>.048))){
   S.failed=true;S.lock=false;return;
  }
  for(let i=0;i<2;i++)readPos180(S.legs[i].f,S.feet[i],S.legs[i].direct);
  if(!S.lock){
   // No distant rewind: capture only from the original pose before contact.
   if(t>.006)return;
   S.i=this.choose(S.feet,p.x,p.z,yaw);
   if(S.i<0){S.failed=true;return;}
   S.anchor.copy(S.feet[S.i]);S.x=p.x;S.z=p.z;S.yaw=yaw;S.lock=true;
  }
  const F=S.feet[S.i],A=S.anchor,dx=A.x-F.x,dz=A.z-F.z,d=Math.hypot(dx,dz);
  if(d>.42||Math.abs(F.y-A.y)>.155){S.failed=true;S.lock=false;return;}
  const w=this.weight(t,k);
  if(w<.005||d<.002)return;
  const gain=Math.min(1,.113/d);
  S.goal.set(F.x+dx*gain,F.y,F.z+dz*gain);
  S.on=solveLeg180(S.legs[S.i],S.goal,w,.113)>0;
 }
};
{const base323=applyStance180;applyStance180=function(r,K,p=P){
 const z=base323.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='rahibe')SPEAR323.apply(r,K,p);
 return z;
};}
