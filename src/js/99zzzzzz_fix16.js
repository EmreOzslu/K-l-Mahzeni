/* ================= R1 · Hata avı (Y1 Y2 Y3 Y4 Y6 Y9 F19) =================
   Y3 · Canlanınca görünmez karakter. Kök nedenler (yeniden üretildi):
     a) "Takla → 1,5 sn görünmezlik" eşya etkisi (07d_extra) PAYLAŞILAN malzemelerin opaklığını .35 yapar, yalnız kendi tick'i 1'e döndürür;
        o sırada "İkinci Nefes" hayaleti (63_innov ghostVis) malzemeleri klonlayıp sonra ESKİLERİ geri takınca .35 kalıcı olur.
     b) Kül Arenası girişi (86_net10) P.dead=false yapar ama rig'i görünür yapmaz.
     c) Hayaletteyken bölge değişirse GHZ5 sayacı kalede de işler ve orada öldürür.
   Çözüm: tek "görünürlük bekçisi" — temiz durumdayken (ölü değil, hayalet değil, görünmezlik yok) rig görünür ve her malzeme ilk görülen opaklığına döner. */
const FIX16={t:0,seen:new WeakMap()};
function pClean16(){return typeof P!=='undefined'&&P&&P.rig&&!P.dead&&!(typeof GHZ5!=='undefined'&&GHZ5)&&!(P.uinv>0);}
function visFix16(force){if(!pClean16())return 0;const r=P.rig;let n=0;if(!r.root.visible){r.root.visible=true;n++;}
 r.root.traverse(m=>{const mt=m.material;if(!mt||Array.isArray(mt)||m.userData.own)return;let s=FIX16.seen.get(mt);
  if(!s){/* ilk kez temizken görüldü: bunu taban say (hayalet klonu değilse) */if(mt.opacity<.6&&!force)return;s={op:Math.max(mt.opacity,.6),tr:mt.transparent};FIX16.seen.set(mt,s);return;}
  if(mt.opacity<s.op-.05){mt.opacity=s.op;mt.transparent=s.tr;n++;}});
 if(n&&!FIX16.warned){FIX16.warned=1;try{console.warn('fix16: oyuncu görünürlüğü onarıldı',n);}catch(e){}}return n;}
XTICK.push(()=>{const now=performance.now();if(now<FIX16.t)return;FIX16.t=now+500;try{visFix16();}catch(e){}});
/* her diriliş yolundan sonra anında onar (düğmeler eski başvuruyu tutabilir; bekçi 0,5 sn içinde yine yakalar) */
{const _rs=respawn;respawn=function(){const r=_rs.apply(this,arguments);try{visFix16(true);}catch(e){}return r;};}
{const _nr=netRevived;netRevived=function(){const r=_nr.apply(this,arguments);try{visFix16(true);}catch(e){}return r;};}
{const _ae=arenaEnter;arenaEnter=function(){const r=_ae.apply(this,arguments);try{if(P&&!P.dead&&P.rig)P.rig.root.visible=true;$('#deadO').classList.add('hide');}catch(e){}return r;};}
/* hayaletteyken bölge değişirse hayaleti bitir (kalede ölmesin), görünümü geri al */
{const _sz=switchZone;switchZone=function(){try{if(typeof GHZ5!=='undefined'&&GHZ5){GHZ5=null;const h=document.getElementById('gh5');if(h)h.remove();ghostVis(false);P.ifr=1;P.hp=Math.max(P.hp,ST.maxHp*.3);}}catch(e){}return _sz.apply(this,arguments);};}
/* Y2 · Safari kumanda donması. Kök neden (WebKit): sayfa odağı (first responder) kaybolunca navigator.getGamepads() güncellenmeyi keser;
   ekrana dokunmak odağı geri verir. Odağı bir düğmede bırakmayız, odak kaybında geri alırız; kumanda bağlıyken odak 3 sn'den uzun yoksa bir kez ipucu. */
