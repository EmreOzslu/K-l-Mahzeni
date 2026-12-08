/* V1-03 · Ayarlar → Oyun: "Hazır animasyon" aç/kapa (SET.klip). 125_klip.js her karede SET.klip===false'a bakar; ek kanca gerekmez. */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='set')return r;const b=$('#pBody');if(!b||b.querySelector('.klip130'))return r;
 const d=document.createElement('div');d.className='clw n26 klip130';d.dataset.n26=1;d.dataset.t14='oyun';
 const f=()=>`<span class="lb26">${T16('Hazır animasyon','Motion clips')}</span><span class="bg26"><button type="button" class="btn sm" data-klip130="1">${SET.klip===false?T16('Kapalı','Off'):T16('Açık','On')}</button></span><small style="display:block;color:#8a7a5a">${T16('Şövalye yürü/koş/bekle için hazır klip; kapalıysa prosedürel.','Prebuilt clips for Knight walk/run/idle; when off, procedural motion.')}</small>`;
 d.innerHTML=f();d.onclick=ev=>{if(!ev.target.closest('[data-klip130]'))return;SET.klip=SET.klip===false;saveSet();d.innerHTML=f();};
 const ah=[...b.querySelectorAll('.sub')].find(x=>/Akış ve his|Flow and feel/.test(x.textContent)),ac=ah&&ah.nextElementSibling;/* V7-24: Akış ve his grubunun altına */
 if(ac&&ac.classList.contains('clw'))ac.after(d);else{const p=b.querySelector('.hz64')||b.querySelector('.bat14')||b.querySelector('.tabs15');if(p)p.after(d);else b.firstChild.before(d);}}catch(e){}return r;};}
