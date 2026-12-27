/* 1011 · Sıradan düşmanı toplu çizme (V10-A3). 760 gövdesi ve 708 dış hattı tür başına birer çizim: 60 düşmanda ~120 yerine tür sayısının iki katı.
   Aynı türün gövdesi aynı geometridir, malzemeleri yalnız vuruş parlamasında (emissive) ve renkte ayrılır; ikisi de düşman başına özniteliktir.
   Bütün kemikler tek dokudadır (256 geniş, düşman başına ardışık yer), karede bir kez yüklenir. Gölgelendirici asıl malzemenin kendisidir; yalnız kemiğin okunduğu yer değişir.
   Eski yolla çizilenler: patron, saydamlaşan (ölen), kopan uzuvlu (geometrisi değişmiş), malzemesi başka olan. Asıl ağ sahnede kalır; yalnız çizim süresince katmandan çıkar.
   Kapatma: ?c1011=0 · __km1011(açık) */
const TOPLU1011=(()=>{
 const S={off:/[?&]c1011=0\b/.test(location.search),on:true,n:0,grup:0,cizim:0,tek:0,err:null};
 if(S.off||typeof renderer==='undefined'||!renderer||!renderer.capabilities.isWebGL2||typeof YONTU760==='undefined'||!YONTU760)return S;
 const gl=renderer.getContext(),GEN=256,SAT=64,KAP=GEN*SAT/4,VERI=new Float32Array(GEN*SAT*4);
 const T=new THREE.DataTexture(VERI,GEN,SAT,THREE.RGBAFormat,THREE.FloatType);T.name='kemik1011';T.needsUpdate=true;
 const U={value:T},I=new THREE.Matrix4(),M=new THREE.Matrix4(),FR=new THREE.Frustum(),K=new THREE.Sphere();
 const ISK={bones:[],boneInverses:[],boneMatrices:VERI,boneTexture:T,boneTextureSize:GEN,frame:-1,update(){},dispose(){}};
 const KEMIK=`#ifdef USE_SKINNING
uniform mat4 bindMatrix;uniform mat4 bindMatrixInverse;uniform highp sampler2D u1011;attribute float iB;
mat4 getBoneMatrix(const in float i){int k=(int(i+.5)+int(iB+.5))*4;ivec2 q=ivec2(k%${GEN},k/${GEN});return mat4(texelFetch(u1011,q,0),texelFetch(u1011,q+ivec2(1,0),0),texelFetch(u1011,q+ivec2(2,0),0),texelFetch(u1011,q+ivec2(3,0),0));}
#endif`;
 const kemik=s=>{s.uniforms.u1011=U;s.vertexShader=s.vertexShader.replace('#include <skinning_pars_vertex>',KEMIK);};
 /* --- malzemeler --- */
 const MAL=new Map();/* asıl program anahtarı → toplu malzeme */
 function govdeMal(m,ad,dk){const an=ad+(dk?dk.id:'');/* 1135: aynı program, ayrı doku */let b=MAL.get(an);if(b)return b;if(MAL.size>40)return null;
  const asil=m.onBeforeCompile;b=THREE.Material.prototype.clone.call(m);b.name='toplu1011';b.color.setHex(0xffffff);b.emissive.setHex(0);
  b.onBeforeCompile=function(s,r){asil.call(this,s,r);kemik(s);
   s.vertexShader='attribute vec3 iE;attribute vec3 iC;varying vec3 vE11;varying vec3 vC11;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvE11=iE;vC11=iC;');
   s.fragmentShader=s.fragmentShader.replace('uniform vec3 emissive;','varying vec3 vE11;varying vec3 vC11;\n#define emissive vE11').replace('vec4 diffuseColor = vec4( diffuse, opacity );','vec4 diffuseColor = vec4( vC11, opacity );');};
  b.customProgramCacheKey=()=>ad+'|t1011';MAL.set(an,b);return b;}
 let HAT=null;function hatMal(){const H=typeof MUREKKEP708!=='undefined'&&MUREKKEP708.HM;if(!H)return null;if(!HAT){HAT=new THREE.ShaderMaterial({transparent:true,depthWrite:true,side:THREE.BackSide,toneMapped:false,fog:false,uniforms:{k:H.uniforms.k,a:H.uniforms.a,u1011:U},vertexShader:H.vertexShader.replace('#include <skinning_pars_vertex>',KEMIK),fragmentShader:H.fragmentShader});HAT.name='hat1011';}return HAT;}
 const golge=C=>{const m=new C(C===THREE.MeshDepthMaterial?{depthPacking:THREE.RGBADepthPacking}:{});m.onBeforeCompile=kemik;m.customProgramCacheKey=()=>'golge1011';return m;};let GD=null,GM=null;
 /* --- gruplar --- */
 const GR=new Map();
 function ag(G,m,sira,ad){const g=new THREE.InstancedBufferGeometry();for(const k in G.geo.attributes)g.setAttribute(k,G.geo.attributes[k]);g.setIndex(G.geo.index);g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);g.dispose=()=>{};
  const s=new THREE.SkinnedMesh(g,m);s.name=ad;s.bindMode='detached';s.bindMatrix=I;s.bindMatrixInverse=I;s.skeleton=ISK;s.updateMatrixWorld=()=>{};s.matrixAutoUpdate=false;s.frustumCulled=false;s.renderOrder=sira;s.visible=false;s.raycast=()=>{};s.userData.ol=s.userData.ol17=1;s.userData.noInst71=1;scene.add(s);return s;}
 function doldur(G,kap){G.kap=kap;/* three ilk çizimdeki örnek sayısını tavan olarak saklar ve öznitelik büyüyünce yenilemez: 8'den sonraki düşmanlar görünmüyordu */for(const s of[G.gov,G.hat])if(s)delete s.geometry._maxInstanceCount;const y=(ad,w)=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(kap*w),w);a.setUsage(THREE.DynamicDrawUsage);G[ad]=a;for(const s of[G.gov,G.hat])if(s)s.geometry.setAttribute(ad,a);};y('iB',1);y('iE',3);y('iC',3);}
 function grup(geo,mal,ad,cs){const k=geo.uuid+'|'+ad+(cs?'|g':'');let G=GR.get(k);if(G)return G;
  G={k,geo,L:[],nh:0,gov:null,hat:null,bos:0};G.gov=ag(G,mal,0,'govde1011');G.gov.castShadow=cs;if(cs){G.gov.customDepthMaterial=GD||(GD=golge(THREE.MeshDepthMaterial));G.gov.customDistanceMaterial=GM||(GM=golge(THREE.MeshDistanceMaterial));}
  const h=hatMal();if(h)G.hat=ag(G,h,0,'hat1011');doldur(G,8);GR.set(k,G);return G;}
 function at(G){for(const s of[G.gov,G.hat])if(s){scene.remove(s);/* paylaşılan geometri asıl düşmanda yaşar; yalnız bu ağın dizi nesnesi bırakılır */THREE.BufferGeometry.prototype.dispose.call(s.geometry);}GR.delete(G.k);}
 /* --- uygunluk --- */
 const GEOS=new Set();let gn=-1;function bilinen(g){if(gn!==YONTU760.GEO.size){gn=YONTU760.GEO.size;GEOS.clear();for(const K of YONTU760.GEO.values())GEOS.add(K.G);}return GEOS.has(g);}
 const anah=m=>{const c=m._t1011;if(c&&c.v===m.version&&c.f===m.onBeforeCompile)return c.k;const k=m.customProgramCacheKey();m._t1011={v:m.version,f:m.onBeforeCompile,k};return k;};
 const GIZ=[],MASK=[],OZ=typeof MOBILE!=='undefined'&&MOBILE?4:7;let oz=0;
 const ozel=m=>{const U=m.y1149;if(!U)return false;const s=U.S1150&&U.S1150.value;return U.D.value.w>0||U.E.value.w!==0||!!s&&(s.x>.3||s.w>0);};
 function topla(kam){
  for(const G of GR.values()){G.L.length=0;G.nh=0;}S.n=S.grup=S.cizim=S.tek=oz=0;
  if(!S.on||!Z||!Z.enemies||MODE!=='play'||scene.overrideMaterial)return bitir();
  FR.setFromProjectionMatrix(M.multiplyMatrices(kam.projectionMatrix,kam.matrixWorldInverse));let bas=0;const gol=renderer.shadowMap.enabled,HM=typeof MUREKKEP708!=='undefined'?MUREKKEP708.HM:null;
  for(const e of Z.enemies){const r=e.rig,y=r&&r.y760;if(!y)continue;const R=r.root;if(!R.visible||R.parent!==Z.group||!y.visible||y.parent!==R)continue;
   const m=y.material,g=y.geometry;if(e.boss||y.layers.mask!==1||m.transparent||m.opacity!==1||!m.isMeshStandardMaterial||m.emissiveMap||m.alphaTest||m.wireframe||!bilinen(g)){S.tek++;continue;}
   /* 1149 izi ve 1150 kenarı malzemenin kendi uniformunda: toplu çizimde kaybolurlar. İzi olan ya da vurmaya hazırlanan en çok OZ düşman (ve seçili olan) kendi başına çizilir */
   if((oz<OZ||typeof NETLIK1036!=='undefined'&&NETLIK1036.e===e)&&ozel(m)){oz++;S.tek++;continue;}
   const cs=gol&&y.castShadow;if(!cs){if(!g.boundingSphere)g.computeBoundingSphere();K.copy(g.boundingSphere).applyMatrix4(y.matrixWorld);if(!FR.intersectsSphere(K))continue;/* three da çizmezdi; asıl ağ yerinde kalır, o da eler */}
   const B=y.skeleton.bones,V=y.skeleton.boneInverses;if(bas+B.length>KAP){S.tek++;continue;}
   const ad=anah(m),b=govdeMal(m,ad,m.map);if(!b||m.roughness!==b.roughness||m.metalness!==b.metalness||m.map!==b.map||m.side!==b.side){S.tek++;continue;}
   for(let i=0;i<B.length;i++){M.multiplyMatrices(B[i].matrixWorld,V[i]);M.toArray(VERI,(bas+i)*16);}
   const G=grup(g,b,ad,cs),h=r.yo760,hv=h&&G.hat&&h.visible&&h.parent===R&&h.material===HM&&h.geometry===g&&h.layers.mask===1;
   G.L.push(y,m,bas,hv?h:null);if(hv)G.nh++;bas+=B.length;S.n++;}
  if(bas)yukle(Math.ceil(bas*4/GEN));bitir();}
 function yukle(sat){/* Context recovery replaces the renderer's WebGLProperties in r147. */
  const PR=renderer.properties,p=PR.get(T),q=PR.get(T.source);
  if(!p.__webglTexture||p.__version!==T.version||q.__version!==T.source.version||gl.isContextLost()){T.needsUpdate=true;return;}
  renderer.state.bindTexture(3553,p.__webglTexture);gl.pixelStorei(37440,false);gl.pixelStorei(37441,false);gl.pixelStorei(3317,4);gl.pixelStorei(37443,0);gl.texSubImage2D(3553,0,0,0,GEN,sat,6408,5126,VERI);}
 function bitir(){for(const G of GR.values()){const L=G.L,n=L.length/4;if(!n){G.gov.visible=false;if(G.hat)G.hat.visible=false;if(++G.bos>1800)at(G);continue;}G.bos=0;
   if(n>G.kap){let k=G.kap;while(k<n)k*=2;doldur(G,k);}
   const B=G.iB.array,E=G.iE.array,C=G.iC.array;let a=0,z=n;/* dış hattı olanlar başa: iki ağ aynı diziyi okur */
   for(let j=0;j<L.length;j+=4){const m=L[j+1],h=L[j+3],i=h?a++:--z,f=m.emissiveIntensity,c=m.emissive,d=m.color;B[i]=L[j+2];E[i*3]=c.r*f;E[i*3+1]=c.g*f;E[i*3+2]=c.b*f;C[i*3]=d.r;C[i*3+1]=d.g;C[i*3+2]=d.b;
    for(const o of[L[j],h])if(o){GIZ.push(o);MASK.push(o.layers.mask);o.layers.mask=0;}}
   for(const t of[G.iB,G.iE,G.iC]){t.updateRange.offset=0;t.updateRange.count=n*t.itemSize;t.needsUpdate=true;}
   G.gov.geometry.instanceCount=n;G.gov.visible=true;S.grup++;S.cizim++;if(G.hat){G.hat.visible=a>0;G.hat.geometry.instanceCount=a;if(a)S.cizim++;}}}
 const ac=()=>{for(let i=0;i<GIZ.length;i++)GIZ[i].layers.mask=MASK[i];GIZ.length=MASK.length=0;};
 const gizle=()=>{for(const G of GR.values()){G.gov.visible=false;if(G.hat)G.hat.visible=false;}};
 {const b=scene.onBeforeRender,a=scene.onAfterRender;
  scene.onBeforeRender=function(r,s,kam){const o=b.apply(this,arguments);if(!GIZ.length)try{topla(kam||camera);}catch(x){ac();gizle();S.on=false;if(!S.err){S.err=String(x.stack||x);console.warn('1011',x);}}return o;};
  scene.onAfterRender=function(){ac();return a.apply(this,arguments);};
  const _r=render;render=function(){try{return _r.apply(this,arguments);}finally{if(GIZ.length)ac();}};}
 S.GR=GR;S.U=U;/* 1017 siluet gölgesi aynı kemik dokusunu okur */
 window.__km1011=v=>{if(v!=null)S.on=!!v;return{on:S.on,n:S.n,grup:S.grup,cizim:S.cizim,tek:S.tek,havuz:GR.size,mal:[...MAL.keys()],err:S.err};};
 return S;
})();
