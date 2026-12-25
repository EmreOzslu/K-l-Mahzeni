/* ================= V6-04/05 · Canlı duruş ve yüz: kontrapost, nefes, bakış, göz kırpma =================
   Yeni bedenli (99_beden) kasaba halkına kahramanın duruş motoru (stance12: tek bacakta ağırlık, eğik kalça/omuz, nefes, ağırlık 5–8 sn'de el değiştirir) bağlanır.
   Bakış: oyuncu 6 m içindeyken bekleyen NPC başını (ve biraz göğsünü) ona çevirir, uzaklaşınca yavaşça bırakır.
   Göz kırpma: göz grubu (r.eyes99) 2,5–6 sn'de bir dikeyde kapanır (%18 çift kırpma). Kahramanın gözleri de gruba alınır.
   Maliyet: rig başına birkaç ofset; tahsis yok; 30 m ötesi (lod99) ve görünmeyen rig atlanır. LOW: bakış ve kırpma kapalı, duruş açık. */
const CN99={v:new THREE.Vector3()};
/* kahraman gözü: 23_hero tek ağ (iki göz baş grubunun kökünde pişmiş); göz merkezinde bir gruba alınır ki dikey ölçek kırpma olsun */
function eyesHero99(r){if(!r||!r.head||r.eyes99)return;let e=null;
 r.head.traverse(m=>{if(e||!m.isMesh||!m.material||!m.material.isMeshBasicMaterial||m.userData.sk17)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;
  if(b.min.z>.12&&b.max.z<.18&&b.max.x-b.min.x<.16&&b.max.y-b.min.y<.05&&b.min.x<-.03&&b.max.x>.03)e=m;});
 if(!e||(r.s17&&r.s17.some(s=>s.m===e)))return;const b=e.geometry.boundingBox,cy=(b.min.y+b.max.y)/2,cz=(b.min.z+b.max.z)/2;
 const g=new THREE.Group();g.position.set(e.position.x,e.position.y+cy,e.position.z+cz);e.parent.add(g);g.add(e);e.position.set(0,-cy,-cz);r.eyes99=g;}
{const _br=buildRig;buildRig=function(o){const r=_br.apply(this,arguments);try{if(r&&r.hero)eyesHero99(r);}catch(e){console.warn('eyes99',e);}return r;};}
function blink99(r,dt){const st=r.bl99||(r.bl99={t:1+Math.random()*4,k:-1});const g=r.eyes99;
 if(st.k<0){if((st.t-=dt)<=0){st.k=0;}else return;}
 st.k+=dt;const D=.15,u=st.k/D;if(u>=1){g.scale.y=1;st.k=-1;st.t=Math.random()<.18?.12:2.5+Math.random()*3.5;return;}
 g.scale.y=Math.max(.08,1-Math.sin(u*Math.PI)*1.05);}
function gaze99(r,dt,s){const st=r.gz99||(r.gz99={a:0});let tg=0;
 if(P&&!(s&&s.act)&&(s?s.spd||0:0)<.15){const e=r.root.matrixWorld.elements,dx=P.x-e[12],dz=P.z-e[14];
  if(dx*dx+dz*dz<36){const y=r.yaw.matrixWorld.elements;tg=clamp(angDiff(Math.atan2(dx,dz),Math.atan2(y[8],y[10])),-.95,.95);if(Math.abs(tg)>.94)tg=0;}}
 st.a+=(tg-st.a)*(1-Math.exp(-dt*(tg?3.2:1.6)));if(Math.abs(st.a)<.002&&!tg)return;
 off12(r.head.rotation,'y',st.a*.75,'gy');if(r.chest)off12(r.chest.rotation,'y',st.a*.22,'gcy');}
{const _ar=animRig;animRig=function(r,dt,s){const res=_ar.apply(this,arguments);if(!r||!dt||!r.root||r.lod99||!r.root.visible)return res;
 try{const me=typeof P!=='undefined'&&P&&r===P.rig;
  if(r.b99&&r.kneeL)stance12(r,dt,s||{});
  if(!LOW&&!me&&r.head&&r.yaw&&(r.b99||r.hero)&&Z===TOWN)gaze99(r,dt,s);
  if(r.eyes99&&!LOW&&!r.foe10){if(me)blink99(r,dt);else{const e=r.root.matrixWorld.elements;if(P&&Math.abs(P.x-e[12])+Math.abs(P.z-e[14])<16)blink99(r,dt);}}}
 catch(e){if(!r.err99){r.err99=1;console.warn('canli99',e);}}return res;};}
