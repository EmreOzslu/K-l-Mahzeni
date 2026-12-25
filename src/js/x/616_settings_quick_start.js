/* 616 · Ayarlar: three direct actions, six destinations and a searchable index.
   Native and protected builds use the same settings. The original buttons,
   sliders, input handlers and persistence remain the only writers. */
const SETTINGS616=(()=>{
 const names={
  oyun:['Oynanış','Gameplay','Ganimet, iksir ve rehber','Loot, potions and guide'],
  gorsel:['Görüntü','Display','Kare hızı ve renk','Frame rate and colour'],
  ses:['Ses ayarları','Audio settings','Müzik ve efektler','Music and effects'],
  kontrol:['Kontroller','Controls','Tuşlar ve titreşim','Keys and vibration'],
  erisim:['Dil ve erişim','Accessibility','Yazı, dil ve renkler','Text, language and colour'],
  hesap:['Kayıtlar','Saves','Karakter ve yedekler','Character and backups']
 };
 const sections={
  loot:['oyun','Ganimet ve eşya filtreleri','Loot and filters'],
  feel:['oyun','Dövüş ve hareket','Combat and motion'],
  alerts:['oyun','Bildirimler ve hedefler','Alerts and objectives'],
  extras:['oyun','Diğer oyun ayarları','Other gameplay settings'],
  touch:['kontrol','Dokunmatik ve yönlendirme','Touch and movement'],
  rumble:['kontrol','Titreşim ve tuş hissi','Vibration and feedback'],
  keys:['kontrol','Kısayollar ve kumanda','Shortcuts and controller'],
  text:['erisim','Yazı ve renk seçenekleri','Text and colour options'],
  data:['hesap','Kayıt aktarımı ve silme','Transfer or delete a save'],
  tools:['hesap','Tanılama ve atölye','Diagnostics and workshop']
 };
 // Stable hooks, not translated row titles. In the original UI the whole .list
 // (graphics, loot, sound and character) inherited its first child's category.
 const classify=[
  ['oyun','[data-v5],[data-r591],[data-set^="pick:"]'],
  ['loot','.gn66,.gf25,[data-set^="filt:"],[data-s6^="lp:"],[data-s9],[data-yem493]'],
  ['feel','[data-sert1077],[data-imp],[data-flw],.pdw2,[data-shk110],[data-gore437],[data-klip130],[data-hsr262]'],
  ['alerts','[data-ip1076s],.mu14,.gl14s,.ok67,[data-s6^="ntf:"],[data-unut601],[data-eo113]'],
  ['gorsel','.kare1112,.grup138,[data-read620]'],
  ['extras','[data-hb12]'],
  ['ses','[data-set="sound"],[data-vol10],[data-mus603],[data-bark602]'],
  ['kontrol','[data-bt77],[data-a1="kb"],[data-set="rumble"]'],
  ['touch','[data-m584]'],['rumble','[data-m590]'],
  ['keys','[data-hgq],[data-k14]'],
  ['erisim','[data-lang12],[data-a1],[data-duz593]'],
  ['text','[data-font76],[data-opt^="cb:"],.ok109row'],
  ['data','[data-set="reset"],[data-set="exp"],[data-set="imp"],#saveTx'],
  ['tools','[data-kafes173-entry],[data-at73],[data-dv95],[data-turn25],[data-err10],[data-para269],[data-prf25s],.kb70r,[data-rota260],.cihazRow1050'],
  ['hesap','[data-set="slots"],.bk16,[data-kyt263],[data-ana33]']
 ];
 /* 1112: görüntü ölçümle seçilir. Oyuncuya elle kalite, çözünürlük, yenileme, pil ve tek tek efekt anahtarı sorulmaz; satırları sayfaya hiç girmez. */
 const emekli='[data-set^="q:"],[data-net31],[data-net132],[data-net132x],[data-hz],[data-s6^="pre:"],[data-s6^="bat:"],.bat14,[data-opt^="save:"],[data-opt^="grain:"],[data-aa10],[data-pf10],[data-fps486],[data-sin900],[data-gok902],[data-sb830],[data-vfx10],[data-bd12],[data-fx13],[data-dn12],[data-tx12],[data-lan25],[data-fgl25],[data-start613]';
 const aliases=[
  ['.kare1112','fps hz kare hizi frame rate grafik kalite goruntu cozunurluk graphics quality resolution display pil battery'],
  ['[data-set="sound"]','ses sound audio mute sessiz'],
  ['[data-vol10]','music muzik ses volume sound effects efekt'],
  ['[data-ok109],[data-a1="fs"]','font yazi buyut text size'],
  ['[data-lang12]','dil language turkce english ingilizce'],
  ['[data-bt77],[data-a1="kb"]','tus klavye controls keys keyboard'],
  ['[data-set="slots"],[data-kyt263],.bk16','kayit save backup yedek'],
  ['[data-set^="pick:"],[data-set^="filt:"],[data-gn]','loot ganimet'],
  ['[data-m590^="lv:"],[data-set="rumble"]','titresim vibration haptic']
 ];
 const css=document.createElement('style');
 const scope='html body #panel#panel #pBody[data-settings616]';
 css.textContent=`
 @ {--u616:calc(1px / var(--pz,1));--pad616:calc(12 * var(--u616));scroll-padding-top:calc(62 * var(--u616))!important}
 @ [hidden],@ .pane616 [hidden],@ :is(.ashSettingsQuick,.ashSettingsCards)[hidden],@ .ashSettingsCards button[hidden]{display:none!important}
 @ :is(.ashSettingsQuick,.ashSettingsCards,.ashSettingsNav,.pane616,.kb26){box-sizing:border-box;width:min(100%,calc(994 * var(--u616)))!important;max-width:100%!important;margin-inline:auto!important}
 @ .ashSettingsNav{display:flex;align-items:center;gap:var(--pad616);order:-3;padding:calc(3 * var(--u616)) 0 calc(7 * var(--u616));position:sticky;top:0;z-index:5;background:linear-gradient(180deg,#18100bf8,#17110ff5);font:600 calc(15 * var(--u616))/1.25 KMCinzel,serif;color:#eed5a7}
 @ .ashSettingsNav .sq26{min-width:0;margin:0!important;flex:1 1 auto;position:relative}
 @ .ashSettingsNav .sq26 input{margin:0!important;width:100%;border-radius:3px;padding-inline:var(--pad616);min-height:calc(44 * var(--u616))!important;font:500 calc(16 * var(--u616))/1.2 KMCinzel,serif!important;color:#f8eada!important;background:#0d0b09;border:1px solid #836745}
 @ .ashSettingsNav input::placeholder{color:#c9ba9e}
 @ .ashSettingsNav .nf26{color:#ffd796;font-size:calc(13 * var(--u616))!important}
 @ .ashSettingsNav button{min-height:calc(44 * var(--u616));min-width:calc(44 * var(--u616));font:600 calc(14 * var(--u616))/1.2 KMCinzel,serif!important;color:#f3d7a5!important;white-space:nowrap;background:#281d13;border:1px solid #997442}
 @ :is(.ashSettingsQuick,.ashSettingsCards){position:static!important;display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:calc(10 * var(--u616))!important;padding:0!important;overflow:visible!important;background:none!important}
 @ .ashSettingsQuick{order:-2;margin-block:calc(8 * var(--u616)) calc(22 * var(--u616))}
 @ .ashSettingsCards{order:-1;margin-block:0!important}
 @ .ashSettingsCards button.tab,@ .ashSettingsQuick :is(button,label){
  position:relative!important;inset:auto!important;min-height:calc(82 * var(--u616))!important;height:auto!important;width:100%!important;min-width:0!important;max-width:none!important;
  display:grid!important;grid-template-columns:1fr auto;align-content:center;justify-items:start;align-items:center;row-gap:calc(6 * var(--u616));column-gap:calc(5 * var(--u616));
  padding:var(--pad616)!important;box-sizing:border-box;white-space:normal!important;text-align:left;touch-action:manipulation;
  color:#f6e6c5!important;border:1px solid #6d5437!important;border-radius:4px!important;cursor:pointer;letter-spacing:.025em!important;
  background:linear-gradient(125deg,#33271d,#171411)!important;box-shadow:inset 0 0 0 2px #18120f!important
 }
 @ .ashSettingsCards button.tab::before,@ .ashSettingsCards button.tab::after{display:none!important}
 @ .ashSettingsCards button.tab b,@ .ashSettingsQuick b{font:700 calc(18 * var(--u616))/1.2 KMCinzel,serif!important;color:#f8e8ca!important}
 @ .ashSettingsCards button.tab small,@ .ashSettingsQuick small{font:500 calc(14 * var(--u616))/1.3 KMCinzel,serif!important;color:#d2c2a7!important;display:block!important}
 @ .ashSettingsCards button.tab i{grid-area:1/2/3/3;color:#d2ae71;font:400 calc(25 * var(--u616))/1 serif}
 @ .ashSettingsQuick :is(button,label){background:linear-gradient(128deg,#172929,#17191a)!important;border-color:#8a7552!important}
 @ .ashSettingsQuick b{grid-column:1/-1}
 @ .ashSettingsQuick output{font:600 calc(15 * var(--u616))/1.25 KMCinzel,serif!important;color:#aceddc}
 @ .ashSettingsQuick button[aria-pressed="false"] output{color:#d8c5a3}
 @ .ashSettingsQuick i{width:calc(31 * var(--u616));height:calc(16 * var(--u616));border:1px solid #90785a;border-radius:18px;display:flex;align-items:center;background:#140f0d;padding:calc(2 * var(--u616));box-sizing:border-box}
 @ .ashSettingsQuick i::before{content:'';width:calc(10 * var(--u616));aspect-ratio:1;background:#bcab91;border-radius:50%}
 @ .ashSettingsQuick button[aria-pressed=true] i{justify-content:end;background:#29594f;border-color:#d9b27a}
 @ .ashSettingsQuick button[aria-pressed=true] i::before{background:#caf8ea}
 @ .ashSettingsQuick select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px}
 @ .ashSettingsQuick .qNote616{display:block!important;grid-column:1/-1;font:500 calc(12 * var(--u616))/1.22 KMCinzel,serif!important;color:#d2c2a7!important}
 @ .ashSettingsNav strong{white-space:normal}
 @ .resultVoice616{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 @ .ashSettingsQuick label output::after{content:' ▾'}
 @ :is(.ashSettingsNav,.ashSettingsQuick,.ashSettingsCards,.pane616) :is(button,label,summary,input):focus-within,
 @ :is(.ashSettingsQuick,.ashSettingsCards,.pane616) :is(button,label,summary):hover{outline:2px solid #e8c48b!important;outline-offset:-2px}
 @ .kb26{order:4}
 @ .pane616 .grup138 h3{display:none}
 @ .pane616 .aciklama132{font:500 calc(13 * var(--u616))/1.4 KMCinzel,serif!important;color:#cbb89e}
 @media(min-width:720px){
  @ .pane616{grid-template-columns:repeat(2,minmax(0,1fr))}
  @ .pane616 > :is(.bk16,.vol10,.grup138,details[open],[data-wide616]){grid-column:1/-1}
 }
 @ .pane616{display:grid;gap:calc(6 * var(--u616));justify-items:stretch;align-items:start;padding-bottom:var(--pad616)}
 @ .pane616 :is(.clw,.li,.row,.lb26,.bg26,.sub,.grup138),@ .pane616 .clw.n26>.lb26,@ .pane616 :is(span,b){font:500 calc(14 * var(--u616))/1.4 KMCinzel,serif!important;color:#f4e6cd!important;overflow-wrap:anywhere;min-width:0}
 @ .pane616 :is(.clw,.li,.row,.bg26){box-sizing:border-box;max-width:100%;flex-wrap:wrap!important}
 @ .pane616 :is(.clw,.li,.grup138){margin:0!important;padding:calc(8 * var(--u616))!important}
 @ .pane616 .clw.n26{grid-template-columns:minmax(0,1fr) fit-content(72%)!important;column-gap:var(--pad616)!important}
 @ .pane616 .clw.n26>.bg26{min-width:0}
 @ .pane616 button,@ .pane616 .clw.n26>.bg26>.btn{font:600 calc(14 * var(--u616))/1.22 KMCinzel,serif!important;letter-spacing:.02em;white-space:normal!important;min-height:calc(44 * var(--u616))!important;min-width:calc(44 * var(--u616));padding:calc(6 * var(--u616)) calc(10 * var(--u616))!important;max-width:100%;cursor:pointer;touch-action:manipulation}
 @ .pane616 .clw.n26>small,@ .pane616 small{font:500 calc(13 * var(--u616))/1.4 KMCinzel,serif!important;color:#cbb89e!important}
 @ .pane616 .row{gap:calc(5 * var(--u616));margin-block:calc(3 * var(--u616))}
 @ .pane616 details{margin:0!important;padding:0!important;border:1px solid #654d33;background:#1a140f}
 @ .pane616 summary{font:600 calc(15 * var(--u616))/1.3 KMCinzel,serif!important;color:#ebcc97!important;cursor:pointer;box-sizing:border-box;padding:var(--pad616)!important;min-height:calc(44 * var(--u616))}
 @ .pane616 details[open] summary{border-bottom:1px solid #60472c;background:#291e15}
 @ .pane616 input {max-width:100%;min-width:0}
 @ .pane616 input[type="range"]{min-height:calc(36 * var(--u616))}
 @ [data-section616=data] summary{color:#ebbaa0!important}
 @media(max-height:560px){
  @ {--pad616:calc(9 * var(--u616))}
  @ .ashSettingsQuick{margin-block:calc(3 * var(--u616)) calc(13 * var(--u616))}
  @ .ashSettingsCards button.tab,@ .ashSettingsQuick :is(button,label){min-height:calc(65 * var(--u616))!important}
  @ .ashSettingsCards button.tab b,@ .ashSettingsQuick b{font-size:calc(15 * var(--u616))!important}
  @ .ashSettingsCards button.tab small,@ .ashSettingsQuick small{font-size:calc(12 * var(--u616))!important}
 }
 @media(max-height:360px),(max-width:640px){
  @ :is(.ashSettingsQuick,.ashSettingsCards){gap:calc(5 * var(--u616))!important}
  @ .ashSettingsNav{gap:calc(5 * var(--u616));padding:0 0 calc(5 * var(--u616))}
  @ .ashSettingsNav strong,@ .ashSettingsCards button.tab small,@ .ashSettingsQuick small{display:none!important}
  @ .ashSettingsQuick{margin-block:0 calc(9 * var(--u616))}
  @ .ashSettingsCards button.tab,@ .ashSettingsQuick :is(button,label){padding:calc(6 * var(--u616))!important;min-height:calc(50 * var(--u616))!important}
  @ .ashSettingsCards button.tab b,@ .ashSettingsQuick b,@ .ashSettingsQuick output{font-size:calc(13 * var(--u616))!important}
  @ .ashSettingsCards button.tab i{grid-row:1}
 }
 @media(max-width:465px){
  @ :is(.ashSettingsQuick,.ashSettingsCards){grid-template-columns:repeat(2,minmax(0,1fr))!important}
  @ .ashSettingsQuick label{grid-column:1/-1}
 }
 /* Compact touch settings: readable route and actual finger target sizes. */
 @ .ashSettingsNav>button{align-self:flex-start;min-height:calc(44 * var(--u616))!important;height:auto!important;padding-block:calc(6 * var(--u616))!important}
 @ .pane616 input[type="range"]{min-height:calc(44 * var(--u616))!important}
 @media(max-height:360px),(max-width:640px){
  @.categoryOverride .ashSettingsNav strong,@.searchOverride .ashSettingsNav strong{
   display:block!important;color:#f4dfb7;line-height:1.15;font-size:calc(13 * var(--u616));min-width:0
  }
 }
 @media(max-width:465px){
  @.categoryOverride .ashSettingsNav,@.searchOverride .ashSettingsNav{display:grid;grid-template-columns:auto minmax(0,1fr)}
  @.categoryOverride .ashSettingsNav .sq26,@.searchOverride .ashSettingsNav .sq26{grid-column:1/-1}
 }
 `.replaceAll('@ ',scope+' ').replaceAll('@.categoryOverride',scope+'[data-ash-settings="category"]').replaceAll('@.searchOverride',scope+'[data-ash-settings="search"]');
 document.head.append(css);
 const tr=T16,el=(name,text)=>{const n=document.createElement(name);if(text!=null)n.textContent=text;return n;};
 const fold=s=>String(s||'').toLowerCase().replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const has=(row,s)=>row.matches(s)||!!row.querySelector(s);
 const state=new WeakMap(),opened=new Set();
 let page='',inside=false;
 function quickControls(body){
  const box=el('div');box.className='ashSettingsQuick';box.setAttribute('role','group');box.setAttribute('aria-label',tr('Hızlı ayarlar','Quick settings'));
  const current=k=>body.querySelector('[data-quick616="'+k+'"]');
  function toggle(k,label,flag,selector){
   if(!body.querySelector(selector))return;
   const b=el('button'),out=el('output'),i=el('i');i.setAttribute('aria-hidden','true');
   b.type='button';b.dataset.quick616=k;b.append(el('b',label),out,i);box.append(b);
   const sync=()=>{const on=flag();b.setAttribute('aria-pressed',String(on));out.textContent=on?tr('Açık','On'):tr('Kapalı','Off');};
   sync();
   b.onclick=()=>{body.querySelector(selector)?.click();if(b.isConnected)sync();current(k)?.focus({preventScroll:true});};
  }
  toggle('sound',tr('Ana ses','Master sound'),()=>!!SET.sound,'[data-set="sound"]');
  toggle('type',tr('Küçük yazıyı büyüt','Enlarge small text'),()=>SET.ok109===true,'[data-ok109]');
  const label=el('label'),choice=el('select'),name=tr('Kare hızı','Frame rate');
  choice.dataset.quick616='fps';choice.setAttribute('aria-label',name);
  for(const v of [30,60]){
   if(!body.querySelector('[data-fps1112="'+v+'"]'))continue;
   const opt=el('option',v+' FPS');opt.value=v;choice.append(opt);
  }
  if(choice.options.length){
   choice.value=SET.fps===30?30:60;
   choice.onchange=()=>{body.querySelector('[data-fps1112="'+choice.value+'"]')?.click();current('fps')?.focus({preventScroll:true});};
   const timing=el('small',tr('Görüntü: ','Graphics: ')+KALITE1112.kalite());timing.className='qNote616';timing.id='graphicsNote616';
   choice.setAttribute('aria-describedby',timing.id);
   label.append(el('b',name),el('output',choice.selectedOptions[0]?.textContent),timing,choice);box.append(label);
  }
  return box;
 }
 function indexRows(body){
  const pane=el('div'),rows=[],groups=new Map();pane.className='pane616';
  const source=[];
  for(const b of body.querySelectorAll(emekli)){
   const row=b.closest('.li,.clw')||b,exp=row.nextElementSibling;
   if(!body.contains(row)||row===body)continue;
   if(exp?.matches('.aciklama132'))exp.remove();
   const kap=row.parentElement;row.remove();
   if(kap?.matches('.grup138')&&!kap.querySelector('button,input,select'))kap.remove();
  }
  // Some language/class combinations put .list inside an advanced
  // disclosure. Walk through both wrappers before classifying each entry.
  function collect(row){
   if(row.matches('.tabs15,.sq26,.kb26'))return;
   if(row.matches('.list,details.adv33:not([data-mechanics18]),details.adv15')){
    for(const c of [...row.children])if(c.tagName!=='SUMMARY')collect(c);
    row.remove();
    return;
   }
   const keyRow=row.querySelector(':scope>.row>[data-a1="kb"]')?.parentElement;
   if(keyRow&&row.querySelector('[data-a1="fs"]'))source.push(keyRow);
   source.push(row);
  }
  for(const row of [...body.children])collect(row);
  for(const row of source){
   // Old plain section titles no longer describe the rows underneath.
   if(row.matches('.sub')&&!row.querySelector('button,input,select,textarea,a')){row.remove();continue;}
   let bucket=classify.find(([,s])=>has(row,s))?.[0];
   if(!bucket){
    if(row.matches('details[data-mechanics18]'))bucket='oyun';
    else if(/DualShock|Gamepad/i.test(row.textContent))bucket='keys';
    else if(/Bulut|cloud/i.test(row.textContent))bucket='hesap';
    else bucket=names[row.dataset.t14]&&row.dataset.t14!=='oyun'?row.dataset.t14:'extras';
   }
   const cat=sections[bucket]?.[0]||bucket;
   row.classList.remove('h26');row.querySelectorAll('.h26').forEach(c=>c.classList.remove('h26'));
   row.dataset.t14=cat;
   if(has(row,'[data-set^="q:"],[data-set^="pick:"],[data-lang12],[data-a1="fs"],[data-bt77],[data-r591]'))row.dataset.wide616='';
   if(sections[bucket]){
    if(!groups.has(bucket)){
     const d=el('details');d.dataset.section616=bucket;d.open=opened.has(bucket);
     d.append(el('summary',tr(...sections[bucket].slice(1))));
     d.addEventListener('toggle',()=>{if(d.isConnected&&!body.classList.contains('srch26')){if(d.open)opened.add(bucket);else opened.delete(bucket);}});
     groups.set(bucket,d);
    }
    groups.get(bucket).append(row);
   }else pane.append(row);
   rows.push({row,cat,bucket});
  }
  pane.append(...groups.values());const fps=pane.querySelector(':scope>.kare1112');if(fps)pane.prepend(fps);body.append(pane);
  return {pane,rows,groups};
 }
 // The live settings pane owns this cache. Only textual/alias-bearing changes
 // invalidate it; hiding result rows and opening details never changes corpus.
 const aliasAttrs=['class','data-set','data-fps1112','data-vol10','data-ok109','data-a1','data-lang12','data-bt77','data-kyt263','data-gn','data-m590'];
 function matches(st,row,words){
  let data=st.searchText.get(row);
  if(data===undefined){data=fold(row.textContent+' '+aliases.filter(([sel])=>has(row,sel)).map(([,str])=>str).join(' '));st.searchText.set(row,data);}
  return words.every(w=>data.includes(w));
 }
 function show(body,query){
  const st=state.get(body),{nav,bar,quick,pane,rows,groups,disclosures}=st,q=fold(query).trim(),words=q.split(/\s+/),home=!page&&!q;
  if(st.searchWatch.takeRecords().length)st.searchText=new WeakMap();
  body.dataset.ashSettings=q?'search':home?'home':'category';body.classList.toggle('srch26',!!q);
  nav.firstElementChild.hidden=home;
  nav.firstElementChild.setAttribute('aria-label',q?tr('Aramayı temizle','Clear search'):tr('Ayarlar ana sayfasına dön','Back to settings home'));
  nav.querySelector('strong').textContent=q?tr('Sonuçlar','Results'):page?tr(...names[page]):tr('Hızlı ayarlar','Quick settings');
  bar.hidden=quick.hidden=!home;pane.hidden=home;
  for(const b of bar.querySelectorAll('[data-st]'))b.setAttribute('aria-pressed',String(!q&&page===b.dataset.st));
  const visible=new Set();let n=0;
  for(const {row,cat,bucket} of rows){
   const found=q?(matches(st,row,words)||words.every(w=>fold(sections[bucket]?.slice(1).join(' ')).includes(w))):page===cat;
   row.hidden=!found;
   if(found){visible.add(bucket);n++;}
   for(const d of [ ...(row.matches('details')?[row]:[]), ...row.querySelectorAll('details') ]){
    if(q&&!disclosures.has(d))disclosures.set(d,d.open);
    if(q)d.open=found&&matches(st,d,words);
    else if(disclosures.has(d)){d.open=disclosures.get(d);disclosures.delete(d);}
   }
   // Keep matching rows within the two very large mobile blocks accessible
   // without displaying dozens of unrelated buttons in the result list.
   const sub=row.querySelectorAll(':scope>.row');
   if(sub.length>1){
    const any=q&&found&&[...sub].some(c=>matches(st,c,words));
    for(const c of sub)c.hidden=!!any&&!matches(st,c,words);
   }
  }
  for(const [k,d] of groups){d.hidden=!visible.has(k);d.open=q?!d.hidden:opened.has(k);}
  const nf=nav.querySelector('.nf26');if(nf)nf.style.display=q&&!n?'':'none';
  const voice=nav.querySelector('.resultVoice616');if(voice){
   clearTimeout(st.announce);
   if(!q){voice.textContent='';return;}
   st.announce=setTimeout(()=>{
    if(!voice.isConnected||state.get(body)!==st)return;
    voice.textContent=tr(n+' ayar grubu bulundu',n+' settings groups found');
   },180);
  }
 }
 function mount(body){
  const bar=body.querySelector('.tabs15'),search=body.querySelector('.sq26 input');
  if(!bar||!search||body.querySelector('.pane616'))return;
  const nav=el('div');nav.className='ashSettingsNav';
  const back=el('button',tr('‹ Ayarlar','‹ Settings'));back.type='button';
  const nf=body.querySelector('.nf26');if(nf){
   nf.textContent=tr('Sonuç yok. Ses, FPS veya dil yazmayı dene.','No results. Try sound, FPS or language.');
   nf.removeAttribute('role');nf.removeAttribute('aria-live');
  }
  search.type='search';search.placeholder=tr('Ayar ara: ses, FPS, dil…','Find settings: sound, FPS, language…');
  const quick=quickControls(body),index=indexRows(body);
  const heading=el('strong');heading.setAttribute('role','heading');heading.setAttribute('aria-level','2');
  const voice=el('span');voice.className='resultVoice616';voice.setAttribute('role','status');voice.setAttribute('aria-live','polite');voice.setAttribute('aria-atomic','true');
  nav.append(back,heading,search.parentNode,voice);body.prepend(nav,quick,bar);
  bar.classList.add('ashSettingsCards');
  for(const t of bar.querySelectorAll('[data-st]')){
   const k=t.dataset.st,L=names[k];if(!L)continue;
   t.dataset.ashSettingsCategory=k;
   const icon=el('i','›');icon.setAttribute('aria-hidden','true');
   t.replaceChildren(el('b',tr(...L)),el('small',tr(...L.slice(2))),icon);
  }
  state.get(body)?.searchWatch.disconnect();
  const st={bar,nav,quick,disclosures:new WeakMap(),announce:0,searchText:new WeakMap(),searchWatch:null,...index};
  st.searchWatch=new MutationObserver(()=>{st.searchText=new WeakMap()});
  st.searchWatch.observe(index.pane,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:aliasAttrs});
  state.set(body,st);body.dataset.settings616='';
  bar.addEventListener('click',ev=>{
   const k=ev.target.closest('[data-st]')?.dataset.st;if(!names[k])return;
   page=k;SQ26.q=search.value='';show(body,'');body.scrollTop=0;back.focus({preventScroll:true});
  });
  back.onclick=()=>{
   if(search.value.trim()){
    SQ26.q=search.value='';show(body,'');body.scrollTop=0;
    (page?back:search).focus({preventScroll:true});return;
   }
   const old=page;page='';SQ26.q=search.value='';show(body,'');body.scrollTop=0;
   (bar.querySelector('[data-st="'+old+'"]')||search).focus({preventScroll:true});
  };
  search.addEventListener('input',()=>{body.scrollTop=0;});
  show(body,search.value);
 }
 const find=setFind26,prior=renderPanel,close=closePanel;
 setFind26=function(body,q){
  if(state.get(body)?.pane.isConnected)return show(body,q);
  return find.apply(this,arguments);
 };
 function reset(body){
  inside=false;page='';opened.clear();
  if(body){clearTimeout(state.get(body)?.announce);state.get(body)?.searchWatch.disconnect();state.delete(body);delete body.dataset.settings616;delete body.dataset.ashSettings;body.classList.remove('srch26');}
 }
 renderPanel=function(){
  const setting=PANEL==='set',body=document.getElementById('pBody');
  if(setting&&!inside){SQ26.q='';inside=true;}
  if(!setting&&inside)reset(body);
  const out=prior.apply(this,arguments);
  if(setting&&body)mount(body);
  return out;
 };
 closePanel=function(){if(inside)reset(document.getElementById('pBody'));return close.apply(this,arguments);};
 return true;
})();
