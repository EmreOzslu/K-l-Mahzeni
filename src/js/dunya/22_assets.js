/* ================= GERÇEK 3D VARLIKLAR (Poly Haven · CC0) =================
   silahlar, eşyalar, dekor, kalıntılar + PBR zemin/duvar/karakter dokuları. model inerken eşya kül silueti olarak durur (744), inmezse yeniden istenir.
   LOW kalitede GLB yoktur; orada prosedürel eşya güncel tasarımdır. */
const ASSET_BASE='assets/';
const GLBC=Object.create(null),GLBW=Object.create(null);let GLTFL=null;
function glbLoader(){if(GLTFL||!THREE.GLTFLoader)return GLTFL;GLTFL=new THREE.GLTFLoader();if(window.MeshoptDecoder)GLTFL.setMeshoptDecoder(MeshoptDecoder);return GLTFL;}
const PHMAT=new WeakMap();
function fixMat(m){if(!m)return m;if(PHMAT.has(m))return PHMAT.get(m);let n=m;
 if(!HIGH){n=new THREE.MeshPhongMaterial({color:m.color,map:m.map,normalMap:LOW?null:m.normalMap,shininess:m.metalness>.5?40:8,specular:m.metalness>.5?0x4a4a4a:0x101010,transparent:m.transparent,alphaTest:m.alphaTest,side:m.side});if(m.metalness>.5)n.color.multiplyScalar(1.15);}
 else{n.envMapIntensity=1.2;if(m.metalness>.6&&!scene.environment)n.metalness=.55;}
 if(n.map)n.map.anisotropy=4;PHMAT.set(m,n);return n;}
function loadGLB(name){if(GLBC[name]){if(!GLBW[name]){const q=GORSEL744.isler.get('glb:'+name);if(q?.st===4)GORSEL744.iste(q.k,q.bas);}return GLBC[name];}const L=glbLoader();if(!L)return Promise.reject('noloader');
 GLBC[name]=new Promise(ok=>GORSEL744.iste('glb:'+name,(tm,no)=>L.load(GORSEL744.yol(ASSET_BASE+name+'.glb'),g=>{
  // Validate and prepare before the shared loader marks this asset ready; processing failures retry too.
  try{const s=g.scene;s.traverse(o=>{if(o.isMesh){o.material=Array.isArray(o.material)?o.material.map(fixMat):fixMat(o.material);o.castShadow=false;o.receiveShadow=false;}});
   s.updateMatrixWorld(true);tm({scene:s,box:new THREE.Box3().setFromObject(s)});}catch(e){no(e);}
 },undefined,no),a=>{GLBW[name]=a;ok(a);}));return GLBC[name];}
/* bir GLB'yi g grubuna yerleştir: tabanı y=0'a, ortası 0,0'a; ölçek: 'h' hedef yükseklik ya da 'k' çarpan */
function placeGLB(g,name,o,cb){o=o||{};let geri=null;const put=A=>{if(geri)geri();if(!g.parent&&!o.force&&g.userData.dropped)return;const c=A.scene.clone(true);const b=A.box;
  // Box3.getSize's empty-box semantics without creating a vector per placement.
  const k=o.h?o.h/Math.max(.001,b.isEmpty()?0:b.max.y-b.min.y):o.len?o.len/(b.isEmpty()?0:Math.max(b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z)):(o.k||1);c.scale.setScalar(k);
  c.position.set(-(b.min.x+b.max.x)/2*k,-b.min.y*k+(o.y||0),-(b.min.z+b.max.z)/2*k);const w=new THREE.Group();w.add(c);if(o.ry!=null)w.rotation.y=o.ry;w.userData.glb=1;
  if(o.hide!==false)for(const ch of g.children)if(!ch.userData.glb&&!ch.userData.keep)ch.visible=false;g.add(w);if(cb)cb(w,c,k);};
 if(GLBW[name])put(GLBW[name]);else{if(o.hide!==false&&glbLoader()){const L=g.children.filter(ch=>!ch.userData.glb&&!ch.userData.keep);if(L.length)geri=GORSEL744.siluet3(L);}loadGLB(name).then(put).catch(()=>{});}}
