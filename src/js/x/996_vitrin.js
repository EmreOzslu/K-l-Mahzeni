/* 996 · Vitrin: ana menünün sağında son oynanan dört kahraman, altında + ile açılan geri kalanı.
   Karta basınca o kahraman sahneye çıkar (698); sahnedekine bir daha basınca oyun sürer. Kayda yazmaz, yalnız etkin yuvayı seçer.
   73_front'un showTitle'ı her açılışta çizer; kare başına iş yok. Kapatma: ?c996=0 */
const VITRIN996=(()=>{
 const AK=acik710(996),T=(a,b)=>T16(a,b),S={ac:false,n:0},st=document.getElementById('startO');let el=null,imza='';
 const POR={sovalye:'assets/intro/class-sovalye.webp?v=guverte1',cadi:'assets/intro/class-cadi.webp?v=guverte1'};
 const ad=c=>typeof semanticLabel473==='function'?semanticLabel473(CLASSES[c].n):CLASSES[c].n;
 const ne=t=>{if(!t)return'';const d=Math.max(0,Date.now()-t)/6e4,h=d/60,g=h/24;return d<2?T('Az önce','Just now'):h<1?T((d|0)+' dk önce',(d|0)+'m ago'):h<24?T((h|0)+' saat önce',(h|0)+'h ago'):g<2?T('Dün','Yesterday'):g<60?T((g|0)+' gün önce',(g|0)+'d ago'):T((g/30|0)+' ay önce',(g/30|0)+'mo ago');};
 function liste(){const L=[];for(let i=0;i<NSLOT;i++){const m=slotMeta(i);if(m&&classPlayable406(m.cls))L.push(Object.assign({i},m));}return L.sort((a,b)=>b.t-a.t||a.i-b.i);}
 function kart(m,k){const on=m.i===SLOT;return `<button type="button" class="v9k${on?' on':''}" data-v996="${m.i}" style="--k:${k}" aria-pressed="${on}" aria-label="${esc(m.name)}, ${esc(ad(m.cls))}, ${T('seviye','level')} ${m.lvl}${on?', '+T('devam et','continue'):''}"><i style="background-image:url(${POR[m.cls]})"></i><span><b>${esc(m.name)}</b><small>${esc(ad(m.cls))}</small><em>${m.ilah?T('İlah ','Divine ')+m.ilah:T('Sv ','Lv ')+m.lvl}${m.fl?' · '+T(m.fl+'. kat','Floor '+m.fl):''}</em></span><u>${on?T('Devam et','Continue'):ne(m.t)}</u></button>`;}
 /* oyuncunun verdiği ad çevrilmez ("Sis" → "Mist" olmasın) */const koru=b=>{const n=b&&b.firstChild;if(n&&typeof TRD12!=='undefined'){TRD12.add(n);if(typeof TRV111!=='undefined')TRV111.set(n,n.nodeValue);}};
 function ciz(){if(!AK||!st)return;const L=liste(),d4=L.slice(0,4),geri=L.slice(4);
  if(!el){el=document.createElement('nav');el.className='v996';(st.querySelector('.fr5w')||st).appendChild(el);el.addEventListener('click',bas);}
  el.setAttribute('aria-label',T('Son oynanan karakterler','Recently played characters'));el.hidden=!L.length;st.classList.toggle('v996v',!!L.length);if(!L.length){imza='';el.textContent='';return;}
  if(!geri.length)S.ac=false;const dolu=Array.from({length:NSLOT},(_,i)=>slotMeta(i)).every(Boolean);
  const h=`<h2>${T('Kahramanların','Your heroes')}</h2><div class="v9l${S.ac?' ac':''}">${(S.ac?L:d4).map(kart).join('')}</div>
   <button type="button" class="v9a" data-v996="${geri.length?'ac':'yeni'}" ${geri.length?`aria-expanded="${S.ac}"`:dolu?'disabled':''}><i aria-hidden="true">${S.ac?'−':'+'}</i>${geri.length?S.ac?T('Daralt','Show fewer'):T(geri.length+' kahraman daha',geri.length+' more'):T('Yeni kahraman','New hero')}</button>`;
  if(h!==imza){const k=el.querySelector('.v9l'),y=k?k.scrollTop:0;el.innerHTML=h;imza=h;el.querySelector('.v9l').scrollTop=y;S.n++;el.querySelectorAll('.v9k b').forEach(koru);}
  if(typeof MENU698!=='undefined'&&MENU698.S.r){MENU698.kadraj();MENU698.bak();}
  st.style.setProperty('--v9p',`url(${POR[(slotMeta(SLOT)||L[0]).cls]})`);}
 function bas(e){const b=e.target.closest('[data-v996]');if(!b||b.disabled||MODE!=='title')return;const v=b.dataset.v996;
  if(v==='yeni'){document.getElementById('bNew').click();return;}
  if(v==='ac'){S.ac=!S.ac;try{sfx('ui_tab');}catch(x){}ciz();el.querySelector('.v9a').focus({preventScroll:true});return;}
  const i=+v,bc=document.getElementById('bCont');if(i===SLOT){if(bc&&!bc.disabled&&!bc.classList.contains('hide'))bc.click();return;}
  try{sfx('equip');}catch(x){}setSlot(i);if(typeof MENU698!=='undefined'){MENU698.S.dn=0;MENU698.S.dv=0;}showTitle(true);const y=el.querySelector(`[data-v996="${i}"]`);if(y)y.focus({preventScroll:true});}
 return{AK,S,ciz,liste,koru};})();
