/* AYAR33 · Ayarlar: sık kullanılanlar açık, seyrek olanlar her sekmede "Gelişmiş ayarlar" altında; üstte Ana menü düğmesi.
 Sekme yapısı (ST15) ve satırların kendisi aynen kalır; yalnız seyrek satırlar kendi katlanır bölümüne taşınır.
 Yeni satır eklenirse ve listede yoksa temel kalır. Liste dışı kalan her şey sık kabul edilir. */
const ADV33=/Pil modu|Film greni|Renk körlüğü|Ekran sarsıntısı|Fener havuzu|Kayıt kodu|Kaydı sil|TURN|Performans profili|Öğrenilen kalite|Tam çözünürlük|Sistemler seviyeyle|Kusursuz|Yankı ruhları|Kale hedef|Önemsiz bildirim|DualShock|Kenar yumuşatma|Efekt dokuları|Çizim|Karakter fiziği|Hasar sayıları|Efekt yoğunluğu/i;
function ayar33(){const b=$('#pBody');if(!b||!b.querySelector('.tabs15')||b.querySelector('.adv33'))return;
 const groups={};
 for(const e of [...b.children]){if(!e.dataset.t14||e.classList.contains('tabs15')||e.classList.contains('sub')||e.tagName==='DETAILS')continue;
  if(ADV33.test((e.textContent||'').slice(0,60)))(groups[e.dataset.t14]=groups[e.dataset.t14]||[]).push(e);}
 for(const k in groups){const L=groups[k];const d=document.createElement('details');d.className='adv33';d.dataset.t14=k;d.innerHTML=`<summary>Gelişmiş ayarlar (${L.length})</summary>`;
  L[L.length-1].after(d);for(const e of L)d.appendChild(e);}
 if(!b.querySelector('[data-ana33]')){const r=document.createElement('div');r.className='clw ana33';r.dataset.ana33=1;
  r.innerHTML='<span class="lb26">Ana menü</span><span class="bg26"><button type="button" class="btn sm" data-ana33="go">Ana menüye dön</button></span>';
  const at=b.querySelector('.sq26')||b.querySelector('.tabs15');at.after(r);}}
/* Ana menü ve "Karakter değiştir": kaydı HEMEN yaz (save() 2,5 sn gecikmeli ve MODE play değilse yazmıyordu → son ilerleme kayboluyordu),
   sonra sayfayı temiz yükle (eski karakterin modeli, bineği, yoldaşı, efektleri sahnede kalıyordu). Karakter değiştir yüklemeden sonra listeyi açar. */
function flush33(){try{if(!window.__noSave16&&MODE==='play'&&window.__saveNow)window.__saveNow();}catch(e){console.warn('save33',e);}}
function home33(slots){flush33();try{if(slots)sessionStorage.setItem('km_slots33','1');}catch(_){}MODE='title';try{closePanel();}catch(_){}location.reload();}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-ana33="go"],[data-set="slots"]');if(!t||MODE!=='play')return;
 e.stopImmediatePropagation();e.preventDefault();home33(t.dataset.set==='slots');},true);
try{if(sessionStorage.getItem('km_slots33')){sessionStorage.removeItem('km_slots33');let n=0;const iv=setInterval(()=>{n++;const so=$('#startO');
 if(MODE==='title'&&so&&!so.classList.contains('hide')&&typeof showSlots==='function'){clearInterval(iv);try{showSlots();}catch(_){}}else if(n>80)clearInterval(iv);},250);}}catch(_){}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL==='set')ayar33();}catch(e){console.warn('ayar33',e);}return r;};}
/* Etiketler: bölge silinince elemanları da silinsin (yalnız gizleniyordu, her katta birikiyordu);
   listeden çıkmış ama ekranda kalmış etiket donup kalmasın (saniyede bir: o anki bölgenin listesinde olmayan görünür etiket gizlenir) */
{const _dz=disposeZone;disposeZone=function(z){try{if(z&&z!==TOWN&&z.labels)for(const L of z.labels)if(L.el){L.el.remove();L.el=null;}}catch(_){}return _dz.apply(this,arguments);};}
setInterval(()=>{try{if(MODE!=='play'||!Z||!Z.labels)return;const own=new Set();for(const L of Z.labels)if(L.el)own.add(L.el);
 for(const el of LBL.querySelectorAll('.lbl.npc:not(.pl)'))if(!own.has(el)&&el.style.display!=='none')el.style.display='none';}catch(_){}},1000);
