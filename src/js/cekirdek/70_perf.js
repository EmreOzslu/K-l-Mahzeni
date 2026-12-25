/* ===== v1.8.4 Performans çekirdeği: shader ısınması, efekt havuzu, düşman LOD, ekran dışı dondurma ===== */
/* 1) Shader programlarını asla öldürme: son efekt/düşman kaybolunca program silinip sonra savaş ortasında
      yeniden derleniyordu (60→20 takılmanın ana sebebi). Material.dispose artık programı serbest bırakmıyor. */
try{THREE.Material.prototype.dispose=function(){};}catch(e){}
/* 2) Efekt materyal havuzu: her kıvılcım için yeni materyal + çöp toplama yok */
const FMP={};
{const _fm=fadeMat;fadeMat=function(col,op,blend,tex){const k=(blend===false?'n':'a')+'|'+(tex?tex.uuid:'0');const pl=FMP[k]||(FMP[k]=[]);let m=pl.pop();
 if(m){m.__in5=0;const shader=m.vertexColors||m.side!==THREE.DoubleSide||m.map!==(tex||null);m.color.set(col);m.opacity=op;m.transparent=true;m.depthWrite=false;m.depthTest=true;m.visible=true;m.side=THREE.DoubleSide;m.vertexColors=false;m.map=tex||null;if(shader)m.needsUpdate=true;m.blending=blend===false?THREE.NormalBlending:THREE.AdditiveBlending;return m;}
 m=_fm(col,op,blend,tex);m.__in5=0;m.dispose=function(){
  // Kendi shader'ını taşıyan tekrar kullanılan özel mesh (ör. buz458) genel havuza girmez.
  if(this.__in5||Object.prototype.hasOwnProperty.call(this,'onBeforeCompile')||Object.prototype.hasOwnProperty.call(this,'customProgramCacheKey'))return;
  this.__in5=1;if(pl.length<160)pl.push(this);};return m;};}
/* 3) Düşman LOD + ekran dışı dondurma */
const LOD5={f:0,near:[],hidden:[],fr:new THREE.Frustum(),mx:new THREE.Matrix4(),sp:new THREE.Sphere(new THREE.Vector3(),7),stat:{full:0,core:0,off:0}};
function lodCore(r){if(r.core5)return r.core5;const rs=new THREE.Vector3(),ws=new THREE.Vector3();r.root.updateMatrixWorld(true);r.root.getWorldScale(rs);const L=[];
 r.root.traverse(o=>{if(!o.isMesh||!o.visible||!o.geometry)return;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();o.getWorldScale(ws);L.push([o,o.geometry.boundingSphere.radius*Math.max(ws.x,ws.y,ws.z)/Math.max(.001,rs.x)]);});
 L.sort((a,b)=>b[1]-a[1]);r.core5=new Set(L.slice(0,8).map(a=>a[0]));r.all5=L.map(a=>a[0]);return r.core5;}
/* fps17 birleşik iskelet (r.sk17) zaten 2–5 çizim: parça gizlemek kazanç değil, zarar — gizlenen kaynak parça heal17'yi tetikler
   (birleşim sökülüp yeniden kurulur = takılma) ve parça kalıcı olarak birleşimden düşer (+çizim). Böyle iskelette yalnız bayrak (mobil 20 Hz anim). */
function lodSet(r,core){if(!!r.lodC5===core)return;r.lodC5=core;if(r.sk17&&!r.hid5)return;const cs=lodCore(r);
 if(core){r.hid5=[];for(const o of r.all5)if(!cs.has(o)&&o.visible&&o.parent){o.visible=false;r.hid5.push(o);}}
 else{if(r.hid5)for(const o of r.hid5)o.visible=true;r.hid5=null;}}
