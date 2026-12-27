/* ================= FPS17 · 60 FPS: çizim çağrısı ve ilk çizim takılması =================
 Ölçüm (yazılım çizici, 30 düşman stres): ana sahne 1200–1390 çizim çağrısı; düşman başına ~10 parça, kahraman 125 parça.
 En kötü kareler (100–150 ms) yeni shader programı + 150 doku/geometri yüklemesiyle aynı kare.
 1) sk17: iskelet parçaları malzeme başına TEK SkinnedMesh'e iner. Her parça kendi kemiğine sabit (ağırlık 1) bağlıdır,
    GPU'da oynar. Asıl parçalar SİLİNMEZ: layer 31'e alınır (çizilmez); referanslar, rig.mats, malzeme değişimleri çalışır.
    Hiç birleşmeyenler: adlı mesh referansları (pelerin, saç…), silah/kalkan alt ağaçları, saydam/arka yüz, kumaş (userData.base),
    vertex renkli/morph/çoklu malzeme. Aynı malzemeyi birleşmeyen bir parça da kullanıyorsa o malzeme hiç birleşmez (program iki kez seçilmesin).
    heal17: her kare 3 iskelet taranır; kendi başına oynayan, gizlenen, geometrisi değişen ya da sökülen parça birleştirmeden çıkarılır.
 2) warm17: bölgeye girişte gizliler dahil tüm programlar derlenir, sahnedeki dokular GPU'ya önceden yüklenir.
    Her yeni iskelet (doğan düşman, kahraman yeniden kurulumu) kendi programını ve dokusunu yükleme anında hazırlar.
 Kapatma: SET.sk17=false (yeni kurulan modellerde). Kare başına new yok; tarama yalnız sayı karşılaştırması. */
const FPS17={L:31,EXC:/^(weap|wpn|shield|shld|cape|cloak|hair|bow|quiv|sheath|blade|flail|spear|book|tome|lamp|lant|orb|wing|tail|whip|staff|stave|off)/i,
 rigs:[],ri:0,bos:0,G:new Map(),OG:new Map(),Gn:0,lights:null,ts:null,olm:{},st:{rigs:0,parts:0,meshes:0,heal:0},M:null,N:null};
function okPart17(m){const t=m.material;if(!m.isMesh||m.isSkinnedMesh||m.isInstancedMesh||!t||Array.isArray(t))return false;
 const u=m.userData;if(u.sk17||u.dyn17||u.base||u.own||m.morphTargetInfluences)return false;
 if(t.transparent||t.side===THREE.BackSide||t.aoMap||t.lightMap||t===blobMat)return false;
 /* köşe renkli malzeme (V6-14: sınıf imzaları) renk özniteliğiyle birleşir; renksiz malzemede renk özniteliği yine reddedilir */
 const a=m.geometry&&m.geometry.attributes;if(!(a&&a.position&&a.normal&&!a.skinIndex&&a.position.itemSize===3))return false;
 return t.vertexColors?!!(a.color&&a.color.itemSize===3):!a.color;}
/* indekssiz Float32 kopya (position/normal/uv). GLB proplarının sıkıştırılmış (normalized Int16, interleaved) öznitelikleri
   ham .array kopyalanınca köşeler binlerce birim uzağa fırlıyordu: erişimcilerle (getX…) çözülür. */
function flat17(g0){const g=new THREE.BufferGeometry(),ix=g0.index;for(const a of ['position','normal','uv']){const A=g0.attributes[a];if(!A)continue;const w=A.itemSize,n=ix?ix.count:A.count,r=new Float32Array(n*w);
 for(let i=0;i<n;i++){const j=ix?ix.getX(i):i,o=i*w;r[o]=A.getX(j);if(w>1)r[o+1]=A.getY(j);if(w>2)r[o+2]=A.getZ(j);}g.setAttribute(a,new THREE.BufferAttribute(r,w));}return g;}
/* indeksli kopya: köşeler paylaşılır (indekssiz kopya köşe gölgelendiricisini üçgen×3 kez çalıştırıyordu; deri+iskelet dönüşümü köşe başına).
   Erişimcilerle okunur (GLB normalized/interleaved öznitelikler). Dönen: {p,n,u,ix,c} */
function flat17i(g0,M){const A=g0.attributes,P=A.position,N=A.normal,U=A.uv&&A.uv.itemSize===2?A.uv:null,c=P.count,p=new Float32Array(c*3),n=new Float32Array(c*3),u=new Float32Array(c*2);
 const e=M.elements,nm=FPS17.NM||(FPS17.NM=new THREE.Matrix3());nm.getNormalMatrix(M);const q=nm.elements;
 for(let i=0;i<c;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);p[i*3]=e[0]*x+e[4]*y+e[8]*z+e[12];p[i*3+1]=e[1]*x+e[5]*y+e[9]*z+e[13];p[i*3+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
  const a=N.getX(i),b=N.getY(i),d=N.getZ(i);let X=q[0]*a+q[3]*b+q[6]*d,Y=q[1]*a+q[4]*b+q[7]*d,Z=q[2]*a+q[5]*b+q[8]*d;const l=Math.hypot(X,Y,Z)||1;n[i*3]=X/l;n[i*3+1]=Y/l;n[i*3+2]=Z/l;
  if(U){u[i*2]=U.getX(i);u[i*2+1]=U.getY(i);}}
 const C=A.color&&A.color.itemSize===3?A.color:null;let col=null;if(C){col=new Float32Array(c*3);for(let i=0;i<c;i++){col[i*3]=C.getX(i);col[i*3+1]=C.getY(i);col[i*3+2]=C.getZ(i);}}
 const I=g0.index;let ix;if(I){ix=new Uint32Array(I.count);for(let i=0;i<I.count;i++)ix[i]=I.getX(i);}else{ix=new Uint32Array(c);for(let i=0;i<c;i++)ix[i]=i;}
 /* negatif ölçek (ayna) üçgen yönünü çevirir: dönüştürülmüş indekssiz kopyada applyMatrix4 bunu düzeltmiyordu, burada da aynı (davranış korunur) */
 return {p,n,u,ix,c,col};}
