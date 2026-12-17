export function patchWarmWalk(s){
 const before="lights17();const hid=[];scene.traverse(o=>{if(o.visible===false&&o!==scene){hid.push(o);o.visible=true;}});\n  const fc=[];scene.traverse(o=>{if(o.frustumCulled&&(o.isMesh||o.isPoints||o.isLine||o.isSprite)){fc.push(o);o.frustumCulled=false;}});";
 const after="lights17();const hid=[],fc=[];scene.traverse(o=>{\n   if(o.visible===false&&o!==scene){hid.push(o);o.visible=true;}\n   if(o.frustumCulled&&(o.isMesh||o.isPoints||o.isLine||o.isSprite)){fc.push(o);o.frustumCulled=false;}\n  });";
 if(s.split(after).length===2&&!s.includes(before))return s;
 if(s.split(before).length!==2)throw Error('Unexpected warm17 traversal anchors');
 return s.replace(before,after);
}
