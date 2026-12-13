/* 354 · Vardek: sur nöbetinde ayak sabit, görünüşe yönelik asimetrik çevre taraması.
   Contains adapted motion capture data from the Advanced Computing Center for the Arts and Design
   (ACCAD), The Ohio State University: Male1_A4_LookAround.bvh, frames 15–153 of the 30 Hz capture.
   CC BY 3.0 https://creativecommons.org/licenses/by/3.0/
   Source: https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
   File SHA-256: 0b758b20f06f9fe34e285edfb7f631913e1131941ced51e577e21a1cfc7b2d0f.
   Changes: FK in anatomical facing coordinates, chest/head relative deltas, damped, bounded,
   10 Hz sampling and quantization, no original translations, leg channels or actor mesh. */
{
 const rows=new Int16Array([
  0,0,0,0,0,0,
  2,0,1,2,2,1,
  3,0,3,8,5,0,
  5,0,4,40,10,1,
  6,0,7,140,10,2,
  13,0,12,261,11,7,
  23,3,15,353,7,10,
  42,2,19,408,6,15,
  59,1,22,419,8,18,
  78,-2,19,409,8,22,
  94,-3,18,400,9,21,
  105,-4,15,391,9,21,
  108,-6,14,383,11,22,
  108,-7,13,347,18,19,
  104,-6,10,270,31,17,
  94,-7,12,174,40,7,
  80,-9,9,89,40,-3,
  68,-8,5,28,31,-5,
  58,-6,2,-5,24,0,
  50,-4,-1,-18,19,5,
  43,-2,-1,-21,14,8,
  40,0,-2,-21,10,9,
  38,-1,-3,-21,12,9,
  35,-1,-2,-23,12,9,
  31,0,-2,-32,11,13,
  20,2,-5,-67,11,15,
  11,1,-6,-162,18,9,
  -1,2,-11,-262,18,0,
  -19,5,-14,-334,20,-2,
  -32,5,-18,-372,22,-5,
  -43,9,-20,-402,18,-4,
  -51,10,-22,-436,15,1,
  -56,11,-25,-440,16,10,
  -61,8,-24,-440,20,9,
  -64,8,-25,-440,22,9,
  -64,7,-24,-440,25,10,
  -62,8,-21,-433,26,15,
  -59,5,-23,-407,32,21,
  -58,1,-19,-343,35,23,
  -52,2,-19,-263,33,33,
  -47,0,-18,-186,36,40,
  -40,-2,-16,-123,37,46,
  -34,-3,-15,-63,37,50,
  -29,-3,-15,-24,32,44,
  -24,-3,-14,-9,28,36,
  -17,-1,-14,-8,24,33,
  -14,1,-15,-10,23,32,

 ]),rate=10,length=(rows.length/6-1)/rate;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),base=animRig;
 const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 let scan=null;
 animRig=function(r,dt,s){
  if(!r||Z!==TOWN||TL10.qg.barlas?.rig!==r)return base.apply(this,arguments);
  if(!scan||scan.r!==r)scan={r,phase:0,blend:0,ch:new THREE.Quaternion(),hd:new THREE.Quaternion(),applied:false};
  const a=scan,c=r.chest,h=r.head;
  // Undo the previous additive layer before the normal pose and talk-facing layers.
  if(a.applied){c.quaternion.copy(a.ch);h.quaternion.copy(a.hd);a.applied=false;}
  const out=base.apply(this,arguments);
  if(!dt||!s||!P||MODE!=='play'||P.dead||!r.root.visible||LOW||SET.bat||SET.motion180===false||SET.nf12||reduce.matches||DLG.on||PANEL){
   a.phase=a.blend=0;return out;
  }
  const x=P.x-r.root.position.x,z=P.z-r.root.position.z,d=x*x+z*z;
  if(d<15.5||d>136||s.spd>.08){a.phase=a.blend=0;return out;}
  const step=Math.min(dt,.065);
  a.phase=(a.phase+step)%(length+3.8);a.blend=Math.min(1,a.blend+step*2.8);
  if(a.phase>=length)return out;
  const frame=a.phase*rate,i=Math.floor(frame),f=frame-i,k=i*6,j=k+6;
  const amp=smooth((d-15.5)/10)*smooth((136-d)/38)*smooth(a.blend)*smooth(a.phase/.52)*smooth((length-a.phase)/.58)*.001;
  a.ch.copy(c.quaternion);a.hd.copy(h.quaternion);a.applied=true;
  c.rotation.y+=(rows[k]+(rows[j]-rows[k])*f)*amp;
  c.rotation.x+=(rows[k+1]+(rows[j+1]-rows[k+1])*f)*amp;
  c.rotation.z+=(rows[k+2]+(rows[j+2]-rows[k+2])*f)*amp;
  h.rotation.y+=(rows[k+3]+(rows[j+3]-rows[k+3])*f)*amp;
  h.rotation.x+=(rows[k+4]+(rows[j+4]-rows[k+4])*f)*amp;
  h.rotation.z+=(rows[k+5]+(rows[j+5]-rows[k+5])*f)*amp;
  return out;
 };
}