const SAF16=/^((?!chrome|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent)||/iP(ad|hone|od)/.test(navigator.platform||'')||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const PADF16={lost:0,hint:0};
function padFocus16(){try{const a=document.activeElement;if(a&&a!==document.body&&!/INPUT|TEXTAREA/.test(a.tagName)&&a.blur)a.blur();if(document.hasFocus&&!document.hasFocus()&&window.focus)window.focus();}catch(e){}}
{const _pc=padClick;padClick=function(){const r=_pc.apply(this,arguments);try{padFocus16();}catch(e){}return r;};}
['fullscreenchange','webkitfullscreenchange'].forEach(n=>document.addEventListener(n,()=>setTimeout(padFocus16,60)));
addEventListener('pageshow',padFocus16);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(padFocus16,60);});
setInterval(()=>{try{if(typeof PAD==='undefined'||!PAD.on)return;if(document.hasFocus&&document.hasFocus()){PADF16.lost=0;return;}
 padFocus16();const now=performance.now();if(!PADF16.lost)PADF16.lost=now;
 if(now-PADF16.lost>3000&&!PADF16.hint&&MODE==='play'){PADF16.hint=1;msg(T16('Kumanda yanıt vermiyorsa ekrana bir kez dokun (Safari odağı kaybetti)','If the controller stops responding, tap the screen once (Safari lost focus)'));}}catch(e){}},1000);
function T16(tr,en){try{return typeof LANG12!=='undefined'&&LANG12==='en'?en:tr;}catch(e){return tr;}}
/* Y6/Y9 · Safari: müzik "medya" sayılıyor (Şimdi Çalıyor, medya tuşları müziği durduruyor), tam ekrandan gereksiz çıkış.
   Medya tuşları/kilit ekranı oyunu kontrol etmesin: oynat/duraklat/atla işleyicileri boş; AudioContext kesintisini (iOS 'interrupted') ilk girdide toparla. */
if('mediaSession' in navigator){try{const ms=navigator.mediaSession;try{ms.metadata=new MediaMetadata({title:'Kül Mahzeni',artist:'',album:''});}catch(e){}
 for(const a of['play','pause','stop','seekbackward','seekforward','seekto','previoustrack','nexttrack'])try{ms.setActionHandler(a,()=>{});}catch(e){}}catch(e){}}
function auWake16(){try{if(typeof AU!=='undefined'&&AU.ctx&&AU.ctx.state!=='running'&&!document.hidden){const p=AU.ctx.resume();if(p&&p.catch)p.catch(()=>{});}}catch(e){}}
addEventListener('pointerdown',auWake16,true);addEventListener('keydown',auWake16,true);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(auWake16,200);});
/* tam ekran: oyun sırasında istemeden çıkılırsa küçük "⛶ Tam ekran" düğmesi; iPhone Safari'de tam ekran API yok → bir kez "Ana Ekrana Ekle" ipucu */
{let fsWant=0;const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
 const btn=()=>{let b=document.getElementById('fs16');if(!b){b=document.createElement('button');b.id='fs16';b.type='button';b.textContent='⛶';b.title=T16('Tam ekrana dön','Back to fullscreen');b.className='hide';
  b.addEventListener('click',e=>{e.stopPropagation();const d=document.documentElement;try{(d.requestFullscreen?d.requestFullscreen({navigationUI:'hide'}):d.webkitRequestFullscreen&&d.webkitRequestFullscreen());}catch(x){}b.classList.add('hide');padFocus16();});document.body.appendChild(b);}return b;};
 const ch=()=>{try{if(fsEl()){fsWant=1;btn().classList.add('hide');}else if(fsWant&&MODE==='play'){btn().classList.remove('hide');}}catch(e){}};
 document.addEventListener('fullscreenchange',ch);document.addEventListener('webkitfullscreenchange',ch);
 setTimeout(()=>{try{const ios=/iP(hone|od)/.test(navigator.platform||'')||(/iPhone/.test(navigator.userAgent));const sa=navigator.standalone||matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches;
  if(ios&&!sa&&!(document.fullscreenEnabled||document.webkitFullscreenEnabled)&&!localStorage.getItem('km_a2hs16')){localStorage.setItem('km_a2hs16','1');msg(T16('Tam ekran için: Paylaş → <b>Ana Ekrana Ekle</b> ile oyunu uygulama gibi aç','For fullscreen: Share → <b>Add to Home Screen</b>'));}}catch(e){}},9000);}
/* Y4 · kumandayla tıklayınca odak başa atlıyordu. Kök neden: padClick eski düğmenin konumunu tıklamadan SONRA ölçüyor; panel yeniden
   çizildiyse düğme kopuk → konum (0,0) → sol üstteki öğe seçiliyordu. Tıklamadan ÖNCE imza alınır, düğme koptuysa aynı veri/metin/konumdaki öğeye dönülür. */
