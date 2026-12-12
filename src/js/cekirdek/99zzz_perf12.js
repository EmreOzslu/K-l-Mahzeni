/* ================= Alfa 1.2 · Performans
   1) Bellek: bırakılan katın geometri/malzeme/dokuları GPU'dan serbest bırakılır (ölçüm: 10 katta doku 114 → 410 birikiyordu).
      Kasaba ve o anki bölgenin kullandıkları korunur; paylaşılan önbellek nesneleri yeniden kullanılırsa three.js otomatik yeniden yükler.
   2) Parçalı zemin: büyük InstancedMesh'ler (zemin, duvar, örneklenmiş süs) 16×16 karelik parçalara bölünür → kamera dışı parçalar çizilmez
      (açık dünyada da aynı: görünürlük parça yönetimi).
   3) Statik dekor örnekleme: aynı geometri+malzemeyi paylaşan ≥6 statik süs tek InstancedMesh'e toplanır (etkileşimli/animasyonlu olanlar hariç). ================= */
const PF12={chunk:24,stats:{}};
function resOf12(root,S){root.traverse(o=>{if(o.geometry)S.g.add(o.geometry);const ms=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(const m of ms){S.m.add(m);for(const k in m){const v=m[k];if(v&&v.isTexture)S.t.add(v);}}});return S;}
function freeZone12(z){if(!z||z===TOWN||z===Z)return;try{const keep=resOf12(TOWN.group,{g:new Set(),m:new Set(),t:new Set()});if(Z&&Z.group)resOf12(Z.group,keep);if(P&&P.rig)resOf12(P.rig.root,keep);
  const RGs=new Set(Object.values(typeof RG!=='undefined'?RG:{}));const S=resOf12(z.group,{g:new Set(),m:new Set(),t:new Set()});for(const e of z.enemies||[])if(e&&e.rig&&e.rig.root)resOf12(e.rig.root,S);for(const o of z.ground||[])if(o&&o.g&&o.g.isObject3D)resOf12(o.g,S);let n=0;
  for(const g of S.g)if(!keep.g.has(g)&&!RGs.has(g)){g.dispose();n++;}for(const m of S.m)if(!keep.m.has(m)){m.dispose();n++;}for(const t of S.t)if(!keep.t.has(t)&&!(t.userData&&t.userData.cache12)&&!(t.image&&(t.image.src||t.image instanceof (window.ImageBitmap||Object)))){t.dispose();n++;}PF12.stats.freed=(PF12.stats.freed||0)+n;}catch(e){console.warn('free12',e);}}
{const _dz=disposeZone;disposeZone=function(z){const r=_dz.apply(this,arguments);if(z&&z!==TOWN)setTimeout(()=>freeZone12(z),1200);return r;};}
/* --- r128'de InstancedMesh sınır küresi yok: örnek konumlarından küre hesapla, kare başına elle kamera elemesi --- */
const CUL12={L:[],fr:new THREE.Frustum(),pm:new THREE.Matrix4(),s:new THREE.Sphere()};
/* r128: aynı malzemeyi paylaşan örneklerden biri instanceColor taşıyıp diğeri taşımazsa program paylaşımı yüzünden null özniteliğe takılır
   ("isInterleavedBufferAttribute of null" — 1.0.7'den beri izlenen nadir hata). Çare: her örneklenmiş mesh'e beyaz renk tamponu. */
function icFix12(im){if(im&&im.isInstancedMesh&&!im.instanceColor){const c=new THREE.Color(1,1,1);for(let i=0;i<im.count;i++)im.setColorAt(i,c);im.instanceColor.needsUpdate=true;}}
function icFixAll12(root){if(root)root.traverse(icFix12);}
function sph12(im){icFix12(im);const m=new THREE.Matrix4(),p=new THREE.Vector3(),b=new THREE.Box3();if(!im.geometry.boundingSphere)im.geometry.computeBoundingSphere();const gr=im.geometry.boundingSphere.radius;
 for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);p.setFromMatrixPosition(m);b.expandByPoint(p);}const c=new THREE.Vector3();b.getCenter(c);let r=0;for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);p.setFromMatrixPosition(m);const sc=m.getMaxScaleOnAxis();r=Math.max(r,p.distanceTo(c)+gr*sc);}
 im.userData.sph12=new THREE.Sphere(c,r);im.frustumCulled=false;CUL12.L.push(im);}
{const _rn=render;render=function(){try{if(CUL12.L.length){CUL12.pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);CUL12.fr.setFromProjectionMatrix(CUL12.pm);let w=0;
  for(const im of CUL12.L){if(!im.parent)continue;CUL12.L[w++]=im;const sp=im.userData.sph12;CUL12.s.copy(sp).applyMatrix4(im.parent.matrixWorld);im.visible=CUL12.fr.intersectsSphere(CUL12.s);}CUL12.L.length=w;}}catch(e){}return _rn.apply(this,arguments);};}