function geo17(L,bi,inv){/* one final indexed allocation; no per-part transformed arrays or copy pass */
 const M=FPS17.M||(FPS17.M=new THREE.Matrix4()),NM=FPS17.NM||(FPS17.NM=new THREE.Matrix3());let n=0,ni=0;
 for(const m of L){const g=m.geometry,c=g.attributes.position.count;n+=c;ni+=g.index?g.index.count:c;}
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2),si=new Uint16Array(n*4),sw=new Float32Array(n*4),IX=n>65535?new Uint32Array(ni):new Uint16Array(ni);
 const first=L[0]?.geometry.attributes.color,CL=first&&first.itemSize===3?new Float32Array(n*3):null;let o=0,oi=0;
 // Normalized/interleaved GLB attributes must use Three's accessors; the
 // common unnormalized BufferAttribute can read the exact same native values.
 const raw=a=>a&&!a.normalized&&!a.isInterleavedBufferAttribute&&!a.isGLBufferAttribute?a.array:null;
 for(let k=0;k<L.length;k++){const m=L[k],g=m.geometry,A=g.attributes,P=A.position,N=A.normal,U=A.uv&&A.uv.itemSize===2?A.uv:null,C=A.color&&A.color.itemSize===3?A.color:null,c=P.count,b=bi[k];
  M.multiplyMatrices(inv,m.matrixWorld);const e=M.elements;NM.getNormalMatrix(M);const q=NM.elements,pa=P.itemSize===3?raw(P):null,na=N.itemSize===3?raw(N):null,ua=raw(U),ca=raw(C);
  for(let i=0;i<c;i++){const j=i*3,d=(o+i)*3,v=i*2,w=(o+i)*2,sk=(o+i)*4;
   const x=pa?pa[j]:P.getX(i),y=pa?pa[j+1]:P.getY(i),z=pa?pa[j+2]:P.getZ(i);
   pos[d]=e[0]*x+e[4]*y+e[8]*z+e[12];pos[d+1]=e[1]*x+e[5]*y+e[9]*z+e[13];pos[d+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
   const a=na?na[j]:N.getX(i),bb=na?na[j+1]:N.getY(i),dd=na?na[j+2]:N.getZ(i);
   let X=q[0]*a+q[3]*bb+q[6]*dd,Y=q[1]*a+q[4]*bb+q[7]*dd,Z=q[2]*a+q[5]*bb+q[8]*dd;const l=Math.hypot(X,Y,Z)||1;nor[d]=X/l;nor[d+1]=Y/l;nor[d+2]=Z/l;
   if(U){uv[w]=ua?ua[v]:U.getX(i);uv[w+1]=ua?ua[v+1]:U.getY(i);}if(CL&&C){CL[d]=ca?ca[j]:C.getX(i);CL[d+1]=ca?ca[j+1]:C.getY(i);CL[d+2]=ca?ca[j+2]:C.getZ(i);}si[sk]=b;sw[sk]=1;
  }
  const I=g.index,ia=I?.itemSize===1?raw(I):null;if(I)for(let i=0;i<I.count;i++)IX[oi++]=(ia?ia[i]:I.getX(i))+o;else for(let i=0;i<c;i++)IX[oi++]=i+o;o+=c;
 }
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('uv',new THREE.BufferAttribute(uv,2));if(CL)G.setAttribute('color',new THREE.BufferAttribute(CL,3));
 G.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));G.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));G.setIndex(new THREE.BufferAttribute(IX,1));G.computeBoundingSphere();
 const s=G.boundingSphere;s.radius=s.radius*1.3+.3;return G;}
/* vekil malzeme: aynı malzemeyi birleşmeyen bir parça (silah vb.) da kullanıyorsa SkinnedMesh vekili kullanır (program iki kez seçilmez).
   Renk ve parlama Color nesneleri ORTAK: rig.mats üzerinden vuruş parlaması, yanma/çarpılma rengi vekile de yansır. */
const PX17=new WeakMap();function px17(m){let c=PX17.get(m);if(c)return c;c=m.clone();if(m.color)c.color=m.color;if(m.emissive)c.emissive=m.emissive;if(m.specular)c.specular=m.specular;
 if(Object.prototype.hasOwnProperty.call(m,'onBeforeCompile'))c.onBeforeCompile=m.onBeforeCompile;if(Object.prototype.hasOwnProperty.call(m,'customProgramCacheKey'))c.customProgramCacheKey=m.customProgramCacheKey;c.userData=m.userData;PX17.set(m,c);return c;}
