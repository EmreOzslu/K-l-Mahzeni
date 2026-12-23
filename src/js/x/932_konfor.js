/* Konfor: local presentation only. Preserve combat callbacks and existing player settings. */
const KONFOR932=(()=>{
 const key='km_comfort932', root=document.documentElement, tr=(a,b)=>T16(a,b);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const rows=[
  ['fixedHud','HUD hep açık','Keep HUD visible','Keşifte de tam arayüz','Full interface while exploring'],
  ['richFx','Tam efektler','Full effects','Özgün iz ve parçacık yoğunluğu','Original trails and particle density'],
  ['steady','Sabit kamera','Steady camera','Darbe sarsıntısını yumuşat','Soften hit shake'],
  ['flash','Yumuşak ışık','Gentle light','Kritik flaşını kaldır','Skip critical flashes'],
  ['still','Sakin arayüz','Still interface','Nabız ve döngüleri durdur','Pause HUD pulses and loops'],
  ['numbers','Sade hasar','Fewer numbers','Normal vuruş sayılarını azalt','Thin ordinary hit numbers'],
  ['group','Tekrarları birleştir','Group repeats','Geçmişte aynı mesajları say','Count repeats in history'],
  ['ink','Okuma kontrastı','Text contrast','Açıklamaları aydınlat','Brighten descriptions'],
  ['type','Rahat okuma','Larger text','Küçük açıklamaları büyüt','Enlarge small descriptions'],
  ['lite','Hafif paneller','Light panels','Bulanıklığı ve süsleri azalt','Reduce blur and decoration']
 ];
 const defaults=()=>motion.matches?['still','steady','flash']:[];
 let opts=defaults(),custom=false;
 try{const data=JSON.parse(localStorage.getItem(key));if(Array.isArray(data)){opts=data;custom=true;}}catch{}
 const flags=new Set(), history=[];
 let owner,dialog,button,lastHit=-Infinity;
 function apply(list,save){
  flags.clear();
  for(const [k] of rows){if(list.includes(k))flags.add(k);root.classList.toggle('km932-'+k,flags.has(k));}
  if(save){
   custom=true;
   try{localStorage.setItem(key,JSON.stringify([...flags]));}
   catch{dialog.querySelector('small').textContent=tr('Bu oturum için geçerli','This session only');}
  }
  if(dialog)for(const input of dialog.querySelectorAll('input'))input.checked=flags.has(input.value);
  if(button)button.setAttribute('data-active',flags.size?'1':'0');
 }
 apply(opts,false);
 motion.addEventListener?.('change',()=>{if(!custom)apply(defaults(),false)});
 // Capture only rendered plain text. The log never leaves this character session.
 function sync(){if(owner!==P){history.length=0;owner=P;}}
 const counts=new WeakMap();
 const feed=new MutationObserver(records=>{
  sync();
  for(const r of records){
   if(r.type==='attributes')remember(r.target);
   else for(const n of r.addedNodes)if(n.nodeType===1&&n.matches('.ll,.msg'))remember(n);
  }
 });
 function remember(n){
  const count=Number(n.dataset.n68)||1,delta=count-(counts.get(n)||0);
  if(delta<=0)return;
  counts.set(n,count);
  let text=n.textContent;
  const badge=n.querySelector('.x68');
  if(badge&&text.endsWith(badge.textContent))text=text.slice(0,-badge.textContent.length);
  text=text.trim().slice(0,220);if(!text)return;
  const now=performance.now();
  const prev=flags.has('group')&&history.find(h=>h.text===text&&now-h.time<5000);
  if(prev)history.splice(history.indexOf(prev),1);
  history.unshift({text,time:now,count:(prev?prev.count:0)+delta});
  if(history.length>24)history.pop();
 }
 const log=document.getElementById('lootlog'),messages=document.getElementById('msgs');
 if(log)feed.observe(log,{childList:true,attributes:true,attributeFilter:['data-n68'],subtree:true});
 if(messages)feed.observe(messages,{childList:true});
 let lastZone=null;
 const oldShake=shake,oldNumber=dmgNum,oldMap=drawMap;
 shake=function(a){return oldShake.call(this,flags.has('steady')?a*.18:a)};
 dmgNum=function(x,z,v,type,crit){
  const prev=DNS[DNS.length-1],r=oldNumber.apply(this,arguments);
  if(!flags.has('numbers')||crit||typeof v!=='number'||!['phys','cold','light','fire','poison'].includes(type))return r;
  const n=DNS[DNS.length-1];if(!n||n===prev||n.crit||n.zone!==Z||n.type!==type)return r;
  const t=performance.now();
  if(t-lastHit<150&&lastZone===Z?.grid){DNS.pop();n.el.remove();}
  else{lastHit=t;lastZone=Z?.grid;}
  return r;
 };
 // Only the paused single-player background is sampled. UI, network and simulation stay live.
 const paint=render;
 let nextPaint=0,nextMap=0;
 function paused(){
  // The ordinary offline menus freeze native simulation already. Extend only
  // their background paint budget; never slow combat, online play, or 3D feature panels.
  return MODE==='play'&&!NET.on&&panelOpen()&&(
   PANEL==='inv'||PANEL==='skills'||PANEL==='set'||PANEL==='pas'||PANEL==='net'||
   PANEL==='npc'&&Z===TOWN||PANEL==='x'&&typeof XK!=='undefined'&&XK==='hub26');
 }
 render=function(){
  if(PANEL&&paused()){
   const now=performance.now();
   if(now<nextPaint)return;
   nextPaint=now+(dialog?.open?250:flags.has('lite')?125:50);
  }else nextPaint=0;
  return paint.apply(this,arguments);
 };
 addEventListener('resize',()=>{nextPaint=nextMap=0});
 // Keep exploration and nav updates intact during play. Only skip the covered mini canvas.
 drawMap=function(){
  if(document.hidden)return;
  if(PANEL&&paused()){
   const now=performance.now();if(now<nextMap)return;
   nextMap=now+1000;
  }else nextMap=0;
  return oldMap.apply(this,arguments);
 };
 function el(parent,tag,text,fn){
  const n=document.createElement(tag);if(text)n.textContent=text;
  if(tag==='button'){n.type='button';n.onclick=fn;}
  parent.append(n);return n;
 }
 function show(){
  if(dialog?.open)return;
  sync();
  if(!dialog){
   dialog=el(document.body,'dialog');dialog.id='comfort932';dialog.setAttribute('aria-labelledby','title932');
   dialog.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();dialog.close();}});
   dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
   dialog.addEventListener('close',()=>{if(button?.isConnected)button.focus({preventScroll:true});});
  }
  dialog.replaceChildren();
  const inside=el(dialog,'div'),head=el(inside,'header');
  el(head,'strong',tr('Konfor','Comfort')).id='title932';
  el(head,'button',tr('Bitti','Done'),()=>dialog.close());
  const body=el(inside,'section'),bar=el(body,'nav');
  el(bar,'button',tr('Dinlendir','Relax'),()=>apply(['steady','flash','still','numbers','group','ink'],true));
  el(bar,'button',tr('Hafiflet','Light'),()=>apply(['still','flash','lite','group','numbers'],true));
  el(bar,'button',tr('Sıfırla','Reset'),()=>{
   custom=false;try{localStorage.removeItem(key)}catch{}apply(defaults(),false);
  });
  el(body,'small',tr('Yalnızca bu cihazda · anında uygulanır','This device only · applied instantly'));
  const grid=el(body,'div');
  for(const [k,a,b,c,d] of rows){
   const label=el(grid,'label'),input=el(label,'input'),desc=el(label,'span');
   input.type='checkbox';input.value=k;input.checked=flags.has(k);
   el(desc,'b',tr(a,b));el(desc,'small',tr(c,d));
   input.onchange=()=>apply([...grid.querySelectorAll('input:checked')].map(n=>n.value),true);
  }
  const details=el(body,'details');el(details,'summary',tr('Son bildirimler','Recent messages')+' · '+history.length);
  for(const h of history)el(details,'p',h.text+(h.count>1?' ×'+h.count:''));
  dialog.showModal();
 }
 const renderPanelBase=renderPanel,close=closePanel;
 let pending=0;
 function mount(){
  const head=document.getElementById('pClose');
  if(PANEL!=='set'||!head){button?.remove();if(dialog?.open)dialog.close();return;}
  if(!button){button=document.createElement('button');button.id='open932';button.type='button';button.onclick=show;button.setAttribute('aria-haspopup','dialog');}
  button.textContent=tr('Konfor','Comfort');button.dataset.active=flags.size?'1':'0';
  if(!button.isConnected)head.before(button);
 }
 renderPanel=function(){
  const r=renderPanelBase.apply(this,arguments);mount();
  cancelAnimationFrame(pending);
  pending=requestAnimationFrame(()=>{
   const tabs=document.getElementById('pTabs'),current=tabs?.querySelector('.on');
   if(!current||tabs.scrollWidth<=tabs.clientWidth)return;
   const a=tabs.getBoundingClientRect(),b=current.getBoundingClientRect();
   if(b.left<a.left||b.right>a.right)tabs.scrollLeft+=b.left-a.left+(b.width-a.width)/2;
  });
  return r;
 };
 closePanel=function(){
  cancelAnimationFrame(pending);if(dialog?.open)dialog.close();button?.remove();
  return close.apply(this,arguments);
 };
 return {show,has:k=>flags.has(k)};
})();
