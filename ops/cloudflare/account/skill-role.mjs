// Existing Witch skill detail: labels only, not a new skill branch.
export function patchSkillRole21(source){
 for(const [marker,replacement] of [
 ["if(cur){const s=SKILLS[cur],si=skillInst(cur);h+=`","if(cur){const s=SKILLS[cur],si=skillInst(cur),ashRole21=P.cls==='cadi'?(cur==='c_kivilcim'?T16('Nişanlı atış · mana üretir','Aimed shot · builds mana'):cur==='c_zincir'?T16('Düşman grubu · zincirleme isabet','Enemy groups · chains on hit'):''):'';h+=`"],
 ["${s.tags.map(t=>`<span>${TAGN[t]||t}</span>`).join('')}${si.total?","${s.tags.map(t=>`<span>${TAGN[t]||t}</span>`).join('')}${ashRole21?`<span data-ash-skill-role21>${esc(ashRole21)}</span>`:''}${si.total?"]]){
  if(source.split(marker).length!==2)throw new Error('Skill role 21 anchor mismatch: '+marker);
  source=source.replace(marker,()=>replacement);
 }
 return source;
}
