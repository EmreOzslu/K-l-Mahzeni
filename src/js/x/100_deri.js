/* ===== DR100 · Emre'nin deri atlaslarından türetilen döşenebilir deri (tools/deri.py, assets/tex/nc_skin_e0..e3) =====
   Atlaslar bir yüz/beden UV açılımına göre çizilmiş; oyunun bedenleri kodla kurulduğu için (torna gövde, konik uzuv, kafatası)
   o UV'ler uyuşmaz, atlas doğrudan giydirilirse yüz omuza, göz çukuru göğse düşer. Bunun yerine atlasın alın bölgesinden
   dikişsiz deri ayrıntısı (gözenek, çil, kırışık, kir) üretildi; renk her canlının kendi ten renginden gelir.
   Uygulanan: kahraman (hMat 'skin'), NPC'ler ve insansı/cübbeli canavarlar (17_gfx buildRig 'skin' kanvas dokusu yerine).
   İskelet (kemik), golem (metal), hayalet, hayvan (kürk) kendi malzemesinde kalır. Seçim ten rengine göre sabittir:
   insan ten tonu (turuncu-kahve, orta doygunluk) → e0 pürüzsüz / e1 çilli / e2 yaşlı; yeşil, gri, mavi, mor, kızıl (ölü, boğulmuş, iblis) → e3 kirli.
   Kare başına iş yok: yalnız malzeme kurulurken. Düşük kalitede yalnız renk haritası (normal yok); doku ayarı kapalıysa dokunmaz. */
const DR100={v:['nc_skin_e0','nc_skin_e1','nc_skin_e2','nc_skin_e3'],hsl:{h:0,s:0,l:0},color:null};
function drPick100(hex){try{const c=typeof hex==='number'?(DR100.color||(DR100.color=new THREE.Color())).set(hex):new THREE.Color(hex);c.getHSL(DR100.hsl);const{h,s}=DR100.hsl;
 if(h>=.03&&h<=.13&&s>=.15&&s<=.58){const k=(Math.imul(hex>>>0,2654435761)>>>0)%3;return DR100.v[k];}return DR100.v[3];}catch(e){return DR100.v[0];}}
function drSet100(m,hex,n){if(!m||m.userData.dr100)return;m.userData.dr100=1;if(n===undefined)n=drPick100(hex);m.map=pbr(n,'diff');
 if(typeof txFull12==='function'&&txFull12()){m.normalMap=pbr(n,'nor');if(m.normalScale)m.normalScale.set(.6,.6);}m.needsUpdate=true;}
/* kahraman: tex12 nc_skin_0 koyduktan sonra varyant (renk çarpanı tex12'de 1,45 olarak zaten ayarlı: ortalama parlaklık aynı) */
{const _hm=hMat;hMat=function(kind,col,o){const m=_hm.apply(this,arguments);try{if(kind==='skin'&&m&&(typeof TX12==='undefined'||TX12.on))drSet100(m,m.userData.dr100c=(col!=null?col:0xc89a78));}catch(e){}return m;};}
/* NPC ve canavar: kanvas 'skin' dokusu (taban 222) ya da tex12'nin nc_skin_0/1'i yerine varyant (ortalama ~150; kanvasta renk 222/150 ile dengelenir) */
{const _br=buildRig;buildRig=function(o){const r=_br.apply(this,arguments);try{if(LOW||!r||!r.root||(typeof TX12!=='undefined'&&!TX12.on)||typeof CHTEX==='undefined'||!CHTEX.skin)return r;
 const nc0=typeof PBRT!=='undefined'?PBRT.nc_skin_0_diff:null,nc1=typeof PBRT!=='undefined'?PBRT.nc_skin_1_diff:null,skin=o&&o.skin!=null?o.skin:null;let variant;
 r.root.traverse(m=>{const mt=m.material;if(!mt||Array.isArray(mt)||mt.userData.dr100)return;const map=mt.map;if(!map)return;const ch=map===CHTEX.skin;if(!ch&&map!==nc0&&map!==nc1)return;
  // Explicit skin color is common to every material on this rig; never
  // share the per-material fallback when the caller supplied no skin.
  if(skin!=null&&variant===undefined)variant=drPick100(skin);
  drSet100(mt,skin!=null?skin:mt.color.getHex(),skin!=null?variant:undefined);if(ch&&mt.color)mt.color.multiplyScalar(1.4);});}catch(e){console.warn('dr100',e);}return r;};}
