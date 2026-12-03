/* ================= R1 kalanı · kayıt sağlamlığı (B33 B34 B31 I94; main'de karşılığı yoktu). Y1–Y9 ve F19 main'de 99zzzzzz_fix16 / y16 ile çözüldü, buradan çıkarıldı. ================= */
/* ---------- B33 · Döngüsel 3 yedek + Ayarlar'da "Yedekten geri yükle" ---------- */
const BK14={n:3,key:i=>SAVEK+'_bk14_'+i,meta:()=>SAVEK+'_bk14m'};
function bkMeta14(){try{return JSON.parse(localStorage.getItem(BK14.meta())||'[]')||[];}catch(e){return[];}}
function bkTake14(force){try{if(!force&&MODE!=='play')return false;const raw=localStorage.getItem(SAVEK);if(!raw)return false;const d=JSON.parse(raw);if(!d||!CLASSES[d.cls]||!(d.lvl>0))return false;
 const M=bkMeta14();const h=raw.length+':'+raw.slice(-64);if(M.length&&M[0].h===h)return false;
 /* en eski yuvanın üzerine yaz (M[0] en yeni) */let slot=0;const used=new Set(M.map(m=>m.s));for(let i=0;i<BK14.n;i++)if(!used.has(i)){slot=i;break;}if(used.size>=BK14.n)slot=M[M.length-1].s;
 localStorage.setItem(BK14.key(slot),raw);const m={s:slot,t:Date.now(),lv:d.lvl,n:String(d.name||'').slice(0,20),h};const M2=[m,...M.filter(x=>x.s!==slot)].slice(0,BK14.n);localStorage.setItem(BK14.meta(),JSON.stringify(M2));SV14.bk=m.t;return true;}
 catch(e){return false;}}
setInterval(()=>bkTake14(false),180000);
function bkRestore14(slot){try{const raw=localStorage.getItem(BK14.key(slot));if(!raw)return;const d=JSON.parse(raw);if(!d||!CLASSES[d.cls])return;
 bkTake14(true);/* önce şimdiki durumu da yedekle */localStorage.setItem(SAVEK,raw);msg('Yedek yüklendi · yeniden başlatılıyor');setTimeout(()=>location.reload(),700);}catch(e){msg('Yedek yüklenemedi');}}
function tm14(t){if(!t)return'—';const d=new Date(t);return d.toLocaleDateString('tr-TR',{day:'2-digit',month:'2-digit'})+' '+d.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='set')return r;const b=$('#pBody');if(!b||b.querySelector('.bk14'))return r;
 const d=document.createElement('div');d.className='clw bk14';d.dataset.t14='hesap';
 const f=()=>{const M=bkMeta14();return`<div class="row">Kayıt yedekleri <button type="button" class="btn sm" data-bk14="now">Şimdi yedekle</button></div><small style="display:block;color:#8a7a5a">Son kayıt: ${tm14(SV14.t)} · son yedek: ${tm14(M[0]&&M[0].t)}. Oyun 3 dakikada bir otomatik yedekler (son 3 tutulur).</small>`+
  (M.length?M.map(m=>`<div class="row" style="gap:6px"><span>${tm14(m.t)} · Sv ${m.lv} ${esc(m.n)}</span><button type="button" class="btn sm" data-bk14="${m.s}">Geri yükle</button></div>`).join(''):'<small>Henüz yedek yok.</small>');};
 d.innerHTML=f();d.onclick=ev=>{const x=ev.target.closest('[data-bk14]');if(!x)return;const v=x.dataset.bk14;
  if(v==='now'){try{save();}catch(e){}bkTake14(true);d.innerHTML=f();msg('Yedek alındı');return;}
  if(x.dataset.ok!=='1'){x.dataset.ok='1';x.textContent='Emin misin? (şimdiki ilerleme de yedeklenir)';return;}bkRestore14(+v);};
 b.appendChild(d);}catch(e){}return r;};}