/* ---------- PBR doku kütüphanesi ---------- */
const PBRT={};
/* V9-A27 + PERF45: açılışta istenen dokular menü ve resmi gelene kadar bekler; başlıkta, oyunda ve ağ tekrarında eşzamanlı altı indirme sınırı korunur. */
// Her gerçek indirme denemesi tek FIFO'dan geçer: başlık, oyun ve ağ tekrarları.
const DOKUQ={L:[],ac:false,n:0,pumping:false};
function dokuAl(q){DOKUQ.n++;let bitti=false,timer=0,im=null,started=false,ended=false,failed=false,url;
 // Keep the real loading-card counters balanced even if a stalled ImageLoader never emits an event.
 const lm=THREE.DefaultLoadingManager,manager=lm?{
  resolveURL:u=>lm.resolveURL(u),
  itemStart:u=>{url=u;started=true;lm.itemStart(u);},
  itemEnd:u=>{if(started&&!ended){ended=true;lm.itemEnd(u);}},
  itemError:u=>{if(started&&!failed&&!ended){failed=true;lm.itemError(u);}}
 }:undefined;
 const bitir=(f,v)=>{if(bitti)return;bitti=true;if(timer)clearTimeout(timer);DOKUQ.n--;try{f(v);}finally{dokuSira();}};
 const vazgec=(e,abort=false)=>{if(bitti)return;bitir(v=>{try{if(abort&&im&&!im.complete)im.removeAttribute('src');}catch(_){}try{manager?.itemError(url);manager?.itemEnd(url);}finally{q.no(v);}},e);};
 try{im=new THREE.ImageLoader(manager).load(GORSEL744.yol(q.u),i=>bitir(q.tm,i),undefined,e=>bitir(q.no,e));
  if(!bitti&&im&&typeof im.removeAttribute==='function')timer=setTimeout(()=>{
   // Settle first: removing src may synchronously or asynchronously trigger the old error handler.
   vazgec(new Error('PBR zaman aşımı'),true);
  },20000);
 }catch(e){vazgec(e);}}
function dokuSira(){if(!DOKUQ.ac||DOKUQ.pumping)return;DOKUQ.pumping=true;try{while(DOKUQ.L.length&&DOKUQ.n<6){
  const q=DOKUQ.L.shift(),hazir=GORSEL744.isler.get('resim:'+q.u);
  // Girişte zaten yüklenen aynı görseli yeniden isteme; PBR kuyruğu ve bağımsız sampler/source korunur.
  if(hazir?.st===2&&hazir.v?.naturalWidth>0&&hazir.v?.naturalHeight>0){q.tm(hazir.v);continue;}dokuAl(q);
 }}finally{DOKUQ.pumping=false;}}
