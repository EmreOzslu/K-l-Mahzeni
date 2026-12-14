/* 523 · Görev 1 (5 İtem Üretim Geliştirmesi — XP.tezgah / TZA devamı):
   1) Tavlama (Tempering): 5 haklı, 5 tarif ailesinden hedefli özellik dövme (eşya başına en çok 2 tavlama).
   2) 12 Kademeli Ustalık (Masterwork): +4%/kademe büyüme, 4/8/12. kademelerde +%25 Kritik Sıçrama.
   3) Kalıcı Güç Kodeksi: benzersiz/efsanevi sökümde güç kaydı + nadir eşyaya mühürleme (TZA.imprint).
   4) Ocak Sinerji Damgası: aynı damgalı 2+/3+ işlenmiş eşyada ek element/zırh ve bekleme hızı bonusu.
   5) Tezgâh Güç Özeti & 1 Adımlık Örs Yedeği (TZA.undo): son işlemi tek seferliğine geri alma.
   Sıcak fonksiyonlara yeni sarmalayıcı yok. Kayıt uyumu: PERSIST.push('codex523'). */
PERSIST.push('codex523');

const CRAFT523=(()=>{
 const RECIPES={
  saldiri:{n:T16('Saldırı Tavlaması','Offense Temper'),seal:'demir',mods:[['physP',10,24],['crit',1.5,3.5],['critM',12,28],['aspd',5,12]]},
  savunma:{n:T16('Savunma Tavlaması','Defense Temper'),seal:'demir',mods:[['life',16,38],['armP',12,28],['evaP',12,28],['allRes',5,11]]},
  koz:{n:T16('Köz Tavlaması','Ember Temper'),seal:'koz',mods:[['fireP',12,28],['ignite',6,14],['fireRes',10,22]]},
  ayaz:{n:T16('Ayaz Tavlaması','Frost Temper'),seal:'ayaz',mods:[['coldP',12,28],['freezeP',14,32],['coldRes',10,22]]},
  firtina:{n:T16('Fırtına Tavlaması','Storm Temper'),seal:'firtina',mods:[['lightP',12,28],['shock',6,14],['cdr',4,10],['move',5,11]]}
 };
 const SEALS={
  koz:{n:T16('Köz Damgası','Ember Seal'),k:'fireP',v:8},
  ayaz:{n:T16('Ayaz Damgası','Frost Seal'),k:'coldP',v:8},
  firtina:{n:T16('Fırtına Damgası','Storm Seal'),k:'lightP',v:8},
  demir:{n:T16('Demir Damgası','Iron Seal'),k:'armP',v:10}
 };
 const CODEX_DEF=[
  {id:'cx_kor',n:T16('Ocak Kalbi','Hearth Core'),d:T16('+%14 ateş hasarı, +%6 tutuşturma','+14% fire damage, +6% ignite'),st:{fireP:14,ignite:6}},
  {id:'cx_ayaz',n:T16('Kış Mührü','Winter Seal'),d:T16('+%14 soğuk hasar, +%15 donma birikimi','+14% cold damage, +15% freeze buildup'),st:{coldP:14,freezeP:15}},
  {id:'cx_firtina',n:T16('Gök Çatalı','Storm Fork'),d:T16('+%14 yıldırım hasarı, +%6 bekleme azalması','+14% lightning damage, +6% cooldown reduction'),st:{lightP:14,cdr:6}},
  {id:'cx_demir',n:T16('Örs Yemini','Anvil Oath'),d:T16('+%16 zırh, +35 maksimum can','+16% armor, +35 max life'),st:{armP:16,life:35}},
  {id:'cx_avci',n:T16('Kuzgun İzi','Raven Mark'),d:T16('+%10 saldırı hızı, +%3 kritik şansı','+10% attack speed, +3% crit chance'),st:{aspd:10,crit:3}}
 ];
 const ST={rec:'saldiri',cx:'',undo:null};

 function codexBag(){if(!P)return {};if(!P.codex523||typeof P.codex523!=='object')P.codex523={};return P.codex523;}
 function unlockFromItem(it){
  if(!it||!(it.rar>=3)||!P)return null;
  const bag=codexBag();
  let pickDef=CODEX_DEF[0];
  const ms=it.mods||[];
  if(ms.some(m=>/cold|freeze/.test(m.k)))pickDef=CODEX_DEF[1];
  else if(ms.some(m=>/light|shock|cdr/.test(m.k)))pickDef=CODEX_DEF[2];
  else if(ms.some(m=>/arm|life|res/.test(m.k)))pickDef=CODEX_DEF[3];
  else if(ms.some(m=>/aspd|crit|move/.test(m.k)))pickDef=CODEX_DEF[4];
  if(!bag[pickDef.id]){
   bag[pickDef.id]={n:pickDef.n,d:pickDef.d,st:pickDef.st,at:Date.now()};
   return pickDef;
  }
  return null;
 }

 function itemPower(it){
  if(!it)return 0;
  let sc=(it.il||1)*4+(it.rar||0)*12+(it.mw523||0)*8;
  for(const m of it.mods||[])sc+=Math.abs(Number(m.v)||0)*(m.mwC523?1.35:1);
  if(it.codex523)sc+=28;
  return Math.round(sc);
 }
 function activeSeals(){
  const c={};if(!P||!P.eq)return c;
  for(const s in P.eq){const it=P.eq[s];if(it&&it.seal523)c[it.seal523]=(c[it.seal523]||0)+1;}
  return c;
 }
 function snapUndo(it){
  if(!it)return;
  ST.undo={id:it.id,json:JSON.stringify({mods:it.mods,fp:it.fp,tp523:it.tp523,mw523:it.mw523,seal523:it.seal523,codex523:it.codex523})};
 }
 function canUndo(it){return !!(it&&ST.undo&&ST.undo.id===it.id);}
 function doUndo(it){
  if(!canUndo(it))return T16('Geri alınacak işlem yok','Nothing to revert');
  const d=JSON.parse(ST.undo.json);
  it.mods=d.mods;it.fp=d.fp;it.tp523=d.tp523;it.mw523=d.mw523;it.seal523=d.seal523;it.codex523=d.codex523;
  ST.undo=null;
  return T16('Örs Yedeği: son üretim adımı geri alındı','Anvil Backup: last craft step reverted');
 }

 function doTemper(it){
  const rec=RECIPES[ST.rec]||RECIPES.saldiri;
  it.tp523=it.tp523||0;
  if(it.tp523>=5)return T16('Tavlama hakkı doldu (5/5)','Temper charges exhausted (5/5)');
  const tempered=(it.mods||[]).filter(m=>m.tp523);
  const pool=rec.mods.filter(([k])=>!it.mods.some(m=>m.k===k&&!m.tp523));
  const choice=pool.length?pool[Math.floor(R(0,pool.length))%pool.length]:rec.mods[0];
  const [k,a,b]=choice;
  const raw=R(a,b)*(1+Math.min(1.5,((it.il||1)-1)*.03));
  const val=Number.isInteger(a)&&Number.isInteger(b)?Math.max(1,Math.round(raw)):Math.round(raw*10)/10;
  if(tempered.length>=2){
   const idx=it.mods.indexOf(tempered[tempered.length-1]);
   it.mods[idx]={k,v:val,tp523:1,seal523:rec.seal};
  }else{
   it.mods.push({k,v:val,tp523:1,seal523:rec.seal});
  }
  it.tp523++;it.seal523=rec.seal;
  const pct=Math.min(100,Math.max(5,Math.round((raw-a)/Math.max(.01,b-a)*100)));
  return T16(`Tavlandı (${it.tp523}/5): ${modText(k,val)} · Kalite %${pct}`,`Tempered (${it.tp523}/5): ${modText(k,val)} · Roll ${pct}%`);
 }

 function doMasterwork(it){
  const lv=it.mw523|0;if(lv>=12)return T16('Ustalık en üst kademede (12/12)','Masterwork at max rank (12/12)');
  const next=lv+1;it.mw523=next;
  for(const m of it.mods||[]){
   if(typeof m.v==='number'){
    m.v=Number.isInteger(m.v)?Math.max(m.v+1,Math.round(m.v*1.04)):Math.round(m.v*10.4)/10;
   }
  }
  let extra='';
  if((next===4||next===8||next===12)&&it.mods&&it.mods.length){
   const m=it.mods[Math.floor(R(0,it.mods.length))%it.mods.length];
   if(typeof m.v==='number'){
    m.v=Number.isInteger(m.v)?Math.round(m.v*1.25):Math.round(m.v*12.5)/10;
    m.mwC523=(m.mwC523||0)+1;
    extra=T16(` · KRİTİK SIÇRAMA (+%25): ${modText(m.k,m.v)}`,` · CRIT JUMP (+25%): ${modText(m.k,m.v)}`);
   }
  }
  return T16(`Ustalık ${next}/12${extra}`,`Masterwork ${next}/12${extra}`);
 }

 function doImprint(it){
  const bag=codexBag(),keys=Object.keys(bag);
  if(!keys.length)return T16('Kodekste kayıtlı güç yok (efsanevi/benzersiz eşya sök)','No Codex power unlocked (salvage legendary/unique gear)');
  const id=bag[ST.cx]?ST.cx:keys[0];
  const def=bag[id];
  it.codex523={id,n:def.n,d:def.d,st:def.st};
  return T16(`Kodeks Mührü işlendi: ${def.n}`,`Codex Seal imprinted: ${def.n}`);
 }

 return {RECIPES,SEALS,CODEX_DEF,ST,codexBag,unlockFromItem,itemPower,activeSeals,snapUndo,canUndo,doUndo,doTemper,doMasterwork,doImprint};
})();

