// #35c · Ground objects still animate before any distance work is skipped.
export function patchPickupDistance35(s) {
 const a="  if(P.dead||Math.abs(o.x-P.x)>=5.5||Math.abs(o.z-P.z)>=5.5)continue;let d=dist(o.x,o.z,P.x,P.z);if((o.kind==='gold'||o.kind==='orb'||o.kind==='cur'||o.kind==='mat')&&d>0&&d<5.5&&o.vy==null&&o.t>.3)";
 const b="  if(P.dead)continue;const dx=o.x-P.x,dz=o.z-P.z,ax=Math.abs(dx),az=Math.abs(dz);\n  if(ax>=5.5||az>=5.5)continue;\n  if(o.kind==='item'){if(o.vy!=null||ax>.95||az>.95)continue;}\n  else if(dx*dx+dz*dz>30.250000000001)continue;\n  let d=dist(o.x,o.z,P.x,P.z);if((o.kind==='gold'||o.kind==='orb'||o.kind==='cur'||o.kind==='mat')&&d>0&&d<5.5&&o.vy==null&&o.t>.3)";
 if(s.split(a).length!==2)throw Error('Expected one native pickup distance anchor');
 return s.replace(a,b);
}
