/* 856 · Can çubuğu, temas gölgesi ve sürü ağları: GPU'ya yalnız çizilen örneklerin değişmiş matris aralığı gider.
   r147 her needsUpdate çağrısında kapasitenin tamamını gönderiyordu. Aktif örnekler bit düzeyinde kıyaslanır;
   veri ancak gerçek onUploadCallback sonrasında eşleşmiş sayılır (çizilmeyen/atlanan geçişte güncel kabul edilmez).
   Yeni tampon, büyüyen/geri gelen örnek ve bağlam tekrar kurulumu üç.js'in olağan bufferData yolunu korur.
   Yalnız BAR17 ve SU71: geometri, renk, matris, çizim sayısı, hasar ve kayıt aynı. Kapatma: ?p856=0 */
const TAM856={off:/[?&]p856=0\b/.test(location.search),durum:new WeakMap(),suru:-1};
function dilim856(im){const a=im&&im.instanceMatrix;if(!a||!(a.array instanceof Float32Array)||a.itemSize!==16)return;
 const n=im.count*16;if(!Number.isInteger(n)||n<=0||n>a.array.length)return;
 let s=TAM856.durum.get(a);
 if(!s){if(a.updateRange.count!==-1)return;/* başka sistemin yazdığı aralıkla yarışma */
  s={arr:null,bit:null,gpu:null,bil:0,v:-1,lo:0,hi:0};TAM856.durum.set(a,s);
  const cb=a.onUploadCallback;a.onUploadCallback=function(){
   /* r147 bu çağrıyı bufferData ve bufferSubData sonrası yapar. Henüz çizilmemiş değerleri işaretleme. */
   if(s.arr===a.array&&s.v===a.version){for(let i=s.lo;i<s.hi;i++)s.gpu[i]=s.bit[i];s.bil=Math.max(s.bil,s.hi);}else{s.bil=0;s.v=-1;}
   return cb.apply(this,arguments);};}
 if(s.arr!==a.array){s.arr=a.array;s.bit=new Uint32Array(a.array.buffer,a.array.byteOffset,a.array.length);s.gpu=new Uint32Array(a.array.length);s.bil=0;s.v=-1;}
 if(s.v===a.version)return;/* bloom ve diğer geçişler aynı yazımı tekrarlamasın */
 const k=Math.min(n,s.bil);let lo=0,hi=n;/* tek aralık: ilk/son farkı bul, aradaki sözcükleri tarama */
 while(lo<k&&s.bit[lo]===s.gpu[lo])lo++;if(n===k)while(hi>lo&&s.bit[hi-1]===s.gpu[hi-1])hi--;
 /* WebGL2'nin length=0 anlamı "kalan verinin tümü". Sabit pozda bir sözcük gönder (4 B),
    üç.js'in version ve GL bağlam yönetimine dokunma. */
 if(hi===lo){lo=0;hi=1;}
 s.v=a.version;s.lo=lo;s.hi=hi;a.updateRange.offset=lo;a.updateRange.count=hi-lo;}
if(!TAM856.off&&typeof bars17==='function'){
 const b=bars17;bars17=function(){const r=b.apply(this,arguments);for(const im of BAR17.A)if(im.count)dilim856(im);return r;};}
if(!TAM856.off&&typeof SU71!=='undefined'&&scene){const b=scene.onBeforeRender;scene.onBeforeRender=function(){const r=b.apply(this,arguments);
 if(SU71.on&&SU71.done!==TAM856.suru){TAM856.suru=SU71.done;for(const s of SU71.keys.values())if(s.im.count)dilim856(s.im);}return r;};}