function pfFind16(S){const L=focusables();if(!L.length||!S)return null;const sg=L.map(b=>pfSig(b));let i=-1;
 if(S.ds!=='{}')i=sg.findIndex(s=>s.ds===S.ds&&s.tag===S.tag&&s.tx===S.tx);if(i<0&&S.ds!=='{}')i=sg.findIndex(s=>s.ds===S.ds&&s.tag===S.tag);
 if(i<0&&S.tx)i=sg.findIndex(s=>s.tx===S.tx&&s.tag===S.tag);
 if(i<0){let bd=1e9;sg.forEach((s,k)=>{const d=Math.hypot(s.x-S.x,s.y-S.y);if(d<bd){bd=d;i=k;}});}return L[i]||null;}
function pfMark16(b){if(!b)return;const sv=sfx;sfx=()=>{};try{padMark(b);}finally{sfx=sv;}}
{const _pc=padClick;padClick=function(){const b0=PFE&&PFE.isConnected?PFE:null;const S=b0?pfSig(b0):null;const r=_pc.apply(this,arguments);
 if(S&&b0){const fix=()=>{try{if(b0.isConnected){if(PFE!==b0&&focusables().includes(b0))pfMark16(b0);return;}const c=pfFind16(S);if(c&&c!==PFE)pfMark16(c);}catch(e){}};
  requestAnimationFrame(fix);setTimeout(fix,70);setTimeout(fix,250);}return r;};}
/* kare başında: odak koptuysa (gecikmeli yeniden çizim) önce imzadan geri yükle; yoksa çekirdek ilk öğeye atlardı */
{const _up=updatePad;updatePad=function(){try{if(PFE&&!PFE.isConnected&&PFSIG&&(PANEL||MODE!=='play')){const c=pfFind16(PFSIG);if(c)pfMark16(c);}}catch(e){}return _up.apply(this,arguments);};}
/* F19 · kumandayla ayarlar: L1/R1 ayar sekmeleri arasında gezer, odak seçilen sekmeye gelir (d-pad ile içeri inilir) */
{let pv4=0,pv5=0;const _up=updatePad;updatePad=function(){let d=0;try{const g=PANEL==='set'?padGet():null;if(g){const B=i=>{const b=g.buttons[i];return!!b&&(b.pressed||b.value>.5);};
  const a=B(4),c=B(5);if(a&&!pv4)d=-1;if(c&&!pv5)d=1;pv4=a;pv5=c;}else{pv4=pv5=0;}}catch(e){}
 const r=_up.apply(this,arguments);
 if(d)try{const bar=document.querySelector('#pBody .tabs15');if(bar){const T=[...bar.querySelectorAll('[data-st]')];const i=T.findIndex(t=>t.classList.contains('on'));const n=T[(i+d+T.length)%T.length];
  if(n){n.click();const on=()=>{const x=document.querySelector('#pBody .tabs15 [data-st="'+n.dataset.st+'"]');if(x)pfMark16(x);};on();requestAnimationFrame(on);}}}catch(e){}
 return r;};}
/* B33 · dönen 3 yedek (10 dk'da bir, yalnız sağlam kayıt) + Ayarlar → Hesap'ta geri yükleme listesi */
const BK16={n:3,key:i=>SAVEK+'_bk16_'+i,last:0,lastSave:0};
function bkList16(){const L=[];for(let i=0;i<BK16.n;i++){try{const raw=localStorage.getItem(BK16.key(i));if(!raw)continue;const d=JSON.parse(raw);if(d&&CLASSES[d.cls])L.push({i,t:d._t||0,lvl:d.lvl,fl:d.maxFloor||d.floor||1,g:d.gold||0,cls:d.cls,raw});}catch(e){}}return L.sort((a,b)=>b.t-a.t);}
function bkTake16(){try{if(MODE!=='play')return;const raw=localStorage.getItem(SAVEK);if(!raw)return;const d=JSON.parse(raw);if(!d||!CLASSES[d.cls]||!(d.lvl>0))return;
 const L=bkList16();if(L.length&&L[0].raw===raw)return;let slot=0,old=1e18;for(let i=0;i<BK16.n;i++){const e=L.find(x=>x.i===i);const t=e?e.t:-1;if(t<old){old=t;slot=i;}}
 try{localStorage.setItem(BK16.key(slot),raw);}catch(e){/* kota: en eskiyi silip bir kez daha dene */try{localStorage.removeItem(BK16.key(slot));localStorage.setItem(BK16.key(slot),raw);}catch(x){}}
 BK16.last=Date.now();}catch(e){}}
