/* 593 · Panel düzeni: body.duz593 sınıfı (CSS 593_duzen.css), çanta ayrıntısına kapat düğmesi, sosyal rozeti minimap'e çakışmasız bağlama.
   Varsayılan açık; Ayarlar · Panel düzeni ile kapanır (SET.duzen593=false). Kare başı iş yok: yalnız açılış, yeniden boyut ve panel çiziminde. */
const DUZ593={
 on(){return typeof SET!=='object'||!SET||SET.duzen593!==false;},
 apply(){document.body.classList.toggle('duz593',DUZ593.on());DUZ593.place();},
 /* Rozet: aday yerler sırayla denenir, HUD düğmelerine değmeyen ilk yer seçilir. Kapalıyken özgün satır içi stil geri gelir. */
 place(){const r=document.getElementById('kmBrorestRoster'),m=document.getElementById('mmw');if(!r)return;
  if(r.dataset.o593===undefined)r.dataset.o593=r.style.cssText;
  if(!DUZ593.on()||!m){r.style.cssText=r.dataset.o593;return;}
  const b=m.getBoundingClientRect();if(b.width<20||b.height<20){r.style.cssText=r.dataset.o593;if((DUZ593.n=(DUZ593.n||0)+1)<20)setTimeout(DUZ593.later,500);return;}DUZ593.n=0;
  const W=innerWidth,w=86,h=44,g=6;
  const busy=[...document.querySelectorAll('#hud button,#hud #info,#hud #plate,#drwb10,#pka,#upq,#ctx,#hud .gold')].map(e=>{const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')return null;const q=e.getBoundingClientRect();return q.width>4&&q.height>4?q:null}).filter(Boolean);
  const hit=(x,y)=>busy.some(q=>x<q.right&&x+w>q.left&&y<q.bottom&&y+h>q.top);
  const cand=[[b.left-g-w,b.bottom-h],[b.left-g-w,b.top],[b.right-w,b.bottom+g],[b.left-g-w,b.bottom+g]];
  let c=cand.find(([x,y])=>x>=4&&y>=0&&x+w<=W-2&&!hit(x,y))||cand[0];
  const set=(k,v)=>r.style.setProperty(k,v,'important');
  set('top',Math.round(c[1])+'px');set('left',Math.round(c[0])+'px');set('right','auto');},
 q:0,
 later(){if(DUZ593.q)return;DUZ593.q=requestAnimationFrame(()=>{DUZ593.q=0;DUZ593.place();});},
 /* Panel çizildikten sonra: tür işareti ve dar ekranda ayrıntı katmanına kapat. */
 post(){DUZ593.later();const pn=document.getElementById('panel');if(!pn)return;pn.dataset.d593=PANEL||'';
  if(!DUZ593.on()||PANEL!=='inv')return;const tw=document.querySelector('#pBody .inv5>.tipw');
  if(!tw||tw.querySelector('.tip0')||tw.querySelector('.x593'))return;
  const x=document.createElement('button');x.type='button';x.className='x593';x.textContent='×';x.setAttribute('aria-label',T16('Ayrıntıyı kapat','Close details'));
  tw.prepend(x);}
};
/* renderPanel sıcak: sarmalamak yerine #pBody içeriği değişince bir kez (kanca_gocu kapısı). */
{const pb=document.getElementById('pBody');if(pb)new MutationObserver(()=>{try{DUZ593.post();}catch(e){}}).observe(pb,{childList:true});}
{const _hl=hudLayout;hudLayout=function(){const r=_hl.apply(this,arguments);try{DUZ593.later();}catch(e){}return r;};}
/* ---------- ayar ---------- */
{const _sh=setHTML;setHTML=function(){const h=_sh.apply(this,arguments);
 return h+`<div class="li"><span>${T16('Panel düzeni','Panel layout')}</span><button class="btn sm" data-duz593="1">${DUZ593.on()?T16('Yeni','New'):T16('Eski','Classic')}</button></div>`;};}
document.addEventListener('click',e=>{const t=e.target;const x=t&&t.closest&&t.closest('.x593');
 if(x){e.preventDefault();e.stopPropagation();SEL=null;try{renderPanel();}catch(_){}return;}
 const b=t&&t.closest&&t.closest('[data-duz593]');if(!b)return;SET.duzen593=!DUZ593.on();try{saveSet();}catch(_){}
 b.textContent=DUZ593.on()?T16('Yeni','New'):T16('Eski','Classic');DUZ593.apply();},true);
addEventListener('resize',()=>DUZ593.later(),{passive:true});
addEventListener('orientationchange',()=>setTimeout(()=>DUZ593.later(),250),{passive:true});
new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.id==='kmBrorestRoster'){DUZ593.later();return;}}).observe(document.body,{childList:true});
DUZ593.apply();