/* --- parçalı InstancedMesh --- */
function chunkInst12(z){if(!z||!z.group)return;const C=PF12.chunk;const m=new THREE.Matrix4(),p=new THREE.Vector3(),c=new THREE.Color();
 for(const o of z.group.children.slice()){if(!o.isInstancedMesh||o.count<300||o.userData.ch12||o.userData.keep12)continue;const B=new Map();
  for(let k=0;k<o.count;k++){o.getMatrixAt(k,m);p.setFromMatrixPosition(m);const key=Math.floor(p.x/C)+','+Math.floor(p.z/C);let L=B.get(key);if(!L)B.set(key,L=[]);L.push(k);}
  if(B.size<2)continue;for(const L of B.values()){const im=new THREE.InstancedMesh(o.geometry,o.material,L.length);im.castShadow=o.castShadow;im.receiveShadow=o.receiveShadow;im.renderOrder=o.renderOrder;im.userData=Object.assign({},o.userData,{ch12:1});
   L.forEach((k,i)=>{o.getMatrixAt(k,m);im.setMatrixAt(i,m);if(o.instanceColor){o.getColorAt(k,c);im.setColorAt(i,c);}});im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;sph12(im);z.group.add(im);}
  z.group.remove(o);PF12.stats.chunks=(PF12.stats.chunks||0)+B.size;}}
/* --- statik dekor örnekleme --- */
function refSet12(z){const R=new Set();const add=x=>{if(x&&x.isObject3D)x.traverse(o=>R.add(o));};for(const key in z){const L=z[key];if(!Array.isArray(L)||key==='rooms')continue;for(const it of L){if(!it||typeof it!=='object')continue;if(it.isObject3D){add(it);continue;}for(const f in it){const v=it[f];if(v&&v.isObject3D)add(v);else if(v&&v.root&&v.root.isObject3D)add(v.root);}}}return R;}
function INSTOK12(o){const g=o.geometry,m=o.material;if(!g.isBufferGeometry||g.isInstancedBufferGeometry||!g.attributes.position||!g.attributes.normal)return false;if(g.morphAttributes&&Object.keys(g.morphAttributes).length)return false;
 for(const k in g.attributes){const a=g.attributes[k];if(!a||a.isInterleavedBufferAttribute)return false;}if(g.index===undefined)return false;
 return !!(m&&(m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshBasicMaterial)&&!m.isShaderMaterial&&!m.morphTargets&&!m.skinning&&m.onBeforeCompile===THREE.Material.prototype.onBeforeCompile);}
const WP12=new THREE.Vector3();
function instDecor12(z){if(!z||!z.group||z===TOWN)return;z.group.updateMatrixWorld(true);const ref=refSet12(z);const G=new Map();const inv=new THREE.Matrix4().copy(z.group.matrixWorld).invert();
 z.group.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||ref.has(o)||Array.isArray(o.material)||!o.geometry||o.userData.dyn||o.material.transparent||o.onBeforeRender!==THREE.Object3D.prototype.onBeforeRender||!INSTOK12(o))return;
  let a=o.parent,bad=false;while(a&&a!==z.group){if(ref.has(a)||a.userData.dyn||a.isBone){bad=true;break;}a=a.parent;}if(bad||!a)return;o.getWorldPosition(WP12);const k=o.geometry.uuid+'|'+o.material.uuid+'|'+Math.floor(WP12.x/PF12.chunk)+','+Math.floor(WP12.z/PF12.chunk);let L=G.get(k);if(!L)G.set(k,L=[]);L.push(o);});
 let saved=0;for(const L of G.values()){if(L.length<4)continue;const o0=L[0];const im=new THREE.InstancedMesh(o0.geometry,o0.material,L.length);im.castShadow=o0.castShadow;im.receiveShadow=o0.receiveShadow;im.userData.keep12=1;const m=new THREE.Matrix4();
  L.forEach((o,i)=>{m.multiplyMatrices(inv,o.matrixWorld);im.setMatrixAt(i,m);o.visible=false;o.userData.inst12=1;});im.instanceMatrix.needsUpdate=true;sph12(im);z.group.add(im);saved+=L.length-1;}
 PF12.stats.decor=saved;}
{const _bt=buildTiles;buildTiles=function(z){const r=_bt.apply(this,arguments);try{icFixAll12(z&&z.group);if(z&&z!==TOWN)chunkInst12(z);}catch(e){console.warn('chunk12',e);}return r;};}
{const _sz=switchZone;switchZone=function(z,p){const r=_sz.apply(this,arguments);try{if(z&&z!==TOWN&&!z.inst12&&SET.inst12!==false){z.inst12=1;setTimeout(()=>{try{icFixAll12(z.group);if(Z===z)instDecor12(z);}catch(e){console.warn('inst12',e);}},50);}}catch(e){}return r;};}
/* sonradan oluşturulan tüm örneklenmiş meshler de renk tamponuyla doğsun (efekt, kan izi, arazi kenarı…) */
{const IM=THREE.InstancedMesh;THREE.InstancedMesh=class extends IM{constructor(g,m,c){super(g,m,c);try{const w=new THREE.Color(1,1,1);for(let i=0;i<c;i++)this.setColorAt(i,w);}catch(e){}}};
 try{icFixAll12(scene);if(TOWN)icFixAll12(TOWN.group);}catch(e){}}
