/* 1113 · Eşya modellerinin doku bütçesi. Gezilen her kat yeni modeller getirir; kütüphane (GLBW) hiçbirini
   ekran kartından bırakmıyordu (14 farklı katta ~130 MB boşta doku). Bölge değişince, sahnede kullanılmayan
   model dokuları bütçeyi aşarsa en uzun süredir kullanılmayanlar ekran kartından indirilir. Resim bellekte kalır:
   model yeniden gerekirse three.js aynı resmi kendisi geri yükler, ağdan bir şey inmez. */
const DOKU1113={butce:(MOBILE?32:64)*1048576,tur:0,z:null,son:new WeakMap(),birakilan:0,saat:0};
function dokuBoy1113(t){const g=t.image;return g&&g.width&&g.height?g.width*g.height*4*(t.generateMipmaps?4/3:1):0;}
function dokuYuklu1113(t){return !!renderer.properties.get(t).__webglTexture;}
function dokuTopla1113(kok,s){
 const mat=new Set();
 kok.traverse(o=>{if(o.material)for(const m of [].concat(o.material))if(m&&!mat.has(m)){mat.add(m);for(const k in m){const v=m[k];if(v&&v.isTexture)s.add(v);}}});
 return s;
}
function dokuBudaj1113(){
 const D=DOKU1113,s=new Set(),tur=++D.tur;
 dokuTopla1113(scene,s);if(TOWN&&TOWN.group)dokuTopla1113(TOWN.group,s);if(P&&P.rig&&P.rig.root)dokuTopla1113(P.rig.root,s);
 const bos=new Set();let top=0;
 for(const ad in GLBW)for(const t of dokuTopla1113(GLBW[ad].scene,new Set())){
  if(s.has(t)){D.son.set(t,tur);continue;}
  if(bos.has(t)||!dokuYuklu1113(t))continue;
  bos.add(t);top+=dokuBoy1113(t);
 }
 if(top<=D.butce)return 0;
 let n=0;
 for(const t of [...bos].sort((a,b)=>(D.son.get(a)||0)-(D.son.get(b)||0))){
  if(top<=D.butce*.75)break;
  top-=dokuBoy1113(t);t.dispose();n++;
 }
 D.birakilan+=n;return n;
}
/* yeni bölge oturduktan ~6 sn sonra bir kez; kare başına yalnız bir karşılaştırma */
XTICK.push(dt=>{const D=DOKU1113;
 if(D.z!==Z){D.z=Z;D.saat=6;return;}
 if(D.saat>0&&(D.saat-=dt)<=0)dokuBudaj1113();
});