function dokuYukle(t,u){GORSEL744.iste('doku:'+u,(tm,no)=>{DOKUQ.L.push({u,tm,no});dokuSira();},im=>{t.image=im;t.needsUpdate=true;});}
{let gec=0,kisa=0;const im=new Image();const ac=()=>{if(DOKUQ.ac)return;DOKUQ.ac=true;clearTimeout(gec);clearTimeout(kisa);im.onload=im.onerror=null;if(typeof removeEventListener==='function')removeEventListener('pointerdown',ac,true);dokuSira();};im.onload=im.onerror=()=>{if(!DOKUQ.ac&&!kisa)kisa=setTimeout(ac,60);};gec=setTimeout(ac,4000);addEventListener('pointerdown',ac,{once:true,capture:true});try{im.src='assets/ui/salon698.webp';}catch(e){ac();}}
function pbr(name,kind){const k=name+'_'+kind;if(PBRT[k])return PBRT[k];const t=new THREE.Texture();dokuYukle(t,ASSET_BASE+'tex/'+name+'_'+kind+'.webp');t.wrapS=t.wrapT=THREE.RepeatWrapping;if(kind==='diff')t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return PBRT[k]=t;}
/* ---------- ortam: zemin + duvar PBR ---------- */
const ENVPBR={0:['monastery_stone_floor','cobblestone_floor_04','medieval_blocks_05'],1:['mossy_cobblestone','old_stone_wall','castle_wall_varriation'],3:['dark_rock','cobblestone_floor_04','old_stone_wall'],4:['monastery_stone_floor','medieval_blocks_05','medieval_wall_02'],5:['cobblestone_floor_04','mossy_cobblestone','castle_wall_varriation']};
{const _am=actMats;actMats=function(a){const fresh=!ACTMAT[a];const M=_am(a);if(fresh&&!LOW&&ENVPBR[a]&&SET.q!=='low'&&(a==='town'||!ACTS[a].outdoor||ENVPBR[a].out)){try{const A=a==='town'?TOWNPAL:ACTS[a],L=ENVPBR[a];const tint=(c,f)=>{const v=c.b;const mx=Math.max(v[0],v[1],v[2],1);return new THREE.Color(v[0]/mx*.55+.45,v[1]/mx*.55+.45,v[2]/mx*.55+.45).multiplyScalar(f);};
  const ap=(m,n,c,f,rep)=>{m.map=pbr(n,'diff');m.normalMap=pbr(n,'nor');m.normalScale=new THREE.Vector2(1.1,1.1);if(m.isMeshStandardMaterial){m.roughnessMap=pbr(n,'rough');m.roughness=1;}m.bumpMap=null;m.color=tint(c,f);m.needsUpdate=true;};
  ap(M.floor[0],L[0],A.floor,.62);ap(M.floor[1],L[0],A.floor,.56);ap(M.wall,L[2],A.wall,.5);M.cap.color=tint(A.wall,.42);M.cap.map=pbr(L[2],'diff');M.cap.normalMap=pbr(L[2],'nor');M.cap.needsUpdate=true;}catch(e){console.warn(e);}}return M;};}
/* ---------- prosedürel eşya malzemelerini de gerçek dokuyla güçlendir ---------- */
{const _pm=propMats;let up=false;propMats=function(){const M=_pm();if(!up&&!LOW){up=true;try{const ap=(m,n,c)=>{if(!m)return;m.map=pbr(n,'diff');m.normalMap=pbr(n,'nor');if(c!=null)m.color.setHex(c);m.bumpMap=null;m.needsUpdate=true;};
  ap(M.wood,'medieval_wood',0xb09070);ap(M.woodD,'old_planks_02',0x6a5040);ap(M.stone,'medieval_blocks_05',0xb0a898);ap(M.stoneD,'old_stone_wall',0x7a7068);ap(M.metal,'metal_plate',0x9a9aa4);}catch(e){}}return M;};}
/* ---------- silahlar ---------- */
const WGLB={sword:[['wooden_handle_saber',1.0,.08],['antique_estoc',1.08,.1],['machete',.92,.12]],great:[['antique_estoc',1.55,.1]],dagger:[['ornate_medieval_dagger',.5,.15],['machete',.62,.12]],
 mace:[['ornate_medieval_mace',.85,.1],['cross_pein_hammer',.66,.1]],hammer:[['sledgehammer_01',1.3,.08],['ornate_war_hammer',1.1,.1]],axe:[['wooden_axe',.85,.12],['wooden_axe_02',.9,.1],['wooden_axe_03',.85,.12],['hatchet',.62,.12]]};
