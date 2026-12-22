/* REF800 · Edit authored posture accents only. Native contact, action clock,
   arm slots, and neutral keyframes stay owned by the existing animation rig. */
const REF800=(()=>{
 const targets=['chX','chY','chZ','hd'],hits=Object.create(null);
 function adjust(cls,rows){
  const by=SKILLPOSE279.get()[cls];
  if(!by)return 0;
  const done=hits[cls]||(hits[cls]=new Set());
  for(const [skill,before,after] of rows){
   const clip=by[skill],keys=clip?.keys;
   if(!keys||done.has(skill))continue;
   const cue=clip.cue,k=keys.findIndex(([at])=>Math.abs(at-cue)<1e-6);
   if(k<2||k>keys.length-3)continue;
   for(const [i,delta] of [[k-1,before],[k+1,after]]){
    const p=keys[i][1];
    for(let j=0;j<targets.length;j++){
     const key=targets[j],n=delta[j]||0;
     if(n)p[key]=(p[key]||0)+Math.max(-14,Math.min(14,n))/100;
    }
   }
   done.add(skill);
  }
  return done.size;
 }
 function list(cls){return [...(hits[cls]||[])];}
 return {adjust,list};
})();