function sk17(r){
 if(!r||!r.root||r.sk17||r.gm||(typeof SET!=='undefined'&&SET.sk17===false))return r;
 try{const root=r.root;root.updateMatrixWorld(true);
  const skip=new Set();for(const k in r){const v=r[k];if(!v||!v.isObject3D||v===root||v===r.yaw||v===r.body)continue;if(v.isMesh||FPS17.EXC.test(k))v.traverse(o=>skip.add(o));}
  const ok=[],bad=new Set();root.traverse(m=>{if(!m.isMesh||m.userData.sk17||m.userData.ol17||!m.visible)return;if(!skip.has(m)&&okPart17(m))ok.push(m);else if(m.material&&!Array.isArray(m.material))bad.add(m.material);});
  const by=new Map();for(const m of ok){const k=m.material.uuid+'|'+(m.castShadow?1:0)+(m.receiveShadow?1:0)+'|'+m.renderOrder;(by.get(k)||by.set(k,[]).get(k)).push(m);}
  let parts=0;for(const L of by.values())if(L.length>=2)parts+=L.length;if(parts<3)return r;
  const B=[],bix=new Map();const bone=o=>{let i=bix.get(o);if(i===undefined){i=B.length;B.push(o);bix.set(o,i);}return i;};
  const inv=new THREE.Matrix4().copy(root.matrixWorld).invert();const R=(FPS17.N||(FPS17.N=new THREE.Matrix4()));
  const jobs=[];for(const L of by.values()){if(L.length<2)continue;const bi=L.map(m=>bone(m.parent));
   const sig=L.map((m,k)=>{R.multiplyMatrices(inv,m.matrixWorld);return m.geometry.uuid+'@'+bi[k]+':'+R.elements.map(v=>Math.round(v*400)).join(',');}).join('|');jobs.push({L,bi,sig});}
  /* bos17: hazır beden (170/686) takılan kahramanın kodla kurulan gövdesi hiç çizilmez. Parçalar yine katman 31'e iner (hayalet izi onları kopyalar),
     ama görünmeyecek birleşik geometri üretilmez: tam mitik takımda her kuşanmada iki kez, ~370 ms sürüyordu */
  if(FPS17.bos)r.bos17=1;const bos=!!r.bos17,skel=bos?null:new THREE.Skeleton(B.slice());const sms=[],src=[];
  for(const j of jobs){if(!bos){let G=FPS17.G.get(j.sig);if(G){FPS17.G.delete(j.sig);FPS17.G.set(j.sig,G);}/* LRU: isabet sona taşınır */
   else{G=geo17(j.L,j.bi,inv);/* önbellek doluysa en eski çıkar (kasaba 400'ü dolduruyordu, zindanda hiç isabet yoktu); çıkan geometri sahibine döner:
     onu kullanan son iskelet söküldüğünde bırakılır (paylaşan başka iskelet varsa three yeniden yükler) */
    if(FPS17.G.size>=400){const k0=FPS17.G.keys().next().value,G0=FPS17.G.get(k0);FPS17.G.delete(k0);delete G0.dispose;G0.userData.own17=1;}
    FPS17.G.set(j.sig,G);FPS17.Gn++;G.dispose=function(){};}
   const m0=j.L[0];const sm=new THREE.SkinnedMesh(G,bad.has(m0.material)?px17(m0.material):m0.material);sm.userData.sk17=1;sm.userData.ol=1;sm.castShadow=m0.castShadow;sm.receiveShadow=m0.receiveShadow;sm.renderOrder=m0.renderOrder;sm.name='sk17';
   root.add(sm);sm.updateMatrixWorld(true);sm.bind(skel,sm.matrixWorld);sms.push(sm);}
   j.L.forEach((m,q)=>{m.layers.set(FPS17.L);R.multiplyMatrices(inv,m.matrixWorld);src.push({m,p:m.parent,g:m.geometry,v:m.geometry.attributes.position.version,e:Float32Array.from(m.matrix.elements),ol0:!!m.userData.ol,bi:j.bi[q],rel:R.clone()});});}
  r.sk17=sms;r.s17=src;r.skel17=skel;FPS17.rigs.push(r);FPS17.st.rigs++;FPS17.st.parts+=src.length;FPS17.st.meshes+=sms.length;
 }catch(e){console.warn('sk17',e);}
 return r;}
function unsk17(r){if(!r||!r.sk17)return;for(const sm of r.sk17){if(sm.parent)sm.parent.remove(sm);if(sm.geometry.userData.own17)THREE.BufferGeometry.prototype.dispose.call(sm.geometry);}
 if(r.ol17){for(const h of r.ol17)if(h.parent)h.parent.remove(h);r.ol17=null;}
 // sk17 constructed this skeleton; outline shares it. Retire only after removing
 // both sets of meshes, and keep any lingering same-rig reference.
 const sk=r.skel17;if(sk?.boneTexture){const S=new Set([sk]);freeSk12(S,r===(typeof P!=='undefined'&&P?.rig)?[r.root,scene]:[r.root]);}
 for(const s of r.s17)s.m.layers.set(0);r.sk17=null;r.s17=null;r.skel17=null;const i=FPS17.rigs.indexOf(r);if(i>=0)FPS17.rigs.splice(i,1);}
/* bir parça kendi başına değişti mi: dönüşüm, geometri, görünürlük (atalar dahil), yer */
function dyn17(r,s){const m=s.m;if(m.parent!==s.p||m.geometry!==s.g||m.geometry.attributes.position.version!==s.v)return true;
 const e=m.matrix.elements,b=s.e;for(let i=0;i<16;i++)if(Math.abs(e[i]-b[i])>1e-4)return true;
 let p=m;while(p&&p!==r.root){if(!p.visible)return true;p=p.parent;}return !p;}
function heal17(r){let bad=null;for(const s of r.s17)if(dyn17(r,s))(bad||(bad=[])).push(s.m);if(!bad)return;
 const ol=r.ol17c;unsk17(r);if(ol){const old=[];r.root.traverse(o=>{if(o.userData.ol===1&&o.isMesh&&!o.isSkinnedMesh&&o.material&&o.material.side===THREE.BackSide&&o.material.isMeshBasicMaterial)old.push(o);});for(const o of old)o.parent.remove(o);}for(const m of bad)m.userData.dyn17=1;FPS17.st.heal++;sk17(r);if(ol&&r.sk17){r.ol=null;outline(r,ol[0],ol[1]);}}
XTICK.push(()=>{const A=FPS17.rigs;for(let k=0,limit=Math.min(3,A.length);k<limit&&A.length;k++){FPS17.ri=(FPS17.ri+1)%A.length;const r=A[FPS17.ri];
 if(!r.root.parent&&!(typeof P!=='undefined'&&P.rig===r)){A.splice(FPS17.ri,1);continue;}if(r.sk17)heal17(r);}});
