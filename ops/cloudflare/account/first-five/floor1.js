/* Kafesin Altı: opt-in discovery and first-floor combat cues. Existing loot, locks and saves are untouched. */
{
 const visits=new WeakMap();let opening=null;
 const floor=z=>z?.kind==='dungeon'&&z.floor===1&&!z.boss&&!z.train&&!z.pvp&&!z.prolog10&&realFloor(z);
 const tr=(a,b)=>T16(a,b);
 const origAct=enemyAct;
 enemyAct=function(e,action,duration){
  if(floor(Z)&&e?.guard&&!guestNet()&&typeof duration==='number'&&duration>0&&duration<.84)duration=.84;
  return origAct.call(this,e,action,duration);
 };
 function groundClue(z,s){
  const c=z.inter.find(it=>it.kind==='chest'&&!it.used&&!it.hidden&&Math.hypot(it.x-s.x,it.z-s.z)>4);
  if(!c||!c.g)return;
  // No pointer through walls; mark only a measured, walkable short side approach.
  for(const [dx,dz] of [[0,-1],[1,0],[0,1],[-1,0]]){
   const x=c.x+dx*2.4,y=c.z+dz*2.4;
   if(blocked(x,y,.48)||blocked(c.x+dx*1.6,c.z+dz*1.6,.35))continue;
   const group=new THREE.Group();group.name='First-depth ash footprints';
   const mat=new THREE.MeshBasicMaterial({color:0x76624b,transparent:true,opacity:.41,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
   const geo=new THREE.PlaneGeometry(.095,.23);
   for(let i=0;i<4;i++){
    const foot=new THREE.Mesh(geo,mat),d=2.35-i*.46,w=i%2?.1:-.1;
    foot.rotation.x=-Math.PI/2;foot.rotation.z=-Math.atan2(dx,dz);
    foot.position.set(c.x+dx*d-dz*w,.025,c.z+dz*d+dx*w);group.add(foot);
   }
   z.group.add(group);s.clue=true;return;
  }
 }
 function clearOpening(){
  if(!opening)return;
  const {mesh}=opening;opening=null;
  mesh.parent?.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();
 }
 function showOpening(z,e,witch){
  if(typeof THREE==='undefined'||!z.group)return;
  // Broken floor inlay, not a ring or a warning telegraph. Static in reduced motion too.
  const shape=new THREE.Shape();
  if(witch){shape.moveTo(-.32,-.12);shape.lineTo(.32,-.12);shape.lineTo(0,.19);}
  else{shape.moveTo(-.36,0);shape.lineTo(0,-.19);shape.lineTo(.36,0);shape.lineTo(0,.19);}
  shape.closePath();
  const cut=new THREE.Path();
  if(witch){cut.moveTo(-.15,-.066);cut.lineTo(0,.085);cut.lineTo(.15,-.066);}
  else{cut.moveTo(-.20,0);cut.lineTo(0,.10);cut.lineTo(.20,0);cut.lineTo(0,-.10);}
  cut.closePath();shape.holes.push(cut);
  const mesh=new THREE.Mesh(new THREE.ShapeGeometry(shape),
   new THREE.MeshBasicMaterial({color:witch?0xacc2bd:0xc6ab87,transparent:true,opacity:.18,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
  mesh.name='First-depth recovery inlay';mesh.rotation.x=-Math.PI/2;
  mesh.position.set(e.x,.038,e.z);z.group.add(mesh);
  opening={z,e,mesh};
 }
 const oldChest=openGuardChest;
 openGuardChest=function(it){
  const active=floor(Z)&&!it?.used&&!guestNet();
  const result=oldChest.apply(this,arguments);
  if(active&&it.used){const s=visits.get(Z);if(s)s.chest=true;}
  return result;
 };
 XTICK.push(dt=>{
  if(opening){
   const {z,e,mesh}=opening;
   if(z!==Z||MODE!=='play'||!P||P.dead||PANEL||NET.on||e.dead||!e.act||!e.hitDone||
    e.actT>=e.actDur||Math.hypot(e.x-P.x,e.z-P.z)>=5.5)clearOpening();
   else mesh.position.set(e.x,.038,e.z);
  }
  if(MODE!=='play'||!P||P.dead||!floor(Z))return;
  let s=visits.get(Z);
  if(!s){s={time:0,x:P.x,z:P.z,weight:0};visits.set(Z,s);try{groundClue(Z,s);}catch(_){}}
  if(PANEL||!dt)return;
  s.time+=dt;s.weight+=dt;if(s.weight<.12)return;s.weight=0;
  if(!s.intro&&s.time>=1.2){
   s.intro=true;
   msg(P.cls==='cadi'?tr('Thyra: Kül izini takip et. Düşmanları birbirine yaklaştır, sonra şimşeği sal.','Thyra: Follow the ash tracks. Draw them together, then loose the lightning.'):
    tr('Thyra: Kül izini takip et. Ağır vuruşu rakibin açığına sakla.','Thyra: Follow the ash tracks. Save your heavy strike for an opening.'));
  }
  if(opening&&!losClear(P.x,P.z,opening.e.x,opening.e.z))clearOpening();
  if(!s.guardCue&&!NET.on&&typeof losClear==='function'){
   const e=Z.enemies?.find(e=>e.guard&&!e.dead&&e.act&&e.hitDone&&
    e.actDur-e.actT>=.18&&Math.hypot(e.x-P.x,e.z-P.z)<5.5&&losClear(P.x,P.z,e.x,e.z));
   if(e){
    s.guardCue=true;
    showOpening(Z,e,P.cls==='cadi');
    msg(P.cls==='cadi'?tr('Bekçi toparlanıyor. Menzilini koru, şimşeği sal.','The guard is recovering. Keep your distance and loose your lightning.'):
     tr('Bekçi toparlanıyor. Ağır vuruş için açığın var.','The guard is recovering. There is an opening for a heavy strike.'));
   }
  }
  if(s.chest&&!s.equip&&s.time>=5&&Z.ground?.some(g=>g.it?.kind==='gear'&&Math.hypot(g.x-P.x,g.z-P.z)<4)){
   s.equip=true;msg(tr('Eşyayı kuşan: yeni görünümü karakterinde kontrol et.','Equip the item and see how it looks on your character.'));
  }
 });
}


/* First guard chest lesson: one visible equipment upgrade, never auto-equips. */
{
 const key='ashFirstChestReward',tr=(a,b)=>T16(a,b);
 // msg accepts styled markup; comparison names must remain plain text.
 const escapeName=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
 if(!PERSIST.includes(key))PERSIST.push(key);
 const before=openGuardChest;
 openGuardChest=function(chest){
  const z=Z,p=P,ready=z?.kind==='dungeon'&&z.floor===1&&!z.train&&!z.pvp&&!z.boss&&realFloor(z)&&!NET.on&&
   (p?.cls==='sovalye'||p?.cls==='cadi')&&!p[key]&&chest&&!chest.used;
  const value=before.apply(this,arguments);
  if(!ready||Z!==z||P!==p||!chest.used||z.ashFirstFitting)return value;
  const witch=p.cls==='cadi',slot=witch?'helm':'armor',name=witch?tr('Köz Dikişi Başlığı','Cinderstitch Hood'):tr('Ocak Nöbeti Zırhı','Hearthwatch Armor');
  const fitting={kind:'ashFirstFitting',x:chest.x,z:chest.z,r:1.65,used:false,label:tr('Başlangıç ekipmanını al: ','Claim field equipment: ')+name,
   act(){
    if(Z!==z||P!==p||NET.on||p.dead||p[key]||this.used)return;
    if(invCnt()>=INV_MAX){msg(tr('Çantada bir yer aç. Ekipman burada bekliyor.','Make room in your bag. The equipment will wait here.'));return;}
    const it=seeded(((z.seed||1)^125213)|0,()=>makeGear(Math.max(2,Math.min(5,z.alvl||2)),1,slot));
    if(!it||it.kind!=='gear')return;
    it.name=name;it.unid=false;it.nw=1;it.bound=1;
    p.inv.push(it);p[key]=true;this.used=true;
    try{window.__saveNow?.();}catch(_){}save();
    const worn=p.eq?.[slot],safeName=escapeName(name);
    const next=worn?.name?tr(' Çantada '+escapeName(worn.name)+' ile karşılaştır.', ' Compare it with '+escapeName(worn.name)+' in the bag.'):
     tr(' Çantadan boş yuvaya kuşanabilirsin.', ' You can equip it in the empty slot from the bag.');
    sfx('pick');msg(tr('Çantada: '+safeName+'.','In your bag: '+safeName+'.')+next);
   }};
  z.ashFirstFitting=fitting;z.inter.push(fitting);
  return value;
 };
}
