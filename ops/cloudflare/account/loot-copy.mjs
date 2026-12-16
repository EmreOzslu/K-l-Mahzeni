export function patchTruthfulLoot6050(s){
 const edits=[
  ['<small>${M2.d}</small>',"<small>${k==='luck'?T16('Bu sürümde eşya nadirliğini değiştirmez.','Does not change item rarity in this build.'):M2.d}</small>"],
  [' · ${K.d}</small>${un?', " · ${k==='gam'?T16('Bu sürümde eşya nadirliğini ve düşen altını değiştirmez.','Does not change item rarity or gold drops in this build.'):K.d}</small>${un?"],
  ["title=\"${esc(PETS[k].d)}\"", "title=\"${esc(k==='kedi'?T16('%8 hareket hızı. Eşya nadirliğini değiştirmez.','8% movement speed. Does not change item rarity.'):PETS[k].d)}\""],
  ['<small>${F[2]}</small><button class="btn pri" data-fr=',"<small>${k==='alt'?T16('Bu sürümde eşya nadirliğini değiştirmez.','Does not change item rarity in this build.'):F[2]}</small><button class=\"btn pri\" data-fr="]
 ];
 for(const [a,b] of edits){
  if(s.split(a).length!==2)throw Error('60/50 loot copy hook changed: '+a);
  s=s.replace(a,()=>b);
 }
 return s;
}