/* ---------- V6-09 · Ayak teması: kalça yüksekliği düzeltmesi ----------
   Diz bükülünce, bacak salınınca ya da sınıf imzası (ör. şövalye çizme kapağı) tabanı aşınca ayak zemine gömülüyordu (ölçüm: kahraman −14 cm).
   Her diz (yoksa bacak) kemiğinin altındaki parçalardan dinlenme pozunda taban dikdörtgeninin 4 köşesi bir kez çıkarılır (kemik-yerel);
   her kare bu 8 nokta dünyaya taşınır, en alçağı kökün altındaysa beden (r.yaw) o kadar yükseltilir (yumuşak, en çok 22 cm). Yalnız gömülme düzeltilir
   (zıplama/havada kalma bozulmaz). Oyuncu her zaman; diğerleri 16 m içinde ve görünürken. Tahsis yok. */
const FP99={v:new THREE.Vector3(),m:new THREE.Matrix4(),i:new THREE.Matrix4()};
function soles99(r,b){const out=[];if(!b)return out;b.updateWorldMatrix(true,true);FP99.i.copy(b.matrixWorld).invert();const V=FP99.v;let mn=1e9;const P=[];
 b.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||!o.geometry||!o.geometry.attributes.position||(o.userData&&o.userData.ol))return;const m=o.material;if(m&&m.transparent&&m.opacity<.35)return;
  const pa=o.geometry.attributes.position,st=Math.max(1,Math.floor(pa.count/300));FP99.m.multiplyMatrices(FP99.i,o.matrixWorld);
  for(let i=0;i<pa.count;i+=st){V.fromBufferAttribute(pa,i).applyMatrix4(FP99.m);P.push(V.x,V.y,V.z);if(V.y<mn)mn=V.y;}});
 if(!P.length)return out;/* taban dikdörtgeninin 4 köşesi (bacak yana açılınca kenar, diz bükülünce burun/topuk gömülür) */let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
 for(let i=0;i<P.length;i+=3){if(P[i+1]>mn+.035)continue;x0=Math.min(x0,P[i]);x1=Math.max(x1,P[i]);z0=Math.min(z0,P[i+2]);z1=Math.max(z1,P[i+2]);}
 for(const x of[x0,x1])for(const z of[z0,z1])out.push(new THREE.Vector3(x,mn,z));return out;}
/* Kök dünyası zaten bu plant99 çağrısında güncellendi. Standart
   çift bacakta yalnız ortak yaw/gövde/kalça yolunu bir kez güncelle.
   Özel rig, kopuk kemik veya özel matris kancası eski yolu kullanır. */
