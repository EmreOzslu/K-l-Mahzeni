/* ================= Alfa 1.2 · Performans
   1) Bellek: bırakılan katın geometri/malzeme/dokuları GPU'dan serbest bırakılır (ölçüm: 10 katta doku 114 → 410 birikiyordu).
      Kasaba ve o anki bölgenin kullandıkları korunur; paylaşılan önbellek nesneleri yeniden kullanılırsa three.js otomatik yeniden yükler.
   2) Parçalı zemin: büyük InstancedMesh'ler (zemin, duvar, örneklenmiş süs) 16×16 karelik parçalara bölünür → kamera dışı parçalar çizilmez
      (açık dünyada da aynı: görünürlük parça yönetimi).
   3) Statik dekor örnekleme: aynı geometri+malzemeyi paylaşan ≥6 statik süs tek InstancedMesh'e toplanır (etkileşimli/animasyonlu olanlar hariç). ================= */
const PF12={chunk:24,stats:{}};
/* One ownership walk: keep first-seen order while deduplicating overlapping roots. */
function resOf12(root,S){if(!root?.traverse)return S;const seen=S.roots12||(S.roots12=new Set());
 for(let p=root;p;p=p.parent)if(seen.has(p))return S;seen.add(root);
 function scan(m){if(!m||S.m.has(m))return;S.m.add(m);for(const k in m){const v=m[k];if(v&&v.isTexture)S.t.add(v);}}
 root.traverse(o=>{if(o.geometry)S.g.add(o.geometry);const m=o.material;if(Array.isArray(m)){for(const v of m)scan(v);}else scan(m);});return S;}
/* Bone textures are Skeleton-owned, not material maps. Only release a mesh's skeleton
   when its complete bone hierarchy belongs to the retired tree and no live tree references it. */
function ownSk12(root,S){
 if(!root)return S;
 root.traverse(o=>{const k=o.skeleton;if(!k?.boneTexture||!k.bones?.length||S.has(k))return;
  if(k.bones.every(b=>{for(let p=b;p;p=p.parent)if(p===root)return true;return false;}))S.add(k);
 });return S;
}
function freeSk12(S,roots){
 if(!S.size)return 0;
 const R=new Set(roots);
 for(const r of R)if(r&&S.size){let covered=false;for(let p=r.parent;p;p=p.parent)if(R.has(p)){covered=true;break;}if(!covered)r.traverse(o=>{if(o.skeleton)S.delete(o.skeleton);});}
 let n=0;for(const k of S)if(k.boneTexture){k.dispose();n++;}return n;
}
function freeZoneSk12(z){
 const S=ownSk12(z.group,new Set());
 for(const e of z.enemies||[]){const r=e?.rig?.root;if(!r)continue;let p=r;while(p&&p!==z.group)p=p.parent;if(!p)ownSk12(r,S);}
 // Town and the currently parked dungeon remain playable.
 const n=freeSk12(S,new Set([scene,TOWN?.group,DZ?.group,Z?.group,P?.rig?.root]));
 PF12.stats.boneFreed=(PF12.stats.boneFreed||0)+n;
 // The per-zone ambient-occlusion grid is a shader uniform, not a material map.
 // A parked or current zone still owns it; the new live uniform cannot be disposed.
 const ao=z.gao13;if(ao&&typeof TX12!=='undefined'&&TX12.gao.value!==ao&&TOWN?.gao13!==ao&&DZ?.gao13!==ao&&Z?.gao13!==ao){ao.dispose();z.gao13=null;PF12.stats.aoFreed=(PF12.stats.aoFreed||0)+1;}
}
function freeZone12(z){if(!z||z===TOWN||z===Z||(typeof DZ!=='undefined'&&z===DZ))return;
 try{const keep={g:new Set(),m:new Set(),t:new Set()};if(typeof scene!=='undefined')resOf12(scene,keep);resOf12(TOWN?.group,keep);resOf12(Z?.group,keep);if(typeof DZ!=='undefined')resOf12(DZ?.group,keep);resOf12(P?.rig?.root,keep);
 const RGs=new Set(Object.values(typeof RG!=='undefined'?RG:{}));const S=resOf12(z.group,{g:new Set(),m:new Set(),t:new Set()});for(const e of z.enemies||[])if(e?.rig?.root)resOf12(e.rig.root,S);for(const o of z.ground||[])if(o?.g?.isObject3D)resOf12(o.g,S);
 let n=0;const free=r=>{try{r.dispose();n++;}catch(e){console.warn('free12',e);}};
 for(const g of S.g)if(!keep.g.has(g)&&!RGs.has(g))free(g);
 for(const m of S.m)if(!keep.m.has(m))free(m);
 for(const t of S.t)if(!keep.t.has(t)&&!t.userData?.cache12&&!(t.image&&(t.image.src||(typeof window.ImageBitmap==='function'&&t.image instanceof window.ImageBitmap))))free(t);
 PF12.stats.freed=(PF12.stats.freed||0)+n;}catch(e){console.warn('free12',e);}}
{const _dz=disposeZone;const pending12=new WeakMap();disposeZone=function(z){const r=_dz.apply(this,arguments);if(z&&z!==TOWN){
 const L=CUL12.L;let w=0;for(const im of L){let p=im.parent;if(!p)continue;while(p&&p!==z.group)p=p.parent;if(!p)L[w++]=im;}L.length=w;
 z.group?.traverse(o=>{if(o.isInstancedMesh)o.dispose();});
 z.fine12=null;
 const previous=pending12.get(z);if(previous!==undefined)clearTimeout(previous);
 const timer=setTimeout(()=>{if(pending12.get(z)!==timer)return;pending12.delete(z);if(z!==Z&&z!==DZ){freeZone12(z);freeZoneSk12(z);}},1200);pending12.set(z,timer);
}return r;};}
/* --- r128'de InstancedMesh sınır küresi yok: örnek konumlarından küre hesapla, kare başına elle kamera elemesi --- */
const CUL12={L:[],fr:new THREE.Frustum(),pm:new THREE.Matrix4(),s:new THREE.Sphere()};
/* r128: aynı malzemeyi paylaşan örneklerden biri instanceColor taşıyıp diğeri taşımazsa program paylaşımı yüzünden null özniteliğe takılır
   ("isInterleavedBufferAttribute of null" — 1.0.7'den beri izlenen nadir hata). Çare: her örneklenmiş mesh'e beyaz renk tamponu. */
