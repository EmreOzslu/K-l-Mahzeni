/* ================= ANDROID KABUĞU KÖPRÜSÜ ================= */
const IS_APK=/KulMahzeniAndroid/.test(navigator.userAgent);
window.KMBack=function(){try{if(typeof SAR!=='undefined'&&SAR){SAR=null;radial();return true;}const ov=padOverlay();if(ov){padBack();return true;}if(PANEL){closePanel();return true;}if(typeof DLG!=='undefined'&&DLG.on){skip131();return true;}}catch(e){}return false;};
window.KMPause=function(){
 if(wake10.native)return;
 wake10.native=true;
 try{resetTransient9('native pause');}catch(_){}
 auWake();
 try{if(P&&MODE==='play')save();}catch(_){}
};
window.KMResume=function(){
 const paused=wake10.native;wake10.native=false;
 if(paused){
  try{resetTransient9('native resume');}catch(_){}
  // Android can return without a document visibilitychange event.
  if(!document.hidden&&performance.now()+3300>FGOV.grace)visBack10();
 }
 auWake();
};
if(IS_APK){document.documentElement.classList.add('apk');
 /* dokunmatik titreşim: kol yoksa telefonun motoru */const _rb=rumble;rumble=function(s,w,ms){_rb(s,w,ms);if(!padGet()&&window.KMAndroid&&SET.rumble!==false&&Math.max(s||0,w||0)>.35)try{KMAndroid.vibrate(Math.round(ms||60));}catch(e){}};
 /* metin seçimi / uzun basma menüsü kapalı */document.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('selectstart',e=>{if(!/INPUT|TEXTAREA/.test(e.target.tagName))e.preventDefault();});}
/* ---------- telefon düzeni: sol kenar joystick'e boş, düğmeler kenarlara toplanır ---------- */
function mobLayout(){const ph=(MOBILE||IS_APK)&&Math.min(innerWidth,innerHeight)<=560,cl=document.body.classList,s=ph&&innerHeight<=400;if(cl.contains('mob')!==ph)cl.toggle('mob',ph);if(cl.contains('mobs')!==s)cl.toggle('mobs',s);}
addEventListener('orientationchange',()=>reflowHud(300));setTimeout(mobLayout,100);
/* APK: keskin çözünürlük + HUD yerleşimini garantiye al */
if(IS_APK){const pr=Math.min(devicePixelRatio||1,1.6);renderer.setPixelRatio(pr);try{DRS.base=pr;DRS.pr=pr;}catch(e){}resize();
 [200,700,1500,3000,6000].forEach(t=>setTimeout(()=>{try{resize();reflowHud(0);}catch(e){}},t));}
/* telefon: HUD ölçeği küçük (oyun alanı büyük) — kullanıcı ayarı yoksa */
