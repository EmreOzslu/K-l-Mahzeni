/* 1118 · Sağlam kayıt: save() yazamazsa (tarayıcı deposu dolu ya da kapalı, bozuk alan) hata yutuluyor, oyuncu ilerlemesinin gittiğini bilmiyordu.
   Her gerçek yazımdan sonra kaydın zaman damgası geri okunur. Yazılmadıysa ekranda kalan bir şerit çıkar; ilk başarılı yazımda kendiliğinden kalkar.
   Hiçbir kayıt ya da yedek silinmez. Boş catch'lerde yakalanan kod hataları da (1016 defteri) Ayarlar'daki "Hata kaydı → Kopyala" çıktısına eklenir.
   Kapatma: ?c1118=0 */
const SAGLAM1118=(()=>{
 const off=/[?&]c1118=0\b/.test(location.search),S={off,hata:0,art:0,neden:''},T=(a,b)=>T16(a,b);let el=null;
 const damga=()=>{const r=localStorage.getItem(SAVEK)||'',i=r.lastIndexOf('"_t":');return i<0?0:parseInt(r.slice(i+5,i+20),10)||0;};
 function neden(){try{localStorage.setItem('km_dene1118','1');const ok=localStorage.getItem('km_dene1118')==='1';localStorage.removeItem('km_dene1118');return ok?'buyuk':'kapali';}catch(e){return'kapali';}}
 function goster(){if(!el){el=document.createElement('button');el.id='kayit1118';el.type='button';el.onclick=()=>{el.hidden=true;};document.body.appendChild(el);}
  el.innerHTML=`<b>${T('Kayıt yazılamadı','Save failed')}</b><span>${S.neden==='kapali'?T('Tarayıcı kayda izin vermiyor. Gizli sekmedeysen normal sekmede aç.','The browser is blocking saves. If this is a private tab, use a normal one.'):T('Tarayıcının deposu dolu. Cihazda yer aç, oyunu kapatma.','Browser storage is full. Free up space and keep the game open.')}</span>`;el.hidden=false;}
 S.denetle=t0=>{let t=0;try{t=damga();}catch(e){}if(t>=t0){if(S.art){S.art=0;if(el)el.hidden=true;msg(T('Kayıt yeniden yazılıyor','Saving works again'));}return true;}
  S.hata++;S.art++;S.neden=neden();if(S.art===1||S.art%12===0)goster();return false;};
 if(off)return S;
 {const _sn=window.__saveNow;window.__saveNow=function(){const t0=Date.now(),r=_sn.apply(this,arguments);if(MODE==='play'&&!window.__noSave16){/* Bulut kaydı yerel SAVEK'ye yazmaz; bekleyen/başarısız sunucu kaydını canonical hesap yöneticisi bildirir. */if(typeof protected145==='function'&&protected145()){S.art=0;if(el)el.hidden=true;}else S.denetle(t0);}return r;};}
 {const _er=errReport10;errReport10=function(){const L=(self.__hatalar?self.__hatalar():[]).filter(h=>/^(Type|Reference|Range|Syntax)Error/.test(h.ileti)).slice(0,20);
  return _er.apply(this,arguments)+(S.hata?`\nyazılamayan kayıt ×${S.hata} · ${S.neden}`:'')+(L.length?'\n'+L.map(h=>`[yutulan] ×${h.n} ${h.ileti} · ${h.yer}`).join('\n'):'');};}
 return S;})();
