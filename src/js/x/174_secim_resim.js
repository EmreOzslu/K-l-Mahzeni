/* 174 · 2D creator folios. The form is the source of truth, including keyboard and translated class cards. */
{
 const root=document.getElementById('createO'),cards=document.getElementById('clsCards');
 if(root&&cards){
  const palette={
   sovalye:'#d38457',bekci:'#75ab97',cadi:'#8198d1',rahip:'#bb6675',
   avci:'#9ba776',arbalet:'#c99d68',rahibe:'#ab8cab',dansci:'#a6b7d3'
  };
  const folio=document.createElement('div'),store=new Map(),pending=new Set();
  folio.className='classArt174';
  folio.setAttribute('aria-hidden','true'); /* The same class name is already read from the selected control. */
  root.prepend(folio);
  let selected='';
  function visible174(on){
   root.classList.toggle('art174-on',on);
   document.body.classList.toggle('creator-art174',on);
  }
  function show174(id,im){
   if(selected!==id||root.classList.contains('hide'))return;
   folio.style.setProperty('--art-ink',palette[id]);
   folio.replaceChildren(im);
   visible174(true);
  }
  function sync174(){
   const id=root.classList.contains('hide')?'':cards.querySelector('[data-cls][aria-pressed="true"]')?.dataset.cls;
   if(id===selected)return;
   selected=id;
   if(!id||!Object.hasOwn(palette,id)){visible174(false);folio.replaceChildren();return;}
   const existing=store.get(id);
   if(existing){show174(id,existing);return;}
   if(typeof VIT1083!=='undefined'&&VIT1083.sinif(id)){/* oynanabilir sınıflar resim değil: güvertede oyundaki model (1083) */visible174(true);folio.replaceChildren();return;}
   // Clear the old portrait immediately; pending or failed loads use the same matte.
   visible174(true);
   folio.style.setProperty('--art-ink',palette[id]);folio.replaceChildren();
   const u='assets/intro/class-'+id+'.webp?v='+((id==='arbalet'||id==='dansci')?'folio2':(id==='sovalye'||id==='cadi')?'guverte1':'folio1'),first=!pending.has(id);
   if(first)pending.add(id);
   GORSEL744.resim(u,first?im=>{pending.delete(id);if(!im.naturalWidth)return;im.alt='';im.decoding='async';store.set(id,im);show174(id,im);}:undefined);
  }
  new MutationObserver(sync174).observe(root,{attributes:true,attributeFilter:['class']});
  new MutationObserver(sync174).observe(cards,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});
  /* No WebGL frame behind the folio. A failed portrait load is not a 3D fallback. */
  if(typeof render==='function'){
   const draw=render;
   render=function(){
    if(typeof MODE!=='undefined'&&MODE==='create'&&root.classList.contains('art174-on'))return;
    return draw.apply(this,arguments);
   };
  }
  sync174();
  addEventListener('vitrin1083yok',()=>{selected='';sync174();});/* 3B kurulamazsa eski portre */
 }
}