setTimeout(bkTake16,60000);setInterval(bkTake16,600000);
function bkRestore16(i){const e=bkList16().find(x=>x.i===i);if(!e)return;if(!confirm(T16('Bu yedeğe dönülsün mü? Şu anki ilerleme bu yedeğin üstüne yazılır (şu anki kayıt da önce yedeklenir).','Restore this backup? Current progress will be replaced (it is backed up first).')))return;
 try{const cur=localStorage.getItem(SAVEK);if(cur)localStorage.setItem(SAVEK+'_once16',cur);}catch(x){}
 BK16.rest=e.raw;window.__noSave16=1;try{if(typeof SV5!=='undefined'){SV5.d=0;clearTimeout(SV5.t);SV5.t=0;}}catch(x){}localStorage.setItem(SAVEK,e.raw);setTimeout(()=>location.reload(),150);}
{const _sv=save;save=function(){if(window.__noSave16)return;return _sv.apply(this,arguments);};}
if(window.__saveNow){const _sn=window.__saveNow;window.__saveNow=function(){if(window.__noSave16)return;return _sn.apply(this,arguments);};}
/* I94 · kayıt durumu: gerçek yazımda sağ üstte kısa ⎙; Ayarlar'da son kayıt / son yedek saati */
{const S=localStorage,_s=S.setItem;S.setItem=function(k,v){if(window.__noSave16&&k===SAVEK&&v!==BK16.rest)return;/* geri yüklemeden sonra hiçbir yazım yedeği ezemez */const r=_s.apply(this,arguments);try{if(k===SAVEK){BK16.lastSave=Date.now();sv16Flash();}}catch(e){}return r;};}
let SVF16=0;function sv16Flash(){const now=performance.now();if(now-SVF16<4000)return;SVF16=now;let e=document.getElementById('sv16');if(!e){e=document.createElement('div');e.id='sv16';e.textContent='⎙';document.body.appendChild(e);}
 e.classList.remove('on');void e.offsetWidth;e.classList.add('on');}
function hm16(t){if(!t)return '—';const d=new Date(t);return d.toLocaleDateString('tr-TR',{day:'2-digit',month:'2-digit'})+' '+d.toTimeString().slice(0,5);}
/* B34 · üs çevrimdışı üretimi iki kez sayılmasın: bu cihazda görülen en yeni çalışma zamanı (wt) saklanır; eski bir kayıt/bulut kopyası
   geri yüklenince üretim o zamandan değil en yeni wt'den hesaplanır (en yeni kazanır) */
{const _bw=bWork11;bWork11=function(b){let key=null;try{if(b&&b.k){key='km_bwt16_'+SAVEK+'_'+b.k;const hw=+localStorage.getItem(key)||0;if(b.wt&&hw>b.wt)b.wt=Math.min(hw,Date.now());}}catch(e){}
 const r=_bw.apply(this,arguments);try{if(key&&b.wt)localStorage.setItem(key,String(b.wt));}catch(e){}return r;};}
/* B31 · isteğe bağlı hata raporu (varsayılan KAPALI): açıksa ve hesapla giriş yapılmışsa yeni hata türleri Firestore errors/{gün}/r altına gider
   (oturum başına en çok 5, 30 sn arayla; yalnız uid, sürüm, tarayıcı, bölge ve hata metni — kişisel veri yok). Kural: firestore.rules */
