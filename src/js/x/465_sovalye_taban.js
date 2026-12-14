/* 465 · Şövalyenin dört mevcut becerisinde taban, diz ve ağırlık desteği.
   Sadece görünür yerel GLB; beceri, oyuncu kökü, hasar, silah ve iz saati değişmez.
   Hamlenin havadaki pozu korunur; düzeltme gerçek inişten sonra başlar. */
const TABAN465=(()=>{
 const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),axis=new THREE.Vector3(),pole=new THREE.Vector3(),goal=new THREE.Vector3();
 const iq=new THREE.Quaternion(),rot=new THREE.Quaternion();
 const pulse=(t,a,b,c,d)=>ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));
 function make(K){
  const legs=[leg180(K,'l'),leg180(K,'r')],hip=K.bones.find(o=>o.n==='pelvis')?.b;
  if(!hip?.parent||!legs[0]||!legs[1]||K.sole?.length!==2)return null;
  const soles=legs.map(l=>K.sole.find(s=>s.f===l.f));if(!soles[0]||!soles[1])return null;
  return {legs,soles,hip,stamp:-1,zone:null,reference:0,active:false,w:0,
   start:[new THREE.Vector3(),new THREE.Vector3()],shoe:[new THREE.Quaternion(),new THREE.Quaternion()],
   idle:[new THREE.Quaternion(),new THREE.Quaternion()],idleAt:-Infinity,touch:-1,done:false};
 }
 function start(m,p,t){
  m.stamp=p.actStamp;m.zone=Z;m.x=p.x;m.z=p.z;m.face=p.face;m.touch=-1;m.landed=false;m.done=t>.17;
  const f=m.legs[0].f,g=m.legs[1].f,sn=Math.sin(p.face),cs=Math.cos(p.face);
  m.reference=(f.matrixWorld.elements[12]-g.matrixWorld.elements[12])*cs-(f.matrixWorld.elements[14]-g.matrixWorld.elements[14])*sn>=0?1:-1;
  for(let i=0;i<2;i++){
   const l=m.legs[i];m.start[i].setFromMatrixPosition(l.f.matrixWorld);
   if(T-m.idleAt<.30)m.shoe[i].copy(m.idle[i]);else l.f.getWorldQuaternion(m.shoe[i]);
  }
 }
 function draw(r,K,p){
  let m=K.taban465;if(m){m.active=false;m.w=0;}
  if(SET.taban465===false||!p||p!==P||p.cls!=='sovalye'||p.rig!==r||K!==r.kg170||!K.s?.visible||
     Z?.kind!=='dungeon'||MODE!=='play'||LOW||SET.nf12||SET.motion180===false||KOR182.reduce.matches||
     p.dead||p.roll>0||p.riding||p.hurt>0||p.whirl||p.dashS||p.ail?.frozen>0||r.gm||r.roll10)return;
  if(!p.act){
   if(!m||p.moving>.28)return;
   for(let i=0;i<2;i++)m.legs[i].f.getWorldQuaternion(m.idle[i]);
   m.idleAt=T;return;
  }
  const sk=p.actSk,key=sk===SKILLS.s_ezici?1:sk===SKILLS.s_deprem?2:sk===SKILLS.s_yarma?3:sk===SKILLS.s_hamle?4:0;
  if(!key||p.act==='rollstrike'||(!p.leap&&p.jump)||!(p.actDur>.15))return;
  if(m===undefined)m=K.taban465=make(K);
  if(!m)return;
  const u=unit180(TEMAS272.phase(p)/p.actDur);
  if(m.stamp!==p.actStamp||m.zone!==Z)start(m,p,u);
  if(p.leap){
   if(key===4&&p.leap.s?.sk===sk)m.touch=p.leap.dur;
   return;
  }
  const landing=key===4;
  if(landing&&!(m.touch>0))return;
  if(landing&&!m.landed){
   m.x=p.x;m.z=p.z;m.face=p.face;m.landed=true;m.done=false;
   for(let i=0;i<2;i++)m.start[i].setFromMatrixPosition(m.legs[i].f.matrixWorld);
  }
  if(!landing)m.landed=false;
  if(m.done)return;
  const dx=p.x-m.x,dz=p.z-m.z,delta=Math.hypot(dx,dz),drift=1-ease180((delta-.16)/.31);
  const turn=1-ease180((Math.abs(angDiff(p.face,m.face))-.16)/.44);
  const t=landing?Math.max(0,p.actT-m.touch)/Math.max(.09,p.actDur-m.touch):u;
  const w=(key===3?pulse(t,.62,.78,.82,.98):landing?pulse(t,0,.12,.58,.99):pulse(t,.06,.22,.69,.98))*drift*turn;
  if(!(w>.008))return;
  // Wide, staggered stance. The lighter Yarma only reconnects its rear foot on recovery.
  const sn=Math.sin(m.face),cs=Math.cos(m.face),ground=.025;
  const width=key===2?.32:key===3?.21:.27;
  const compression=(key===2?.114:key===3?.038:landing?.098:.079)*w;
  m.hip.parent.getWorldQuaternion(iq).invert();
  axis.set(cs,0,-sn).applyQuaternion(iq);
  m.hip.quaternion.premultiply(rot.setFromAxisAngle(axis,compression*.86));
  K.s.parent.getWorldQuaternion(iq).invert();
  a.set(sn*compression*.55,-compression,cs*compression*.55).applyQuaternion(iq);
  b.setFromMatrixScale(K.s.parent.matrixWorld);a.x/=Math.max(.01,b.x);a.y/=Math.max(.01,b.y);a.z/=Math.max(.01,b.z);
  K.s.position.add(a);K.s.updateWorldMatrix(false,true);
  for(let i=0;i<2;i++){
   if(key===3&&i===0)continue;
   const leg=m.legs[i],side=m.reference*(i===0?1:-1),front=i===0?.18:-.10;
   const sx=m.x+cs*width*side+sn*front,sz=m.z-sn*width*side+cs*front;
   // Keep the locked shoe's sole above the ground. Its original sole offset is baked per rig.
   const home=m.start[i],ratio=landing?.12*ease180((t-.18)/.54):key===3?.56:.79;
   const tx=home.x+(sx-home.x)*ratio,tz=home.z+(sz-home.z)*ratio;
   c.copy(m.soles[i].fl).applyMatrix4(leg.f.matrixWorld);
   const ankle=leg.f.matrixWorld.elements,soleOff=ankle[13]-c.y;
   goal.set(tx,Math.max(.10,Math.min(.29,soleOff+ground)),tz);
   // Use the already valid knee-plane; avoid a hard fixed pole during pivots.
   pole.setFromMatrixPosition(leg.l.matrixWorld).sub(b.setFromMatrixPosition(leg.u.matrixWorld)).normalize();
   const height=ankle[13]-goal.y;
   const reach=key===2?.48:landing?.34:.28;
   const power=key===3?.74:landing?.61:1.0;
   const shoe=height<.43?m.shoe[i]:null;
   solveLeg180(leg,goal,power*w,reach,pole,shoe);
  }
  // Clamp small sole penetration after solving, without moving the gameplay root.
  let low=Infinity;
  for(const f of m.soles)low=Math.min(low,c.copy(f.fl).applyMatrix4(f.f.matrixWorld).y);
  if(low<-.008&&low>-.17){
   K.s.parent.getWorldQuaternion(iq).invert();
   a.set(0,-.008-low,0).applyQuaternion(iq);
   b.setFromMatrixScale(K.s.parent.matrixWorld);a.x/=Math.max(.01,b.x);a.y/=Math.max(.01,b.y);a.z/=Math.max(.01,b.z);
   K.s.position.add(a);K.s.updateWorldMatrix(false,true);
  }
  m.active=true;m.w=w;
 }
 return {draw};
})();
{const pre465=applyStance180;applyStance180=function(r,K,p=P){
 const out=pre465.apply(this,arguments);if(r&&K?.bones&&p?.cls==='sovalye')TABAN465.draw(r,K,p);return out;
};}
