/* 637 · Mobil çantada karar özeti ve kuşanma şeridi; mevcut stat/işlem motorunu kullanır. */
queueMicrotask(()=>{
 const body=document.getElementById('pBody'),touch=matchMedia('(pointer:coarse)');
 if(!body)return;
 const prev=renderPanel,close=closePanel,tr=T16;let previousItem=null,previousOwner=null,previousTab=null;
 function reset(){previousItem=previousOwner=previousTab=null;delete body.dataset.lastTab637;}
 closePanel=function(){try{return close.apply(this,arguments);}finally{reset();}};
 const make=(name,cls,text)=>{const n=document.createElement(name);n.className=cls;if(text)n.textContent=text;return n;};
 const bagMode=()=>PANEL==='inv'&&touch.matches&&SET.duzen593!==false&&!!P;
 function summary(tip){
  const existing=tip.querySelector(':scope>details.kd628');
  const cmp=(existing||tip).querySelector(':scope>.cmpStats');
  if(!cmp||cmp.querySelector('table'))return;
  const rows=Array.from(cmp.children).map((row,i)=>{
   const [label,values,diff]=row.children;
   if(!label||!values||!diff||diff.tagName!=='B')return null;
   const text=diff.textContent.trim(),delta=parseFloat(text.replace('−','-').replace(',','.'));
   const start=parseFloat(values.textContent.replace(',','.'));
   if(!Number.isFinite(delta)||!delta)return null;
   return {label:label.textContent,diff:text,score:Math.abs(delta)/Math.max(10,Math.abs(start)||0),loss:delta<0,i};
  }).filter(Boolean).sort((a,b)=>b.score-a.score||a.i-b.i);
  if(!rows.length)return;
  let top=rows.slice(0,3);const loss=rows.find(r=>r.loss);
  if(loss&&!top.some(r=>r.loss))top=[...top.slice(0,2),loss];
  const block=make('section','delta637'),list=make('ul','deltaList637');
  block.append(make('h4','',tr('Kuşanırsan','If equipped')),list);
  for(const r of top){
   const entry=make('li',r.loss?'loss637':'gain637');
   entry.append(make('span','',r.label),make('strong','',r.diff));list.append(entry);
  }
  tip.querySelector(':scope>.tih')?.after(block);
  // Reuse the existing full comparison and show only one summary on touch.
  if(existing){
   tip.querySelector(':scope>.k628')?.remove();
   existing.classList.add('fold637');
   return;
  }
  const fold=make('details','fold637');
  fold.append(make('summary','',tr('Tüm farklar','All differences')+' ('+rows.length+')'));
  cmp.before(fold);fold.append(cmp);
 }
 function decorate(tip,old){
  if(!tip||tip.querySelector('.tip0')||!SEL?.it||tip.querySelector('.read637'))return;
  const it=SEL.it;
  if(SEL.src==='inv'&&it.kind==='gear'){
   if(it.unid||it.cls&&it.cls!==P.cls){
    const txt=it.unid?tr('Kuşanmak için önce eşyayı tanımla.','Identify this item before equipping it.'):
     tr('Gerekli sınıf: ','Required class: ')+(CLASSES[it.cls]?.n||it.cls);
    tip.querySelector(':scope>.tih')?.after(make('p','rule637',txt));
   }else summary(tip);
  }
  const source=tip.querySelector(':scope>.acts'),buttons=source?[...source.querySelectorAll('button[data-act^="eq:"],button[data-act="charm"],button[data-act="uneq"],button[data-act="unch"]')]:[];
  const read=make('div','read637');read.tabIndex=0;
  read.setAttribute('aria-label',tr('Eşya bilgisi','Item information'));
  const bar=buttons.length?make('div','act637'):null;
  if(bar)bar.append(...buttons);
  for(const n of [...tip.children]){if(n===source&&!n.childElementCount){n.remove();continue;}read.append(n);}
  tip.append(read);if(bar)tip.append(bar);
  const pane=tip.closest('.tipw');if(pane)pane.classList.add('item637');
  if(old?.item===it){
   const f=read.querySelector('.fold637');if(f&&old.fold)f.open=true;
   read.scrollTop=old.read;
   if(old.focus&&document.activeElement===document.body)(old.focus==='fold'?f?.querySelector('summary'):read)?.focus({preventScroll:true});
  }
 }
 let kaydi=true;body.addEventListener('scroll',()=>{kaydi=true;},{passive:true});
 renderPanel=function(){
  const yes=bagMode(),same=yes&&previousOwner===P&&previousTab===ITAB&&!body.closest('#panel')?.classList.contains('hide');
  const read=body.querySelector('.read637'),fold=read?.querySelector('details.fold637'),focused=document.activeElement;
  const old=same?{owner:P,filter:ITAB,item:previousItem,
   list:body.querySelector('.bagw')?.scrollTop||0,grid:body.querySelector('.bag5')?.scrollTop||0,body:body.scrollTop,
   read:read?.scrollTop||0,fold:!!fold?.open,
   focus:focused===read?'read':focused===fold?.querySelector('summary')?'fold':''
  }:null;
  const result=prev.apply(this,arguments);
  if(yes&&bagMode()){
   decorate(body.querySelector('.inv5>.tipw #tip'),old);
   // Preserve only the same hero and filter; a hidden old owner's DOM is not a fresh bag.
   const list=body.querySelector('.bagw'),grid=body.querySelector('.bag5');
   if(old&&old.owner===P&&old.filter===ITAB){
    /* yeni kurulan listenin kaydırması zaten sıfırdır: boşuna yazmak ya da okumak bütün paneli o anda ölçtürüyordu (1014) */
    if(list&&old.list)list.scrollTop=old.list;
    if(grid&&old.grid)grid.scrollTop=old.grid;
    if(old.body||kaydi)body.scrollTop=old.body;
   }else{
    if(kaydi)body.scrollTop=0;
   }
   kaydi=false;body.dataset.lastTab637=ITAB;previousItem=SEL?.it||null;previousOwner=P;previousTab=ITAB;
  }else reset();
  return result;
 };
});
