/* ===== x120 · V3-15 · Panellerde tek arama kutusu: yazılana uyan eşya vurgulanır =====
   Tek bileşen: srch120() kutusu; çanta, sandık, satıcı/zanaat istasyonları ve her eşya hücreli panelde aynı.
   Eşya hücreleri cellHTML sarılarak data-sr120 anahtarıyla işaretlenir (render sırasında, ek DOM taraması yok);
   liste satırları (.li, .card, .st116 seçenekleri) metinleriyle eşleşir. Uyan: altın çerçeve; uymayan: soluk.
   Ad, taban, tür (yuva), nadirlik ve özellik metinleri aranır; Türkçe harfler gevşek (ı=i, ş=s …).
   Arama paneli yeniden çizmez: yazarken yalnız sınıflar değişir. Sorgu panel+istasyon başına saklanır. Kare maliyeti yok. */
const SR120={it:[],q:{},min:5,corpus:new WeakMap()}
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
/* Aynı eşyanın metnini her tuşta yeniden biçimlendirme. Görülen tüm kaynaklar
   değişiklik için karşılaştırılır; tanımsız teçhizatın gizli ad/özelliklerine dokunulmaz.
   Yeni panel çiziminde ve dil değişiminde önbellek geçersizdir. */
function srIndexed120(it){if(!it||typeof it!=='object')return srText120(it)
 const hidden=it.kind==='gear'&&it.unid
 const a=[typeof LANG12!=='undefined'?LANG12:null,it.kind,it.base,it.unid,it.slot,it.rar,it.k]
 if(!hidden)a.push(it.name,it.desc,it.asp?.k)
 try{
 if(it.slot&&typeof SLN!=='undefined')a.push(SLN[it.slot])
 if(it.rar!=null&&typeof RARN!=='undefined')a.push(RARN[it.rar])
 if(!hidden&&it.kind==='gear')for(const m of it.mods||[]){
  a.push(m.k,m.v,typeof AFFK!=='undefined'?AFFK[m.k]?.t:null,typeof SPT!=='undefined'?SPT[m.k]:null)
  if(typeof AFFK!=='undefined'&&!AFFK[m.k]&&typeof SPT!=='undefined'&&!SPT[m.k]&&typeof WMODS!=='undefined')a.push(WMODS.find(x=>x.k===m.k)?.t)
 }
 if(!hidden&&it.asp&&typeof ASP!=='undefined')a.push(ASP[it.asp.k]?.n)
 if(it.k&&typeof CURR!=='undefined')a.push(CURR[it.k]?.n)
 if(it.k&&typeof MATS!=='undefined')a.push(MATS[it.k]?.n)
 }catch(e){return srText120(it)}
 const old=SR120.corpus.get(it)
 if(old&&old.a.length===a.length&&a.every((v,i)=>Object.is(v,old.a[i])))return old.t
 const t=srText120(it);SR120.corpus.set(it,{a,t});return t}
function srMark120(e,w,ok=false){
 const h=w&&ok,d=w&&!ok,cl=e.classList
 if(cl.contains('sr120h')!==!!h)cl.toggle('sr120h',!!h)
 if(cl.contains('sr120d')!==!!d)cl.toggle('sr120d',!!d)
}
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
if(!W){srMark120(e,false)
return}
 const ok=m(srIndexed120(it))
if(ok)hit++
srMark120(e,true,ok)})
B.querySelectorAll('.li,.card,.st116i').forEach(e=>{if(e.querySelector('[data-sr120]')||e.closest('.sr120'))return
n++
if(!W){srMark120(e,false)
return}
 const ok=m(srNorm120(e.textContent))
if(ok)hit++
srMark120(e,true,ok)})
if(box){const c=box.querySelector('.sr120n')
const label=W?hit+'/'+n:''
if(c&&c.textContent!==label)c.textContent=label
if(box.classList.contains('on')!==!!W)box.classList.toggle('on',!!W)}
return {hit,n}}
{const _rp=renderPanel
renderPanel=function(){SR120.it.length=0;SR120.corpus=new WeakMap()
/* 55_qol'ün eski çanta süzgeci (#invq, eşyayı gizler) bu tek kutuya devredildi: vurgular, gizlemez */
try{QVINQ=''}catch(e){}
 const ae=document.activeElement,key=srKey120(),owner=P,had=ae&&ae.dataset&&ae.dataset.sr120q&&SR120.renderKey===key&&SR120.owner===owner&&$('#pBody')?.contains(ae),pos=had?[ae.selectionStart,ae.selectionEnd,ae.selectionDirection]:null
 if(SR120.owner&&SR120.owner!==owner)SR120.q={};
 SR120.renderKey=key;SR120.owner=owner
 const r=_rp.apply(this,arguments)
try{const B=$('#pBody'),oq=B&&B.querySelector('#invq')
if(oq)oq.remove()
if(B&&PANEL&&PANEL!=='set'&&PANEL!=='skills'&&PANEL!=='pas'){const cnt=B.querySelectorAll('[data-sr120],.li,.card').length
if(cnt>=SR120.min||PANEL==='inv'||SR120.q[srKey120()]){B.insertAdjacentHTML('afterbegin',srHTML120(SR120.q[srKey120()]))
srApply120()
if(had){const i=B.querySelector('[data-sr120q]')
if(i){i.focus()
try{i.setSelectionRange(...pos)}catch(e){}}}}}}catch(e){}return r}}
function srInput120(e){const t=e.target
if(!t||!t.dataset||!t.dataset.sr120q||!$('#pBody')?.contains(t)||!PANEL||e.isComposing)return
const query120=t.value.slice(0,30);if(t.value!==query120)t.value=query120
SR120.q[srKey120()]=query120
srApply120()}
document.addEventListener('input',srInput120,true)
document.addEventListener('compositionend',srInput120,true)
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.sr120x')
if(!b)return
SR120.q[srKey120()]=''
 const i=b.parentNode.querySelector('input')
if(i)i.value=''
srApply120()},true)
/* yazarken oyun kısayolları tetiklenmesin (I, K, 1-4 …) */
addEventListener('keydown',e=>{const t=e.target
if(t&&t.dataset&&t.dataset.sr120q){if(e.code==='Escape'&&!e.isComposing){e.preventDefault();e.stopImmediatePropagation();t.blur()
return}e.stopPropagation()}},true)
