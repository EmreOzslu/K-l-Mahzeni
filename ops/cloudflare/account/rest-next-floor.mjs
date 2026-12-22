export function patchRestNext28(source){
 const marker='return `<div class="cd" data-rest-exit-step="${step}"><span class="ic" aria-hidden="true" style="color:#40e0d0">↧</span><div class="tx"><b>${T16(\'Bu katın çıkışı\',\'Exit this floor\')}</b><p>${T16(copy[0],copy[1])}</p></div></div>`;';
 if(!source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');")||source.split(marker).length!==2)throw new Error('Rest next 28 anchor changed');
 const supplemental=`// 28 · Only the actual fourth-floor refuge gives a clue about its neighbouring floor.
 const refuge=z.safe268, exit=z.exitIt;
 const clue28=z.kind==='dungeon'&&z.act===0&&z.floor===4&&z.ff===4&&refuge&&
  DIN457.station===refuge&&(DIN457.st===1||DIN457.st===2)&&DIN457.room()===refuge&&
  !NET.on&&!NET.cosm&&!NET.tg&&exit.kind==='portal'&&exit.pk==='exit'&&!exit.used&&z.inter?.includes(exit)
  ?\`<p data-rest-next28><b>\${T16('Sonraki kat · Mahzen 5','Next floor · Depth 5')}</b> · \${T16('Mührün dibindeki çatlaklara bak. Taş hangi taraftan kırılmış?','Look at the cracks under the seal. Which side did the stone break from?')}</p>\`:'';
 `;
 return source.replace(marker,()=>supplemental+marker.replace('${T16(copy[0],copy[1])}</p>','${T16(copy[0],copy[1])}</p>${clue28}'));
}