/* dış hat: birleşmiş iskelette her SkinnedMesh için GPU'da normal boyunca itilmiş tek kabuk (parça başına kabuk yerine) */
function olSk17(c,th){const k=c+'|'+th;let m=FPS17.olm[k];if(m)return m;m=new THREE.MeshBasicMaterial({color:c,side:THREE.BackSide});
 m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <skinning_vertex>','#include <skinning_vertex>\n#ifdef USE_SKINNING\ntransformed+=normalize(objectNormal)*'+th.toFixed(3)+';\n#endif');};
 m.customProgramCacheKey=()=>'ol17'+th.toFixed(3);return FPS17.olm[k]=m;}
{const _ol=outline;outline=function(rig,col,th){if(!rig||!rig.sk17)return _ol.apply(this,arguments);if(rig.ol===col)return;
 const sms=rig.sk17;for(const sm of sms)sm.parent.remove(sm);/* birleşmeyen parçalar eski yolla; gizli asıllar bayraklı */
 const hid=[];for(const s of rig.s17)if(!s.m.userData.ol){hid.push(s.m);s.m.userData.ol=1;}
 try{_ol.apply(this,arguments);}finally{for(const m of hid)m.userData.ol=0;for(const sm of sms)rig.root.add(sm);}
 if(rig.ol17)for(const h of rig.ol17)if(h.parent)h.parent.remove(h);rig.ol17=[];rig.ol17c=[col,th];if(!sms.length)return;
 const t=Math.min(.03,Math.max(.012,(th||.07)*.25));
 const P0=rig.s17.filter(s=>!s.ol0&&!s.m.userData.noOl&&!s.m.material.transparent&&!s.m.material.isMeshBasicMaterial);/* noOl: ince aksesuar (zincir, şerit) kabuğa girmez (V6-11) */if(!P0.length)return;
 const k=P0.map(s=>s.g.uuid+'@'+s.bi+':'+s.rel.elements.map(v=>Math.round(v*400)).join(',')).join('|');let G=FPS17.OG.get(k);if(!G){G=rel17(P0);if(FPS17.OG.size<200){FPS17.OG.set(k,G);G.dispose=function(){};}}
 const h=new THREE.SkinnedMesh(G,olSk17(col,t));h.userData.ol=1;h.userData.ol17=1;h.renderOrder=-1;rig.root.add(h);h.updateMatrixWorld(true);h.bind(sms[0].skeleton,sms[0].bindMatrix);rig.ol17.push(h);};}
/* bağ anındaki kök-göreli matrislerden kemik indeksli geometri (kabuk için; konum+normal+kemik) */
function rel17(L){
 // Keep the legacy path for nonstandard attribute layouts. In the common case
 // read native accessor values through the same Float32 rounding, transform
 // directly into final buffers, and preserve temporary geometry ID/UUID order.
 const native=(a,w)=>{if(!a)return false;const t=a.isInterleavedBufferAttribute?THREE.InterleavedBufferAttribute.prototype:THREE.BufferAttribute.prototype;return !a.isGLBufferAttribute&&a.getX===t.getX&&(w<2||a.getY===t.getY)&&(w<3||a.getZ===t.getZ);};
 if(String(THREE.REVISION)!=='147'||L.some(s=>{const a=s.g.attributes,p=a.position,n=a.normal,u=a.uv,ix=s.g.index;return !p||!n||p.itemSize!==3||n.itemSize!==3||p.count!==n.count||!native(p,3)||!native(n,3)||(u&&(u.itemSize<1||u.itemSize>3||!native(u,u.itemSize)))||(ix&&(ix.itemSize!==1||!native(ix,1)));}))return relLegacy17(L);
 let n=0;for(const s of L)n+=s.g.index?s.g.index.count:s.g.attributes.position.count;
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),si=new Uint16Array(n*4),sw=new Float32Array(n*4),nm=new THREE.Matrix3();let o=0;
 const f=Math.fround,raw=a=>!a.normalized&&!a.isInterleavedBufferAttribute&&!a.isGLBufferAttribute&&a.array instanceof Float32Array?a.array:null;
 for(const s of L){const scratch=new THREE.BufferGeometry(),g=s.g,ix=g.index,P=g.attributes.position,N=g.attributes.normal,c=ix?ix.count:P.count,b=s.bi,m=s.rel;nm.getNormalMatrix(m);
  const e=m.elements,q=nm.elements,pa=raw(P),na=raw(N),ia=ix&&!ix.normalized&&!ix.isInterleavedBufferAttribute?ix.array:null;
  for(let i=0;i<c;i++){const j=ix?(ia?ia[i]:ix.getX(i)):i,h=j*3,d=(o+i)*3,k=(o+i)*4;
   const x=pa?pa[h]:f(P.getX(j)),y=pa?pa[h+1]:f(P.getY(j)),z=pa?pa[h+2]:f(P.getZ(j)),w=1/(e[3]*x+e[7]*y+e[11]*z+e[15]);
   pos[d]=(e[0]*x+e[4]*y+e[8]*z+e[12])*w;pos[d+1]=(e[1]*x+e[5]*y+e[9]*z+e[13])*w;pos[d+2]=(e[2]*x+e[6]*y+e[10]*z+e[14])*w;
   const a=na?na[h]:f(N.getX(j)),b0=na?na[h+1]:f(N.getY(j)),c0=na?na[h+2]:f(N.getZ(j)),X=q[0]*a+q[3]*b0+q[6]*c0,Y=q[1]*a+q[4]*b0+q[7]*c0,Z=q[2]*a+q[5]*b0+q[8]*c0,k0=1/(Math.sqrt(X*X+Y*Y+Z*Z)||1);
   nor[d]=X*k0;nor[d+1]=Y*k0;nor[d+2]=Z*k0;si[k]=b;sw[k]=1;}
  scratch.dispose();o+=c;
 }
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));G.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));
 G.computeBoundingSphere();G.boundingSphere.radius=G.boundingSphere.radius*1.3+.3;return G;}
function relLegacy17(L){let n=0;const parts=L.map(s=>{const g=flat17(s.g);g.applyMatrix4(s.rel);n+=g.attributes.position.count;return g;});
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),si=new Uint16Array(n*4),sw=new Float32Array(n*4);let o=0;
 parts.forEach((g,k)=>{const c=g.attributes.position.count;pos.set(g.attributes.position.array,o*3);nor.set(g.attributes.normal.array,o*3);const b=L[k].bi;for(let i=0;i<c;i++){si[(o+i)*4]=b;sw[(o+i)*4]=1;}o+=c;g.dispose();});
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));G.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));
 G.computeBoundingSphere();G.boundingSphere.radius=G.boundingSphere.radius*1.3+.3;return G;}
/* kabuk için geometrileri uç uca ekle (konum, normal, kemik) */
function cat17(L){let n=0;for(const g of L)n+=g.attributes.position.count;const A={position:[3,Float32Array],normal:[3,Float32Array],skinIndex:[4,Uint16Array],skinWeight:[4,Float32Array]};const G=new THREE.BufferGeometry();
 for(const a in A){const[w,T]=A[a];const arr=new T(n*w);let o=0;for(const g of L){arr.set(g.attributes[a].array,o);o+=g.attributes[a].array.length;}G.setAttribute(a,new THREE.BufferAttribute(arr,w));}
 G.computeBoundingSphere();G.boundingSphere.radius=G.boundingSphere.radius*1.3+.3;return G;}