let WSEED='';
function hstr(s){let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h);}
{const _wm=weaponMesh;weaponMesh=function(m,col){const g=_wm(m,col);const L=WGLB[m||'sword']||(m==null||m==='sword'?WGLB.sword:null);if(!L||LOW)return g;const [n,len,gt]=L[hstr(WSEED+'|'+m)%L.length];
  placeGLB(g,n,{},(w,c,k)=>{/* model +Y boyunca, kabza minY'de → el ekseni +Z */const A=GLBW[n],b=A.box,sy=b.isEmpty()?0:b.max.y-b.min.y;const kk=len/sy;c.scale.setScalar(kk);
   c.position.set(-(b.min.x+b.max.x)/2*kk,-(b.min.y+sy*gt)*kk,-(b.min.z+b.max.z)/2*kk);w.rotation.set(Math.PI/2,0,0);
   if(col!=null&&col!==0xa8a8b0){const gc=new THREE.Color(col).multiplyScalar(.28);c.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.emissive=gc.clone();o.userData.wtint=1;}});}});
  return g;};}
{const _sw=setWeapon;setWeapon=function(r,m,col){WSEED=r===P.rig&&P.eq&&P.eq.weapon?(P.eq.weapon.base||P.eq.weapon.name||''):String(r.kind||'');_sw(r,m,col);WSEED='';};}
let LASTWB=null;XTICK.push(()=>{const w=P.eq&&P.eq.weapon,b=w?(w.base||w.name):null;if(b!==LASTWB){LASTWB=b;if(P.rig)P.rig.wkey=null;}});
/* ---------- kalkan: şövalye + bekçi ---------- */
function heroShield(r,cls){if(LOW||!r.armL||r.shield)return;if(cls!=='sovalye'&&cls!=='bekci')return;const g=new THREE.Group();g.position.set(-.07,-.42,.05);g.rotation.set(0,-Math.PI/2,0);r.armL.add(g);r.shield=g;
 placeGLB(g,'kite_shield',{h:.78,hide:false},(w,c)=>{w.rotation.y=Math.PI/2;w.position.set(0,-.38,0);});}
/* ---------- eşya modelleri (prop) ---------- */
const PGLB={urn:[['antique_ceramic_vase_01',.62],['ceramic_vase_01',.58],['brass_vase_01',.8]],barrel:[['Barrel_01',.82],['Barrel_02',.82],['barrel_03',.85],['wine_barrel_01',.78]],crate:[['wooden_crate_01',.42,1],['wooden_crate_02',.5,1],['wooden_bucket_01',.5]],
 statue:[['gothic_statue',1.7],['marble_bust_01',.75,0,1]],candles:[['wooden_candlestick',.34,0,0,1],['vintage_oil_lamp',.7,0,0,1],['wooden_lantern_01',.55,0,0,1]]};
{const _pr=propMesh;propMesh=function(kind,z,x,y,nx,nz){const g=_pr(kind,z,x,y,nx,nz);if(LOW)return g;const L=PGLB[kind];if(!L)return g;const [n,h,flat,ped,keep]=pick(L);
  if(ped){const M=propMats();const p=mesh(RG.box,M.stoneD,g,0,.35,0,.5,.7,.5);p.userData.keep=1;}
  if(keep)for(const ch of g.children)ch.userData.keep=1;
  placeGLB(g,n,{h,y:ped?.7:0,ry:R(0,6.28),hide:!keep},(w)=>{if(keep)w.position.set(R(-.3,.3),0,R(-.3,.3));const b=z.brk&&z.brk.find(q=>q.g===g);if(b&&b.boom)w.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.color.setHex(0xa02010);}});});return g;};}
/* ---------- oda süsleme: mobilya, ganimet kafaları, demir kapı, kök ve kütükler ---------- */
const DRESS={
 crypt:[['GothicCabinet_01',1.55,'wall'],['GothicCommode_01',.95,'wall'],['wooden_bookshelf_worn',1.55,'wall'],['Shelf_01',1.5,'wall'],['bull_head',.5,'trophy'],['lion_head',.5,'trophy'],['horse_head',.5,'trophy'],['large_castle_door',2.1,'door'],['large_iron_gate',1.9,'door'],['old_bed_frame',.8,'wall'],['wicker_basket_01',.14,'floor'],['wooden_barrels_01',.8,'wall'],['caged_hanging_light',.6,'trophy'],['Lantern_01',.4,'floor']],
 hall:[['WoodenTable_01',.62,'floor'],['WoodenChair_01',1.15,'floor'],['wooden_stool_01',.42,'floor'],['stone_fire_pit',.35,'center']],
 wild:[['dead_tree_trunk',.32,'floor'],['dead_tree_trunk_02',.9,'floor'],['dead_quiver_trunk',1.9,'floor'],['tree_stump_01',.55,'floor'],['root_cluster_01',.9,'floor'],['single_root',.2,'floor'],['pine_roots',.15,'floor'],['namaqualand_boulder_02',.8,'wall']]};
