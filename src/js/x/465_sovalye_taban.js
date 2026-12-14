/* 465 · Şövalyenin dört mevcut becerisinde taban, diz ve ağırlık desteği.
   Sadece görünür yerel GLB; beceri, oyuncu kökü, hasar, silah ve iz saati değişmez.
   Hamlenin havadaki pozu korunur; düzeltme gerçek inişten sonra başlar. */
const TABAN465=(()=>{
 const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),axis=new THREE.Vector3(),pole=new THREE.Vector3(),goal=new THREE.Vector3();
 const iq=new THREE.Quaternion(),rot=new THREE.Quaternion();
 const pulse=(t,a,b,c,d)=>ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));
 // Gerilmiş veya yön değiştiren bacakta o anki diz bir kutup değildir.
 // GLB'nin kendi dinlenme ekseninden ölç: iki bacak aynı anatomik düzlemde
 // öne ve kendi dışına katlanır. Uyluk/baldır boyu ve kalça yuvası sabittir.
 const down=new THREE.Vector3(0,-1,0),up=new THREE.Vector3(0,1,0);
 const H=new THREE.Vector3(),J=new THREE.Vector3(),F=new THREE.Vector3();
 const yaw=new THREE.Quaternion(),thigh=new THREE.Quaternion(),shin=new THREE.Quaternion(),sole=new THREE.Quaternion();
 function basis(K,l){
  const rest=o=>K.bones.find(x=>x.b===o)?.qa;
  if(!l.direct||!rest(l.u)||!rest(l.l)||!rest(l.f))return null;
  function neutral(o,child){
   const q=rest(o).clone();
   return q.premultiply(rot.setFromUnitVectors(axis.copy(child.position).normalize().applyQuaternion(q),down));
  }
  return {u:neutral(l.u,l.l),l:neutral(l.l,l.f),f:rest(l.f)};
 }
 function brace(m,p,key,t,w,returning){
  if(!(w>.001)||!m.axes[0]||!m.axes[1])return;
  const light=key===3,reverse=light&&p.combo===1,face=light?p.rig.yaw.rotation.y:m.face;
  const sn=Math.sin(face),cs=Math.cos(face);
  const width=key===2?.31:light?.265-.065*returning:.285;
  const step=light?pulse(t,.03,.18,.23,.40):0,heel=light?pulse(t,.06,.27,.31,.56):0;
  const advance=light?clamp((p.x-m.x)*sn+(p.z-m.z)*cs,0,.90):0;
  for(let i=0;i<2;i++){
   const l=m.legs[i],q=m.axes[i],side=i?-1:1,front=reverse?!i:!!i;
   H.setFromMatrixPosition(l.u.matrixWorld);J.setFromMatrixPosition(l.l.matrixWorld);F.setFromMatrixPosition(l.f.matrixWorld);
   const A=H.distanceTo(J),B=J.distanceTo(F),scale=A/l.l.position.length();
   if(!(A>.2&&A<1&&B>.2&&B<1&&scale>.2))continue;
   const stepZ=front?.235+.095*step:-.172-Math.min(.16,advance*.45)*heel-
    (light&&p.combo===0?.163:0)*ease180((t-.76)/.212);
   const span=stepZ+((i?.205:-.41)-stepZ)*returning;
   const lift=(front?.078*step:.045*heel)+(light?Math.max(0,p.rig.root.position.y):0);
   const height=m.soles[i].fl.length()*scale+.023+lift;
   goal.set(p.x+cs*width*side+sn*span,height,p.z-sn*width*side+cs*span);
   const max=(A+B)*.990,flat=(goal.x-H.x)**2+(goal.z-H.z)**2;
   goal.y=Math.max(goal.y,H.y-Math.sqrt(Math.max(.01,max*max-flat)));
   axis.subVectors(goal,H);const d=axis.length();
   if(!(d>.2&&d<=max+.0001))continue;
   axis.multiplyScalar(1/d);
   const along=(A*A-B*B+d*d)/(2*d),radius=Math.sqrt(Math.max(0,A*A-along*along));
   yaw.setFromAxisAngle(up,face+side*(front?.235:.38));
   pole.set(0,0,1).applyQuaternion(yaw);
   pole.addScaledVector(axis,-pole.dot(axis)).normalize();
   J.copy(H).addScaledVector(axis,along).addScaledVector(pole,radius);
   thigh.setFromUnitVectors(down,a.subVectors(J,H).normalize()).multiply(yaw).multiply(q.u);
   shin.setFromUnitVectors(down,b.subVectors(goal,J).normalize()).multiply(yaw).multiply(q.l);
   sole.copy(yaw).multiply(q.f);
   l.u.parent.getWorldQuaternion(iq).invert();
   l.u.quaternion.slerp(iq.multiply(thigh),w);
   l.l.quaternion.slerp(thigh.invert().multiply(shin),w);
   l.f.quaternion.slerp(shin.invert().multiply(sole),w);
   l.u.updateWorldMatrix(false,true);
  }

 }
 function make(K){
  const legs=[leg180(K,'l'),leg180(K,'r')],hip=K.bones.find(o=>o.n==='pelvis')?.b;
  if(!hip?.parent||!legs[0]||!legs[1]||K.sole?.length!==2)return null;
  const soles=legs.map(l=>K.sole.find(s=>s.f===l.f));if(!soles[0]||!soles[1])return null;
  return {legs,soles,hip,axes:legs.map(l=>basis(K,l)),stamp:-1,zone:null,reference:0,active:false,w:0,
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
  // Yarma'nın ileri adımı oyuncu yürüyüşü değildir: ayak tabanını kökle
  // beraber taşı. Serbest hareket, kesinti ve havadaki Hamle kuralı değişmez.
  // Ağır çıkışın son açısı 467'ye devredilir. İkinci ve üçüncü Yarma
  // kendi 405/396 kapanışlarını korur; ilk Yarma dar bir garda döner.
  const light=key===3,lastCast=light&&currentCast271;
  // Boşa çıkan ikinci ve üçüncü Yarma'da 405/396 kapanışı çalışmaz.
  // Yalnız aynı hareketin ıskasında ayaklar garda çapraz dönmesin.
  const empty=lastCast&&lastCast.z===Z&&lastCast.r===r&&lastCast.stamp===p.actStamp&&
   lastCast.cast?.sk===sk&&!lastCast.confirmed&&p.actContactStamp07===p.actStamp&&p.actT>p.actContact07;
  const returning=empty&&p.combo>0?ease180((t-.73)/.24):0;
  const exit=light?(p.combo===0?.67:empty?.80:0):.52;
  const weight=landing?0:ease180((t-.012)/(light?.133:.098))*(1-(1-exit)*ease180((t-.76)/.212))*
   (light?1-ease180((Math.abs(angDiff(p.face,m.face))-.57)/.5):drift*turn)*
   (1-ease180(((p.moving||0)-.18)/1.25));
  if(!(w>.008)){brace(m,p,key,t,weight,returning);return;}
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
  m.active=true;m.w=w;brace(m,p,key,t,weight,returning);
 }
 return {draw};
})();
{const pre465=applyStance180;applyStance180=function(r,K,p=P){
 const out=pre465.apply(this,arguments);if(r&&K?.bones&&p?.cls==='sovalye')TABAN465.draw(r,K,p);return out;
};}
