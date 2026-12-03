/* R1 · bekleyen hatalar (Alfa 1.2 sonrası). En dış katman: dov16'dan sonra sıralanır.
   Y1 kafa yamulması · Y3 canlanınca görünmez karakter. Diğer R1 işleri aynı dosyada aşağıda. */

/* ---------- Y1: kafa z dönüşü birikiyordu (off12 taban yakalama + bt7 geçiş karışımı). Her kare sıfırdan başlat, sonra sınırla ---------- */
{const _ar=animRig;animRig=function(r,dt,s){if(r&&r.head&&(r.knee10||r.hero)&&dt)r.head.rotation.z=0;const res=_ar.apply(this,arguments);
  try{if(r&&r.head&&(r.knee10||r.hero)){const h=r.head.rotation;if(h.z>.15)h.z=.15;else if(h.z<-.15)h.z=-.15;if(h.y>.6)h.y=.6;else if(h.y<-.6)h.y=-.6;if(h.x>.35)h.x=.35;else if(h.x<-.35)h.x=-.35;}}catch(e){}return res;};}

/* ---------- Y3: canlanma tek noktadan: görünürlük, saydamlık, ölçek, sahne ebeveyni ---------- */
function revive14(){try{if(!P||!P.rig)return;const r=P.rig,o=r.root;o.visible=true;if(r.body)r.body.visible=true;
  if(!o.parent)scene.add(o);
  if(!(o.scale.x>.05))o.scale.set(1,1,1);
  if(typeof GHZ5==='undefined'||!GHZ5)o.traverse(m=>{if(!m.material||Array.isArray(m.material)||(m.userData&&m.userData.own))return;
    if(m.userData.go){try{m.material.dispose&&m.material.dispose();}catch(e){}m.material=m.userData.go;m.userData.go=null;}
    const M=m.material;if(M.opacity!==undefined&&M.opacity<.45&&M.blending!==THREE.AdditiveBlending&&!(P.uinv>0))M.opacity=1;});
  document.body.classList.remove('ghost5');}catch(e){}}
{const _re=respawn;respawn=function(){const x=_re.apply(this,arguments);revive14();return x;};}
{const _nr=netRevived;netRevived=function(){const x=_nr.apply(this,arguments);if(!P.dead)revive14();return x;};}
/* ölmüş değilken rig görünmezse (arena sıfırlaması, prolog, sefer, kontrol noktası gibi yollar) 0,4 sn'de bir onar */
{let t14=0;XTICK.push(dt=>{t14+=dt;if(t14<.4)return;t14=0;if(!P||P.dead||!P.rig||(typeof GHZ5!=='undefined'&&GHZ5))return;if(!P.rig.root.visible||!P.rig.root.parent)revive14();});}

/* ---------- Y2: Safari'de beceri/tetik tuşu basılı kalıyor (pointerup kayboluyor; joystick parmağı varken bekçi devreye girmiyor).
   Her dokunma olayında gerçek parmak listesiyle uzlaştır: hiçbir parmağı kalmayan beceri tuşu ve joystick bırakılır ---------- */
function tRec16(e){try{if(!e.touches||MODE!=='play')return;if(Object.values(INP.keys||{}).some(Boolean)||INP.pad)return;const T=e.touches;
  const on=el=>{if(!el)return false;for(let k=0;k<T.length;k++){const t=T[k].target;if(t&&(t===el||el.contains(t)))return true;}return false;};
  for(let i=0;i<5;i++){if(!INP.hold[i])continue;const b=document.getElementById('s'+i);if(b&&!on(b)){INP.hold[i]=false;b.classList.remove('on');
    if(typeof AIMO!=='undefined'&&AIMO.i===i){clearTimeout(AIMO.t);if(AIMO.on)try{aimShow(false);}catch(x){}AIMO.on=false;AIMO.i=-1;AIMO.fire=false;}}}
  if(INP.joy){const tz=document.getElementById('touch');if(tz&&!on(tz)){INP.joy=null;const j=document.getElementById('joy');if(j)j.style.display='none';}}
  if(T.length===0&&typeof IN9!=='undefined')IN9.ptr.clear();}catch(x){}}
