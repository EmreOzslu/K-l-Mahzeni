/* 842 · Patron dövüşü okunur: dört şey tek bakışta ayrılır.
   Sen: ayağının altında turkuaz halka; patronun gövdesi seni örterse arkasından turkuaz siluetin görünür. Güvenli zemin: sade taş, sınırı turkuaz çizgi (838).
   Çökecek zemin: koyu kızıl, dıştan içe dolar (838). Gelen saldırı: tek parça kırmızı şekil, rün deseni kısılır (752, uniform sd). Süs geri çekilir: zemin çatlağı korlaşmaz, kalkan gövdeyi sarar.
   Yalnız görüntü; hasar, süre ve vuruş alanı aynı. Kapatma: ?d842=0 */
const OKU842=(()=>{
 const AK=SB830.acik(842),TK=0x4ff0dc,S={ort:0,n:0,kok:null,L:[],t:0};
 const patron=()=>{if(!AK||!SB830.on()||!Z||Z.kind!=='dungeon'||typeof BOSS11==='undefined')return null;const b=BOSS11.b;return b&&!b.dead&&!b.gone?b:null;};
 /* hamle kutusu patronun üstünü örtmez: canın hemen üstünde, yalnız gerçekten alanın içindeyken */
 if(AK){const st=document.createElement('style');st.textContent='body.patron842 #hamle850{top:auto!important;left:32%!important;bottom:calc(74px + env(safe-area-inset-bottom,0px))!important;transform:translateX(-50%) scale(.82)!important;transform-origin:50% 100%}body.patron842 #hamle850 .h850-card[data-danger="0"]{display:none!important}';document.head.appendChild(st);}
 let halka=null,mX=null;
 function kur(){if(halka)return;const sh=[],ha=(a,b,t0,t1,n)=>{for(let i=0;i<n;i++){const p=t0+(t1-t0)*i/n,q=t0+(t1-t0)*(i+1)/n,k=(r,t)=>[Math.sin(t)*r,0,Math.cos(t)*r];sh.push(...k(a,p),...k(b,p),...k(b,q),...k(a,p),...k(b,q),...k(a,q));}};
  ha(.54,.635,.42,Math.PI*2-.42,34);sh.push(-.17,0,.64,.17,0,.64,0,0,.93);/* önde yön ucu */
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(sh,3));
  halka=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:TK,transparent:true,opacity:.95,depthTest:false,depthWrite:false,side:THREE.DoubleSide,fog:false,toneMapped:false}));halka.name='halka842';halka.renderOrder=906;halka.frustumCulled=false;halka.visible=false;scene.add(halka);
  /* siluet: yalnız önünde başka bir gövde varken çizilir; .7 m öne alınır ki kendi parçaları kendini örtmüş sayılmasın */
  mX=new THREE.MeshBasicMaterial({color:TK,transparent:true,opacity:.42,depthFunc:THREE.GreaterDepth,depthWrite:false,fog:false,toneMapped:false});
  mX.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n mvPosition.z+=.7;gl_Position=projectionMatrix*mvPosition;');};mX.customProgramCacheKey=()=>'siluet842';}
 const al=function(){this.matrixWorld.copy(this.userData.src.matrixWorld);};
 function topla(){for(const o of S.L)scene.remove(o);S.L.length=0;S.kok=P.rig&&P.rig.root;if(!S.kok)return;
  S.kok.traverseVisible(m=>{if(!m.isMesh||m.isInstancedMesh||!m.geometry||!m.geometry.attributes.position||m.geometry.attributes.position.count<24)return;const k=Array.isArray(m.material)?m.material[0]:m.material;if(!k||k.transparent||k.side===THREE.BackSide||k.isShaderMaterial||k.isMeshBasicMaterial||S.L.length>=26)return;
   let o;if(m.isSkinnedMesh){o=new THREE.SkinnedMesh(m.geometry,mX);o.bindMode='detached';o.bind(m.skeleton,m.bindMatrix);}else o=new THREE.Mesh(m.geometry,mX);
   o.userData.src=m;o.matrixAutoUpdate=false;o.frustumCulled=false;o.renderOrder=905;o.name='siluet842';o.visible=false;
   o.onBeforeRender=m.isSkinnedMesh?function(){this.matrixWorld.copy(this.userData.src.matrixWorld);this.bindMatrixInverse.copy(this.userData.src.bindMatrixInverse);}:al;scene.add(o);S.L.push(o);});}
 /* patronun gövdesi kameradan bakınca oyuncuyu örtüyor mu */
 function ortuk(b){const s=(b.d&&b.d.sc||1.5)*(b.sz||1),dx=P.x-b.x,dz=b.z-P.z;return Math.abs(dx)<.62*s+.35&&dz>-.35*s&&dz<1.75*s;}
 if(AK)XTICK.push(dt=>{const b=patron();if(typeof PTR752!=='undefined'&&PTR752.SD)PTR752.SD.value=b?1:0;const kl=!!b;if(S.kl!==kl){S.kl=kl;document.body.classList.toggle('patron842',kl);}
  if(!b){if(halka)halka.visible=false;if(S.L.length){for(const o of S.L)scene.remove(o);S.L.length=0;S.kok=null;}return;}
  kur();const yakin=dist(b.x,b.z,P.x,P.z)<18&&!P.dead;halka.visible=yakin;if(yakin){halka.position.set(P.x,.07,P.z);halka.rotation.y=P.face||0;halka.material.opacity=SB830.sakin()?.9:.86+.12*Math.sin(SB830.zaman.value*4);}
  if((S.t-=dt)<=0||P.rig&&P.rig.root!==S.kok){S.t=1.2;topla();}
  const o=yakin&&(ortuk(b)||Z.enemies.some(e=>e!==b&&!e.dead&&(e.d&&e.d.sc||1)>=1.25&&ortuk(e)));S.ort=o?1:0;if(o)S.n++;for(const q of S.L)q.visible=o&&q.userData.src.visible;if(S.L.length&&typeof AU149!=='undefined'&&AU149.s)AU149.s.visible=false;/* oval çerçevenin yerini siluet aldı */
  /* kalkanlar dev kubbe değil: gövdeyi saran kabuk; sütun mührü varken ikinci kabuk çizilmez */
  const s=b.d&&b.d.sc||1.5,m=b.bm&&b.bm.sh;if(m){m.scale.set(.62*s,.98*s,.62*s);m.position.y=.92*s;}
  if(b.shieldM){const g=m&&m.visible;b.shieldM.scale.set(g?.001:.62*s,g?.001:.98*s,g?.001:.62*s);b.shieldM.position.y=.92*s;}
  /* zemin çatlağı arenadan taşmaz */if(typeof PTR752!=='undefined'){const c=PTR752.catlak();if(c&&c.visible&&Z.arena&&c.scale.x>Z.arena.r)c.scale.setScalar(Z.arena.r);}});
 /* büyük süs halkaları (kükreme, şok dalgası) uyarı sanılmasın: patron dövüşünde soluk ve kısa */
 if(AK){const _rf=ringFx;ringFx=function(x,z,c,r0,r1,life,y,op){if(r1>2.6&&patron())return _rf.call(this,x,z,c,r0,r1,Math.min(life||.5,.45),y,(op==null?.6:op)*.3);return _rf.apply(this,arguments);};}
 return{S,patron,ortuk};
})();
