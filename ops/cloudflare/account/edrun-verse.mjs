export function patchEdrunVerse(source){
 const native=" else{say(Q.n,Q.end,'#7fe0ff');qgReward10(k);q.s=0;q.n++;}";
 const end='})();\n</script>\n<script src="/gameplay-save.mjs" type="module"></script>';
 if(!source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');")||
  [native,end].some(s=>source.split(s).length!==2)||source.includes('ashEdrunVerse9'))throw Error('Edrun verse anchors changed');
 return source.replace(native,` else{say(Q.n,ashEdrunVerse9(k,q,Q.end),'#7fe0ff');qgReward10(k);q.s=0;q.n++;}`)
 .replace(end,`
// #9 · A first turn-in earns one extra verse in the existing conversation.
function ashEdrunVerse9(key,q,lines){
 return key==='ilyas'&&q.s===2&&q.n===0&&Z===TOWN&&Array.isArray(lines)
  ?lines.concat([T16('Bu gece ateş başında senden bir dize kalacak.','Tonight, one verse at this fire will remember you.')])
  :lines;
}
`+end);
}
