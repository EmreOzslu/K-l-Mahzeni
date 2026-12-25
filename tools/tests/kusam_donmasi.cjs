// Kuşam donması: hazır beden takılan kahramanın görünmeyen gövdesi birleştirilmez; ilahi ışık oyunun ortasında değil yükleme kartında eklenir.
const assert=require('assert');
(async()=>{const S=await require('./sahne766.cjs').bas();const ev=S.ev;
 /* 1 · görünmeyen gövde */
 const kur=bos=>JSON.parse(ev(`(()=>{let n=0;const g=geo17;geo17=function(){n++;return g.apply(this,arguments);};FPS17.G.clear();FPS17.bos=${bos};let r;try{r=buildRig(eqLook());}finally{FPS17.bos=0;geo17=g;}
  const o={n,ag:r.sk17&&r.sk17.length,kaynak:r.s17&&r.s17.length,gizli:r.s17&&r.s17.every(s=>s.m.layers.mask===(1<<FPS17.L)>>>0||s.m.layers.mask===1<<FPS17.L)};outline(r,0x123456,.07);sk17(r);o.sonra=r.sk17.length;unsk17(r);sk17(r);o.yine=r.sk17.length;disposeRig(r);return JSON.stringify(o);})()`));
 const eski=kur(0),yeni=kur(1);
 assert(eski.n>0&&eski.ag>0,'olağan gövde birleşir');assert.strictEqual(yeni.n,0,'görünmeyen gövde için geometri üretilmez');assert.strictEqual(yeni.ag,0);
 assert.strictEqual(yeni.kaynak,eski.kaynak,'hayalet izinin kopyaladığı parçalar aynı');assert(yeni.gizli);assert.strictEqual(yeni.sonra,0);assert.strictEqual(yeni.yine,0,'yeniden birleştirme de boş kalır');
 /* 2 · ilahi ışık */
 ev('GOD.light&&scene.remove(GOD.light);GOD.light=null;AKICI754.S.sicak.set(Z,1);AKICI754.S.on=0;1');
 ev("{const it=makeDivine(70,'ring');it.rar=6;it.unid=0;P.eq.ring1=it;UPC.sig='';}1");await S.kos(1200);
 assert.strictEqual(ev('GOD.dv'),1,'ilahi sayıldı');assert.strictEqual(ev('!!GOD.light'),false,'oyun sırasında yeni ışık yok');
 ev('AKICI754.S.on=1;1');await S.kos(100);ev('AKICI754.S.on=0;1');assert.strictEqual(ev('!!GOD.light'),true,'kart altında eklendi');
 await S.kos(300);assert(ev('GOD.light.intensity')>1,'kuşanılıyken yanar');
 ev('delete P.eq.ring1;1');await S.kos(1200);assert.strictEqual(ev('GOD.light.intensity'),0,'çıkarınca söner');
 console.log('✔ kusam_donmasi');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
