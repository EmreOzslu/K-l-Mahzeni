/* 257 · Ağır darbe omuz/başta devam eder; hafif darbe kısa geri sekme.
   İsabet kararı, fizik, durumlar, gövde kökü ve düşman AI saati değişmez. */
{
 const renderPose=animRig,renderModel=gmEnemy,doHit=dealHit,temp=new WeakMap(),heavies=new WeakMap();
 function restore(r){
  const a=temp.get(r);if(!a?.live)return;
  a.live=false;a.body.quaternion.copy(a.c);
  if(a.head!==a.body)a.head.quaternion.copy(a.h);
 }
 function show(r){
  const q=heavies.get(r);if(!q)return;
  const sec=T-q.at;
  if(sec<0)return;
  if(sec>=q.len||q.e.dead||q.zone!==Z){heavies.delete(r);return;}
  if(LOW||SET.nf12||KOR182.reduce.matches||!FX13.on||fxLv110()===0||
     TEMAS272.held(q.e)||q.e.act&&(q.e.boss||q.e.onAct||q.e.charging)||
     q.e.boss&&Z.tele.some(t=>t.src===q.e)||!r.root.visible)return;
  const chest=r.gm?.obj||r.chest,head=r.gm?chest:r.head||chest;
  if(!chest)return;
  let s=temp.get(r);
  if(!s||s.body!==chest){s={body:chest,head,c:chest.quaternion.clone(),h:head.quaternion.clone(),live:false};temp.set(r,s);}
  s.c.copy(chest.quaternion);s.h.copy(head.quaternion);s.live=true;
  const u=sec/q.len,turn=r.yaw.rotation.y,sin=Math.sin(turn),cos=Math.cos(turn);
  const x=q.x*cos-q.zdir*sin,z=q.x*sin+q.zdir*cos;
  const base=u<q.peak?ease180(u/q.peak):1-ease180((u-q.peak)/(1-q.peak));
  const overs=q.big&&u>.53?Math.sin(Math.PI*unit180((u-.53)/.47))*.19:0;
  const w=base-overs;
  chest.rotation.x+=q.a*w*(z*(q.point?1.36:q.sweep?.69:1)+q.drop*.42);
  chest.rotation.z-=q.a*w*(x*(q.point?.56:1)+q.sweep*q.side*.27);
  chest.rotation.y+=(q.point?x*.16:x*.55+q.side*.32)*q.a*(base+overs*.4);
  if(head===chest)return;
  const d=unit180((u-(q.big?.09:.04))/(q.big?.91:.96)),b=d<.26?ease180(d/.26):1-ease180((d-.26)/.74);
  head.rotation.x+=z*q.a*(b*.65-base*.30);
  head.rotation.z-=x*q.a*(b*.67-base*.24);
 }
 dealHit=function(e,s,m,o){
  const n=doHit.apply(this,arguments);
  if(!(n>0)||!e?.rig||e.dead||!o?.cue262||!s?.key||s.cosm||e.pvp!=null||
     !Number.isFinite(o.fx)||!Number.isFinite(o.fz)||Z?.kind!=='dungeon'||MODE!=='play')return n;
  if(LOW||SET.nf12||KOR182.reduce.matches||!FX13.on||fxLv110()===0||!(+SET.impact>0))return n;
  const dx=e.x-o.fx,dz=e.z-o.fz,d=Math.hypot(dx,dz);
  if(!(d>.015))return n;
  const strong=s.combo>=2||EPIC266.strong(s)||n/Math.max(1,e.max)>=.17,prev=heavies.get(e.rig);
  if(prev?.big&&!strong&&T-prev.at<.14)return n;
  const a=(strong?.47:.16)*Math.min(1,+SET.impact)*(e.boss?.47:1);
  heavies.set(e.rig,{e,zone:Z,x:dx/d,zdir:dz/d,point:s.sk?.a==='line'||/^arrow/.test(o.arrow281||''),sweep:s.sk?.a==='arc'?1:0,drop:strong&&s.sk?.anim?.includes('slam')?1:0,side:s.combo===1?-1:1,at:T,a,len:strong?.278:.132,peak:strong?.23:.25,big:strong});
  return n;
 };
 gmEnemy=function(e,dt){
  const r=e?.rig;if(r?.gm)restore(r);
  const ok=renderModel.apply(this,arguments);if(ok&&dt)show(e.rig);return ok;
 };
 animRig=function(r,dt){
  if(r&&P?.rig!==r){restore(r);const out=renderPose.apply(this,arguments);if(dt)show(r);return out;}
  return renderPose.apply(this,arguments);
 };
}
