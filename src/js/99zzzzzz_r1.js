/* ================= R1 · Hata avı + Safari + kayıt sağlamlığı ================= */

/* ---------- Y1 · Kafa yamulması: tüm katmanlardan sonra kafa dönüşü göğse göre sınırlanır (yaw ±0,6 · pitch ±0,35 · roll ±0,15), NaN sıfırlanır ---------- */
const HEAD14={y:.6,x:.35,z:.15};
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);try{const h=r&&r.head;if(!h)return;const o=h.rotation;
  const c=(v,m)=>v!==v?0:v>m?m:v<-m?-m:v;const x=c(o.x,HEAD14.x),y=c(o.y,HEAD14.y),z=c(o.z,HEAD14.z);if(x!==o.x||y!==o.y||z!==o.z)o.set(x,y,z);}catch(e){}};}

/* ---------- Y2 · Safari'de takılan dokunmatik tuşlar ----------
   Kök neden: iOS bazen pointerup/pointercancel göndermiyor → IN9.ptr'de eski parmak kimliği kalıyor → bekçi "parmak var" sanıp hiç bırakmıyordu;
   yeni bir dokunuşun touchend'i listeyi temizleyince düzeliyordu. Artık gerçek dokunuş sayısı (touches.length) ve parmak yaşı izlenir. */
const IN14={tc:0,pt:new Map()};
{const tc=e=>{IN14.tc=e.touches?e.touches.length:0;};for(const k of['touchstart','touchmove','touchend','touchcancel'])addEventListener(k,tc,{capture:true,passive:true});}
addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')IN14.pt.set(e.pointerId,performance.now());},true);
addEventListener('pointermove',e=>{if(IN14.pt.has(e.pointerId))IN14.pt.set(e.pointerId,performance.now());},true);
{const rm=e=>IN14.pt.delete(e.pointerId);addEventListener('pointerup',rm,true);addEventListener('pointercancel',rm,true);}
setInterval(()=>{try{if(typeof IN9==='undefined'||!IN9.ptr.size)return;const now=performance.now();
 /* ekranda parmak yoksa (touch olayıyla doğrulanmış) ya da 3 sn'dir hareketsiz "basılı" parmaklar → eski kimlikleri at */
 for(const id of [...IN9.ptr]){const t=IN14.pt.get(id)||0;if(IN14.tc===0||now-t>3000){IN9.ptr.delete(id);IN14.pt.delete(id);}}
 if(!IN9.ptr.size)relAll9('stale14');}catch(e){}},500);
for(const id of['s0','s1','s2','s3','s4','sR']){const b=document.getElementById(id);if(!b)continue;
 b.addEventListener('lostpointercapture',()=>{setTimeout(()=>{try{if(IN14.tc===0){const i=+id.slice(1);if(!isNaN(i)&&INP.hold[i]&&!(typeof AIMO!=='undefined'&&AIMO.fire)){INP.hold[i]=false;b.classList.remove('on');}}}catch(e){}},60);});}
addEventListener('pagehide',()=>{try{IN9.ptr.clear();relAll9('pagehide');}catch(e){}});

/* ---------- Y3 · Canlanınca görünmez karakter: tek sıfırlama + bekçi ---------- */
function revive14(){try{if(!P||!P.rig)return;const r=P.rig;r.root.visible=true;
  if(!r.root.parent&&typeof scene!=='undefined')scene.add(r.root);
  if(typeof GHZ5!=='undefined'&&!GHZ5&&typeof ghostVis==='function'){let g=false;r.root.traverse(m=>{if(m.userData&&m.userData.go)g=true;});if(g)ghostVis(false);}
  r.root.traverse(m=>{if(m.isMesh&&m.visible===false&&m.userData.dead14)m.visible=true;});
  if(r.body){r.body.rotation.x=0;r.body.scale.set(1,1,1);}if(r.yaw)r.yaw.position.set(0,0,0);document.body.classList.remove('ghost5');}catch(e){}}
{const _rs=respawn;respawn=function(){const r=_rs.apply(this,arguments);revive14();return r;};}
if(typeof netRevived==='function'){const _nr=netRevived;netRevived=function(){const r=_nr.apply(this,arguments);revive14();return r;};}
/* bekçi: ölü değilken kök görünmezse ya da sahneden düşmüşse geri getir (yarım saniyede bir; kare başı iş yok) */
setInterval(()=>{try{if(typeof MODE==='undefined'||MODE!=='play'||!P||P.dead||!P.rig)return;const r=P.rig.root;
 if(!r.visible||!r.parent||(typeof GHZ5!=='undefined'&&!GHZ5&&document.body.classList.contains('ghost5')))revive14();}catch(e){}},500);