/* hayalet iz: birleşmiş kabuk değil, asıl parçalar (anlık poz) kopyalanır */
{const _g=ghostOf;ghostOf=function(rig){const L=rig&&rig.sk17;if(!L)return _g.apply(this,arguments);const v=L.map(m=>m.visible);L.forEach(m=>m.visible=false);const O=rig.ol17||[];const ov=O.map(m=>m.visible);O.forEach(m=>m.visible=false);
 try{const g=_g.apply(this,arguments);if(g)g.traverse(o=>o.layers.set(0));return g;}finally{L.forEach((m,i)=>m.visible=v[i]);O.forEach((m,i)=>m.visible=ov[i]);}};}
{const _dr=disposeRig;disposeRig=function(r){try{unsk17(r);}catch(e){}return _dr.apply(this,arguments);};}
/* ---- warm17: program + doku ön yükleme ---- */
function lights17(){const L=[];scene.traverseVisible(o=>{if(o.isLight)L.push(o);});return FPS17.lights=L;}
function tex17(o,set,seen=new Set()){if(!o||!o.traverse)return;o.traverse(x=>{const ms=x.material;if(!ms)return;for(const m of Array.isArray(ms)?ms:[ms]){if(!m||seen.has(m))continue;seen.add(m);for(const k in m){const v=m[k];if(v&&v.isTexture&&v.image)set.add(v);}}});}
function upTex17(set){for(const t of set){let same=false;
 // initTexture in r147 binds and unbinds even an unchanged uploaded 2D texture.
 // Consult this renderer's own resource record; new versions/contexts/disposed
 // textures and dynamic or special targets still follow its native upload path.
 if(String(THREE.REVISION)==='147'&&t?.isTexture&&!t.isVideoTexture&&!t.isCubeTexture&&!t.isRenderTargetTexture&&!t.isDepthTexture&&!t.isData3DTexture&&!t.isDataArrayTexture&&!t.isCompressedTexture){try{const p=renderer.properties.get(t);same=p.__webglInit===true&&!!p.__webglTexture&&p.__version===t.version;}catch(e){}}
 if(!same)try{renderer.initTexture(t);}catch(e){}
}}
function warmRig17(r){/* yalnız bu iskelet: sahnenin ışıklarıyla geçici sahne (ebeveyn değişmez) */
 try{if(!renderer||!scene||!camera||!r||!r.root)return;const ts=FPS17.ts||(FPS17.ts=new THREE.Scene());ts.fog=scene.fog;ts.environment=scene.environment;ts.background=null;
  ts.children=(FPS17.lights||lights17()).concat([r.root]);renderer.compile(ts,camera);ts.children=[];const s=new Set();tex17(r.root,s);upTex17(s);}catch(e){if(FPS17.ts)FPS17.ts.children=[];}}
function warm17(){try{if(!renderer||!scene||!camera)return;lights17();const hid=[],fc=[],kes=renderer.getScissor(new THREE.Vector4()),kesAc=renderer.getScissorTest();
  try{scene.traverse(o=>{if(o.visible===false&&o!==scene){hid.push(o);o.visible=true;}if(o.frustumCulled&&(o.isMesh||o.isPoints||o.isLine||o.isSprite)){fc.push(o);o.frustumCulled=false;}});
   const s=new Set();renderer.compile(scene,camera);tex17(scene,s);upTex17(s);renderer.setScissorTest(true);renderer.setScissor(0,0,1,1);renderer.render(scene,camera);}
  finally{for(const o of hid)o.visible=false;for(const o of fc)o.frustumCulled=true;renderer.setScissor(kes);renderer.setScissorTest(kesAc);}if(typeof warm5==='function')warm5();}catch(e){console.warn('warm17',e);}}
{const _br=buildRig;buildRig=function(o){const r=_br.apply(this,arguments);if(r&&!r.gm){sk17(r);if(MODE==='play')warmRig17(r);}return r;};}
{const _sz=switchZone;switchZone=function(){const r=_sz.apply(this,arguments);try{requestAnimationFrame(()=>requestAnimationFrame(warm17));}catch(e){}return r;};}
/* ---- bar17: düşman can çubukları tek çizimde. Asıl çubuklar (07_combat) aynen güncellenir ama layer 31'de;
   her kare görünür çubukların dünya matrisi geometri+malzeme başına bir InstancedMesh'e kopyalanır (kare başına new yok) ---- */
const BAR17={P:new Map(),A:[]};
function barPool17(g,m,ro,need){/* ro: mutlak renderOrder */const k=g.uuid+'|'+m.uuid;let im=BAR17.P.get(k);if(im&&im.instanceMatrix.count>=need)return im;const cap=Math.max(64,need*2);
 const old=im,used=old?old.count:0;
 if(old){scene.remove(old);old.dispose();BAR17.A.splice(BAR17.A.indexOf(old),1);}
 im=new THREE.InstancedMesh(g,m,cap);im.count=used;im.frustumCulled=false;im.renderOrder=ro;im.userData.bar17=1;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
 // Growing a pool during a crowded frame must retain the already-written instances.
 if(used)im.instanceMatrix.array.set(old.instanceMatrix.array.subarray(0,used*16));
 BAR17.P.set(k,im);BAR17.A.push(im);scene.add(im);return im;}