/* TZA tezgâh eylemlerine 4 yeni üretim adımı ekle: Tavlama, Ustalık, Kodeks Mührü, Örs Yedeği */
try{
 if(typeof TZA!=='undefined'){
  TZA.temper={
   n:T16('Tavlama (5 Hak)','Temper (5 Charges)'),
   d:T16('Seçili tarif ailesinden hedefli özellik döver (eşya başına en çok 2 tavlama, 5 hak) ve Ocak Sinerji Damgası basar.','Forges a targeted mod from the chosen recipe family (max 2 tempered mods, 5 charges) and stamps a Forge Seal.'),
   fp:2,c:()=>({demir:4,ruh:1}),
   ok:it=>!!it&&!it.cor&&(it.tp523|0)<5,
   go(it){CRAFT523.snapUndo(it);return CRAFT523.doTemper(it);}
  };
  TZA.mw={
   n:T16('Ustalık (12 Kademe)','Masterwork (12 Ranks)'),
   d:T16('Tüm özellikleri +%4 büyütür; 4, 8 ve 12. kademelerde bir özelliğe +%25 Kritik Sıçrama vurur.','Raises all modifiers by +4%; ranks 4, 8, and 12 trigger a +25% Critical Jump on one modifier.'),
   fp:0,c:it=>{const n=(it.mw523|0)+1;return{g:n*160,demir:2+n,ruh:Math.floor(n/2),kor:n>=8?Math.floor((n-6)/2):0};},
   ok:it=>!!it&&!it.cor&&(it.mw523|0)<12,
   go(it){CRAFT523.snapUndo(it);return CRAFT523.doMasterwork(it);}
  };
  TZA.imprint={
   n:T16('Kodeks Mührü','Codex Imprint'),
   d:T16('Sökümle Kodekse kaydettiğin bir gücü bu nadir eşyaya kalıcı mühürler.','Imprints an unlocked Codex power onto this rare item.'),
   fp:3,c:()=>({g:400,ruh:2,kor:1}),
   ok:it=>!!it&&!it.cor&&it.rar>=2&&Object.keys(CRAFT523.codexBag()).length>0,
   go(it){CRAFT523.snapUndo(it);return CRAFT523.doImprint(it);}
  };
  TZA.undo={
   n:T16('Örs Yedeği (Geri Al)','Anvil Backup (Undo)'),
   d:T16('Az önce yaptığın son üretim adımını tek seferliğine geri alır.','Reverts the last craft step on this item once.'),
   fp:0,c:()=>({g:200}),
   ok:it=>CRAFT523.canUndo(it),
   go(it){return CRAFT523.doUndo(it);}
  };
 }
}catch(_){}

