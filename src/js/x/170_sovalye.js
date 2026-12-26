/* 170 · Blender kahramanları (Kül Şövalyesi, Zincir Bekçisi) GLB: Blender'da kurulan zırhlı model (assets/hero/sovalye.glb · MakeHuman CC0 gövde + elde modellenen zırh, tools/blender/sovalye.py).
   Oyuncunun prosedürel rig'i aynen çalışır (koşu, saldırı, pozlar); GLB iskeleti her karede rig gruplarını kemik kemik izler, prosedürel gövde gizlenir,
   silah ve kalkan GLB'nin eline/ön koluna taşınır. Tek çizim çağrısı (eski gövde ~17). Kapatma: SET.kg170=false */
const KG170={HK:1.17,URL:{sovalye:'assets/hero/sovalye.glb?v=8d8de3cc',bekci:'assets/hero/bekci.glb',rahip:'assets/hero/rahip.glb?v=b0415726',cadi:'assets/hero/cadi.glb?v=4f2c956e',avci:'assets/hero/avci.glb',arbalet:'assets/hero/arbalet.glb',rahibe:'assets/hero/rahibe.glb?v=ae6bbf7d',dansci:'assets/hero/dansci.glb'},C:{},
 MAP:{pelvis:'hips',spine_03:'chest',head:'head',upperarm_l:'armR',lowerarm_l:'elbowR',hand_l:'handR',upperarm_r:'armL',lowerarm_r:'elbowL',hand_r:'handL',thigh_l:'legR',calf_l:'kneeR',thigh_r:'legL',calf_r:'kneeL'},
 /* eşlenmeyen ara kemikler: iki eşli kemiğin dönüş farkı arasında pay (göğüs bükülmesi üç omura, baş dönüşü boyunla paylaşılır) */
 BLEND:{spine_01:['pelvis','spine_03',.34],spine_02:['pelvis','spine_03',.67],neck_01:['spine_03','head',.5]},
 LIMB:{upperarm_l:'lowerarm_l',lowerarm_l:'hand_l',upperarm_r:'lowerarm_r',lowerarm_r:'hand_r',thigh_l:'calf_l',calf_l:'foot_l',thigh_r:'calf_r',calf_r:'foot_r'},
 qb:new THREE.Quaternion(),q:new THREE.Quaternion(),q2:new THREE.Quaternion(),v:new THREE.Vector3(),v2:new THREE.Vector3(),wPos:new THREE.Vector3(),wScale:new THREE.Vector3(),inv:new THREE.Matrix4(),down:new THREE.Vector3(0,-1,0)};
/* yuva parçaları (GLB düğüm adları): taban gövde+tunik her zaman; zırh parçaları P.eq yuvası doluysa; basit çizme metal çizme yokken; silah-kalkan silah kuşanılınca */
const EQ170={kg_helm:'helm',kg_armor:'armor',kg_gloves:'gloves',kg_boots:'boots',kg_belt:'belt'};
function on170(){return !(typeof SET!=='undefined'&&SET.kg170===false)&&!!THREE.GLTFLoader;}
/* st: 1 iniyor · 2 hazır · 3 bu deneme düştü, 744 yeniden deniyor */
function load170(cls,cb){if(!KG170.URL[cls])return;const E=KG170.C[cls]||(KG170.C[cls]={g:null,st:0,cb:[]});if(E.g){if(cb)try{cb();}catch(e){console.warn('sovalye170',e);}return;}
 if(cb)E.cb.push(cb);const cancel=()=>{if(cb){const i=E.cb.indexOf(cb);if(i>=0)E.cb.splice(i,1);}};const L=glbLoader();if(!L)return cancel;if(!E.st)E.st=1;
 GORSEL744.iste('kahraman:'+cls,(tm,no)=>L.load(GORSEL744.yol(KG170.URL[cls]),g=>{try{tune170(g.scene,cls);tm(g);}catch(e){no(e);}},null,no),E.bag?null:(E.bag=g=>{E.g=g;E.st=2;const c=E.cb;E.cb=[];c.forEach(f=>{try{f();}catch(e){console.warn('sovalye170',e);}});}),()=>{E.st=3;});return cancel;}