function bars17(){const A=BAR17.A;for(let i=0;i<A.length;i++)A[i].count=0;if(!Z||!Z.enemies)return;
 const O=THREE.Object3D.prototype,IM=THREE.InstancedMesh.prototype;
 for(const e of Z.enemies){const rg=e.rig;if(!rg)continue;let bl=rg.blob17;if(bl===undefined){bl=rg.blob17=rg.root.children.find(c=>c.isMesh&&c.material===blobMat)||null;if(bl){bl.layers.set(FPS17.L);barPool17(bl.geometry,bl.material,bl.renderOrder,1);}}
  let rootFresh=false;
  if(bl&&bl.visible&&rg.root.visible&&rg.root.parent===Z.group&&!e.dead){const R=rg.root;R.updateWorldMatrix(true,false);bl.updateMatrixWorld();let im=BAR17.P.get(bl.geometry.uuid+'|'+bl.material.uuid);
   if(!im||im.count>=im.instanceMatrix.count)im=barPool17(bl.geometry,bl.material,bl.renderOrder,im?im.count+1:1);
   else rootFresh=bl.parent===R&&!bl.children.length&&bl.updateMatrixWorld===O.updateMatrixWorld&&R.updateWorldMatrix===O.updateWorldMatrix&&im.setMatrixAt===IM.setMatrixAt;
   im.setMatrixAt(im.count++,bl.matrixWorld);}
  const b=e.bar;if(!b)continue;if(!b.userData.b17){rootFresh=false;b.userData.b17=1;let j=0;for(const c of b.children){j++;if(c.isMesh&&!BAR17.P.get(c.geometry.uuid+'|'+c.material.uuid))barPool17(c.geometry,c.material,900+j,1);}b.traverse(o=>{if(o.isMesh)o.layers.set(FPS17.L);});}
  const R=e.rig.root;if(!b.visible||!R.visible||R.parent!==Z.group)continue;
  // A native, direct sibling blob has just updated this root and its ancestors.
  // Custom methods, reparented groups and pool growth keep the full native path.
  b.updateWorldMatrix(!(rootFresh&&b.parent===R&&b.updateWorldMatrix===O.updateWorldMatrix),true);let j=0;
  for(const c of b.children){j++;if(!c.isMesh||!c.visible)continue;let im=BAR17.P.get(c.geometry.uuid+'|'+c.material.uuid);if(!im||im.count>=im.instanceMatrix.count)im=barPool17(c.geometry,c.material,900+j,im?im.count+1:1);im.setMatrixAt(im.count++,c.matrixWorld);}}
 for(let i=0;i<A.length;i++){const im=A[i];im.visible=im.count>0;if(im.count)im.instanceMatrix.needsUpdate=true;}}
{const _rn=render;render=function(){try{bars17();}catch(e){}return _rn.apply(this,arguments);};}
/* ---- dec17: statik dekor hücre (12 birim) + eşdeğer malzeme başına tek mesh. Asıllar layer 31; etkileşimli/kırılır/animasyonlu
   (bölgenin dizilerinin işaret ettiği her şey), düşman/müttefik iskeletleri, saydam ve çoklu malzemeli parçalar hiç girmez.
   Taramada (kare başına 40 parça) yer/geometri/malzeme/görünürlük değişen parça çıkarılır, hücresi yeniden kurulur. ---- */
const DEC17={DYN:/^(enemies|allies|brk|inter|tele|hazards|anim|emit|labels|decals|ground|corpses|fx|proj|loot|drops|items|npcs|pets|traps|doors|chests)/i,cell:16,S:[],i:0,st:{parts:0,meshes:0,heal:0},M:new THREE.Matrix4()};
// Aynı taş/ahşap malzemesini kontrol ederken her kare 40 uzun metin üretme.
const decKeys17=new WeakMap();
function decKey17(m){
 if(Object.prototype.hasOwnProperty.call(m,'onBeforeCompile'))return m.uuid;
 const d=decKeys17.get(m),e=m.emissive,s=m.specular;
 const c=m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshBasicMaterial?null:m.color;
 if(d&&d.type===m.type&&d.map===m.map&&d.normalMap===m.normalMap&&d.bumpMap===m.bumpMap&&
  d.er===e?.r&&d.eg===e?.g&&d.eb===e?.b&&d.sr===s?.r&&d.sg===s?.g&&d.sb===s?.b&&
  d.r===c?.r&&d.g===c?.g&&d.b===c?.b&&d.emissiveIntensity===m.emissiveIntensity&&d.side===m.side&&
  d.flatShading===m.flatShading&&d.shininess===m.shininess&&d.fog===m.fog&&d.opacity===m.opacity&&
  d.alphaTest===m.alphaTest&&d.wireframe===m.wireframe&&d.depthWrite===m.depthWrite&&
  d.depthTest===m.depthTest&&d.toneMapped===m.toneMapped)return d.key;
 const h=c=>c?c.getHex():'';
 const key=[m.type,m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshBasicMaterial?'vc':h(m.color),m.map?m.map.uuid:'',h(m.emissive),m.emissiveIntensity,m.side,m.flatShading,m.shininess,h(m.specular),m.normalMap?m.normalMap.uuid:'',m.bumpMap?m.bumpMap.uuid:'',m.fog,m.opacity,m.alphaTest,m.wireframe,m.depthWrite,m.depthTest,m.toneMapped].join('|');
 const {type,map,normalMap,bumpMap,emissiveIntensity,side,flatShading,shininess,fog,opacity,alphaTest,wireframe,depthWrite,depthTest,toneMapped}=m;
 decKeys17.set(m,{key,type,map,normalMap,bumpMap,emissiveIntensity,side,flatShading,shininess,fog,opacity,alphaTest,wireframe,depthWrite,depthTest,toneMapped,
  er:e?.r,eg:e?.g,eb:e?.b,sr:s?.r,sg:s?.g,sb:s?.b,r:c?.r,g:c?.g,b:c?.b});
 return key;
}
function decOk17(m,root){const t=m.material;if(!m.isMesh||m.isInstancedMesh||m.isSkinnedMesh||!t||Array.isArray(t)||t.transparent||t.vertexColors||t.aoMap||t.lightMap||t.envMap||m.morphTargetInfluences||m.userData.dyn17||m.userData.own)return false;
 const a=m.geometry&&m.geometry.attributes;if(!a||!a.position||!a.normal||a.position.itemSize!==3)return false;let p=m;while(p&&p!==root){if(!p.visible)return false;p=p.parent;}return p===root;}
/* Flatten native Float32 decor directly into the final arrays. Indexed
   parts transform each shared vertex once, retaining the old Float32
   rounding, exact triangle order and Three's native normal transform. */