for(const t of['touchstart','touchend','touchcancel'])addEventListener(t,e=>{if(t==='touchstart')tRec16(e);else setTimeout(()=>tRec16(e),0);},{capture:true,passive:true});
/* yakalama kaybolursa (Safari düğmeyi yeniden çizince) bırak */
for(let i=0;i<5;i++){const b=document.getElementById('s'+i);if(b)b.addEventListener('lostpointercapture',e=>{if(e.pointerType==='mouse')return;setTimeout(()=>{if(typeof IN9!=='undefined')IN9.ptr.delete(e.pointerId);if(INP.hold[i]&&!b.matches(':active')){INP.hold[i]=false;b.classList.remove('on');}},60);});}
addEventListener('pagehide',()=>{try{INP.keys={};if(typeof IN9!=='undefined')IN9.ptr.clear();relAll9('pagehide');}catch(e){}});

/* ---------- Y4: kumandayla panelde seçince panel yeniden çizilir, odak ilk düğmeye atlıyordu. İmza (etiket+id+data-*+metin) ile aynı öğeyi bul, yoksa aynı sıraya yakın ---------- */
function pfSig16(b){if(!b)return'';let s=b.tagName+'#'+(b.id||'');for(const a of b.attributes)if(a.name.startsWith('data-'))s+='|'+a.name+'='+a.value;return s+'|'+(b.textContent||'').trim().slice(0,24);}
function pfKeep16(sig,idx){try{if(PFE&&document.body.contains(PFE))return;const L=focusables();if(!L.length)return;let m=sig?L.find(e=>pfSig16(e)===sig):null;
  if(!m&&sig){const s0=sig.split('|').slice(0,-1).join('|');m=L.find(e=>{const q=pfSig16(e);return q.split('|').slice(0,-1).join('|')===s0;});}
  padMark(m||L[Math.max(0,Math.min(idx,L.length-1))]);}catch(e){}}
{let ck16=0;const _pc=padClick;padClick=function(){const b=PFE&&document.body.contains(PFE)?PFE:null;const sig=pfSig16(b);let idx=0;try{idx=b?focusables().indexOf(b):0;}catch(e){}
  const r=_pc.apply(this,arguments);if(b){ck16=performance.now();pfKeep16(sig,idx);requestAnimationFrame(()=>pfKeep16(sig,idx));}return r;};
 /* 11_pad'in tıklama sonrası 40 ms'lik "konuma en yakın" seçimi imzayla bulunan öğeyi ezmesin */
 const _pm=padMark;padMark=function(b){if(b&&ck16&&performance.now()-ck16<150&&PFE&&PFE!==b&&PFE.isConnected){try{if(focusables().includes(PFE))return;}catch(e){}}return _pm.apply(this,arguments);};}
/* updatePad, kopmuş odakta önce ilk öğeyi işaretliyordu (pfRestore'dan önce): önce geri yükle */
{const _up=updatePad;updatePad=function(){try{if((PANEL||MODE!=='play')&&PFE&&!PFE.isConnected&&typeof pfRestore==='function')pfRestore();}catch(e){}return _up.apply(this,arguments);};}

/* ---------- F19: kumandayla Ayarlar sekmeleri (L1/R1). Diğer panellerde L1/R1 sekme, L2/R2 panel geçişi 11_pad'de zaten var ---------- */
{const _up=updatePad;updatePad=function(){try{if(PANEL==='set'&&typeof ST15!=='undefined'){const g=padGet();if(g&&PAD.prev){const B=i=>{const b=g.buttons[i];return!!b&&(b.pressed||b.value>.5);};
  for(const bi of[4,5])if(B(bi)&&!PAD.prev[bi]){PAD.prev[bi]=true;const ks=ST15.tabs.map(x=>x[0]);const n=ks[(ks.indexOf(ST15.tab)+(bi===5?1:-1)+ks.length)%ks.length];
   const x=document.querySelector('#pBody .tabs15 [data-st="'+n+'"]');if(x){x.click();const L=focusables();const f=L.find(e=>e.closest('#pBody')&&!e.closest('.tabs15'));const t=f||x;padMark(t);}}}}}catch(e){}
  return _up.apply(this,arguments);};}