/* dış hat (17_gfx outline) ve hayalet izi (ghostOf) iskeletsiz kopya üretir → A-pozda gölge hayalet kalırdı: GLB'yi ikisinden de muaf tut */
{const _g=ghostOf;ghostOf=function(r){const K=r&&r.kg170;if(K)K.s.visible=false;try{return _g.apply(this,arguments);}finally{if(K)K.s.visible=true;}};}
/* Sınıf kenarı yalnız öne bakan yüzlerde; teğette kesilmeden söner.
   Ekipmanı belirginleştiren asıl ışık yüzey renginden gelir, tam ekran geçiş yok. */
const RIM170={sovalye:0xff8a3a,bekci:0x5fd8c8,rahip:0x7dffb0,cadi:0x7fb8ff,avci:0xb0ff80,arbalet:0xffc060,rahibe:0xc8a0ff,dansci:0xbfe8ff},RIMK170=.5,RIM170L=[];/* .55 → %40 kısık (.33) → netlik %50 artırıldı (.5, Emre 2026-12-11); oyunda (sınıf seçildi) ×1.1, ilah ×1.2 daha: rimm170 */
/* Koyu cüppe/elbise izometrik kamerada tek kara leke gibi okunuyordu (Emre: "tunik koyu"): yalnız kumaşın koyu tonları açılır, ten ve açık tonlar aynı kalır */
const LIFT170={cadi:.62};
const KAFES_TINT170={sovalye:0x815042,bekci:0x536451,cadi:0x536278,rahip:0x784e4b,avci:0x546858,arbalet:0x83644c,rahibe:0x806454,dansci:0x666474};
const STARTREAD170={value:0},DOLGU170={value:0};/* 1150: dövüşte yumuşak dolgu ışığı */
function rim170(sh){if(MOBILE&&this.userData.ashChest170)sh.uniforms.starterRead170=STARTREAD170;sh.uniforms.rimC170=this.userData.rim170;sh.uniforms.dolgu170=DOLGU170;sh.uniforms.kafesTint=this.userData.kafesTint;if(MOBILE){sh.uniforms.contrastRim610=contrastMobile610;sh.uniforms.contrastCloth610={value:/deri|acemi|kumaş|cloth|leather/i.test(this.name||"")?1:0};}
 // Uzun cüppelerde iç kıvrımlar siluet değil. Bel geçişi pozdan önce, sadece tepe başına.
 const hem=this.userData.robe170?'varying float vRobe170;':'';
 if(hem)sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\n'+hem)
  .replace('#include <begin_vertex>','#include <begin_vertex>\nvRobe170=smoothstep(1.08,1.20,position.y);');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 kafesTint;'+hem+(MOBILE?'uniform float contrastRim610; uniform float contrastCloth610;':'')+(MOBILE&&this.userData.ashChest170?'uniform float starterRead170;':''))
 .replace('#include <map_fragment>',`#include <map_fragment>
 #ifdef USE_MAP
 vec3 kC=diffuseColor.rgb;
 float kY=dot(kC,vec3(.2126,.7152,.0722));
 ${this.userData.ashStart170?'diffuseColor.rgb=mix(kC,vec3(kY)*vec3(.66,.76,.87),.94);':`
 float kCh=max(max(kC.r,kC.g),kC.b)-min(min(kC.r,kC.g),kC.b);
 bool kSkin=kC.r>kC.g*1.34&&kC.g>kC.b*1.1&&kY>.045&&kY<.64;
 float kBias=kSkin?0.0:clamp((kCh-.055)*.94,0.0,.28);
 diffuseColor.rgb=clamp(mix(vec3(kY),kC,kSkin?.995:.76)*(1.0-kBias*.23)+kafesTint*kBias*.8,0.0,1.0);${this.userData.lift170?`
 if(!kSkin){float kD=1.0-smoothstep(.035,.30,kY);diffuseColor.rgb=diffuseColor.rgb*(1.0+${this.userData.lift170.toFixed(2)}*kD)+vec3(.010,.017,.032)*kD;}`:''}`}
 #endif
 `)
 // Uzak izometrik planda dar metal parıltılarını genişlet; yakındaki ayrıntı kalsın.
 .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 float distance170=smoothstep(6.,14.,vViewPosition.z);
 roughnessFactor=max(roughnessFactor,.19+.19*distance170);
 `)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 ${MOBILE?'metalnessFactor=mix(metalnessFactor,min(metalnessFactor,.16),contrastRim610*contrastCloth610); roughnessFactor=mix(roughnessFactor,max(roughnessFactor,.91),contrastRim610*(1.0-smoothstep(.04,.43,metalnessFactor)));':''}
 #ifdef USE_NORMALMAP
 normal=normalize(mix(normal,geometryNormal,.32*distance170));
 #endif
 `)
 .replace('uniform vec3 emissive;','uniform vec3 emissive;\nuniform vec3 rimC170;uniform float dolgu170;')
 .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 {
  // Kameranın sol üstünden yumuşak dolgu; metal ve kumaşın albedosunu koru.
  float key170=max(0.0,dot(normal,vec3(-.48,.64,.60)));
  // Koyu, az ışık alan kıvrımlara yumuşak gök yansıması. Açık yüzeyleri ağartma.
  float shade170=1.-smoothstep(.0,.085,dot(diffuseColor.rgb,vec3(.213,.715,.072)));
  reflectedLight.indirectDiffuse+=diffuseColor.rgb*(.055+.29*key170)
   +vec3(.008,.009,.010)*shade170*(.22+.78*key170)
   +(diffuseColor.rgb*1.5+vec3(.034,.031,.028))*dolgu170*(.22+.95*key170);
  float nv170=dot(normalize(vNormal),normalize(vViewPosition));
  float edge170=smoothstep(0.,.08,nv170)*(1.-smoothstep(.08,.33,nv170));
  if(gl_FrontFacing)totalEmissiveRadiance+=rimC170*${hem?'vRobe170*':''}(.0*edge170);/* kenar parıltısı yerine mürekkep çizgisi: 708 */
  ${MOBILE?`
  // Metalness comes from the original material AND its metalness texture.
  // Cloth/skin stay matte; only a short upper edge on metal catches a warm neutral highlight.
  float rimMetal610=smoothstep(.32,.76,metalnessFactor);
  if(gl_FrontFacing)totalEmissiveRadiance+=vec3(.095,.084,.067)*contrastRim610*rimMetal610*edge170*(.08+.22*key170);
  `:''}${MOBILE&&this.userData.ashChest170?`
  float crease170=1.-smoothstep(.045,.27,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)));
  float fold170=.12+.88*smoothstep(.23,.82,key170);
  // Slate-enamel light on the cloth's raised planes, not metalness or the stage exposure.
  reflectedLight.directDiffuse*=mix(vec3(1.),vec3(.72,.91,1.07)*mix(.84,1.17,fold170),starterRead170);
  reflectedLight.indirectDiffuse+=vec3(.023,.043,.066)*crease170*fold170*starterRead170;
  if(gl_FrontFacing)totalEmissiveRadiance+=vec3(.063,.075,.092)*starterRead170*edge170*(.16+.84*key170);
  `:''}
 }
 `);}
function tune170(s,cls){const rc=new THREE.Color(RIM170[cls]||0xffffff).multiplyScalar(RIMK170*(KG170.rm||1));RIM170L.push({c:rc,h:RIM170[cls]||0xffffff});
 const tint=new THREE.Color(KAFES_TINT170[cls]||0x777777);const gray=(tint.r+tint.g+tint.b)/3;tint.r-=gray;tint.g-=gray;tint.b-=gray;
 // GLB'de aynı malzeme çizme ve zırhta da kullanılır. Yalnız tabanı ayır; dokular ortak.
 const robe=(cls==='rahip'||cls==='cadi'||cls==='rahibe')&&s.getObjectByName('kg_base');
 if(robe&&robe.isMesh&&robe.material){robe.material=robe.material.clone();robe.material.userData.robe170=true;if(LIFT170[cls])robe.material.userData.lift170=LIFT170[cls];}
 // Şövalyenin acemi kumaşı: atlas detayını koru, turuncuyu kül-griye çevir.
 // Paylaşılan yüz, metal ve sonradan giyilen zırh malzemelerine uygulanmaz.
 // Yalnız renk atlasında, ilk yüklemede. Pil ve düşük kalite aynı kalır.
 const an=LOW||mode132()==='pil'?1:Math.min(2,GFX10.an);
 const ash=new Map(),ashChest=MOBILE?new Map():ash;
 s.traverse(o=>{if(!o.isMesh||!o.material)return;
  if(cls==='sovalye'&&o.name.startsWith('kg_start_')){
   const src=o.material,chest=MOBILE&&o.name==='kg_start_armor',pool=chest?ashChest:ash;
   if(!pool.has(src)){
    const m=src.clone(),h=0x59636e,c=new THREE.Color(h).multiplyScalar(RIMK170*(KG170.rm||1));
    m.userData.ashStart170=true;if(chest)m.userData.ashChest170=true;m.userData.rim170={value:c};m.userData.kafesTint={value:tint};
    m.onBeforeCompile=rim170;m.customProgramCacheKey=()=>chest?'rim170-ash-starter-chest':'rim170-ash-starter';
    RIM170L.push({c,h});pool.set(src,m);
   }
   o.material=pool.get(src);
  }
  const m=o.material;
  if(m.map&&m.map.anisotropy<an)m.map.anisotropy=an;
  m.envMapIntensity=1.45;if(o.name.startsWith('kg_start_')){m.metalness=0;m.roughness=.94;}
  else if(m.metalnessMap){m.metalness=.86;m.roughness=.88;}
  else{m.metalness=.7;m.roughness=.95;}if(m.emissiveMap){m.emissive.setRGB(1,1,1);m.emissiveIntensity=.65;}
  if(!m.userData.rim170){m.userData.rim170={value:rc};m.userData.kafesTint={value:tint};m.onBeforeCompile=rim170;m.customProgramCacheKey=m.userData.robe170?(m.userData.lift170?()=>'rim170-kafes-robe-l'+m.userData.lift170:()=>'rim170-kafes-robe'):()=>'rim170-kafes';}m.needsUpdate=true;});}
function clone170(src){const c=src.clone(true),by={};c.traverse(o=>{if(o.isBone)by[o.name]=o;});
 c.traverse(o=>{if(o.isMesh){o.userData.ol=1;o.userData.h76=1;}if(o.isSkinnedMesh){const sk=o.skeleton;o.bind(new THREE.Skeleton(sk.bones.map(b=>by[b.name]),sk.boneInverses),o.bindMatrix);o.frustumCulled=false;o.castShadow=true;o.receiveShadow=true;}});return c;}
function att170(r,cls){const E=KG170.C[cls];if(!r||!r.root||!r.body||!r.hips||r.kg170||!E||!E.g)return;
 const s=clone170(E.g.scene);s.updateMatrixWorld(true);r.root.updateMatrixWorld(true);
 const keep=new Set();['weapon','weaponL10','shield','book2'].forEach(k=>{if(r[k])r[k].traverse(o=>keep.add(o));});
 /* prosedürel gövdenin boyu ve taban yüksekliği (silah/kalkan hariç) */
 let y0=1e9,y1=-1e9;const bb=new THREE.Box3();r.root.traverse(o=>{if(!o.isMesh||keep.has(o)||o.userData.sk17||!o.geometry)return;bb.setFromObject(o);if(bb.isEmpty())return;y0=Math.min(y0,bb.min.y);y1=Math.max(y1,bb.max.y);});
 const gb=new THREE.Box3().setFromObject(s),h=gb.max.y-gb.min.y,bw=r.body.getWorldPosition(new THREE.Vector3());
 const H=y1>y0?y1-y0:1.75;let sc=H/h*1.08;
 /* ölçek baş kemiğinden: şapka/sivri başlık gibi prosedürel ekler boyu şişirmesin (cadı 1.44 → 1.13) */
 {let hb=null;s.traverse(o=>{if(o.isBone&&o.name==='head')hb=o;});if(hb&&r.head&&y1>y0){const gh=hb.getWorldPosition(new THREE.Vector3()).y-gb.min.y,ph=r.head.getWorldPosition(new THREE.Vector3()).y-y0;if(gh>.5&&ph>.5)sc=ph/gh*KG170.HK;}}
 const ws=Math.max(1e-6,r.body.getWorldScale(new THREE.Vector3()).y);sc/=ws;s.scale.setScalar(sc);
 /* kemikler: ebeveyn önce; eşlenen kemik için sabit düzeltme C = (A-pozdan rig'in "aşağı sarkan" dinlenmesine dönüş) * dinlenme */
 const bones=[],idx=new Map(),W=new THREE.Vector3(),W2=new THREE.Vector3();s.updateMatrixWorld(true);const sInv=new THREE.Quaternion();s.getWorldQuaternion(sInv).invert();
 s.traverse(o=>{if(!o.isBone)return;const e={b:o,n:o.name,p:idx.has(o.parent)?idx.get(o.parent):-1,g:null,C:null,Ci:null,D:new THREE.Quaternion(),qa:null,bl:null,rest:o.quaternion.clone(),m:new THREE.Quaternion(),pm0:null};
  const qa=o.getWorldQuaternion(new THREE.Quaternion()).premultiply(sInv);
  if(e.p<0)e.pm0=o.parent.getWorldQuaternion(new THREE.Quaternion()).premultiply(sInv);
  const gk=KG170.MAP[o.name];if(gk&&r[gk]){e.g=r[gk];e.C=qa.clone();const ch=KG170.LIMB[o.name];if(ch){let cb=null;s.traverse(x=>{if(x.isBone&&x.name===ch)cb=x;});
   if(cb){o.getWorldPosition(W);cb.getWorldPosition(W2);W2.sub(W).normalize();e.C.premultiply(new THREE.Quaternion().setFromUnitVectors(W2,KG170.down));}}}
  e.qa=qa.clone();if(e.C)e.Ci=e.C.clone().invert();
  idx.set(o,bones.length);bones.push(e);});
 const byN={};bones.forEach(e=>byN[e.n]=e);
 bones.forEach(e=>{const b=KG170.BLEND[e.n];if(b&&byN[b[0]]&&byN[b[1]]&&byN[b[0]].g&&byN[b[1]].g)e.bl=[byN[b[0]],byN[b[1]],b[2]];});
 const B=n=>{let f=null;s.traverse(x=>{if(x.isBone&&x.name===n)f=x;});return f;};
 const src=new Set((r.s17||[]).map(x=>x.m)),hide=[];r.root.traverse(o=>{if((o.isMesh||o.isSkinnedMesh)&&!keep.has(o)&&!src.has(o)&&!o.userData.sk17&&o.visible&&(o.layers.mask&1))hide.push(o);});
 r.body.add(s);s.position.set(0,(y0-bw.y)/ws,0);s.updateMatrixWorld(true);
 /* yere basış: prosedürel diz grubunun taban noktası ↔ GLB ayak kemiğinin taban noktası (yerel ofset, dinlenmede ölçülür) */
 const sole=[];const g0=new THREE.Box3().setFromObject(s);
 [['kneeL','foot_r'],['kneeR','foot_l']].forEach(([kn,fb])=>{const K_=r[kn],F=B(fb);if(!K_||!F)return;const bx=new THREE.Box3();
  K_.traverse(o=>{if(o.isMesh&&o.geometry&&!o.userData.sk17&&!keep.has(o)){const b2=new THREE.Box3().setFromObject(o);if(!b2.isEmpty())bx.union(b2);}});if(bx.isEmpty())return;
  const pw=new THREE.Vector3((bx.min.x+bx.max.x)/2,bx.min.y,(bx.min.z+bx.max.z)/2),fw=F.getWorldPosition(new THREE.Vector3());fw.y=g0.min.y;
  sole.push({k:K_,kl:K_.worldToLocal(pw.clone()),f:F,fl:F.worldToLocal(fw.clone())});});
 r.kg170={s,bones,hide,keep,src,sole,y0:s.position.y,h0:r.hips.position.clone(),
  parts:(()=>{const o={};s.traverse(x=>{if(x.isMesh){let n=x.name,p=x;while(p&&!/^kg_/.test(n)){p=p.parent;n=p?p.name:'';}if(n)o[n]=x;}});return o;})(),wh:0,
  kafes:s.children.filter(o=>o.isMesh&&o.name.startsWith('kafes_')),
  ft:[B('foot_l'),B('foot_r')],pin:0,pv:new THREE.Vector3(),
  grip:{R:[r.armR,r.elbowR,r.handR,B('lowerarm_l'),B('hand_l'),B('middle_01_l'),B('index_02_l'),B('ring_02_l')],L:[r.armL,r.elbowL,r.handL,B('lowerarm_r'),B('hand_r'),B('middle_01_r'),B('index_02_r'),B('ring_02_r')]}};
 r.kg170.gp0=[r.elbowR,r.handR,r.elbowL,r.handL].filter(Boolean).map(o=>[o,o.position.clone()]);
 u170(r);}
/* prosedürel gövdeyi gizle (sonradan eklenen pelerin/tabard/imza parçaları dahil); silah, kalkan, GLB ve efektler kalır; sk17 kaynakları (katman 31) zaten çizilmez */
function rimm170(){
 if(MOBILE)STARTREAD170.value=typeof MODE!=='undefined'&&MODE==='play'&&typeof P!=='undefined'&&P?.cls==='sovalye'&&!P.dead&&!IN27.on&&!PRO10.on&&(Z?.kind==='town'||Z?.kind==='dungeon'&&!Z.world&&!Z.pvp&&!Z.rift)?1:0;
 const m=(typeof MODE!=='undefined'&&MODE!=='create'?1.1:1)*(typeof P!=='undefined'&&P&&P.ilah>0?1.2:1);if(m===KG170.rm)return;KG170.rm=m;for(const o of RIM170L)o.c.setHex(o.h).multiplyScalar(RIMK170*m);}
function hide170(o,K,r){const c=o.children;for(let i=0;i<c.length;i++){const x=c[i];if(x===K.s||x===r.weapon||x===r.shield||x===r.weaponL10||x===r.book2)continue;if((x.isMesh||x.isSkinnedMesh)&&x.visible&&(x.layers.mask&1))x.visible=false;/* sk17 kaynağı da: DEC17 değişen parçayı (168 diz/dirsek kapağı) katman 0'a geri alıyordu → GLB dizinde beyaz top */if(x.children.length)hide170(x,K,r);}}
// Karakter yaratma mankenini değil oyuna girerken görünen parçaları gemi de kullanır.
function look170(pt,kafes,E,display){
 for(const n in EQ170)if(pt[n])pt[n].visible=display||!!E[EQ170[n]];
 /* Önizleme boş, yeni oyun ise 1. seviye sıradan göğüslükle başlar. */
 if(pt.kg_start_armor){
  // Only 225's loaned chest and the ship's synthetic preview are starter clothes.
  // A real level-one drop can have a different fitted mesh.
  const a=E.armor,basic=!a||a.kmStarter225===1||(!a.kind&&!a.id&&a.il===1&&a.rar===0);
  pt.kg_start_armor.visible=!display&&basic;
  if(pt.kg_armor)pt.kg_armor.visible=display||!basic;}
 if(pt.kg_start_gloves)pt.kg_start_gloves.visible=!display&&!E.gloves;
 if(pt.kg_start_boots)pt.kg_start_boots.visible=!display&&!E.boots;
 if(pt.kg_shoes)pt.kg_shoes.visible=!display&&!E.boots;/* kg_start_boots yalnız baldır sargısı */
 for(const piece of kafes)piece.visible=display||!!pt.kg_armor?.visible;
}
function eq170(r,K){const E=(typeof P!=='undefined'&&P&&P.eq)||{};
 look170(K.parts,K.kafes,E,MODE==='create');
 /* Boş yuvada iki eli de gizle; yalnız burada gizlenen grupları geri aç. */
 const w=!!E.weapon;if(!w){if(r.weapon&&r.weapon.visible){r.weapon.visible=false;K.wh|=1;}if(r.shield&&r.shield.visible){r.shield.visible=false;K.wh|=2;}if(r.weaponL10&&r.weaponL10.visible){r.weaponL10.visible=false;K.wh|=4;}}
 else if(K.wh){if(K.wh&1&&r.weapon)r.weapon.visible=true;if(K.wh&2&&r.shield)r.shield.visible=true;if(K.wh&4&&r.weaponL10)r.weaponL10.visible=true;K.wh=0;}
 // R2 kitabı geç oluşur; yalnız asa/değnek eldeyken görünür, çift elde kalmaz.
 if(r.book2)r.book2.visible=w&&(r.wm10==='staff'||r.wm10==='wand')&&!!r.weapon?.visible&&r.weapon.parent===r.handR;
}
function u170(r){const K=r.kg170;if(!K||!K.s.parent)return;const T=KG170,qb=T.qb,q=T.q,v=T.v,v2=T.v2;
 hide170(r.root,K,r);eq170(r,K);
 // Get the procedural world pose once. World getters would revisit every bone's ancestors.
 r.root.updateWorldMatrix(true,true);r.body.matrixWorld.decompose(T.wPos,qb,T.wScale);qb.normalize().invert();
 const bodyScale=Math.max(1e-6,T.wScale.y),bm=r.body.matrixWorld.elements;
 K.s.position.set(r.hips.position.x-K.h0.x,K.y0+r.hips.position.y-K.h0.y,r.hips.position.z-K.h0.z);
 const L=K.bones;
 for(let i=0;i<L.length;i++){const e=L[i];if(e.g){e.g.matrixWorld.decompose(T.wPos,q,T.wScale);e.m.copy(qb).multiply(q.normalize()).multiply(e.C).normalize();e.D.copy(e.m).multiply(e.Ci);}}
 for(let i=0;i<L.length;i++){const e=L[i],pm=e.p<0?e.pm0:L[e.p].m;
  if(e.g)e.b.quaternion.copy(pm).invert().multiply(e.m);
  else if(e.bl){T.q2.slerpQuaternions(e.bl[0].D,e.bl[1].D,e.bl[2]);e.m.copy(T.q2).multiply(e.qa);e.b.quaternion.copy(pm).invert().multiply(e.m);}
  else{e.b.quaternion.copy(e.rest);e.m.copy(pm).multiply(e.rest);}e.b.quaternion.normalize();}
 if(typeof applyCreator173==='function'&&applyCreator173(r,K)){K.s.updateMatrixWorld(true);return;}
 const body180=typeof applyBody180==='function'&&applyBody180(r,K);
 if(!body180&&typeof apply173==='function')apply173(r,K);
 K.s.updateMatrixWorld(true);
 /* duruşta ayaklar yerde sabit: ağırlık aktarımı (kalça ~5 cm kayma + eğim) prosedürel bacak boyuna göre; daha uzun GLB bacağında ayak kayıyordu.
    boşta iken iki ayağın ortası yaw düzleminde kökün altına çekilir (gövde salınır, ayak kımıldamaz; dönüşte eksen de ayak ortası) */
 let shiftY=0,shifted=false;
 {const me=typeof P!=='undefined'&&P&&P.rig===r,st=r.st12,idle=me&&st&&st.lsp<.15&&!P.act&&!(P.roll>0)&&!P.jump&&!P.dead&&!P.riding&&!r.roll10;
  K.pin+=((idle?1:0)-K.pin)*.12;/* ağırlık aktarımı GLB'de yarı genlik */
  if(st&&st.w>.55)st.w=.55;else if(st&&st.w<-.55)st.w=-.55;
  const f0=K.ft[0],f1=K.ft[1],yaw=r.yaw.matrixWorld;
  if(K.pin>.01&&f0&&f1){
   v.setFromMatrixPosition(f0.matrixWorld);v2.setFromMatrixPosition(f1.matrixWorld);v.add(v2).multiplyScalar(.5);
   v.applyMatrix4(T.inv.copy(yaw).invert());v.y=0;
   v.multiplyScalar(-K.pin).applyMatrix4(yaw).sub(v2.setFromMatrixPosition(yaw));
   v.applyQuaternion(qb).divideScalar(bodyScale);
   K.s.position.x+=v.x;K.s.position.z+=v.z;
   // The pending local X/Z translation can contribute to world Y under a pitched body.
   shiftY=bm[1]*v.x+bm[9]*v.z;shifted=true;
  }}
 /* Birleşik kök düzeltmesi: önceki X/Z kaymasının Y bileşeni hesaba katılır.
    Tek bir GLB yayılımı yeter; temas ve tutuş kemikleri yine güncel matrisi okur. */
 if(K.sole.length){let pa=1e9,ga=1e9;for(const o of K.sole){
  v.copy(o.kl).applyMatrix4(o.k.matrixWorld);if(v.y<pa)pa=v.y;
  v2.copy(o.fl).applyMatrix4(o.f.matrixWorld);if(v2.y<ga)ga=v2.y;
 }
  const dy=(pa-ga-shiftY)/bodyScale;if(Math.abs(dy)>1e-4&&Math.abs(dy)<.6){K.s.position.y+=dy;shifted=true;}}
 if(shifted)K.s.updateMatrixWorld(true);
 if(typeof applyStance180==='function')applyStance180(r,K);
 /* silah eli ve kalkan kolu GLB'ye otursun: dirsek grubu GLB dirseğine, el grubu avuç ortasına */
 for(const k in K.grip){const[a,el,hd,lb,hb,mb,index,ring]=K.grip[k];if(!a||!el||!hd||!lb||!hb)continue;
  v.setFromMatrixPosition(lb.matrixWorld).applyMatrix4(T.inv.copy(a.matrixWorld).invert());
  el.position.copy(v);el.updateWorldMatrix(false,false);
  v.setFromMatrixPosition(hb.matrixWorld);if(mb){v2.setFromMatrixPosition(mb.matrixWorld);v.lerp(v2,.55);}
  /* Kapalı elde avuç eksenini parmak kıvrımına yaklaştır. Eksik parmak
     kemiklerinde eski bağlantı kalır. Her iki elde aynı yerel oran. */
  if(index&&ring){v2.setFromMatrixPosition(index.matrixWorld);v.lerp(v2,1/7);v2.setFromMatrixPosition(ring.matrixWorld);v.lerp(v2,1/8);}
  hd.position.copy(v.applyMatrix4(T.inv.copy(el.matrixWorld).invert()));hd.updateWorldMatrix(false,true);}}
/* 744 · GLB gelene kadar eski prosedürel gövde hiç görünmez: kısa bekleyişte boş, .35 sn'den sonra kül silueti durur.
   İndirme düşerse yeniden denenir; süre dolunca eski gövdeye dönülmez. */
function wait170(r){const W=r.kgw;if(!W)return;r.root.traverse(o=>{if((o.isMesh||o.isSkinnedMesh)&&o.visible&&!o.userData.g744){o.visible=false;W.push(o);}});
 if(!r.kgs&&performance.now()-r.kgt>350){r.kgs=GORSEL744.figur();(r.yaw||r.root).add(r.kgs);}}
function dropSil170(r){if(r?.kgs){r.kgs.removeFromParent();r.kgs.material.dispose();r.kgs=null;}}
function unwait170(r){const W=r&&r.kgw;if(!W)return;r.kgw=null;dropSil170(r);for(const o of W)o.visible=true;}
function bekle170(r,c){r.kgc=c;r.kgw=[];r.kgt=performance.now();wait170(r);}
/* gövdeyi tak; takılamazsa eski gövde yerine siluete dön */
function tak170(r,c){unwait170(r);try{att170(r,c);}catch(e){console.warn('sovalye170',e);}if(!r.kg170){r.kgw=[];r.kgt=-1e9;wait170(r);}}
{const _bp=buildPlayerRig;buildPlayerRig=function(){const out=_bp.apply(this,arguments);try{const c=P&&P.cls;if(P&&P.rig&&KG170.URL[c]&&on170()){const r=P.rig;bekle170(r,c);
 hazirla183(c);
 r.kgWaitCancel?.();r.kgWaitCancel=load170(c,()=>hazirla183(c,()=>{if(P&&P.rig===r&&P.cls===c&&!r.kg170)tak170(r,c);}));}}catch(e){console.warn('sovalye170',e);}return out;};}
{const _dr=disposeRig;disposeRig=function(r){try{if(r){r.kgWaitCancel?.();r.kgWaitCancel=null;dropSil170(r);r.kgw=null;if(r.kg170&&r.kg170.s.parent)r.kg170.s.parent.remove(r.kg170.s);}}catch(e){}return _dr.apply(this,arguments);};}
{const _r=renderer.render;renderer.render=function(sc,cam){
 // Composer bloom/CAS quads and the separate ship scene do not draw this rig.
 // Keep alternate cameras that explicitly draw the game scene (showroom, capture).
 if(sc!==scene)return _r.apply(this,arguments);
 try{const r=P&&P.rig;if(r&&r.kgw){wait170(r);
  if(performance.now()-r.kgt>14000){load170(r.kgc);if(MODE==='play'&&!r.kgWaitNote){r.kgWaitNote=true;msg(LANG12==='en'?'Your character model is still downloading. An ash silhouette stands in until it arrives.':'Karakter modeli hâlâ iniyor. Gelene kadar yerinde kül silueti durur.');}}}
 if(r&&r.kg170){rimm170();u170(r);}TRACE271.frame(r,last);}catch(e){if(!KG170.err){KG170.err=1;console.warn('sovalye170',e);}}
 /* tutuş (dirsek/el grubunu GLB kemiğine taşıma) yalnız çizim süresince: kalıcı kalınca bir sonraki karede IK (grip15 ağır silah, ik10) GLB'nin kol boyuyla
    çözüyordu; vuruşta kol donup kalabiliyordu (ölçüm: kol −0.16'da sabit, dirsek −2.21 bükük; prosedürelde −1.85 → +0.83 savrulur). Çizimden sonra asıl konum */
 try{return _r.apply(this,arguments);}finally{const K=P&&P.rig&&P.rig.kg170;if(K?.drawBlade279){K.drawBlade279.quaternion.copy(K.original279);K.drawBlade279=null;}if(K&&K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);}};}
/* No default class GLB on the title or class picker: requested only by gameplay,
   the cinematic or the dedicated workshop. */
/* A managed hero never attaches the unrelated legacy KayKit player model as
   an intermediate stage. A pending or failed GLB shows the 744 silhouette. */
{const _gm=gmPlayer;gmPlayer=function(){const r=P?.rig;if(r&&(r.kgc||r.kg170))return;return _gm.apply(this,arguments);};}
