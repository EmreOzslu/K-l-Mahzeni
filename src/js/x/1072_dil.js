/* D5/6/9/10 · Read the already computed comparison. No preview or equip side effects. */
const DIL1072=(()=>{
 const tr=T16,terms={
  'Kat Bekçisi':'Floor Guardian','Kat bekçisi':'Floor Guardian','Bekçi Sandığı':'Guardian’s Chest',
  'Kül Kalesi':'Ash Keep','Kül Kuyusu':'Ash Well','Pas Şövalyesi':'Rust Knight','Fırtına Cadısı':'Storm Witch',
  'Açık portal':'Open portal','Alt kata in':'Descend','Mahzene in':'Enter the dungeon','Kasabaya dön':'Return to town',
  'Kuşanırsan':'If equipped','Kuşan':'Equip','Kuşanıldı':'Equipped','Kuşanılmış':'Equipped','Tüm değişimler':'All changes',
  'Takılı':'Equipped','Hızlı karşılaştırma':'Quick comparison','Yüzük 1':'Ring 1','Yüzük 2':'Ring 2',
  'Yükselt':'Upgrade','Sök':'Salvage','Tanımla':'Identify','Çanta dolu':'Inventory full','Çantam':'Inventory',
  'Ganimet':'Loot','Çanta':'Inventory','Beceriler':'Skills','Gelişim':'Progression','Savaş Atlası':'Combat Atlas',
  'Görevler':'Quests','Kâşif Defteri':'Explorer’s Journal','Keşif sınırı':'Exploration frontier',
  'Girişe dön':'Return to the entrance','Yürü':'Walk','Temkin':'Caution','Demirci':'Blacksmith',
  'Patron':'Boss','Bekleme süresi':'Cooldown','Kaçış':'Dodge','Sarsıntı':'Camera shake',
  'Ekipman':'Gear','Takı':'Jewellery','Taş':'Gem','Tılsımlar':'Charms','Eşya sv':'Item level',
  'boş yuva':'empty socket','Gelişmiş':'Advanced','Sat':'Sell','Zırh':'Armour','Küresel':'Global',
  'düz':'flat','Savunma':'Defence','Çizme':'Boots','Demir Çizme':'Iron Boots','İksir':'Potion',
  'Kumanda':'Controller','Yönlü tehlike sesi':'Directional danger cue','Konfor':'Comfort','Geri':'Back',
  'Kapat':'Close','Vazgeç':'Cancel','Tekrar dene':'Try again','Devam et':'Continue','Başla':'Start',
  'Kapıyı Tutan':'The Gatekeeper','Ölü defteri':'The Ledger of the Dead','Sönmüş ocak':'The Cold Forge',
  'Kırk gün':'Forty Days','Kapıyı tut':'Hold the Gate','Kapıyı kır':'Break the Gate'
 };
 const scripts={
  defter:['You’re late. I entered your name yesterday.',()=>`There it is in the ledger. ${P.name}. A date beside it. The Council’s seal beneath.`,'Who do you think carries the ash? Each corpse fills a sack. Those sacks keep the fires burning up above.','I can’t strike your name from the book. But ink fades. Live long enough and you’ll see.'],
  ocak:["The anvil bears a hammer mark. The same one stamped on the gate.","I knew you would find it. That’s why I never asked what you saw.","I opened the gate. My daughter called my name from below. I swear it was her voice.","Three times I shut it. Three times that voice called me Father.","The thing behind the gate can borrow a voice. Vorh knew. That’s why he stayed."],
  sigvald:['Lower your blade. For sixteen years they’ve said no one got past the man on the thirty-seventh floor. They lied. I did.','Vorh slept. For forty days I held the gate for him. Forty days taught me the weight of a thousand years.','You can kill him. Someone will have to take his place. Unless no one ever should. I couldn’t choose. So I sat here.','I’ll choose.','Then let me walk one more floor with you. Perhaps my legs still remember.'],
  tut:['Your shadow took the throne and stayed there. For the first time in a thousand years, the gate closed from within.','You know its weight now. I can sleep.','That morning, no ash fell on the keep. Aldrek lit the forge. No one asked why. You walk without a shadow now.'],
  kir:['The throne split. Where the gate had stood, only a threshold remained.','A thousand years, and it never occurred to me. The gate could break.','The dead walked through without laying a hand on anyone. More ash fell that year than ever before. But the voices below fell silent.']
 };
 function verdict(up,down,unique){
  if(unique)return tr('Özel etkiyi incele','Check the special effect');
  if(up&&down)return tr('Takas var · kaybı kontrol et','Trade-off · check the loss');
  if(up)return tr('Kuşanmayı düşün · net artış','Consider equipping · net gain');
  if(down)return tr('Mevcut eşyanı koru','Keep your current gear');
  return tr('Temel değerler aynı','Base stats unchanged');
 }
 function decide(){
  if(PANEL!=='inv'||SEL?.src!=='inv')return;
  const it=SEL.it;
  if(!it||it.kind!=='gear'||it.unid||(it.cls&&it.cls!==P.cls)||it.lvl>P.lvl)return;
  const tip=document.getElementById('tip'),table=tip?.querySelector('.cmpStats');
  if(!table||tip.querySelector('.verdict1072'))return;
  const special=!!(it.asp||it.rar>=4);
  const label=document.createElement('div');label.className='verdict1072';
  function add(col,slot){
   const a=slot&&P.eq[slot],u=table.querySelector(col+'.up'),d=table.querySelector(col+'.dn2');
   const row=document.createElement('div');
   row.dataset.sign=special||a?.asp||a?.rar>=4||u&&d?'mixed':u?'up':d?'down':'neutral';
   row.textContent=(col?ringLabel09(slot)+' · ':'')+verdict(u,d,special||a?.asp||a?.rar>=4);
   label.append(row);
  }
  if(table.querySelector('.ringDiff09')){
   add('tbody td:nth-child(2)','ring1');add('tbody td:nth-child(3)','ring2');
  }else add('',it.slot);
  const head=tip.querySelector('.tih');
  if(head)head.after(label);
 }
 if(!acik710(1072))return {terms,verdict};
 document.body.classList.add('atlas1072');
 if(LANG12==='en'){
  Object.assign(EN12D.itW,{'Çizme':'Boots','Demir':'Iron','Çizmeler':'Boots','Kılıç':'Sword','Kılıcı':'Sword','Kül':'Ash','Eldiven':'Gloves','Zırh':'Armour','Kemer':'Belt','Miğfer':'Helm'});
  Object.assign(EN12D.adj,{'Ayazkıran':'Frostbreaker'});
  Object.assign(EN12D.ui,terms);TC12.clear();
  const translate=trStr12;
  trStr12=function(t){
   if(typeof t==='string'&&Object.hasOwn(terms,t))return terms[t];
   return translate.apply(this,arguments);
  };
  if(HIK722.S)for(const scene of [...HIK722.S,...Object.values(HIK722.E)]){
   const k=scene.k||Object.keys(HIK722.E).find(id=>HIK722.E[id]===scene),lines=scripts[k];
   if(!lines)continue;
   const fn=scene.t;
   scene.t=function(){return fn.call(this).map(([who,text],i)=>[who,typeof lines[i]==='function'?lines[i]():lines[i]||text]);};
  }
 }
 queueMicrotask(()=>{
  const prev=renderPanel;
  renderPanel=function(){
   const r=prev.apply(this,arguments);
   decide();return r;
  };
 });
 return {terms,scripts,verdict,decide};
})();
