/* ===== x120 · V3-15 · Panellerde tek arama kutusu: yazılana uyan eşya vurgulanır =====
   Tek bileşen: srch120() kutusu; çanta, sandık, satıcı/zanaat istasyonları ve her eşya hücreli panelde aynı.
   Eşya hücreleri cellHTML sarılarak data-sr120 anahtarıyla işaretlenir (render sırasında, ek DOM taraması yok);
   liste satırları (.li, .card, .st116 seçenekleri) metinleriyle eşleşir. Uyan: altın çerçeve; uymayan: soluk.
   Ad, taban, tür (yuva), nadirlik ve özellik metinleri aranır; Türkçe harfler gevşek (ı=i, ş=s …).
   Arama paneli yeniden çizmez: yazarken yalnız sınıflar değişir. Sorgu panel+istasyon başına saklanır. Kare maliyeti yok. */
const SR120={it:[],q:{},min:5}
function srNorm120(s){return String(s||'').toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/â/g,'a').replace(/î/g,'i')}
function srKey120(){return (PANEL||'')+':'+(PANEL==='npc'?NPCK||'':PANEL==='x'?XK||'':'')+':'+(PTAB||'')}
function srText120(it){if(!it)return''
 const hidden=it.kind==='gear'&&it.unid;
 const a=hidden?[it.base,it.kind]:[it.name,it.base,it.kind,it.desc]
try{if(it.slot&&typeof SLN!=='undefined')a.push(SLN[it.slot],it.slot)
if(it.rar!=null&&typeof RARN!=='undefined')a.push(RARN[it.rar])
if(it.kind==='gear'&&!it.unid)for(const m of it.mods||[])a.push(modText(m.k,m.v))
if(it.unid)a.push('tanımsız','unidentified')
if(!hidden&&it.asp&&typeof ASP!=='undefined'&&ASP[it.asp.k])a.push(ASP[it.asp.k].n)
if(it.k&&typeof CURR!=='undefined'&&CURR[it.k])a.push(CURR[it.k].n)
if(it.k&&typeof MATS!=='undefined'&&MATS[it.k])a.push(MATS[it.k].n)}catch(e){}return srNorm120(a.filter(Boolean).join(' '))}
/* hücreleri işaretle */
{const _c=cellHTML
cellHTML=function(it,attr,sel){if(it&&SR120.it.length<4000){SR120.it.push(it)
attr=(attr||'')+` data-sr120="${SR120.it.length-1}"`}return _c.call(this,it,attr,sel)}}
function srHTML120(q){const en=typeof LANG12!=='undefined'&&LANG12==='en'
return `<div class="sr120"><input type="search" data-sr120q="1" value="${esc(q||'')}" placeholder="${PANEL==='inv'?(en?'Search items…':'Eşya ara…'):(en?'Search: name, type, mod… (e.g. ring, fire)':'Ara: ad, tür, özellik… (örn. yüzük, ateş)')}" aria-label="${en?'Search items':'Eşya ara'}" maxlength="30" enterkeyhint="search"><b class="sr120n"></b><button type="button" class="sr120x" aria-label="${en?'Clear':'Temizle'}">✕</button></div>`}
function srApply120(){const B=$('#pBody')
if(!B)return
 const q=srNorm120(SR120.q[srKey120()]||'').trim(),box=B.querySelector('.sr120')
 const W=q?q.split(/\s+/):null
 let hit=0,n=0
 const m=t=>W.every(w=>t.includes(w))
B.querySelectorAll('[data-sr120]').forEach(e=>{const it=SR120.it[+e.dataset.sr120]
n++
if(!W){e.classList.remove('sr120h','sr120d')
return}
 const ok=m(srText120(it))
if(ok)hit++
e.classList.toggle('sr120h',ok)
e.classList.toggle('sr120d',!ok)})
B.querySelectorAll('.li,.card,.st116i').forEach(e=>{if(e.querySelector('[data-sr120]')||e.closest('.sr120'))return
n++
if(!W){e.classList.remove('sr120h','sr120d')
return}
 const ok=m(srNorm120(e.textContent))
if(ok)hit++
e.classList.toggle('sr120h',ok)
e.classList.toggle('sr120d',!ok)})
if(box){const c=box.querySelector('.sr120n')
if(c)c.textContent=W?hit+'/'+n:''
box.classList.toggle('on',!!W)}
return {hit,n}}
{const _rp=renderPanel
renderPanel=function(){SR120.it.length=0
/* 55_qol'ün eski çanta süzgeci (#invq, eşyayı gizler) bu tek kutuya devredildi: vurgular, gizlemez */
try{QVINQ=''}catch(e){}
 const ae=document.activeElement,had=ae&&ae.dataset&&ae.dataset.sr120q,pos=had?ae.selectionStart:0
 const r=_rp.apply(this,arguments)
try{const B=$('#pBody'),oq=B&&B.querySelector('#invq')
if(oq)oq.remove()
if(B&&PANEL&&PANEL!=='set'&&PANEL!=='skills'&&PANEL!=='pas'){const cnt=B.querySelectorAll('[data-sr120],.li,.card').length
if(cnt>=SR120.min||PANEL==='inv'||SR120.q[srKey120()]){B.insertAdjacentHTML('afterbegin',srHTML120(SR120.q[srKey120()]))
srApply120()
if(had){const i=B.querySelector('[data-sr120q]')
if(i){i.focus()
try{i.setSelectionRange(pos,pos)}catch(e){}}}}}}catch(e){}return r}}
document.addEventListener('input',e=>{const t=e.target
if(!t||!t.dataset||!t.dataset.sr120q)return
SR120.q[srKey120()]=t.value.slice(0,30)
srApply120()},true)
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.sr120x')
if(!b)return
SR120.q[srKey120()]=''
 const i=b.parentNode.querySelector('input')
if(i)i.value=''
srApply120()},true)
/* yazarken oyun kısayolları tetiklenmesin (I, K, 1-4 …) */
addEventListener('keydown',e=>{const t=e.target
if(t&&t.dataset&&t.dataset.sr120q){if(e.code==='Escape'){t.blur()
return}e.stopPropagation()}},true)
