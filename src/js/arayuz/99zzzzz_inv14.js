/* ================= K4a · Envanter sadeleşmesi (E6 P2 P3 P4 I20 I29) =================
   Görünür düğme ≤ 6: köşede ikonlu eylemler (ϟ akıllı kuşan · ¤ gereksizi sat · ⚒ sök · ⌕ tanımla) + ⚙ menüsü (filtre, sıralama, toplu satış).
   Düğmeler yeniden yaratılmaz, mevcut öğeler taşınır (onclick korunur). Eylem sonrası 5 sn "Geri al". Panel açıkken HUD (beceri çubuğu hariç) %50 soluk. */
const INV14={snap:null,tm:0,filterOpen:false};
function snap14(){return{inv:P.inv.slice(),eq:Object.assign({},P.eq),gold:P.gold,cur:Object.assign({},P.cur),mats:Object.assign({},P.mats),ch:(P.charms||[]).slice()};}
function undo14(s){P.inv.length=0;for(const it of s.inv)P.inv.push(it);for(const k in P.eq)delete P.eq[k];Object.assign(P.eq,s.eq);P.gold=s.gold;for(const k in P.cur)delete P.cur[k];Object.assign(P.cur,s.cur);for(const k in P.mats)delete P.mats[k];Object.assign(P.mats,s.mats);if(P.charms){P.charms.length=0;for(const c of s.ch)P.charms.push(c);}
 try{calcStats();}catch(e){}try{renderPanel();}catch(e){}}
function undoBar14(){let d=document.getElementById('undo14');if(!d){d=document.createElement('div');d.id='undo14';d.innerHTML='<span>Eylem yapıldı</span><button type="button">↶ Geri al</button>';document.body.appendChild(d);d.querySelector('button').onclick=()=>{const s=INV14.snap;INV14.snap=null;d.classList.remove('on');if(s)undo14(s);};}
 d.classList.add('on');clearTimeout(INV14.tm);INV14.tm=setTimeout(()=>{d.classList.remove('on');INV14.snap=null;},5000);}
const IC14={smart:['ϟ','Akıllı kuşan','Smart equip'],junk:['¤','Gereksizi sat','Sell junk'],salv:['⚒','Sök (normal+büyülü)','Salvage normal and magic items'],id:['⌕','Tümünü tanımla','Identify all']};
{const _rp=renderPanel;renderPanel=function(){
 const active=PANEL==='inv'&&INV14.filterOpen?document.activeElement:null;
 const key=active?.closest('#invFilters14')?(active.hasAttribute('data-bf')?'data-bf':active.hasAttribute('data-bs')?'data-bs':null):null;
 const value=key?active.getAttribute(key):null;
 const r=_rp.apply(this,arguments);try{document.body.classList.toggle('pan14',!!PANEL);
 if(PANEL!=='inv'){INV14.filterOpen=false;return r;}const b=$('#pBody');if(!b||b.querySelector('.bar14'))return r;
 const bar=document.createElement('div');bar.className='bar14';const menu=document.createElement('div');menu.className='menu14';menu.id='invFilters14';
 const bx=b.querySelector('.bagx'),pick=(sel)=>b.querySelector(sel);
 const captions={smart:T16('Kuşan','Equip'),junk:T16('Sat','Sell'),salv:T16('Sök','Salvage'),id:T16('Tanı','Identify')};
 const pri={smart:pick('[data-bulk="smart"]'),junk:pick('[data-bulk="junk"]'),id:pick('[data-bulk="id"]'),salv:pick('[data-bx="salv"]')};
 for(const k of['smart','junk','salv','id']){const e=pri[k];if(!e)continue;e.className='ib14';e.dataset.caption=captions[k];
  if(k==='id')e.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg>';
  else e.textContent=IC14[k][0];
  e.title=T16(IC14[k][1],IC14[k][2]);e.setAttribute('aria-label',e.title);bar.appendChild(e);}
 const gear=document.createElement('button');gear.type='button';gear.className='ib14 g14';gear.textContent='⚙';gear.title=T16('Filtre, sıralama, toplu satış','Filter, sort and bulk sell');gear.setAttribute('aria-label',T16('Filtre ve sıralama','Filter and sort'));gear.setAttribute('aria-controls',menu.id);bar.appendChild(gear);
 if(bx){for(const e of bx.querySelectorAll('[data-bx]'))if(e!==pri.salv)e.remove();menu.appendChild(bx);}
 const rest=[...b.querySelectorAll('[data-bulk]')].filter(e=>!e.classList.contains('ib14'));if(rest.length){const rw=document.createElement('div');rw.className='bgxs';rw.innerHTML='<small>'+T16('Toplu','Bulk actions')+'</small>';for(const e of rest){e.className='tg act';rw.appendChild(e);}menu.appendChild(rw);}
 for(const e of b.querySelectorAll('.bagx .tg.act'))e.remove();
 const old=[...b.querySelectorAll('.row')].find(x=>!x.children.length&&!x.textContent.trim());if(old)old.remove();
 gear.dataset.caption=T16('Filtre','Filter');const syncFilter=()=>{const on=INV14.filterOpen;menu.classList.toggle('on',on);gear.classList.toggle('on',on);gear.setAttribute('aria-expanded',String(on));};
 syncFilter();gear.onclick=()=>{INV14.filterOpen=!INV14.filterOpen;syncFilter();};
 b.insertAdjacentElement('afterbegin',bar);
 const host=b.querySelector('.bagw')||b;host.insertBefore(menu,host.querySelector('.bag5')||null);
 for(const button of menu.querySelectorAll('[data-bf],[data-bs]')){
  button.setAttribute('aria-pressed',String(button.classList.contains('on')));
  if(key&&button.getAttribute(key)===value)button.focus({preventScroll:true});
 }
 const isA=ev=>ev.target.closest&&ev.target.closest('.ib14')&&!ev.target.closest('.g14');bar.addEventListener('click',ev=>{if(isA(ev))INV14.snap=snap14();},true);bar.addEventListener('click',ev=>{if(isA(ev))undoBar14();});}catch(e){console.warn('inv14',e);}return r;};}
{const _cp=closePanel;closePanel=function(){INV14.filterOpen=false;document.body.classList.remove('pan14');return _cp.apply(this,arguments);};}