/* ---------- Y4 · Kumandayla panelde odak yerinde kalsın ----------
   padMark imza saklar (veri öznitelikleri + metin + sıra); panel yeniden çizilince 11_pad odağı ilk düğmeye atıyordu → padRe14 aynı öğeyi bulur. */
let PSIG14=null;
function sig14(b,L){const ds={};for(const k in b.dataset)if(k!=='t14')ds[k]=b.dataset[k];return{p:typeof PANEL!=='undefined'?PANEL:null,tag:b.tagName,ds:JSON.stringify(ds),tx:(b.textContent||'').trim().slice(0,40),i:L?L.indexOf(b):-1};}
{const _pm=padMark;padMark=function(b){const r=_pm.apply(this,arguments);try{if(b)PSIG14=sig14(b,focusables());}catch(e){}return r;};}
function padRe14(L){const S=PSIG14;if(!S||!L.length||S.p!==(typeof PANEL!=='undefined'?PANEL:null))return null;let best=null,bs=-1;
 for(let i=0;i<L.length;i++){const b=L[i];if(b.tagName!==S.tag)continue;const g=sig14(b,null);const sc=(g.ds===S.ds&&S.ds!=='{}'?4:0)+(g.tx===S.tx&&S.tx?2:0)+(i===S.i?1:0);if(sc>bs){bs=sc;best=b;}}
 if(bs>=2)return best;return S.i>=0?L[Math.min(S.i,L.length-1)]:null;}
/* sessiz işaret (ses ve kaydırma yok): yeniden çizimden sonra */
function padQuiet14(b){if(typeof PFE!=='undefined'&&PFE&&PFE!==b)PFE.classList.remove('pfoc');PFE=b;b.classList.add('pfoc');try{padBar(b);}catch(e){}}
{const _rp=renderPanel;renderPanel=function(){const had=typeof PFE!=='undefined'&&PFE&&PAD&&PAD.glyph;const r=_rp.apply(this,arguments);
  try{if(had&&!document.body.contains(PFE)){const b=padRe14(focusables());if(b)padQuiet14(b);}}catch(e){}return r;};}

/* ---------- F19 · Ayarlar sekmeleri L1/R1 ile (11_pad'e bağlı yardımcı) ---------- */
function padSetTab14(d){if(typeof ST15==='undefined')return false;const ks=ST15.tabs.map(x=>x[0]);ST15.tab=ks[(ks.indexOf(ST15.tab)+d+ks.length)%ks.length];return true;}

/* ---------- Y6 / Y9 · Safari: müzik Web Audio'da (Now Playing yok), tam ekran sağlamlığı ----------
   iOS/iPadOS ve masaüstü Safari'de müzik <audio> + MediaElementSource yerine AudioBuffer ile çalınır: medya oturumu açılmaz,
   müzik ve efektler aynı bağlamda karışır. Diğer tarayıcılarda değişiklik yok (bellek). Test: localStorage km_bufaud=1. */
