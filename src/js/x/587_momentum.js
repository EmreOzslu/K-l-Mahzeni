/* AshEngine · yük aktarımı. Son GLB pozu ile el/iz örneklemesi arasında.
   Dünya uzayında çalışır, simülasyon köküne ve mocap saatine yazmaz. */
const ASH587=(()=>{
 const V=()=>new THREE.Vector3(),Q=()=>new THREE.Quaternion();
 const up=V().set(0,1,0),right=V(),forward=V(),shift=V(),tmp=V(),inv=new THREE.Matrix3();
 const rot=Q(),parent=Q(),delta=Q();
 function make(K){
  const bone=n=>K.bones.find(x=>x.n===n)?.b;
  const body=['pelvis','spine_01','spine_03','head'].map(bone);
  const legs=['l','r'].map(side=>({link:leg180(K,side),ankle:V(),pole:V(),shoe:Q()}));
  return {body,legs,ok:body.every(Boolean)&&legs.every(l=>l.link?.direct),vx:0,vz:0,last:-Infinity,stamp:-1,kick:0};
 }
 // Pick once per attack. A new lock during recovery belongs to the next cast.
 function aim(m,p,s,c){
  let best=Infinity;
  m.angle=m.high=m.range=m.crowd=0;
  for(const e of Z.enemies){
   if(e.gone||e.pvp!=null||e.dead||e.ally||e.rise>0||!(e.hp>0))continue;
   const x=e.x-p.x,z=e.z-p.z,d=x*x+z*z,a=x*s+z*c;
   if(d>18||a<.1||a*a<.38*d||!losClear(p.x,p.z,e.x,e.z))continue;
   m.crowd++;
   const lateral=x*c-z*s,score=e===INP.lockE?-1:d+lateral*lateral*2;
   if(score>=best)continue;
   best=score;
   m.angle=clamp(Math.atan2(lateral,a),-.55,.55);
   m.range=clamp((Math.sqrt(d)-1.65)/1.4,-.7,1);
   m.high=clamp((e.d?.sc||1)-1,-.5,1);
  }
 }
 function turn(b,yaw,pitch,bank){
  b.parent.getWorldQuaternion(parent).invert();
  rot.setFromAxisAngle(up,yaw).multiply(delta.setFromAxisAngle(right,pitch)).multiply(delta.setFromAxisAngle(forward,bank));
  rot.premultiply(parent).multiply(parent.invert());
  b.quaternion.premultiply(rot);
  b.updateWorldMatrix(false,false);
 }
 function plant(K,m,advance,drop,side,yaw,tuck){
  for(const l of m.legs){
   const {u,l:knee,f}=l.link;
   l.ankle.setFromMatrixPosition(f.matrixWorld);
   l.pole.setFromMatrixPosition(knee.matrixWorld).sub(tmp.setFromMatrixPosition(u.matrixWorld)).normalize();
   readQuat180(f,l.shoe,true);
   // During the airborne third cut, fold the lead knee and trail the other.
   // Release both targets before the first sole reaches the ground.
   const lead=l===m.legs[0];
   l.ankle.addScaledVector(forward,(lead?.126:-.085)*tuck);
   l.ankle.y+=(lead?.143:.074)*tuck;
  }
  shift.copy(forward).multiplyScalar(advance).addScaledVector(right,side);
  shift.y=-drop;
  K.s.position.add(shift.applyMatrix3(inv.setFromMatrix4(K.s.parent.matrixWorld).invert()));
  turn(m.body[0],yaw,0,0);
  for(const l of m.legs){
   l.link.u.updateWorldMatrix(false,true);
   solveLeg180(l.link,l.ankle,1,.24,l.pole,l.shoe);
  }
 }
 function draw(r,K,p,stamp){
  if(SET.momentum587===false||Z?.kind!=='dungeon'||!K.s?.visible||K!==r.kg170||
     !gate180(p,r)||SET.nf12||KOR182.reduce.matches||r.gm||p.hurt>0||CHG10.on||
     VK72.cur||VK72.preview||(r.wm10!=='sword'&&r.wm10!=='great'))return;
  const m=K.ash587||(K.ash587=make(K));
  if(!m.ok)return;
  const dt=(stamp-m.last)*.001;
  if(dt>0&&dt<.125){
   const a=1-Math.exp(-dt*14);
   m.vx+=(clamp((p.x-m.x)/dt,-7,7)-m.vx)*a;
   m.vz+=(clamp((p.z-m.z)/dt,-7,7)-m.vz)*a;
  }else if(dt!==0)m.vx=m.vz=0;
  m.last=stamp;m.x=p.x;m.z=p.z;m.kick=0;
  const sk=p.actSk,cut=sk===SKILLS.s_yarma,quake=sk===SKILLS.s_deprem;
  if(!p.act||p.act==='rollstrike'||!(p.actDur>.15)||(!cut&&!quake&&sk!==SKILLS.s_ezici))return;
  const face=r.yaw.rotation.y,s=Math.sin(face),c=Math.cos(face);
  if(m.stamp!==p.actStamp||m.zone!==Z){
   m.stamp=p.actStamp;m.zone=Z;
   aim(m,p,s,c);
   m.speed=clamp((m.vx*s+m.vz*c)/5,-1,1);
   m.strafe=clamp((m.vx*c-m.vz*s)/5,-1,1);
  }
  const stage=cut?p.combo:3,heavy=stage>=2;
  const u=unit180(TEMAS272.phase(p)/p.actDur);
  const at=clamp(p.actContactStamp07===p.actStamp?p.actContact07/p.actDur:.46,.14,.8);
  const a=u/at,b=(u-at)/(1-at);
  const load=ease180(a/.6)*(1-ease180((a-.61)/.39));
  const drive=ease180((a-.61)/.51)*(1-ease180((b-.17)/.83));
  const brace=ease180(a/.92)*(1-ease180(b/.64));
  const gaze=ease180(a/.5)*(1-ease180((b-.38)/.62));
  const elapsed=m.contact===p.actStamp?T-m.time:Infinity;
  const kick=m.kick=elapsed>=0?Math.min(1,+SET.impact||0)*(1-ease180(elapsed/(heavy?.19:.105)))*gaze:0;
  // The hips lead the shoulders, then brake while the shoulders follow through.
  const dir=stage===1?-1:1;
  const arc=(quake?.14:!cut?.32:heavy?.68:stage===1?.48:.41)*(m.crowd>1?1.1:1);
  const wind=ease180(a/.42)*(1-ease180((a-.48)/.44));
  const hips=dir*arc*(wind*.31-brace*.26);
  const sweep=dir*arc*(load-drive*.87+kick*.32);
  const bend=(quake?.31:heavy?.24:.125)*(drive-.69*load-.38*kick)
    +.10*m.speed*load-.09*m.high*gaze;
  const bank=dir*(heavy?.135:.083)*(load-drive)-.102*m.strafe*load;
  const advance=(heavy?.096:.062)*(brace-.64*load-.28*kick)+.032*m.range*brace+.036*m.speed*load;
  const drop=(heavy?.072:.039)*(.55*wind+.83*brace+.36*kick)+(stage===2?.048*drive:0);
  const side=dir*(heavy?.048:.033)*(load-drive)+.028*m.strafe*load;
  right.set(c,0,-s);forward.set(s,0,c);
  const tuck=stage===2?ease180((u-.04)/.16)*(1-ease180((u-.23)/.13)):0;
  plant(K,m,advance,drop,side,hips,tuck);
  const twist=sweep-hips+.54*m.angle*gaze;
  turn(m.body[1],twist*.43,bend*.55,bank*.4);
  turn(m.body[2],twist*.57,bend*.45,bank*.6);
  turn(m.body[3],-.68*sweep+.46*m.angle*gaze,-.57*bend,-.54*bank);
  m.body[0].updateWorldMatrix(false,true);
 }
 ON.add('hit',(e,s,dmg,crit,o)=>{
  const m=P?.rig?.kg170?.ash587;
  if(!m||!o?.local272||!(dmg>0)||s?.cosm||s?.call||NET.cosm||s?.sk!==P.actSk||
     !P.act||m.zone!==Z||m.stamp!==P.actStamp||m.contact===m.stamp)return;
  m.contact=m.stamp;m.time=T;
 },-20,'impact587');
 return {draw};
})();
{
 const prev587=applyStance180;
 applyStance180=function(r,K,p=P,stamp=last){
  const out=prev587.apply(this,arguments);
  if(p===P&&p?.cls==='sovalye'&&K?.bones)ASH587.draw(r,K,p,stamp);
  return out;
 };
}