/* kumaş/sancak dokusu her prop için yeniden üretiliyordu (her katta ~15 yeni doku + 64×128 fbm döngüsü): renk başına 8 desenle önbellek */
const CLOTH12=new Map();{const _ct=clothTex;clothTex=function(col,emb){const k=col+'|'+((emb|0)%8);let t=CLOTH12.get(k);if(!t){t=_ct.call(this,col,(emb|0)%8);t.userData=Object.assign(t.userData||{},{cache12:1});CLOTH12.set(k,t);}return t;};}
/* WebGL numbers use the same placement and current text as their DOM equivalent.
   Repaint the recycled canvas only when its visible content actually changes. */
const DN12={pool:[],act:[],at:new THREE.Vector3(),font:'KMCinzel, Cinzel, Georgia, serif',fontVersion:0};
if(document.fonts)document.fonts.load('800 18px KMCinzel','0123456789!İÜŞĞ').then(()=>{DN12.fontVersion++;}).catch(()=>{});
function dnSprite12(){
 let s=DN12.pool.pop();if(s)return s;
 const c=document.createElement('canvas');c.width=256;c.height=48;
 const t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;t.encoding=THREE.sRGBEncoding;t.userData={cache12:1};
 s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));
 s.renderOrder=999;s.userData.c=c;s.userData.ctx=c.getContext('2d');return s;
}
function drawDn12(w,h){
 const gl=SET.dnGL12!==false,A=DN12.act;
 for(let i=A.length-1;i>=0;i--){
  const a=A[i];if(gl&&a.el.isConnected)continue;
  scene.remove(a.sprite);DN12.pool.push(a.sprite);a.sprite=null;A.splice(i,1);
 }
 if(!gl)return;
 for(const n of DNS){
  n.el.style.visibility='hidden';
  let s=n.sprite;
  if(!n.visible||!n.alpha){if(s)s.visible=false;continue;}
  if(!s){n.sprite=s=dnSprite12();n.paintText=null;scene.add(s);A.push(n);}
  const text=n.el.textContent,col=n.el.style.color||'#fff',fs=n.fs;
  if(n.paintText!==text||n.paintColor!==col||n.paintFS!==fs||n.paintFont!==DN12.fontVersion){
   const ctx=s.userData.ctx;
   let fp=Math.round(fs*1.65);ctx.font=`800 ${fp}px ${DN12.font}`;
   const width=ctx.measureText(text).width;
   if(width>246)fp=Math.max(9,Math.floor(246*fp/width));
   ctx.clearRect(0,0,256,48);ctx.font=`800 ${fp}px ${DN12.font}`;
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=5;ctx.lineJoin='round';ctx.strokeStyle='rgba(0,0,0,.92)';
   ctx.strokeText(text,128,25);ctx.fillStyle=col;ctx.fillText(text,128,25);
   s.material.map.needsUpdate=true;n.paintText=text;n.paintColor=col;n.paintFS=fs;n.paintFont=DN12.fontVersion;
  }
  s.position.set(n.sx/w*2-1,1-n.sy/h*2,n.ndc).unproject(camera);
  const depth=-DN12.at.copy(s.position).applyMatrix4(camera.matrixWorldInverse).z;
  const px=2*depth/(h*camera.projectionMatrix.elements[5])*n.scale/1.65;
  s.scale.set(256*px,48*px,1);s.material.opacity=n.alpha;s.visible=true;
 }
}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Hasar sayıları <button class="btn sm" data-dn12="1">${SET.dnGL12===false?'DOM':'WebGL'}</button></div></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dn12]');if(!b)return;SET.dnGL12=SET.dnGL12===false;saveSet();b.textContent=SET.dnGL12===false?'DOM':'WebGL';});
