/* FPS486 · Zayıf telefon GPU'su: 474 Android otomatik netliğinin üstüne 60 FPS başlangıcı
 Hedef cihaz sınıfı: Türkiye'de en çok satan alt-orta Android (Galaxy A16 4G/5G: Mali-G57 MP2 / Mali-G68 MP2, 1080x2340, 90 Hz; Adreno 610/613/619 sınıfı).
 474 her Android'de piksel bütçesinin 3. kademesinden (2,4 MP) başlar ve 90 Hz ekranda önce 90'ı dener; MP2 Mali'de bu ilk dakikada takılma ve ısınma demek.
 Bu modül yalnız 474 otomatik moddayken (Çözünürlük: Otomatik), zayıf GPU algılanınca ve SET.fps486!==false ise:
 1) bütçe 5. kademeden (1,68 MP) başlar; kararlı 60'ta 474'ün kendi geri çıkışı yükseltir, düşerse 474 indirir;
 2) Kare hızı Oto'daysa hedef 60 (elle 90/120 seçimine dokunulmaz).
 Kare başına iş yok. Ayarlar → "Zayıf GPU otomatiği" ile kapatılır. Cihazda ölçülmedi. */
const FPS486={weak:false,why:'',gpu:'',step:4};
function gpuWeak486(){
 try{
  if(!MOBILE||TV10)return '';
  const g=String((typeof HZ64!=='undefined'&&HZ64.gpu)||'');FPS486.gpu=g;
  if(/Mali-(G31|G51|G52|G57|G68|G71|G72|G76|T\d+)\b/i.test(g))return 'mali';
  if(/Adreno[^0-9]*([3-5]\d\d|6[0-1]\d)\b/i.test(g))return 'adreno';
  if(/PowerVR|IMG BXM|IMG BXE/i.test(g))return 'powervr';
  if(/Android/i.test(navigator.userAgent)&&(+navigator.deviceMemory||8)<=4)return 'bellek';
 }catch(e){}
 return '';
}
function auto486(){try{return FPS486.weak&&SET.fps486!==false&&typeof auto474==='function'&&auto474();}catch(e){return false;}}
FPS486.why=gpuWeak486();FPS486.weak=!!FPS486.why;
/* 2) Oto kare hızı → 60 */
{const _hp=hzPick64;hzPick64=function(){const r=_hp.apply(this,arguments);try{if(auto486()&&(SET.hz64||'oto')==='oto'&&HZ64.tgt!==60){HZ64.tgt=60;HZ64.low=0;FGOV.hz=60;FGOV.next=0;}}catch(e){}return r;};}
/* 1) düşük bütçeden başla (yalnız açılışta; sonrası 474'ün) */
function apply486(){try{if(auto486()&&typeof AND474!=='undefined'){AND474.step=Math.max(AND474.step,Math.min(FPS486.step,AND474.budget.length-1));}hzPick64();fgApply();}catch(e){}}
apply486();
/* Ayarlar: yalnız zayıf GPU algılanınca görünür */
{const _sh=setHTML;setHTML=function(){const h=_sh.apply(this,arguments);if(!FPS486.weak)return h;
 return h+`<div class="li"><span>${T16('Zayıf GPU otomatiği (60 FPS)','Low-end GPU auto (60 FPS)')}</span><button class="btn sm" data-fps486="1">${SET.fps486===false?T16('Kapalı','Off'):T16('Açık','On')}</button></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-fps486]');if(!b)return;SET.fps486=SET.fps486===false;try{saveSet();}catch(_){}
 b.textContent=SET.fps486===false?T16('Kapalı','Off'):T16('Açık','On');HZ64.fall=0;HZ64.tgt=0;apply486();});
