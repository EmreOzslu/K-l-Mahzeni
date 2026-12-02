/* ================= K2 · Ayarlar düzeni: "Görsel" alt başlığı (A7), tek ekran sarsıntısı kontrolü (E5), Kasaba turu + Profiller Ayarlar'da (P5), yeni satırların İngilizcesi (A8).
   Bu modül en sona yüklenir; setHTML çıktısını DOM'a çevirip yeniden sıralar (davranış değişmez) ================= */
const VIS14=['Çizim dokular','Efekt dokuları','Karakter fiziği','Klasik can','Çizim ikonlar','Hasar sayıları','Efekt yoğunluğu','Kenar yumuşatma','Vuruş hissi'];
function migShake14(){try{if(SET.mig14)return;const z=SET.shake===false||(typeof P!=='undefined'&&P&&P.opt&&String(P.opt.shake)==='0');if(z&&SET.shkM==null)SET.shkM=0;SET.shake=true;if(typeof P!=='undefined'&&P&&P.opt)P.opt.shake=1;SET.mig14=1;saveSet();}catch(e){}}
{const _sh=setHTML;setHTML=function(){const h=_sh.apply(this,arguments);try{migShake14();
 const t=document.createElement('template');t.innerHTML=h;const root=t.content;
 for(const li of root.querySelectorAll('.li')){const sp=li.querySelector(':scope>span');if(sp&&sp.textContent.trim()==='Ekran sarsıntısı')li.remove();}
 const blocks=[...root.children].filter(n=>n.classList&&n.classList.contains('clw')&&VIS14.some(k=>n.textContent.includes(k)));
 if(blocks.length>1){const sub=document.createElement('div');sub.className='sub';sub.textContent='Görsel';blocks[0].before(sub);let at=sub;for(const b of blocks){at.after(b);at=b;}}
 const sc=document.createElement('div');sc.innerHTML='<div class="sub">Kısayollar</div><div class="clw"><div class="row"><button class="btn sm" data-k14="tour">🧺 Kasaba turu</button><button class="btn sm" data-k14="armo">Profiller</button></div></div>';
 while(sc.firstChild)root.appendChild(sc.firstChild);
 return t.innerHTML;}catch(e){return h;}};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-k14]');if(!b)return;try{if(b.dataset.k14==='tour')townTour6();else if(b.dataset.k14==='armo')openX('armory');}catch(x){}});
try{Object.assign(EN12D.ui,{'Görsel':'Visual','Kısayollar':'Shortcuts','🧺 Kasaba turu':'🧺 Town tour','Çizim dokular (zemin, duvar, kumaş)':'Painted textures (floor, wall, cloth)','Efekt dokuları (kan, büyü, patlama)':'Effect textures (blood, spell, blast)','Karakter fiziği (pelerin, duruş, yüz)':'Character physics (cape, stance, face)','Yeniden açılışta tam uygulanır.':'Fully applied after a restart.','Kapatınca eski vektör ikonlara döner (yeniden açılışta tam uygulanır).':'Turning it off returns to the old vector icons (fully applied after a restart).'});}catch(e){}
/* ---- P1 · tek tip kapat: ✕ + Esc + dışarı dokun (modal() pencerelerinde, zaten bir Kapat/Vazgeç düğmesi olanlarda; o düğme tıklanır) ---- */
function dismiss14(o){return[...o.querySelectorAll('button')].find(x=>/^(Kapat|Vazgeç|Close|Cancel)$/i.test(x.textContent.trim()))||null;}
{const _m=modal;modal=function(){const o=_m.apply(this,arguments);try{if(o&&o.id==='rcO'){const b=dismiss14(o),card=o.firstElementChild;o._t14=performance.now();
  if(b&&card&&!o.querySelector('.x14')){if(getComputedStyle(card).position==='static')card.style.position='relative';
   const x=document.createElement('button');x.type='button';x.className='x14';x.setAttribute('aria-label','Kapat');x.textContent='✕';x.onclick=()=>b.click();card.appendChild(x);
   if(b.textContent.trim().toLowerCase()==='kapat')b.style.display='none';}
  o.onclick=e=>{if(e.target===o&&performance.now()-(o._t14||0)>400){const d=dismiss14(o);if(d)d.click();}};}}catch(e){}return o;};}
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const o=document.getElementById('rcO');if(!o||o.classList.contains('hide'))return;const d=dismiss14(o);if(d){e.stopImmediatePropagation();e.preventDefault();d.click();}},true);
/* ---- E9 · kale etiketleri: yakında (7 birim) tam ad, uzakta yalnız ikon ---- */
function ic14(t){const s=String(t||'');const m=/^(\p{Extended_Pictographic}️?)/u.exec(s);if(m)return m[1];return /Demirci/.test(s)?'⚒':/Simyac/.test(s)?'⚗':/Sandık/.test(s)?'▣':/Geçit|Işınlan/.test(s)?'✦':/Kumar/.test(s)?'🎲':/Okült/.test(s)?'🔮':/Seyis|Ahır/.test(s)?'🐎':/Kademe/.test(s)?'☠':/Harita/.test(s)?'🗺':'•';}
{const _ul=updateLabels;updateLabels=function(){const r=_ul.apply(this,arguments);try{if(!Z||Z!==TOWN||!Z.labels||typeof P==='undefined'||!P)return r;for(const L of Z.labels){const el=L.el;if(!el||el.style.display==='none')continue;if(el._full==null)el._full=el.innerHTML;const far=dist(L.x,L.z,P.x,P.z)>7;if(far!==!!el._far){el._far=far;el.innerHTML=far?'<span style="font-size:14px">'+esc(ic14(L.t))+'</span>':el._full;}}}catch(e){}return r;};}
/* ---- P11 · açılış pencereleri kuyruğu: başka bir panel/pencere açıkken günlük mühür ve sezon girişi bekler (61_v15, 50_season bu kontrolü çağırır) ---- */
function busy14(){try{if(typeof PANEL!=='undefined'&&PANEL)return true;if(typeof BOON_OPEN!=='undefined'&&BOON_OPEN)return true;const v=id=>{const e=document.getElementById(id);return !!e&&!e.classList.contains('hide')&&getComputedStyle(e).display!=='none';};return v('rcO')||v('boonO')||v('deadO')||v('w4intro')||v('atl7')||v('dly5')||v('s1intro')||v('kmnew');}catch(e){return false;}}
