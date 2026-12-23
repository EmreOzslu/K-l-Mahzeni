/* ===== 71 · Sürü çizici (kalabalıkta düşman parçalarını tek çizimde topla) =====
   Ölçüm (110 düşmanlı savaş): görünür 930 düşman parçası; 453'ü aynı geometri + aynı malzemeyi paylaşıyor (göz, silah, zırh parçaları…).
   Her biri ayrı çizim çağrısıydı. 232 iskeletli parça ve vuruş parlaması için düşmana özel kopyalanan malzemeler (454) DOKUNULMAZ.
   Yöntem: canlı düşman 24'ü geçince (16'nın altında kapanır) paylaşılan (geometri, malzeme) çiftlerinden en az 4 kopya olanlar
   tek bir InstancedMesh'te çizilir. Asıl parça sahnede kalır, görünürlüğünü oyun kodu yönetmeye devam eder; yalnız kamera katmanından
   çıkarılır (layers) ve konumu her kare sürü kopyasına yazılır. Görüntü aynıdır: aynı geometri, aynı malzeme, aynı dünya matrisi, aynı gölge.
   Hariç: iskeletli, saydam, dizi malzemeli, kendi onBeforeRender'ı olan, aynalanmış (negatif ölçek) parçalar.
   Bilinen tek maliyet: bir malzemenin "sürü" sürümü ilk kalabalıkta bir kez derlenir. Kapatmak için: SET.suru71=false. */
const SU71={on:0,t:0,keys:new Map(),hid:new Set(),calls:0,live:0};
function suRoot71(e){return e&&e.rig&&e.rig.root;}
function suVis71(o){for(let p=o;p;p=p.parent){if(!p.visible)return false;if(p===scene)return true;}return false;}
const _sm71=new THREE.Matrix3();
/* kamerada çizilmeyen parça (fps17'nin birleştirdiği asıllar layer 31'de) sürüye ALINMAZ: alınırsa birleşik ağla birlikte İKİ kez çizilir
   (V6-10 ölçümü: 60 düşmanda +40–60K üçgen). Dünya matrisi kök başına bir kez güncellenir (parça başına ata zinciri değil). */
function suOk71(o){if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||Array.isArray(o.material))return false;const m=o.material;
 if(!m||m.transparent||m.userData.noInst71||Object.prototype.hasOwnProperty.call(o,'onBeforeRender'))return false;
 const lm=o.userData.lm71!=null?o.userData.lm71:o.layers.mask;if(!(lm&camera.layers.mask))return false;
 return _sm71.setFromMatrix4(o.matrixWorld).determinant()>0;}
function suRestore71(o){if(o.userData.lm71!=null){o.layers.mask=o.userData.lm71;delete o.userData.lm71;}}
function suOff71(){for(const o of SU71.hid)suRestore71(o);SU71.hid.clear();for(const k of SU71.keys.values()){if(k.im.parent)k.im.parent.remove(k.im);k.im.dispose();}SU71.keys.clear();SU71.on=0;SU71.is=null;}
/* aday listesini yeniden kur (0,5 sn'de bir; kare başına değil) */
/* aday toplama karelere bölünür: kare başına 6 düşman (eskiden yarım saniyede bir hepsi tek karede) */
function suTopla71(){const J=SU71.is;if(!J)return;let n=0;while(J.i<J.L.length&&n<6){const e=J.L[J.i++];if(e.dead)continue;const r=suRoot71(e);if(!r)continue;n++;
  r.updateMatrixWorld(true);r.traverse(o=>{if(!suOk71(o))return;const k=o.geometry.uuid+'|'+o.material.uuid;let a=J.map.get(k);if(!a)J.map.set(k,a=[]);a.push([o,e]);});}
 if(J.i>=J.L.length){SU71.is=null;suBuild71(J.map);}}
function suBuild71(M){if(!M){/* yükleme kartı: hepsi bir kerede */SU71.is={L:Z.enemies.slice(),i:0,map:new Map()};while(SU71.is)suTopla71();return;}
 const map=new Map();for(const [k,l] of M){const a=[];for(const [o,e] of l)if(!e.dead&&suRoot71(e)&&o.material&&k===o.geometry.uuid+'|'+o.material.uuid)a.push(o);if(a.length)map.set(k,a);}
 const keep=new Set();
 for(const [k,list] of map){if(list.length<4)continue;let s=SU71.keys.get(k);
  if(!s||s.cap<list.length){if(s){if(s.im.parent)s.im.parent.remove(s.im);s.im.dispose();}let cap=8;while(cap<list.length)cap*=2;
   const f=list[0],im=new THREE.InstancedMesh(f.geometry,f.material,cap);im.frustumCulled=false;im.castShadow=f.castShadow;im.receiveShadow=f.receiveShadow;im.matrixAutoUpdate=false;im.count=0;im.name='suru71';
   scene.add(im);s={im,cap,list:[]};SU71.keys.set(k,s);}
  s.list=list;for(const o of list)keep.add(o);}
 for(const [k,s] of SU71.keys)if(!map.has(k)||map.get(k).length<4){if(s.im.parent)s.im.parent.remove(s.im);s.im.dispose();SU71.keys.delete(k);}
 for(const o of SU71.hid)if(!keep.has(o))suRestore71(o);for(const o of [...SU71.hid])if(!keep.has(o))SU71.hid.delete(o);}
/* her kare: three dünya matrislerini güncelledikten SONRA, çizim listesi kurulmadan ÖNCE çağırdığı scene.onBeforeRender'da
   sürü kopyalarına yaz (render() içindeki diğer sarmalayıcıların hareketleri de dahil). Bloom birkaç geçiş çizer: kare başına bir kez. */
{const _rn=render;render=function(){SU71.f=(SU71.f||0)+1;return _rn.apply(this,arguments);};}
scene.onBeforeRender=function(){if(!SU71.on||SU71.done===SU71.f)return;SU71.done=SU71.f;let n0=0;
 for(const s of SU71.keys.values()){let n=0;const arr=s.im.instanceMatrix.array;
  for(const o of s.list){if(!suVis71(o))continue;if(o.userData.lm71==null){o.userData.lm71=o.layers.mask;SU71.hid.add(o);}o.layers.mask=0;o.matrixWorld.toArray(arr,n*16);n++;}
  s.im.count=n;s.im.instanceMatrix.needsUpdate=true;n0+=n;}
 SU71.live=n0;};
XTICK.push(dt=>{if(SU71.is){if(SU71.on&&SU71.z===Z)try{suTopla71();}catch(e){console.warn('suru71',e);suOff71();SET.suru71=false;}else SU71.is=null;}
 if((SU71.t-=dt)>0)return;SU71.t=.5;
 const ok=SET.suru71!==false&&typeof MODE!=='undefined'&&MODE==='play'&&Z&&Z.kind!=='town'&&Z.enemies;
 let n=0;if(ok)for(const e of Z.enemies)if(!e.dead)n++;
 if(SU71.on&&(!ok||n<16||SU71.z!==Z)){suOff71();return;}
 if(!SU71.on&&ok&&n>=24){SU71.on=1;SU71.z=Z;}
 if(SU71.on&&!SU71.is)SU71.is={L:Z.enemies.slice(),i:0,map:new Map()};});
