/* KAYIT263 · V8-04 · Üç kuşak kayıt yedeği ve elle geri yükleme
 Eski güvenlik ağı (99i_safe10) yalnız tek yedek tutar ve 3 dk'da bir üzerine yazar: bir hata kaydı sessizce bozarsa (seviye düşmesi,
 çantanın boşalması) 3 dk sonra yedek de bozulur. Burada üç kuşak var: A (3 dk), B (A'dan, 30 dk'da bir), C (B'den, günde bir).
 Şüpheli düşüşte (seviye 3+ düştü ya da dolu çanta boşaldı) kuşaklar DÖNMEZ, eski sağlam kopyalar korunur ve hata kaydına yazılır.
 Ana kayıt okunamazsa eski ağdan sonra sırayla A → B → C denenir. Ayarlar → "Kayıt yedekleri": listeden onayla geri yükle.
 Kare başına iş: yok (3 dk'lık zamanlayıcı). Kayıt biçimine dokunmaz; yedek = ham kaydın kopyası + küçük özet. */
const KYT263={G:['a','b','c'],age:{b:30*60e3,c:24*3600e3}};
function kytKey263(g,k){return (k||SAVEK)+'_y263'+g;}
function kytMeta263(raw){const m=saveMeta10(raw);return m?{...m,t:m.t||Date.now()}:null;}
function kytGet263(g,k){try{const s=localStorage.getItem(kytKey263(g,k));if(!s)return null;const o=JSON.parse(s);if(!o||typeof o.raw!=='string'||!o.raw)return null;
 const m=o.m;if(!m||typeof m.name!=='string'||!Object.prototype.hasOwnProperty.call(CLASSES,m.cls)||!Number.isFinite(+m.lvl)||+m.lvl<=0||!Number.isInteger(m.inv)||m.inv<0){o.m=kytMeta263(o.raw);if(!o.m)return null;}
 if(!Number.isFinite(o.at))o.at=+o.m.t||Date.now();return o;}catch(e){return null;}}
function kytPut263(g,o,k){try{localStorage.setItem(kytKey263(g,k),JSON.stringify(o));return true;}catch(e){return false;}}
function kytTick263(){try{if(MODE!=='play')return;const raw=localStorage.getItem(SAVEK);if(!raw)return;const m=kytMeta263(raw);if(!m)return;
 const A=kytGet263('a');if(A&&A.m.name===m.name&&A.m.cls===m.cls&&(m.lvl<=A.m.lvl-3||(A.m.inv>5&&m.inv===0))&&kytMeta263(A.raw)){
  try{errPush10('kayıt','şüpheli düşüş: lv '+A.m.lvl+'→'+m.lvl+', çanta '+A.m.inv+'→'+m.inv+' · yedekler korundu');}catch(e){}return;}
 const now=Date.now(),B=kytGet263('b'),C=kytGet263('c');
 if(B&&(!C||now-C.at>KYT263.age.c)&&kytMeta263(B.raw))kytPut263('c',B);
 if(A&&(!B||now-B.at>KYT263.age.b)&&kytMeta263(A.raw))kytPut263('b',A);
 kytPut263('a',{at:now,m,raw});}catch(e){}}
setInterval(kytTick263,180000);
/* ana kayıt bozuksa eski ağdan sonra kuşakları dene */
{const _ls=loadSave;loadSave=function(){const r=_ls.apply(this,arguments);if(r)return r;try{const k=SAVEK,raw=localStorage.getItem(k);if(!raw)return r;if(kytMeta263(raw))return r;
 for(const g of KYT263.G){const o=kytGet263(g,k);if(!o||!kytMeta263(o.raw))continue;localStorage.setItem(k+'_bozuk263',raw);localStorage.setItem(k,o.raw);
  let r2;try{r2=_ls.apply(this,arguments);}finally{if(!r2&&SAVEK===k&&localStorage.getItem(k)===o.raw)localStorage.setItem(k,raw);}
  if(r2){setTimeout(()=>{try{msg('<b style="color:#ffb060">'+T16('Kayıt okunamadı · yedekten yüklendi','Save unreadable · loaded from backup')+' ('+g.toUpperCase()+')</b>');}catch(e){}},1500);return r2;}}}catch(e){}return r;};}
function kytAgo263(t){const s=Math.max(0,(Date.now()-t)/1000);return s<90?Math.round(s)+' sn':s<5400?Math.round(s/60)+' dk':s<172800?Math.round(s/3600)+' sa':Math.round(s/86400)+' gün';}
function kytOpen263(){const k=SAVEK,L=KYT263.G.map(g=>[g,kytGet263(g,k)]).filter(x=>x[1]);
 let bak=null;try{const b=localStorage.getItem(k+'_bak10');const m=b&&kytMeta263(b);if(m)bak={at:m.t,m,raw:b};}catch(e){}if(bak)L.push(['eski',bak]);
 const li=L.length?L.map(([g,o])=>`<div class="li"><span>${g.toUpperCase()} · ${esc(o.m.name)} · ${T16('sv','lv')} ${esc(String(o.m.lvl))} · ${kytAgo263(o.at)} ${T16('önce','ago')}</span><button class="btn sm" data-k263="${g}">${T16('Geri yükle','Restore')}</button></div>`).join('')
  :`<span>${T16('Henüz yedek yok. Oyun 3 dakikada bir yedek alır.','No backups yet. The game backs up every 3 minutes.')}</span>`;
 modal(`<div class="rcw kyt263"><small>${T16('KAYIT YEDEKLERİ','SAVE BACKUPS')}</small><h3>${T16('Bu yuva için','For this slot')}</h3>${li}<div class="row"><button class="btn" data-k263="x">${T16('Kapat','Close')}</button></div></div>`,
  o=>{o.querySelectorAll('[data-k263]').forEach(b=>b.onclick=()=>{const g=b.dataset.k263;if(g==='x')return modalClose();const e=L.find(x=>x[0]===g);if(!e)return;
   let fresh=null;try{fresh=g==='eski'?localStorage.getItem(k+'_bak10'):kytGet263(g,k)?.raw;}catch(x){}
   if(SAVEK!==k||fresh!==e[1].raw||!kytMeta263(fresh)){modalClose();msg(T16('Yedek değişti veya okunamıyor. Yeniden aç.','Backup changed or unreadable. Reopen the list.'));return;}
   if(!confirm(T16('Şimdiki ilerleme bu yedekle değişecek (şimdiki kayıt ayrıca saklanır). Emin misin?','Current progress will be replaced by this backup (current save is kept aside). Sure?')))return;
   try{if(SAVEK!==k)return;const cur=localStorage.getItem(k);if(cur)localStorage.setItem(k+'_once263',cur);localStorage.setItem(k,fresh);MODE='menu';location.reload();}catch(x){msg(T16('Geri yüklenemedi','Restore failed'));}});});}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="li"><span>${T16('Kayıt yedekleri (3 kuşak)','Save backups (3 generations)')}</span><button class="btn sm" data-kyt263="1">${T16('Aç','Open')}</button></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kyt263]');if(!b)return;try{closePanel();}catch(x){}setTimeout(kytOpen263,300);});
{const st=document.createElement('style');st.textContent='.kyt263 .li{display:flex;justify-content:space-between;align-items:center;gap:10px}';document.head.appendChild(st);}
