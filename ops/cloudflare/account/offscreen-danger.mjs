/* #43 · Protected solo: one directional warning for an active off-camera attack. */
export function patchOffscreenDanger(s){
 const edit=(a,b)=>{if(s.split(a).length!==2)throw Error('Offscreen danger anchor mismatch');s=s.replace(a,()=>b);};
 const css='@keyframes edgp{to{opacity:.45}}';
 edit(css,css+`
.edg.ashdanger43{z-index:12;width:24px;height:21px;border:0;filter:drop-shadow(0 1px 2px #220a07) drop-shadow(0 0 3px #220a07);background:#ff9a67;clip-path:polygon(0 12%,35% 53%,0 91%,22% 91%,61% 53%,22% 12%,35% 12%,72% 53%,35% 91%,59% 91%,100% 53%,59% 12%);animation:none}
`);
 const anchor='function edgeEl(i){';
 edit(anchor,`const ASHDANGER43=(()=>{
 const v=new THREE.Vector3();
 const scope=()=>realFloor(Z)&&Z.floor>=1&&Z.floor<=5&&!Z.prolog10&&!NET.on&&!NET.cosm;
 function cue(){
  if(document.hidden||P.dead||BOON_OPEN||MAP114.on||DIN457.st||LOADCARD297.paused())return null;
  let best=null,prior=.72;
  for(const o of Z.tele){
   const e=o?.src;
   if(o?.own!=='e'||!(o.dmg>0)||!e||e.dead||e.gone||e.hidden||e.ally||e.hp<=0||!Z.enemies.includes(e))continue;
   const left=o.delay-o.t;
   if(!(left>0&&left<prior)||!teleHits(o,P.x,P.z)||!losClear(e.x,e.z,P.x,P.z))continue;
   if(o.los545&&!KMYAR545.clearHit(o,P.x,P.z))continue;
   v.set(e.x,.9,e.z).project(camera);
   if(!Number.isFinite(v.x+v.y+v.z)||v.z < -1||v.z>1)continue;
   // Skip partially visible targets at the actual viewport boundary.
   if(Math.abs(v.x)<=1.04&&Math.abs(v.y)<=1.07)continue;
   const x=v.x*VP03.w*.5,y=-v.y*VP03.h*.5;
   const w=Math.max(24,VP03.w*.5-44),h=Math.max(24,VP03.h*.5-44);
   const k=1/Math.max(Math.abs(x)/w,Math.abs(y)/h);
   if(!Number.isFinite(k))continue;
   best={x:x*k,y:y*k,angle:Math.atan2(y,x)};
   prior=left;
  }
  return best;
 }
 function paint(el,d){
  el.className='edg ashdanger43';el.dataset.t='';
  el.style.display='block';
  el.style.left='clamp(calc(19px + var(--sl)), '+Math.round(VP03.w*.5+d.x)+'px, calc(100% - 19px - var(--sr)))';
  el.style.top='clamp(calc(16px + var(--st)), '+Math.round(VP03.h*.5+d.y)+'px, calc(100% - 16px - var(--sb)))';
  el.style.transform='translate(-50%,-50%) rotate('+d.angle+'rad)';
 }
 return {scope,cue,paint};
})();
`+anchor);
 const put=" const put=(x,z,cls,txt)=>{const vx=x-P.x,vz=z-P.z;";
 edit(put,` const dangerScope43=ASHDANGER43.scope(),danger43=dangerScope43?ASHDANGER43.cue():null;
 if(danger43)ASHDANGER43.paint(edgeEl(n++),danger43);
 const put=(x,z,cls,txt)=>{if(danger43&&cls==='ex')return;const vx=x-P.x,vz=z-P.z;`);
 const threats=' let k=0;for(const e of Z.enemies){if(k>=4)break;';
 edit(threats,' let k=0;if(!dangerScope43)for(const e of Z.enemies){if(k>=4)break;');
 return s;
}
