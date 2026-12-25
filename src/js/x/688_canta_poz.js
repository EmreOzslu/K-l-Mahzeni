/* 688 · Çanta portresi: kahraman oyundaki o anki hareketiyle değil, kendi vitrin duruşuyla çizilir. Şövalye kılıcı yana indirip dikilir,
   cadı değneği dik tutup avucunda fırtına toplar. Aynı iskelet bir kare için duruşa sokulur, çizilir, bire bir geri konur; oyunda hiçbir şey değişmez.
   Kemiğe bağlı olmayan her şey (sırttaki silah, eski yedek gövde, halka, iz) bu karede gizlidir: üst üste ikinci figür kalmaz.
   Duruş verisi: tools/blender/taban/poz688.py · çağıran: 673 hero673 */
const POZ688={v:/*POZ688*/{"sovalye":{"p":[0.0006,-0.0168,0.0],"q":[[0.5708,0.0107,-0.0075,0.821],[0.2456,0.0076,0.008,0.9693],[-0.138,0.0093,0.0076,0.9904],[-0.0355,0.0076,0.0085,0.9993],[0.2412,-0.0052,-0.013,0.9704],[-0.1336,0.0211,-0.0074,0.9908],[-0.9591,-0.1568,0.2221,0.0785],[-0.9571,0.1403,-0.2264,0.1144],[0.1445,0.2487,0.0348,0.9571],[0.1058,-0.2505,-0.0461,0.9612],[-0.5629,-0.1956,-0.0455,0.8018],[-0.5547,0.1983,0.0497,0.8066],[0.3072,-0.0989,-0.569,0.7563],[0.264,0.0825,0.5764,0.7689],[0.3337,0.1395,-0.3386,0.8686],[0.2404,-0.1308,0.2467,0.9296],[-0.2975,-0.3948,-0.1464,-0.8569],[-0.4269,0.3971,0.146,-0.7992],[0.0184,0.0644,-0.7468,0.6617],[0.0184,-0.0644,0.7468,0.6617]],"n":["pelvis","spine_01","spine_02","spine_03","neck_01","head","thigh_l","thigh_r","calf_l","calf_r","foot_l","foot_r","upperarm_l","upperarm_r","lowerarm_l","lowerarm_r","hand_l","hand_r","clavicle_l","clavicle_r"],"s":[-0.015,1.12,0.4],"e":[0.6892,0.0,0.0,0.7245],"k":[0.0093,1.3242,0.4233]},"cadi":{"p":[0.0259,0.0144,0.0],"q":[[0.4711,-0.1278,-0.0878,0.8683],[0.4008,0.0767,-0.025,0.9126],[-0.0976,0.0695,-0.0542,0.9913],[-0.0829,0.0724,-0.0409,0.9931],[0.1871,-0.0913,0.0811,0.9747],[-0.1898,-0.0137,0.0232,0.9815],[-0.9635,0.0222,0.2413,0.1136],[-0.9369,0.1519,-0.2069,0.2373],[0.2489,0.218,0.0129,0.9436],[0.0722,-0.2269,-0.0033,0.9712],[-0.5549,-0.162,-0.1953,0.7922],[-0.5574,0.0834,0.0996,0.82],[0.2856,-0.0965,-0.3675,0.8798],[-0.0009,-0.0109,0.3795,0.9251],[0.679,-0.3252,-0.3027,0.5844],[0.432,0.1288,0.2829,0.8466],[-0.075,0.0134,-0.2414,-0.9674],[-0.4556,0.2253,-0.0347,-0.8605],[-0.027,0.0041,-0.7469,0.6644],[-0.027,-0.0041,0.7469,0.6644]],"n":["pelvis","spine_01","spine_02","spine_03","neck_01","head","thigh_l","thigh_r","calf_l","calf_r","foot_l","foot_r","upperarm_l","upperarm_r","lowerarm_l","lowerarm_r","hand_l","hand_r","clavicle_l","clavicle_r"],"s":[-0.225,1.13,0.31],"e":[-0.0345,0.6846,0.7272,-0.0366],"k":[0.3402,1.5311,0.3354]}}/*SON688*/,doku:null,
 /* V10-HATA: portre ekrandaki yerinden 2-3 kat büyük çizilir; tarayıcı CSS ile küçültürken pikselleri atlayıp ince parlak kenarları kırık siyah beyaz noktaya çeviriyordu (PC, DPR 1).
    Görüntü burada ortalanarak ekrandaki tam piksel boyuna indirilir; boyu ResizeObserver verir (yerleşim zorla hesaplatılmaz, panel açılırken büyüyüp küçülürse yeniden indirilir). */
 bas(cv,im,W,H){let a=cv.ara688;if(!a)a=cv.ara688=document.createElement('canvas');if(a.width!==W||a.height!==H){a.width=W;a.height=H;}a.getContext('2d').putImageData(im,0,0);
  if(!cv.ro688&&self.ResizeObserver)(cv.ro688=new ResizeObserver(L=>{const r=L[L.length-1].contentRect,k=Math.max(r.width/W,r.height/H)*(self.devicePixelRatio||1);if(!(k>.05))return;const e=cv.k688;cv.k688=k;if(!e||Math.abs(k/e-1)>.04)this.indir(cv);})).observe(cv);
  this.indir(cv);},
 indir(cv){const a=cv.ara688;if(!a)return;const k=cv.k688>0&&cv.k688<.8?cv.k688:1,w=Math.round(a.width*k),h=Math.round(a.height*k),x=cv.getContext('2d');
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}else x.clearRect(0,0,w,h);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(a,0,0,w,h);},
 parlak(){if(this.doku)return this.doku;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,2,64,64,64);g.addColorStop(0,'#ffffff');g.addColorStop(.16,'#ffffffcc');g.addColorStop(.42,'#ffffff40');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(0,0,128,128);
  x.strokeStyle='#ffffffd0';x.lineWidth=1.6;for(let i=0;i<7;i++){let a=i*.9+.3,r=9,px=64+Math.cos(a)*r,py=64+Math.sin(a)*r;x.beginPath();x.moveTo(px,py);for(let k=1;k<6;k++){r=9+k*8;a+=((i*7+k*5)%5-2)*.13;x.lineTo(64+Math.cos(a)*r,64+Math.sin(a)*r);}x.stroke();}
  return this.doku=new THREE.CanvasTexture(c);},
 /* görünen ağların dünya kutusu (parıltı ve iz sayılmaz) */
 kutu(o){const b=new THREE.Box3(),q=new THREE.Box3();o.traverse(x=>{if(!x.isMesh||!x.layers.mask||!x.visible)return;const g=x.geometry;if(!g.boundingBox)g.computeBoundingBox();q.copy(g.boundingBox).applyMatrix4(x.matrixWorld);b.union(q);});return b;},
 /* mızrak ucu yukarı, dibi yerde tutulur; eller sapın ortasında kalır (menü 698 de çağırır) */
 mizrak(o,olc){o.quaternion.premultiply(new THREE.Quaternion(1,0,0,0));o.position.y=.53*olc;},
 /* menüdeki (698) bakış: kahramana göre yön, uzaklık ve göz yüksekliği (boy katı). Çanta aynı yerden bakar */
 BAKIS:{a:-.031,uz:2.63,y:.6},
 /* silah hangi boydaysa duruş ona uyar; menü ile çanta aynı hesabı kullanır. o: çizilen kök, el: silahın tutamağı, w: silah, Do: beden ölçeği */
 oturt(o,el,w,cls,mz,Do){const T=THREE,olc=()=>{o.updateMatrixWorld(true);return this.kutu(w);};let q=olc();if(q.isEmpty()||mz)return q;
  /* şövalyede iki el silahın tepesine oturur, uç yere değer (kısa silah en çok %45 büyür, eller yerinden oynamaz) */
  if(cls==='sovalye'){const y0=el.position.y,en=Math.max(.001,y0-q.min.y);w.scale.multiplyScalar(Math.max(1,Math.min(1.45,(y0-.015)/en)));return olc();}
  /* uzun asa avucun içinden aşağı kayar: tepesi kadraja sığar, dibi yere yaklaşır */
  const by=1.72*Do,ek=new T.Vector3(0,0,1).applyQuaternion(el.quaternion),in_=Math.min(q.max.y-by*1.1,q.min.y-.02);if(in_>0&&q.max.y-q.min.y>1.3&&Math.abs(ek.y)>.5){el.position.addScaledVector(ek,-in_/ek.y);q=olc();}return q;},
 kademe(){let m=0;for(const k of['armor','helm','weapon','gloves','boots','belt']){const i=P.eq[k];if(i&&!i.unid)m=Math.max(m,i.rar|0);}return Math.min(6,m);},
 ciz(cv,aci){
  if(typeof SILAH695!=='undefined')SILAH695.giy();
  const T=THREE,r=P.rig,K=r&&r.kg170,V=this.v&&this.v[P.cls],root=r&&r.root,par=root&&root.parent;if(!V||!par||!K||!K.s.parent)return null;
  const iz=V.n.map(n=>K.bones.find(e=>e.n===n)?.b);if(iz.some(b=>!b))return null;
  const t0=performance.now(),kat=2,W=300*kat,H=440*kat,s=new T.Scene(),sira=par.children.indexOf(root),gz=[],mt=[],rar=this.kademe();
  // geri konacak durum
  /* Dönüş, Euler'iyle birlikte saklanır: yalnız quaternion geri konursa three.js Euler'i yeniden türetir; karakter kameraya sırtı dönükken (|y|>90°)
     bu (π, π−y, π) olur, oyun sonra yalnız rotation.y yazdığı için karakter baş aşağı zeminin altına geçiyordu. */
  const dn=o=>[o.rotation.clone(),o.quaternion.clone()],geri=(o,d)=>{o.rotation.copy(d[0]);const q=o.quaternion,k=d[1];q._x=k._x;q._y=k._y;q._z=k._z;q._w=k._w;};
  const kq=iz.map(dn),kp=K.s.position.clone(),kk=dn(K.s),yol=[];
  for(let o=K.s.parent;o&&o!==root.parent;o=o.parent)yol.push([o,o.position.clone(),dn(o)]);
  const sil=r.weapon&&r.weapon.parent?{o:r.weapon,u:r.weapon.parent,i:r.weapon.parent.children.indexOf(r.weapon),p:r.weapon.position.clone(),q:dn(r.weapon),s:r.weapon.scale.clone(),v:r.weapon.visible}:null;
  const dis=[],o=renderer.getRenderTarget(),vp=renderer.getViewport(new T.Vector4()),sc=renderer.getScissor(new T.Vector4()),st=renderer.getScissorTest(),ac=renderer.autoClear,cc=renderer.getClearColor(new T.Color()),ca=renderer.getClearAlpha(),sh=renderer.shadowMap.autoUpdate,vis=root.visible;
  const rt=new T.WebGLRenderTarget(W,H);if(kat>1)rt.samples=4;rt.texture.encoding=T.sRGBEncoding;
  /* 678 zindan loşluğu portreye uygulanmaz */
  const d6=T.ShaderLib.standard.uniforms.d678,D6=d6&&d6.value,d6x=D6?D6[12]:0;
  try{
   if(D6)D6[12]=0;
   const olcek=K.s.scale.y;
   for(const[g]of yol){g.position.set(0,0,0);g.quaternion.identity();}
   K.s.quaternion.identity();K.s.position.set(...V.p).multiplyScalar(olcek);iz.forEach((b,i)=>b.quaternion.fromArray(V.q[i]));
   // 1) iskelet dışındaki ağlar gizlenir
   const icinde=x=>{for(let q=x;q;q=q.parent)if(q===K.s)return true;return false;};
   root.traverse(x=>{if((x.isMesh||x.isSprite||x.isPoints||x.isLine)&&x.layers.mask&&(!icinde(x)||x.isSprite||x.isPoints||x.isLine||x.name==='parca672')){gz.push([x,x.layers.mask]);x.layers.mask=0;}});
   // 2) silah ele
   s.add(root);root.visible=true;root.updateMatrixWorld(true);const D=K.s.matrixWorld.clone(),Do=D.getMaxScaleOnAxis();D.setPosition(new T.Vector3().setFromMatrixPosition(D).sub(new T.Vector3(...V.p).multiplyScalar(Do)));
   let sb=null;const el=new T.Group();s.add(el);el.position.set(...V.s).applyMatrix4(D);el.quaternion.fromArray(V.e);
   if(sil){const w=sil.o,ws=new T.Vector3(Do,Do,Do)/* eldeki kemiğin eğri ölçeği silahı ezmesin; menü de böyle çizer */;el.add(w);w.position.set(0,0,0);w.quaternion.identity();w.scale.copy(ws);w.visible=true;w.traverse(x=>{for(const g of gz)if(g[0]===x&&!x.isSprite)x.layers.mask=g[1];});
    // ışıksız düz parlayan parça yakın planda beyaz leke olur: gölgelenen, içten ışıyan kristale çevrilir; kontur kabuğu gizlenir
    w.traverse(x=>{const b=x.isMesh&&x.material;if(!b||!b.isMeshBasicMaterial)return;const p=b.color.r+b.color.g+b.color.b;
     if(p<.12){if(x.layers.mask){gz.push([x,x.layers.mask]);x.layers.mask=0;}return;}
     const c=new T.Color().copy(b.color);c.multiplyScalar(Math.min(1,1/Math.max(c.r,c.g,c.b)));const n=new T.MeshStandardMaterial({color:c.clone().multiplyScalar(.34),emissive:c,emissiveIntensity:.2,roughness:.22,metalness:.5,flatShading:!x.geometry.attributes.normal,transparent:b.transparent,opacity:b.opacity,blending:b.blending,depthWrite:b.depthWrite,side:b.side,map:b.map});
     x.material=n;mt.push([x,b]);dis.push(n);});}
   const mz=!!(sil&&P.cls==='sovalye'&&P.eq.weapon&&P.eq.weapon.m==='spear');if(mz)this.mizrak(el,sil.o.scale.z);
   if(sil)sb=this.oturt(s,el,sil.o,P.cls,mz,Do);
   // 3) ışık: sıcak ana, soğuk dolgu, nadirlik renginde kenar
   const vurgu=new T.Color(rar?RCOL[rar]:0x9fb4bd),L=(c,g,x,y,z)=>{const l=new T.DirectionalLight(c,g);l.position.set(x*6,y*6+1,z*6);l.target.position.set(0,1,0);s.add(l,l.target);};
   s.environment=scene.environment;s.add(new T.HemisphereLight(0xdccfb8,0x33241c,.42));L(0xffd2a0,1.3,-.75,.85,1);L(0x7fb2c8,.45,1,.25,.7);L(vurgu,1.4,1,.65,-1);L(0xffe3bd,1.0,-1,.8,-.9);
   const boy=(P.cls==='cadi'?1.72:1.84)*Do,m=new T.Vector3(0,0,0),a=(aci||0)+this.BAKIS.a,ust=Math.max(boy*1.06,Math.min(boy*1.3,sb&&!sb.isEmpty()?sb.max.y+.04:0)),alt=-.07*boy,uz=this.BAKIS.uz*boy,cam=new T.PerspectiveCamera(Math.atan((ust-alt)*.545/uz)*360/Math.PI,W/H,.1,40);
   // 4) avuçtaki fırtına
   if(P.cls==='cadi'){const q=new T.Vector3(...V.k).applyMatrix4(D);for(const[b,c,op]of[[.36,vurgu,.55],[.21,new T.Color(0x9fe4ff),.95]]){const g=new T.Sprite(new T.SpriteMaterial({map:this.parlak(),color:c,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:op}));g.position.copy(q);g.scale.setScalar(b);s.add(g);dis.push(g.material);}
    const l=new T.PointLight(0x9fe4ff,1.1,1.3,1.6);l.position.copy(q);s.add(l);}
   {const g=new T.Mesh(new T.PlaneGeometry(1.25,.95),new T.MeshBasicMaterial({map:this.parlak2||(this.parlak2=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'#000000d8');q.addColorStop(.5,'#00000080');q.addColorStop(1,'#00000000');x.fillStyle=q;x.fillRect(0,0,64,64);return new T.CanvasTexture(c);})()),transparent:true,depthWrite:false}));g.rotation.x=-Math.PI/2;g.position.y=.004;s.add(g);dis.push(g.material,g.geometry);}
   // uzun silah zemine saplanır: görünmeyen zemin altını örter
   {const g=new T.Mesh(new T.PlaneGeometry(12,12),new T.MeshBasicMaterial({colorWrite:false}));g.rotation.x=-Math.PI/2;g.position.y=-.03;g.renderOrder=-99;s.add(g);dis.push(g.material,g.geometry);}
   m.y=(ust+alt)/2;cam.position.set(Math.sin(a)*uz,this.BAKIS.y*boy,Math.cos(a)*uz);cam.lookAt(m);s.updateMatrixWorld(true);
   renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(rt);renderer.setScissorTest(false);renderer.autoClear=true;renderer.setClearColor(0,0);renderer.render(s,cam);
   /* 995: ekran kartı beklenmeden okunur, görüntü birkaç kare sonra yerine geçer; eski görüntü o ana dek durur */
   const no=cv.no995=(cv.no995||0)+1;PANEL995.oku(rt,W,H,im=>{if(cv.no995-no>2&&cv.son995>no)return;cv.son995=no;POZ688.bas(cv,im,W,H);});
   const d=cv.parentElement;if(d){d.style.setProperty('--nadir',rar?RARC[rar]:'#c99a62');d.dataset.kademe=rar;}
  }finally{
   if(D6)D6[12]=d6x;for(const[x,b]of mt)x.material=b;
   if(sil){const w=sil.o;sil.u.add(w);const z=sil.u.children;z.splice(z.indexOf(w),1);z.splice(sil.i,0,w);w.position.copy(sil.p);geri(w,sil.q);w.scale.copy(sil.s);w.visible=sil.v;}
   for(let i=gz.length;i--;)gz[i][0].layers.mask=gz[i][1];for(const[g,p,q]of yol){g.position.copy(p);geri(g,q);}K.s.position.copy(kp);geri(K.s,kk);iz.forEach((b,i)=>geri(b,kq[i]));
   root.visible=vis;par.add(root);const z=par.children;z.splice(z.indexOf(root),1);z.splice(sira,0,root);root.updateMatrixWorld(true);
   renderer.shadowMap.autoUpdate=sh;renderer.setRenderTarget(o);renderer.setViewport(vp);renderer.setScissor(sc);renderer.setScissorTest(st);renderer.autoClear=ac;renderer.setClearColor(cc,ca);rt.dispose();for(const g of dis)g.dispose();
  }
  Y673.cizim++;Y673.ms=performance.now()-t0;return true;
 }};
{const oyundan=hero673;hero673=function(cv){
 /* çantadaki kahramanı ana menünün sistemi çizer (698): tek kahraman, tek ışık, tek duruş. Aşağısı yalnız çizemeyen cihaz için yedek */
 if(P&&typeof MENU698!=='undefined'&&MENU698.canta(cv))return true;
 // plaka takımı ya da model hâlâ iniyorsa bekle: yarım giyinmiş portre çizilmez
 if(P&&P.rig&&P.rig.kg170&&POZ688.v&&POZ688.v[P.cls]){const E=ZIRH689.C[P.cls];if(E&&E.st===1)return false;const o=POZ688.ciz(cv,Y673.aci);if(o!==null)return o;}
 return oyundan(cv);};}