/* Sökümde benzersiz/efsanevi gücü Kalıcı Kodekse kaydet. Oyunun söküm fonksiyonu salvage (09_ui); salvageItem adı yoktu,
   kanca hiç bağlanmıyordu. Kodeks yalnız eşya gerçekten çantadan çıkınca açılır (kilitli eşya sökülmez). */
if(typeof salvage==='function'){
 const _sv523=salvage;
 salvage=function(it){
  const had=!!(it&&P&&P.inv&&P.inv.includes(it));
  const r=_sv523.apply(this,arguments);
  if(had&&!P.inv.includes(it)){const u=CRAFT523.unlockFromItem(it);
   if(u)try{msg(T16(`<b>Kodeks Açıldı:</b> ${u.n} (${u.d})`,`<b>Codex Unlocked:</b> ${u.n} (${u.d})`));}catch(_){}}
  return r;
 };
}

/* gatherStats içine Kodeks Mührü + Ocak Sinerjisi bonuslarını bağla */
if(typeof gatherStats==='function'){
 const _gs523=gatherStats;
 gatherStats=function(){
  const s=_gs523.apply(this,arguments);
  try{
   if(P&&P.eq){
    for(const sl in P.eq){
     const it=P.eq[sl];
     if(it&&it.codex523&&it.codex523.st){
      for(const k in it.codex523.st)s[k]=(s[k]||0)+it.codex523.st[k];
     }
    }
    const seals=CRAFT523.activeSeals();
    for(const sk in seals){
     if(seals[sk]>=2&&CRAFT523.SEALS[sk]){
      const sd=CRAFT523.SEALS[sk];
      s[sd.k]=(s[sd.k]||0)+sd.v;
      if(seals[sk]>=3)s.cdr=(s.cdr||0)+6;
     }
    }
   }
  }catch(_){}
  return s;
 };
}

