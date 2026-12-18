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

/* Floor 3's already-optional shipment can be collected safely or challenged. */
{
 const tr=(a,b)=>T16(a,b),wired=new WeakSet();
 let offer=null;
 const ok=x=>x&&MODE==='play'&&Z===x.zone&&P===x.player&&!P.dead&&!NET.on&&!x.chest.used&&x.cage.open;
 const close=()=>{offer=null;closePanel();};
 const guardKind=zone=>ACTS[zone.act]?.mobs?.find(id=>Object.hasOwn(ENEMY,id));
 function challengeSpot(chest){
  if(!Number.isFinite(chest.x)||!Number.isFinite(chest.z)||typeof losClear!=='function')return null;
  for(const [dx,dz] of [[2.2,0],[-2.2,0],[0,2.2],[0,-2.2]]){
   const x=chest.x+dx,z=chest.z+dz;
   if(!blocked(x,z,.55)&&!blocked(chest.x+dx*.5,chest.z+dz*.5,.35)&&losClear(chest.x,chest.z,x,z))return [x,z];
  }
  return null;
 }
 XP.ashShipment={t:tr('Tartıhane Sevkiyatı','Weighhouse Shipment'),html:()=>{
  if(!ok(offer))return '<p>'+tr('Sevkiyat artık burada değil.','The shipment is no longer available.')+'</p>';
  const available=!!guardKind(offer.zone)&&!!challengeSpot(offer.chest);
  const intro=available
   ?tr('Sandığı şimdi alabilir veya bir depo muhafızıyla dövüşüp 3 demir daha kazanabilirsin. İniş kapısı bundan etkilenmez.','Take the chest now, or fight a store guard for 3 extra iron. This does not affect the exit.')
   :tr('Sandığı şimdi alabilirsin. İniş kapısı bundan etkilenmez.','You can take the chest now. This does not affect the exit.');
  return '<p>'+intro+'</p>'+
   '<div class="row"><button class="btn" data-ash-shipment="safe">'+tr('Sandığı al','Take the chest')+'</button>'+
   (available?'<button class="btn" data-ash-shipment="risk">'+tr('Muhafızı çağır','Challenge the guard')+'</button>':'')+'</div>';
 },bind:b=>{
  for(const button of b.querySelectorAll('[data-ash-shipment]'))button.onclick=()=>{
   const x=offer;if(!ok(x))return;
   if(button.dataset.ashShipment==='safe'){x.decided=true;close();return x.original.call(x.chest);}
   const kind=guardKind(x.zone);
   const spot=challengeSpot(x.chest);
   if(!kind||!spot||!Number.isFinite(spot[0])||!Number.isFinite(spot[1])){close();return msg(tr('Muhafız için boş yer yok. Sandığı alabilirsin.','No room for the guard. You can still take the chest.'));}
   const e=spawnEnemy(x.zone,kind,spot[0],spot[1],1,{aggro:1,xpm:.6});
   if(!e){close();return;}
   x.guard=e;x.decided=true;close();sfx('clang');
  };
 }};
 XTICK.push(()=>{
  if(MODE!=='play'||!Z?.p499||Z.kind!=='dungeon'||Z.floor!==3||Z.boss||!realFloor(Z)||NET.on||!P||P.dead||wired.has(Z))return;
  const zone=Z,player=P,cage=zone.p499.cages?.find(c=>c.it&&!c.it.used);
  if(!cage)return;
  const chest=cage.it,original=chest.act,x={zone,player,cage,chest,original,guard:null,decided:false,paid:false};wired.add(Z);
  chest.act=function(){
   if(P!==player||Z!==zone||NET.on||chest.used||!cage.open)return original.apply(this,arguments);
   if(x.guard&&!x.guard.dead)return msg(tr('Sevkiyatın muhafızı hâlâ ayakta.','The shipment guard is still standing.'));
   if(x.decided){
    const r=original.apply(this,arguments);
    if(chest.used&&x.guard?.dead&&!x.paid){x.paid=true;dropMat('demir',3,chest.x+.4,chest.z+.4);}
    return r;
   }
   offer=x;openX('ashShipment');
  };
 });
}