/* ---------- Y6/Y9: Safari müziği <audio> öğesiyle çalınca oyun "medya" sayılıyor (kilit ekranı denetimleri, tam ekrandan çıkma, arka planda donma).
   Safari'de müzik öğesi yerine Web Audio tamponu (tek kanal 22 kHz'e indirilir: bellek küçük) kullanılır; API aynı (play/pause/paused/currentTime/playbackRate) ---------- */
const SAF16=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)||/^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
class AE16{constructor(src){this.src=src||'';this.loop=true;this.paused=true;this._pr=1;this._off=0;this._t0=0;this._buf=null;this._s=null;this._g=null;this._c=null;this._p=null;this.preload='auto';this.crossOrigin='anonymous';}
 _node(c){this._c=c;this._g=c.createGain();return this._g;}
 _load(){if(this._p)return this._p;const c=this._c;this._p=fetch(this.src).then(r=>r.arrayBuffer()).then(ab=>new Promise((res,rej)=>{const q=c.decodeAudioData(ab,res,rej);if(q&&q.then)q.then(res,rej);}))
  .then(b=>{if(b.numberOfChannels===1&&b.sampleRate<=24000)return b;const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!O)return b;const n=Math.ceil(b.duration*22050);const oc=new O(1,n,22050);const s=oc.createBufferSource();s.buffer=b;s.connect(oc.destination);s.start(0);
   return new Promise(res=>{const q=oc.startRendering();if(q&&q.then)q.then(res,()=>res(b));else oc.oncomplete=e=>res(e.renderedBuffer);});}).then(b=>{this._buf=b;return b;});return this._p;}
 _start(){if(!this._buf||this._s||!this._c)return;const s=this._c.createBufferSource();s.buffer=this._buf;s.loop=this.loop;s.playbackRate.value=this._pr;s.connect(this._g);const d=this._buf.duration||1;const off=((this._off%d)+d)%d;s.start(0,off);this._t0=this._c.currentTime-off/this._pr;this._s=s;
  s.onended=()=>{if(this._s===s&&!this.loop){this._s=null;this.paused=true;this._off=0;}};}
 _stop(){if(!this._s)return;this._off=this.currentTime;const s=this._s;this._s=null;try{s.onended=null;s.stop();}catch(e){}try{s.disconnect();}catch(e){}}
 play(){this.paused=false;if(!this._c)return Promise.resolve();return this._load().then(()=>{if(!this.paused)this._start();});}
 pause(){this.paused=true;this._stop();}
 get currentTime(){return this._s&&this._c?(this._c.currentTime-this._t0)*this._pr:this._off;}
 set currentTime(v){const on=!!this._s;this._stop();this._off=+v||0;if(on)this._start();}
 get playbackRate(){return this._pr;}set playbackRate(v){if(this._s){this._off=this.currentTime;this._t0=this._c.currentTime-this._off/(+v||1);this._s.playbackRate.value=+v||1;}this._pr=+v||1;}
 load(){}addEventListener(){}removeEventListener(){}}
if(SAF16){try{const _A=window.Audio;window.Audio=function(src){return new AE16(src);};window.Audio.prototype=_A.prototype;
  for(const K of[window.AudioContext,window.webkitAudioContext])if(K&&K.prototype.createMediaElementSource){const _cm=K.prototype.createMediaElementSource;K.prototype.createMediaElementSource=function(el){return el instanceof AE16?el._node(this):_cm.call(this,el);};}}catch(e){}}
/* medya oturumu: oyun medya oynatıcısı değil */
try{if('mediaSession' in navigator){navigator.mediaSession.metadata=null;for(const a of['play','pause','seekbackward','seekforward','previoustrack','nexttrack','stop'])try{navigator.mediaSession.setActionHandler(a,null);}catch(e){}}}catch(e){}
/* arka plandan dönünce ses bağlamını uyandır (Safari 'interrupted' durumu dahil) */
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&AU&&AU.ctx&&AU.ctx.state!=='running'&&SET.sound!==false){try{AU.ctx.resume();}catch(e){}}});
addEventListener('pageshow',()=>{try{if(AU&&AU.ctx&&AU.ctx.state!=='running')AU.ctx.resume();}catch(e){}});