const FPW99=THREE.Object3D.prototype.updateWorldMatrix;
let FPM99=null;
function footOK99(n,U){return n.matrixWorldAutoUpdate===true&&n.updateWorldMatrix===FPW99&&n.updateMatrix===U;}
function footWorld99(r,st){
 const U=THREE.Object3D.prototype.updateMatrix;if(!FPM99)FPM99=U;
 if(U!==FPM99||THREE.Object3D.prototype.updateWorldMatrix!==FPW99||SET.fk627===false)return false;
 const root=r.root,yaw=r.yaw,body=r.body,l=r.legL,h=r.legR,a=st.S[0][0],b=st.S[4][0];
 const hip=l&&l.parent;
 if(!hip||!h||h.parent!==hip||hip.parent!==body||body.parent!==yaw||yaw.parent!==root||a!==l&&a.parent!==l||b!==h&&b.parent!==h)return false;
 if(!footOK99(yaw,U)||!footOK99(body,U)||!footOK99(hip,U)||!footOK99(l,U)||!footOK99(h,U)||!footOK99(a,U)||!footOK99(b,U))return false;
 for(let n=root;n;n=n.parent){if(!footOK99(n,U))return false;if(n.parent&&n.parent.matrixWorldAutoUpdate!==true)break;}
 yaw.updateWorldMatrix(false,false);body.updateWorldMatrix(false,false);hip.updateWorldMatrix(false,false);
 l.updateWorldMatrix(false,false);if(a!==l)a.updateWorldMatrix(false,false);
 h.updateWorldMatrix(false,false);if(b!==h)b.updateWorldMatrix(false,false);return true;
}
function plant99(r,dt,me){let st=r.fp99;if(st===0)return;if(!st){const a=r.kneeL||r.legL,b=r.kneeR||r.legR;if(!a||!b||!r.body){r.fp99=0;return;}
  if(!r.yaw){r.fp99=0;return;}const S=soles99(r,a).map(v=>[a,v]).concat(soles99(r,b).map(v=>[b,v]));if(S.length<8){r.fp99=0;return;}st=r.fp99={S,o:0};}
 /* düzeltme yaw düğümünde: gövde yüksekliğini animasyon her kare (bazen birden çok kez) yeniden yazar; yaw konumunu yalnız takla sıfırlar */
 const B=r.yaw;B.position.y=0;
 r.root.updateWorldMatrix(true,false);const ry=r.root.matrixWorld.elements[13];let mn=1e9;const once=footWorld99(r,st);
 for(let k=0;k<8;k++){const s=st.S[k];if(!once&&(k===0||k===4))s[0].updateWorldMatrix(true,false);const y=FP99.v.copy(s[1]).applyMatrix4(s[0].matrixWorld).y-ry;if(y<mn)mn=y;}
 const tg=mn<-.005?Math.min(.22,-mn):0;st.o+=(tg-st.o)*(1-Math.exp(-dt*(tg>st.o?18:6)));if(st.o<.001&&tg===0)st.o=0;
 B.position.y=st.o;}
{const _ar=animRig;animRig=function(r,dt,s){const res=_ar.apply(this,arguments);if(!r||!dt||!r.root||r.lod99||!r.root.visible||r.fp99===0||SET.fp99===false)return res;
 try{const me=typeof P!=='undefined'&&P&&r===P.rig;if(!me){if(!(r.hero||r.b99&&!r.foe10||r.knee10))return res;/* düşmanda ayak oturtma yok (zindan kapısı: 30 düşman) */const e=r.root.matrixWorld.elements;if(!P||Math.abs(P.x-e[12])+Math.abs(P.z-e[14])>16){/* uzakta saniyede bir (duran NPC'nin pozu yavaş değişir) */r.fpT=(r.fpT||0)+dt;if(r.fpT<1)return res;dt=r.fpT;r.fpT=0;}}
  plant99(r,dt,me);}catch(e){r.fp99=0;console.warn('plant99',e);}return res;};}
/* temas gölgesi tek çizim: kasaba halkı, hayvanlar, kahraman ve yoldaşların kök gölgesi (blobMat) düşmanlarınkiyle aynı örneklenmiş havuza (fps17 bar17) yazılır.
   Gölgeler 3 sn'de bir sahneden toplanır (düşmanınkiler bar17'de, atlanır); asıl gölge layer 31'e alınır; görünürlük ebeveyn→sahne zincirinden okunur. */
