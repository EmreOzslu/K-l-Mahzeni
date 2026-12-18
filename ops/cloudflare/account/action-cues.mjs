// Context cues for the web build. Existing sound toggle, mix and success cues stay intact.
const hooks=[
  [
    "try{sfx('ui_close');}catch(_){}}\n/* yeni oyuncu mu?",
    "try{sfx('ui_ashBlocked');}catch(_){}}\n/* yeni oyuncu mu?",
    1
  ],
  [
    "P.noMana=1.5;}return false;",
    "sfx('ui_ashResource');P.noMana=1.5;}return false;",
    3
  ],
  [
    " if(sampleLayer(k))return;\n switch(k){",
    " if(sampleLayer(k))return;\n switch(k){\n case'ui_ashBlocked':\n  if(AU.ctx.state==='running'){tone(196,.095,'triangle',.095,118);nz(.045,580,.048,1.2,280);}\n  break;\n case'ui_ashResource':\n  if(AU.ctx.state==='running'){tone(296,.10,'sine',.080,210);tone(205,.13,'triangle',.052,147,.065);}\n  break;",
    1
  ]
];
export function patchActionCues(source){
 for(const [before,after,count] of hooks){
  if(source.split(before).length!==count+1||source.includes(after))throw new Error('Action cue hook changed: '+before.slice(0,42));
  source=source.split(before).join(after);
 }
 return source;
}