function decCopy17(g,M,pos,nor,uv,o,V,NM){
 const A=g.attributes,P=A.position,N=A.normal,U=A.uv,I=g.index,k=I?I.count:P.count;
 const raw=(a,w)=>a&&a.itemSize===w&&a.array instanceof Float32Array&&!a.normalized&&!a.isInterleavedBufferAttribute&&a.getX===THREE.BufferAttribute.prototype.getX&&a.getY===THREE.BufferAttribute.prototype.getY&&(w<3||a.getZ===THREE.BufferAttribute.prototype.getZ);
 if(!raw(P,3)||!raw(N,3)||P.count!==N.count||(U&&(!raw(U,2)||U.count!==P.count))||
    (I&&(I.normalized||I.itemSize!==1||I.getX!==THREE.BufferAttribute.prototype.getX||!(I.array instanceof Uint16Array||I.array instanceof Uint32Array||I.array instanceof Uint8Array)))){
  const x=flat17(g);x.applyMatrix4(M);pos.set(x.attributes.position.array,o*3);nor.set(x.attributes.normal.array,o*3);
  if(x.attributes.uv&&x.attributes.uv.itemSize===2)uv.set(x.attributes.uv.array,o*2);x.dispose();return k;}
 NM.getNormalMatrix(M);const pa=P.array,na=N.array,ua=U&&U.array,ia=I&&I.array;
 if(I&&I.count>P.count*1.25){
  const pp=new Float32Array(pa.length),nn=new Float32Array(na.length);
  for(let j=0;j<pa.length;j+=3){V.fromArray(pa,j).applyMatrix4(M).toArray(pp,j);V.fromArray(na,j).applyNormalMatrix(NM).toArray(nn,j);}
  for(let i=0;i<k;i++){const j=ia[i]*3,d=(o+i)*3;pos[d]=pp[j];pos[d+1]=pp[j+1];pos[d+2]=pp[j+2];nor[d]=nn[j];nor[d+1]=nn[j+1];nor[d+2]=nn[j+2];
   if(ua){uv[(o+i)*2]=ua[ia[i]*2];uv[(o+i)*2+1]=ua[ia[i]*2+1];}}
 }else for(let i=0;i<k;i++){const j=I?ia[i]:i,d=(o+i)*3;
  V.fromArray(pa,j*3).applyMatrix4(M).toArray(pos,d);V.fromArray(na,j*3).applyNormalMatrix(NM).toArray(nor,d);
  if(ua){uv[(o+i)*2]=ua[j*2];uv[(o+i)*2+1]=ua[j*2+1];}}
 return k;
}
function decBuild17(c){/* c: {L:[src], mesh, root} → geometriyi kur */const inv=DEC17.M.copy(c.root.matrixWorld).invert();const M=new THREE.Matrix4(),V=new THREE.Vector3(),NM=new THREE.Matrix3();let n=0;
 for(const s of c.L){const g=s.m.geometry;n+=g.index?g.index.count:g.attributes.position.count;}
 const vc=decKey17(c.L[0].m.material).indexOf('|vc|')>0;const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2),col=vc?new Float32Array(n*3):null;let o=0;
 for(const s of c.L){M.multiplyMatrices(inv,s.m.matrixWorld);const k=decCopy17(s.m.geometry,M,pos,nor,uv,o,V,NM);if(col){const C=s.m.material.color;for(let i=o;i<o+k;i++){col[i*3]=C.r;col[i*3+1]=C.g;col[i*3+2]=C.b;}}o+=k;}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('uv',new THREE.BufferAttribute(uv,2));if(col)G.setAttribute('color',new THREE.BufferAttribute(col,3));G.computeBoundingSphere();
 if(c.mesh){c.mesh.geometry.dispose();c.mesh.geometry=G;}else{const m0=c.L[0].m;c.mesh=new THREE.Mesh(G,vc?decMat17(m0.material):m0.material);c.mesh.castShadow=m0.castShadow;c.mesh.receiveShadow=m0.receiveShadow;c.mesh.renderOrder=m0.renderOrder;c.mesh.userData.dec17=1;c.mesh.matrixAutoUpdate=false;c.root.add(c.mesh);c.mesh.updateMatrix();}}
const DMAT17=new Map();function decMat17(m){const k=decKey17(m);let x=DMAT17.get(k);if(!x){x=m.clone();x.color.setRGB(1,1,1);x.vertexColors=true;x.userData={dec17:1};DMAT17.set(k,x);}return x;}
function dec17(z){if(!z||!z.group||(typeof SET!=='undefined'&&SET.dec17===false))return;if(!z.dec17)z.dec17=[];
 try{const root=z.group;root.updateMatrixWorld(true);const ex=new Set();const mark=o=>{if(o&&o.isObject3D)o.traverse(x=>ex.add(x));};
  for(const k in z){const A=z[k];if(A&&A.isObject3D&&A!==root){mark(A);continue;}if(!Array.isArray(A)||!DEC17.DYN.test(k))continue;
   for(const it of A){if(!it||typeof it!=='object')continue;if(it.isObject3D){mark(it);continue;}for(const f in it){const v=it[f];if(v&&v.isObject3D)mark(v);else if(v&&v.root&&v.root.isObject3D)mark(v.root);}}}
  const by=new Map();const cs=DEC17.cell,v=new THREE.Vector3();
  for(const top of root.children){if(!top.userData.d17)top.userData.d17=performance.now()|0;if(ex.has(top)||top.isInstancedMesh||top.userData.dec17)continue;let rig=false;top.traverse(x=>{if(x.isSkinnedMesh||x.isLight&&x.castShadow||x.isSprite||x.isPoints)rig=true;});if(rig)continue;
   top.traverse(m=>{if(ex.has(m)||m.layers.mask!==1||m.userData.dec17||!decOk17(m,root))return;m.getWorldPosition(v);const k=Math.floor(v.x/cs)+','+Math.floor(v.z/cs)+'|'+decKey17(m.material)+'|'+(m.castShadow?1:0)+(m.receiveShadow?1:0)+'|'+m.renderOrder;(by.get(k)||by.set(k,[]).get(k)).push(m);});}
  for(const L of by.values()){if(L.length<2)continue;const c={root,mesh:null,z,L:L.map(m=>({m,p:m.parent,g:m.geometry,t:m.material,k:decKey17(m.material),cl:m.material.color?m.material.color.getHex():0,v:m.geometry.attributes.position.version,e:Float32Array.from(m.matrixWorld.elements)}))};
   decBuild17(c);for(const s of c.L){s.m.layers.set(FPS17.L);s.c=c;if(z===Z)DEC17.S.push(s);}z.dec17.push(c);DEC17.st.parts+=c.L.length;DEC17.st.meshes++;}
 }catch(e){console.warn('dec17',e);}}
