/* 554 · Approved illustrated equipment families. Exact equipped looks/unique items take precedence. */
const KMART554=(()=>{
 const pages=[
  ['assets/equip547/painted-equip-00.png',384],
  ['assets/equip547/painted-weapons-01.png',256]
 ];
 const coords={"knight-armor-00":[0,0,0],"knight-armor-01":[0,1,0],"knight-armor-02":[0,2,0],"knight-armor-03":[0,3,0],"knight-armor-04":[0,4,0],"knight-armor-05":[0,5,0],"knight-armor-06":[0,6,0],"knight-armor-07":[0,7,0],"knight-armor-08":[0,8,0],"knight-armor-09":[0,9,0],"witch-armor-00":[0,0,1],"witch-armor-01":[0,1,1],"witch-armor-02":[0,2,1],"witch-armor-03":[0,3,1],"witch-armor-04":[0,4,1],"witch-armor-05":[0,5,1],"witch-armor-06":[0,6,1],"witch-armor-07":[0,7,1],"witch-armor-08":[0,8,1],"witch-armor-09":[0,9,1],"knight-helm-00":[0,0,2],"knight-helm-01":[0,1,2],"knight-helm-02":[0,2,2],"knight-helm-03":[0,3,2],"knight-helm-04":[0,4,2],"knight-helm-05":[0,5,2],"knight-helm-06":[0,6,2],"knight-helm-07":[0,7,2],"knight-helm-08":[0,8,2],"knight-helm-09":[0,9,2],"witch-helm-00":[0,0,3],"witch-helm-01":[0,1,3],"witch-helm-02":[0,2,3],"witch-helm-03":[0,3,3],"witch-helm-04":[0,4,3],"witch-helm-05":[0,5,3],"witch-helm-06":[0,6,3],"witch-helm-07":[0,7,3],"witch-helm-08":[0,8,3],"witch-helm-09":[0,9,3],"travel-gear-00":[0,0,4],"travel-gear-01":[0,1,4],"travel-gear-02":[0,2,4],"travel-gear-03":[0,3,4],"travel-gear-04":[0,4,4],"travel-gear-05":[0,5,4],"travel-gear-06":[0,6,4],"travel-gear-07":[0,7,4],"travel-gear-08":[0,8,4],"travel-gear-09":[0,9,4],"travel-belt-00":[0,0,5],"travel-belt-01":[0,1,5],"travel-belt-02":[0,2,5],"travel-belt-03":[0,3,5],"travel-belt-04":[0,4,5],"travel-belt-05":[0,5,5],"travel-belt-06":[0,6,5],"travel-belt-07":[0,7,5],"travel-belt-08":[0,8,5],"travel-belt-09":[0,9,5],"painted-sword-00":[1,0,0],"painted-sword-01":[1,1,0],"painted-sword-02":[1,2,0],"painted-sword-03":[1,3,0],"painted-sword-04":[1,4,0],"painted-sword-05":[1,5,0],"painted-sword-06":[1,6,0],"painted-sword-07":[1,7,0],"painted-heavy-00":[1,0,1],"painted-heavy-01":[1,1,1],"painted-heavy-02":[1,2,1],"painted-heavy-03":[1,3,1],"painted-heavy-04":[1,4,1],"painted-heavy-05":[1,5,1],"painted-heavy-06":[1,6,1],"painted-heavy-07":[1,7,1],"painted-heavy-08":[1,8,1],"painted-heavy-09":[1,9,1],"painted-caster-00":[1,0,2],"painted-caster-01":[1,1,2],"painted-caster-02":[1,2,2],"painted-caster-03":[1,3,2],"painted-caster-04":[1,4,2],"painted-caster-05":[1,5,2],"painted-caster-06":[1,6,2],"painted-caster-07":[1,7,2],"painted-caster-08":[1,8,2],"painted-caster-09":[1,9,2],"painted-supplies-00":[1,0,3],"painted-supplies-01":[1,1,3],"painted-supplies-02":[1,2,3],"painted-supplies-03":[1,3,3],"painted-supplies-04":[1,4,3],"painted-supplies-05":[1,5,3],"painted-supplies-06":[1,6,3],"painted-supplies-07":[1,7,3],"painted-supplies-08":[1,8,3]};
 const tint=['transparent','#7f9eb2','#af9853','#b1744f'];
 const started=new Set(),retryAt=new Map();
 const clean=s=>String(s||'').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
 const at=(list,i)=>list[Math.min(list.length-1,Math.floor(i*list.length/10))];
 const suffix=(prefix,n)=>prefix+'-'+String(n).padStart(2,'0');
 function id(it){
  const base=baseOf(it.base),cls=it.cls||base?.cls||P?.cls;
  if(!base||!['sovalye','cadi'].includes(cls))return null;
  const slot=it.slot,d=base.d,name=clean(it.base);
  const level=Math.max(1,Math.min(100,it.il|0)),tier=Math.max(0,Math.min(4,(it.bt??base.t)|0));
  const rarity=Math.max(0,Math.min(3,it.rar|0));
  const grade=Math.min(6+rarity,Math.max(tier*2,Math.floor((level-1)/10)));
  switch(slot){
   case 'weapon':{
    const type=it.m||base.m;
    if(cls==='cadi')return type==='staff'?suffix('painted-caster',grade):null;
    if(type==='sword')return suffix('painted-sword',at([0,1,2,3,6,7],grade));
    if(type==='great')return suffix('painted-sword',at([2,5],grade));
    if(type==='axe')return suffix('painted-heavy',at([0,1,3,4,7],grade));
    if(type==='hammer')return suffix('painted-heavy',at([2,6,9],grade));
    if(type==='mace')return suffix('painted-heavy',at([5,8],grade));
    return null;
   }
   case 'armor':
    if(cls==='sovalye'&&['arm','armes'].includes(d))return suffix('knight-armor',grade);
    if(cls==='cadi'&&['eva','es','armes'].includes(d))return suffix('witch-armor',grade);
    return null;
   case 'helm':
    if(cls==='sovalye'&&d==='arm')return suffix('knight-helm',grade);
    if(cls!=='cadi')return null;
    if(/tac|hale/.test(name)&&d==='es')return suffix('witch-helm',Math.max(4,grade));
    return ['es','eva'].includes(d)&&/kukule|baslik|kapuson|post/.test(name)?
     suffix('witch-helm',Math.min(3,Math.floor(grade*.45))):null;
   case 'boots':
    return d==='arm'?suffix('travel-gear',grade>=4?7:1):d==='eva'?suffix('travel-gear',at([0,1,6],grade)):d==='es'?suffix('travel-gear',at([0,6],grade)):null;
   case 'gloves':
    return d==='arm'?suffix('travel-gear',at([4,5,8,9],grade)):d==='eva'||d==='es'?suffix('travel-gear',at([2,3],grade)):null;
   case 'belt':
    return suffix('travel-belt',at([0,1,2,3,4,5,6],grade));
   case 'amulet':
    return name==='ay tasi kolye'?'travel-belt-08':name==='yildiz kolye'?'travel-belt-09':null;
   default:return null;
  }
 }
 function load(i){
  const first=!started.has(i), retry=retryAt.get(i);
  if(!first&&(retry==null||performance.now()<retry))return;
  retryAt.delete(i);started.add(i);
  const image=new Image(),page=pages[i];
  image.onload=()=>{
   if(image.naturalWidth===640&&image.naturalHeight===page[1])document.documentElement.classList.add('km554-painted-'+i);
  };
  // A transient transfer failure keeps the fallback and allows one later visible redraw to retry.
  image.onerror=()=>{if(first)retryAt.set(i,performance.now()+1500);};
  image.src=page[0];
 }
 const before=iconSVG;
 iconSVG=function(it){
  const old=before.apply(this,arguments);
  if((PANEL!=='inv'&&PANEL!=='npc'&&PANEL!=='x')||it?.kind!=='gear'||it.unid||it.uid||it.rar>=4||
     (old.includes('km548-model')&&!old.includes('data-km548-role="family"'))||
     (typeof kmEmanetActive520==='function'&&kmEmanetActive520(it))||
     (typeof KMLOWER546!=='undefined'&&KMLOWER546.currentId?.(it,it.slot)))return old;
  const key=id(it);
  if(key==null||!Object.hasOwn(coords,key))return old;
  const [i,x,y]=coords[key],page=pages[i],rarity=Math.max(0,Math.min(3,it.rar|0));
  load(i);
  return '<span class="km554 km554-p'+i+'" aria-hidden="true"><span class="km554-fallback">'+old+'</span><span class="km554-portrait" data-km554="'+key+'" style="background-image:url('+page[0]+');background-size:1000% '+(page[1]/64*100)+'%;background-position:'+100*x/9+'% '+100*y/(page[1]/64-1)+'%;--km554-tint:'+tint[rarity]+'"></span></span>';
 };
 return Object.freeze({});
})();
