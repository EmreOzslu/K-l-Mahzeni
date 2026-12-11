/* ================= 1.0.7+ · Mobil menü çekmecesi: tek ☰ düğmesi → Çanta, Beceriler, Pasif, Parti, Ayarlar, Kale Portalı ================= */
const DRW10={el:null,btn:null,on:false};
function drwItems10(){return[['◫','Çanta',()=>togglePanel('inv')],['✦','Beceriler',()=>togglePanel('skills')],['⌘','Pasif ağaç',()=>togglePanel('pas')],['⚑','Parti',()=>togglePanel('net')],['⚙','Ayarlar',()=>togglePanel('set')],['⌂','Kale portalı',()=>townPortal()]];}
function drwToggle10(v){DRW10.on=v==null?!DRW10.on:v;if(!DRW10.el){const d=document.createElement('div');d.id='drw10';d.innerHTML=drwItems10().map((it,i)=>`<button data-drw="${i}"><i>${it[0]}</i><span>${it[1]}</span></button>`).join('');
  {let t0=null;d.addEventListener('pointerdown',e=>{t0=e.target.closest('[data-drw]')?{x:e.clientX,y:e.clientY,id:e.pointerId}:null;e.stopPropagation();});
  d.addEventListener('pointercancel',()=>{t0=null;});
  d.addEventListener('pointerup',e=>{const s=t0;t0=null;const b=e.target.closest('[data-drw]');if(!s||!b||s.id!==e.pointerId||Math.hypot(e.clientX-s.x,e.clientY-s.y)>=8)return;e.preventDefault();e.stopPropagation();const it=drwItems10()[+b.dataset.drw];drwToggle10(false);try{sfx('ui_tab');}catch(x){}try{it[2]();}catch(x){}});}document.body.appendChild(d);DRW10.el=d;}
 DRW10.el.classList.toggle('on',DRW10.on);if(DRW10.btn)DRW10.btn.classList.toggle('on',DRW10.on);}
setInterval(()=>{try{const show=MODE==='play'&&(document.body.classList.contains('mob')||document.body.classList.contains('hud-mob')||document.body.classList.contains('hud-pc'))&&!document.body.classList.contains('tv10');if(!DRW10.btn){if(!show)return;const b=document.createElement('button');b.id='drwb10';b.className='dia';b.setAttribute('aria-label','Menü');b.textContent='☰';
  b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();drwToggle10();});document.body.appendChild(b);DRW10.btn=b;}DRW10.btn.style.display=show?'':'none';if(!show&&DRW10.on&&!DRW10.pad)drwToggle10(false);}catch(e){}},700);
addEventListener('pointerdown',e=>{if(DRW10.on&&!e.target.closest('#drw10,#drwb10'))drwToggle10(false);},true);
