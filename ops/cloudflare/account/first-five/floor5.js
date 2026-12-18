/* The first descent finale uses the existing guard, hit warnings and chest. */
{
 const runs=new WeakMap(),tr=(a,b)=>T16(a,b);
 const isFive=z=>z?.kind==='dungeon'&&z.floor===5&&!z.boss&&!z.pvp&&!z.train&&realFloor(z);
 const solo=()=>!NET.on;
 if(!PERSIST.includes('ashFiveClaim'))PERSIST.push('ashFiveClaim');
 const gifts=[
  ['demir',8,'8 Demir · Zırh ve silah üretimi','8 Iron · Armor and weapon crafting'],
  ['ruh',4,'4 Ruh Tozu · Taş kesme ve takas','4 Soul Dust · Gem cutting and trade'],
  ['kor',1,'1 Kor Özü · Sonraki üretim için','1 Ember Essence · Save for later crafting']
 ];
 let selection=null;
 const eligibleChoice=()=>{const x=selection;return x&&solo()&&P===x.p&&Z===x.z&&!P.ashFiveClaim&&!x.marker.used&&!P.dead;};
 XP.ashFive={t:tr('İlk Zafer Ödülü','First Victory Reward'),html:()=>{
  if(!eligibleChoice())return '<p>'+tr('Bu ödül artık alınamıyor.','This reward is no longer available.')+'</p>';
  return '<p>'+tr('Mühür kırıldı. İlk zaferin için bir üretim malzemesi seç.','The seal is broken. Choose one crafting reward for your first victory.')+'</p><div class="row">'+
   gifts.map((g,i)=>'<button type="button" class="btn sm" data-ash-five="'+i+'">'+tr(g[2],g[3])+'</button>').join('')+
   '</div><p>'+tr('Mühür dışarıdan kapatılmış. Ama taş, içeriden kırılmış.','The seal was shut from outside. The stone broke from within.')+'</p>';
 },bind:b=>{
  for(const c of b.querySelectorAll('[data-ash-five]'))c.onclick=()=>{
   const g=gifts[Number(c.dataset.ashFive)];if(!g||!eligibleChoice())return;
   P.mats[g[0]]=(P.mats[g[0]]||0)+g[1];P.ashFiveClaim=true;selection.marker.used=true;try{window.__saveNow?.();}catch(_){}save();
   selection=null;closePanel();sfx('chest');msg(tr(g[2],g[3]));
  };
 }};
 function reward(z,p,marker){
  selection={z,p,marker};if(eligibleChoice())openX('ashFive');
 }
 const before=openGuardChest;
 openGuardChest=function(it){
  const z=Z,p=P,eligible=isFive(z)&&solo()&&it&&!it.used&&!p.ashFiveClaim;
  const r=before.apply(this,arguments);
  if(eligible&&it.used&&!z.ashFiveMarker){
   const m={kind:'ashFiveReward',x:it.x,z:it.z,r:1.65,label:tr('İlk zafer ödülünü seç','Choose your first-victory reward'),act:()=>reward(z,p,m)};
   z.ashFiveMarker=m;z.inter.push(m);msg(tr('Bekçi düştü. Sandığa tekrar dokunup ilk zafer ödülünü seçebilirsin.','The guard fell. Interact at the chest again to choose your first-victory reward.'));
  }
  return r;
 };
 function guardStep(z,state){
  const e=z.enemies.find(o=>o.guard&&!o.dead);
  if(!e)return;
  const dist=Math.hypot(e.x-P.x,e.z-P.z);
  if(!state.chain&&dist<14){state.chain=true;sfx('clang');}
  if(!e.aggro||dist>10||e.act||e.max<=0)return;
  const hp=e.hp/e.max;
  if(!state.duel){
   state.duel=true;
   msg(P.cls==='cadi'?tr('Bekçiyi kıpırdamaya zorla; açıkta kalma.','Keep the guard moving; do not stand exposed.'):
    tr('Bekçinin ağır hamlesini boşa çıkar. Açığına yüklen.','Let the guard miss his heavy swing, then press the opening.'));
  }
  // Co-op keeps its existing verified authority and encounter cadence.
  if(!solo())return;
  const phase=(hp<=.32)?2:(hp<=.67)?1:0;
  if(!phase||phase<=state.phase)return;
  state.phase=phase;
  const line=phase===1;
  const dmg=Math.min(e.dmg*.75,ST.maxHp*.10);
  sfx('clang');
  e.cd=Math.max(e.cd||0,line?1.15:1.35);
  if(line)tele({shape:'line',x:e.x,z:e.z,ang:Math.atan2(P.x-e.x,P.z-e.z),len:6.2,w:1.5,delay:1.06,dmg,el:'phys',own:'e',src:e,col:0xc77938,cancelOnDeath:true});
  else tele({shape:'circle',x:e.x,z:e.z,r:2.8,delay:1.24,dmg,el:'phys',own:'e',src:e,col:0xc77938,cancelOnDeath:true});
 }
 XTICK.push(dt=>{
  if(!dt||MODE!=='play'||!P||P.dead||PANEL||!isFive(Z))return;
  let s=runs.get(Z);if(!s){s={t:0,phase:0};runs.set(Z,s);}
  s.t+=dt;if(s.t>=.12){s.t=0;guardStep(Z,s);}
 });
}
