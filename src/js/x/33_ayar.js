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
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ana33="go"]');if(!b)return;
 try{save();}catch(_){}closePanel();MODE='title';$('#hud').classList.add('hide');showTitle();});
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL==='set')ayar33();}catch(e){console.warn('ayar33',e);}return r;};}
