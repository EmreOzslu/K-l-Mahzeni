/* ================= V1 · Canlı Dünya: yaratma vitrini, kamera dili, efsanevi/mitik düşüş imzası =================
 V1-20 · Karakter yaratma: sürekli dönüş yerine Diablo IV tarzı vitrin. Tek sabit kamera; karakter 3/4 açıda durur,
   hafifçe salınır; parmak/fareyle sürüklenince döner, bırakınca 2,5 sn sonra yavaşça vitrin açısına döner.
   Sınıf seçilince imza hareketi (şövalye balyoz, cadı dokuma, avcı çapraz, rahip nara, arbaletçi fırlatma), ardından savaş duruşu.
 V1-19 · Kamera dili: zoom darbeleri oyuncunun seçtiği yakınlığı ezmesin diye çarpan (ZP34.m) üzerinden; öldürme zinciri
   eşiklerinde (5/10/15/25…) kısa yakınlaşma + hafif yavaşlatma, seçkin öldürmede yakınlaşma. Mevcut zoomT=1 sıfırlamaları
   oyuncu yakınlığına geri döner (ped ile seçilen ZP34.u korunur).
 V1-18 · Efsanevi (rar 4) ve mitik (rar 5) düşüş: nabız atan huzme, yerde dönen halka; mitikte beyaz çekirdek huzme ve
   altın-beyaz renk akışı. Paylaşılan geometri, tek XTICK (yalnız işaretli yer eşyaları), kare başına new yok. */
const SIG34={sovalye:'v_balyoz',cadi:'v_dokuma',avci:'v_capraz',rahip:'v_nara',arbalet:'v_firlat',bekci:'v_kalkan',rahibe:'v_zafer',dansci:'v_kasirga'};
const CRV34={yaw:0,off:0,drag:null,rel:0,cls:null,sig:0,g:null};
{const _pt=previewTick;previewTick=function(dt){const r=_pt.apply(this,arguments);try{
  if(MODE==='create'&&P&&P.rig){const C=CRV34;
   if(C.cls!==SELCLS){C.cls=SELCLS;C.sig=1.1;C.off=0;if(C.g==null&&typeof GRIP15!=='undefined')C.g=GRIP15.force===undefined?null:GRIP15.force;}
   /* imza hareketi: seçimden kısa süre sonra, bir kez */
   if(C.sig>0&&!P.act&&!C.drag){C.sig-=dt;if(C.sig<=0){const a=SIG34[SELCLS];if(a&&!P.act){P.act=a;P.actT=0;P.actDur=1.15;P.actStamp=(P.actStamp||0)+1;}}}
   if(typeof GRIP15!=='undefined')GRIP15.force=1;/* vitrinde savaş duruşu */
   if(!C.drag){C.rel-=dt;if(C.rel<=0)C.off*=Math.exp(-dt*1.6);}
   P.rig.yaw.rotation.y=-.42+C.off+Math.sin(T*.55)*.1;
   camera.position.z+=.55;camera.position.y+=.12;camera.lookAt(30.2,1.08,33.4);}
  else if(CRV34.cls!==null){CRV34.cls=null;if(typeof GRIP15!=='undefined')GRIP15.force=CRV34.g==null?undefined:CRV34.g;CRV34.g=null;}
 }catch(e){}return r;};}
{const cv=()=>renderer&&renderer.domElement;
 addEventListener('pointerdown',e=>{try{if(MODE!=='create'||!(e.target===cv()||e.target&&e.target.id==='touch'))return;CRV34.drag={x:e.clientX,o:CRV34.off,id:e.pointerId};}catch(_){}},true);
 addEventListener('pointermove',e=>{const d=CRV34.drag;if(!d||e.pointerId!==d.id)return;CRV34.off=d.o+(e.clientX-d.x)/Math.max(160,innerWidth*.35)*Math.PI;},true);
 const up=e=>{const d=CRV34.drag;if(!d||e.pointerId!==d.id)return;CRV34.drag=null;CRV34.rel=2.5;};
 addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);}

