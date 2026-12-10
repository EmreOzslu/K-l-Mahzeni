/* N03 · Envanterin yanında karakterin 3B vitrini. V7-37: dönmez; tek kare, yüz kameraya, sabit poz.
   Kalıcı maliyet 0 çizim çağrısı: oyuncunun gerçek rig'i N açıdan, ana render'dan HEMEN ÖNCE ana tuvalin sol alt
   köşesine makasla (scissor) çizilir ve 2B şeride kopyalanır; aynı karede ana render tüm tuvali yeniden çizdiği için
   ekranda iz kalmaz. Şerit CSS steps() ile döner (yalnız transform → kompozitör, JS yok).
   Üretim kare başına 1 açı (N kare sürer), yalnız çanta açıkken ve donanım/rig değişince.
   Işık seti ana sahneyle aynı (katman 30 geçici açılır) → shader yeniden derlenmez; gölge haritası yeniden çizilmez.
   Poz üretim başında dondurulur (açılar arasında nefes/yürüyüş titremesi olmaz). SET.vitrin03===false → kapalı. */
const VT03={el:null,cv:null,ctx:null,kr:null,i:0,n:0,fw:0,fh:0,cw:170,ch:240,rw:170,rh:240,objs:null,lights:null,snap:null,cam:null,box:null,ok:false,pend:false};
/* Emre 2026-12-10: mobil tarayıcıda çanta açılınca oyuncu kayboluyordu (vitrin gerçek rig'i ayrı ışık setiyle çiziyor): mobilde kapalı */
function vtOn03(){return SET.vitrin03!==false&&!document.body.classList.contains('mob')&&MODE==='play'&&PANEL==='inv'&&P&&P.rig&&P.rig.root&&typeof renderer!=='undefined';}
function vtEl03(){if(VT03.el)return VT03.el;const d=document.createElement('div');d.className='vt03';
 d.innerHTML='<div class="vt03w"><canvas></canvas></div><span class="vt03n"></span>';VT03.cv=d.querySelector('canvas');VT03.ctx=VT03.cv.getContext('2d');
 /* sürükleyerek çevir: animasyonu durdur, kareyi işaretçiye bağla */
 let sx=0,s0=0,drag=false;const w=d.querySelector('.vt03w');
 w.addEventListener('pointerdown',e=>{if(!VT03.ok||VT03.n<2)return;drag=true;sx=e.clientX;s0=VT03.fr||0;d.classList.add('drag');try{w.setPointerCapture(e.pointerId);}catch(x){}});
 w.addEventListener('pointermove',e=>{if(!drag)return;const n=VT03.n,f=((Math.round(s0-(e.clientX-sx)/9)%n)+n)%n;VT03.fr=f;VT03.cv.style.transform=`translateX(${-f/n*100}%)`;});
 const up=()=>{if(!drag)return;drag=false;};w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up);
 w.addEventListener('dblclick',()=>{d.classList.remove('drag');VT03.cv.style.transform='';});
 return VT03.el=d;}
function vtPlace03(){const tw=document.querySelector('#pBody .tipw');if(!tw)return;const d=vtEl03();if(d.parentElement!==tw)tw.appendChild(d);
 const n=d.querySelector('.vt03n');const C=CLASSES[P.cls];const t=(P.name||'')+(C?' · '+C.n:'');if(n.textContent!==t)n.textContent=t;}
function vtStart03(){const r=P.rig,root=r.root,low=typeof LOW!=='undefined'&&LOW;
 VT03.n=1;/* V7-37: dönmez, tek kare önden (yüz kameraya); üretim 1 çizim + 1 kopya, çanta açılışında takılma yok */const pr=renderer.getPixelRatio(),q=Math.min(low?1:2,devicePixelRatio||1),sz0=renderer.getSize(new THREE.Vector2());
 const k=Math.min(q/pr,sz0.x*.9/VT03.cw,sz0.y*.9/VT03.ch);VT03.rw=Math.round(VT03.cw*k);VT03.rh=Math.round(VT03.ch*k);VT03.fw=Math.round(VT03.rw*pr);VT03.fh=Math.round(VT03.rh*pr);
 VT03.cv.width=VT03.fw*VT03.n;VT03.cv.height=VT03.fh;VT03.cv.style.width=(VT03.n*100)+'%';VT03.ctx.clearRect(0,0,VT03.cv.width,VT03.cv.height);
 const objs=[],snap=[],B=new THREE.Box3(),S=new THREE.Vector3();root.updateMatrixWorld(true);root.traverse(o=>{snap.push([o,o.position.clone(),o.quaternion.clone(),o.scale.clone(),o.visible]);if(!(o.isMesh||o.isSkinnedMesh)||!o.layers.test(camera.layers)||!o.geometry)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();B.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).getSize(S);if(S.y<.05&&Math.max(S.x,S.z)>.3)return;/* yer halkası / gölge diski */objs.push(o);});
 const lights=[];scene.traverse(o=>{if(o.isLight)lights.push(o);});
 VT03.objs=objs;VT03.snap=snap;VT03.lights=lights;VT03.i=0;VT03.ok=false;VT03.el.classList.remove('on','drag');VT03.cv.style.transform='';
 /* çerçeve: dönüş 0'da sınır kutusu (genişlik için xz'nin en büyüğü) */
 const ry=root.rotation.y;root.rotation.y=0;root.updateMatrixWorld(true);const b=new THREE.Box3();for(const o of objs){if(o.geometry){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);b.union(bb);}}
 root.rotation.y=ry;root.updateMatrixWorld(true);
 if(b.isEmpty())return;
 const c=b.getCenter(new THREE.Vector3()),sz=b.getSize(new THREE.Vector3()),wp=root.getWorldPosition(new THREE.Vector3());c.x=wp.x;c.z=wp.z;/* yatay merkez: kök (silah kutuyu kaydırmasın) */const hh=sz.y*.5*1.08,hw=Math.min(Math.max(sz.x,sz.z)*.5,sz.y*.36)*1.05;
 const cam=VT03.cam||(VT03.cam=new THREE.PerspectiveCamera(26,1,.05,60));cam.aspect=VT03.cw/VT03.ch;const t=Math.tan(THREE.MathUtils.degToRad(cam.fov/2));
 const d=Math.max(hh/t,hw/(t*cam.aspect))+Math.min(hw,sz.y*.2);cam.position.set(c.x,c.y+sz.y*.06,c.z+d);cam.lookAt(c.x,c.y,c.z);cam.near=Math.max(.05,d-hw*3);cam.far=d+hw*3;cam.updateProjectionMatrix();
 cam.layers.set(30);VT03.box=c;VT03.root=root;VT03.pend=true;}
