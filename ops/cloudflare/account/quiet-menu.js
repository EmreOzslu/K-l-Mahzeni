/* One game menu; links dispatch to the existing panels and actions. */
{
 const hub=XP.hub26,oldHTML=hub.html,oldBind=hub.bind;
 const quick=['inv','skills','pas','s:board','net','set'];
 const expanded=new Set();
 const en={
  inv:['Inventory','Gear, equipping, comparisons'],skills:['Skills','Skill slots and support gems'],pas:['Progression','Passive tree, Ascension and character stats'],
  'x:yk42':['Ascension','Passive tree, paths, oaths, Paragon, codex, skill branches and character'],
  'x:dp25':['Depth & Mastery','Tempering, mastery and weapon sets'],'x:kahya':['Steward','Build recommendations and presets'],
  'x:armory':['Loadouts','Save and switch equipment sets'],'x:oath':['Oaths','Keystones and oath bonuses'],'x:ach5':['Achievements','Titles and progress'],
  'x:tezgah':['Workbench','Craft equipment and potions'],'s:forge':['Forge','Upgrade and transform equipment'],'s:ench':['Enchanting Table','Add or reroll gear traits'],
  's:rune':['Rune Altar','Craft and combine runes'],'s:filt':['Loot Filter','Choose what appears on the ground'],'s:ward':['Wardrobe','Appearance and outfits'],
  's:kuyu':['Ash Well','Sacrifice gear for rewards'],'x:ch25':['Challenges','Nightmare, Pit, Waves and trials'],'s:board':['Quest Board','Daily and town quests'],
  's:atlas':['Ash Atlas','Atlas progress and maps'],'x:sefer':['Weekly Expedition','This week’s special run'],'s:sea':['Ash Sea Harbor','Sea voyages'],
  's:mirror':['Night Mirror','Mirror dungeon'],'s:wheel':['Fortune Wheel','Daily spin'],'x:s1':['Season Guide','Ashfall: rules, storms and story'],
  's:seas':['Season Journey','Season milestones and shard trader'],'s:tree':['Ash Tree','Season branches'],'x:sig63':['Sigvald’s Trail','Wall markings and the last camp'],
  'x:kg518':['Ash Journal','A record of your descents'],'x:on25':['Community','Gifts, unions, build codes and raids'],net:['Party','Play online with friends'],
  's:clan':['Ash Brotherhood','Clan'],'s:tav':['Tavern','Companions'],'s:town':['Town Steward','Town development'],
  'x:codex':['Codex','Guide, recipes, bestiary and collection'],'x:rv74':['Book of Tales','Stories heard in town'],set:['Settings','Gameplay, display, audio, controls and account']
 };
 const enGroups={kar:'Character',esy:'Gear & crafting',mac:'Adventure',top:'Town & community'};
 const aliases={inv:'bag equipment çanta eşya',net:'friends social multiplayer arkadaş sosyal çevrimiçi',set:'options preferences graphics sound fps haptics ayar grafik ses titreşim',
  'x:yk42':'progression character growth gelişim karakter','x:sefer':'missions expedition sefer görev','s:forge':'smith blacksmith demirci'};
 const label=item=>{const [id,,n,d]=item,E=en[id];return E?[T16(n,E[0]),T16(d,E[1])]:[n,d];};

 const simple=()=>SET.detailedHUDAsh!==true;
 const fold=s=>String(s).toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFKD').replace(/[\u0300-\u036f]/g,'');
 const style=document.createElement('style');
 style.textContent=`
 body.ashQuiet #hud :is(#bInv,#bSk,#bPas,#bSet,#pxy,#lvS){display:none!important}
 body.ashQuiet #kmver{display:none!important}
 html body.ashQuiet:is(.hud-mob,.hud-pc) #drwb10#drwb10{
  --ash-drawer:44px;top:calc(var(--t-st) + var(--t-mt) + var(--t-mm)/2 - var(--ash-drawer)/2)!important;
  width:var(--ash-drawer)!important;height:var(--ash-drawer)!important;min-width:var(--ash-drawer)!important;min-height:var(--ash-drawer)!important;
  box-sizing:border-box!important;display:grid!important;grid-template:17px 10px / 1fr;place-content:center;place-items:center;row-gap:2px;border-radius:7px!important;
  text-align:center;padding:0!important;line-height:1!important;
 }
 html body.ashQuiet #drwb10#drwb10::before{position:absolute;inset:0!important;transform:none!important;border-radius:7px!important;pointer-events:none}
 html body.ashQuiet #drwb10#drwb10 svg{display:block;width:17px!important;height:17px!important;margin:0!important;transform:none!important;position:relative}
 #drwb10 .ashDrawerLabel{display:none}
 body.ashQuiet #drwb10 .ashDrawerLabel{display:block;font:650 9px/10px system-ui,sans-serif;text-align:center;color:#eedcb7;pointer-events:none;margin:0;position:relative}
 /* Grid buttons already have 44px targets. Their legacy absolutely positioned
    pseudo-elements otherwise cover the header and steal taps from Back. */
 html body.duz593 #panel>.ph>:is(#pClose,#pHome149)::after{pointer-events:none!important}
 #panel .ashGearIcon{display:block;width:19px;height:19px}
 html body #panel #pHome149.ashMenuHome.on{
  display:inline-flex!important;align-items:center;justify-content:center;gap:5px;order:3;
  min-width:44px!important;min-height:38px!important;padding:0 7px!important;margin:0 0 0 auto!important;
  line-height:1!important;white-space:nowrap;box-sizing:border-box;border-color:#b8975f;color:#f6dfb5;
  background:linear-gradient(#433422,#272016);touch-action:manipulation;
 }
 html body #panel #pHome149.ashMenuHome.on+#pClose{order:4;margin:0 0 0 5px!important}
 #panel #pHome149.ashMenuHome svg{flex:none;width:18px;height:18px}
 #panel #pHome149.ashMenuHome span{font-size:10px;line-height:1;font-weight:700}
 @media(max-width:390px){#panel #pHome149.ashMenuHome span{display:none}}
 .ashQuietMenu .ashMenuHeading{font-size:12px;color:#d0bb91;margin:2px 0 0}
 .ashQuietMenu .ashMenuPref{margin-top:3px}
 .ashQuietMenu{display:grid;gap:10px;margin:0 auto;padding:4px 2px 14px;width:min(100%,780px);box-sizing:border-box}
 .ashQuietMenu input,.ashQuietMenu button,.ashQuietMenu summary{touch-action:manipulation}
 .ashQuietMenu .hq26{margin:0;box-sizing:border-box;min-height:42px}
 .ashQuietGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
 .ashQuietMenu .hk26{min-height:45px;box-sizing:border-box;padding:7px 9px;overflow-wrap:anywhere}
 .ashQuietMenu .hk26>b{font-size:13px}
 .ashQuietMenu .hk26 small{font-size:11px}
 .ashQuietMenu details{border:1px solid #a788503d;background:#211c16;border-radius:5px;padding:0 8px}
 .ashQuietMenu details summary{min-height:42px;cursor:pointer;padding:12px 3px;box-sizing:border-box;color:#e5d4b3}
 .ashQuietMenu details .ashQuietGrid{padding:0 0 8px}
 #panel .ashQuietActions{margin:6px 0;border:1px solid #a788503d;background:#211c16;border-radius:5px;padding:0 8px}
 #panel .ashQuietActions summary{min-height:40px;box-sizing:border-box;padding:10px 3px;cursor:pointer;color:#e5d4b3;touch-action:manipulation}
 #panel .ashQuietActions .row{margin:0 0 6px!important}
 .ashQuietMenu .ashQuietChoice{font-size:12px;display:flex;align-items:center;gap:8px;color:#d9c7a9;min-height:44px;cursor:pointer}
 @media(max-width:620px){.ashQuietGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `;
 document.head.append(style);
 const apply=()=>document.body.classList.toggle('ashQuiet',simple());
 apply();
 const gear='<svg class="ashGearIcon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M9.5 3h5l.5 2.7 1.4.8L19 5.6l2.5 4.3-2.1 1.8v.6l2.1 1.8-2.5 4.3-2.6-.9-1.4.8-.5 2.7h-5L9 18.3l-1.4-.8-2.6.9-2.5-4.3 2.1-1.8v-.6L2.5 9.9 5 5.6l2.6.9 1.4-.8z"/><circle cx="12" cy="12" r="3"/></svg>';
 function row(item,badges){
  const [id,ic]=item,[n,d]=label(item),lock=id.startsWith('s:')&&Z!==TOWN,locked=typeof gateLocked27==='function'&&gateLocked27(id);
  return `<button type="button" class="hk26${lock||locked?' lk':''}" data-hub26="${esc(id)}"><i aria-hidden="true">${id==='set'?gear:ic}</i><b>${n}${badges[id]?`<em>${badges[id]}</em>`:''}</b><small>${d}${lock?' · <u>'+T16('Kalede','In town')+'</u>':''}</small></button>`;
 }
 const choice=()=>`<label class="ashQuietChoice"><input type="checkbox" data-ash-hud ${simple()?'':'checked'}> ${T16('Ayrıntılı HUD ve eski menü','Detailed HUD and original menu')}</label>`;
 const extras=()=>[
  ['ash:mount','♞',T16('Binek','Mount'),T16('Bin veya in','Mount or dismount')],
  ['ash:portal','⌂',T16('Kale portalı','Town portal'),T16('Kaleye dön ya da dönüş portalını kullan','Return to town or use your return portal')],
  ['ash:screen','⤢',T16('Tam ekran','Fullscreen'),T16('Ekran görünümünü değiştir','Toggle fullscreen')],
  ['ash:version','ⓘ',T16('Sürüm notları','Release notes'),T16('Sürüm ve son değişiklikler','Version and latest changes')]
 ];
 hub.html=function(){
  if(!simple())return oldHTML.apply(this,arguments)+choice();
  const q=fold(HB26.q.trim()),b=badges26(),tools=extras(),all=HUB26.flatMap(g=>g[2]).filter(([id])=>hubOk26(id));
  const pins=quick.map(id=>id==='pas'&&!all.some(x=>x[0]==='pas')?'x:yk42':id);
  const grid=L=>'<div class="ashQuietGrid">'+L.map(x=>row(x,b)).join('')+'</div>';
  const seen=new Set(),unique=L=>L.filter(([id])=>!seen.has(id)&&seen.add(id));
  let h=`<div class="ashQuietMenu"><input id="hq26" class="hq26" type="text" aria-label="${T16('Menüde ara','Search the menu')}" placeholder="${T16('Bir şey ara: eşya, görev, ses…','Find gear, quests or sound…')}" value="${esc(HB26.q)}" autocomplete="off">`;
  if(q){const results=unique([...all,...tools]).filter(x=>{const corpus=fold([x[2],x[3],...label(x),...(en[x[0]]||[]),aliases[x[0]]||''].join(' '));return q.split(/\s+/).every(word=>corpus.includes(word));});h+=results.length?grid(results):'<p>'+T16('Sonuç yok. Başka bir kelime dene.','No results. Try another word.')+'</p>';}
  else{
   h+='<p class="ashMenuHeading">'+T16('Hızlı erişim','Quick access')+'</p>';
   const shortcuts=pins.map(id=>all.find(x=>x[0]===id)).filter(Boolean);
   if(Z?.kind==='dungeon')shortcuts.push(tools.find(x=>x[0]==='ash:portal'));
   h+=grid(shortcuts);
   h+='<p class="ashMenuHeading">'+T16('Diğer menüler','More menus')+'</p>';
   for(const [key,name,items] of HUB26){
    const rest=unique(items.filter(([id])=>!pins.includes(id)&&hubOk26(id)));
    if(rest.length)h+=`<details data-ash-section="${key}"${expanded.has(key)?' open':''}><summary>${T16(name,enGroups[key]||name)}</summary>${grid(rest)}</details>`;
   }
   h+=`<details data-ash-section="tools"${expanded.has('tools')?' open':''}><summary>${T16('Kısayollar ve sürüm','Shortcuts & version')}</summary>${grid(tools.filter(x=>Z?.kind!=='dungeon'||x[0]!=='ash:portal'))}</details>`;
  }
  return h+'<details class="ashMenuPref"><summary>'+T16('HUD görünümü','HUD appearance')+'</summary>'+choice()+'</details></div>';
 };
 const open=hubOpen26;
 hubOpen26=function(id){
  if(!id.startsWith('ash:'))return open.apply(this,arguments);
  if(id==='ash:portal'){closePanel();return townPortal();}
  const selector={'ash:mount':'#bMnt','ash:screen':'#bFs','ash:version':'#kmver'}[id];
  if(selector){const button=$(selector);closePanel();return button?.click();}
 };
 hub.bind=function(b){
  if(!simple())oldBind.apply(this,arguments);
  else{
   for(const button of b.querySelectorAll('[data-hub26]'))button.onclick=()=>hubOpen26(button.dataset.hub26);
   const i=b.querySelector('#hq26');
   if(i)i.oninput=()=>{HB26.q=i.value;const pos=i.selectionStart;renderPanel();const j=$('#hq26');if(j){j.focus();try{j.setSelectionRange(pos,pos);}catch(e){}}};
  }
  for(const d of b.querySelectorAll('[data-ash-section]'))d.ontoggle=()=>{if(d.open)expanded.add(d.dataset.ashSection);else expanded.delete(d.dataset.ashSection);};
  const c=b.querySelector('[data-ash-hud]');
  if(c)c.onchange=()=>{SET.detailedHUDAsh=c.checked;saveSet();apply();renderPanel();$('#pBody [data-ash-hud]')?.focus();};
  // On the compact hub, do not summon the keyboard just by opening the menu.
  if(simple()){
   const i=b.querySelector('#hq26');
   if(i)i.onkeydown=e=>{if(e.key==='Enter'){const f=b.querySelector('[data-hub26]:not(.lk)');if(f){e.preventDefault();f.click();}}};
  }
 };
 const drawer=drwToggle10;
 drwToggle10=function(v){
  // The controller's explicit open/close path and its navigation remain untouched.
  if(v===undefined&&simple()&&MODE==='play')return hubToggle26();
  return drawer.apply(this,arguments);
 };
 const openedActions=new Set();
 function groupActions(b,selector,summary,key){
  const actions=[...b.querySelectorAll(selector)];
  if(actions.length<3||actions.some(button=>button.parentElement!==actions[0].parentElement))return;
  const r=actions[0].parentElement;
  if(r.closest('.ashQuietActions'))return;
  const d=document.createElement('details'),title=document.createElement('summary');
  d.className='ashQuietActions';d.open=openedActions.has(key);title.textContent=summary;
  r.before(d);d.append(title,r);
  d.ontoggle=()=>{if(d.open)openedActions.add(key);else openedActions.delete(key);};
 }
 const home=$('#pHome149');
 if(home){
  home.classList.add('ashMenuHome');home.type='button';
  const icon=home.querySelector('svg');icon?.setAttribute('aria-hidden','true');
  const label=document.createElement('span');home.append(label);
  home.onclick=()=>{if(MODE==='play')home33(false);else closePanel();};
 }
 function matchHome(){
  if(!home)return;
  const show=PANEL==='set'||(PANEL==='x'&&XK==='hub26');
  const label=T16('Ana Menü','Main Menu');
  home.classList.toggle('on',show);
  if(show){home.querySelector('span').textContent=label;home.setAttribute('aria-label',label);home.title=label;}
 }
 const renderMenu=renderPanel,closeMenu=closePanel;
 renderPanel=function(){
  if(PANEL==='x'&&XK==='hub26')hub.t=T16('Menü','Menu');
  const v=renderMenu.apply(this,arguments),b=$('#pBody');
  if(simple()&&b&&PANEL==='npc'&&NPCK==='smith')
   groupActions(b,'[data-salvr]',T16('Nadirliğe göre toplu söküm','Bulk salvage by rarity'),'salvage');
  const back=$('#pBack26');
  if(back){const prior=NAV26[NAV26.length-1],menu=prior?.p==='x'&&prior.x==='hub26';
   const text=menu?T16('Oyun menüsüne dön','Back to game menu'):T16('Geri','Back');
   back.setAttribute('aria-label',text);back.title=text+' (Backspace)';}
  matchHome();return v;
 };
 closePanel=function(){const out=closeMenu.apply(this,arguments);matchHome();return out;};
}
