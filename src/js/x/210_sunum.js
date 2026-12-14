/* Ön yüz ve yolcu kaydı: olayla çalışır, oyun döngüsüne iş eklemez. */
{
 const logo=$('#startO .fr5logo'),rail=$('#clsCards'),creator=$('#createO'),plate=creator?.querySelector('.folioPlate178');
 if(logo?.querySelector('#s1title')&&!logo.querySelector('.kmMark210')){
  const h=document.createElement('h1');h.className='kmMark210';h.textContent='Ashbelow';
  const wordmark=document.createElement('img');wordmark.src='assets/ashbelow-wordmark.svg';wordmark.alt='Ashbelow';
  wordmark.style.cssText='width:100%;max-width:100%;animation:none;filter:none';
  wordmark.addEventListener('load',()=>h.replaceChildren(wordmark),{once:true});logo.prepend(h);
 }
 const name=$('#cName'),err=$('#cErr');
 if(name&&err){
  const n=document.createElement('span');n.id='kmNameLen210';n.setAttribute('aria-hidden','true');
  name.previousElementSibling?.append(n);
  name.setAttribute('aria-describedby','cErr');err.setAttribute('aria-live','polite');
  const state=()=>{
   const s=name.value.length+' / '+name.maxLength;if(n.textContent!==s)n.textContent=s;
   const bad=String(name.classList.contains('bad'));if(name.getAttribute('aria-invalid')!==bad)name.setAttribute('aria-invalid',bad);
  };
  name.addEventListener('input',state);state();
  new MutationObserver(state).observe(name,{attributes:true,attributeFilter:['class']});
 }
 if(rail&&creator&&plate){
  const nav=document.createElement('div'); nav.className='kmNav210';nav.setAttribute('role','group');
  nav.innerHTML='<button type="button" aria-controls="clsCards">‹</button><output aria-live="polite"></output><button type="button" aria-controls="clsCards">›</button>';
  plate.after(nav);
  const [prev,out,next]=nav.children;
  const update=()=>{
   const items=Array.from(rail.querySelectorAll('[data-cls]')),i=items.findIndex(b=>b.getAttribute('aria-pressed')==='true'),en=document.documentElement.lang==='en';
   if(i<0)return;
   nav.setAttribute('aria-label',en?'Browse classes':'Sınıflara göz at');
   prev.setAttribute('aria-label',en?'Previous class':'Önceki sınıf');next.setAttribute('aria-label',en?'Next class':'Sonraki sınıf');
   const s=String(i+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0');if(out.textContent!==s)out.textContent=s;
  };
  const step=e=>{
   const items=Array.from(rail.querySelectorAll('[data-cls]')),i=items.findIndex(b=>b.getAttribute('aria-pressed')==='true');if(i<0||!items.length)return;
   items[(i+(e.currentTarget===next?1:items.length-1))%items.length].click();
   e.currentTarget.focus({preventScroll:true});update();
  };
  prev.addEventListener('click',step);next.addEventListener('click',step);
  const obs=new MutationObserver(update);
  obs.observe(rail,{childList:true});
  obs.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  update();
 }
 const panel=$('#panel');
 if(panel){
  panel.setAttribute('role','dialog');panel.setAttribute('aria-labelledby','pTitle');
  let shown=!panel.classList.contains('hide'),opener=null;
  document.addEventListener('focusin',e=>{
   if(!shown&&!panel.contains(e.target)&&e.target.matches('button:not(:disabled),a[href]'))opener=e.target;
  });
  new MutationObserver(()=>{
   const open=!panel.classList.contains('hide');if(open===shown)return;
   shown=open;
   if(open){if(typeof OG131!=='undefined'&&OG131.dev==='kb'&&!panel.contains(document.activeElement))$('#pClose')?.focus({preventScroll:true});}
   else{
    const old=opener;opener=null;
    if(old?.isConnected&&old.getClientRects().length&&(document.activeElement===document.body||panel.contains(document.activeElement)))old.focus({preventScroll:true});
   }
  }).observe(panel,{attributes:true,attributeFilter:['class']});
 }
}