const ER16={sent:0,last:0,seen:new Set()};
async function errSend16(k,m,z){try{if(!SET.err16||ER16.sent>=5||typeof accOn!=='function'||!accOn()||!accReady())return;const now=Date.now();if(now-ER16.last<30000)return;
 const key=String(m).slice(0,120);if(ER16.seen.has(key))return;ER16.seen.add(key);ER16.sent++;ER16.last=now;const t=await accTok();const day=new Date().toISOString().slice(0,10);
 const f={uid:{stringValue:ACC.uid},v:{stringValue:String(KMVER)},ua:{stringValue:navigator.userAgent.slice(0,160)},k:{stringValue:String(k).slice(0,12)},m:{stringValue:String(m).slice(0,400)},z:{stringValue:String(z||'-').slice(0,24)},t:{integerValue:String(now)}};
 await fetch(`https://firestore.googleapis.com/v1/projects/${FB5.projectId}/databases/(default)/documents/errors/${day}/r`,{method:'POST',headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({fields:f})});}catch(e){}}
{const _ep=errPush10;errPush10=function(kind,m){const r=_ep.apply(this,arguments);try{if(SET.err16&&kind!=='uyarı'){const e=ERR10[ERR10.length-1];if(e)errSend16(e.k,e.m,e.z);}}catch(x){}return r;};}
/* Ayarlar → Hesap: kayıt durumu, yedek listesi, hata raporu anahtarı */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='set')return r;const b=$('#pBody');if(!b||b.querySelector('.bk16'))return r;
 const d=document.createElement('div');d.className='clw bk16';d.dataset.t14='hesap';
 const f=()=>{const L=bkList16();return `<div class="row"><b>${T16('Kayıt','Save')}</b> <small>${T16('son kayıt','last save')} ${hm16(BK16.lastSave)} · ${T16('son yedek','last backup')} ${hm16(L[0]&&L[0].t)}</small></div>`+
  (L.length?L.map(e=>`<div class="row"><small>${hm16(e.t)} · ${esc((CLASSES[e.cls]||{}).n||e.cls)} ${e.lvl}. sv · ${T16('kat','floor')} ${e.fl}</small> <button type="button" class="btn sm" data-bk16="${e.i}">${T16('Geri yükle','Restore')}</button></div>`).join(''):`<small style="opacity:.7">${T16('Henüz yedek yok (oyunda 10 dk\'da bir alınır).','No backups yet (taken every 10 min in game).')}</small>`)+
  `<div class="row">${T16('Hata raporlarını otomatik gönder','Send error reports automatically')} <button type="button" class="btn sm" data-er16="1">${SET.err16?T16('Açık','On'):T16('Kapalı','Off')}</button></div><small style="opacity:.7">${T16('İsteğe bağlı. Yalnız hata metni, sürüm ve tarayıcı gider; giriş yapılmış olmalı.','Optional. Only error text, version and browser are sent; requires sign-in.')}</small>`;};
 d.innerHTML=f();d.onclick=ev=>{const x=ev.target.closest('[data-bk16],[data-er16]');if(!x)return;if(x.dataset.bk16!=null)bkRestore16(+x.dataset.bk16);else{SET.err16=!SET.err16;saveSet();d.innerHTML=f();}};
 b.appendChild(d);}catch(e){}return r;};}
/* Y1 · kafa yamulması: kahraman kafası/gövdesi için son katmanda sınır + NaN koruması (eklenen += katmanları birikip taşamasın).
   Sınırlar animasyonlardaki en uç değerlerin biraz üstünde: eğilme ±0,8 (ANIMS hd ±0,75), dönüş ±0,7, yana yatma ±0,15; gövde yatması ±0,2 */
const HD16={n:0};
function cl16(o,k,m){const v=o[k];if(v!==v){o[k]=0;HD16.n++;return;}if(v>m){o[k]=m;HD16.n++;}else if(v<-m){o[k]=-m;HD16.n++;}}
{const _ar=animRig;animRig=function(r,dt,s){const ret=_ar.apply(this,arguments);try{if(r&&r.hero10&&r.head){const h=r.head.rotation;cl16(h,'x',.8);cl16(h,'y',.7);cl16(h,'z',.15);
  if(r.body){cl16(r.body.rotation,'z',.2);cl16(r.body.rotation,'x',1.5);}if(r.chest){cl16(r.chest.rotation,'z',.45);}}}catch(e){}return ret;};}
/* Y9 · iPad: müzik <audio> (sessiz tuşunu yok sayar) efektler Web Audio (sessiz tuşuna uyar) → biri duyulup öbürü duyulmuyordu.
   Safari 16.4+ Audio Session: tek oturum 'playback' → ikisi birlikte duyulur. Müzik öğeleri AirPlay/uzak oynatmaya kapalı (medya cihazı sanılmasın). */
try{if(navigator.audioSession&&SAF16)navigator.audioSession.type='playback';}catch(e){}
function auEl16(el){try{if(!el||el.__f16)return;el.__f16=1;el.disableRemotePlayback=true;el.setAttribute('x-webkit-airplay','deny');el.setAttribute('playsinline','');el.setAttribute('controlslist','nodownload noplaybackrate');}catch(e){}}
{const AC=window.AudioContext||window.webkitAudioContext;if(AC&&AC.prototype.createMediaElementSource){const _c=AC.prototype.createMediaElementSource;AC.prototype.createMediaElementSource=function(el){auEl16(el);return _c.apply(this,arguments);};}}
try{if(typeof MU6!=='undefined'){auEl16(MU6.d);auEl16(MU6.b);}if(typeof SN12!=='undefined')auEl16(SN12.mus);}catch(e){}
