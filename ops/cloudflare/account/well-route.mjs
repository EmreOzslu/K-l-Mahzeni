export function patchWellApproach(s){
 const edit=(a,b)=>{if(s.split(a).length!==2)throw Error('Unexpected well approach anchor');s=s.replace(a,b);};
 edit('  return Z.wellEntry21?{x:K21.cx,z:K21.cz}:null;', '  // The well marker stays centered; the dotted path targets its walkable landing.\n  const well=Z.wellEntry21;\n  return well&&!wellNear21(P.x,P.z)?well:null;');
 edit("   if(Z.wellEntry21)return {name:tr('Kül Kuyusu’na git'", "   if(Z.wellEntry21&&nearestInter()===Z.wellEntry21)return {name:tr('Kül Kuyusu önündesin','You are at the Ash Well'),hint:tr('Kademeni seçmek için kuyuyla etkileş.','Interact with the well to choose a world tier.'),kind:'play'};\n   if(Z.wellEntry21)return {name:tr('Kül Kuyusu’na git'");
 return s;
}
