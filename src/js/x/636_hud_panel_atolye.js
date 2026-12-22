/* 636 · Mobile surface polish only. Protected HUD and touch inputs are not queried or mutated. */
queueMicrotask(()=>{
 const panel=document.getElementById('panel'),tabs=document.getElementById('pTabs');
 if(!panel||!tabs)return;
 function scope(){
  // Online, world-tier, well and extension panels keep their own layouts.
  if(SET.duzen593===false||!/^(inv|skills|pas|set|npc)$/.test(PANEL||''))return '';
  if(PANEL==='npc'&&['wp','tier','device','stab'].includes(NPCK))return '';
  return PANEL;
 }
 const previous=renderPanel;
 renderPanel=function(){
  const kind=scope(),active=document.activeElement;
  const tab=tabs.contains(active)?active.dataset.tab:null;
  if(kind)panel.dataset.ui636=kind;
  else delete panel.dataset.ui636;
  const result=previous.apply(this,arguments);
  if(kind){
   // Stable accessibility labels for the game surface. Tab IDs are kept native.
   panel.setAttribute('role','region');panel.setAttribute('aria-labelledby','pTitle');
   tabs.setAttribute('role','group');tabs.setAttribute('aria-label',T16('Panel sekmeleri','Panel tabs'));
   if(tab&&!active.isConnected&&document.activeElement===document.body)
    Array.from(tabs.children).find(x=>x.dataset.tab===tab)?.focus({preventScroll:true});
  }else{
   panel.removeAttribute('role');panel.removeAttribute('aria-labelledby');
   tabs.removeAttribute('role');tabs.removeAttribute('aria-label');
  }
  return result;
 };
});
