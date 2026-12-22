export function patchEnemyDistance36(s){
 const pre="  const dx=P.x-e.x,dz=P.z-e.z;if(!e.boss&&(Math.abs(dx)>37||Math.abs(dz)>37)){e.rig.root.visible=e.boss;continue;}const d=Math.hypot(dx,dz)||.001;const vis=d<36||e.boss;e.rig.root.visible=vis;if(!vis)continue;";
 const post=`  const dx=P.x-e.x,dz=P.z-e.z;
  // Only an unambiguously outside ordinary enemy can bypass the square root.
  // Keep legacy axis rejection value, exact near boundary, distance and boss behavior.
  if(!e.boss&&(Math.abs(dx)>37||Math.abs(dz)>37)){e.rig.root.visible=e.boss;continue;}
  if(!e.boss&&dx*dx+dz*dz>1296.000001){e.rig.root.visible=false;continue;}
  const d=Math.hypot(dx,dz)||.001;const vis=d<36||e.boss;e.rig.root.visible=vis;if(!vis)continue;`;
 if(s.split(pre).length!==2)throw Error('Unexpected native enemy distance anchor');
 return s.replace(pre,post);
}
