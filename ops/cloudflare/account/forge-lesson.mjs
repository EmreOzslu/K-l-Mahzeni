export function ashTeachForge035(it,cls){
 return !!(it?.kind==='gear'&&Number.isInteger(it.rar)&&it.rar>=1&&it.rar<=2&&(!it.cls||it.cls===cls)&&!it.gone&&!it.hidden);
}
export function patchForgeLesson035(s){
 const i=s.lastIndexOf('})();\n</script>');if(i<0)throw Error('P035 game closure missing');
 return s.slice(0,i)+ashTeachForge035.toString()+`
{
 const tr=(a,b)=>T16(a,b),lessons=new WeakMap();
 const mode=()=>MODE==='play'&&P&&!P.dead&&!NET.on&&!NET.cosm&&!NET.tg&&['sovalye','cadi'].includes(P.cls);
 const take=pickup;
 pickup=function(o){
  const p=P,z=Z,it=o?.kind==='item'?o.it:null;
  const capture=mode()&&z?.kind==='dungeon'&&realFloor(z)&&z.floor<=5&&ashTeachForge035(it,p.cls)&&
   !lessons.has(p)&&z.ground.includes(o)&&!p.inv.includes(it);
  const old=take.apply(this,arguments);
  if(capture&&P===p&&Z===z&&p.inv.includes(it))lessons.set(p,{it,retired:false});
  return old;
 };
 function own(l){
  return l&&!l.retired&&ashTeachForge035(l.it,P.cls)&&
   (P.inv.includes(l.it)||EQS.some(k=>P.eq[k]===l.it));
 }
 function note(l,button=false){
  if(!own(l))return '';
  const it=l.it,k=it.slot==='ring'?(!P.eq.ring1?'ring1':!P.eq.ring2?'ring2':'ring1'):it.slot,wear=P.eq[k];
  const title=tr('İlk ganimet kararı','First gear decision'),here=tr('Karşılaştırılan yuva','Comparing slot');
  const lvl=x=>x&&Number.isFinite(x.il)?tr('Eşya sv ','Item lv ')+x.il:'—';
  const choice=it.unid?tr('Önce tanımla, sonra gerçek farkları karşılaştır.','Identify it before comparing its stats.'):
   tr('Uygunsa kuşan; değilse çantanda tut veya açıkça seçip sök.','Equip it if it fits; otherwise keep it or choose to salvage it.');
  const help=tr('Üretimde fiyatı oku. Onay vermeden altın ve malzeme harcanmaz.','Read the forge price. Nothing is spent until you confirm.');
  return '<aside class="ashTeach035"><b>'+title+'</b><small>'+here+': '+esc(SLN[k]||SLN[it.slot]||k)+' · '+
   esc(lvl(wear)+' → '+lvl(it))+'</small><small>'+choice+'</small>'+
   (button?'<button type="button" class="btn sm" data-ash-forge-preview035>'+tr('Üretim önizlemesine bak','Preview crafting')+'</button>':
    '<small>'+help+'</small>')+'<button type="button" class="btn sm" data-ash-forge-dismiss035 aria-label="'+tr('Rehberi kapat','Dismiss guide')+'">×</button></aside>';
 }
 const style=document.createElement('style');
 style.textContent='.ashTeach035{position:relative;display:grid;gap:3px;margin:4px 0 8px;padding:7px 46px 7px 9px;border-left:2px solid #c18655;background:#261d19;color:#f8e5d0}.ashTeach035 small{color:#e7c9ab}.ashTeach035 button{min-height:40px;justify-self:start}.ashTeach035 [data-ash-forge-dismiss035]{position:absolute;top:3px;right:3px;min-width:36px}.ashForgeAction035 .st116a{position:sticky;bottom:0;z-index:3;background:#261d19;padding:3px}.ashForgeAction035 [data-craft]{min-height:44px;white-space:normal}';
 document.head.appendChild(style);
 const render=renderPanel;
 renderPanel=function(){
  const old=render.apply(this,arguments);
  if(!mode()||!PANEL)return old;
  const p=P,z=Z,l=lessons.get(p),body=document.getElementById('pBody');
  if(!body||!own(l))return old;
  if(PANEL==='inv'&&SEL?.it===l.it)body.querySelector('#tip,.tip')?.insertAdjacentHTML('afterbegin',note(l));
  if(PANEL==='npc'&&NPCK==='smith'&&z===TOWN){
   if(PTAB==='craft')body.querySelector('.st116')?.classList.add('ashForgeAction035');
   if(PTAB==='salv'||PTAB==='craft')body.insertAdjacentHTML('afterbegin',note(l,PTAB!=='craft'));
  }
  const dismiss=body.querySelector('[data-ash-forge-dismiss035]'),preview=body.querySelector('[data-ash-forge-preview035]');
  if(dismiss)dismiss.onclick=()=>{if(P===p&&Z===z&&own(l)){l.retired=true;dismiss.closest('.ashTeach035')?.remove();}};
  if(preview)preview.onclick=()=>{if(P===p&&Z===z&&PANEL==='npc'&&NPCK==='smith'&&own(l)){
   PTAB='craft';if(GSLOTS.includes(l.it.slot))ST116.sel.craft=l.it.slot;renderPanel();}};
  return old;
 };
}
`+s.slice(i);
}
