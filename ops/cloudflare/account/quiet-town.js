/* Keep the town's existing services and interactions; surface only local names. */
const quietTown=(()=>{
 const hintType=new WeakMap(),screen=[0,0,false];
 let npc=null,guide=null,town=null;
 function type(z,l){
  if(l.kmGuide)return 2;
  if(hintType.has(l))return hintType.get(l);
  const k=kmIsNpcName(z,l)?1:0;hintType.set(l,k);return k;
 }
 function select(z,p){
  const beforeNpc=npc,beforeGuide=guide;npc=null;guide=null;town=z;
  if(SET.detailedHUDAsh===true||z?.kind!=='town'||!p||p.dead)return;
  let npcScore=Infinity,guideScore=Infinity;
  for(const l of z.labels){
   const dx=l.x-p.x,dz=l.z-p.z,d=dx*dx+dz*dz;
   if(d>100)continue;
   const k=type(z,l);if(!k||d>(k===1?20.25:100))continue;
   toScreen(l.x,l.y,l.z,screen);
   if(!screen[2]||screen[1]<28)continue;
   const score=d-(l===(k===1?beforeNpc:beforeGuide)?1.4:0);
   if(k===1&&score<npcScore){npc=l;npcScore=score;}
   if(k===2&&score<guideScore){guide=l;guideScore=score;}
  }
 }
 function show(z,l){
  if(SET.detailedHUDAsh===true||z!==town||z.kind!=='town')return true;
  const k=type(z,l);
  return !k||(k===1?l===npc:l===guide);
 }
 return {select,show};
})();
