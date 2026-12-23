/* Y16 · R1 tamamlayıcısı (main'deki 99zzzzzz_fix16.js'in üstüne, ondan sonra sıralanır).
   Y1 kök neden: kafa z dönüşü 30 sn oyunda 0,64 rad'a birikiyordu (off12 taban yakalama + 77_r2 bt7 geçiş karışımı; kimse her kare sıfırlamıyordu).
   fix16'nın sınırı belirtiyi keser; bu katman birikmeyi her karede sıfırdan başlatarak önler.
   Y2 dokunmatik: Safari'de beceri tuşunun pointerup'ı kaybolunca (özellikle joystick parmağı basılıyken bekçi devreye girmiyor) tuş basılı kalıyordu. */
/* ---------- Y1: kafa z dönüşü birikiyordu (off12 taban yakalama + bt7 geçiş karışımı). Her kare sıfırdan başlat, sonra sınırla ---------- */
{const _ar=animRig;animRig=function(r,dt,s){if(r&&r.head&&(r.knee10||r.hero)&&dt)r.head.rotation.z=0;const res=_ar.apply(this,arguments);
  try{if(r&&r.head&&(r.knee10||r.hero)){const h=r.head.rotation;if(h.z>.15)h.z=.15;else if(h.z<-.15)h.z=-.15;if(h.y>.6)h.y=.6;else if(h.y<-.6)h.y=-.6;if(h.x>.35)h.x=.35;else if(h.x<-.35)h.x=-.35;}}catch(e){}return res;};}

/* ---------- Y2: Safari'de beceri/tetik tuşu basılı kalıyor (pointerup kayboluyor; joystick parmağı varken bekçi devreye girmiyor).
   Her dokunma olayında gerçek parmak listesiyle uzlaştır: hiçbir parmağı kalmayan beceri tuşu ve joystick bırakılır ---------- */
function tRec16(e){try{if(!e.touches||MODE!=='play'||penActive9())return;const T=e.touches;
  const on=el=>{if(!el)return false;for(let k=0;k<T.length;k++){const t=T[k].target;if(t&&(t===el||el.contains(t)))return true;}return false;};
  for(let i=0;i<5;i++){if(!INP.hold[i]||INP.keys?.[inputHoldKeys9[i]]||padHeld11(i))continue;const b=document.getElementById('s'+i);if(b&&!on(b)){INP.hold[i]=false;b.classList.remove('on');
    if(typeof AIMO!=='undefined'&&AIMO.i===i){clearTimeout(AIMO.t);if(AIMO.on)try{aimShow(false);}catch(x){}AIMO.on=false;AIMO.i=-1;AIMO.fire=false;}}}
  if(INP.joy){const tz=document.getElementById('touch');if(tz&&!on(tz)){INP.joy=null;const j=document.getElementById('joy');if(j)j.style.display='none';}}
  if(T.length===0)clearTouchPointers9();}catch(x){}}
// Safari's release reconciliation stays deferred, but only the latest touch
// snapshot may run. A new pointer or context invalidates an older callback.
let tRecJob16=0,tRecEvent16=null,tRecEpoch16=0;
for(const t of['touchstart','touchend','touchcancel'])addEventListener(t,e=>{
 if(t==='touchstart'){if(tRecJob16)clearTimeout(tRecJob16);tRecJob16=0;tRecEvent16=null;tRec16(e);return;}
 tRecEvent16=e;tRecEpoch16=IN9.epoch;if(!tRecJob16)tRecJob16=setTimeout(()=>{
  tRecJob16=0;const ev=tRecEvent16,epoch=tRecEpoch16;tRecEvent16=null;
  if(ev&&epoch===IN9.epoch)tRec16(ev);
 },0);
},{capture:true,passive:true});
/* yakalama kaybolursa (Safari düğmeyi yeniden çizince) bırak */
for(let i=0;i<5;i++){const b=document.getElementById('s'+i);if(b)b.addEventListener('lostpointercapture',e=>{
 if(e.target!==b||e.pointerType==='mouse')return;
 const id=e.pointerId,owner=IN9.down.get(id),epoch=IN9.epoch;
 setTimeout(()=>{const current=IN9.down.get(id);if(current&&current!==owner||b.hasPointerCapture(id))return;dropPointer9(id);
  if(IN9.epoch===epoch&&INP.hold[i]&&!INP.keys?.[inputHoldKeys9[i]]&&!padHeld11(i)&&!b.matches(':active')){INP.hold[i]=false;b.classList.remove('on');}
 },60);
});}
addEventListener('pagehide',()=>{if(tRecJob16)clearTimeout(tRecJob16);tRecJob16=0;tRecEvent16=null;try{if(IN9.ptr.size||heldKey9()||INP.joy||INP.hold.some(Boolean)||INP.mDown||INP.rDown||INP.forceAtk)resetTransient9('pagehide fallback');}catch(e){}});