function lodFreeze(r,off){if(!!r.off5===off)return;r.off5=off;if(off){if(!r.umw5){r.umw5=r.root.updateMatrixWorld;r.root.updateMatrixWorld=function(f){if(this.__r5&&this.__r5.off5)return;return r.umw5.call(this,f);};r.root.__r5=r;}}}
function lodTick(){if(typeof Z==='undefined'||!Z||!Z.enemies||!P)return;camera.updateMatrixWorld();LOD5.mx.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);LOD5.fr.setFromProjectionMatrix(LOD5.mx);
 const lv=typeof FGOV!=='undefined'?FGOV.lv:0,mobile=typeof IS_APK!=='undefined'&&IS_APK||/Android|iPad|iPhone|Mobile/.test(navigator.userAgent)||('ontouchend' in document&&innerWidth<1400);
 LOD5.mob=mobile;const N=Math.max(3,(mobile?(Z.enemies.length>100?6:8):16)-lv*2);const L=LOD5.near;L.length=0;const st=LOD5.stat;st.full=st.core=st.off=0;
 LOD5.sp.radius=7;for(const e of Z.enemies){const r=e.rig;if(!r||!r.root)continue;LOD5.sp.center.set(e.x,1,e.z);const vis=LOD5.fr.intersectsSphere(LOD5.sp);
  if(!vis&&!e.dead){lodFreeze(r,true);st.off++;continue;}lodFreeze(r,false);if(e.dead){lodSet(r,false);continue;}e.__d5=(e.x-P.x)**2+(e.z-P.z)**2;L.push(e);}
 L.sort((a,b)=>a.__d5-b.__d5);for(let i=0;i<L.length;i++){const e=L[i];const full=i<N||e.boss||e.rar>=2||e.__d5<36;lodSet(e.rig,!full);full?st.full++:st.core++;}L.length=0;}
{const _ar=animRig;animRig=function(r,dt){if(r&&r.off5)return;/* mobilde çekirdek-LOD (uzak) düşmanlar 20 Hz anime edilir */if(r&&r.lodC5&&LOD5.mob){r.sk5=(r.sk5||0)+1;if(r.sk5%3)return;arguments[1]=dt*3;}return _ar.apply(this,arguments);};}
/* Birleşik iskeletler kendi başına kamera elemesi yapmıyor. Sadece çizim
   boyunca kökü gizle. Yapay zekâ, zamanlayıcılar ve ağ aynı hızla sürer. */
{const _rn=render;render=function(){
 if(++LOD5.f%5===0){try{lodTick();}catch(e){LOD5.near.length=0;}}
 if(!Z?.enemies?.length||MODE!=='play'||renderer.shadowMap.enabled)return _rn.apply(this,arguments);
 const {fr,sp,mx,hidden}=LOD5;
 camera.updateMatrixWorld();fr.setFromProjectionMatrix(mx.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 try{
  for(const e of Z.enemies){
   const r=e.rig;
   if(!r?.root?.visible||e.dead||e.boss||e.champ||e.pvp!=null||e.rise)continue;
   sp.center.set(e.x,1+r.root.position.y,e.z);
   sp.radius=3.5*Math.max(1,e.d?.sc||1,r.root.scale.x,r.root.scale.y,r.root.scale.z);
   if(fr.intersectsSphere(sp)){if(r.off5)lodFreeze(r,false);continue;}
   hidden.push(r.root);r.root.visible=false;
  }
  return _rn.apply(this,arguments);
 }finally{
  for(const root of hidden)root.visible=true;
  hidden.length=0;
 }
};}
/* 4) Yük altında hasar sayılarını ve kıvılcımları kıs */
{const _dn=dmgNum;dmgNum=function(){try{const cap=typeof FGOV!=='undefined'&&FGOV.lv>=2?16:28;while(DNS.length>cap){const o=DNS.shift();o.el.remove();}}catch(e){}return _dn.apply(this,arguments);};}
{const _sp=sparks;sparks=function(x,y,z,c,n){const l=typeof FGOV!=='undefined'?FGOV.lv:0;if(l>0)arguments[4]=Math.max(1,Math.round(n*(l>=3?.45:l>=2?.6:.8)));return _sp.apply(this,arguments);};}
/* 5) Başlangıçta efekt shader'larını ısıt (ilk büyüde takılma olmasın) */
// Her bölge ısınmasında yeni materyal/program sahipleri üretme; geçici grup kalıcı havuzdur.
let warmGroup5=null;
function warm5(){try{if(!warmGroup5){const g=new THREE.Group();const mk=m=>{const x=new THREE.Mesh(FXG.sph,m);x.frustumCulled=false;g.add(x);};
 mk(fadeMat(0xffffff,.5));mk(fadeMat(0xffffff,.5,false));mk(new THREE.MeshBasicMaterial({color:0xffffff}));mk(new THREE.MeshStandardMaterial({color:0xffffff}));mk(new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x222222,transparent:true,opacity:.5}));warmGroup5=g;}
 const g=warmGroup5;for(const x of g.children)x.position.set(P?P.x:0,-50,P?P.z:0);
 scene.add(g);try{renderer.compile(scene,camera);}finally{scene.remove(g);}}catch(e){}}
{let w=0;const _ef=enterFloor;enterFloor=function(){const r=_ef.apply(this,arguments);if(!w){w=1;setTimeout(warm5,400);}return r;};}
/* 6) Kayıt yazımını savaştan ayır: anlık JSON+localStorage yerine boşta/2,5 sn'de bir tek yazım; arka plana geçince hemen yaz */
const SV5={d:0,t:0,i:0,p:null};{
 const _sv=save,S=Storage.prototype,_g=S.getItem,_s=S.setItem,_r=S.removeItem;let own=0,seq=0;
 window.__saveNow=_sv;
 const cancel=()=>{seq++;if(SV5.t)clearTimeout(SV5.t);if(SV5.i&&window.cancelIdleCallback)cancelIdleCallback(SV5.i);SV5.t=SV5.i=0;};
 const flush=()=>{if(!SV5.d)return;cancel();SV5.d=0;own=1;
  /* oyundayken istenen kayıt, yazım sırası gelmeden menüye dönülse de yazılır (save yalnız MODE==='play' iken yazıyor, son kuşam kayboluyordu) */
  const m=MODE;if(m==='title'&&SV5.p&&SV5.p===P)MODE='play';try{window.__saveNow();}finally{MODE=m;own=0;SV5.p=null;}};
 save=function(){SV5.d=1;if(MODE==='play')SV5.p=P;if(SV5.t||SV5.i)return;const tok=++seq;
  SV5.t=setTimeout(()=>{if(tok!==seq)return;SV5.t=0;if(!SV5.d)return;
   const go=()=>{if(tok!==seq)return;SV5.i=0;flush();};
   if(window.requestIdleCallback){try{SV5.i=requestIdleCallback(go,{timeout:1500});}catch(e){go();}}else go();
  },2500);};
 addEventListener('pagehide',flush);addEventListener('beforeunload',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();});
 S.getItem=function(k){if(k===SAVEK&&SV5.d&&!own&&this===localStorage)flush();return _g.apply(this,arguments);};
 S.setItem=function(k){const r=_s.apply(this,arguments);if(k===SAVEK&&!own&&SV5.d&&this===localStorage){SV5.d=0;cancel();}return r;};
 S.removeItem=function(k){const r=_r.apply(this,arguments);if(k===SAVEK&&SV5.d&&this===localStorage){SV5.d=0;cancel();}return r;};
 const _ss=setSlot;setSlot=function(){flush();return _ss.apply(this,arguments);};
}
