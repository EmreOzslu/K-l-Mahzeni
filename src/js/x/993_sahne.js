/* 993 · Sahne tasarrufu: görüntü aynı, işlemci işi az. Yavaş telefonda kare süresinin yarısı, ekranda olmayan ya da hiç kımıldamayan
   nesnelerin gezilmesiydi (kasabada karede 3800 nesne). Bölgenin üst düzey grupları için:
   · uyku: 24 kare boyunca hiçbir yerel matrisi değişmeyen grup uyur; kökü her karede, içi sekiz karede bir yoklanır
   · eleme: sınır küresi kameranın dışında kalan grup yalnız çizim süresince gizlenir (çizim listesi, matris ve iskelet hesabı yapılmaz)
   · ekran dışındaki kasabalının animasyonu altı karede bir ilerler, ekrana girince döner; telefonda uzaktaki görünür kasabalı iki karede bir
   Işık, örneklenmiş geniş ağ ve elemesi elle kapatılmış (toz, sis) nesne taşıyan grup elenmez. Kapatma: ?c993=0 ya da SET.sahne993=false · __km993() */
const SAHNE993=(()=>{
 const S={off:/[?&]c993=0/.test(location.search),f:0,gizli:[],st:{grup:0,uyku:0,dis:0},err:null},O=THREE.Object3D.prototype;
 const on=()=>!S.off&&SET.sahne993!==false&&SET.fk627!==false;
 const FR=new THREE.Frustum(),MX=new THREE.Matrix4(),K=new THREE.Sphere(),Q=new THREE.Sphere(),V=new THREE.Vector3();
 /* grup bir kez taranır: elenebilir mi, uyuyabilir mi, küresi ne kadar */
 function tara(c,r){r.boy=c.children.length;let cul=1,uyu=1,var_=0,isk=0;K.makeEmpty();
  c.traverse(o=>{if(!o.matrixAutoUpdate)uyu=0;if(o.isLight||o.isCamera)cul=0;if(o===c&&o.isInstancedMesh)cul=0;
   if(o.isSkinnedMesh)isk=1;else if((o.isMesh||o.isPoints||o.isLine||o.isSprite)&&(o.isInstancedMesh||!o.frustumCulled))cul=0;
   if(!cul)return;if(o.isSprite){Q.center.setFromMatrixPosition(o.matrixWorld);Q.radius=Math.max(.5,V.setFromMatrixScale(o.matrixWorld).length());K.union(Q);var_=1;return;}
   const g=o.geometry;if(!g||!(o.isMesh||o.isPoints||o.isLine))return;if(!g.boundingSphere)g.computeBoundingSphere();const b=g.boundingSphere;if(!b||!(b.radius>=0)){cul=0;return;}
   Q.copy(b).applyMatrix4(o.matrixWorld);if(Q.radius>=0&&isFinite(Q.radius)){K.union(Q);var_=1;}else cul=0;});
  if(!var_)cul=0;r.cul=cul;r.uyu=uyu;r.isk=isk;r.canli=isk||c.__r5?1:0;
  if(cul){const e=c.matrixWorld.elements;r.x=K.center.x-e[12];r.y=K.center.y-e[13];r.z=K.center.z-e[14];/* dönen ve uzanan gövde için pay */r.r=r.canli?K.radius*1.35+Math.hypot(r.x,r.z)+.9:K.radius+.25;r.don=0;}
  r.tar=S.f+(r.canli?600:240)+((r.i*37)&127);}
 function kayit(c){const r=c._s993={i:S.i=(S.i|0)+1,say:0,uyku:0,dis:0,cul:0,uyu:1,tar:0,boy:-1,sx:NaN,q:NaN};return r;}
 const uyan=o=>{for(let p=o;p;p=p.parent){const r=p._s993;if(r){r.uyku=r.say=0;r.tar=0;}}};
 {const a=O.add,b=O.remove;O.add=function(){uyan(this);return a.apply(this,arguments);};O.remove=function(){uyan(this);return b.apply(this,arguments);};}
 function grup(G){
  const L=G.children,f=S.f,st=S.st;st.grup=L.length;st.uyku=st.dis=0;const golge=renderer.shadowMap.enabled;S.gizli.length=0;
  for(let i=0;i<L.length;i++){const c=L[i];if(!c.visible){if(c._s993)c._s993.dis=0;continue;}
   if(!c.matrixWorldAutoUpdate)continue;
   if(c.children.length===0){/* tek nesneyi three kendi eler */c.updateMatrixWorld(false);continue;}
   const r=c._s993||kayit(c);
   /* kök oynadıysa uyanır */
   const p=c.position,q=c.quaternion,k=c.scale,t=c._t627;let oyn=!t||t[0]!==p.x||t[1]!==p.y||t[2]!==p.z||t[3]!==q._x||t[4]!==q._y||t[5]!==q._z||t[6]!==q._w||t[7]!==k.x||t[8]!==k.y||t[9]!==k.z;
   if(oyn&&r.uyku){r.uyku=r.say=0;if(!r.canli)r.tar=0;}
   /* ekran dışı: küre kökle birlikte taşınır */
   if(r.cul&&!golge&&f<r.tar){K.center.set(p.x+r.x+S.gx,p.y+r.y+S.gy,p.z+r.z+S.gz);K.radius=r.r;const ic=FR.intersectsSphere(K);
    if(!ic){r.dis=1;st.dis++;S.gizli.push(c);continue;}
    if(r.dis){r.dis=0;r.say=0;r.uyku=0;}}
   else r.dis=0;
   if(r.uyku&&(f+r.i)&7){st.uyku++;continue;}
   const n0=DEG627.n;c.updateMatrixWorld(false);
   if(DEG627.n!==n0){r.say=0;r.uyku=0;}else if(r.uyku)st.uyku++;else if(++r.say>=24&&r.uyu&&!c.__r5){r.uyku=1;}
   if(f>=r.tar&&(r.say>2||r.canli||f>r.tar+20))tara(c,r);}}
 if(!S.off){
  const um=scene.updateMatrixWorld;
  scene.updateMatrixWorld=function(zor){
   const G=Z&&Z.group;if(zor||!on()||MODE!=='play'||!G||G.parent!==this||S.ic)return um.apply(this,arguments);
   S.ic=1;try{S.f++;camera.updateMatrixWorld();FR.setFromProjectionMatrix(MX.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||!G.visible){return um.apply(this,arguments);}
    const L=this.children;for(let i=0;i<L.length;i++){const c=L[i];
     if(c!==G){if(c.matrixWorldAutoUpdate)c.updateMatrixWorld(false);continue;}
     if(G.matrixAutoUpdate)G.updateMatrix();if(G.matrixWorldNeedsUpdate||!G.matrixWorldAutoUpdate){G.updateMatrixWorld(true);S.gizli.length=0;continue;}
     const e=G.matrixWorld.elements;S.gx=e[12];S.gy=e[13];S.gz=e[14];if(e[0]!==1||e[5]!==1||e[10]!==1){G.updateMatrixWorld(false);continue;}grup(G);}
   }catch(x){if(!S.err){S.err=String(x.stack||x);console.warn('993',x);}S.off=true;S.gizli.length=0;um.call(this,true);}finally{S.ic=0;}};
  /* gizleme yalnız çizim süresince: oyun kodu grupları hep görünür bulur */
  const ac=()=>{const L=S.gizli;if(!S.kap)return;for(let i=0;i<L.length;i++)L[i].visible=true;L.length=0;S.kap=0;};
  const ob=scene.onBeforeRender,oa=scene.onAfterRender;
  scene.onBeforeRender=function(){if(S.gizli.length&&!S.kap){S.kap=1;for(const c of S.gizli)c.visible=false;}return ob.apply(this,arguments);};
  scene.onAfterRender=function(){ac();return oa.apply(this,arguments);};
  {const _r=render;render=function(){try{return _r.apply(this,arguments);}finally{ac();S.gizli.length=0;}};}
  /* ekran dışındaki kasabalı: altı karede bir, birikmiş süreyle */
  const _a=animRig;animRig=function(r,dt){
   if(r&&r.root&&Z===TOWN&&r!==P.rig){let q=r.root,n=0;while(q&&!q._s993&&n++<4)q=q.parent;const k=q&&q._s993;
    if(k&&k.dis&&on()){r.b993=(r.b993||0)+dt;if((r.s993=(r.s993|0)+1)%6)return;arguments[1]=Math.min(.25,r.b993);r.b993=0;}
    else if(k&&on()&&(MOBILE||FGOV.lv>0)&&Math.abs(q.position.x-P.x)+Math.abs(q.position.z-P.z)>7){/* uzaktaki görünür kasabalı: iki karede bir */r.b993=(r.b993||0)+dt;if((r.s993=(r.s993|0)+1)&1)return;arguments[1]=Math.min(.25,r.b993);r.b993=0;}else if(r.b993)r.b993=0;}
   return _a.apply(this,arguments);};
  window.__km993=()=>Object.assign({err:S.err,acik:on()},S.st);
 }
 /* aynı değeri yeniden yazan gizle/göster çağrısı bütün sayfanın stilini kirletmesin */
 {const d=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden');if(!S.off&&d&&d.set&&d.configurable)Object.defineProperty(HTMLElement.prototype,'hidden',{configurable:true,enumerable:d.enumerable,get:d.get,set(v){if(typeof v!=='boolean'||d.get.call(this)!==v)d.set.call(this,v);}});}
 return S;
})();
