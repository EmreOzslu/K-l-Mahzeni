export function patchAllyTargetDistance(s){
 const a="function nearestEnemy(x,z,r){let b=null,bd=r;for(const e of Z.enemies){if(e.dead)continue;const d=dist(e.x,e.z,x,z);if(d<bd){bd=d;b=e;}}return b;}";
 if(s.split(a).length!==2||s.split("const dist=(ax,az,bx,bz)=>Math.hypot(ax-bx,az-bz);").length!==2)throw Error('Unexpected ally targeting anchors');
 s=s.replace(a,`function nearestEnemy(x,z,r){
 let b=null,bd=r;
 for(const e of Z.enemies){
  if(e.dead)continue;
  const dx=e.x-x,dz=e.z-z;
  // Axis rejection cannot remove a nearer candidate; preserve exact radial ties.
  if(Math.abs(dx)>bd||Math.abs(dz)>bd)continue;
  const d=Math.hypot(dx,dz);if(d<bd){bd=d;b=e;}
 }
 return b;
}`);
 const old=" for(const e of Z.enemies){if(e.dead||(e.rig&&!e.rig.root.visible))continue;const dp=dist(e.x,e.z,P.x,P.z);if(dp>9.5)continue;";
 const next=" for(const e of Z.enemies){if(e.dead||(e.rig&&!e.rig.root.visible))continue;\n  const dx=e.x-P.x,dz=e.z-P.z;if(Math.abs(dx)>9.5||Math.abs(dz)>9.5)continue;\n  const dp=Math.hypot(dx,dz);if(dp>9.5)continue;";
 if(s.split(old).length!==2)throw Error('Unexpected formation target anchor');
 return s.replace(old,next);
}
