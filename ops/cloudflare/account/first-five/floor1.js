/* Kafesin Altı: opt-in discovery and first-floor combat cues. Existing loot, locks and saves are untouched. */
{
 const visits=new WeakMap();let opening=null;
 const floor=z=>z?.kind==='dungeon'&&z.floor===1&&!z.boss&&!z.train&&!z.pvp&&!z.prolog10&&realFloor(z);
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
 XTICK.push(dt=>{
  if(opening){
   const {z,e,mesh}=opening;
   if(z!==Z||MODE!=='play'||!P||P.dead||PANEL||NET.on||e.dead||!e.act||!e.hitDone||
    e.actT>=e.actDur||Math.hypot(e.x-P.x,e.z-P.z)>=5.5)clearOpening();
   else mesh.position.set(e.x,.038,e.z);
  }
  if(MODE!=='play'||!P||P.dead||!floor(Z))return;
  let s=visits.get(Z);
  if(!s){s={x:P.x,z:P.z,weight:0};visits.set(Z,s);try{groundClue(Z,s);}catch(_){}}
  if(PANEL||!dt)return;
  s.weight+=dt;if(s.weight<.12)return;s.weight=0;
  // Thyra owns the visible objective. The footprints and recovery inlay are
  // world cues, not separate unsolicited text; the explicit fitting still speaks.
  if(opening&&!losClear(P.x,P.z,opening.e.x,opening.e.z))clearOpening();
  if(!s.guardCue&&!NET.on&&typeof losClear==='function'){
   const e=Z.enemies?.find(e=>e.guard&&!e.dead&&e.act&&e.hitDone&&
    e.actDur-e.actT>=.18&&Math.hypot(e.x-P.x,e.z-P.z)<5.5&&losClear(P.x,P.z,e.x,e.z));
   if(e){
    s.guardCue=true;
    showOpening(Z,e,P.cls==='cadi');

   }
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

/* First five: one existing Thyra slot; advancement requires real actions. */
if(typeof rehBox96==='function'&&typeof ON!=='undefined'){
 const firstLesson=new WeakMap();
 const ordinary=e=>e&&!e.guard&&!e.boss&&!e.lord&&!e.hidden&&!e.gone&&!e.ally&&!e.dummy&&!e.dummy10&&e.pvp==null;
 const active=()=>P&&!P.dead&&!P.reh96&&MODE==='play'&&!PANEL&&!NET.on&&SET.tut25!==false&&
  Z?.floor===1&&Z.kind==='dungeon'&&!Z.boss&&!Z.train&&!Z.prolog10&&!Z.pvp&&realFloor(Z)&&
  (P.maxFloor||1)<=1&&(P.kills||0)<3;
 const nearby=(threat=false)=>{
  let closest=null,dist=threat?16:Infinity;
  for(const e of Z.enemies){
   if(!ordinary(e)||e.dead||!(e.hp>0)||threat&&(!e.act||e.hitDone||e.actT>=e.actDur))continue;
   const d=(e.x-P.x)**2+(e.z-P.z)**2;
   if(d<dist&&(!threat||losClear(P.x,P.z,e.x,e.z))){closest=e;dist=d;}
  }
  return closest;
 };
 const next=(s,phase)=>{s.phase=phase;REH96.next=0;};
 const accepted=new WeakMap();
 let request=null;
 const nativeCast=useSkill,nativeInstance=skillInst;
 skillInst=function(key){
  const instance=nativeInstance.apply(this,arguments);
  if(request&&request.key===key&&request.p===P&&request.zone===Z&&!request.instance){
   request.instance=instance;accepted.set(instance,request);
  }
  return instance;
 };
 useSkill=function(idx){
  const s=P&&firstLesson.get(P);
  if(!s||s.zone!==Z||!active()||(s.phase!==0&&s.phase!==2))return nativeCast.apply(this,arguments);
  const prior=request;
  const cast={key:P.load[idx],p:P,zone:Z};
  request=cast;
  let ok;
  try{return ok=nativeCast.apply(this,arguments);}
  finally{
   request=prior;
   if(!ok&&cast.instance)accepted.delete(cast.instance);
  }
 };
 ON.add('hit',(e,skill,dmg)=>{
  const s=P&&firstLesson.get(P);
  if(!s||s.zone!==Z||!active()||!(dmg>0)||!skill?.key||skill.cosm||skill.call||!ordinary(e)||!Z.enemies.includes(e))return;
  const cast=accepted.get(skill);if(cast?.p!==P||cast.zone!==Z)return;
  if(s.phase===0&&skill.key===P.load[0])next(s,1);
  else if(s.phase===2&&P.load.slice(1).includes(skill.key))next(s,3);
 },0,'jack-first-five-hit');
 ON.add('roll',()=>{
  const s=P&&firstLesson.get(P);
  if(s?.zone===Z&&s.phase===1&&active()&&nearby(true))next(s,2);
 },0,'jack-first-five-roll');
 const original=rehBox96;
 rehBox96=function(key,label,line,ctl,action,fn){
  if(!active()||!(/^(attack|guard):/.test(key)))return original.apply(this,arguments);
  let s=firstLesson.get(P);
  if(!s){
   if(!key.startsWith('attack:')||P.rehContact96||P.kills>0||!P.load[0]||!P.load.slice(1).some(Boolean))return original.apply(this,arguments);
   firstLesson.set(P,s={zone:Z,phase:0});
  }
  if(s.zone!==Z||s.phase===3)return original.apply(this,arguments);
  const e=nearby();
  if(!e)return original.apply(this,arguments);
  const dev=dev131(),touch=dev==='ptr'&&tch131();
  if(s.phase===0){
   if(key.startsWith('attack:'))return original.apply(this,arguments);
   rehGoal96(e,L96('İlk düşman','First enemy'),2.4);
   return original('jackBasic:'+dev,L96('Bir düşmana temel saldırıyla vur.','Land a basic attack.'),touch?L96('Sağ alttaki ana saldırıya dokun.','Tap the bottom-right attack.'):dev==='pad'?L96('Ana saldırını kullan.','Use your main attack.'):L96('Boşluk tuşuyla saldır.','Attack with Space.'),touch?'s0':null);
  }
  rehGoal96(e,L96('Yakındaki düşman','Nearby enemy'),2.4);
  if(s.phase===1)return original('jackDodge:'+dev,L96('Saldırı gelirken kaçın.','Dodge an incoming attack.'),touch?L96('Yakındaki düşman hazırlanırken kaçınma tuşuna dokun.','Tap dodge while the nearby enemy is winding up.'):dev==='pad'?L96('Düşman hazırlanırken kaçınmayı kullan.','Use dodge while the enemy is winding up.'):L96('Düşman hazırlanırken Shift’e bas.','Press Shift during the enemy’s wind-up.'),null);
  const slot=P.load.slice(1).findIndex(Boolean)+1;
  if(!slot)return original.apply(this,arguments);
  return original('jackSkill:'+dev+':'+slot,L96('Aktif bir beceriyle isabet ettir.','Land a hit with an active skill.'),touch?L96('Ana saldırının yanındaki becerilerden birini kullan.','Use a skill beside the main attack.'):dev==='pad'?L96('Ana saldırı yerine takılı bir beceri kullan.','Use an equipped skill instead of the main attack.'):L96('Takılı becerilerden birini kullan ('+slot+').','Use an equipped skill ('+slot+').'),touch?'s'+slot:null);
 };
}
