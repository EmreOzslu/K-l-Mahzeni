/* 362 · Haldor: hız/rota/ayak çözümü aynı; yürürken yalnız üst gövde ritmi.
   Contains adapted motion capture from ACCAD, The Ohio State University:
   Male1_B3_Walk.bvh, original frames 48–81 at 30 Hz, one complete walking cycle.
   Source: https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
   CC BY 3.0 https://creativecommons.org/licenses/by/3.0/
   SHA-256: 5acbd06ab7f5f0dcaa5b70c1caeba3e972e1472050ab92f9b8846ac1c8cd034e.
   Changes: FK facing-space chest/head rotation only, relative head, periodic endpoint
   detrending, phase alignment to the existing gait, 10 Hz quantization and bounds.
   No source position, foot/leg channels, contact solver, pace or traversal changes. */
{
 const stride=new Int16Array([
  3,6,14,-17,-15,-6,
  -3,8,-58,2,-9,24,
  -50,13,-84,40,-2,16,
  -56,-5,-79,44,19,17,
  -20,-3,-84,21,14,23,
  32,5,-60,-12,19,16,
  19,2,25,-11,5,-33,
  -12,0,90,-1,-8,-40,
  32,1,90,-24,-9,-6,
  39,-18,75,-25,-5,-4,
  15,-7,50,-16,-9,-7,
  3,6,14,-17,-15,-6,
 ]),segments=stride.length/6-1,tau=Math.PI*2;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),stock=pose29;
 /* 519: aynı yürüyüş ritmi diğer erkek muhafızlara da; durum kişi başı (o.w362) */
 const who=new Set(['Haldor','Corvin','Rolf','Tobin','Ulf','Geir']);
 pose29=function(o,dt){
  if(Z!==TOWN||!o||!who.has(o.n)||HK29.by[o.n]!==o||!o.rig||SET.k519===false&&o.n!=='Haldor')return stock.apply(this,arguments);
  const r=o.rig,c=r.chest,h=r.head;
  if(!o.w362||o.w362.r!==r)o.w362={r,w:0,c:new THREE.Quaternion(),h:new THREE.Quaternion(),on:false};
  const q=o.w362;
  if(q.on){c.quaternion.copy(q.c);h.quaternion.copy(q.h);q.on=false;}
  const result=stock.apply(this,arguments);
  if(!dt||!P||P.dead||MODE!=='play'||!o.vis||o.talk||o.sz28||o.carry||DLG.on||PANEL||
     LOW||SET.bat||SET.motion180===false||SET.nf12||reduce.matches){
   q.w=0;return result;
  }
  const dx=P.x-o.x,dz=P.z-o.z,d=dx*dx+dz*dz;
  if(d>144){q.w=0;return result;}
  const speed=o.m==='walk'?(o.mv||0):0;
  const near=clamp((144-d)/44,0,1),goal=near*clamp((speed-.12)/.66,0,1);
  q.w+=(goal-q.w)*(-Math.expm1(-10*Math.min(dt,.065)));
  if(speed<.06||q.w<.015)return result;
  const t=((r.ph+Math.PI*.5)%tau)/tau*segments;
  const i=Math.floor(t),k=i*6,j=k+6,f=t-i,a=q.w*.001;
  q.c.copy(c.quaternion);q.h.copy(h.quaternion);q.on=true;
  c.rotation.y+=(stride[k]+(stride[j]-stride[k])*f)*a;
  c.rotation.x+=(stride[k+1]+(stride[j+1]-stride[k+1])*f)*a;
  c.rotation.z+=(stride[k+2]+(stride[j+2]-stride[k+2])*f)*a;
  h.rotation.y+=(stride[k+3]+(stride[j+3]-stride[k+3])*f)*a;
  h.rotation.x+=(stride[k+4]+(stride[j+4]-stride[k+4])*f)*a;
  h.rotation.z+=(stride[k+5]+(stride[j+5]-stride[k+5])*f)*a;
  return result;
 };
}