/* Eşya ipucunda (tipHTML) Tavlama, Ustalık, Sinerji Damgası ve Kodeks Mührü satırlarını göster */
if(typeof tipHTML==='function'){
 const _tp523=tipHTML;
 tipHTML=function(it){
  let h=_tp523.apply(this,arguments);
  try{
   if(it&&it.kind==='gear'&&!it.unid){
    const bits=[];
    if(it.mw523)bits.push(T16(`Ustalık ${it.mw523}/12`,`Masterwork ${it.mw523}/12`));
    if(it.tp523)bits.push(T16(`Tavlama ${it.tp523}/5`,`Temper ${it.tp523}/5`));
    if(it.seal523&&CRAFT523.SEALS[it.seal523])bits.push(CRAFT523.SEALS[it.seal523].n);
    if(bits.length)h+=`<div class="c523row">${bits.join(' · ')}</div>`;
    if(it.codex523)h+=`<div class="c523cx"><b>${esc(it.codex523.n)}:</b> ${esc(it.codex523.d)}</div>`;
   }
  }catch(_){}
  return h;
 };
}

/* XP.tezgah arayüzüne Tavlama tarifi seçici, Kodeks seçici ve Güç/Sinerji şeridi ekle */
try{
 if(typeof XP!=='undefined'&&XP.tezgah){
  const _h523=XP.tezgah.html,_b523=XP.tezgah.bind;
  XP.tezgah.html=function(){
   let h=_h523.apply(this,arguments);
   try{
    if(typeof PTAB!=='undefined'&&PTAB==='u')return h;
    const it=typeof tzCur==='function'?tzCur():null;
    if(!it)return h;
    const seals=CRAFT523.activeSeals();
    const syn=Object.entries(seals).filter(([,v])=>v>=2).map(([k,v])=>`${CRAFT523.SEALS[k].n} (${v})`).join(', ');
    const bag=CRAFT523.codexBag(),cKeys=Object.keys(bag);
    const bar=`<div class="c523bar"><span><b>${T16('Güç','Power')} ${CRAFT523.itemPower(it)}</b> · ${T16('Tavlama','Temper')} ${it.tp523|0}/5 · ${T16('Ustalık','Masterwork')} ${it.mw523|0}/12${syn?' · '+T16('Sinerji','Synergy')+': '+syn:''}</span>`+
     `<div class="c523rec"><small>${T16('Tavlama tarifi:','Temper recipe:')}</small>${Object.entries(CRAFT523.RECIPES).map(([k,v])=>`<button type="button" class="tg${CRAFT523.ST.rec===k?' on':''}" data-c523r="${k}">${esc(v.n)}</button>`).join('')}</div>`+
     (cKeys.length?`<div class="c523rec"><small>${T16('Kodeks mührü:','Codex seal:')}</small>${cKeys.map(k=>`<button type="button" class="tg${(CRAFT523.ST.cx||cKeys[0])===k?' on':''}" data-c523c="${k}">${esc(bag[k].n)}</button>`).join('')}</div>`:'')+`</div>`;
    h=h.replace('<div class="tza">',bar+'<div class="tza">');
   }catch(_){}
   return h;
  };
  XP.tezgah.bind=function(B){
   const r=_b523?_b523.apply(this,arguments):undefined;
   try{
    B.querySelectorAll('[data-c523r]').forEach(b=>b.onclick=()=>{CRAFT523.ST.rec=b.dataset.c523r;renderPanel();});
    B.querySelectorAll('[data-c523c]').forEach(b=>b.onclick=()=>{CRAFT523.ST.cx=b.dataset.c523c;renderPanel();});
   }catch(_){}
   return r;
  };
 }
}catch(_){}