/* ---------- I94 · Kayıt durumu simgesi + son kayıt saati ---------- */
const SV14={t:0,bk:0,shown:0};
{const _sv=save;save=function(){const r=_sv.apply(this,arguments);try{const now=Date.now();SV14.t=now;if(now-SV14.shown>20000&&typeof MODE!=='undefined'&&MODE==='play'){SV14.shown=now;
   let e=document.getElementById('sv14');if(!e){e=document.createElement('div');e.id='sv14';e.textContent='💾';document.body.appendChild(e);}e.title='Kaydedildi '+tm14(now);e.classList.remove('on');void e.offsetWidth;e.classList.add('on');}}catch(e){}return r;};}

/* ---------- B34 · Üs işçileri: aynı zaman aralığı iki kez üretilmesin ----------
   Cihaz, işlediği en son üretim zamanını (wt) yuva başına saklar; bulut eşitlemesi daha eski wt'li kayıt indirirse
   o aralık bu cihazda zaten üretildiği için yeniden üretilmez (en yeni wt kazanır). */
if(typeof bWork11==='function'){const _bw=bWork11;bWork11=function(b){try{if(b&&b.wt){const k='km_wt14_'+SAVEK,m=+localStorage.getItem(k)||0;if(m>b.wt&&m<=Date.now())b.wt=m;}}catch(e){}
  const r=_bw.apply(this,arguments);try{if(b&&b.wt){const k='km_wt14_'+SAVEK,m=+localStorage.getItem(k)||0;if(b.wt>m)localStorage.setItem(k,String(b.wt));}}catch(e){}return r;};}

/* ---------- B31 · İsteğe bağlı hata raporu (varsayılan kapalı) ----------
   Açıksa ve hesapla giriş yapılmışsa, tekilleştirilmiş hatalar dakikada en çok bir kez Firestore errors/{gün}_{uid6}_{özet} belgesine yazılır.
   Kural: firestore.rules → match /errors/{id}. */
const ER14={sent:new Set(),q:0};
function erHash14(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return(h>>>0).toString(36);}
async function erFlush14(){try{if(!SET.errRep14||typeof ACC==='undefined'||!ACC.uid||typeof accOn!=='function'||!accOn()||typeof FB5==='undefined'||!ERR10.length)return;
 const t=await accTok();const day=new Date().toISOString().slice(0,10);let n=0;
 for(const e of ERR10){if(n>=5)break;const m=String(e.m||'').slice(0,400);const id=day+'_'+ACC.uid.slice(0,6)+'_'+erHash14(e.k+m);if(ER14.sent.has(id))continue;ER14.sent.add(id);n++;
  const f={uid:{stringValue:ACC.uid},d:{stringValue:day},k:{stringValue:String(e.k).slice(0,10)},m:{stringValue:m},n:{integerValue:String(e.n||1)},v:{stringValue:String(typeof KMVER!=='undefined'?KMVER:'?')},z:{stringValue:String(e.z||'').slice(0,20)}};
  fetch('https://firestore.googleapis.com/v1/projects/'+FB5.projectId+'/databases/(default)/documents/errors/'+encodeURIComponent(id),{method:'PATCH',headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({fields:f})}).catch(()=>{});}}catch(e){}}
setInterval(erFlush14,60000);
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='set')return r;const b=$('#pBody');if(!b||b.querySelector('.er14'))return r;
 const d=document.createElement('div');d.className='clw er14';d.dataset.t14='hesap';
 const f=()=>`<div class="row">Hata raporu gönder <button type="button" class="btn sm">${SET.errRep14?'Açık':'Kapalı'}</button></div><small style="display:block;color:#8a7a5a">Açıksa ve hesabınla giriş yaptıysan, oyundaki hata kayıtları (yalnız hata metni, sürüm, bölge) geliştiriciye gider. Kişisel veri gönderilmez.</small>`;
 d.innerHTML=f();d.onclick=ev=>{if(!ev.target.closest('button'))return;SET.errRep14=!SET.errRep14;saveSet();d.innerHTML=f();if(SET.errRep14)erFlush14();};
 b.appendChild(d);}catch(e){}return r;};}
