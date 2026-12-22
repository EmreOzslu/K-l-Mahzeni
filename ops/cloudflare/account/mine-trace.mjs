export function patchMineTrace20(s){
 const anchor=" /* g · Kazıcı İni: kazma, kürek, balyoz, cevher yığınları, iksa kirişleri */";
 const art=`
 // Existing mine cul-de-sac only: low relief; no grid or gameplay ownership.
 if(z.floor===2&&z.hand557===2&&[30,31,32,33,34].every(q=>cellAt(z,8,q)===0&&cellAt(z,9,q)===0)&&cellAt(z,8,29)===1){
  const x=8.70;
  for(const d of[-.23,.23]){
   k.box(M.rust,x+d,.061,32.42,.07,.046,3.53,0);
   k.box(M.iron,x+d,.086,30.72,.095,.08,.14,0);
  }
  for(const q of[31.26,31.96,32.66,33.35,34.05])k.box(M.woodD,x,.043,q,.79,.048,.18,0);
  // Crooked snapped beam and three broken light-stone faces mark the blind wall.
  k.box(M.wood,x,.19,30.31,.96,.25,.20,.10,0,.10);
  k.box(M.rubble,8.17,.14,30.22,.26,.25,.25,.34,0,.10);
  k.box(M.rubble,8.57,.14,30.23,.38,.26,.25,-.09,.15,-.23);
  k.box(M.rubble,9.27,.12,30.26,.37,.18,.20,.08,0,.12);
 }
`;
 if(s.split(anchor).length!==2)throw Error('Exact M2 decor anchor changed');
 return s.replace(anchor,()=>anchor+art);
}
