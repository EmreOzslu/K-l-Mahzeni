export function patchRestNote19(s){
 const anchor="  g.add(upright,forNext);z.group.add(g);s.ashRestStory19=g;";
 if(s.split(anchor).length!==2)throw Error('Unexpected existing rest vignette');
 s=s.replace(anchor,anchor+String.raw`
  // A small folded note lies with the two bowls. It is part of the same decoration, not a pickup.
   const d=typeof LANG12!=='undefined'&&LANG12==='en'?'en':'tr';
   const cache=ashRestStory19.notes||(ashRestStory19.notes={});
   if(!cache[d]){
    const c=document.createElement('canvas');c.width=256;c.height=220;
    const c2=c.getContext('2d'),bg=c2.createLinearGradient(12,5,241,217);
    bg.addColorStop(0,'#ac8d60');bg.addColorStop(.52,'#baa075');bg.addColorStop(1,'#8c704f');
    c2.fillStyle=bg;c2.fillRect(0,0,256,220);
    c2.fillStyle='#635340';c2.fillRect(0,213,256,7);c2.fillRect(0,0,6,220);
    c2.strokeStyle='rgba(69,53,37,.34)';c2.lineWidth=2;
    for(let i=0;i<12;i++){const y=18+i*17;c2.beginPath();c2.moveTo(9+(i*17)%11,y);c2.lineTo(244-(i*19)%17,y+((i%3)-1));c2.stroke();}
    c2.fillStyle='#59392c';c2.beginPath();c2.arc(198,185,12,0,Math.PI*2);c2.fill();
    c2.textAlign='center';c2.fillStyle='#34261c';c2.font='700 33px Georgia,serif';
    const lines=d==='en'?['For whoever','comes next.']:['Sıradaki','yolcuya.'];
    lines.forEach((line,i)=>c2.fillText(line,128,110+i*42));
    c2.fillStyle='#71503d';c2.fillRect(105,176,46,3);
    const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;
    cache[d]=new THREE.MeshLambertMaterial({map:tex});
   }
   const pg=ashRestStory19.noteGeo||(ashRestStory19.noteGeo=new THREE.PlaneGeometry(.41,.352));
   const note=new THREE.Mesh(pg,cache[d]);note.name='ash-rest-letter19';
   note.position.set(-.053,.151,.254);
   note.rotation.set(-1.15,0,-.16);g.add(note);
 `); 
 const lore=" h_lore(){const L=typeof LORE!=='undefined'?LORE:[];return L.map(t=>";
 if(s.split(lore).length!==2)throw Error('Unexpected rest lore renderer');
 return s.replace(lore,` h_lore(){const L=typeof LORE!=='undefined'?LORE:[];const note=Z?.floor===4&&this.station===Z.safe268&&this.station?.ashRestStory19?.getObjectByName('ash-rest-letter19')?'<div class="lo" data-rest-letter19><b>'+esc(T16('Sofranın yanındaki not','The note beside the bowls'))+'</b><p>'+esc(T16('Sıradaki yolcuya. İkinci tas senin. Ateşi söndürme.','For whoever comes next. The second bowl is yours. Keep the fire going.'))+'</p></div>':'';return note+L.map(t=>`);
}
