export function patchChapelReading29(source){
 const anchor=' lore557(z,13.6,30.6,\'Sunak\',\'Sunakta kül ve kurumuş kan. Taşa kazınmış: "Kapı içeriden açılır."\');';
 if(!source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');")||source.split(anchor).length!==2)throw new Error('Chapel reading anchor changed');
 return source.replace(anchor,()=>` // 29 · Same chapel inscription, two optional readings through the original interaction.
 const chapelReading29=lore557(z,13.6,30.6,'Sunak','Sunakta kül ve kurumuş kan. Taşa kazınmış: "Kapı içeriden açılır."');
 const readChapel29=chapelReading29.act;
 chapelReading29.act=function(){
  if(this!==chapelReading29||Z!==z||P?.dead||z.kind!=='dungeon'||z.floor!==1||z.ff!==1||z.act!==0||
     z.hand557!==1||!EL557.on||NET.on||NET.cosm||NET.tg||!(P?.cls==='sovalye'||P?.cls==='cadi'))
   return readChapel29.apply(this,arguments);
  this.used=true;
  const reading=P.cls==='sovalye'
   ?T16('Kapı içeriden açılır. Miğferler enkazın altında; nöbetçiler yerini terk etmemiş.','The door opens from within. Helms under rubble: the guards held their posts.')
   :T16('Kapı içeriden açılır. Kül, sönen rünün çizgilerine çökmüş.','The door opens from within. Ash has settled in the faded rune.');
  say(T16('Sunak','Altar'),[reading],'#d8c8a0');
 };`);
}
