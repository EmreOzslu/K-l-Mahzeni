/* 617 · Oyun menüsü: bir sonraki hedef ve dört doğrudan iş, tam katalog ikinci görünümde. */
queueMicrotask(()=>{
 const h=XP.hub26,oldHTML=h.html,oldBind=h.bind;let catalog=false;
 const style=document.createElement('style');
 style.textContent=`
 #panel #pBody .home617{max-width:920px;margin:0 auto;display:grid;gap:12px;box-sizing:border-box;padding:0 2px 10px}
 #panel #pBody .home617 h3{font:650 clamp(16px,2.6vh,24px)/1.20 var(--ft76),Cinzel,serif;margin:0;color:#f0d9b3}
 #panel #pBody .guide617{display:flex;align-items:center;gap:12px;justify-content:space-between;padding:12px 14px;
    border:1px solid #95734d;border-inline-start:3px solid #c89d61;border-radius:5px;background:#241b13}
 #panel #pBody .guide617 small{display:block;font:600 10px/1.2 system-ui;letter-spacing:.09em;color:#e3bb88;margin-bottom:3px}
 #panel #pBody .guide617 p{max-width:39ch;color:#d6c4a9;margin:5px 0 0;line-height:1.3;font-size:12px}
 #panel #pBody .links617{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
 #panel #pBody .links617 button{text-align:left;min-height:64px;min-width:0;display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:8px;padding:9px;
    background:#221b15;border:1px solid #6e563a;border-radius:5px;color:#ebd2a5;cursor:pointer;touch-action:manipulation}
 #panel #pBody .links617 i{font:600 21px/1 var(--ft76),serif;color:#dcb77c;font-style:normal}
 #panel #pBody .links617 b{display:block;font-size:13px;line-height:1.2}
 #panel #pBody .links617 small{display:block;color:#c7b498;font-size:11px;line-height:1.2;margin-top:3px}
 #panel #pBody .links617 em{font:650 10px/1 system-ui;color:#ffe0a2;font-style:normal;margin-inline-start:5px}
 #panel #pBody .foot617{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}
 #panel #pBody :is(.home617,.back617) button{touch-action:manipulation;min-height:44px}
 #panel #pBody .back617{max-width:780px;margin:0 auto 7px;display:flex}
 #panel #pBody .home617 button:focus-visible,#panel #pBody .back617 button:focus-visible{outline:2px solid #e8be7d;outline-offset:2px}
 @media(max-width:720px){
   #panel #pBody .home617{gap:7px;padding-bottom:5px}
   #panel #pBody .links617{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
   #panel #pBody .links617 button{min-height:45px;padding:6px 8px}
   #panel #pBody .links617 small{display:none}
   #panel #pBody .guide617{padding:7px 9px;gap:8px}
   #panel #pBody .guide617 p{font-size:11px}
 }
 @media(max-height:410px){#panel #pBody .home617{gap:6px}#panel #pBody .guide617{padding:6px 8px}
   #panel #pBody .links617 button{min-height:46px;padding:6px 8px}#panel #pBody .guide617 p{margin-top:2px}}
 `;
 document.head.append(style);
 const use=()=>SET.detailedHUDAsh!==true&&(typeof DUZ593==='undefined'||DUZ593.on());
 const tr=(a,b)=>T16(a,b);
 function objective(){
  if(!Z||!P||P.dead)return {name:tr('Oyuna dön','Return to game'),kind:'play'};
  if(Z===TOWN){
   if(GUIDE&&dist(P.x,P.z,GUIDE.x,GUIDE.z)>.72)return {name:tr('İşaretli yere git','Follow your marker'),hint:tr('Mini haritadaki noktalı izi takip et.','Follow the dotted trail on the minimap.'),kind:'route'};
   if(REH96.on&&REH96.goal?.zn===Z&&!REH96.el?.hidden)return {name:tr('Kale rehberini takip et','Follow the town guide'),hint:tr('İşaret seni sıradaki adıma götürür.','The marker leads to your next step.'),kind:'route'};
   if(Z.wellEntry21)return {name:tr('Kül Kuyusu’na git','Head to the Ash Well'),hint:tr('Mahzene iniş kuyudan. Noktalı iz yolu gösterir.','The well leads to the crypt. Follow the dotted trail.'),kind:'route'};
  } else if(Z.kind==='dungeon'){
   const g=navGoal11(Z);
   if(g&&/^(exit|bossexit)$/.test(g.pk||''))return {name:tr('Çıkışa ilerle','Head to the exit'),hint:tr('Noktalı rotayı mini haritada gör.','Use the dotted route on the minimap.'),kind:'route'};
   if(g)return {name:tr('Görev işaretini takip et','Follow the objective marker'),hint:tr('Noktalı rotayı mini haritada gör.','Use the dotted route on the minimap.'),kind:'route'};
  }
  return {name:tr('Maceraya devam et','Continue adventuring'),kind:'play'};
 }
 const quick=[
  ['inv','◫','Çanta','Inventory','Eşyana bak veya kuşan','View or equip gear'],
  ['skills','✦','Beceriler','Skills','Becerilerini düzenle','Manage abilities'],
  ['net','⚑','Parti','Party','Arkadaşlarınla oyna','Play with friends'],
  ['set','⚙','Ayarlar','Settings','Ses, görüntü ve kontroller','Audio, display and controls']
 ];
 h.html=function(){
  if(!use())return oldHTML.apply(this,arguments);
  if(catalog||HB26.q)return `<div class="back617"><button class="btn sm" type="button" data-home617="back">${tr('‹ Hızlı menü','‹ Quick menu')}</button></div>`+oldHTML.apply(this,arguments);
  const a=objective(),b=badges26();
  return `<div class="home617"><section class="guide617"><div><small>${tr('SIRADAKİ ADIM','NEXT STEP')}</small><h3>${a.name}</h3>${a.hint?`<p>${a.hint}</p>`:''}</div>
  <button type="button" class="btn pri sm" data-home617="${a.kind}">${a.kind==='route'?tr('Rotayı göster','Show route'):tr('Devam et','Continue')}</button></section>
  <div class="links617">${quick.map(([id,i,n,en,d,de])=>`<button type="button" data-quick617="${id}"><i aria-hidden="true">${i}</i><span><b>${tr(n,en)}${b[id]?`<em>${Math.min(99,b[id])}</em>`:''}</b><small>${tr(d,de)}</small></span></button>`).join('')}</div>
  <div class="foot617"><button type="button" class="btn sm" data-home617="all">${tr('Tüm araçlar ve arama','All tools and search')} ›</button></div></div>`;
 };
 h.bind=function(B){
  oldBind.apply(this,arguments);
  for(const el of B.querySelectorAll('[data-quick617]'))el.onclick=()=>hubOpen26(el.dataset.quick617);
  const redraw=(mode)=>{catalog=mode;HB26.q='';renderPanel();$('#pBody '+(mode?'#hq26':'[data-home617=all]'))?.focus?.({preventScroll:true});};
  for(const el of B.querySelectorAll('[data-home617]'))el.onclick=()=>{
   const k=el.dataset.home617;
   if(k==='all'||k==='back'){redraw(k==='all');return;}
   closePanel();
  };
 };
 const toggle=hubToggle26;hubToggle26=function(){
  if(!(PANEL==='x'&&XK==='hub26')){catalog=false;HB26.q='';}
  return toggle.apply(this,arguments);
 };
 const drawer=drwToggle10;
 drwToggle10=function(v){if(v===undefined&&MODE==='play'&&use())return hubToggle26();return drawer.apply(this,arguments);};
 const close=closePanel;
 closePanel=function(){catalog=false;HB26.q='';return close.apply(this,arguments);};
});
