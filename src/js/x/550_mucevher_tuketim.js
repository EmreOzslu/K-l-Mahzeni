/* 550 · Exact source crops for stock jewelry and left-over UI icons; no world models or drop changes. */
const KMDETAIL550=(()=>{
 const manifest={"version":1,"pages":[{"src":"assets/equip547/gear-detail-00.png","width":640,"height":640}],"icons":{"currency:wis":{"page":0,"x":0,"y":0,"w":64,"h":64},"currency:trans":{"page":0,"x":64,"y":0,"w":64,"h":64},"currency:aug":{"page":0,"x":128,"y":0,"w":64,"h":64},"currency:alch":{"page":0,"x":192,"y":0,"w":64,"h":64},"currency:regal":{"page":0,"x":256,"y":0,"w":64,"h":64},"currency:chaos":{"page":0,"x":320,"y":0,"w":64,"h":64},"currency:exalt":{"page":0,"x":384,"y":0,"w":64,"h":64},"currency:divine":{"page":0,"x":448,"y":0,"w":64,"h":64},"currency:vaal":{"page":0,"x":512,"y":0,"w":64,"h":64},"currency:whet":{"page":0,"x":576,"y":0,"w":64,"h":64},"currency:scrap":{"page":0,"x":0,"y":64,"w":64,"h":64},"currency:splinter":{"page":0,"x":64,"y":64,"w":64,"h":64},"material:demir":{"page":0,"x":128,"y":64,"w":64,"h":64},"material:ruh":{"page":0,"x":192,"y":64,"w":64,"h":64},"material:kor":{"page":0,"x":256,"y":64,"w":64,"h":64},"material:sir":{"page":0,"x":320,"y":64,"w":64,"h":64},"material:keh":{"page":0,"x":384,"y":64,"w":64,"h":64},"material:odun":{"page":0,"x":448,"y":64,"w":64,"h":64},"material:tas":{"page":0,"x":512,"y":64,"w":64,"h":64},"flask:life":{"page":0,"x":576,"y":64,"w":64,"h":64},"flask:mana":{"page":0,"x":0,"y":128,"w":64,"h":64},"icon:a:14":{"page":0,"x":64,"y":128,"w":64,"h":64},"icon:a:15":{"page":0,"x":128,"y":128,"w":64,"h":64},"icon:acc:18":{"page":0,"x":192,"y":128,"w":64,"h":64},"icon:acc:19":{"page":0,"x":256,"y":128,"w":64,"h":64},"icon:acc:20":{"page":0,"x":320,"y":128,"w":64,"h":64},"icon:acc:21":{"page":0,"x":384,"y":128,"w":64,"h":64},"icon:acc:22":{"page":0,"x":448,"y":128,"w":64,"h":64},"icon:acc:23":{"page":0,"x":512,"y":128,"w":64,"h":64},"icon:u1:1":{"page":0,"x":576,"y":128,"w":64,"h":64},"icon:u2:15":{"page":0,"x":0,"y":192,"w":64,"h":64},"icon:a:13":{"page":0,"x":64,"y":192,"w":64,"h":64},"icon:acc:24":{"page":0,"x":128,"y":192,"w":64,"h":64},"icon:acc:25":{"page":0,"x":192,"y":192,"w":64,"h":64},"icon:acc:26":{"page":0,"x":256,"y":192,"w":64,"h":64},"icon:acc:27":{"page":0,"x":320,"y":192,"w":64,"h":64},"icon:acc:28":{"page":0,"x":384,"y":192,"w":64,"h":64},"icon:acc:29":{"page":0,"x":448,"y":192,"w":64,"h":64},"icon:u1:0":{"page":0,"x":512,"y":192,"w":64,"h":64},"icon:u1:7":{"page":0,"x":576,"y":192,"w":64,"h":64},"icon:u2:16":{"page":0,"x":0,"y":256,"w":64,"h":64},"icon:u2:20":{"page":0,"x":64,"y":256,"w":64,"h":64},"icon:u2:21":{"page":0,"x":128,"y":256,"w":64,"h":64},"icon:u2:23":{"page":0,"x":192,"y":256,"w":64,"h":64}}},p=manifest.pages[0],icons=manifest.icons;
 let started=false;
 function prepare(){
  if(started)return;
  started=true;
  const image=new Image();image.onload=()=>{
   if(image.naturalWidth===p.width&&image.naturalHeight===p.height)
    document.documentElement.classList.add('km550-ready');
  };
  image.src=p.src;
 }
 function crop(key){
  if(!Object.hasOwn(icons,key))return '';
  prepare();
  const k=icons[key],pos=(at,total,cell)=>100*at/(total-cell);
  return 'background-image:url('+p.src+');background-size:'+(100*p.width/k.w)+'% '+(100*p.height/k.h)+'%;background-position:'+pos(k.x,p.width,k.w)+'% '+pos(k.y,p.height,k.h)+'%';
 }
 function div(key,filter=''){
  const css=crop(key);
  return css?'<span class="km550-crop" data-km550-crop="'+key+'" style="'+css+(filter?';filter:'+esc(filter):'')+'" aria-hidden="true"></span>':'';
 }
 function chip(el,key){
  if(!el||el.querySelector(':scope > .km550-crop'))return;
  const h=div(key);if(!h)return;
  el.insertAdjacentHTML('afterbegin',h);
 }
 const before=iconSVG;
 iconSVG=function(it){
  const old=before.apply(this,arguments);
  if((PANEL!=='inv'&&!(PANEL==='npc'&&NPCK==='smith'))||it?.kind!=='gear'||it.unid||
   !['ring','ring1','ring2','amulet'].includes(it.slot))return old;
  const m=itemIc12(it),h=m&&div('icon:'+m.s+':'+m.i,m.f);
  return h?'<span class="km550-jewel" aria-hidden="true">'+old+h+'</span>':old;
 };
 const draw=renderPanel;
 renderPanel=function(){
  const r=draw.apply(this,arguments),b=document.querySelector('#pBody');
  if(!b)return r;
  if(PANEL==='inv'){
   for(const el of b.querySelectorAll('button[data-cr]'))
    if(Object.hasOwn(CURR,el.dataset.cr))chip(el,'currency:'+el.dataset.cr);
  }else if(PANEL==='npc'&&NPCK==='smith'){
   const mat=Object.keys(MATS);
   for(const el of b.querySelectorAll('.cur>.cc,.st116k>.st116c')){
    const raw=el.firstChild?.nodeType===3?el.firstChild.data.trim():'';
    const k=mat.find(k=>raw===MATS[k].n);
    if(k)chip(el,'material:'+k);
   }
  }else if(PANEL==='npc'&&NPCK==='alch'&&PTAB==='ex'){
   // Exact indexed exchange/buy data, not translated text or visual order inferred from names.
   for(const el of b.querySelectorAll('.st116[data-st116k="ex"] button[data-st116]')){
    const q=/^([eb])(\d+)$/.exec(el.dataset.st116),title=el.querySelector(':scope > b');
    if(!q||!title)continue;
    const ix=+q[2],key=q[1]==='e'?EXCH[ix]?.g?.[0]:BUY[ix]?.[0];
    if(key&&Object.hasOwn(CURR,key))chip(title,'currency:'+key);
   }
   const go=b.querySelector('[data-ex]'),sale=b.querySelector('[data-buy]');
   const trade=go&&EXCH[+go.dataset.ex],key=sale&&BUY[+sale.dataset.buy]?.[0];
   if(trade){
    chip(b.querySelector('.st116x>div:first-child>b'),'currency:'+trade.g[0]);
    chip(b.querySelector('.st116x>div:last-child>b'),'currency:'+trade.t[0]);
   }else if(key)chip(b.querySelector('.st116p .st116h > b'),'currency:'+key);
  }else if(PANEL==='npc'&&NPCK==='alch'&&PTAB==='flask'){
   const heading=b.querySelector('.card > b');
   if(heading&&!heading.querySelector('.km550-crop')){
    heading.insertAdjacentHTML('afterbegin',div('flask:life')+div('flask:mana'));
   }
  }
  return r;
 };
 return Object.freeze({});
})();
