export function patchDepremContact45(s){
 const at=s.lastIndexOf('})();\n</script>');if(at<0)throw Error('Protected game closure missing');
 return s.slice(0,at)+`
/* #45 · Deprem. Shoe mesh ground support after the authored visual stance. */
{
 const positions=new WeakMap(),V=()=>new THREE.Vector3();
 const point=V(),hip=V(),knee=V(),ankle=V(),goal=V(),pole=V(),q=new THREE.Quaternion();
 function soles45(mesh){
  const geo=mesh.geometry,old=positions.get(geo);if(old)return old;
  const p=geo.getAttribute('position'),sets=[new Map(),new Map()];
  if(!p)return [];
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(y>.18)continue;
   const set=sets[x>0?0:1],key=Math.floor(Math.abs(x)*24)+':'+Math.floor(z*28),o=set.get(key);
   if(!o||y<o.y)set.set(key,{i,y});
  }
  const a=sets.map(m=>Array.from(m.values(),o=>o.i));positions.set(geo,a);return a;
 }
 const orig45=applyStance180;
 applyStance180=function(r,K,p=P){
  const out=orig45.apply(this,arguments),a=K?.taban465;
  if(p!==P||r!==p?.rig||p.cls!=='sovalye'||p.actSk!==SKILLS.s_deprem||!p.act||
     p.leap||p.roll>0||p.hurt>0||p.dead||p.dashS||p.whirl||p.riding||p.ail?.frozen>0||
     a?.stamp!==p.actStamp||a.zone!==Z||!a.active||a.w<.17||(p.moving||0)>.18)return out;
  // Exact native boot mesh only; custom fitted or exposed different boots are still native.
  const mesh=K.parts.kg_shoes,skin=mesh?.boneTransform;
  if(!mesh?.visible||!mesh.isSkinnedMesh||typeof skin!=='function')return out;
  const ids=soles45(mesh),pos=mesh.geometry.attributes.position;
  for(let i=0;i<2;i++){
   const l=a.legs[i];if(!l?.direct||!ids[i]?.length)continue;
   let low=Infinity;
   for(const j of ids[i]){point.fromBufferAttribute(pos,j);skin.call(mesh,j,point).applyMatrix4(mesh.matrixWorld);low=Math.min(low,point.y);}
   if(!(low<-.016&&low>-.15))continue;
   ankle.setFromMatrixPosition(l.f.matrixWorld);hip.setFromMatrixPosition(l.u.matrixWorld);
   knee.setFromMatrixPosition(l.l.matrixWorld);pole.subVectors(knee,hip);
   if(pole.lengthSq()<.04)continue;
   goal.copy(ankle);goal.y+=Math.min(.085,-.016-low)*THREE.MathUtils.smoothstep(a.w,.17,.62);
   l.f.getWorldQuaternion(q);
   // Vertical only: preserves step X/Z and weight direction, no torso or gameplay root offset.
   solveLeg180(l,goal,1,.085,pole.normalize(),q);
  }
  return out;
 };
}
`+s.slice(at);
}
