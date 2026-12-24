/* 530 · Read-only equipment discovery at the actual town smith. No rolls, equipment or inventory writes. */
const SMITH530=(()=>{
 const cls=['sovalye','cadi'],slot=['weapon','armor','helm','legs','boots'],pageSize=15;
 const ready=new Set([
  'sovalye-armor-100-4','sovalye-weapon-50-0','sovalye-helm-60-0','sovalye-armor-40-2','sovalye-helm-80-4',
  'sovalye-weapon-60-2','sovalye-armor-80-3','sovalye-armor-20-0','sovalye-helm-30-0','sovalye-weapon-70-0',
  'cadi-orvek-helm-100','cadi-velk-weapon-100','cadi-ulve-helm-10','cadi-orvek-armor-50','cadi-keld-helm-70',
  'cadi-ymra-weapon-70','cadi-velk-armor-80','cadi-ymra-helm-60','cadi-ulve-helm-20','cadi-orvek-armor-40'
 ]);
 const tr=(a,b)=>T16(a,b),heading=()=>tr('Ekipman Kataloğu','Equipment Catalogue');
 const slotName=s=>({weapon:tr('Silah','Weapons'),armor:tr('Zırh','Armor'),helm:tr('Miğfer ve başlık','Helms and headwear'),legs:tr('Dizlik ve tozluk','Greaves and leggings'),boots:tr('Çizme','Boots')})[s];
 const name=c=>CLASSES[c].n;
 // The real model catalogues own frozen, primitive metadata. Keep only
 // these immutable selectors; a replacement or mutable source uses the old
 // per-call path. Geometry and previews never enter this cache.
 const groups530=new WeakMap();
 function source530(c){
  if(typeof KMEQUIP200==='undefined'||typeof KMEQUIP200.list!=='function')return [];
  const all=KMEQUIP200.list(c);return Array.isArray(all)?all:[];
 }
 const usable530=x=>x&&typeof x.id==='string'&&slot.includes(x.kind)&&Number.isInteger(x.tier);
 function live(c){return c==='sovalye'?OCAK451.designs:CADI452.registry;}
 const liveRow530=(q,c)=>({id:q.id,name:q.name,rank:q.level||q.il,f:q.f,view:`old-${c}-${q.slot}-${q.level||q.il}-${q.f}`,master:ready.has(q.id)});
 const modelRow530=q=>({id:q.id,name:q.name,rank:q.tier});
 function sort530(rows,locale,mix){return rows.sort((a,b)=>mix*(a.rank-b.rank)||a.name.localeCompare(b.name,locale)||a.id.localeCompare(b.id));}
 function immutable530(row,keys){
  if(!row||typeof row!=='object'||!Object.isFrozen(row))return false;
  for(const k of keys){
   const d=Object.getOwnPropertyDescriptor(row,k);
   // Absent optional values are fine, but not inherited/accessor or nested
   // mutable metadata masquerading as an immutable descriptor.
   if(!d){if(k in row)return false;continue;}
   if(!('value' in d)||(d.value!==null&&typeof d.value==='object')||typeof d.value==='function')return false;
  }
  return true;
 }
 function index530(all,c,isLive){
  if(!cls.includes(c)||!Array.isArray(all))return null;
  const key=(isLive?'live':'prototype')+c;
  let byMode=groups530.get(all);
  if(byMode&&byMode.has(key))return byMode.get(key);
  if(!Object.isFrozen(all))return null;
  if(!byMode){byMode=new Map();groups530.set(all,byMode);}
  const keys=isLive?['id','name','slot','level','il','f']:['id','name','kind','tier'];
  // Inspect only own occupied entries; inherited/accessor values and
  // writable metadata use the old path. Build the selector once, but
  // defer projections for unvisited slots until the panel needs them.
  const bySlot=new Map();let count=0;
  for(let i=0;i<all.length;i++){
   const d=Object.getOwnPropertyDescriptor(all,i);
   if(!d){if(i in all){byMode.set(key,null);return null;}continue;}
   if(!('value' in d)||!immutable530(d.value,keys)){byMode.set(key,null);return null;}
   const q=d.value;if(!isLive&&!usable530(q))continue;
   const sl=isLive?q.slot:q.kind;
   if(typeof sl!=='string'||typeof q.id!=='string'||typeof q.name!=='string'){byMode.set(key,null);return null;}
   let group=bySlot.get(sl);if(!group){group={source:[],rows:null,orders:new Map()};bySlot.set(sl,group);}
   group.source.push(q);
   count++;
  }
  const index={bySlot,count};byMode.set(key,index);return index;
 }
 function modelCount530(c){
  const all=source530(c),index=index530(all,c,false);
  return index?index.count:all.filter(usable530).length;
 }
 function selectRows530(c,s,tab,descending){
  const isLive=tab==='live',all=isLive?live(c):source530(c),locale=tr('tr','en'),mix=descending?-1:1;
  const index=index530(all,c,isLive);
  if(!index){
   const rows=isLive?all.filter(q=>q.slot===s).map(q=>liveRow530(q,c)):
    all.filter(usable530).filter(q=>q.kind===s).map(modelRow530);
   return sort530(rows,locale,mix);
  }
  const group=index.bySlot.get(s);if(!group)return [];
  if(!group.rows)group.rows=Object.freeze(group.source.map(q=>Object.freeze(isLive?liveRow530(q,c):modelRow530(q))));
  const key=locale+':'+mix;
  if(!group.orders.has(key))group.orders.set(key,Object.freeze(sort530(group.rows.slice(),locale,mix)));
  return group.orders.get(key);
 }
 // Keep the public selector's fresh mutable objects. The panel only reads
 // the private rows, so page changes need neither clones nor projections.
 function items(c,s,tab,descending){const rows=selectRows530(c,s,tab,descending);return Object.isFrozen(rows)?rows.map(r=>({...r})):rows;}
 const choose=(keys,current,label)=>keys.map(k=>`<option value="${esc(k)}"${k===current?' selected':''}>${esc(label(k))}</option>`).join('');
 const css=`
 #rcO .smith530{width:min(690px,94vw);box-sizing:border-box;max-height:min(86vh,760px);min-width:0;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;text-align:left}
 #rcO .smith530 h2{margin:0;font-size:clamp(19px,3vw,28px)}
 #rcO .smith530 .summary530{margin:5px 0 9px;color:#c5bcab;font:400 12px/1.45 system-ui,sans-serif}
 #rcO .smith530 .bar530{position:sticky;top:0;z-index:2;background:#191611;display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
 #rcO .smith530 .bar530 .x14{position:static!important;flex:none;width:40px;height:40px}
 #rcO .smith530 .filters530{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(138px,100%),1fr));gap:6px;margin:5px 0 8px}
 #rcO .smith530 label{display:grid;gap:3px;min-width:0;color:#dcc7a3;font:600 11px/1.3 system-ui,sans-serif}
 #rcO .smith530 select{width:100%;min-height:40px;padding:4px 6px;background:#24201b;color:#efdaba;border:1px solid #82704c;font:500 13px system-ui,sans-serif}
 #rcO .smith530 .rows530{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(165px,100%),1fr));gap:5px}
 #rcO .smith530 .tile530{display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-width:0;min-height:46px;padding:6px 8px;border:1px solid #6f5e41;background:#24201b;color:#ead9be;text-align:left;overflow-wrap:anywhere;font:600 12px/1.3 system-ui,sans-serif}
 #rcO .smith530 .title541{display:flex;align-items:center;gap:6px;min-width:0}
 #rcO .smith530 .title541 .gear541{width:21px;height:21px;flex:none}
 #rcO .smith530 .tile530 small,#rcO .smith530 .foot530 output{font:500 11px/1.25 system-ui,sans-serif;color:#ccbb9a}
 #rcO .smith530 button[aria-pressed="true"]{border-color:#64d4bc}
 #rcO .smith530 .preview530{display:block;margin:7px 0 9px;min-height:clamp(115px,31vh,300px);position:relative;overflow:hidden;background:#131617;border:1px solid #6b5b3f}
 #rcO .smith530 .preview530:empty{display:none}
 #rcO .smith530 .preview530 canvas{display:block;max-width:100%;max-height:42vh}
 #rcO .smith530 .foot530{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-top:7px}
 #rcO .smith530 .btn{min-height:40px}
 @media(max-height:450px){#rcO .smith530{max-height:calc(100dvh - 14px);padding:9px 10px!important}}
 `;
 let disposePreview=null,observer=null;
 function clean(){try{disposePreview?.();}catch(e){}disposePreview=null;observer?.disconnect();observer=null;}
 function open(trigger){
  clean();
  if(!document.getElementById('smithStyle530')){const s=document.createElement('style');s.id='smithStyle530';s.textContent=css;document.head.append(s);}
  let c=cls.includes(P?.cls)?P.cls:cls[0],s='weapon',tab=modelCount530(c)?'prototype':'live',desc=false,page=0,draw=0;
  const labels={prototype:tr('Yeni 3B modeller','New 3D models'),live:tr('Oyundaki görsel işçilikler','In-game equipment finishes')};
  const modes=['prototype','live'];
  const o=modal(`<section class="rcw smith530" role="dialog" aria-modal="true" aria-labelledby="smithTitle530">
   <div class="bar530"><h2 id="smithTitle530">${heading()}</h2><button type="button" class="btn" aria-label="${tr('Kapat','Close')}" data-s530="close">${tr('Kapat','Close')}</button></div>
   <p class="summary530"></p><div class="filters530">
   <label>${tr('Sınıf','Class')}<select data-s530="class">${choose(cls,c,name)}</select></label>
   <label>${tr('Yuva','Slot')}<select data-s530="slot">${choose(slot,s,slotName)}</select></label>
   <label>${tr('Koleksiyon','Collection')}<select data-s530="tab">${choose(modes,tab,k=>labels[k])}</select></label>
   <label>${tr('Sıralama','Sort')}<select data-s530="sort"><option value="up">${tr('Düşükten yükseğe','Low to high')}</option><option value="down">${tr('Yüksekten düşüğe','High to low')}</option></select></label></div>
   <p class="summary530 status530" role="status"></p><div class="preview530" aria-live="polite"></div><div class="rows530"></div>
   <div class="foot530"><button type="button" class="btn" data-s530="prev">${tr('‹ Önceki','‹ Previous')}</button><output aria-live="polite"></output><button type="button" class="btn" data-s530="next">${tr('Sonraki ›','Next ›')}</button></div>
   </section>`);
  const box=o.querySelector('.smith530'),main=box.querySelector('.rows530'),host=box.querySelector('.preview530'),status=box.querySelector('.status530');
  const ctl=k=>box.querySelector('[data-s530="'+k+'"]');
  const closeX=box.querySelector('.x14');
  if(closeX){ctl('close').style.display='none';closeX.setAttribute('aria-label',tr('Kapat','Close'));box.querySelector('.bar530').append(closeX);}

  const resetPreview=()=>{draw++;try{disposePreview?.();}catch(e){}disposePreview=null;host.replaceChildren();status.textContent='';};
  function paint(){
   resetPreview();
   if(tab==='live'&&(s==='legs'||s==='boots'))s='armor';
   const slots=ctl('slot');slots.value=s;
   for(const op of slots.options)op.disabled=tab==='live'&&(op.value==='legs'||op.value==='boots');
   const rows=selectRows530(c,s,tab,desc),pages=Math.max(1,Math.ceil(rows.length/pageSize));
   page=Math.min(page,pages-1);
   box.querySelector('.summary530').textContent=tab==='live'?
    tr('İşçilik ayrı bir ganimet değildir: uygun eşya kuşanıldığında görünür. Gerçek nadirliği, Beş Emanet’i ve uyumlu silah görünümlerini Çanta’daki ilgili eşyanın kartından incele.','A finish is not extra loot: it appears on compatible equipped gear. Check the item card in Inventory for actual rarity, the Five Relics, and compatible weapon appearances.'):
    tr('Kademe, modelin tasarım seviyesidir. Önizleme kuşandırmaz. Uyumlu silah ve başlık görünümleri ile vücuda uyarlanan zırh işçiliği, Çanta’daki kuşanılmış eşya kartından denenir.','Tier ranks the design. Previewing does not equip it. Compatible weapon and headwear appearances and fitted armor finishes are tried from the equipped item card in the Bag.');
   const rank=tab==='live'?tr('Eşya seviyesi','Item level'):tr('Tasarım kademesi','Design tier');
   main.innerHTML=rows.slice(page*pageSize,(page+1)*pageSize).map(r=>{
    const icon=typeof KMI541==='undefined'?'':KMI541.pick(r,c,'',s);
    const text=`<span class="title541">${icon}${esc(r.name)}</span><small>${rank} ${r.rank}${r.master?' · '+tr('Özel 3B işçilik','Signature 3D finish'):''}</small>`;
    const view=r.view||r.id;
    const can=typeof KMEQUIP200!=='undefined'&&typeof KMEQUIP200.show==='function'&&
      (tab==='prototype'||KMEQUIP200.canShow?.(view)===true);
    return !can?`<div class="tile530">${text}</div>`:
      `<button type="button" class="tile530" data-model530="${esc(view)}" aria-pressed="false">${text}</button>`;
   }).join('');
   if(!rows.length)main.innerHTML='<p>'+tr('Bu koleksiyonda gösterilecek model yok.','No model to show in this collection.')+'</p>';
   box.querySelector('output').textContent=tr(`${rows.length} tasarım · Sayfa ${page+1}/${pages}`,`${rows.length} designs · Page ${page+1}/${pages}`);
   ctl('prev').disabled=page<=0;ctl('next').disabled=page>=pages-1;
  }
  for(const k of ['class','slot','tab','sort'])ctl(k).onchange=e=>{const v=e.currentTarget.value;if(k==='class')c=v;if(k==='slot')s=v;if(k==='tab')tab=v;if(k==='sort')desc=v==='down';page=0;paint();};
  ctl('prev').onclick=()=>{if(page>0){page--;paint();}};
  ctl('next').onclick=()=>{page++;paint();};
  ctl('close').onclick=()=>modalClose();
  main.onclick=async e=>{
   const b=e.target.closest('[data-model530]');if(!b)return;
   resetPreview();const active=draw;
   main.querySelectorAll('[data-model530]').forEach(q=>q.setAttribute('aria-pressed',String(q===b)));
   status.textContent=b.querySelector('span').textContent;
   const stage=document.createElement('div');host.append(stage);host.scrollIntoView({block:'nearest'});
   try{
    const ret=await KMEQUIP200.show(b.dataset.model530,stage);
    const dis=typeof ret==='function'?ret:typeof ret?.dispose==='function'?()=>ret.dispose():null;
    if(active!==draw||!stage.isConnected){dis?.();return;}disposePreview=dis;
   }catch(e){if(active===draw&&stage.isConnected){host.replaceChildren();status.textContent=tr('3B önizleme açılamadı.','Could not open the 3D preview.');}}
  };
  observer=new MutationObserver(()=>{if(o.classList.contains('hide')||!box.isConnected){resetPreview();clean();if(trigger?.isConnected)trigger.focus({preventScroll:true});}});
  observer.observe(o,{attributes:true,attributeFilter:['class'],childList:true});
  paint();(closeX||ctl('close')).focus({preventScroll:true});
 }
 return {open,items,heading};
})();
{
 const prev=renderPanel;
 renderPanel=function(){
  const result=prev.apply(this,arguments);
  if(PANEL==='npc'&&NPCK==='smith'){
   const body=$('#pBody');
   if(body&&!body.querySelector('[data-smith530]')){
    const b=document.createElement('button');b.type='button';b.className='btn';b.dataset.smith530='1';
    b.style.cssText='min-height:42px;margin-bottom:8px';b.textContent=SMITH530.heading();
    b.onclick=()=>SMITH530.open(b);body.prepend(b);
   }
  }
  return result;
 };
}