const VTV03=new THREE.Vector4(),VTS03=new THREE.Vector4(),VTC03=new THREE.Color();
function vtShot03(){const r=P.rig,root=r.root,n=VT03.n,i=VT03.i;if(root!==VT03.root){VT03.pend=false;VT03.objs=VT03.snap=VT03.lights=null;return;}/* rig yeniden kuruldu: eskiyi çizme */
 const cur=VT03.snap.map(s=>[s[0].position.clone(),s[0].quaternion.clone(),s[0].scale.clone(),s[0].visible]);
 const ry=root.rotation.y,rp=root.position.clone();
 const bg=scene.background,au=renderer.shadowMap.autoUpdate,ex=renderer.toneMappingExposure,ca=renderer.getClearAlpha(),sc=renderer.getScissorTest();renderer.getClearColor(VTC03);renderer.getViewport(VTV03);renderer.getScissor(VTS03);
 try{for(const s of VT03.snap){s[0].position.copy(s[1]);s[0].quaternion.copy(s[2]);s[0].scale.copy(s[3]);s[0].visible=s[4];}
  root.position.copy(rp);root.rotation.y=Math.PI/2+i/n*Math.PI*2;/* 0. kare önden */root.updateMatrixWorld(true);
  for(const o of VT03.objs)o.layers.enable(30);for(const l of VT03.lights)l.layers.enable(30);
  scene.background=null;renderer.shadowMap.autoUpdate=false;renderer.toneMappingExposure=ex*1.25;renderer.setClearColor(0x000000,0);
  renderer.setRenderTarget(null);renderer.setViewport(0,0,VT03.rw,VT03.rh);renderer.setScissor(0,0,VT03.rw,VT03.rh);renderer.setScissorTest(true);
  renderer.clear(true,true,false);renderer.render(scene,VT03.cam);
  const C=renderer.domElement;VT03.ctx.drawImage(C,0,C.height-VT03.fh,VT03.fw,VT03.fh,i*VT03.fw,0,VT03.fw,VT03.fh);}
 finally{for(const o of VT03.objs)o.layers.disable(30);for(const l of VT03.lights)l.layers.disable(30);
  scene.background=bg;renderer.shadowMap.autoUpdate=au;renderer.toneMappingExposure=ex;renderer.setClearColor(VTC03,ca);
  renderer.setScissorTest(sc);renderer.setScissor(VTS03);renderer.setViewport(VTV03);
  VT03.snap.forEach((s,k)=>{const c=cur[k];s[0].position.copy(c[0]);s[0].quaternion.copy(c[1]);s[0].scale.copy(c[2]);s[0].visible=c[3];});
  root.rotation.y=ry;root.position.copy(rp);root.updateMatrixWorld(true);}
 if(i===0)VT03.el.classList.add('f0');
 VT03.i++;if(VT03.i>=n){VT03.pend=false;VT03.ok=true;VT03.objs=VT03.snap=VT03.lights=null;VT03.root=null;VT03.el.style.setProperty('--n03',n);VT03.el.classList.add('on');}}
/* rig kimliği değişince (kuşanma → oyun döngüsünde yeniden kurulur) yeniden üret; kontrol yalnız çanta açıkken, tek eşitlik */
function vtChk03(){if(P.rig.root!==VT03.kr){VT03.kr=P.rig.root;VT03.el.classList.remove('f0');vtStart03();}}
{const _rn=render;render=function(){try{if(VT03.el&&VT03.el.isConnected&&vtOn03()){vtChk03();if(VT03.pend)vtShot03();}}catch(e){VT03.pend=false;}return _rn.apply(this,arguments);};}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(vtOn03()){vtPlace03();vtChk03();}}catch(e){}return r;};}
