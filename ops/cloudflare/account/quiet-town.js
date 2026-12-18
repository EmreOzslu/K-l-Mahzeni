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
  // New characters get one route in sight, not a wall of competing names.
  const isFirst=(p.stt?.floors??0)===0&&(p.maxFloor??1)<=1&&!p.tut?.boss;
  let npcScore=Infinity,guideScore=Infinity,priority=-1;
  for(const l of z.labels){
   const dx=l.x-p.x,dz=l.z-p.z,d=dx*dx+dz*dz;
   if(d>(isFirst&&l.kmRoute==='crypt'?400:100))continue;
   const k=type(z,l);const first=isFirst&&l.kmRoute==='crypt';
   if(!k||d>(k===1?20.25:first?400:100))continue;
   toScreen(l.x,l.y,l.z,screen);
   if(!screen[2]||screen[1]<28)continue;
   const score=d-(l===(k===1?beforeNpc:beforeGuide)?1.4:0)-(l.kmRoute?9:0);
   if(k===1&&score<npcScore){npc=l;npcScore=score;}
   if(k===2){
    const rank=first?1:0;
    if(rank>priority||(rank===priority&&score<guideScore)){priority=rank;guide=l;guideScore=score;}
   }
  }
  if(isFirst&&guide?.kmRoute==='crypt'&&Math.hypot(guide.x-p.x,guide.z-p.z)>3)npc=null;
 }
 function show(z,l){
  if(SET.detailedHUDAsh===true||z!==town||z.kind!=='town')return true;
  const k=type(z,l);
  return !k||(k===1?l===npc:l===guide);
 }
 return {select,show};
})();