const BL99={L:[],t:0,z:null,G:new Map()};
function blobRelease99(o){const u=o.userData;if(!u.bp99)return;if(o.layers.mask===((1<<FPS17.L)>>>0))o.layers.mask=u.bpMask99??1;delete u.bp99;delete u.bpMask99;}
function blobScan99(){const L=BL99.L;for(const o of L)if(o.material!==blobMat||!o.geometry)blobRelease99(o);L.length=0;BL99.G.clear();scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.material!==blobMat||!o.geometry)return;const u=o.userData;
  if(!u.bp99){if(o.layers.mask!==1&&!o.layers.test(camera.layers))return;/* bar17 (düşman) ya da başka bir sistem gizlemiş */u.bp99=1;u.bpMask99=o.layers.mask;o.layers.set(FPS17.L);}L.push(o);});}
function blobs99(dt){if(typeof FPS17==='undefined')return;if(BL99.z!==Z||(BL99.t-=1/60)<=0){BL99.z=Z;BL99.t=3;blobScan99();}const L=BL99.L,G=BL99.G;
 /* Havuz kimliği geometriye aittir. Aynı havuzun sayacı/dirty işareti
    bir karede bir kez alınır, asıl matrisler eskisiyle aynı sırada. */
 for(const g of G.values()){g.pool=null;g.used=false;}
 let sonGeo=null,sonGrup=null;for(let i=0;i<L.length;i++){const bl=L[i];if(bl.material!==blobMat||!bl.geometry){blobRelease99(bl);continue;}if(bl.userData.bp99&&bl.layers.mask!==((1<<FPS17.L)>>>0)){blobRelease99(bl);continue;}if(!bl.userData.bp99||!bl.visible)continue;let q=bl.parent,ok=false;while(q){if(!q.visible)break;if(q===scene){ok=true;break;}q=q.parent;}if(!ok)continue;
  const geo=bl.geometry;let g=geo===sonGeo?sonGrup:G.get(geo);if(!g){g={key:geo.uuid+'|'+bl.material.uuid,pool:null,used:false};G.set(geo,g);}sonGeo=geo;sonGrup=g;
  let pool=g.pool;if(!pool)pool=g.pool=BAR17.P.get(g.key)||barPool17(bl.geometry,bl.material,bl.renderOrder,64);
  /* Büyüme sırasında barPool17 eski ağı kaldırır. O karede daha önce
     yazılmış düşman/temas matrislerini de yeni ağa taşı. */
  if(pool.count>=pool.instanceMatrix.count){const count=pool.count,old=pool.instanceMatrix.array;pool=g.pool=barPool17(bl.geometry,bl.material,bl.renderOrder,count+1);pool.instanceMatrix.array.set(old.subarray(0,count*16));pool.count=count;}
  bl.updateWorldMatrix(true,false);pool.setMatrixAt(pool.count++,bl.matrixWorld);g.used=true;}
 for(const g of G.values())if(g.used){g.pool.visible=true;g.pool.instanceMatrix.needsUpdate=true;}}
if(typeof bars17==='function'){const _b=bars17;bars17=function(){const r=_b.apply(this,arguments);try{blobs99();}catch(e){if(!BAR17.e99){BAR17.e99=1;console.warn('blobs99',e);}}return r;};}
/* ---------- V6-06 · Katmanlı giysi: dış katman yay zinciri ----------
   Pelerin iki kemikli (r.cape99: omuz + orta menteşe), etek tek kemikli (r.skirt99), asılı aksesuarlar (kemer/kalça soketleri) sönümlü yay.
   Girdi: kökün dünya hızı (ileri/yan bileşen), dönüş hızı, adım fazı ve hafif rüzgâr. Pelerin bacağın içine girmesin diye öne en çok .06 rad.
   LOW'da ve 16 m ötesinde sabit (yaylar dinlenme pozuna döner). Tahsis yok. */
