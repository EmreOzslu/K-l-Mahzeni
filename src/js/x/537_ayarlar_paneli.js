/* 537: improve the existing settings UI without replacing setting controls or saving code. */
{
 const sync537=b=>{
  const bar=b.querySelector('.tabs15'),search=b.querySelector('.sq26 input');
  if(!bar||!search)return;
  b.dataset.settings537='';
  bar.setAttribute('role','group');
  bar.setAttribute('aria-label',T16('Ayar kategorileri','Settings categories'));
  search.setAttribute('aria-label',T16('Tüm ayarlarda ara','Search all settings'));
  if(!bar.dataset.ready537){
   bar.dataset.ready537='';
   bar.addEventListener('click',()=>sync537(b));
   bar.addEventListener('keydown',e=>{
    const set=[...bar.querySelectorAll('button[data-st]')],i=set.indexOf(e.target);
    if(i<0||e.altKey||!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
    e.preventDefault();e.stopPropagation();
    const j=e.key==='Home'?0:e.key==='End'?set.length-1:(i+(e.key==='ArrowRight'?1:-1)+set.length)%set.length;
    const id=set[j].dataset.st;set[j].click();
    b.querySelector('.tabs15 [data-st="'+id+'"]')?.focus({preventScroll:true});
   });
   search.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&search.value){e.preventDefault();e.stopPropagation();search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));}
   });
   const empty=b.querySelector('.nf26');
   if(empty){empty.setAttribute('role','status');empty.setAttribute('aria-live','polite');}
  }
  for(const control of bar.querySelectorAll('[data-st]'))control.setAttribute('aria-pressed',String(control.classList.contains('on')));
 };
 const render537=renderPanel;
 renderPanel=function(){
  const r=render537.apply(this,arguments),b=document.getElementById('pBody');
  if(b){if(PANEL==='set')sync537(b);else delete b.dataset.settings537;}
  return r;
 };
 const close537=closePanel;
 closePanel=function(){const b=document.getElementById('pBody');if(b)delete b.dataset.settings537;return close537.apply(this,arguments);};
}
