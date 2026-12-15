/* Ashbelow beta: local presentation for the existing floor 3/4 systems. */
{
 const done=new WeakSet();
 const tr=(a,b)=>T16(a,b);
 const rename=(it,s)=>{if(it&&!it.used)it.label=s;};
 function detail(z,anchor,floor){
  if(!anchor||!z.group||typeof THREE==='undefined')return;
  const g=new THREE.Group(),m=propMats(),x=anchor.x,y=anchor.z;
  if(!Number.isFinite(x)||!Number.isFinite(y))return;
  g.position.set(x,.44,y);z.group.add(g);
  if(floor===3){
   mesh(RG.box,m.metal,g,0,.40,0,.05,.80,.05);
   mesh(RG.box,m.metal,g,0,.72,0,.68,.04,.06);
   mesh(RG.box,m.woodD,g,-.29,.57,0,.21,.04,.18);
   mesh(RG.box,m.metal,g,.29,.55,0,.18,.04,.15);
  }else{
   const a=mesh(RG.box,m.stoneD,g,-.24,.29,0,.43,.68,.12);
   const b=mesh(RG.box,m.metal,g,.25,.24,0,.40,.60,.10);
   a.rotation.z=.13;b.rotation.z=-.16;
  }
 }
 function install(z){
  const p=z.p499;if(!p||done.has(z)||z.kind!=='dungeon'||z.boss)return;
  const floor=Number(z.floor);if(floor!==3&&floor!==4)return;
  done.add(z);
  if(floor===3){
   for(const c of p.cages||[])rename(c.it,tr('Tartıhane · Kafesli sevkiyat','Weighhouse · Caged shipment'));
   rename(p.kis?.it,tr('Servis kolu · Bu kata dönüşü aç','Service lever · Unlock return to this floor'));
   const lore=z.inter?.find(it=>it.kind==='yazit499');
   if(lore){rename(lore,tr('Tartıhane kalıntısını incele','Examine the Weighhouse remains'));detail(z,lore,3);}
  }else{
   for(const it of z.inter||[]){
    if(it.kind==='mesale499')rename(it,tr('Meşale al · Karanlığı 45 sn iter','Take torch · Push back darkness for 45s'));
    if(it.kind==='arena499')rename(it,tr('İsteğe bağlı · Mühürlü arena','Optional · Sealed arena'));
   }
   const lore=z.inter?.find(it=>it.kind==='yazit499');
   if(lore){rename(lore,tr('Çatlak levhayı incele','Examine the cracked plate'));detail(z,lore,4);}
  }
 }
 XTICK.push(()=>{if(MODE==='play'&&Z?.p499)install(Z);});
}