function dressRoom(z,r){if(LOW)return;const A=ACTS[z.act]||{};const pools=A.outdoor?[DRESS.wild,DRESS.wild,DRESS.crypt]:[DRESS.crypt,DRESS.crypt,DRESS.hall,DRESS.wild];const n=r.circ?1:RI(2,4);
 for(let k=0;k<n;k++){const P0=pick(pools),[name,h,mode]=pick(P0);const g=new THREE.Group();
  if(mode==='center'){const p=randIn(z,r,2.5);if(!p)continue;g.position.set(p.x,0,p.z);placeGLB(g,name,{h});z.lights.push({x:p.x,y:.6,z:p.z,c:ACTS[z.act]?ACTS[z.act].flame||0xff8a3a:0xff8a3a,i:1.4,r:6,fl:1});z.emit.push({x:p.x,y:.35,z:p.z,k:'flame',c:hexArr(0xff8a3a),a:0});}
  else if(mode==='floor'){const p=randIn(z,r,1.6);if(!p)continue;g.position.set(p.x,0,p.z);placeGLB(g,name,{h,ry:R(0,6.28)});}
  else{const s=edgeSpot(z,r);if(!s)continue;const face=Math.atan2(-s.nx,-s.nz);
   if(mode==='trophy'){g.position.set(s.x+s.nx*.42,0,s.z+s.nz*.42);placeGLB(g,name,{h,y:.95,ry:face});}
   else if(mode==='door'){g.position.set(s.x+s.nx*.5,0,s.z+s.nz*.5);placeGLB(g,name,{h,ry:face});}
   else{g.position.set(s.x+s.nx*.12,0,s.z+s.nz*.12);placeGLB(g,name,{h,ry:face});}}
  z.group.add(g);}}
{const _dc=decorate;decorate=function(z){_dc(z);if(z.kind==='town'||LOW||SET.q==='low')return;try{z.rooms.forEach((r,i)=>{if(i===0&&!chance(.5))return;dressRoom(z,r);});spawnRats(z);}catch(e){console.warn(e);}};}
/* ---------- canlı fareler (ortam) ---------- */
const RATS=[];
function spawnRats(z){const n=RI(2,5);for(let i=0;i<n;i++){const r=pick(z.rooms);const p=randIn(z,r,1.2);if(!p)continue;const g=new THREE.Group();g.position.set(p.x,0,p.z);z.group.add(g);placeGLB(g,'street_rat',{h:.1});RATS.push({g,z,x:p.x,y:p.z,r,tx:p.x,ty:p.z,t:0,sp:R(2.5,4)});}}
XTICK.push(dt=>{for(let i=RATS.length-1;i>=0;i--){const a=RATS[i];if(a.z!==Z){if(!Z||Z.kind==='town'||a.z.dead)RATS.splice(i,1);continue;}a.t-=dt;const dp=Math.hypot(P.x-a.x,P.z-a.y);
  if(a.t<=0||dp<2.2){a.t=R(1,4);let tx=a.x,ty=a.y;for(let k=0;k<8;k++){const q=randIn(Z,a.r,1);if(!q)continue;if(dp<2.2&&Math.hypot(q.x-P.x,q.z-P.z)<dp+1)continue;tx=q.x;ty=q.z;break;}a.tx=tx;a.ty=ty;a.run=dp<2.2?1.8:1;}
  const dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy);if(d>.05){const s=Math.min(d,a.sp*(a.run||1)*dt);a.x+=dx/d*s;a.y+=dy/d*s;a.g.rotation.y=Math.atan2(dx,dy);a.g.position.y=Math.abs(Math.sin(performance.now()/40))*.015;}else a.g.position.y=0;a.g.position.x=a.x;a.g.position.z=a.y;}});
/* önceden ısıt: sık kullanılanları arka planda yükle */
setTimeout(()=>{if(LOW)return;['antique_estoc','wooden_handle_saber','Barrel_01','antique_ceramic_vase_01','wooden_crate_01','kite_shield','wooden_candlestick','street_rat'].forEach(n=>loadGLB(n).catch(()=>{}));},1500);
window.__as={loadGLB,GLBW,PBRT,RATS};
