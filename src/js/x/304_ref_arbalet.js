/* Demir Arbaletçi: toparlanma vurgusu. Temas, kurulum ve tutuş aynı. */
{
 const release304={
  b_harpun:[[44,-12,-4,8,3],[69,8,3,1,-4]], // Vayne E: short recoil, then return
  b_zincir:[[44,3,-9,-8,-3],[69,2,8,4,-1]],
  b_yildirim:[[44,7,7,1,-5],[69,-2,1,0,1]],
  b_havan:[[44,-10,0,2,6],[69,7,0,-2,-4]],
  b_yagmur:[[74,1,-5,-5,6]],
  b_kiyamet:[[82,8,-6,5,-4]],
  b_alev:[[81,-3,-7,4,2]],
  b_bomba:[[56,3,4,-5,-3],[77,1,3,-2,-1]],
  b_tuzak:[[56,6,2,4,-4],[79,-2,-2,-2,1]],
  b_taret:[[59,4,-4,1,-3],[76,7,2,-1,-5]],
  b_isaret:[[54,-2,4,-4,2],[78,0,-3,-1,0]],
  b_barut:[[58,5,6,-4,-2],[74,-4,4,4,5]],
  b_takla:[[64,-6,7,-6,1],[80,7,-3,2,-6]] // Vayne Q/Quinn E: low recovery after the plant
 };
 const bySkill=SKILLPOSE279.get().arbalet;
 for(const [id,beats] of Object.entries(release304)){
  const clip=bySkill?.[id];if(!clip)continue;
  const keys=clip.keys;
  const recovered=beats.map(([at])=>keys.findIndex(([t])=>Math.abs(t-at/100)<1e-6));
  if(recovered.some(i=>i<1||i>=keys.length-1||keys[i-1][0]<clip.cue))continue;
  for(let j=0;j<beats.length;j++){
   const [,x,y,z,h]=beats[j],p=keys[recovered[j]][1];
   p.chX=(p.chX||0)+x/100;p.chY=(p.chY||0)+y/100;
   p.chZ=(p.chZ||0)+z/100;p.hd=(p.hd||0)+h/100;
  }
 }
}