function decDyn17(s){const m=s.m;if(m.parent!==s.p||m.geometry!==s.g||m.material!==s.t||m.geometry.attributes.position.version!==s.v)return true;
 const e=m.matrixWorld.elements,b=s.e;for(let i=0;i<16;i++)if(Math.abs(e[i]-b[i])>1e-4)return true;let p=m;while(p&&p!==s.c.root){if(!p.visible)return true;p=p.parent;}if(!p)return true;return (m.material.color?m.material.color.getHex():0)!==s.cl||decKey17(m.material)!==s.k;}
XTICK.push(()=>{const S=DEC17.S;if(!S.length||!Z)return;for(let k=0,limit=Math.min(40,S.length);k<limit&&S.length;k++){DEC17.i=(DEC17.i+1)%S.length;const s=S[DEC17.i];const c=s.c;
 if(c.z!==Z){continue;}if(!decDyn17(s))continue;
 S.splice(DEC17.i,1);s.m.layers.set(0);s.m.userData.dyn17=1;c.L.splice(c.L.indexOf(s),1);DEC17.st.heal++;
 if(c.L.length<2){for(const r of c.L){r.m.layers.set(0);const j=S.indexOf(r);if(j>=0)S.splice(j,1);}c.L.length=0;if(c.mesh){c.root.remove(c.mesh);c.mesh.geometry.dispose();c.mesh=null;}}else decBuild17(c);}});
/* bölge değişince eski bölgenin kaynaklarını listeden at; yeni bölgeyi birleştir (warm17'den önce) */
{const _sz=switchZone;switchZone=function(z){const r=_sz.apply(this,arguments);try{DEC17.S=DEC17.S.filter(s=>s.c.z===Z);const z0=Z;for(const c of (Z.dec17||[]))for(const s of c.L)DEC17.S.push(s);dec17(Z);[1500,4000,8000].forEach(t=>setTimeout(()=>{if(Z===z0){dec17(Z);warm17();}},t));}catch(e){console.warn('dec17',e);}return r;};}
/* ---- leke tavanı: YÜKSEK 90 · ORTA 45 · DÜŞÜK 24; FPS yöneticisi kademe düşürdükçe yarıya ---- */
function decCap17(){const q=typeof QL!=='undefined'?QL:'mid';let c=q==='high'?90:q==='low'?24:45;if(typeof FGOV!=='undefined'&&FGOV.lv>=2)c=Math.min(c,24);return c;}
{const _dc=decal;decal=function(){const d=_dc.apply(this,arguments);try{const ZZ=arguments[8]||Z;if(ZZ&&ZZ.decals){const cap=decCap17();let g=0;while(ZZ.decals.length>cap&&g++<8){const i=ZZ.decals.findIndex(o=>o.life<900);if(i<0)break;const o=ZZ.decals.splice(i,1)[0];ZZ.group.remove(o.m);decalFree10(o.m);}}}catch(e){}return d;};}
/* ---- lod17: hg() geometri kütüphanesi (kahraman gövdesi + biyom propları) ORTA/DÜŞÜK kalitede yarı segmentle (üçgen ≈ ¼).
   Parametrelerden yeniden üretilir; sınır kutusu tutmazsa (sonradan dönüştürülmüşse) asıl kalır. YÜKSEK aynen. ---- */
function low17(g){const p=g.parameters,h=(v,m)=>Math.max(m,Math.round(v*.5));if(!p)return null;
 switch(g.type){case'SphereGeometry':return new THREE.SphereGeometry(p.radius,h(p.widthSegments,8),h(p.heightSegments,6),p.phiStart,p.phiLength,p.thetaStart,p.thetaLength);
  case'LatheGeometry':return new THREE.LatheGeometry(p.points,h(p.segments,8),p.phiStart,p.phiLength);
  case'CylinderGeometry':return new THREE.CylinderGeometry(p.radiusTop,p.radiusBottom,p.height,h(p.radialSegments,6),p.heightSegments,p.openEnded,p.thetaStart,p.thetaLength);
  case'ConeGeometry':return new THREE.ConeGeometry(p.radius,p.height,h(p.radialSegments,6),p.heightSegments,p.openEnded,p.thetaStart,p.thetaLength);
  case'TorusGeometry':return new THREE.TorusGeometry(p.radius,p.tube,h(p.radialSegments,4),h(p.tubularSegments,8),p.arc);}return null;}
function lowHG17(H){const a=new THREE.Box3(),b=new THREE.Box3();let n0=0,n1=0;for(const k in H){const g=H[k];if(!g||!g.isBufferGeometry)continue;let n=null;try{n=low17(g);}catch(e){}if(!n)continue;
  g.computeBoundingBox();n.computeBoundingBox();a.copy(g.boundingBox);b.copy(n.boundingBox);if(a.min.distanceTo(b.min)>.02*(1+a.getSize(new THREE.Vector3()).length())||a.max.distanceTo(b.max)>.02*(1+a.getSize(new THREE.Vector3()).length())){n.dispose();continue;}
  const c=x=>(x.index?x.index.count:x.attributes.position.count)/3;n0+=c(g);n1+=c(n);H[k]=n;}FPS17.st.hg=[n0,n1];}
{const _hg=hg;hg=function(){const first=!HG.ok;const r=_hg.apply(this,arguments);try{if(first&&(typeof QL==='undefined'||QL!=='high')&&!(typeof SET!=='undefined'&&SET.lod17===false))lowHG17(r);}catch(e){console.warn('lod17',e);}return r;};}
/* sonradan görünür olan (oda keşfiyle açılan) dekor: 2,5 sn'de bir artımlı geçiş; yalnız yeni adaylar işlenir */
{let t=0;XTICK.push(dt=>{t+=dt;if(t<2.5)return;t=0;if(Z&&Z.group&&Z.dec17)dec17(Z);});}
