/* 1010 · Kalabalıkta işlemci yükü (V10-A1). Görüntü ve oynanış değişmez; yalnız aynı sonucu veren gereksiz iş kalkar.
   · Kemik dokusu: three r147 her iskelet için her karede tam doku yüklemesi yapar (4 pixelStorei + 4 texParameteri + kare doku). İlk yüklemeden sonra
     yalnız kullanılan satırlar tek texSubImage2D ile yazılır.
   · pixelStorei: aynı değeri yeniden yazan çağrı sürücüye gitmez.
   · Kemik ağacı: tek ağa birleşmiş düşmanın (760) kemiklerinde çizilecek hiçbir şey yoktur; three yine de ana ve gölge geçişinde hepsini gezer.
     Yalnız çizim süresince gizlenir, matrisler ondan önce hesaplanmıştır; oyun kodu kemikleri hep görünür bulur.
   Kapatma: ?c1010=0 · __km1010(açık) */
const KALABALIK1010=(()=>{
 const S={off:/[?&]c1010=0\b/.test(location.search),on:true,dok:0,tam:0,ps:0,gizli:0,err:null};
 if(S.off||typeof renderer==='undefined'||!renderer)return S;
 const gl=renderer.getContext(),W2=renderer.capabilities.isWebGL2;
 /* --- pixelStorei --- */
 const D=new Map([[37440,false],[37441,false],[3317,4],[37443,37444]]),ps0=gl.pixelStorei;/* WebGL başlangıç değerleri */
 gl.pixelStorei=function(k,v){if(S.on&&D.has(k)&&D.get(k)===v){S.ps++;return;}ps0.call(this,k,v);if(D.has(k))D.set(k,v);};
 renderer.domElement.addEventListener('webglcontextrestored',()=>{D.set(37440,false);D.set(37441,false);D.set(3317,4);D.set(37443,37444);},true);
 /* --- kemik dokusu --- */
 const SK=THREE.Skeleton.prototype,u0=SK.update;
 SK.update=function(){const T=this.boneTexture;if(!T||!S.on||!W2)return u0.apply(this,arguments);
  /* r147 context restore creates a new WebGLProperties. Never reuse the old texture handles. */
  const PR=renderer.properties,p=PR.get(T),src=T.source,q=src&&PR.get(src),im=T.image;
  if(!p.__webglTexture||p.__version!==T.version||!q||q.__version!==src.version||im.data!==this.boneMatrices||T.type!==THREE.FloatType||T.format!==THREE.RGBAFormat||gl.isContextLost()){S.tam++;return u0.apply(this,arguments);}
  this.boneTexture=null;try{u0.apply(this,arguments);}finally{this.boneTexture=T;}
  renderer.state.bindTexture(3553,p.__webglTexture);gl.pixelStorei(37440,false);gl.pixelStorei(37441,false);gl.pixelStorei(3317,4);gl.pixelStorei(37443,0);
  gl.texSubImage2D(3553,0,0,0,im.width,Math.min(im.height,Math.ceil(this.bones.length*4/im.width)),6408,5126,im.data);S.dok++;};
 /* --- kemik ağacı --- */
 const O=THREE.Object3D.prototype,ad=O.add;
 O.add=function(){for(let p=this;p;p=p.parent)if(p._k1010)p._k1010=null;return ad.apply(this,arguments);};
 const cizilir=o=>{if(o.isMesh||o.isSprite||o.isPoints||o.isLine||o.isLight||o.isLOD)return true;for(const c of o.children)if(cizilir(c))return true;return false;};
 /* çizilecek şey taşımayan en büyük dallar (elinde silah varsa yalnız o kol gezilir) */
 const dal=(o,L)=>{for(const c of o.children){if(!cizilir(c))L.push(c);else if(c.children.length)dal(c,L);}};
 const G=[];
 function gizle(){if(!S.on||G.length||MODE!=='play'||!Z||!Z.enemies)return;
  for(const e of Z.enemies){const r=e.rig,R=r&&r.root;if(!R||!r.y760||!R.visible)continue;let L=R._k1010;
   if(!L){L=[];dal(R,L);R._k1010=L;}
   for(let i=0;i<L.length;i++){const c=L[i];if(c.visible){c.visible=false;G.push(c);}}}
  S.gizli=G.length;}
 const ac=()=>{for(let i=0;i<G.length;i++)G[i].visible=true;G.length=0;};
 {const b=scene.onBeforeRender,a=scene.onAfterRender;
  scene.onBeforeRender=function(){const r=b.apply(this,arguments);try{gizle();}catch(x){ac();if(!S.err){S.err=String(x);console.warn('1010',x);}}return r;};
  scene.onAfterRender=function(){ac();return a.apply(this,arguments);};
  const _r=render;render=function(){try{return _r.apply(this,arguments);}finally{if(G.length)ac();}};}
 window.__km1010=v=>{if(v!=null)S.on=!!v;return{on:S.on,dok:S.dok,tam:S.tam,ps:S.ps,gizli:S.gizli,err:S.err};};
 return S;
})();
