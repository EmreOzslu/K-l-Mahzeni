/* Y16 · R1 tamamlayıcısı (main'deki 99zzzzzz_fix16.js'in üstüne, ondan sonra sıralanır).
   Y1 kök neden: kafa z dönüşü 30 sn oyunda 0,64 rad'a birikiyordu (off12 taban yakalama + 77_r2 bt7 geçiş karışımı; kimse her kare sıfırlamıyordu).
   fix16'nın sınırı belirtiyi keser; bu katman birikmeyi her karede sıfırdan başlatarak önler.
   Y2 dokunmatik: Safari'de beceri tuşunun pointerup'ı kaybolunca (özellikle joystick parmağı basılıyken bekçi devreye girmiyor) tuş basılı kalıyordu. */
/* ---------- Y1: kafa z dönüşü birikiyordu (off12 taban yakalama + bt7 geçiş karışımı). Her kare sıfırdan başlat, sonra sınırla ---------- */
{const _ar=animRig;animRig=function(r,dt,s){if(r&&r.head&&(r.knee10||r.hero)&&dt)r.head.rotation.z=0;const res=_ar.apply(this,arguments);
  try{if(r&&r.head&&(r.knee10||r.hero)){const h=r.head.rotation;if(h.z>.15)h.z=.15;else if(h.z<-.15)h.z=-.15;if(h.y>.6)h.y=.6;else if(h.y<-.6)h.y=-.6;if(h.x>.35)h.x=.35;else if(h.x<-.35)h.x=-.35;}}catch(e){}return res;};}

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