/* ---------- B33: son 3 yedek döngüsel (slot başına), Ayarlar › Hesap'ta "yedekten geri yükle" listesi. I94: kayıt simgesi + son yedek saati ---------- */
const BK16={n:3,last:0,blk:0};
function bkKey16(i,s){return(s==null?SAVEK:slotKey(s))+'_b16_'+i;}
function bkList16(){const L=[];for(let i=0;i<BK16.n;i++){try{const j=localStorage.getItem(bkKey16(i));if(!j)continue;const o=JSON.parse(j);if(o&&o.raw)L.push({i,t:o.t,lvl:o.lvl,cls:o.cls,fl:o.fl});}catch(e){}}return L.sort((a,b)=>b.t-a.t);}
function bkTake16(force){try{if(MODE!=='play'||BK16.blk)return;const raw=localStorage.getItem(SAVEK);if(!raw)return;const d=JSON.parse(raw);if(!d||!CLASSES[d.cls]||!(d.lvl>0))return;
  const L=bkList16();if(!force&&L.length&&L[0].t&&Date.now()-L[0].t<170000)return;if(L.length){const top=localStorage.getItem(bkKey16(L[0].i));if(top&&JSON.parse(top).raw===raw)return;}
  let slot=0,old=Infinity;for(let i=0;i<BK16.n;i++){const j=localStorage.getItem(bkKey16(i));if(!j){slot=i;old=-1;break;}try{const t=JSON.parse(j).t||0;if(t<old){old=t;slot=i;}}catch(e){slot=i;break;}}
  const o={t:Date.now(),lvl:d.lvl,cls:d.cls,fl:d.maxFloor||d.floor||0,raw};try{localStorage.setItem(bkKey16(slot),JSON.stringify(o));}catch(e){/* kota: en eski yedeği silip bir kez dene */try{localStorage.removeItem(bkKey16(slot));localStorage.setItem(bkKey16(slot),JSON.stringify(o));}catch(x){}}
  BK16.last=o.t;}catch(e){}}
setInterval(()=>bkTake16(false),180000);
function bkRestore16(i){try{const o=JSON.parse(localStorage.getItem(bkKey16(i))||'null');if(!o||!o.raw)return;BK16.blk=1;/* geri yüklerken açık oyunun otomatik kaydı yedeği ezmesin */
  try{bkTake16(true);}catch(e){}BK16.blk=1;localStorage.setItem(SAVEK,o.raw);const _si=Storage.prototype.setItem,K=SAVEK;Storage.prototype.setItem=function(k,v){if(k===K&&v!==o.raw)return;return _si.call(this,k,v);};location.reload();}catch(e){BK16.blk=0;msg('Yedek geri yüklenemedi');}}
{const _sv=save;save=function(){if(BK16.blk)return;const r=_sv.apply(this,arguments);try{svIcon16();}catch(e){}return r;};}
function hm16(t){const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}
let SVI16=0;function svIcon16(){const n=performance.now();if(n-SVI16<15000||MODE!=='play')return;SVI16=n;let e=document.getElementById('svi16');if(!e){e=document.createElement('div');e.id='svi16';e.textContent='💾';document.body.appendChild(e);}
  e.title='Kaydedildi '+hm16(Date.now());e.classList.remove('on');void e.offsetWidth;e.classList.add('on');}
{const st=document.createElement('style');st.textContent='#svi16{position:fixed;left:calc(8px + env(safe-area-inset-left));bottom:calc(6px + env(safe-area-inset-bottom));font-size:13px;opacity:0;pointer-events:none;z-index:30;filter:drop-shadow(0 0 3px #000)}#svi16.on{animation:svi16 1.6s ease-out}@keyframes svi16{0%{opacity:0}15%{opacity:.85}70%{opacity:.85}100%{opacity:0}}.bk16{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0}.bk16 button{font-size:12px}';document.head.appendChild(st);}
{const _sh=setHTML;setHTML=function(){let h=_sh.apply(this,arguments);try{const L=bkList16();const ago=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'az önce':m<60?m+' dk önce':m<1440?Math.round(m/60)+' sa önce':Math.round(m/1440)+' gün önce';};
  h+=`<div class="clw"><div class="row">Hesap · Kayıt yedekleri (son ${BK16.n}) <button class="btn sm" data-bk16="now">Şimdi yedekle</button></div><div class="bk16">${L.length?L.map(b=>`<button class="btn sm" data-bk16="${b.i}" title="${hm16(b.t)}">${hm16(b.t)} · ${ago(b.t)} · Sv ${b.lvl}${b.fl?' · K'+b.fl:''}</button>`).join(''):'<small style="opacity:.7">Henüz yedek yok (3 dakikada bir alınır).</small>'}</div><small style="opacity:.7">Bir yedeğe dokununca oyun o ana döner (mevcut durum önce yedeklenir).</small></div>`;
  h+=`<div class="clw"><div class="row">Hesap · Hata raporu gönder <button class="btn sm${SET.err16?' pri':''}" data-err16="1">${SET.err16?'Açık':'Kapalı'}</button></div><small style="opacity:.7">Açıkken oyun hataları (yalnız hata metni, bölge, sürüm) hesabınla geliştiriciye gönderilir. Giriş yapmış olman gerekir.</small></div>`;}catch(e){}return h;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-bk16],[data-err16]');if(!b)return;
  if(b.dataset.err16){SET.err16=SET.err16?0:1;saveSet();b.classList.toggle('pri',!!SET.err16);b.textContent=SET.err16?'Açık':'Kapalı';return;}
  if(b.dataset.bk16==='now'){try{if(typeof SV5!=='undefined'&&SV5.t){clearTimeout(SV5.t);SV5.t=0;}}catch(x){}bkTake16(true);msg('Yedek alındı');try{renderPanel();}catch(x){}return;}
  const i=+b.dataset.bk16;const L=bkList16().find(x=>x.i===i);if(!L)return;
  modal(`<h3>Yedeğe dön</h3><p>${hm16(L.t)} yedeğine (Seviye ${L.lvl}) dönülsün mü? Şimdiki durum önce yedeklenir.</p><div class="row"><button class="btn pri" id="bk16y">Geri yükle</button><button class="btn" id="bk16n">Vazgeç</button></div>`);
  setTimeout(()=>{const y=document.getElementById('bk16y'),n=document.getElementById('bk16n');if(y)y.onclick=()=>bkRestore16(i);if(n)n.onclick=()=>modalClose();},0);});

