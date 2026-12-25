/* 522 · Görev 1 (5 Büyük Geliştirme & AI-Slop Temizliği):
   1) AI-Slop temizliği: modern GLB güvenlik eşlemesi, yuvaya duyarlı nadir eşya adları, Ostrel EN para birimleri,
      pirinç SVG ikonlar, kronik dış viki link temizliği, tekrarsız bitiriş adları.
   2) İn ya da Dön — İniş Yükü (risk/ödül gerilimi: kat indikçe +ganimet/+malzeme/+risk, kasabada Ocak Ödülü).
   3) Elementel Eşik Patlamaları & Kırılganlık (Ateş Aşırı Isınma, Buz Çatlama, Yıldırım Aşırı Yük, Fiziksel Kırık Duruş).
   4) Seçkin (Elit) Taktiksel Alt Etme ödülü + 4 sn Avcı Akışı.
   5) Canlı Savaş Otopsisi: son 5 sn hasar kaynağı halka tamponu ve ölüm ekranı savunma önerisi.
   Kural: Sıcak fonksiyonlara yeni sarmalayıcı yok (ON.add kullanılır), karede tahsis ve gereksiz DOM yazımı yok. */
PERSIST.push('ash522');

const SLOP522=(()=>{
 const svg=d=>`<svg class="ic522" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
 const IC={
  pin:svg('<path d="M10 2.5l5 5.2-5 9.8-5-9.8z"/><circle cx="10" cy="7.8" r="1.7"/>'),
  help:svg('<path d="M10 3v14M3 10h14"/><circle cx="10" cy="10" r="7.2" stroke-width="1.4"/>'),
  flask:svg('<path d="M7.5 3h5M8.5 3v4.2L4.8 14a2 2 0 0 0 1.8 3h6.8a2 2 0 0 0 1.8-3l-3.7-6.8V3"/><path d="M6.2 13h7.6"/>'),
  skull:svg('<path d="M10 2.8a6.2 6.2 0 0 0-6.2 6.2c0 2.3 1.2 4.2 3 5.2V17h6.4v-2.8c1.8-1 3-2.9 3-5.2A6.2 6.2 0 0 0 10 2.8z"/><circle cx="7.7" cy="9.2" r="1.1"/><circle cx="12.3" cy="9.2" r="1.1"/>'),
  chat:svg('<path d="M3.2 4.5h13.6v9.2H8.4l-4 3.1v-3.1H3.2z"/><path d="M6.8 8.2h6.4M6.8 10.8h4.2"/>'),
  dice:svg('<rect x="3.2" y="3.2" width="13.6" height="13.6" rx="2.2"/><circle cx="7" cy="7" r="1" fill="currentColor"/><circle cx="10" cy="10" r="1" fill="currentColor"/><circle cx="13" cy="13" r="1" fill="currentColor"/><circle cx="13" cy="7" r="1" fill="currentColor"/><circle cx="7" cy="13" r="1" fill="currentColor"/>')
 };

 const REMAP={
  propane_tank:'Barrel_01',fire_hydrant:'stone_fire_pit',power_box_01:'caged_hanging_light',
  utility_box_01:'wooden_crate_01',water_manhole_cover:'stone_01',modular_airduct_circular_01:'wooden_barrels_01',
  modular_industrial_pipes_01:'worn_metal_rack',modular_pipes:'worn_metal_rack',modular_metal_gutter:'wooden_ladder',
  brass_blowtorch:'brass_diya_lantern',old_drill_press:'worn_metal_rack',vintage_hand_drill:'cross_pein_hammer',
  metal_tool_chest:'wooden_crate_02',metal_jerrycan:'wine_barrel_01',oil_tin:'wooden_bucket_01',
  small_oil_can_01:'brass_vase_04',can_rusted:'ceramic_vase_04',CheeseBox_01:'wooden_crate_01',
  ammo_box:'treasure_chest',cement_bag:'wicker_basket_01',old_military_crate:'wooden_crate_02',
  wooden_military_crate:'wooden_crate_01',watering_can_metal_01:'wooden_bucket_02',old_gas_mask:'Lantern_01',
  rubber_boots:'wooden_bucket_02',vintage_suitcase:'treasure_chest',wall_clock:'ornate_mirror_01',
  Rockingchair_01:'WoodenChair_01',crowbar_01:'ornate_medieval_dagger',rusted_hacksaw:'hatchet',
  antique_katana_01:'antique_estoc',industrial_wall_lamp:'wooden_lantern_01',industrial_caged_sconce:'caged_hanging_light',
  industrial_wall_sconce:'wooden_lantern_01',hanging_industrial_lamp:'lantern_chandelier_01',industrial_pipe_lamp:'Lantern_01'
 };

 const PRE=['Kuzgun','Demir','Kuzey','Bozkır','Fırtına','Gece','Ayaz','Köz','Sürgün','Mühür','Kaya','Şafak','Girdap','Kemik','Derin','Kasvet','Alaca','Zindan','Nöbet','Ocak'];
 const SLOTN={
  ring:['Halkası','Mührü','Çemberi','Alyansı','Sarmalı','Bağı','Nişanı'],
  amulet:['Madalyonu','Tılsımı','Muskası','Sarkacı','Zinciri','Gerdanlığı','Nişanı'],
  boots:['Adımı','Çizmesi','Mahmuzu','Tabanı','Yürüyüşü','İzi','Tozluğu'],
  gloves:['Eldiveni','Pençesi','Kavrayışı','Bilekliği','Kabzası','Koruması','Bağı'],
  helm:['Miğferi','Tacı','Başlığı','Siperi','Alınlığı','Maskesi','Tolgası'],
  armor:['Zırhı','Göğüslüğü','Plakası','Örtüsü','Yeleği','Siperi','Cübbesi'],
  belt:['Kuşağı','Kemeri','Tokası','Sargısı','Bağı','Kayışı','Çemberi']
 };
 // Büyü kitabı adı silah ailesinden seçilir; Türkçe kanonik ad kayda yazılır.
 const TOME_NOUNS={Yazması:'Manuscript',Mecmuası:'Compendium',Cildi:'Volume',Kodeksi:'Codex',Külliyatı:'Anthology',Kitabı:'Tome'};
 const TOME_PREFIX={Kuzgun:'Raven',Demir:'Iron',Kuzey:'Northern',Bozkır:'Steppe',Fırtına:'Storm',Gece:'Night',
  Ayaz:'Frost',Köz:'Ember',Sürgün:'Exile',Mühür:'Seal',Kaya:'Stone',Şafak:'Dawn',Girdap:'Maelstrom',
  Kemik:'Bone',Derin:'Deep',Kasvet:'Gloom',Alaca:'Dusk',Zindan:'Crypt',Nöbet:'Vigil',Ocak:'Hearth'};
 if(LANG12==='en'){
  // Exact tome labels, without changing translations of unrelated item families.
  EN12D.tomeName=Object.create(null);
  for(const p of PRE)for(const n in TOME_NOUNS)EN12D.tomeName[p+' '+n]=TOME_PREFIX[p]+' '+TOME_NOUNS[n];
 }
 const WEAPN={
  sword:['Kılıcı','Keskisi','Ağzı','Yaranı','Namlusu','Hükmü'],
  great:['Kılıcı','Yaranı','Hükmü','Ağzı','Biçicisi','Namlusu'],
  dagger:['Hançeri','Dişi','İğnesi','Bıçağı','Kesiği','Sivrisi'],
  axe:['Baltası','Yaranı','Ağzı','Keskisi','Satırı','Biçicisi'],
  mace:['Gürzü','Çekici','Darbesi','Tokmağı','Ezicisi','Hükmü'],
  hammer:['Balyozu','Çekici','Ezicisi','Darbesi','Örsü','Hükmü'],
  staff:['Asası','Sütunu','Kandili','Odağı','Gönderi','Nöbeti'],
  wand:['Değneği','Odağı','Kıvılcımı','İğnesi','Kandili','Sırçası'],
  tome:Object.keys(TOME_NOUNS),
  bow:['Yayı','Kirişi','Menzili','Pençesi','Kanadı','Çengeli'],
  xbow:['Arbaleti','Makarası','Menzili','Sürgüsü','Tetikçisi','Atışı'],
  spear:['Mızrağı','Kargısı','Gönderi','Ucu','Saplaması','Nöbeti'],
  default:['Keskisi','Darbesi','Ağzı','Yaranı','Hükmü','Namlusu']
 };
 const OLD1=typeof RN1!=='undefined'?new Set(RN1):new Set();
 const OLD2=typeof RN2!=='undefined'?new Set(RN2):new Set();
 function isOldGeneric(n){if(!n||typeof n!=='string')return false;const p=n.split(' ');return p.length===2&&OLD1.has(p[0])&&OLD2.has(p[1]);}
 function hashItem(it){
  const s=`${it.slot||''}|${it.m||''}|${it.base||''}|${it.il||1}|${(it.mods||[]).map(m=>m.k+':'+m.v).join(',')}`;
  let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h>>>0;
 }
 function rareName(it){
  const h=hashItem(it),sl=(it.slot||'').replace(/[12]$/,'');
  const nouns=sl==='weapon'?(WEAPN[it.m]||WEAPN.default):(SLOTN[sl]||SLOTN.armor);
  let p=PRE[h%PRE.length];
  const mk=it.mods&&it.mods[0]&&it.mods[0].k;
  if(mk==='fireFlat'||mk==='fireP'||mk==='ignite')p=h&1?'Köz':'Ocak';
  else if(mk==='coldFlat'||mk==='coldP'||mk==='freezeP')p=h&1?'Ayaz':'Kuzey';
  else if(mk==='lightFlat'||mk==='lightP'||mk==='shock')p=h&1?'Fırtına':'Şafak';
  return p+' '+nouns[((h>>>7)+(it.il||1))%nouns.length];
 }

 const EN_CUR={
  wis:['Scroll of Appraisal','Appraisal','Identifies an item'],
  trans:['Copper Ember','Copper','Turns a normal item magic'],
  aug:['Kindling Ember','Kindle','Adds a mod to a magic item'],
  alch:['Hearth Orb','Hearth','Turns a normal item rare'],
  regal:['Sovereign Orb','Sovereign','Upgrades a magic item to rare'],
  chaos:['Maelstrom Orb','Maelstrom','Removes a mod from a rare and adds a new one'],
  exalt:['Exalted Seal','Exalt','Adds a new mod to a rare'],
  divine:['Peerless Ember','Peerless','Rerolls mod values'],
  vaal:['Blight Seal','Blight','Corrupts the item. Unpredictable.']
 };

 function cleanStory(html){
  if(typeof html!=='string'||!html.includes('ostrel453'))return html;
  let out=html.replace(/<a\b[^>]*href="https:\/\/emreozslu\.github\.io\/[^"]*"[^>]*>([\s\S]*?)<\/a>/gi,'<strong class="ostrel522t">$1</strong>');
  out=out.replace(/Kül Kalesi’ne dair[^<]*viki[^<]*/gi,'Kül Kalesi Arşivi · Batı Kıyı Yazmaları — mühürlü kütükten derlenmiştir.');
  out=out.replace(/Records of Ash(?:en)? Keep[^<]*wiki[^<]*/gi,'Archive of Ash Keep · West Coast Codices — compiled from the sealed ledger.');
  return out;
 }

 /* ---- 2) İn ya da Dön: Kül Yükü (0..10) ---- */
 const ASH={lastZ:null,lastFloor:0,el:null,shown:-1,flowT:0};
 function ashCount(){return P?(P.ash522|0):0;}
 function ashCashOut(){
  if(!P||!(P.ash522>=3))return 0;
  const n=Math.min(10,P.ash522|0),gold=n*85+n*n*15,dm=n,rh=Math.floor(n/2),kr=n>=6?Math.floor((n-4)/2):0;
  P.gold=(P.gold||0)+gold;P.mats=P.mats||{};
  P.mats.demir=(P.mats.demir||0)+dm;if(rh)P.mats.ruh=(P.mats.ruh||0)+rh;if(kr)P.mats.kor=(P.mats.kor||0)+kr;
  P.ash522=0;
  try{msg(T16(`<b>Ocak Ödülü (${n} İniş Yükü):</b> +${gold} altın, +${dm} demir${rh?', +'+rh+' ruh':''}${kr?', +'+kr+' kor':''}`,`<b>Hearth Payout (${n} Descent Load):</b> +${gold} gold, +${dm} iron${rh?', +'+rh+' soul':''}${kr?', +'+kr+' ember':''}`));sfx('crystal');save();}catch(_){}
  return n;
 }
 function ashHud(){
  const n=Z&&Z.kind==='dungeon'&&MODE==='play'&&P&&!P.dead?ashCount():0;
  if(n===ASH.shown)return;ASH.shown=n;
  if(!ASH.el&&n>0&&typeof document!=='undefined'&&document.body){
   const d=document.createElement('div');d.id='ash522';d.setAttribute('aria-hidden','true');document.body.appendChild(d);ASH.el=d;
  }
  if(!ASH.el)return;
  ASH.el.classList.toggle('on',n>0);
  if(n>0)ASH.el.textContent=T16(`İniş Yükü ×${n} · +%${n*12} ganimet`,`Descent Load ×${n} · +${n*12}% loot`);
 }

 /* ---- 3) Elementel Eşik Patlamaları & Kırılganlık ---- */
 const TH={fire:100,cold:100,light:100,phys:100};
 function elemEl(s){return (s&&s.sk&&s.sk.el)||'phys';}
 function onHitElem(e,s,dmg){
  if(!e||e.dead||e.ally||!(dmg>0)||!Z||Z.kind==='town')return;
  if(s&&(s.cosm||s.proc522))return;
  const el=elemEl(s),frac=Math.min(48,(dmg/Math.max(1,e.max||100))*(e.boss?95:210)+(s&&s.big?16:8));
  const B=e.b522||(e.b522={fire:0,cold:0,light:0,phys:0,vulnT:0,shat:0});
  const now=performance.now();
  if(el==='fire'){
   B.fire+=frac;
   if(B.fire>=TH.fire){
    B.fire=0;const burst=Math.max(6,Math.round((e.max||100)*(e.boss?.04:.12)));
    e.hp=Math.max(1,e.hp-burst);if(e.ail)e.ail.ign=Math.max(e.ail.ign||0,3);
    try{fireBurst(e.x,.6,e.z,1.8);dmgNum(e.x,e.z,T16('AŞIRI ISINMA','OVERHEAT'),'fire',true);sfx('fire');}catch(_){}
    if(Z.enemies){for(let i=0;i<Z.enemies.length;i++){const o=Z.enemies[i];if(o&&o!==e&&!o.dead&&!o.ally&&Math.hypot(o.x-e.x,o.z-e.z)<3.4){if(o.ail)o.ail.ign=Math.max(o.ail.ign||0,2.5);}}}
   }
  }else if(el==='cold'){
   B.cold+=frac;
   if(B.cold>=TH.cold){
    B.cold=0;B.shat=1;if(e.ail)e.ail.chill=Math.max(e.ail.chill||0,3.5);
    try{flashFx(e.x,1.1,e.z,0x8ae4ff,1.8,.2);dmgNum(e.x,e.z,T16('ÇATLAK','BRITTLE'),'cold',true);sfx('ice');}catch(_){}
   }
  }else if(el==='light'){
   B.light+=frac;
   if(B.light>=TH.light){
    B.light=0;let jumped=0;const arc=Math.max(5,Math.round(dmg*.45));
    if(Z.enemies){for(let i=0;i<Z.enemies.length&&jumped<2;i++){const o=Z.enemies[i];if(o&&o!==e&&!o.dead&&!o.ally&&Math.hypot(o.x-e.x,o.z-e.z)<5.5){o.hp=Math.max(1,o.hp-arc);jumped++;try{boltFx([[e.x,1.1,e.z],[o.x,1.1,o.z]],0xa8c8ff,2,true);dmgNum(o.x,o.z,arc,'light',false);}catch(_){}}}}
    try{dmgNum(e.x,e.z,T16('AŞIRI YÜK','OVERLOAD'),'light',true);sfx('shock');}catch(_){}
   }
  }else{
   B.phys+=frac*.85;
   if(B.phys>=TH.phys){
    B.phys=0;B.vulnT=now+2500;
    try{dmgNum(e.x,e.z,T16('KIRILGAN','VULNERABLE'),'crit',true);sfx('slam');}catch(_){}
   }
  }
 }

 /* ---- 5) Canlı Savaş Otopsisi: 12 yuvalı sıfır tahsisli halka tampon ---- */
 const RING=Array.from({length:12},()=>({t:0,dmg:0,el:'phys',src:''}));
 let rHead=0;
 function recHurt(dmg,src,el){
  const slot=RING[rHead];rHead=(rHead+1)%RING.length;
  slot.t=performance.now();slot.dmg=Math.round(dmg||0);slot.el=el||'phys';
  slot.src=(src&&(src.n||src.name||(src.d&&src.d.n)))||T16('Zindan Tehlikesi','Dungeon Hazard');
 }
 function autopsySummary(now){
  now=now||performance.now();
  const bySrc=new Map(),byEl={phys:0,fire:0,cold:0,light:0,chaos:0};let tot=0;
  for(let i=0;i<RING.length;i++){
   const x=RING[i];if(!x.dmg||now-x.t>5500)continue;
   tot+=x.dmg;byEl[x.el]=(byEl[x.el]||0)+x.dmg;
   bySrc.set(x.src,(bySrc.get(x.src)||0)+x.dmg);
  }
  const top=[...bySrc.entries()].sort((a,b)=>b[1]-a[1]).slice(0,3);
  let maxEl='phys',maxV=0;for(const k in byEl)if(byEl[k]>maxV){maxV=byEl[k];maxEl=k;}
  const hintMap={
   fire:T16('Öneri: Ateş direncini (Tavlı / Ocak) artır veya alev alanından kaçın.','Tip: Raise fire resistance or step out of burn zones.'),
   cold:T16('Öneri: Soğuk direncini (Ayazkıran) ve Buz Tılsımını kuşan.','Tip: Raise cold resistance and equip a Frost Charm.'),
   light:T16('Öneri: Yıldırım direncini (Yalıtımlı) artır ve şok zincirinde dağıl.','Tip: Raise lightning resistance and spread during shock arcs.'),
   chaos:T16('Öneri: Can yenileme veya Kan Tılsımı ile zehir/lanet hasarını dengele.','Tip: Counter poison/curse damage with regen or Blood Charm.'),
   phys:T16('Öneri: Zırh veya kaçınma tabanını Tezgâhta Tavla/Ustalaştır.','Tip: Temper or Masterwork armor/evasion at the Workbench.')
  };
  return {tot,top,maxEl,hint:hintMap[maxEl]||hintMap.phys};
 }
 /* Tek ölüm kartı: 55'in gecikmeli isabet tablosunu kopyalamadan taşı.
    Hasar sinyali İkinci Nefes'i de tetikler; kararı yalnız gerçek ekrana bağla. */
 function showAutopsy(){
  const card=document.querySelector('#deadO:not(.hide)>div');
  if(!card)return;
  const log=card.querySelector(':scope > .dlog'),s=autopsySummary();
  if(!log&&!s.tot)return;
  let section=card.querySelector('#auto522');
  if(!section){
   section=document.createElement('section');section.id='auto522';
   const btn=document.createElement('button'),body=document.createElement('div');
   btn.id='recapToggle522';btn.type='button';body.id='recapBody522';
   btn.setAttribute('aria-controls',body.id);
   btn.textContent=T16('Hasar dökümü · Son 5 saniye','Damage recap · Last 5 seconds');
   const expand=open=>{body.hidden=!open;btn.setAttribute('aria-expanded',String(open));};
   expand(typeof SET!=='undefined'&&SET.detailedHUDAsh===true);
   btn.onclick=()=>expand(body.hidden);
   section.append(btn,body);card.appendChild(section);
  }
  const body=section.querySelector('#recapBody522');
  if(log){
   // Gerçek net hasar, kaynak payları, kopyalama ve olay zaman çizelgesi birlikte kalır.
   body.replaceChildren(log);
  }else if(!body.firstChild){
   const rows=s.top.map(([n,v])=>`<li><span>${esc(n)}</span><b>−${v} (${Math.round(v/s.tot*100)}%)</b></li>`).join('');
   body.innerHTML=`<ul>${rows}</ul><p>${s.hint}</p>`;
  }
 }
 if(typeof document!=='undefined'&&typeof MutationObserver!=='undefined'){
  const modal=document.getElementById('deadO'),card=modal?.firstElementChild;
  if(card){
   let visible=false;
   const watch=new MutationObserver(changes=>{
    const open=!modal.classList.contains('hide');
    if(!open){if(visible)card.querySelector('#auto522')?.remove();}
    else if(!visible||changes.some(c=>[...c.addedNodes].some(n=>n.classList?.contains('dlog')))){
     const b=card.querySelector('#bCk');
     if(!visible&&b?.dataset.f&&T16(false,true))b.textContent='Resume from checkpoint · Floor '+floorFF(+b.dataset.f);
     showAutopsy();
    }
    visible=open;
   });
   watch.observe(modal,{attributes:true,attributeFilter:['class']});
   watch.observe(card,{childList:true});
  }
 }
 return {IC,REMAP,rareName,isOldGeneric,EN_CUR,cleanStory,ASH,ashCount,ashCashOut,ashHud,onHitElem,recHurt,autopsySummary,showAutopsy};
})();

/* 1a) loadGLB güvenlik eşlemesi */
if(typeof loadGLB==='function'){
 const _lg522=loadGLB;
 loadGLB=function(name){return _lg522.call(this,SLOP522.REMAP[name]||name);};
}
/* 1b) Yuvaya duyarlı nadir isimlendirme */
if(typeof nameItem==='function'){
 const _ni522=nameItem;
 nameItem=function(it){
  const r=_ni522.apply(this,arguments);
  if(it&&it.kind==='gear'&&(it.rar===2||it.rar===3)){
   if(it.rname522)it.name=it.rname=it.rname522;
   else if(!it.rname||SLOP522.isOldGeneric(it.rname)){it.rname522=SLOP522.rareName(it);it.rname=it.name=it.rname522;}
  }
  return r;
 };
}
/* 1c) İngilizce para birimleri + 45_town3 görev IV metni + 436 bitiriş adları */
try{
 if(typeof I18N12!=='undefined'&&I18N12.cur){
  Object.assign(I18N12.cur,SLOP522.EN_CUR);
  if(typeof LANG12!=='undefined'&&LANG12==='en'&&typeof i18nApply12==='function')i18nApply12();
 }
 if(typeof K3Q!=='undefined'&&Array.isArray(K3Q)&&K3Q[3]&&Array.isArray(K3Q[3].giver)){
  K3Q[3].giver[1]='Girdap Küresi nadir bir eşyanın bir özelliğini silip yenisini döver. Yüceltme Mührü yeni bir güç işler. Lanet Mührü ise eşyayı geri dönülmez biçimde sınar.';
 }
 if(typeof ZINCIR436!=='undefined'&&ZINCIR436.CL){
  if(ZINCIR436.CL.arbalet)ZINCIR436.CL.arbalet.n=['BARUT YAYLIMI','POWDER VOLLEY'];
  if(ZINCIR436.CL.bekci)ZINCIR436.CL.bekci.n=['ZİNCİR HÜKMÜ','IRON SHACKLE'];
  if(ZINCIR436.CL.rahibe)ZINCIR436.CL.rahibe.n=['MIZRAK AĞIDI','SPEAR ELEGY'];
 }
}catch(_){}

/* 1d) Renkli sistem emojilerini pirinç SVG ikonlarla değiştir */
try{
 if(typeof QM122!=='undefined'&&Array.isArray(QM122.L)){
  const G=[SLOP522.IC.pin,SLOP522.IC.help,SLOP522.IC.flask,SLOP522.IC.skull];
  QM122.L.forEach((m,i)=>{if(G[i])m[0]=G[i];});
  if(QM122.el){QM122.el.remove();QM122.el=null;}
 }
 if(typeof QM14!=='undefined'&&Array.isArray(QM14.L)){
  const G=[SLOP522.IC.pin,SLOP522.IC.help,SLOP522.IC.flask,SLOP522.IC.skull];
  QM14.L.forEach((m,i)=>{if(G[i])m[0]=G[i];});
  if(!QM14.el&&typeof document!=='undefined'&&document.body){
   const b=document.createElement('button');b.id='qm14';b.className='hide';b.innerHTML=SLOP522.IC.chat;
   b.title='Hızlı mesaj (T)';b.setAttribute('aria-label','Hızlı mesaj');
   if(typeof qmOpen14==='function')b.onclick=qmOpen14;
   document.body.appendChild(b);QM14.el=b;
  }
 }
 if(typeof CMDS!=='undefined'&&Array.isArray(CMDS)){for(const c of CMDS)if(c&&c[0]==='💬')c[0]='◈';}
}catch(_){}
if(typeof stGam116==='function'){
 const _sg522=stGam116;stGam116=function(){const h=_sg522.apply(this,arguments);return typeof h==='string'?h.replace('🎲',SLOP522.IC.dice):h;};
}
if(typeof storyHTML==='function'){
 const _sh522=storyHTML;storyHTML=function(){return SLOP522.cleanStory(_sh522.apply(this,arguments));};
}

/* 2–5) Oyun olayları (ON.add — sıcak fonksiyon sarmalayıcısı eklemez) */
if(typeof ON!=='undefined'&&ON.add){
 ON.add('preHit',(e,s,C)=>{
  if(!e||!C||!e.b522)return;
  const now=performance.now();
  if(e.b522.vulnT>now)C.m=(C.m||1)*1.25;
  if(e.b522.shat&&s&&(s.big||s.combo>=2)){e.b522.shat=0;C.m=(C.m||1)*1.25;try{dmgNum(e.x,e.z,T16('PARÇALANDI','SHATTER'),'cold',true);}catch(_){}}
 },5,'elem522');

 ON.add('hit',(e,s,dmg)=>{SLOP522.onHitElem(e,s,dmg);},0,'elem522');

 ON.add('hurt',(dmg,src,el)=>{
  if(!(dmg>0))return;
  const n=Z&&Z.kind==='dungeon'?SLOP522.ashCount():0;
  const scaled=n>0?dmg*(1+Math.min(.5,n*.05)):dmg;
  SLOP522.recHurt(scaled,src,el);
  return scaled;
 },-10,'ash_autopsy522');

 ON.add('kill',e=>{
  if(!e||e.summon||e.ally||!P||!Z||Z.kind==='town')return;
  const n=SLOP522.ashCount();
  if(n>0){
   const bonusGold=Math.max(1,Math.round((e.boss?35:e.rar>=2?14:4)*(n*.15)));
   P.gold=(P.gold||0)+bonusGold;
  }
  /* #4 Elit Taktiksel Alt Etme */
  if(e.rar>=2||e.elite||e.boss){
   const now=performance.now();
   const tac=!!((e.ail&&(e.ail.stunned>0||e.ail.frozen>0||e.ail.ign>0))||(e.b522&&(e.b522.vulnT>now||e.b522.shat)));
   if(tac){
    P.mats=P.mats||{};const mk=e.boss?'kor':e.rar>=2?'ruh':'demir';
    P.mats[mk]=(P.mats[mk]||0)+1;
    SLOP522.ASH.flowT=now+4000;
    try{calcStats();dmgNum(e.x,e.z,T16('TAKTİKSEL ALT ETME','TACTICAL TAKEDOWN'),'crit',true);}catch(_){}
   }
  }
 },10,'ash_tac522');

 ON.add('die',()=>{
  if(P&&P.ash522>0)P.ash522=0;
 },-50,'autopsy522');
}

/* Kül Yükü nadirlik bonusu (rollRarity sıcak listede değil) */
if(typeof rollRarity==='function'){
 const _rr522=rollRarity;
 rollRarity=function(b){
  const n=Z&&Z.kind==='dungeon'?SLOP522.ashCount():0;
  return _rr522.call(this,(b||0)+n*.12);
 };
}
/* Avcı Akışı +12% hız (calcStats sıcak listede değil) */
if(typeof calcStats==='function'){
 const _cs522=calcStats;
 calcStats=function(){
  const r=_cs522.apply(this,arguments);
  if(ST&&SLOP522.ASH.flowT>performance.now()){ST.aspd=(ST.aspd||1)*1.12;ST.move=(ST.move||1)*1.12;}
  return r;
 };
}

/* Kat değişimi ve kasaba dönüşünü XTICK üzerinden sıfır sarmalayıcıyla takip et */
if(typeof XTICK!=='undefined'){
 XTICK.push(()=>{
  if(!P||!Z)return;
  if(SLOP522.ASH.lastZ!==Z){
   SLOP522.ASH.lastZ=Z;
   if(Z.kind==='town'){
    SLOP522.ASH.lastFloor=0;
    SLOP522.ashCashOut();
    const a=document.getElementById('auto522');if(a)a.remove();
   }else if(Z.kind==='dungeon'&&!Z.train){
    const fl=Z.floor||1;
    if(SLOP522.ASH.lastFloor>0&&fl>SLOP522.ASH.lastFloor){
     P.ash522=Math.min(10,(P.ash522|0)+1);
    }else if(SLOP522.ASH.lastFloor===0){
     P.ash522=Math.max(1,P.ash522|0);
    }
    SLOP522.ASH.lastFloor=fl;
   }
  }
  SLOP522.ashHud();
 });
}
