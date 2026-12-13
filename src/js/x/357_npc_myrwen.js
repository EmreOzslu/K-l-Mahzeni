/* 357 · Yaralı İzci Myrwen: bir yana hafif göğüs yükü, baş ters yönde dengeler.
   Contains adapted motion capture from ACCAD, The Ohio State University:
   Female1_A02_Sway.bvh, capture frames 30–114 at 30 Hz.
   Source: https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
   CC BY 3.0 https://creativecommons.org/licenses/by/3.0/
   SHA-256: 3204542c265fc479993137407deaf0418a46e0d01ac99fc679a7536dd77c991e.
   Changes: FK facing-space rotation deltas, head relative to chest, scaled and bounded,
   quantized at 10 Hz. Translation, legs, route and interaction unused. */
{
 const curve=new Int16Array([
  0,0,0,0,0,0,
  0,2,5,1,-1,-2,
  1,5,11,4,-2,-8,
  1,3,24,9,2,-21,
  0,1,41,15,8,-40,
  0,-1,61,20,13,-62,
  -1,-6,86,27,18,-81,
  -3,-10,105,33,24,-100,
  -8,-15,124,40,33,-125,
  -13,-18,132,49,39,-144,
  -17,-22,142,58,47,-164,
  -18,-21,137,64,43,-185,
  -13,-23,114,65,40,-192,
  -7,-22,92,67,39,-196,
  -1,-22,70,64,41,-198,
  2,-23,52,63,50,-199,
  3,-26,39,60,61,-212,
  1,-27,40,64,74,-228,
  -3,-25,41,68,77,-235,
  -5,-26,39,69,81,-240,
  -6,-25,47,70,83,-240,
  -4,-24,53,72,86,-240,
  1,-23,56,71,90,-240,
  8,-23,57,69,90,-233,
  18,-21,59,67,88,-212,
  27,-17,61,55,84,-181,
  36,-10,62,39,61,-140,
  39,3,61,28,31,-82,
  36,17,56,18,1,-25,
 ]),length=(curve.length/6-1)/10;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),draw=animRig;
 const smooth=v=>v<=0?0:v>=1?1:v*v*(3-2*v);
 let seen=null;
 animRig=function(r,dt,s){
  if(!r||Z!==TOWN||TL10.qg.mira?.rig!==r)return draw.apply(this,arguments);
  const c=r.chest,h=r.head;
  if(!seen||seen.r!==r)seen={r,age:0,c:new THREE.Quaternion(),h:new THREE.Quaternion(),applied:false};
  const a=seen;
  if(a.applied){c.quaternion.copy(a.c);h.quaternion.copy(a.h);a.applied=false;}
  const out=draw.apply(this,arguments);
  if(!dt||!s||!P||P.dead||MODE!=='play'||!r.root.visible||LOW||SET.bat||SET.motion180===false||SET.nf12||reduce.matches||DLG.on||PANEL){
   a.age=0;return out;
  }
  const x=P.x-r.root.position.x,z=P.z-r.root.position.z,d=x*x+z*z;
  if(d<16||d>121||s.spd>.08){a.age=0;return out;}
  a.age=(a.age+Math.min(dt,.065))%(length+4.7);
  if(a.age>=length)return out;
  const t=a.age*10,i=Math.floor(t),k=i*6,j=k+6,f=t-i;
  const amp=smooth((d-16)/10)*smooth((121-d)/36)*smooth(a.age/.36)*smooth((length-a.age)/.72)*.001;
  a.c.copy(c.quaternion);a.h.copy(h.quaternion);a.applied=true;
  c.rotation.y+=(curve[k]+(curve[j]-curve[k])*f)*amp;
  c.rotation.x+=(curve[k+1]+(curve[j+1]-curve[k+1])*f)*amp;
  c.rotation.z+=(curve[k+2]+(curve[j+2]-curve[k+2])*f)*amp;
  h.rotation.y+=(curve[k+3]+(curve[j+3]-curve[k+3])*f)*amp;
  h.rotation.x+=(curve[k+4]+(curve[j+4]-curve[k+4])*f)*amp;
  h.rotation.z+=(curve[k+5]+(curve[j+5]-curve[k+5])*f)*amp;
  return out;
 };
}
