/* 615 · Envanter: kuşanılanlar, çanta ve karşılaştırma; seyrek işlemler tek açılır bölümde. */
(()=>{
 const style=document.createElement('style');
 style.textContent=`
 #panel #pBody .inv615 .invHead615{margin:0 0 6px;padding:3px 1px;color:#e6cc9d;font:650 13px/1.25 var(--ft76),Cinzel,serif;letter-spacing:.04em}
 #panel #pBody .inv615 .bag5>.ic5.e:not(button){display:none!important}
 #panel #pBody .inv615 .bagEmpty615{padding:12px 8px;color:#c9b89e;line-height:1.3}
 #panel #pBody .inv615 .bagw>.actions615{display:flex;flex-wrap:wrap;justify-content:flex-start!important;gap:6px}
 #panel #pBody .more615{margin:7px 0 0;border:1px solid #79604277;border-radius:5px;padding:0 7px;min-width:0}
 #panel #pBody .more615 summary{cursor:pointer;color:#e1c69d;min-height:38px;align-content:center;font-size:12px}
 #panel #pBody .more615 summary:focus-visible{outline:2px solid #e1c69d;outline-offset:2px}
 #panel #pBody .more615>.row{justify-content:flex-start;gap:6px;padding-bottom:7px}
 #panel #pBody .inv615 .tip .ashGearCmp{margin-top:3px}
 #panel #pBody>.bar14.compact615{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px}
 #panel #pBody>.bar14.compact615>.more615{margin:0}
 #panel #pBody>.bar14.compact615 .sort615{min-height:42px}
 #panel #pBody>.bar14.compact615>.more615 .row .ib14{flex:0 0 auto}
 #panel #pBody>.bar14.compact615>.more615 .cur5{justify-content:flex-start;flex-wrap:wrap}
 @media(pointer:coarse){#panel #pBody .inv615 .more615 summary{min-height:44px}}
 `;
 document.head.append(style);
 let expanded=false,lastOwner=null;
 const heading=(box,tr,en)=>{const h=document.createElement('h3');h.className='invHead615';h.textContent=T16(tr,en);box.prepend(h);};
 function enhance(){
  if(PANEL!=='inv'){expanded=false;return;}
  if(typeof DUZ593!=='undefined'&&!DUZ593.on())return;
  if(lastOwner!==P){lastOwner=P;expanded=false;}
  const root=document.querySelector('#pBody>.inv5');if(!root||root.classList.contains('inv615'))return;
  const doll=root.querySelector(':scope>.dollw'),bag=root.querySelector(':scope>.bagw'),tip=root.querySelector(':scope>.tipw'),list=bag?.querySelector('.bag5');
  if(!doll||!bag||!tip||!list)return;
  root.classList.add('inv615');
  heading(doll,'Kuşanılanlar','Equipped');heading(bag,'Çanta','Bag');heading(tip,'Eşya ayrıntısı','Item details');
  if(!list.querySelector('button[data-i]')){const note=document.createElement('small');note.className='bagEmpty615';note.textContent=T16('Bu kategoride eşya yok.','No items in this category.');list.append(note);}
  const bar=document.querySelector('#pBody>.bar14'),menu=bag.querySelector('.menu14');
  const sort=menu?.querySelector('[data-bulk="sort"]');
  if(bar&&sort){
   bar.classList.add('compact615','actions615');sort.className='btn sm sort615';
   bar.insertBefore(sort,bar.querySelector('.g14'));
   const d=document.createElement('details'),head=document.createElement('summary'),actions=document.createElement('div');
   d.className='more615';d.open=expanded;head.textContent=T16('Diğer işlemler','More actions');actions.className='row';
   head.addEventListener('click',()=>{expanded=!d.open;});
   d.append(head,actions);bar.append(d);
   for(const node of bar.querySelectorAll(':scope > :is([data-bulk="junk"],[data-bulk="id"],[data-bx="salv"])'))actions.append(node);
   const cur=bag.querySelector(':scope>.cur5'),hint=bag.querySelector(':scope>.ihint');
   if(cur)d.append(cur);if(hint)d.append(hint);
  }
  const pick=tip.querySelector('#tip');const compare=pick?.querySelector(':scope>.ashGearCmp'),acts=pick?.querySelector(':scope>.acts');
  if(compare&&acts)acts.after(compare);
 }
 // Protected build later decorates comparisons; enhance after the full render stack.
 queueMicrotask(()=>{
  const previous=renderPanel;renderPanel=function(){const result=previous.apply(this,arguments);enhance();return result;};
 });
})();
