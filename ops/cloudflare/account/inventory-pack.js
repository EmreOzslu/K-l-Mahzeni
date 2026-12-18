// Preserve the game's original nodes and handlers, including ring choice, bulk undo and armory slots.
const ashPack=(()=>{
 const paths={
  tools:'M3 6H21V20H3ZM8 6V3H16V6M3 11H10V14H14V11H21',
  all:'M7 7V5Q12 1 17 5V7M5 7H19L21 12V21H3V12ZM3 11L12 15L21 11M10 14V17H14V14',
  gear:'M8 3L3 6L1 11L6 13L7 10V20L12 22L17 20V10L18 13L23 11L21 6L16 3Q12 10 8 3ZM7 10L12 14L17 10M12 14V21',
  jew:'M6 6L9 2H15L18 6L12 11ZM6 6H18M8 9A7 7 0 1 0 16 9M9 12A4 4 0 1 0 15 12',
  gem:'M12 1L21 8L17 19L12 23L7 19L3 8ZM3 8L12 11L21 8M12 11V23M8 9L12 1L16 9',
  charm:'M4 2Q5 9 12 10Q19 9 20 2M12 9L18 15L12 22L6 15ZM12 13V17M10 15H14',
  stats:'M3 21V13H7V21ZM10 21V8H14V21ZM17 21V3H21V21Z',
  filter:'M2 5H8M12 5H22M2 12H15M19 12H22M2 19H5M9 19H22M8 3H12V7H8ZM15 10H19V14H15ZM5 17H9V21H5Z',
  sort:'M6 3V21M2 17L6 21L10 17M12 5H22M12 11H20M12 17H17',
  quick:'M12 2L21 6L19 15L12 22L5 15L3 6ZM8 13L12 9L16 13M12 9V17',
  scroll:'M5 5Q5 2 8 2H20Q23 3 21 7H17M18 4L15 19Q14 22 11 22H4Q1 22 2 18H12Q11 21 14 21M6 4L4 18M8 8H14M7 12H13',
  ember:'M12 2C14 9 5 9 8 14L4 11Q1 20 12 22Q23 19 19 9L16 13Q18 7 12 2ZM12 13Q6 20 12 22Q18 20 12 13Z'
 };
 const glyph=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
 function el(tag,cls,text){const x=document.createElement(tag);x.className=cls;if(text!=null)x.textContent=text;return x;}
 function label(b,icon,name){
  b.title=name;b.setAttribute('aria-label',name);b.innerHTML=glyph(icon);b.append(el('span','apText',name));
 }
 let owner,tab,scroll=0;
 function mount(root,doll,bag,tip,list,bar,menu){
  const body=root.parentElement,arm=body.querySelector('.arm15'),search=body.querySelector('.sr120');
  const tabs=bag.querySelector('.bt5'),cap=bag.querySelector('.cap5'),box=doll.querySelector('.ashVault');
  const stats=doll.querySelector('.st5'),charms=doll.querySelector('.chr');
  const smart=bar?.querySelector('[data-bulk="smart"]'),sort=bar?.querySelector('[data-bulk="sort"]'),gear=bar?.querySelector('.g14'),more=bar?.querySelector('.more615');
  if(!box||!tabs||!arm||!search||!cap||!stats||!charms||!smart||!sort||!gear||!more||!menu)return;
  const title=document.getElementById('pTitle'),wallet=document.getElementById('pTabs');
  const name=el('span','apName',P.name||CLASSES[P.cls].n);
  name.append(el('small','',CLASSES[P.cls].n));
  title.replaceChildren(el('span','apLevel',P.lvl),name);
  for(const [path,value,n] of [['scroll',P.cur.wis,CURR.wis.n],['ember',P.mats.kor,MATS.kor?.n]]){
   if(!n)continue;
   const badge=el('span','apMoney');badge.title=n;badge.setAttribute('aria-label',n+' '+(value||0));
   badge.innerHTML=glyph(path);badge.append(String(value||0));wallet.append(badge);
  }
  const foot=el('div','apFeet'),toggle=el('button','apStats');toggle.type='button';
  label(toggle,'stats',T16('Nitelikler','Attributes'));toggle.setAttribute('aria-expanded','false');
  toggle.onclick=()=>{
   const open=doll.classList.toggle('apShowStats');toggle.setAttribute('aria-expanded',String(open));
   if(open)stats.scrollTop=0;
  };
  foot.append(arm,charms,toggle);doll.append(foot);
  const top=el('div','apTop'),rail=el('div','apRail');
  const names={all:T16('Çanta','Bag'),gear:T16('Ekipman','Gear'),jew:T16('Takı','Jewels'),gem:T16('Taş','Gems'),charm:T16('Tılsım','Charms')};
  for(const b of tabs.querySelectorAll('[data-itab]')){
   const k=b.dataset.itab;label(b,k,names[k]);rail.append(b);
   b.addEventListener('click',()=>{SEL=null;if(menu.classList.contains('on'))gear.click();},true);
  }
  const heading=bag.querySelector('.invHead615');heading.textContent=names[ITAB];
  top.append(heading,search,cap);tabs.remove();
  label(sort,'sort',T16('Sırala','Sort'));label(gear,'filter',T16('Filtre','Filters'));
  label(smart,'quick',T16('Akıllı kuşan','Auto-equip'));
  // Keep the original action nodes in bar14 for its capture/undo handlers.
  // An explicit button replaces details so no saved expanded flag can reopen it.
  const summary=more.querySelector('summary'),tools=el('button','apTools');
  tools.type='button';label(tools,'tools',T16('İşlem','Tools'));
  tools.setAttribute('aria-controls','ashBulkSheet');
  tools.setAttribute('aria-label',T16('Toplu işlemler ve malzemeler','Bulk actions and materials'));
  const drawer=el('section','apDrawer'),shade=el('button','apShade');
  drawer.id='ashBulkSheet';drawer.hidden=true;
  shade.type='button';shade.hidden=true;shade.tabIndex=-1;
  shade.setAttribute('aria-label',T16('Alt menüyü kapat','Dismiss menu'));
  for(const b of more.querySelectorAll('.ib14'))b.textContent=b.title||b.dataset.caption;
  while(summary.nextSibling)drawer.append(summary.nextSibling);
  more.remove();
  // Keep sales separate from filtering, with the existing handlers and safeguards.
  const sales=menu.querySelector(':scope > .bgxs');
  if(sales)drawer.append(sales);
  function sync(){
   tools.setAttribute('aria-expanded',String(!drawer.hidden));
   shade.hidden=drawer.hidden&&!menu.classList.contains('on');
  }
  function dismiss(){
   if(!drawer.hidden){drawer.hidden=true;tools.focus({preventScroll:true});}
   else if(menu.classList.contains('on')){gear.click();gear.focus({preventScroll:true});}
   sync();
  }
  function header(sheet,text){
   const h=el('div','apSheetHead'),x=el('button','apSheetClose','×');
   x.type='button';x.setAttribute('aria-label',T16('Kapat','Close'));
   x.onclick=dismiss;h.append(el('strong','',text),x);sheet.prepend(h);
  }
  header(drawer,T16('Toplu işlemler','Bulk actions'));
  header(menu,T16('Filtre ve sıralama','Filter and sort'));
  shade.onclick=dismiss;
  tools.onclick=()=>{
   if(menu.classList.contains('on'))gear.click();
   drawer.hidden=!drawer.hidden;
   if(!drawer.hidden)drawer.scrollTop=0;
   sync();
  };
  const nativeFilter=gear.onclick;
  gear.onclick=()=>{
   drawer.hidden=true;nativeFilter.call(gear);
   if(menu.classList.contains('on'))menu.scrollTop=0;
   sync();
  };
  drawer.addEventListener('click',ev=>{
   if(ev.target.closest('[data-bulk],[data-bx]')){drawer.hidden=true;sync();}
  });
  bar.append(sort,gear,tools,smart,drawer);
  root.append(shade);sync();
  bag.append(top,list,rail,bar,menu);
  if(SEL&&!tip.querySelector('.tip0')){
   tip.classList.add('apPicked');
   if(!tip.querySelector('.x593')){
    const close=el('button','x593','×');close.type='button';
    close.setAttribute('aria-label',T16('Ayrıntıyı kapat','Close details'));tip.prepend(close);
   }
  }
  root.classList.add('ashPack');
  if(P!==owner||tab!==ITAB)scroll=0;
  owner=P;tab=ITAB;
  list.scrollTop=scroll;
  list.addEventListener('scroll',()=>{if(list.isConnected)scroll=list.scrollTop;},{passive:true});
 }
 function dismiss(){
  const shade=document.querySelector('#pBody .ashPack .apShade:not([hidden])');
  if(!shade)return false;
  shade.click();return true;
 }
 return {mount,dismiss};
})();
