/* 335 · Otomatik kartlar 15 saniyeyi aşmaz. Oyuncunun açtığı menü,
   eşya karşılaştırması, görev verisi, can çubuğu ve saldırı uyarısı ayrı.
   591: Thyra rehberi (#reh96) ilk üç dakikanın hedefidir, Geç düğmesi ve ayarı var; süreyle kaybolmaz. */
const AUTO335=(()=>{
 const tracked=new Map(),limit=15000;
 const ids=new Set(['xtip','tut25','gate27','dlg']);
 const key=e=>e.id==='dlg'?'passive':e.id==='tut25'?(e.querySelector('b')?.textContent||''):e.textContent;
 function open(e){
  if(e.hidden||!e.isConnected)return false;
  if(e.id==='dlg')return e.classList.contains('on')&&e.classList.contains('thin146')&&Z?.kind==='dungeon';
  if(e.id==='xtip')return e.classList.contains('on');
  return true;
 }
 function expire(e,s){
  if(s.t){clearTimeout(s.t);s.t=0;}
  s.expired=true;
  if(e.id==='dlg'){if(open(e))skip131(true);return;}
  if(e.id==='xtip'){clearTimeout(e._t);e.classList.remove('on','q60');return;}
  e.setAttribute('data-expired335','');
 }
 function sync(e,s){
  if(!open(e)){
   if((e.id==='dlg'||e.id==='xtip')&&s.deadline){clearTimeout(s.t);s.t=0;s.deadline=0;s.expired=false;s.key=null;}
   return;
  }
  const k=key(e),now=Date.now();
  if(s.key!==k||!s.deadline){
   clearTimeout(s.t);s.key=k;s.expired=false;s.deadline=now+limit;
   e.removeAttribute('data-expired335');
   s.t=setTimeout(()=>expire(e,s),limit);
  }else if(now>=s.deadline&&!s.expired)expire(e,s);
 }
 function observe(e){
  if(!ids.has(e.id)||tracked.has(e))return;
  const s={key:null,deadline:0,t:0,expired:false,observer:new MutationObserver(()=>sync(e,s))};
  tracked.set(e,s);
  s.observer.observe(e,{attributes:true,attributeFilter:['class','hidden'],childList:true,characterData:true,subtree:true});
  sync(e,s);
 }
 function refresh(){
  for(const [e,s] of tracked)if(e.isConnected)sync(e,s);else{
   clearTimeout(s.t);s.observer.disconnect();tracked.delete(e);
  }
  for(const id of ids){const e=document.getElementById(id);if(e)observe(e);}
 }
 new MutationObserver(ms=>{if(ms.some(m=>[...m.addedNodes,...m.removedNodes].some(n=>ids.has(n.id))))refresh();}).observe(document.body,{childList:true});
 window.addEventListener('pageshow',refresh);
 document.addEventListener('visibilitychange',refresh);
 refresh();
 return {limit,refresh};
})();