/* ---------- B34: üs işçileri · bulut eşitlemesi tüm slotu (en yeni _t) değiştirdiği için çift üretim yok; ama ileri saatli cihazdan gelen wt üretimi donduruyordu: şimdiye çek ---------- */
{const _bw=bWork11;bWork11=function(b){try{if(b&&b.wt){const now=Date.now();if(b.wt>now+60000)b.wt=now;}}catch(e){}return _bw.apply(this,arguments);};}

/* ---------- B31: isteğe bağlı hata raporu → Firestore errors/{gün}/items/{özet}. Varsayılan kapalı; oturum başına en çok 8 kayıt ---------- */
const ER16={q:[],sent:new Set(),n:0};
function erHash16(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(36);}
{const _ep=errPush10;errPush10=function(kind,m){const r=_ep.apply(this,arguments);try{if(SET.err16&&ER16.n<8){const s=String(m&&m.stack||m&&m.message||m).slice(0,400);const h=erHash16(kind+'|'+s.slice(0,160));if(!ER16.sent.has(h)){ER16.sent.add(h);ER16.q.push({h,k:String(kind).slice(0,20),m:s});}}}catch(e){}return r;};}
setInterval(async()=>{try{if(!SET.err16||!ER16.q.length||typeof accOn!=='function'||!accOn()||!accReady()||ER16.n>=8)return;const e=ER16.q.shift();ER16.n++;const t=await accTok();const day=new Date().toISOString().slice(0,10);
  const f={uid:{stringValue:ACC.uid},k:{stringValue:e.k},m:{stringValue:e.m},v:{stringValue:String(typeof KMVER!=='undefined'?KMVER:'')},z:{stringValue:Z?String(Z.kind+':'+(Z.floor||0)):'-'},ua:{stringValue:navigator.userAgent.slice(0,120)},t:{integerValue:String(Date.now())}};
  await fetch('https://firestore.googleapis.com/v1/projects/'+FB5.projectId+'/databases/(default)/documents/errors/'+day+'/items?documentId='+e.h+'_'+ACC.uid.slice(0,8),{method:'POST',headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({fields:f})});}catch(x){}},30000);