function icFix12(im){if(im&&im.isInstancedMesh&&!im.instanceColor){const c=new THREE.Color(1,1,1);for(let i=0;i<im.count;i++)im.setColorAt(i,c);im.instanceColor.needsUpdate=true;}}
function icFixAll12(root){if(root)root.traverse(icFix12);}
function sph12(im){icFix12(im);const m=new THREE.Matrix4(),p=new THREE.Vector3(),b=new THREE.Box3();if(!im.geometry.boundingSphere)im.geometry.computeBoundingSphere();const gr=im.geometry.boundingSphere.radius;
 for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);p.setFromMatrixPosition(m);b.expandByPoint(p);}const c=new THREE.Vector3();b.getCenter(c);let r=0;for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);p.setFromMatrixPosition(m);const sc=m.getMaxScaleOnAxis();r=Math.max(r,p.distanceTo(c)+gr*sc);}
 im.userData.sph12=new THREE.Sphere(c,r);im.frustumCulled=false;CUL12.L.push(im);}
/* Görüşe giren bir hücrenin içindeki örnekler hâlâ bütün katı çizebiliyor.
   Yalnız statik grupları süz. Tam diziler oyun kodunda kalır, GPU için
   görünür sıra değişince sadece değişen aralığı yükle. */
function fineList12(z){
 const list=[];
 for(const o of z.group.children){
  if(!o.isInstancedMesh||!o.instanceColor||o.count<2||o.material.transparent||
     !(o.userData.fine12||o.userData.ch12)||o.geometry.parameters?.radialSegments===4)continue;
  const g=o.geometry;
  if((g.index||g.attributes.position).count*o.count<2400)continue;
  list.push({o,n:o.count,ids:null,used:0,active:false});
 }
 return z.fine12=list;
}
function fineInit12(b){
 const o=b.o,g=o.geometry,n=o.count,m=new THREE.Matrix4(),box=new THREE.Box3(),s=new THREE.Sphere();
 if(!g.boundingBox)g.computeBoundingBox();
 b.bounds=new Float32Array(n*4);
 for(let i=0;i<n;i++){
  o.getMatrixAt(i,m);
  box.copy(g.boundingBox).applyMatrix4(m).getBoundingSphere(s);
  s.center.toArray(b.bounds,i*4);b.bounds[i*4+3]=s.radius+.04;
 }
 // Contiguous instance chunks usually share a small world region. Build conservative
 // local-space bounds once from the very same Float32 spheres used by the old test.
 const A=b.bounds,B=b.blocks=new Float64Array(Math.ceil(n/32)*6);
 for(let i=0,k=0;i<n;i+=32,k+=6){
  let lx=Infinity,ly=Infinity,lz=Infinity,hx=-Infinity,hy=-Infinity,hz=-Infinity;
  for(let j=i*4;j<Math.min(n,i+32)*4;j+=4){const x=A[j],y=A[j+1],z=A[j+2],r=A[j+3];
   lx=Math.min(lx,x-r);ly=Math.min(ly,y-r);lz=Math.min(lz,z-r);hx=Math.max(hx,x+r);hy=Math.max(hy,y+r);hz=Math.max(hz,z+r);}
  B[k]=lx;B[k+1]=ly;B[k+2]=lz;B[k+3]=hx;B[k+4]=hy;B[k+5]=hz;
 }
 // Randomly scattered source order has little block coherence. In that case
 // keep the old scan itself instead of paying extra broad tests every frame.
 b.blockN=32;if(B.length>6){let lx=Infinity,ly=Infinity,lz=Infinity,hx=-Infinity,hy=-Infinity,hz=-Infinity,sx=0,sz=0;
  for(let k=0;k<B.length;k+=6){lx=Math.min(lx,B[k]);ly=Math.min(ly,B[k+1]);lz=Math.min(lz,B[k+2]);hx=Math.max(hx,B[k+3]);hy=Math.max(hy,B[k+4]);hz=Math.max(hz,B[k+5]);sx+=B[k+3]-B[k];sz+=B[k+5]-B[k+2];}
  const spread=(sx/Math.max(1e-9,hx-lx)+sz/Math.max(1e-9,hz-lz))/(B.length/6);
  if(!Number.isFinite(spread)||spread>1.5){b.blockN=0;b.blocks=null;}
 }
 b.ids=new Int32Array(n).fill(-1);
 b.matrix=o.instanceMatrix.array;b.color=o.instanceColor.array;
 b.drawM=new Float32Array(b.matrix.length);b.drawC=new Float32Array(b.color.length);
 b.mv=o.instanceMatrix.version;b.cv=o.instanceColor.version;b.used=0;
}
const FINE12={local:new THREE.Matrix4(),fr:new THREE.Frustum()};
// Whole-block accept/reject is only an early out. Borderline or invalid blocks
// take the original per-sphere path, preserving the precise visible index list.
function fineBlock12(B,k,planes){let all=true;
 const lx=B[k],ly=B[k+1],lz=B[k+2],hx=B[k+3],hy=B[k+4],hz=B[k+5];
 for(let p=0;p<6;p++){const f=planes[p],v=f.normal,x=v.x,y=v.y,z=v.z;
  const lo=x*(x>=0?lx:hx)+y*(y>=0?ly:hy)+z*(z>=0?lz:hz)+f.constant;
  const hi=x*(x>=0?hx:lx)+y*(y>=0?hy:ly)+z*(z>=0?hz:lz)+f.constant;
  if(!Number.isFinite(lo)||!Number.isFinite(hi))return 0;
  const e=1e-7*(1+Math.abs(x)*Math.max(Math.abs(lx),Math.abs(hx))+Math.abs(y)*Math.max(Math.abs(ly),Math.abs(hy))+Math.abs(z)*Math.max(Math.abs(lz),Math.abs(hz))+Math.abs(f.constant));
  if(hi < -e)return -1;if(lo<e)all=false;
 }
 return all?1:0;
}
function fineDraw12(b,pm){
 const o=b.o;
 if(!o.visible||!o.parent)return;
 const M=o.instanceMatrix,C=o.instanceColor;
 if(o.count!==b.n||(o.castShadow&&renderer.shadowMap.enabled)){
  // Shadow maps and resized sets need the complete, original GPU buffers.
  if(b.ids){
   b.ids=null;
   M.updateRange.count=C.updateRange.count=-1;
   M.needsUpdate=C.needsUpdate=true;
  }
  return;
 }
 if(!b.ids||M.version!==b.mv||C.version!==b.cv)fineInit12(b);
 const planes=FINE12.fr.setFromProjectionMatrix(FINE12.local.multiplyMatrices(pm,o.matrixWorld)).planes;
 const A=b.bounds,ids=b.ids;
 let n=0,lo=b.n,hi=-1;
 if(!b.blockN){
 outer:for(let i=0,j=0;i<b.n;i++,j+=4){
  const x=A[j],y=A[j+1],z=A[j+2],r=-A[j+3];
  for(let p=0;p<6;p++){
   const f=planes[p],v=f.normal;
   if(v.x*x+v.y*y+v.z*z+f.constant<r)continue outer;
  }
  if(n>=b.used||ids[n]!==i){
   ids[n]=i;if(n<lo)lo=n;hi=n;
   for(let l=0;l<16;l++)b.drawM[16*n+l]=b.matrix[16*i+l];
   for(let l=0;l<3;l++)b.drawC[3*n+l]=b.color[3*i+l];
  }
  n++;
 }
 }else for(let base=0,k=0;base<b.n;base+=b.blockN,k+=6){
  const inside=fineBlock12(b.blocks,k,planes);if(inside<0)continue;
  const end=Math.min(b.n,base+b.blockN);
  outer:for(let i=base,j=base*4;i<end;i++,j+=4){
   if(!inside){const x=A[j],y=A[j+1],z=A[j+2],r=-A[j+3];
    for(let p=0;p<6;p++){const f=planes[p],v=f.normal;if(v.x*x+v.y*y+v.z*z+f.constant<r)continue outer;}}
   if(n>=b.used||ids[n]!==i){
    ids[n]=i;if(n<lo)lo=n;hi=n;
    for(let l=0;l<16;l++)b.drawM[16*n+l]=b.matrix[16*i+l];
    for(let l=0;l<3;l++)b.drawC[3*n+l]=b.color[3*i+l];
   }
   n++;
  }
 }
 b.used=n;b.active=true;o.count=n;
 if(!n){o.visible=false;return;}
 M.array=b.drawM;C.array=b.drawC;
 if(hi>=lo){
  M.updateRange.offset=lo*16;M.updateRange.count=(hi-lo+1)*16;M.needsUpdate=true;
  C.updateRange.offset=lo*3;C.updateRange.count=(hi-lo+1)*3;C.needsUpdate=true;
  b.mv=M.version;b.cv=C.version;
 }
}
function fineRestore12(b){
 if(!b.active)return;
 const o=b.o;o.count=b.n;o.visible=true;
 o.instanceMatrix.array=b.matrix;o.instanceColor.array=b.color;b.active=false;
}
{const _rn=render;render=function(){
 const list=Z?.kind==='dungeon'?(Z.fine12||fineList12(Z)):null;
 try{
  if(CUL12.L.length||list){
   camera.updateMatrixWorld();
   CUL12.pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);CUL12.fr.setFromProjectionMatrix(CUL12.pm);
   let w=0;
   for(const im of CUL12.L){
    if(!im.parent)continue;
    CUL12.L[w++]=im;
    if(im.parent!==Z?.group)continue;
    CUL12.s.copy(im.userData.sph12).applyMatrix4(im.parent.matrixWorld);
    im.visible=CUL12.fr.intersectsSphere(CUL12.s);
   }
   CUL12.L.length=w;
   if(list)for(const b of list)fineDraw12(b,CUL12.pm);
  }
  return _rn.apply(this,arguments);
 }finally{if(list)for(const b of list)fineRestore12(b);}
};}
/* --- parçalı InstancedMesh --- */
function chunkInst12(z){if(!z||!z.group)return;const C=PF12.chunk;const m=new THREE.Matrix4(),p=new THREE.Vector3(),c=new THREE.Color();
 for(const o of z.group.children.slice()){if(!o.isInstancedMesh||o.userData.ch12||o.userData.keep12)continue;
  /* zemin en pahalı yüzey: duvar, eşya ve bedenlerden sonra çizilir, onların örttüğü yer hiç hesaplanmaz (832'nin uçurumu 40+) */if(o.renderOrder===0&&o.geometry.type==='BoxGeometry'&&o.geometry.parameters.height===.6&&!o.material.transparent)o.renderOrder=30;
  if(o.count<300)continue;const B=new Map();
  for(let k=0;k<o.count;k++){o.getMatrixAt(k,m);p.setFromMatrixPosition(m);const key=Math.floor(p.x/C)+','+Math.floor(p.z/C);let L=B.get(key);if(!L)B.set(key,L=[]);L.push(k);}
  if(B.size<2)continue;for(const L of B.values()){const im=new THREE.InstancedMesh(o.geometry,o.material,L.length);im.castShadow=o.castShadow;im.receiveShadow=o.receiveShadow;im.renderOrder=o.renderOrder;im.userData=Object.assign({},o.userData,{ch12:1});
   L.reverse();/* yakındaki taş önce: arkasında kalan yan yüzler derinlik sınamasında elenir */L.forEach((k,i)=>{o.getMatrixAt(k,m);im.setMatrixAt(i,m);if(o.instanceColor){o.getColorAt(k,c);im.setColorAt(i,c);}});im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;sph12(im);z.group.add(im);}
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
function dnMatches12(p,text,col,fs){
 return p.paintText===text&&p.paintColor===col&&p.paintFS===fs&&p.paintFont===DN12.fontVersion;
}
function dnSprite12(text,col,fs){
 // Only idle sprites are eligible. Keep the original pool bound and draw order.
 const pool=DN12.pool;
 for(let i=pool.length-1;i>=0;i--){
  const sprite=pool[i];if(!dnMatches12(sprite.userData,text,col,fs))continue;
  pool[i]=pool[pool.length-1];pool.pop();return sprite;
 }
 let s=pool.pop();if(s)return s;
 const c=document.createElement('canvas');c.width=256;c.height=48;
 const t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;t.encoding=THREE.sRGBEncoding;t.userData={cache12:1};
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
  if(n.el.style.visibility!=='hidden')n.el.style.visibility='hidden';
  let s=n.sprite;
  if(!n.visible||!n.alpha){if(s)s.visible=false;continue;}
  const text=n.el.textContent,col=n.el.style.color||'#fff',fs=n.fs;
  if(!s){n.sprite=s=dnSprite12(text,col,fs);scene.add(s);A.push(n);}
  const paint=s.userData;
  if(!dnMatches12(paint,text,col,fs)){
   const ctx=paint.ctx;
   let fp=Math.round(fs*1.65);ctx.font=`800 ${fp}px ${DN12.font}`;
   const width=ctx.measureText(text).width;
   if(width>246)fp=Math.max(9,Math.floor(246*fp/width));
   ctx.clearRect(0,0,256,48);ctx.font=`800 ${fp}px ${DN12.font}`;
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=5;ctx.lineJoin='round';ctx.strokeStyle='rgba(0,0,0,.92)';
   ctx.strokeText(text,128,25);ctx.fillStyle=col;ctx.fillText(text,128,25);
   s.material.map.needsUpdate=true;paint.paintText=text;paint.paintColor=col;paint.paintFS=fs;paint.paintFont=DN12.fontVersion;
  }
  s.position.set(n.sx/w*2-1,1-n.sy/h*2,n.ndc).unproject(camera);
  const depth=-DN12.at.copy(s.position).applyMatrix4(camera.matrixWorldInverse).z;
  const px=2*depth/(h*camera.projectionMatrix.elements[5])*n.scale/1.65;
  s.scale.set(256*px,48*px,1);s.material.opacity=n.alpha;s.visible=true;
 }
}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Hasar sayıları <button class="btn sm" data-dn12="1">${SET.dnGL12===false?'DOM':'WebGL'}</button></div></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dn12]');if(!b)return;SET.dnGL12=SET.dnGL12===false;saveSet();b.textContent=SET.dnGL12===false?'DOM':'WebGL';});