const UA14=navigator.userAgent||'';
const IOS14=/iP(hone|ad|od)/.test(UA14)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const SAF14=IOS14||(/Safari\//.test(UA14)&&!/Chrome|Chromium|CriOS|FxiOS|Android|Edg/.test(UA14));
class BufAud14{constructor(src){this.src=src||'';this.loop=false;this.preload='auto';this.crossOrigin=null;this.paused=true;this.volume=1;this._off=0;this._t0=0;this._buf=null;this._n=null;this._out=null;this._ctx=null;this._want=false;this._p=null;}
 _c(){return this._ctx||(typeof AU!=='undefined'&&AU.ctx);}
 _load(){if(this._p)return this._p;const c=this._c();if(!c)return Promise.resolve();
  this._p=fetch(this.src).then(r=>r.arrayBuffer()).then(a=>new Promise((res,rej)=>c.decodeAudioData(a,res,rej))).then(b=>{this._buf=b;if(this._want)this._go();}).catch(e=>{this._p=null;});return this._p;}
 _go(){const c=this._c();if(this._n||!this._buf||!c)return;if(!this._out){this._out=c.createGain();this._out.connect(AU.m||c.destination);}
  const n=c.createBufferSource();n.buffer=this._buf;n.loop=this.loop;n.connect(this._out);const off=this._off%this._buf.duration;n.start(0,off);this._t0=c.currentTime-off;this._n=n;
  n.onended=()=>{if(this._n!==n)return;this._n=null;if(!this.loop){this.paused=true;this._off=0;this._want=false;}};}
 play(){this._want=true;this.paused=false;if(this._buf)this._go();else this._load();return Promise.resolve();}
 pause(){this._want=false;this.paused=true;const c=this._c();if(this._n){if(c&&this._buf)this._off=(c.currentTime-this._t0)%this._buf.duration;try{this._n.onended=null;this._n.stop();}catch(e){}this._n=null;}}
 get currentTime(){const c=this._c();return this._n&&c?(c.currentTime-this._t0):this._off;}
 set currentTime(v){const w=this._want;if(this._n)this.pause();this._off=+v||0;if(w)this.play();}
 load(){this._load();}addEventListener(){}removeEventListener(){}}
if(SAF14||localStorage.getItem('km_bufaud')==='1'){
 const A0=window.Audio;window.Audio=function(src){return new BufAud14(src);};window.Audio.orig14=A0;
 const C=window.AudioContext||window.webkitAudioContext;
 if(C&&C.prototype.createMediaElementSource){const _cm=C.prototype.createMediaElementSource;C.prototype.createMediaElementSource=function(el){
   if(el instanceof BufAud14){el._ctx=this;const g=this.createGain();el._out=g;if(el._want&&el._buf)el._go();return g;}return _cm.call(this,el);};}}
/* medya oturumu: başlık yok, kilit ekranı düğmeleri işlevsiz (oyun "müzik" gibi görünmesin) */
try{if('mediaSession' in navigator){navigator.mediaSession.metadata=null;for(const a of['play','pause','seekbackward','seekforward','previoustrack','nexttrack','stop'])try{navigator.mediaSession.setActionHandler(a,()=>{});}catch(e){}}}catch(e){}
/* iOS: sekmeye dönüşte ve ilk dokunuşta ses bağlamı "interrupted/suspended" ise sürdür */
{const res=()=>{try{if(AU.ctx&&AU.ctx.state!=='running'){const p=AU.ctx.resume();if(p&&p.catch)p.catch(()=>{});}}catch(e){}};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)res();});addEventListener('pointerdown',res,{capture:true,passive:true});addEventListener('pageshow',res);}
/* tam ekran: webkit önekli olaylar; oyundayken düşerse "Tam ekrana dön" düğmesi (tek dokunuş) */
function fsEl14(){return document.fullscreenElement||document.webkitFullscreenElement||null;}
function fsGo14(){try{const d=document.documentElement;const f=d.requestFullscreen||d.webkitRequestFullscreen;if(f&&!fsEl14()){const p=f.call(d,{navigationUI:'hide'});if(p&&p.catch)p.catch(()=>{});}}catch(e){}}
let FSW14=0;
function fsBtn14(on){let b=document.getElementById('fs14');if(!on){if(b)b.remove();return;}if(!b){b=document.createElement('button');b.id='fs14';b.type='button';b.textContent='⛶ Tam ekrana dön';b.onclick=e=>{e.stopPropagation();fsGo14();fsBtn14(false);};document.body.appendChild(b);}
 clearTimeout(b._t);b._t=setTimeout(()=>fsBtn14(false),6000);}
{const ch=()=>{const on=!!fsEl14();if(on){FSW14=1;fsBtn14(false);}else if(FSW14&&typeof MODE!=='undefined'&&MODE==='play'&&!document.hidden&&(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen))fsBtn14(true);
  try{IN9.ptr.clear();relAll9('fs14');}catch(e){}};
 document.addEventListener('webkitfullscreenchange',ch);document.addEventListener('fullscreenchange',ch);}
/* iOS Safari'de (ana ekrana eklenmemişse) bir kez: tam ekran için "Ana ekrana ekle" ipucu */
setTimeout(()=>{try{if(!IOS14||navigator.standalone||matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches||localStorage.getItem('km_a2hs14'))return;
 localStorage.setItem('km_a2hs14','1');msg('<b>iPad/iPhone ipucu:</b> Paylaş ▸ <b>Ana Ekrana Ekle</b> ile oyun tam ekran ve kesintisiz açılır.');}catch(e){}},20000);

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
