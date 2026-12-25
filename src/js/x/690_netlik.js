/* 690 · Karakter hiçbir durumda beyazlamaz ya da saydamlaşmaz (Emre: karanlık sahnede küçük karakter seçilmiyor).
   Kök 1: toplamalı ışık hüzmeleri (557 iniş kafesi, 75, 154, 678 huzme ve fener halesi, 38 çıkış sütunu, seviye sütunu) kahramanla kamera arasına girince gövdeye
   düz beyaz ekliyordu; iniş kafesinde tek hüzme gövdeyi 113'ten 146'ya çıkarıyordu. Artık hüzme kahramanın çevresinde (ekranda, yumuşak geçişle) söner, başka yerde aynıdır.
   Kök 2: "İkinci Nefes" ve "hayalet" takla gövdeyi .35 saydam, camgöbeği ışıklı yapıyordu (üstelik ~128 malzeme kopyası = takılma). Kök 3: fix16 bekçisi ışıltı
   katmanlarının opaklığını .6'ya itiyordu. Kalkan küresi de GLB gövdede hiç görünmüyordu (hide170 kökün altındaki her ağı kapatır) → göstergeler sahnede durur. */
const NET690={halka:null,kabuk:null,k:{value:new THREE.Vector3(0,1,0)},n:0};
{const T=THREE,N=NET690;
 /* kalkan: ortası tam boş, yalnız siluet kenarında ince ışık */
 const yapKabuk=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.FrontSide,blending:T.NormalBlending,uniforms:{c:{value:new T.Color(0x6fd8d0)}},
  vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}',
  fragmentShader:'uniform vec3 c;varying vec3 n,v;void main(){float k=1.-abs(dot(normalize(n),normalize(v)));k=smoothstep(.80,.97,k)*(1.-smoothstep(.97,1.,k)*.6);if(k<.02)discard;gl_FragColor=vec4(c,k*.42);}'});
 const kabuk=()=>N.kabuk||(N.kabuk=yapKabuk());let provaKabuk=null;
 N.kalkanHazir=()=>N.kabuk||provaKabuk||(provaKabuk=yapKabuk()); // Native shader, separate from live actor material.
 const renk=c=>{const k=new T.Color(c||0x6fd8d0),e=Math.min(k.r,k.g,k.b);if(e>.7)k.set(0x6fd8d0);return k;};/* beyaza yakın renk turkuaza döner */
 const halka=()=>{if(!N.halka){const m=N.halka=new T.Mesh(FXG.ring,fadeMat(0x6fd8d0,.6));m.rotation.x=-Math.PI/2;m.position.y=.05;m.scale.setScalar(.95);m.renderOrder=3;m.userData.own=1;m.visible=false;}return N.halka;};
 XTICK.push(()=>{
  const r=P&&P.rig;if(!r)return;const k=P.shieldM;
  if(k){if(!k.userData.n690){k.userData.n690=1;k.userData.own=1;k.material.dispose();k.material=kabuk();k.scale.set(.82,1.2,.82);scene.add(k);}
   k.position.set(r.root.position.x,r.root.position.y+1,r.root.position.z);
   if(k.userData.c690!==P.shieldC){k.userData.c690=P.shieldC;kabuk().uniforms.c.value.copy(renk(P.shieldC));}}
  /* düşmanın kalkanı da krem küre olarak gövdeyi örtüyordu: aynı ince kenar, amber */
  if(Z&&Z.enemies)for(const e of Z.enemies){const q=e.shieldM;if(q&&q.parent&&!q.userData.n690){q.userData.n690=1;q.material.dispose();q.material=N.kabukE||(N.kabukE=kabuk().clone());N.kabukE.uniforms.c.value.set(0xe0a050);}}
  const h=!P.dead&&((typeof GHZ5!=='undefined'&&!!GHZ5)||P.uinv>0);if(!h&&!N.halka)return;
  const m=halka();if(m.parent!==scene)scene.add(m);m.visible=h;m.position.set(r.root.position.x,r.root.position.y+.05,r.root.position.z);if(h)m.material.opacity=.5+Math.sin(performance.now()*.008)*.2;});
 /* hüzmede kahraman boşluğu: ek çizim yok, köşe başına bir çarpım */
 const DEL='HUZME690',derle=s=>{s.uniforms.uK690=N.k;
  s.vertexShader='uniform vec3 uK690;varying vec3 vS690;varying vec4 vH690;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvS690=gl_Position.xyw;{vec4 h=projectionMatrix*viewMatrix*vec4(uK690,1.);vH690=vec4(h.xy/h.w,h.w/projectionMatrix[0][0],h.w/projectionMatrix[1][1]);}');
  s.fragmentShader='varying vec3 vS690;varying vec4 vH690;\n'+s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.a*=mix(.08,1.,smoothstep(.75,2.1,length((vS690.xy/vS690.z-vH690.xy)*vH690.zw*vec2(1.,.8))));');};
 const yama=N.yama=m=>{if(!m||!m.isMeshBasicMaterial||m.blending!==T.AdditiveBlending||m.userData.n690)return;m.userData.n690=1;m.onBeforeCompile=derle;m.customProgramCacheKey=()=>DEL;m.needsUpdate=true;N.n++;};
 const hacim=o=>{const g=o.geometry,q=g&&g.parameters;return o.isMesh&&(o.name==='lt154b'||g.type==='CylinderGeometry'&&q&&q.height>2.5&&Math.max(q.radiusTop,q.radiusBottom)>.4);};
 let zz=null,cn=0,t=0;
 const tara=()=>{if(!Z||!Z.group)return;const c=Z.group.children;if(zz===Z&&cn===c.length)return;zz=Z;cn=c.length;
  for(const o of c)if(o.name==='isik678'){for(const i of o.children)if(i.material.opacity!==.09)yama(i.material);}else if(hacim(o))yama(o.material);};
 {const s0=switchZone;switchZone=function(z){const o=Z;ON.emit('bolgeOnce',z,o);const r=s0.apply(this,arguments);try{tara();}catch(e){console.warn('690',e);}ON.emit('bolge',Z,o);return r;};}
 {const a0=addFx;addFx=function(o){try{if(o&&o.isMesh&&hacim(o))yama(o.material);}catch(e){}return a0.apply(this,arguments);};}
 XTICK.push(dt=>{const r=P&&P.rig;if(!r)return;const p=r.root.position;N.k.value.set(p.x,p.y+1,p.z);t-=dt;if(t<0){t=.25;tara();}});
 /* hayalet halleri malzemeye dokunmaz */
 ghostVis=function(on){document.body.classList.toggle('ghost5',!!on);};
 if(typeof UEFF!=='undefined'&&UEFF.hayalet)UEFF.hayalet.tick=dt=>{if(P.uinv>0)P.uinv-=dt;};
 /* bekçi: yalnız gövdenin opak olması gereken malzemeleri onarır; ışıltı, halka, gölge ve parçacıklar kendi opaklığında kalır */
 const seen=new WeakSet();
 visFix16=function(){
  if(!pClean16())return 0;const r=P.rig;let n=0;if(!r.root.visible){r.root.visible=true;n++;}
  r.root.traverse(m=>{const t=m.material;if(!t||!m.isMesh||m.userData.own||Array.isArray(t)||t.isShaderMaterial||t.blending!==T.NormalBlending)return;
   if(t.opacity>=1&&!t.transparent){seen.add(t);return;}
   if(seen.has(t)&&t.opacity<.95){t.opacity=1;t.transparent=false;n++;}});
  return n;};
}
