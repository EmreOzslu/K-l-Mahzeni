/* One game menu; links dispatch to the existing panels and actions. */
{
 const hub=XP.hub26,oldHTML=hub.html,oldBind=hub.bind;
 const quick=['inv','skills','pas','s:board','net','set'];
 const expanded=new Set();
 const simple=()=>SET.detailedHUDAsh!==true;
 const fold=s=>String(s).toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFKD').replace(/[\u0300-\u036f]/g,'');
 const style=document.createElement('style');
 style.textContent=`
 body.ashQuiet #hud :is(#bInv,#bSk,#bPas,#bSet,#pxy,#lvS){display:none!important}
 body.ashQuiet #kmver{display:none!important}
 body.ashQuiet #hud:not(.hide)~#kmBrorestRoster{display:none!important}
 body.ashQuiet :is(#panel.hide #kmBrorestRoster, #pBody:not(:has(.ashQuietSocial)) #kmBrorestRoster){display:none!important}
 html body.ashQuiet #drwb10#drwb10{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important}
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
 #ashQuietRoster #kmBrorestRoster{display:block!important;position:static!important;width:auto!important;margin:0 0 8px;z-index:auto!important}
 #ashQuietRoster #kmBrorestPlayers{position:static!important;width:min(100%,320px)!important;margin:0 0 6px}
 #ashQuietRoster #kmBrorestToggle{width:110px!important}
 @media(max-width:620px){.ashQuietGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `;
 document.head.append(style);
 const apply=()=>document.body.classList.toggle('ashQuiet',simple());
 apply();
 function row(item,badges){
  const [id,ic,n,d]=item,lock=id.startsWith('s:')&&Z!==TOWN,locked=typeof gateLocked27==='function'&&gateLocked27(id);
  return `<button type="button" class="hk26${lock||locked?' lk':''}" data-hub26="${esc(id)}"><i aria-hidden="true">${ic}</i><b>${n}${badges[id]?`<em>${badges[id]}</em>`:''}</b><small>${d}${lock?' · <u>Kalede</u>':''}</small></button>`;
 }
 const choice=()=>`<label class="ashQuietChoice"><input type="checkbox" data-ash-hud ${simple()?'':'checked'}> ${T16('Ayrıntılı HUD ve eski menü','Detailed HUD and original menu')}</label>`;
 const extras=[
  ['ash:mount','♞',T16('Binek','Mount'),T16('Bin veya in','Mount or dismount')],
  ['ash:portal','⌂',T16('Kale portalı','Town portal'),T16('Kaleye dön ya da dönüş portalını kullan','Return to town or use your return portal')],
  ['ash:screen','⤢',T16('Tam ekran','Fullscreen'),T16('Ekran görünümünü değiştir','Toggle fullscreen')],
  ['ash:version','ⓘ',T16('Sürüm notları','Release notes'),T16('Sürüm ve son değişiklikler','Version and latest changes')]
 ];
 hub.html=function(){
  if(!simple())return oldHTML.apply(this,arguments)+choice();
  const q=fold(HB26.q.trim()),b=badges26(),all=HUB26.flatMap(g=>g[2]).filter(([id])=>hubOk26(id));
  const grid=L=>'<div class="ashQuietGrid">'+L.map(x=>row(x,b)).join('')+'</div>';
  const seen=new Set(),unique=L=>L.filter(([id])=>!seen.has(id)&&seen.add(id));
  let h=`<div class="ashQuietMenu"><input id="hq26" class="hq26" type="text" aria-label="${T16('Menüde ara','Search the menu')}" placeholder="${T16('Bir şey ara: eşya, görev, ses…','Find gear, quests or sound…')}" value="${esc(HB26.q)}" autocomplete="off">`;
  if(q){const results=unique([...all,...extras]).filter(x=>fold(x[2]+' '+x[3]).includes(q));h+=results.length?grid(results):'<p>'+T16('Sonuç yok. Başka bir kelime dene.','No results. Try another word.')+'</p>';}
  else{
   h+=grid(quick.map(id=>all.find(x=>x[0]===id)).filter(Boolean));
   for(const [key,name,items] of HUB26){
    const rest=unique(items.filter(([id])=>!quick.includes(id)&&hubOk26(id)));
    if(rest.length)h+=`<details data-ash-section="${key}"${expanded.has(key)?' open':''}><summary>${name}</summary>${grid(rest)}</details>`;
   }
   h+=`<details data-ash-section="tools"${expanded.has('tools')?' open':''}><summary>${T16('Diğer işlemler','Other actions')}</summary>${grid(extras)}</details>`;
  }
  return h+choice()+'</div>';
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
 const renderMenu=renderPanel,closeMenu=closePanel;
 const roster=()=>$('#kmBrorestRoster');
 renderPanel=function(){
  const social=roster();
  // Preserve the same roster, connection and state when a subpanel refreshes.
  if(social?.parentElement?.id==='ashQuietRoster')document.body.append(social);
  const v=renderMenu.apply(this,arguments),b=$('#pBody');
  if(simple()&&b){
   if(PANEL==='npc'&&NPCK==='smith')groupActions(b,'[data-salvr]',T16('Nadirliğe göre toplu söküm','Bulk salvage by rarity'),'salvage');
  }
  if(simple()&&PANEL==='net'&&social&&b){
   const holder=document.createElement('div');holder.id='ashQuietRoster';holder.className='ashQuietSocial';
   b.prepend(holder);holder.append(social);
  }
  return v;
 };
 closePanel=function(){
  const s=roster();if(s?.parentElement?.id==='ashQuietRoster')document.body.append(s);
  return closeMenu.apply(this,arguments);
 };
}