/* ---------- V1-19 kamera dili ---------- */
const ZP34={m:1,t:0,k:1,u:1};
function zpulse34(k,t){if(SET.shake===false)return;if(k<ZP34.k||ZP34.t<=0){ZP34.k=k;}ZP34.t=Math.max(ZP34.t,t);}
{const _uc=updateCamera;updateCamera=function(dt){if(ZP34.m===1)return _uc.apply(this,arguments);const z=cam.zoom;cam.zoom=z*ZP34.m;try{return _uc.apply(this,arguments);}finally{cam.zoom=z;}};}
XTICK.push(dt=>{const Z0=ZP34;
 /* oyuncunun ped/teker yakınlığını hatırla; başka modüllerin "zoomT=1" sıfırlaması onu ezmesin */
 if(MODE==='play'){const zt=cam.zoomT||1;if(zt!==1&&zt>=.8&&zt!==.78&&zt!==.86&&zt!==.95)Z0.u=zt;else if(zt===1&&Z0.u!==1)cam.zoomT=Z0.u;}
 if(Z0.t>0){Z0.t-=dt;Z0.m+=(Z0.k-Z0.m)*Math.min(1,dt*9);}else if(Z0.m!==1){Z0.m+=(1-Z0.m)*Math.min(1,dt*4);if(Math.abs(Z0.m-1)<.004){Z0.m=1;Z0.k=1;}}});
ON.add('kill',e=>{try{if(!e||e.summon||e.ally||e.owner||e.boss)return;
 if(e.rar>=2)zpulse34(.9,.28);
 const s=P.streak||0;if(s===5||s===10||s===15||s===25||s===40||s>40&&s%20===0){zpulse34(s>=15?.86:.9,.32);if(s>=10)slowmo(.22);}}catch(_){}},0,'kamera34');

/* ---------- V1-18 efsanevi / mitik düşüş ---------- */
const LG34={L:[],ring:null,core:null};
function lgGeo34(){if(!LG34.ring){LG34.ring=new THREE.RingGeometry(.42,.56,28).rotateX(-Math.PI/2);LG34.core=new THREE.CylinderGeometry(.035,.06,9,6,1,true).translate(0,4.5,0);LG34.ring.dispose=LG34.core.dispose=function(){};}}
{const _di=dropItem;dropItem=function(it){const r=_di.apply(this,arguments);try{if(it&&it.kind==='gear'&&it.rar>=4&&Z&&Z.ground&&Z.ground.length){const o=Z.ground[Z.ground.length-1];if(o&&o.it===it&&o.g&&!o.lg34){
  lgGeo34();const my=it.rar>=5,col=my?0xffe9a0:0xff8a2a;
  const ring=new THREE.Mesh(LG34.ring,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));ring.position.y=.03;o.g.add(ring);
  let core=null;if(my){core=new THREE.Mesh(LG34.core,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));o.g.add(core);}
  if(o.beam&&my)o.beam.material.color.setHex(0xffc840);
  o.lg34={ring,core,my,ph:Math.random()*6};LG34.L.push(o);}}}catch(e){}return r;};}
XTICK.push(dt=>{const L=LG34.L;if(!L.length)return;for(let i=L.length-1;i>=0;i--){const o=L[i],q=o.lg34;
  if(!o.g.parent||!Z||Z.ground.indexOf(o)<0){q.ring.material.dispose();if(q.core)q.core.material.dispose();L.splice(i,1);continue;}
  q.ph+=dt;const s=Math.sin(q.ph*3.2);q.ring.rotation.y+=dt*1.4;q.ring.scale.setScalar(1+.12*s);q.ring.material.opacity=.3+.16*s;
  if(o.beam)o.beam.material.opacity=(q.my?.34:.26)+.1*s;
  if(q.core){q.core.material.opacity=.3+.18*Math.sin(q.ph*5.1);const h=(q.ph*.12)%1;o.beam&&o.beam.material.color.setHSL(.11+.04*Math.sin(h*6.283),.9,.62);}}});

