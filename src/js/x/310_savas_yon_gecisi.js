/* 310 · Toparlanma adımı: saldırının savaş yönü ile bedenin sonraki adımı ayrı.
   P.face, hedef, saldırı saati, hasar ve input değişmez. */
const TURN310=(()=>{
 const styles={arc:1,line:1,cone:1,circle:1},states=new WeakMap();
 const cap=18*Math.PI/180, turnRate=125*Math.PI/180, returnRate=165*Math.PI/180;
 const stop=(p,r,i)=>p.dead||p.riding||p.hurt>0||p.jump||p.leap||p.dashS||p.whirl||
   p.roll>0||r.roll10||p.ail?.frozen>0||p.act==='rollstrike'||i.padAim||i.lockE||i.skillAim311||
   (p.skillAimStamp311!=null&&p.actStamp===p.skillAimStamp311)||
   (i.mouse&&i.mAim&&(i.mDown||i.rDown||i.forceAtk));
 function aim(p){
  const s=p.actSk;
  return !!(p.act&&styles[s?.a]&&s.tags?.includes('attack')&&
   p.actContactStamp07===p.actStamp&&Number.isFinite(p.actDur)&&p.actDur>.15&&p.actContact07>0);
 }
 function canBend(p,t){
  // Preserve the whole wind-up, queued execution and hit-stop (phase freezes).
  return !p.pend&&t>=Math.max(p.actDur*.57,p.actContact07+.064+Math.max(0,(p.actSk.p?.hits||1)-1)*.13)&&t<=p.actDur;
 }
 function advance(y,w,k){return y+Math.max(-k,Math.min(k,w-y));}
 function state(r){
  let q=states.get(r);
  if(!q){q={z:null,offset:0,pose:false,key:null,t:0,b:null};states.set(r,q);}
  return q;
 }
 function erase(r,q){
  if(!q)return;
  if(q.offset)r.yaw.rotation.y-=q.offset;
  if(q.pose){
   q.pose=false;
   for(let k=0;k<q.b.length;k++)q.b[k].quaternion.copy(q.pose0[k]);
  }
 }
 function clean(q){
  q.offset=0;q.key=null;q.t=0;q.released=false;q.after=false;
 }
 function recovery(p,r,dt,z,i,q){
  if(q.z!==z){q.z=z;clean(q);}
  if(!dt||MODE!=='play'||z?.kind!=='dungeon'||SET.nf12||SET.motion180===false||
   SET.donus264===false||KOR182.reduce.matches||stop(p,r,i)){clean(q);return;}
  dt=Math.min(dt,.05);
  if(p.act&&p.actStamp!==q.key){
   q.key=p.actStamp;q.released=false;q.after=false;q.t=0;
  }
  const attacking=aim(p);let toContact=Infinity;
  if(attacking){
   const t=TEMAS272.phase(p);q.released=canBend(p,t);if(t<=p.actContact07)toContact=p.actContact07-t;
   if(q.released)q.after=true;
  }else{
   q.released=false;
   if(p.act||!q.after||p.busy<=0||q.t>.11)q.after=false;
   else q.t+=dt;
  }
  const m=i.mv,moving=m&&m.x*m.x+m.z*m.z>.115&&(p.moving||0)>.17;
  const allowed=moving&&(q.released||(!p.act&&q.after));
  const wanted=allowed?angDiff(Math.atan2(m.x,m.z),r.yaw.rotation.y):0;
  const a=Math.max(-cap,Math.min(cap,wanted));
  // A chained strike can start before the previous visual step settles.
  // Wind that remainder back before the new blade contact even at high attack speed.
  const brake=Math.abs(q.offset)*dt/Math.max(dt,toContact);
  q.offset=advance(q.offset,a,allowed?dt*turnRate:Math.max(dt*returnRate,brake));
  if(Math.abs(q.offset)<.0001){q.offset=0;return;}
  r.yaw.rotation.y+=q.offset;
  if(!r.hips||!r.legL||!r.legR||!r.kneeL||!r.kneeR)return;
  if(!q.b){
   q.b=[r.hips,r.legL,r.legR,r.kneeL,r.kneeR];
   q.pose0=q.b.map(b=>b.quaternion.clone());
  }
  q.pose=true;for(let k=0;k<q.b.length;k++)q.pose0[k].copy(q.b[k].quaternion);
  const v=q.offset/cap,limb=Math.abs(v),side=Math.sign(v),shift=(moving?.83:.53);
  // Hips start to align into the next direction. A soft knee catch reduces
  // the mannequin pivot; use the actual GLB support pivot below when available.
  r.hips.rotation.y+=v*.093*shift;r.hips.rotation.z-=v*.090*shift;
  r.hips.rotation.x+=limb*.047;
  const support=side<0?r.kneeR:r.kneeL,free=side<0?r.legL:r.legR;
  support.rotation.x+=limb*.085*shift;free.rotation.y+=v*.080*shift;
 }
 function start(r){const q=r&&states.get(r);if(q)erase(r,q);}
 function step(p,r,dt,z,i){
  if(!r?.yaw||!p)return;
  const live=p.act&&aim(p),old=states.get(r);
  if(!live&&!old?.offset&&!old?.after)return;
  recovery(p,r,dt,z,i,old||state(r));
 }
 // One planted ankle is brought back towards its unsteered world pivot.
 // Existing two-bone IK preserves lengths, knee pole and foot orientation.
 const pivot=[new THREE.Vector3(),new THREE.Vector3()],ankle=new THREE.Vector3(),goal=new THREE.Vector3();
 function settle(r,K,p){
  const q=states.get(r);
  if(!q?.pose||!p||p.rig!==r||!p.act||!q.released||!K?.motion180?.legs)return;
  const ls=K.motion180.legs,L=ls[0],R=ls[1];if(!L||!R)return;
  pivot[0].setFromMatrixPosition(L.f.matrixWorld);pivot[1].setFromMatrixPosition(R.f.matrixWorld);
  // Feet may cross over in character rigs; lower in world space is support.
  // When equal, keep the same physical foot for the whole turn direction.
  const dy=pivot[1].y-pivot[0].y,idx=Math.abs(dy)>.055?(dy>0?0:1):q.offset<0?0:1;
  ankle.copy(pivot[idx]);goal.setFromMatrixPosition(r.yaw.matrixWorld);
  const dx=ankle.x-goal.x,dz=ankle.z-goal.z,c=Math.cos(q.offset),s=Math.sin(q.offset);
  goal.x+=dx*c-dz*s;goal.z+=dz*c+dx*s;goal.y=ankle.y;
  solveLeg180(ls[idx],goal,.73,.095);
 }
 return {start,step,settle};
})();
{
 const draw310=updatePlayerVisual,foot310=applyStance180;
 updatePlayerVisual=function(dt){
  TURN310.start(P?.rig);
  const out=draw310.apply(this,arguments);
  TURN310.step(P,P?.rig,dt,Z,INP);
  return out;
 };
 applyStance180=function(r,K,p=P){
  const out=foot310.apply(this,arguments);
  TURN310.settle(r,K,p);
  return out;
 };
}