const CL99={T:0};
function spr99(st,k,t,K,C,dt){const v=k+'v',w=st[v]||0;st[v]=w+((t-st[k])*K-w*C)*dt;st[k]+=st[v]*dt;}
function cloth99(r,dt,s){dt=Math.min(dt,.05);const e=r.root.matrixWorld.elements,y=r.yaw.matrixWorld.elements;
 let st=r.cl99s;if(!st)st=r.cl99s={px:e[12],pz:e[14],yw:Math.atan2(y[8],y[10]),a1:0,a2:0,az:0,sk:0,skz:0,sx:0,sz:0,f:0,sd:0};
 const vx=(e[12]-st.px)/dt,vz=(e[14]-st.pz)/dt;st.px=e[12];st.pz=e[14];const yw=Math.atan2(y[8],y[10]),yr=angDiff(yw,st.yw)/dt;st.yw=yw;
 const fx=y[8],fz=y[10],fl=Math.hypot(fx,fz)||1;let f=(vx*fx+vz*fz)/fl,sd=(vx*fz-vz*fx)/fl;if(Math.abs(f)>12||Math.abs(sd)>12){f=0;sd=0;}/* ışınlanma */
 st.f+=(f-st.f)*Math.min(1,dt*8);st.sd+=(sd-st.sd)*Math.min(1,dt*8);f=st.f;sd=st.sd;
 const T=CL99.T,ph=r.ph||0,wd=(.035+.025*Math.sin(T*.7+ph))*(1+Math.sin(T*2.3+ph*1.7)*.4),bob=Math.sin(ph*2)*Math.min(1,Math.abs(f)/2.4);
 const tz=clamp(-yr*.1-sd*.12,-.45,.45);
 if(r.cape99){const t1=clamp(f*.12,-.06,.6)+wd+bob*.04,t2=clamp(f*.06,0,.35)+(t1-st.a1)*.6+wd*1.2;spr99(st,'a1',t1,42,7.5,dt);spr99(st,'a2',t2,34,6,dt);spr99(st,'az',tz,30,6,dt);
  st.a1=clamp(st.a1,-.06,1);st.a2=clamp(st.a2,-.2,.8);const[c1,c2]=r.cape99;c1.rotation.x=.04+st.a1;c1.rotation.z=st.az;c2.rotation.x=st.a2;c2.rotation.z=st.az*.6;}
 if(r.skirt99){const L=r.skirt99.userData.long99?1:.6,ts=clamp(f*.05,-.04,.16)*L+bob*.025*L;spr99(st,'sk',ts,48,8,dt);spr99(st,'skz',tz*.3*L,40,7,dt);r.skirt99.rotation.x=clamp(st.sk,-.08,.2);r.skirt99.rotation.z=st.skz;}
 const S=r.sock99;if(S){const tx=clamp(f*.1,-.1,.35)+bob*.1,tzz=tz*.8+Math.cos(ph*2)*.1*Math.min(1,Math.abs(f)/2.4);spr99(st,'sx',tx,26,4,dt);spr99(st,'sz',tzz,26,4,dt);
  for(const k of ['kemerSol','kemerSag','kalcaSol','kalcaSag']){const g=S[k];if(!g)continue;g.rotation.x=st.sx*(k[0]==='k'&&k[1]==='a'?1:.7);g.rotation.z=st.sz;}}}
XTICK.push(dt=>{CL99.T+=dt;});
{const _ar=animRig;animRig=function(r,dt,s){const res=_ar.apply(this,arguments);if(!r||!dt||!r.b99||r.foe10||LOW||r.lod99||!r.root.visible||!(r.cape99||r.skirt99||r.sock99))return res;/* düşman (V6-10): kısa etek, kumaş benzetimi yok (30+ düşman kapısı) */
 try{const me=typeof P!=='undefined'&&P&&r===P.rig,e=r.root.matrixWorld.elements;if(!me&&(!P||Math.abs(P.x-e[12])+Math.abs(P.z-e[14])>16)){if(r.cl99s){r.cl99s=null;if(r.cape99){r.cape99[0].rotation.set(.04,0,0);r.cape99[1].rotation.set(0,0,0);}if(r.skirt99)r.skirt99.rotation.set(0,0,0);}return res;}
  cloth99(r,dt,s);}catch(e){if(!CL99.err){CL99.err=1;console.warn('cloth99',e);}}return res;};}
