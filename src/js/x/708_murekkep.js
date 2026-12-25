/* 708 · Mürekkep çizgisi ve karakter önceliği. Karakterin dışındaki renkli kenar parıltısının yerini, çizgi film dış hattının hafif hali aldı:
   gövdenin bakıştan dönen son bir iki pikseli koyulaşır, dışına da yarı saydam bir piksellik hat iner. Kalınlık metreyle değil ekran pikseliyle ölçülür; her çözünürlükte aynı incelikte.
   Aynı geçişte karanlıkta kalan gövdenin ışığı yumuşakça kaldırılır, aydınlık yerlere dokunulmaz: karakter zeminden her yerde ayrılır.
   Tek kanca: three'nin onBuild çağrısı yalnız iskeletli gölgelendiricilere işler (iskelet bayrağı program anahtarında zaten var), yani
   kahraman, düşman, patron ve kasabalı aynı kuralla çizilir ve hiçbir malzeme yeniden derlenmez. Kapatma: ?c708=0 · __km708(güç, ışık) */
const MUREKKEP708=(()=>{
 const S={off:/[?&]c708=0/.test(location.search)||typeof LOW!=='undefined'&&LOW,n:0,u:{value:new THREE.Vector3(.74,1,2.2)}};if(S.off)return S;
 const G=`float nv8=abs(dot(geometryNormal,normalize(vViewPosition))),fw8=fwidth(nv8);
 float cz8=fw8>.0004?1.-smoothstep(.25,u708.z,nv8/fw8):0.;
 float is8=dot(outgoingLight,vec3(.2126,.7152,.0722));
 outgoingLight=outgoingLight*(1.+.42*u708.y*(1.-smoothstep(0.,.13,is8)))+diffuseColor.rgb*(.014*u708.y);
#include <output_fragment>`;
 const M=THREE.Material.prototype,_b=M.onBuild;
 M.onBuild=function(o,p){_b.apply(this,arguments);if(!p||!p.skinning||this.isMeshBasicMaterial||!(this.isMeshStandardMaterial||this.isMeshLambertMaterial||this.isMeshPhongMaterial))return;
  const f=p.fragmentShader;if(!f||f.indexOf('#include <output_fragment>')<0||f.indexOf('#include <normal_fragment_begin>')<0)return;
  p.uniforms.u708=S.u;p.fragmentShader='uniform vec3 u708;\n'+f.replace('#include <output_fragment>',G).replace('#include <encodings_fragment>','gl_FragColor.rgb*=1.-u708.x*cz8;\n#include <encodings_fragment>');S.n++;};
 /* renkli kenar ışıkları: 678 kahramana fildişi, düşmana kor kırmızısı; 628/772 düşmana mavi verirdi. Yerdeki eşyanın kemik kenarı kalır.
    Ayırma işini kenar değil gövdenin kendi ışığı yapar */
 for(const k of['lambert','phong','standard','physical','toon']){const L=THREE.ShaderLib[k];if(!L)continue;const e=L.fragmentShader;
  L.fragmentShader=e.replace('vec3 k6=vec3(.4,.41,.42)*bh+vec3(.34,.085,.04)*b678*(1.-bh)+','vec3 k6=').replace('c6*(1.+.4*b678+.12*bh+.25*e6)','c6*(1.+.8*b678+.85*bh+.25*e6)');if(L.fragmentShader!==e)S.lib=(S.lib|0)+1;}
 const sus=()=>{const c=new THREE.Color(0);c.set=c.copy=c.setHex=()=>c;return c;};
 setTimeout(()=>{try{sar();KR628.u.value=sus();OKU772.U.rim.value=sus();}catch(e){S.err=String(e);}},0);/* 760 ve 772 bu dosyadan sonra yüklenir */
 /* gerçek dış hat: gövdenin arkaya bakan yüzü ekranda bir piksel dışarı itilir, yarı saydam çizilir. Gövde derinliği önce yazıldığı için
    yalnız siluetin dışı görünür. Aynı iskelet ve aynı geometri; kahraman parçaları, 760 gövdeli düşman, seçkin, şampiyon ve patron */
 const HM=new THREE.ShaderMaterial({transparent:true,depthWrite:true,side:THREE.BackSide,toneMapped:false,fog:false,uniforms:{k:{value:new THREE.Vector2(.003,.003)},a:{value:.5}},
  vertexShader:`#include <common>
#include <skinning_pars_vertex>
uniform vec2 k;void main(){vec3 objectNormal=normal;
#include <skinbase_vertex>
#include <skinnormal_vertex>
vec3 transformed=position;
#include <skinning_vertex>
vec3 n=normalMatrix*objectNormal;gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
gl_Position.xy+=n.xy/max(length(n.xy),1e-5)*k*gl_Position.w;gl_Position.z+=.0004*gl_Position.w;}`,
  fragmentShader:'uniform float a;void main(){gl_FragColor=vec4(.012,.008,.006,a);}'});HM.name='hat708';S.HM=HM;
 /* k708: kaynağın kontura yeten hafif geometrisi (1074) */
 const kabuk=m=>{const h=m.isSkinnedMesh?new THREE.SkinnedMesh(m.userData.k708||m.geometry,HM):new THREE.Mesh(m.geometry,HM);if(m.isSkinnedMesh)h.bind(m.skeleton,m.bindMatrix);h.name='hat708';h.userData.ol=1;h.userData.ol17=1;h.frustumCulled=m.frustumCulled;h.matrixAutoUpdate=false;h.raycast=()=>{};return h;};
 /* eski renkli kabuklar (seçkin sarı, şampiyon turuncu, patron kızıl) bu hatla değişir */
 const sar=()=>{const _o=outline;outline=function(r,c,k){if(!r||r.ol===c||!r.root)return;
   if(r.y760){r.ol=c;if(r.yo760&&r.yo760.parent)r.yo760.parent.remove(r.yo760);if(r.T760&&r.T760.tul)return;const h=kabuk(r.y760);r.y760.parent===r.root?r.root.add(h):r.y760.add(h);h.matrix.copy(r.y760.parent===r.root?r.y760.matrix:h.matrix);r.yo760=h;S.dus=(S.dus|0)+1;return;}
   const o=_o.call(this,r,c,k);if(r.ol17)for(const h of r.ol17)if(h.material&&h.material.isMeshBasicMaterial)h.material=HM;return o;};};
 /* (gövde parçaları `ol` işaretlidir: eski kabuktan muaf olduklarını söyler, buna engel değil) kahraman: parça listesi kuşanınca değişir, yarım saniyede bir yoklanır; kabuk kaynağın çocuğudur, gizlenince o da gizlenir */
 let tt=0;const V8=new THREE.Vector3();
 function kahraman(){const R=P.rig;if(!R||!R.root||!R.kg170)return;let n=0;const L=[];
  R.root.traverseVisible(m=>{if(!m.isMesh||m.isInstancedMesh||m.name==='hat708')return;/* katmandan çıkarılan eski parçanın (686/689) konturu da çizilmez */if(m.userData.h708)m.userData.h708.layers.mask=m.layers.mask;if(!m.layers.mask)return;
   if(m.userData.sk17||m.userData.h708&&m.userData.h708.geometry===(m.userData.k708||m.geometry)&&(!m.isSkinnedMesh||m.userData.h708.skeleton===m.skeleton))return;const k=Array.isArray(m.material)?m.material[0]:m.material,g=m.geometry;
   if(!k||k.transparent||k.isShaderMaterial||k.isMeshBasicMaterial||k.side===THREE.BackSide||!g||!g.attributes.normal||g.attributes.position.count<60)return;
   if(!m.isSkinnedMesh){if(!g.boundingSphere)g.computeBoundingSphere();if(g.boundingSphere.radius*V8.setFromMatrixScale(m.matrixWorld).x<.13)return;}L.push(m);});
  for(const m of L){if(m.userData.h708)m.remove(m.userData.h708);const h=kabuk(m);h.layers.mask=m.layers.mask;/* gizli eski silahın hayalet konturu doğmasın (1102) */m.userData.h708=h;m.add(h);n++;}S.kah=(S.kah|0)+n;}
 XTICK.push(dt=>{if((tt-=dt)>0||!P)return;tt=.5;const b=renderer.getContext(),px=1.1*Math.max(1,renderer.getPixelRatio());HM.uniforms.k.value.set(2*px/b.drawingBufferWidth,2*px/b.drawingBufferHeight);kahraman();
  if(Z&&Z.enemies&&!(typeof FPS486!=='undefined'&&FPS486.weak))for(const e of Z.enemies)if(!e.olDone&&!e.dead&&e.rig&&e.rig.y760&&e.rig.ol==null){outline(e.rig,0x0a0604,.07);}});
 rim10=function(){};
 /* 76'nın yaklaşınca yanan altın kabuğu kişiden kalktı (kişi başına 48 çizime kadar); adı ve konuş düğmesi zaten çıkıyor. Sandık, sunak gibi eşyada sürer */
 if(typeof glObj76==='function'){const g=glObj76;glObj76=function(it){if(it&&/^npc/.test(it.kind||'')&&!/gir$|provası/.test(it.label||''))return it._g76||(it._g76=[]);return g.apply(this,arguments);};}
 const pr=()=>{S.u.value.z=1.7+.6*Math.min(3,renderer.getPixelRatio());};pr();setInterval(pr,1500);
 window.__km708=(a,b)=>{if(a!=null)S.u.value.x=a;if(b!=null)S.u.value.y=b;return{n:S.n,kah:S.kah,dus:S.dus,lib:S.lib,u:S.u.value.toArray()};};
 return S;
})();
