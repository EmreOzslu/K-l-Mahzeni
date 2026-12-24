/* 178 · Yolcu kaydı: kural ve kayıt koduna dokunmadan portreyi ve seçim akışını öne çıkarır. */
{
 const c=$('#createO'),cl=c?.querySelector('.cl'),right=c?.querySelector('.cr'),rail=$('#clsCards'),info=$('#clsInfo');
 if(c&&cl&&right&&rail&&info){
  c.classList.add('folio178');
  const head=document.createElement('header');head.className='folioHead178';
  head.innerHTML='<i aria-hidden="true">◈</i><span>ASHBELOW</span><b></b>';
  const plate=document.createElement('aside');plate.className='folioPlate178';plate.setAttribute('aria-hidden','true');
  plate.innerHTML='<span></span><div></div>';
  const railHeader=document.createElement('div');railHeader.className='folioRailHead178';
  railHeader.innerHTML='<span></span><small></small>';
  cl.insertBefore(railHeader,rail);c.prepend(head);c.append(plate);
  const title=(tr,en)=>typeof LANG12!=='undefined'&&LANG12==='en'?en:tr;
  let opened=true,key='',railX=0;
  function reveal(b){
   if(!b)return;const r=rail.getBoundingClientRect(),q=b.getBoundingClientRect();
   if(q.left<r.left)rail.scrollLeft+=q.left-r.left;
   else if(q.right>r.right)rail.scrollLeft+=q.right-r.right;
  }
  rail.addEventListener('scroll',()=>{railX=rail.scrollLeft;},{passive:true});
  rail.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey)return;
   const b=e.target.closest('[data-cls]');if(!b)return;
   const items=Array.from(rail.querySelectorAll('[data-cls]:not(:disabled)'));let i=items.indexOf(b);if(i<0)return;
   const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
   if(dir)i=(i+dir+items.length)%items.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=items.length-1;else return;
   e.preventDefault();e.stopPropagation();items[i].click();const sel=rail.querySelector('[aria-pressed="true"]');sel?.focus({preventScroll:true});reveal(sel);
  });
  function refresh(){
   head.querySelector('b').textContent=title('YOLCU KAYDI','PASSENGER REGISTER');
   railHeader.querySelector('span').textContent=title('SINIF SEÇİMİ','CHOOSE A CLASS');
   const active=rail.querySelector('[aria-pressed="true"]'),items=Array.from(rail.querySelectorAll('[data-cls]'));
   const i=items.indexOf(active);if(i<0)return;
   const id=active.dataset.cls,n=i+1,idx=String(n).padStart(2,'0');
   railHeader.querySelector('small').textContent=idx+' / '+String(items.length).padStart(2,'0');
   plate.querySelector('span').textContent=title('KÜL DENİZİ • YOLCU DOSYASI','ASH SEA • PASSENGER DOSSIER');
   plate.querySelector('div').textContent=idx+' / '+String(items.length).padStart(2,'0');
   rail.setAttribute('role','group');rail.setAttribute('aria-label',title('Sekiz sınıf','Eight classes'));
   for(const item of items){
    const slug=item.dataset.cls,alt=slug==='arbalet'||slug==='dansci',version=alt?'folio2':slug==='sovalye'||slug==='cadi'?'guverte1'/* 1083: oyundan çekilmiş kare */:'folio1';
    item.style.setProperty('--folioThumb','url("assets/intro/class-'+slug+'.webp?v='+version+'")');
   }
   const old=info.querySelector(':scope > .folioDetail178');
   if(old){old.querySelector('summary').textContent=title('Nitelikler ve beceriler','Attributes and skills');}
   else{
    const aux=[info.querySelector('.cbars'),info.querySelector('.sub'),info.querySelector('.skr')].filter(Boolean);
    if(aux.length){
     const d=document.createElement('details'),s=document.createElement('summary');d.className='folioDetail178';s.textContent=title('Nitelikler ve beceriler','Attributes and skills');
     d.open=opened;d.append(s,...aux);info.append(d);d.addEventListener('toggle',()=>{if(d.isConnected)opened=d.open;});
    }
   }
   const name=$('#cName');if(name)name.setAttribute('aria-label',title('Karakterinin adı','Character name'));
   const hc=$('#cHCw'),hardTitle=hc?.querySelector('b'),hardInfo=hc?.querySelector('small');
   if(hardTitle)hardTitle.textContent=title('Tek Can','One Life');
   if(hardInfo)hardInfo.textContent=title('Ölürsen hayalete dönüşürsün. +%30 ganimet, +%20 tecrübe.','On death you become a ghost. +30% loot, +20% experience.');
   if(key!==id){key=id;reveal(active);railX=rail.scrollLeft;}
   else if(Math.abs(railX-rail.scrollLeft)>1)rail.scrollLeft=railX;
  }
  const _r=renderCreate;renderCreate=function(){const r=_r.apply(this,arguments);refresh();return r;};
  new MutationObserver(()=>{if(!c.classList.contains('hide'))refresh();}).observe(document.documentElement,{attributeFilter:['lang'],attributes:true});
 }
}
