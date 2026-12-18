/* 631 · Explicit touch selection precedes automatic target helpers.
   Directional skills/right-stick/mouse aim always override a selected enemy,
   but do not delete a valid selection. The existing roll still follows input. */
const TOUCHLOCK631=(()=>{
 const oldAim=aimTarget;
 const soloAim=()=>Z?.kind==='dungeon'&&!Z.pvp;
 const live=e=>!!(P&&!P.dead&&MODE==='play'&&soloAim()&&Array.isArray(Z?.enemies)&&
  e&&!e.dead&&!e.gone&&!e.ally&&!(e.hp<=0)&&e.rig?.root?.visible!==false&&Z.enemies.includes(e)&&
  Number.isFinite(e.x)&&Number.isFinite(e.z));
 const target=e=>({x:e.x,z:e.z,e});
 aimTarget=function(range){
  const lock=TLOCK;
  if(!lock||!soloAim())return oldAim.apply(this,arguments);
  if(!live(lock)){TLOCK=null;return oldAim.apply(this,arguments);}
  if(AIMO.fire)return AIM311.targeted(range);
  if((INP.padAim||INP.mouse&&INP.mAim)&&Number.isFinite(INP.mw?.x)&&Number.isFinite(INP.mw?.z))
   return {x:INP.mw.x,z:INP.mw.z};
  const limit=Number.isFinite(range)&&range>0?range:8;
  if(Math.hypot(lock.x-P.x,lock.z-P.z)<=limit&&losClear(P.x,P.z,lock.x,lock.z))return target(lock);
  // Match the existing fallback without the temporarily unreachable lock;
  // do not let the inner, more permissive TLOCK or recent aim reselect it.
  TLOCK=null;
  try{
   const fallback=oldAim.apply(this,arguments);
   return fallback?.e===lock?null:fallback;
  }finally{if(TLOCK===null&&live(lock))TLOCK=lock;}
 };
 XTICK.push(()=>{if(TLOCK&&soloAim()&&!live(TLOCK))TLOCK=null;});
 return Object.freeze({live});
})();