/* ---------- V1-13 harita dışı boşluk: uçurum tabanı ----------
 Zindan katında duvarların dışı düz arka plan rengiydi. Kat zemininin 2,4 birim altına, biyom sis rengine boyanmış
 çatlaklı kaya + seyrek kor dokulu tek düzlem: kamera kaydıkça paralaks verir, sis ile uzakta arka plana erir.
 Tek çizim çağrısı, doku bir kez (256 px) üretilir; kasaba ve LOW kalitede kapalı. */
const VD34={z:null,tx:null,g:null};
function vdTex34(){if(VD34.tx)return VD34.tx;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');let a34=7341;const rn=()=>{a34=a34*16807%2147483647;return (a34-1)/2147483646;};
 x.fillStyle='#2a2a2a';x.fillRect(0,0,256,256);
 for(let i=0;i<900;i++){const v=20+rn()*40|0;x.fillStyle=`rgba(${v},${v},${v},${.25+rn()*.35})`;const s=2+rn()*14;x.fillRect(rn()*256,rn()*256,s,s*(.4+rn()));}
 x.strokeStyle='rgba(0,0,0,.75)';x.lineWidth=1.6;for(let i=0;i<26;i++){let px=rn()*256,py=rn()*256;x.beginPath();x.moveTo(px,py);for(let k=0;k<6;k++){px+=(rn()-.5)*46;py+=(rn()-.5)*46;x.lineTo(px,py);}x.stroke();}
 for(let i=0;i<34;i++){const px=rn()*256,py=rn()*256,r=.8+rn()*1.8;const g=x.createRadialGradient(px,py,0,px,py,r*4);g.addColorStop(0,'rgba(255,190,110,.95)');g.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=g;x.fillRect(px-r*4,py-r*4,r*8,r*8);}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;return VD34.tx=t;}
XTICK.push(()=>{if(!Z||VD34.z===Z)return;VD34.z=Z;
 try{if(Z.kind==='town'||!Z.group||!Z.W||(typeof LOW!=='undefined'&&LOW))return;
  const S=Math.max(Z.W,Z.H)+90,f=scene.fog?scene.fog.color:new THREE.Color(0x181818);
  if(!VD34.g){VD34.g=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);VD34.g.dispose=function(){};}
  const t=vdTex34();const m=new THREE.MeshBasicMaterial({map:t,color:new THREE.Color(f).multiplyScalar(2.4).lerp(new THREE.Color(0x6a5a4a),.25),fog:true,depthWrite:true});
  m.map=t.clone();m.map.needsUpdate=true;m.map.repeat.set(S/9,S/9);
  const p=new THREE.Mesh(VD34.g,m);p.scale.set(S,1,S);p.position.set(Z.W/2,-2.4,Z.H/2);p.renderOrder=-2;p.matrixAutoUpdate=false;p.updateMatrix();p.userData.vd34=1;Z.group.add(p);
 }catch(e){}});

/* ---------- Kamera mesafesi: oyunda %18 daha uzak (Emre isteği) ----------
 En dış updateCamera katmanı: kameranın baktığı zemin noktasını bulur, konumu o noktadan ×1,18 uzaklaştırır.
 Böylece dikey/yatay, zoom, patron arenası, NPC yakınlaşması gibi tüm alt katmanlar oranıyla korunur. Yaratma ekranı ve
 ara sahneler (MODE!=='play') etkilenmez. Kare başına new yok. Ayar: CAMD34.k (1 = eski). */
/* mahzen: Emre, 23 Ara: mahzende %15 daha yakın (kasaba, deniz ve açık dünya aynı kalır) */
const CAMD34={k:1.18,mahzen:1/1.15,d:new THREE.Vector3(),t:new THREE.Vector3()};
{const _uc=updateCamera;updateCamera=function(dt,snap){const r=_uc.apply(this,arguments);try{const K=CAMD34.k*(Z&&Z.kind==='dungeon'?CAMD34.mahzen:1);if(MODE!=='play'||K===1)return r;
  const d=camera.getWorldDirection(CAMD34.d);if(d.y>-.05)return r;const t=-camera.position.y/d.y;CAMD34.t.copy(camera.position).addScaledVector(d,t);
  camera.position.sub(CAMD34.t).multiplyScalar(K).add(CAMD34.t);}catch(e){}return r;};}
