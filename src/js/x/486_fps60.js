/* FPS486 · Zayıf telefon GPU'su için otomatik 60 FPS kademesi
 Hedef cihaz sınıfı: Türkiye'de en çok satan alt-orta Android (Galaxy A16 4G/5G: Mali-G57 MP2 / Mali-G68 MP2, 1080x2340, 90 Hz; Redmi Note 13/14 sınıfı Adreno 610/613/619).
 Sorun: varsayılan Ultra (138_kilit) telefonda yerel DPR'yi (~2,6) kilitler: 1080x2340 tampon + yarı-float hedef + tam ekran keskinlik geçişi; MP2 Mali'de 60 tutmaz.
 Çözüm (yalnız kullanıcı Çözünürlük ayarını elle seçmediyse ve SET.fps486!==false):
 1) Netlik Dengeli'ye düşer (yerel DPR tavanı 2; FPS düşerse NET31 tavanı 0,25 adımla iner, sonra FGOV kademeleri). Ultra elle seçilirse dokunulmaz.
 2) İlk açılışta tavan eski profil tabanından (1,5) başlar, kararlı 60'ta kendisi 2'ye çıkar; öğrenilen tavan (km_fps486) sonraki açılışta kullanılır.
 3) FGOV kademesi >= 1 iken 138 keskinlik geçişi kapanır (iPad 153 ile aynı kural).
 4) Kare hızı Oto'daysa hedef 60 (90 Hz denemesi ısınma ve takılma yapar).
 Kare başına iş: yalnız mode132 önünde önbellekli tek karşılaştırma. Ayarlar → "Zayıf GPU otomatiği" ile kapatılır. Cihazda ölçülmedi. */
const FPS486={weak:false,why:'',gpu:''};
function gpuWeak486(){
 try{
  if(!MOBILE||TV10)return '';
  if(typeof IP153!=='undefined'&&IP153.big)return '';/* tablet: 153 piksel bütçesi zaten var */
  const g=String((typeof HZ64!=='undefined'&&HZ64.gpu)||'');FPS486.gpu=g;
  if(/Mali-(G31|G51|G52|G57|G68|G71|G72|G76|T\d+)\b/i.test(g))return 'mali';
  if(/Adreno[^0-9]*([3-5]\d\d|6[0-1]\d)\b/i.test(g))return 'adreno';
  if(/PowerVR|IMG BXM|IMG BXE/i.test(g))return 'powervr';
  if(/Android/i.test(navigator.userAgent)&&(+navigator.deviceMemory||8)<=4)return 'bellek';
 }catch(e){}
 return '';
}
function auto486(){return FPS486.weak&&SET.fps486!==false&&!SET.netlik&&SET.net31!==false;}
FPS486.why=gpuWeak486();FPS486.weak=!!FPS486.why;
/* 1) Dengeli */
{const _m=mode132;mode132=function(){if(auto486())return 'dengeli';return _m.apply(this,arguments);};}
/* 2) düşükten başla, kendisi çıksın. Öğrenilen tavan ayrı anahtarda (138 açılışta km_net31'i siler) */
function learned486(){try{return +localStorage.getItem('km_fps486')||0;}catch(e){return 0;}}
{const _ni=netInit31;netInit31=function(){const r=_ni.apply(this,arguments);try{if(auto486()){const v=learned486();NET31.cap=v>0?Math.max(NET31.min,Math.min(NET31.nat,v)):NET31.min;}}catch(e){}return r;};}
setInterval(()=>{try{if(auto486()&&NET31.saved&&learned486()!==NET31.cap)localStorage.setItem('km_fps486',String(NET31.cap));}catch(e){}},5000);
/* 3) kademe inince keskinlik geçişi kapalı */
{const _o=on138;on138=function(){return _o.apply(this,arguments)&&!(auto486()&&FGOV.lv>=1);};}
/* 4) Oto kare hızı → 60 */
{const _hp=hzPick64;hzPick64=function(){const r=_hp.apply(this,arguments);try{if(auto486()&&(SET.hz64||'oto')==='oto'&&HZ64.tgt!==60){HZ64.tgt=60;HZ64.low=0;FGOV.hz=60;FGOV.next=0;}}catch(e){}return r;};}
function apply486(){try{NET31.saved=false;NET31.saveT=0;netInit31();fgApply();hzPick64();}catch(e){}}
apply486();
/* Ayarlar: yalnız zayıf GPU algılanınca görünür */
{const _sh=setHTML;setHTML=function(){const h=_sh.apply(this,arguments);if(!FPS486.weak)return h;
 return h+`<div class="li"><span>${T16('Zayıf GPU otomatiği (60 FPS)','Low-end GPU auto (60 FPS)')}</span><button class="btn sm" data-fps486="1">${SET.fps486===false?T16('Kapalı','Off'):T16('Açık','On')}</button></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-fps486]');if(!b)return;SET.fps486=SET.fps486===false;try{saveSet();}catch(_){}
 b.textContent=SET.fps486===false?T16('Kapalı','Off'):T16('Açık','On');try{localStorage.removeItem('km_fps486');}catch(_){}apply486();});
