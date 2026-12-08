/* ================= ANDROID KABUĞU KÖPRÜSÜ ================= */
const IS_APK=/KulMahzeniAndroid/.test(navigator.userAgent);
window.KMBack=function(){try{if(typeof SAR!=='undefined'&&SAR){SAR=null;radial();return true;}const ov=padOverlay();if(ov){padBack();return true;}if(PANEL){closePanel();return true;}if(typeof DLG!=='undefined'&&DLG.on){dlgNext();return true;}}catch(e){}return false;};
window.KMPause=function(){try{if(P&&MODE==='play')save();}catch(e){}try{if(AU&&AU.ctx&&AU.ctx.state==='running')AU.ctx.suspend();}catch(e){}};
window.KMResume=function(){try{if(AU&&AU.ctx&&AU.ctx.state!=='running'){const p=AU.ctx.resume();if(p&&p.catch)p.catch(()=>{});}}catch(e){}};
if(IS_APK){document.documentElement.classList.add('apk');
 /* dokunmatik titreşim: kol yoksa telefonun motoru */const _rb=rumble;rumble=function(s,w,ms){_rb(s,w,ms);if(!padGet()&&window.KMAndroid&&SET.rumble!==false&&Math.max(s||0,w||0)>.35)try{KMAndroid.vibrate(Math.round(ms||60));}catch(e){}};
 /* metin seçimi / uzun basma menüsü kapalı */document.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('selectstart',e=>{if(!/INPUT|TEXTAREA/.test(e.target.tagName))e.preventDefault();});}
/* ---------- telefon düzeni: sol kenar joystick'e boş, düğmeler kenarlara toplanır ---------- */
function mobLayout(){const ph=(MOBILE||IS_APK)&&Math.min(innerWidth,innerHeight)<=560;document.body.classList.toggle('mob',ph);document.body.classList.toggle('mobs',ph&&innerHeight<=400);}
addEventListener('resize',()=>setTimeout(mobLayout,60));addEventListener('orientationchange',()=>setTimeout(mobLayout,300));setTimeout(mobLayout,100);setInterval(mobLayout,3000);
/* APK: keskin çözünürlük + HUD yerleşimini garantiye al */
if(IS_APK){const pr=Math.min(devicePixelRatio||1,1.6);renderer.setPixelRatio(pr);try{DRS.base=pr;DRS.pr=pr;}catch(e){}resize();
 [200,700,1500,3000,6000].forEach(t=>setTimeout(()=>{try{resize();hudLayout();mobLayout();}catch(e){}},t));}
/* telefon: HUD ölçeği küçük (oyun alanı büyük) — kullanıcı ayarı yoksa */
setTimeout(()=>{if(document.body.classList.contains('mob')&&SET.hudS==null){SET.hudS=.72;try{hudLayout();}catch(e){}}},400);
