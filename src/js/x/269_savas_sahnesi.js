/* Let decorative fog and moss recede in combat. Keep all walls and pillars
   fixed; the scene layer must never rewrite instance geometry or transforms. */
const STAGE285=(()=>{
 const zoneIndex=new WeakMap();
 let zone=null,scan=0,fade=0,engaged=false;
 function ambient(z){
  const found=zoneIndex.get(z);if(found)return found;
  const list=[];
  for(const im of z.group.children)if(im.userData.stageHaze285)
   list.push({im,op:im.material.opacity,k:im.userData.stageHaze285==='mist'?.36:.59});
  zoneIndex.set(z,list);return list;
 }
 function reset(){
  if(zone){const a=zoneIndex.get(zone);if(a)for(const q of a)q.im.material.opacity=q.op;}
  zone=null;engaged=false;scan=0;fade=0;
 }
 function update(z,dt){
  if(MODE!=='play'||!P?.rig||P.dead||!z?.grid||z.world||(z.kind!=='dungeon'&&z.kind!=='map')){
   if(zone)reset();return;
  }
  if(zone!==z){reset();zone=z;}
  const list=ambient(z);if(!list.length)return;
  if((scan-=dt)<=0){
   scan=.12;engaged=false;
   for(const e of z.enemies){
    if(e.dead||e.ally||!e.rig?.root?.visible||!(e.aggro||e.act||e===INP.lockE))continue;
    const dx=e.x-P.x,dz=e.z-P.z;
    if(dx*dx+dz*dz<=121){engaged=true;break;}
   }
  }
  const want=engaged?1:0;
  const next=fade+(want-fade)*Math.min(1,dt*(engaged?6:2.4));
  const blend=Math.abs(want-next)<.002?want:next;
  if(blend!==fade){fade=blend;for(const q of list)q.im.material.opacity=q.op*(1-(1-q.k)*fade);}
 }
 let at,bad;
 const renderStage=render;
 render=function(){
  const now=performance.now(),dt=at==null?1/60:clamp((now-at)/1000,.002,.05);at=now;
  if(Z!==bad)try{update(Z,dt);}catch(e){bad=Z;reset();console.warn('sahne285',e);}
  return renderStage.apply(this,arguments);
 };
 return {update,reset};
})();
