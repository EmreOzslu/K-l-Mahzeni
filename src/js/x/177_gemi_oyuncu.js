/* 177 · Açılış oyuncuları: seçilen sınıfın önbellekteki KG170 GLB'si + MakeHuman tabanlı Thyra.
   Yalnız klon iskeletler/özel malzemeler değişir; oyun ağı, sınıf dokuları ve orijinal rig değişmez. */
function makeShipActors177({heroClass,player,reducedMotion=false,seats=[]}={}){
 const T=THREE,hero=new T.Group(),thyra=new T.Group();
 hero.name='Ship Hero';thyra.name='Thyra · Harbour Guide';
 const ownedMaterials=new Set(),ownedGeometries=new Set(),skeletons=new Set();
 const M=m=>(ownedMaterials.add(m),m),G=g=>(ownedGeometries.add(g),g);
 const C=h=>new T.Color().setHex(h).convertSRGBToLinear();
 const cloth=M(new T.MeshStandardMaterial({color:C(0x783927),roughness:.92,side:T.DoubleSide}));
 const hem=M(new T.MeshStandardMaterial({color:C(0xa57445),roughness:.83,side:T.DoubleSide}));
 const brass=M(new T.MeshStandardMaterial({color:C(0xc19a63),roughness:.56,metalness:.48}));
 const leather=M(new T.MeshStandardMaterial({color:C(0x654733),roughness:.89}));
 const lanternGlass=M(new T.MeshStandardMaterial({color:C(0xf0a55d),emissive:C(0xff9b4f),emissiveIntensity:1.4,roughness:.53}));
 const clamp=n=>Math.max(0,Math.min(1,n)),smooth=n=>{n=clamp(n);return n*n*(3-2*n);};
 const presets={sovalye:1.81,bekci:1.87,arbalet:1.72,cadi:1.72,avci:1.81,dansci:1.74,rahip:1.81,rahibe:1.73};
 const bbox=new T.Box3(),q=new T.Quaternion(),q2=new T.Quaternion(),dir=new T.Vector3(),src=new T.Vector3(),eul=new T.Euler();
 let closed=false,H=null,W=null,lastShot=-2,jawSmooth=0,roundSmooth=0,lastTime=0,voiceLevel=0;
 const preview=player?.cls===heroClass?player.rig?.kg170?.s:null;
 const parts=new Map();
 if(preview)preview.traverse(o=>{if(o.isMesh)parts.set(o.name,o.visible);});
 function obtain(key){
  if(typeof KG170==='undefined'||!KG170.URL[key])return Promise.resolve(null);
  const old=KG170.C[key];if(old?.g)return Promise.resolve(old.g.scene);
  if(old?.st===3||typeof glbLoader!=='function'||!glbLoader())return Promise.resolve(null);
  return new Promise(resolve=>{
   const timer=setTimeout(()=>resolve(KG170.C[key]?.g?.scene||null),8500);
   load170(key,()=>{clearTimeout(timer);resolve(KG170.C[key]?.g?.scene||null);});
  });
 }
 function skinCopy(old,guide,baseGuide){
  const m=M(old.clone());
  if(m.isMeshStandardMaterial){
   m.roughness=Math.min(1,(m.roughness||.9)+.05);
   m.metalness=Math.min(m.metalness??.1,guide?.18:.48);
   if(m.normalScale)m.normalScale.multiplyScalar(guide?.86:.94);
   if(guide&&m.emissive)m.emissive.setRGB(0,0,0);
   else if(m.emissiveIntensity)m.emissiveIntensity=Math.min(1.4,m.emissiveIntensity);
  }
  // Material.clone, onBeforeCompile ile önbellek anahtarını taşımaz; kırık gri
  // kumaşın turuncuya dönmesini ve üniforma değerlerinin düz nesne olmasını önle.
  if(!guide&&old.userData.rim170){
   m.userData.rim170=old.userData.rim170;m.userData.kafesTint=old.userData.kafesTint;
   m.onBeforeCompile=old.onBeforeCompile;m.customProgramCacheKey=old.customProgramCacheKey;
  }
  if(baseGuide){
   // Remap only the woven dress blues (not skin, eyes, or braid) to oilcloth teal.
   m.onBeforeCompile=sh=>{
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 kmGuide;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nkmGuide=position;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 kmGuide;')
      .replace('#include <map_fragment>',`#include <map_fragment>
       vec3 k=diffuseColor.rgb; float l=dot(k,vec3(.21,.72,.07));
       float y=kmGuide.y, x=abs(kmGuide.x), z=kmGuide.z;
       float skinHue=smoothstep(.018,.10,k.r-k.b)*smoothstep(.14,.38,k.r);
       float faceZone=smoothstep(1.416,1.468,y)*(1.-smoothstep(1.679,1.704,y))*smoothstep(-.033,.057,z);
       float armZone=smoothstep(.23,.28,x)*smoothstep(.95,1.005,y)*(1.-smoothstep(1.21,1.29,y));
       float central=(1.-smoothstep(.055,.084,x))*smoothstep(.059,.092,z);
       float pale=faceZone*max(central,skinHue*.65)+armZone*smoothstep(.012,.066,k.r-k.b)*.84;
       float detail=1.-smoothstep(.007,.018,abs(y-1.615));
       detail*=smoothstep(.010,.019,x)*(1.-smoothstep(.040,.058,x))*smoothstep(.095,.12,z);
       float lips=(1.-smoothstep(.0035,.014,abs(y-1.552)))*(1.-smoothstep(.02,.033,x))*smoothstep(.12,.137,z);
       float grain=sin(kmGuide.x*1650.+sin(y*1880.)*.65)*sin(y*1380.);
       vec3 skin=vec3(.248,.134,.091)*(1.+.24*(l-.20)+.015*grain);skin=mix(skin,vec3(.246,.092,.065),lips*.43);
       float clothHue=smoothstep(-.045,.012,k.b-k.r)*smoothstep(.012,.05,l);
       float torsoFabric=(1.-smoothstep(.22,.30,x))*smoothstep(.92,.99,y)*(1.-smoothstep(1.40,1.47,y));
       float skirtFabric=(1.-smoothstep(.865,.91,y))*smoothstep(.35,.47,y)*(1.-smoothstep(.23,.28,x));
       float fabric=max(max(torsoFabric,skirtFabric),clothHue*(1.-smoothstep(1.414,1.485,y)))*(1.-.89*pale);
       vec3 teal=vec3(.035,.065,.061)*(1.+(l-.075)*1.20+grain*.12);
       diffuseColor.rgb=mix(mix(k,teal,fabric*.91),skin,min(1.,pale)*(.92-.51*detail));
      `)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
       roughnessFactor=mix(roughnessFactor,.79,min(1.,pale)*.82);
      `)
      .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
       metalnessFactor*=1.-min(1.,pale);
      `)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
       float guideSkin=smoothstep(1.445,1.51,kmGuide.y)*smoothstep(.025,.082,kmGuide.z);
       normal=normalize(mix(normal,geometryNormal,guideSkin*.74));
      `);
   };
   m.customProgramCacheKey=()=>'thyra-guide-oilcloth-177';
  }
  return m;
 }
 function actor(source,where,role,key){
  if(!source||closed)return null;
  const copy=clone170(source),cachedMat=new Map(),bones={},rest={};
  const guide=role==='guide';where.add(copy);
  const allowedGuide=new Set(['kg_base','kg_boots','kg_gloves']);
  // Portre seçimi sırasında rig yok. startGame daha sonra sıradan 1. seviye
  // göğüslük verir. Burada eşya üretmeden, kol ve ayaktaki başlangıç katmanlarını da seç.
  if(!guide&&(!preview||role==='passenger')){
   const pt={},kafes=[];
   // 686'nın yeni bedeni yalnız oyuncunundur; yolcular eski gövdeyle kalır
   copy.traverse(o=>{if(o.isMesh){if(role==='passenger'){if(o.name.startsWith('yg_')){o.visible=false;return;}o.layers.enable(0);}pt[o.name]=o;if(o.name.startsWith('kafes_'))kafes.push(o);}});
   look170(pt,kafes,{armor:{il:1,rar:0}},false);
  }
  copy.traverse(o=>{
   if(o.isBone){bones[o.name]=o;rest[o.name]=o.quaternion.clone();return;}
   if(!o.isMesh)return;
   if(o.skeleton)skeletons.add(o.skeleton);
   if(guide){o.visible=allowedGuide.has(o.name);o.layers.enable(0);}/* 686 eski tabanı katmandan çıkarır; Thyra onu giyer */
   else if(role==='hero'&&parts.has(o.name))o.visible=parts.get(o.name);

   if(!o.visible)return;
   const src=o.material,baseGuide=guide&&o.name==='kg_base';
   const assign=z=>{
    let entry=cachedMat.get(z);if(!entry){entry={};cachedMat.set(z,entry);}
    const slot=baseGuide?'base':guide?'common':o.name;
    if(entry[slot])return entry[slot];
    const m=entry[slot]=skinCopy(z,guide,baseGuide);
    if(!guide&&m.color){
     if(slot.startsWith('kg_start_')||slot==='kg_shoes'){
      m.emissive?.setHex(0);m.metalness=0;
      m.onBeforeCompile=sh=>{
       sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
        #ifdef USE_MAP
         vec3 dye=texture2D(map,vUv).rgb;
         float weave=dot(dye,vec3(.2126,.7152,.0722));
         diffuseColor.rgb*=.15+1.7*weave;
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.20,.085),smoothstep(.52,.85,weave)*.66);
        #endif`);
      };
      m.customProgramCacheKey=()=>'voyage-dyed-wool-526';
     }
     if(slot==='kg_start_armor')m.color.multiply(C(0x597998));
     if(slot==='kg_start_gloves'||slot==='kg_shoes')m.color.multiply(C(0x704932));
     if(slot==='kg_start_boots')m.color.multiply(C(0x98866a));
     if(slot==='kg_base'){
      // Tezgahta boyanmış kumaş, yüz atlasının rengini değiştirme.
      m.onBeforeCompile=sh=>{
       sh.vertexShader='varying float cloth526;\n'+sh.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\ncloth526=1.-smoothstep(1.38,1.47,position.y);');
       sh.fragmentShader='varying float cloth526;\n'+sh.fragmentShader.replace('#include <map_fragment>',
        '#include <map_fragment>\ndiffuseColor.rgb*=mix(vec3(1.),vec3(.19,.26,.34),cloth526);');
      };
      m.customProgramCacheKey=()=>'ship-linen-526';
     }
    }
    return m;
   };
   o.material=Array.isArray(src)?src.map(assign):assign(src);o.castShadow=false;
  });
  const base=copy.getObjectByName('kg_base');
  const baseGeo=base?.geometry;if(baseGeo)baseGeo.computeBoundingBox();
  if(baseGeo?.boundingBox)bbox.copy(baseGeo.boundingBox);else bbox.setFromObject(copy);
  const size=bbox.max.y-bbox.min.y,k=(presets[key]||1.76)/Math.max(1.2,size);
  copy.scale.multiplyScalar(k);copy.position.y-=bbox.min.y*k;
  const data={copy,baseY:copy.position.y,bones,rest,base,guide,armSign:1};
  copy.updateMatrixWorld(true);
  if(bones.upperarm_l&&bones.upperarm_r){
   const lx=bones.upperarm_l.getWorldPosition(new T.Vector3()).x,rx=bones.upperarm_r.getWorldPosition(new T.Vector3()).x;
   data.armSign=lx>=rx?1:-1;
  }
  // Bağ pozunda her kemiğin eksenlerini model uzayına taşı.
  const bind=data.bind={},root=copy.getWorldQuaternion(new T.Quaternion()).invert();
  for(const n in bones)bind[n]=bones[n].getWorldQuaternion(new T.Quaternion()).premultiply(root);
  data.axes={};data.reset=[];
  data.forward=new T.Vector3(0,0,1).applyQuaternion(bind.head.clone().invert());
  return data;
 }
 function aim(a,n,next,x,y,z){
  const b=a.bones[n],c=a.bones[next],r=a.rest[n];if(!b||!c||!r)return;
  a.copy.getWorldQuaternion(q2);
  dir.set(x,y,z).normalize().applyQuaternion(q2);
  b.parent.getWorldQuaternion(q);dir.applyQuaternion(q.invert());
  src.copy(c.position).normalize().applyQuaternion(r);
  b.quaternion.multiplyQuaternions(q.setFromUnitVectors(src,dir),r);
  b.updateWorldMatrix(false,true);
 }
 function restTurn(a,name,x,y,z){
  const b=a.bones[name];if(!b)return;
  b.quaternion.copy(a.rest[name]).multiply(q.setFromEuler(eul.set(x,y,z,'YXZ')));
  b.updateWorldMatrix(false,true);
 }
 function props(a){
  const head=a.bones.head,neck=a.bones.neck_01,hand=a.bones.hand_r;
  if(!head||!neck||!hand)return;
  function attach(bone,g,v){
   const at=new T.Group();a.copy.add(at);at.position.copy(v);at.updateWorldMatrix(true,true);bone.attach(at);at.add(g);return at;
  }
  function shell(rows,segments,material,noise=0){
   const verts=[],inds=[];
   for(let r=0;r<rows.length;r++){
    const [y,x,w,d,c]=rows[r];
    for(let j=0;j<=segments;j++){
     const t=j/segments*Math.PI*2,h=Math.cos(t*5+r*.71)*noise;
     verts.push(x+Math.sin(t)*(w+h),y+Math.cos(t*3+r*.6)*noise,.0+c+Math.cos(t)*(d+h));
     if(j&&r){const a=r*(segments+1)+j,b=a-segments-1;inds.push(a-1,a,b-1,a,b,b-1);}
    }
   }
   const g=G(new T.BufferGeometry());g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(inds);g.computeVertexNormals();
   return new T.Mesh(g,material);
  }
  const neckwear=new T.Group();
  neckwear.add(shell([[-.053,0,.064,.060,-.003],[-.034,.004,.071,.067,0],[-.010,0,.061,.060,.001],[.018,-.004,.056,.052,.002]],38,cloth,.0024));
  neckwear.add(shell([[-.036,.003,.073,.067,0],[-.031,.003,.073,.068,0]],38,hem,.0024));
  const scarf=new T.CatmullRomCurve3([new T.Vector3(-.043,-.023,.059),new T.Vector3(-.023,-.056,.070),new T.Vector3(-.038,-.107,.123),new T.Vector3(-.077,-.162,.151)]);
  const vs=[],is=[];
  for(let i=0;i<=20;i++){
   const m=i/20,p=scarf.getPoint(m);
   for(let j=0;j<=6;j++){const w=j/6-.5;vs.push(p.x+w*.055*(1-.3*m),p.y+Math.sin(w*3)*w*.017*m,p.z+Math.sin(w*11+m*4)*.0036);
    if(i&&j){const k=i*7+j;is.push(k-1,k,k-8,k,k-7,k-8);}}
  }
  const sg=G(new T.BufferGeometry());sg.setAttribute('position',new T.Float32BufferAttribute(vs,3));sg.setIndex(is);sg.computeVertexNormals();neckwear.add(new T.Mesh(sg,cloth));
  attach(neck,neckwear,new T.Vector3(0,1.451,.046));
  const lamp=new T.Group();
  const beam=(x,y,z,sx,sy,sz,m)=>{const o=new T.Mesh(G(new T.BoxGeometry(sx,sy,sz)),m);o.position.set(x,y,z);lamp.add(o);return o;};
  const shellG=G(new T.CylinderGeometry(.051,.061,.016,7)),top=new T.Mesh(shellG,brass),base=new T.Mesh(shellG,brass);
  top.position.y=-.046;base.position.y=-.180;lamp.add(top,base);
  const ring=new T.Mesh(G(new T.TorusGeometry(.023,.0032,6,19)),brass);ring.position.y=-.026;lamp.add(ring);
  const g=new T.Mesh(G(new T.CylinderGeometry(.041,.049,.125,7)),lanternGlass);g.position.y=-.114;lamp.add(g);
  for(let k=0;k<7;k++){const v=k/7*Math.PI*2;beam(Math.sin(v)*.045,-.114,Math.cos(v)*.045,.004,.121,.006,brass);}
  beam(0,-.190,0,.047,.009,.046,leather);
  // Once wrist tracks, preserve hanging direction via inverse wrist orientation.
  hand.add(lamp);lamp.position.set(0,.043,.014);a.lamp=lamp;
  const earringGeo=G(new T.TorusGeometry(.008,.00165,6,13));
  for(const d of [-1,1]){
   const ring=new T.Mesh(earringGeo,brass);ring.rotation.y=d*.77;
   attach(head,ring,new T.Vector3(d*.078,1.563,.041));
  }
 }
 function face(a){
  const mesh=a.base;if(!mesh)return;
  const g=G(mesh.geometry.clone()),attr=g.attributes.position;
  const names=['jawOpen','lipRound','listeningBrow','blinkL','blinkR','focusShift','lipSpread'],axes=names.map(()=>new Float32Array(attr.count*3));
  const window=(d,w)=>1-smooth(Math.abs(d)/w);
  for(let i=0;i<attr.count;i++){
   const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i),i3=i*3;
   const front=smooth((z-.097)/.039);
   if(!front||y<1.498||y>1.675||Math.abs(x)>.079)continue;
   const lips=window(x,.035)*window(y-1.553,.016)*front;
   const jaw=(1-smooth((Math.abs(x)-.020)/.056))*smooth((y-1.495)/.033)*
        (1-smooth((y-1.546)/.008))*front;
   axes[0][i3+1]=-(jaw*.012+lips*.006*(1-smooth((y-1.551)/.007)));
   axes[0][i3+2]=-.004*jaw;
   axes[1][i3]=-.40*x*lips;axes[1][i3+2]=.0042*lips;
   const eyes=window(Math.abs(x)-.035,.032)*front;
   const brow=eyes*window(y-1.628,.024);
   axes[2][i3+1]=.0046*brow*(x>0?1:.67);
   const lid=eyes*window(y-1.612,.014),j=x>0?3:4;
   axes[j][i3+1]=(-Math.max(0,y-1.606)*1.04+Math.max(0,1.604-y)*.33)*lid;
   const eyeCore=window(Math.abs(x)-.034,.014)*window(y-1.612,.008)*smooth((z-.108)/.024);
   axes[5][i3]=.0037*eyeCore;
   axes[6][i3]=x*.14*lips;axes[6][i3+1]=Math.min(0,y-1.553)*.16*lips;
  }
  g.morphTargetsRelative=true;g.morphAttributes.position=axes.map((ab,i)=>{const b=new T.BufferAttribute(ab,3);b.name=names[i];return b;});
  mesh.geometry=g;mesh.updateMorphTargets();a.face=mesh.morphTargetInfluences;
 }
 const shown=(a,yes)=>{if(a)a.copy.visible=yes;};
 const foil=new T.Vector3(), breathPulse=(p,a,m,b)=>smooth((p-a)/Math.max(.001,m-a))*(1-smooth((p-m)/Math.max(.001,b-m)));
 const blinkAt=(t,x)=>breathPulse(t,x-.066,x,x+.112);
 // Göz kırpmaları kesime göre yazıldı; bakış kararından sonra, vurgudan önce.
 const blinkPlan=[[1.1,3.8],[.81,4.18,6.42],[2.4,5.12],[2.29,6.71],[1.63,5.6,8.68],[3.91,7.54],[2.03,7.81],[2.91,8.61],[1.90,6.83],[.72,5.84],[2.65,8.23],[4.27,7.92],[1.76,5.87]];
 function eyeToward(a,target){
  if(!target)return 0;
  target.getWorldPosition(foil);a.copy.worldToLocal(foil);
  return Math.max(-1,Math.min(1,foil.x/Math.max(.25,Math.hypot(foil.x,foil.z)*.63)));
 }
 // ACCAD Open Motion Project, The Ohio State University · CC BY 3.0
 // https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
 // https://creativecommons.org/licenses/by/3.0/ · 419 uyarlaması, kök izi alınmaz.
 const takes=new Map(),crew=[],extras=new T.Group();
 extras.name='Yolcular';
 const stop=new AbortController();
 if(!reducedMotion&&typeof fetch==='function')for(const packId of ['p10','p11','p12'])fetch('assets/hareket/talim416/'+packId+'.json',{signal:stop.signal})
 .then(r=>r.ok?r.json():null).then(pack=>{
  if(closed||pack?.id!=='sovalye'||pack.v!==1)return;
  for(const {id,kemik,clip:c} of pack.items){
   if(!/^accad419_(a3|a4|a7|b1|b2|b4|b5|b9|b16|b20|b22|b25)$/.test(id)||!Number.isInteger(c.n)||c.n<2||c.n>256)continue;
   const tracks=[];
   for(const [i,w,str] of c.t){
    const name=kemik[i];
    if(w!==4||!(/^(spine_0[123]|neck_01|head|clavicle_[lr]|upperarm_[lr]|lowerarm_[lr]|thigh_[lr]|calf_[lr]|foot_[lr])$/.test(name))||str.length!==4*Math.ceil(c.n*8/3))continue;
    const raw=atob(str),a=new Int16Array(c.n*4);
    if(raw.length!==a.length*2)continue;
    for(let j=0;j<a.length;j++)a[j]=raw.charCodeAt(2*j)|(raw.charCodeAt(2*j+1)<<8);
    tracks.push({name,a,arm:/^(clavicle|upperarm|lowerarm)/.test(name),leg:/^(thigh|calf|foot)/.test(name),face:name==='neck_01'||name==='head'});
   }
   takes.set(id.slice(9),{n:c.n,tracks});
  }
  extras.userData.takes=takes.size;
 }).catch(()=>{}); // Hareket paketi yokken sahnenin kendi pozları sürer.
 // Aynı iskelet başka sınıfta farklı dinlenme açılarına sahip.
 // ACCAD kayıtları Şövalye iskeletinde. Dönüş farkını hedef kemiğin
 // eksenlerine çevir. Her kare ilk pozdan başlar, önceki örneği toplamaz.
 const performers=[],deltaQ=new T.Quaternion(),turn=new T.Quaternion();
 function bindMotion(a,base){
  if(!a)return;
  for(const n in a.bones){
   if(!base.bind[n]||!(/^(spine_|neck_|head|clavicle_|upperarm_|lowerarm_|thigh_|calf_|foot_)/.test(n)))continue;
   const to=a.bind[n].clone().invert().multiply(base.bind[n]);
   a.axes[n]={to,from:to.clone().invert()};
   a.reset.push([a.bones[n],a.rest[n]]);
  }
  performers.push(a);
 }
 function resetPose(a){
  for(const [b,r] of a.reset)b.quaternion.copy(r);
  a.copy.position.y=a.baseY;
 }
 const lookAtPoint=new T.Vector3(),headAt=new T.Vector3(),front=new T.Vector3();
 function attend(a,target,amount){
  if(!a||!target||amount<=0)return;
  const head=a.bones.head;
  target.bones.head.getWorldPosition(lookAtPoint);
  head.getWorldPosition(headAt);
  lookAtPoint.sub(headAt).normalize();
  head.getWorldQuaternion(q);
  front.copy(a.forward).applyQuaternion(q);
  const angle=Math.acos(Math.min(1,Math.max(-1,front.dot(lookAtPoint))));
  if(angle<.001||angle>1.86)return;
  const weight=amount*Math.min(1,.54/angle)*(1-smooth((angle-1.15)/.71));
  // Dünya yönünü başın yerel dönüşüne çevir. Geriye tam dönme yok.
  lookAtPoint.applyQuaternion(q.invert());
  turn.setFromUnitVectors(a.forward,lookAtPoint);
  head.quaternion.multiply(deltaQ.identity().slerp(turn,weight)).normalize();
 }
 function cue(a,id,time,begin,end,strength,lo=0,hi=1){
  if(time<=begin||time>=end)return;
  const u=(time-begin)/(end-begin);
  motion(a,id,lo+(hi-lo)*u,strength*smooth(u*5)*smooth((1-u)*5),true);
 }
 function motion(a,id,u,mix,walk=false){
  const c=takes.get(id);if(!c||!a||mix<=0)return;
  const f=clamp(u)*(c.n-1),j=Math.min(c.n-2,Math.floor(f));
  for(const tr of c.tracks){
   const b=a.bones[tr.name],axis=a.axes[tr.name];
   if(!axis||tr.leg&&!walk||tr.arm&&(!walk||a.guide&&tr.name.endsWith('_r')))continue;
   const data=tr.a;
   quat173(q,data,j*4).normalize().slerp(quat173(q2,data,j*4+4).normalize(),f-j);
   // Kayıttaki kalça açısı güverte pozundan farklı. İlk kareye göre
   // göreli dönüş uygula, aksi halde iki diz de geriye katlanır.
   quat173(q2,data,0).normalize().invert().multiply(q);
   q2.premultiply(axis.to).multiply(axis.from).normalize();
   const w=mix*(tr.face?.58:tr.leg?.65:tr.arm?.48:1);
   const limit=tr.face?.34:tr.leg?.57:tr.arm?.48:.17;
   const angle=2*Math.acos(Math.min(1,Math.abs(q2.w)));
   b.quaternion.multiply(deltaQ.identity().slerp(q2,Math.min(w,limit/Math.max(.001,angle)))).normalize();
  }
 }
 function bend(a,k,n,x,y,z){
  a.bones[n]?.quaternion.multiply(q.setFromEuler(eul.set(x*k,y*k,z*k)));
 }
 function pose(a,k,b,c,x,y,z){
  if(!a.bones[b])return;
  deltaQ.copy(a.bones[b].quaternion);
  aim(a,b,c,x,y,z);
  a.bones[b].quaternion.slerp(deltaQ,1-k);
  a.bones[b].updateWorldMatrix(false,true);
 }
 function seated(a,k,doze,side){
  // Dizler önde, bir ayak geri çekilmiş. Ayakta duruşa kesintisiz karışır.
  if(!k)return;
  bend(a,k,'spine_02',-.14+.15*doze,side*.04,side*.06);
  bend(a,k,'neck_01',doze*.19,side*.12,0);
  bend(a,k,'head',.06+doze*.25,side*.08,side*.13*doze);
  for(const d of ['l','r']){
   const s=d==='l'?a.armSign:-a.armSign;
   const pull=s===side;
   pose(a,k,'thigh_'+d,'calf_'+d,s*.32,pull?.11:-.045,1);
   pose(a,k,'calf_'+d,'foot_'+d,s*.04,-1,pull?-.11:.42);
   pose(a,k,'foot_'+d,'ball_'+d,0,-.22,1);
   pose(a,k,'upperarm_'+d,'lowerarm_'+d,s*.17,-1,.43);
   pose(a,k,'lowerarm_'+d,'hand_'+d,-s*.45,-.32,.93);
  }
 }
 // Ayağın tabana en yakın noktasını ölç, yalnız rig kopyasının yüksekliğini düzelt.
 const sole=new T.Vector3(),inv=new T.Matrix4();
 function ground(a,weight){
  a.copy.position.y=a.baseY;
  if(weight<=0||!a.bones.foot_l||!a.bones.foot_r)return;
  a.copy.updateWorldMatrix(true,true);
  inv.copy(a.copy.parent.matrixWorld).invert();
  let floor=Infinity;
  for(const name of ['foot_l','foot_r','ball_l','ball_r']){
   const b=a.bones[name];if(!b)continue;
   floor=Math.min(floor,sole.setFromMatrixPosition(b.matrixWorld).applyMatrix4(inv).y-(name[0]==='f'?.084:.031));
  }
  a.copy.position.y-=Math.min(.21,Math.max(-.15,floor))*weight;
 }
 // Parçalar bağ pozunda göğse bağlanır; animasyonla birlikte döner.
 const parcel=G(new T.BoxGeometry(1,1,1)),brooch=G(new T.SphereGeometry(1,12,8));
 function kit(a,i){
  const torso=a.bones.spine_03;if(!torso)return;
  const mount=new T.Group();
  a.copy.add(mount);a.copy.updateWorldMatrix(true,true);
  torso.attach(mount);
  const put=(geo,mat,x,y,z,w,h,d,roll=0)=>{
   const item=new T.Mesh(geo,mat);
   item.position.set(x,y,z);item.scale.set(w,h,d);item.rotation.z=roll;
   mount.add(item);return item;
  };
  if(i===0||i===3){
   const side=i===0?1:-1;
   const path=new T.CatmullRomCurve3([
    new T.Vector3(.16*side,1.48,-.12),new T.Vector3(.16*side,1.5,.09),
    new T.Vector3(.06*side,1.33,.212),new T.Vector3(-.16*side,1.09,.167),
    new T.Vector3(-.21*side,1.09,-.085),new T.Vector3(.16*side,1.48,-.12)]);
   mount.add(new T.Mesh(G(new T.TubeGeometry(path,26,.029,6,false)),leather));
   put(parcel,leather,0,1.27,-.222,.37,.41,.19);
   put(parcel,cloth,0,1.47,-.243,.41,.11,.21);
   for(const d of [-1,1])put(parcel,hem,d*.117,1.29,-.245,.034,.48,.223);
   put(brooch,brass,.06*side,1.33,.239,.037,.037,.014);
  }else if(i===1){
   const crate=put(parcel,leather,0,1.136,.352,.45,.31,.29);
   for(const n of [-1,1]){
    const band=new T.Mesh(parcel,hem);
    band.scale.set(.084,1.04,1.05);band.position.x=n*.34;crate.add(band);
   }
   a.crate=crate;
  }else{
   const wrap=G(new T.TorusGeometry(.144,.042,8,22));
   const shawl=put(wrap,cloth,0,1.42,.012,1.25,1,1.16);
   shawl.rotation.x=1.31;
   put(brooch,brass,-.082,1.385,.172,.035,.039,.012);
  }
 }
 const stations=[[-3.42,-2.65,-1.1],[3.04,-2.17,2.95],[3.9,1.2,1.4],[-2,-8.4,-2.5]];
 function passenger(source,key,i){
   const node=new T.Group(),a=actor(source,node,'passenger',key);
   if(!a)return;
   node.name='Yolcu '+(i+1);node.userData.costume=key;extras.add(node);
   // Farklı silüet ve katmanlar. Yalnız sahne kopyası.
   const helm=a.copy.getObjectByName('kg_helm');
   if(helm)helm.visible=i===3;
   const belt=a.copy.getObjectByName('kg_belt');if(belt)belt.visible=i!==1;
   node.scale.setScalar([.94,1.06,.96,1.01][i]);
   for(const name of ['kg_armor','kg_start_armor','kg_gloves','kg_boots']){
    const m=a.copy.getObjectByName(name)?.material;
    if(m?.color)m.color.copy(C([0x41524a,0x72372c,0x773e2e,0x413958][i]));
   }
   kit(a,i);crew.push({a,node,i});
 }
 function ensemble(time){
  const below=time<19.14;
  for(const {a,node,i} of crew){
   const [x,z,yaw]=(below&&seats.length===4?seats:stations)[i],s=i%2?1:-1;
   node.position.set(x,below?-1.60-.49*node.scale.x:.032,z);
   node.rotation.y=yaw;
   if(!below&&!reducedMotion){
    if(i===1){const carry=smooth((time-25)/5.8);node.position.z-=carry*2.9;node.position.x+=carry*.55;}
    if(i===3)node.position.x-=smooth((time-39)/2.42)*.89;
   }
   const t=reducedMotion?0:time+i*1.34,wake=smooth((time-5-i*1.13)/2.5);
   restTurn(a,'spine_01',0,0,0);restTurn(a,'spine_02',.021*Math.sin(t*2),0,.035*s);
   restTurn(a,'spine_03',0,.06*Math.sin(t*.77),0);
   restTurn(a,'neck_01',0,0,0);restTurn(a,'head',.10,.18*s*wake,0);
   for(const d of ['l','r']){
    const sign=d==='l'?a.armSign:-a.armSign;
    aim(a,'upperarm_'+d,'lowerarm_'+d,sign*.22,-1,.08);
    aim(a,'lowerarm_'+d,'hand_'+d,-sign*.22,-1,.31);
    aim(a,'thigh_'+d,'calf_'+d,sign*.15,-1,.10);
    aim(a,'calf_'+d,'foot_'+d,0,-1,-.13);
    aim(a,'foot_'+d,'ball_'+d,0,-.2,1);
   }
   if(below)seated(a,1,1-wake*.78,s);
   else{
    const bend=.5+.45*Math.sin(t*1.3);
    restTurn(a,'spine_02',.055+bend*.068,.1*s,.032*s);
    if(i===1||i===2){
     aim(a,'upperarm_l','lowerarm_l',.22,-.83,.45);
     aim(a,'lowerarm_l','hand_l',-.64,-.42+.62*bend,.48);
    }
   }
   const u=(t%9)/9;
   if(a.crate){
    // Deniz planında sancaktaki yük teslim edilir. Dönüşte eller serbest.
    a.crate.visible=!below&&time<34;
    if(a.crate.visible){
     cue(a,'b20',time,25,30.8,.62);
     for(const d of ['l','r']){
      const side=d==='l'?a.armSign:-a.armSign;
      aim(a,'upperarm_'+d,'lowerarm_'+d,side*.22,-1,.19);
      aim(a,'lowerarm_'+d,'hand_'+d,-side*.11,.1,1);
     }
    }
   }
   if(i===1&&!reducedMotion&&time>=34){
    node.rotation.y+=1.54*smooth((time-34)/2.6);
    cue(a,'b16',time,34,36.6,.58,.13,.83);
   }
   if(!below&&i===3)cue(a,'b22',time,39,41.42,.71);
   motion(a,i%2?'a4':'a3',u,Math.sin(Math.PI*u)*(below?.45*wake:.94));
  }
 }
 function update({beat,time=0,elapsed=0,mouth=0,phase=0,speaking=false,voiced=false,shot,index=-1,heroStep=0,thyraStep=0,bracing=0,hClimb=0,tClimb=0}={}){
  if(closed)return;
  const hold=beat==='hold'||shot==='wake',rise=beat==='rise'||shot==='rise',call=beat==='call'&&!rise;
  const deck=beat==='deck'||beat==='look',harbor=beat==='harbor'||beat==='land';
  for(const a of performers)resetPose(a);
  shown(H,true);shown(W,true);ensemble(time);
  const i=index>=0&&index<13?index:(hold?0:rise?2:call?1:deck?3:12),p=clamp(phase);
  const cut=i!==lastShot,dt=Math.min(.08,Math.max(.004,time-lastTime));
  if(cut){lastShot=i;jawSmooth=0;roundSmooth=0;voiceLevel=0;if(W?.face)W.face.fill(0);}lastTime=time;
  const t=reducedMotion?0:time,acting=reducedMotion?.46:1;
  const P=(a,m,b)=>breathPulse(p,a,m,b)*acting;
  const inhale=P(0,.065,.18),release=P(.80,.92,1);
  const ocean=reducedMotion?0:Math.sin(t*1.09)*.009+Math.sin(t*.71)*.006;
  let weight=0,gaze=0,nod=0,tilt=0,beckon=0,point=0,guard=0,lanternLift=0,answer=0,brow=0;
  switch(i){
   case 0: answer=P(.16,.44,.91)*.55;break; // Kül kokusuna uyanış
   case 1: gaze=.80;weight=.27;nod=-.07*P(.03,.19,.32)+.055*P(.57,.69,.90);
    beckon=.91*P(.25,.42,.69);lanternLift=.42*P(.01,.21,.62);brow=.38*P(.03,.17,.27);answer=.46*P(.41,.66,.91);break;
   case 2: gaze=.52-.84*P(.31,.68,.98);weight=.54*P(.12,.38,.93);
    nod=.14*P(.08,.29,.70);answer=.90*P(.07,.44,.96);break;
   case 3: gaze=.50-.83*P(.54,.69,.97);weight=.44*P(.16,.41,.86);nod=.13*P(.18,.31,.47);
    beckon=.38*P(.29,.48,.77);brow=.21*P(.37,.52,.69);answer=.32*P(.44,.68,.84);break;
   case 4: gaze=-.83;weight=-.48*P(.09,.34,.83);point=.55*P(.09,.28,.57);
    nod=.19*P(.06,.21,.55);brow=.27*P(.55,.73,.91);answer=.72*P(.18,.47,.91);break;
   case 5: gaze=.56;weight=.32;nod=.092*P(.19,.35,.60)-.105*P(.69,.86,.99);
    guard=.38*P(.46,.67,.86);brow=.21*P(.10,.33,.52)-.35*P(.56,.76,.96);answer=.41*P(.70,.84,.97);break;
   case 6: gaze=.37-.70*P(.25,.51,.88);weight=-.32*P(.13,.46,.91);nod=.14*P(.15,.46,.91);
    tilt=-.085*P(.23,.47,.86);guard=.49*P(.14,.35,.81);brow=-.44*P(.26,.49,.81);
    answer=.83*P(.32,.59,.91);break;
   case 7: gaze=-.68+.90*P(.47,.79,1);weight=.35*P(.48,.77,.99);nod=-.092*P(.52,.79,.97);
    beckon=.27*P(.44,.60,.88);lanternLift=.34*P(.57,.79,1);brow=.25*P(.52,.75,.96);answer=.40*P(.66,.84,1);break;
   case 8: gaze=.79;weight=.29;nod=.079*P(.14,.37,.56);tilt=.067*P(.30,.48,.76);
    guard=.27*P(.11,.23,.50);beckon=.34*P(.51,.71,.93);brow=.29*P(.10,.28,.45);answer=.47*P(.15,.42,.72);break;
   case 9: gaze=-.86+.53*P(.64,.81,1);weight=-.38;nod=-.067*P(.07,.23,.46);
    point=.87*P(.04,.21,.43)+.18*P(.29,.39,.49);lanternLift=.31*P(.49,.67,.91);
    brow=.41*P(.04,.19,.36);answer=.68*P(.12,.32,.61);break;
   case 10: gaze=-.37+.70*P(.58,.78,1);weight=.41*P(.25,.46,.77);nod=.10*P(.50,.70,.97);
    point=.32*P(.19,.34,.58);beckon=.24*P(.52,.73,.92);brow=-.30*P(.53,.73,.96);answer=.34*P(.49,.67,.90);break;
   case 11: gaze=.78;weight=.25;nod=-.12*P(.42,.68,.97);guard=.61*P(.32,.61,.92);
    tilt=-.055*P(.32,.61,.92);brow=-.43*P(.33,.60,.92);answer=.82*P(.53,.74,.98);break;
   case 12: gaze=.25+.64*P(.42,.72,1);weight=.27*P(.21,.45,.84);nod=.059*P(.46,.67,.91);
    lanternLift=.23*P(.37,.65,.88);brow=.27*P(.28,.46,.85);answer=.49*P(.38,.65,.94);break;
  }
  // “Adım Thyra” (2.24 s): eyes find the listener first, then head and palm
  // arrive on the name. The hero answers with a delayed, small nod in the pause.
  // Keep this additive to the authored shot, and zero at both cuts and in reduced motion.
  const introducing=i===8&&!reducedMotion;
  const nameEyes=introducing?P(.104,.190,.392):0,nameHead=introducing?P(.145,.224,.418):0;
  const nameBody=introducing?P(.177,.251,.454):0,namePalm=introducing?P(.164,.231,.416):0;
  const acknowledge=introducing?P(.261,.323,.481):0;
  if(H){
   const a=H,inMotion=reducedMotion?0:heroStep*(1-.65*Math.abs(hClimb));
   const foilLook=eyeToward(a,thyra),down=i===6?.16:i===11?.075:.035;
   const caution=i===6||i===11?answer:0,breath=reducedMotion?0:.021*Math.sin(time*2.38);
   a.copy.position.x=-.012*answer;restTurn(a,'spine_01',0,0,0);
   restTurn(a,'spine_02',.026*inhale+breath+(rise?.20*answer:0)+.11*bracing,-.04*caution,.047*answer);
   restTurn(a,'spine_03',ocean+.048*caution+.054*acknowledge,.065*answer*foilLook,-.019*answer);
   restTurn(a,'neck_01',down*.43*answer+.084*acknowledge,.092*answer*foilLook,0);
   restTurn(a,'head',down*answer-.08*P(.65,.82,1)+.146*acknowledge,(.062+.23*answer)*foilLook,.013+.059*caution+.16*bracing);
   for(const d of ['l','r']){
    const sign=d==='l'?a.armSign:-a.armSign,move=inMotion*sign;
    const lift=Math.max(0,hClimb*(d==='l'?1:-1));
    const support=Math.min(1,bracing*(d==='l'?.70:.25)),brace=(d==='r'?caution:answer*.20)+support;
    aim(a,'upperarm_'+d,'lowerarm_'+d,sign*(.17+.11*brace+.38*support),-1,-.42*move+.17*brace-.48*support);
    aim(a,'lowerarm_'+d,'hand_'+d,sign*(.076-.20*brace),-1+.14*brace,.18-.43*move+.29*brace-.43*support);
    aim(a,'thigh_'+d,'calf_'+d,sign*.062,-1,move*.35+.048*answer+.46*bracing+.75*lift);
    aim(a,'calf_'+d,'foot_'+d,0,-1,-Math.max(0,-move)*.50-.61*bracing-.88*lift);
    aim(a,'foot_'+d,'ball_'+d,0,-.20,1);
   }
  }
  if(W){
   const a=W,gait=reducedMotion?0:thyraStep;
   const ey=eyeToward(a,hero),look=gaze>=0?gaze*(Math.abs(ey)<.11?.32:ey):gaze*(i===9?.91:.66);
   const sway=(.017+ocean)*weight,eyeSide=Math.abs(ey)<.11?.32:ey;
   a.copy.position.x=sway;
   restTurn(a,'spine_01',.018+.033*inhale+ocean+(call?.27*P(.08,.32,.78):0),.031*gait,-.061*weight);
   restTurn(a,'spine_03',.021+.038*inhale-.023*release-.075*nameBody,-.041*gait+.063*look+.15*eyeSide*nameBody,-.028*weight+.036*gait-.046*nameBody);
   restTurn(a,'neck_01',.024*inhale+nod*.36-.028*nameHead,look*.095+.102*eyeSide*nameHead,tilt*.41);
   restTurn(a,'head',-.038+nod+ocean*.38-.076*nameHead,look*.18+.188*eyeSide*nameHead,tilt+.052*nameHead);
   for(const d of ['l','r']){
    const left=d==='l',s=left?a.armSign:-a.armSign,swing=gait*s;
    const stepLift=Math.max(0,tClimb*(left?1:-1));
    // Sol el sözün yönünü gösterir; sağ el ışığın ağırlığını taşır.
    const self=left?namePalm:0,lift=left?(beckon+point+guard+.61*self):lanternLift*.72,reach=left?point:0;
    aim(a,'upperarm_'+d,'lowerarm_'+d,s*(.12+.31*reach+.10*beckon+.095*self),-1+lift*.60,.12+.50*lift-.35*swing);
    aim(a,'lowerarm_'+d,'hand_'+d,s*(.041+.26*reach-.28*(left?guard:0)-.68*self),-1+lift*1.21+.43*self,.16+.99*lift-.33*swing);
    restTurn(a,'hand_'+d,.09-.21*reach+.16*(left?guard:0)-.16*self,left?.23*beckon:0,-s*(.039+.22*reach+.092*beckon+.17*self));
    for(const name of ['middle','index','ring','pinky']){
     const open=left?(beckon*.78+(name==='index'?point*.91:point*.13)):0;
     const grip=left?guard*.34:.12+lanternLift*.22;
     restTurn(a,name+'_01_'+d,-.16+open*.19-grip*.35,0,0);
     restTurn(a,name+'_02_'+d,-.13+open*.17-grip*.39,0,0);
    }
    aim(a,'thigh_'+d,'calf_'+d,s*(.049+.015*weight),-1,swing*.35+.026*inhale+.70*stepLift);
    aim(a,'calf_'+d,'foot_'+d,0,-1,-Math.max(0,-swing)*.48-.82*stepLift);
    aim(a,'foot_'+d,'ball_'+d,0,-.20,1);
   }
   if(a.face){
    // Use the audio/caption envelope supplied by 176. No mechanical fallback jaw loop.
    const raw=(i===0||i===2)?0:clamp(mouth),amp=voiced?(speaking?raw:0):raw*.82;
    const attack=1-Math.exp(-dt*(amp>jawSmooth?23:17));
    voiceLevel+=(amp-voiceLevel)*(1-Math.exp(-dt*6));
    const crest=clamp((amp-voiceLevel)*2.4+.35),jaw=amp*(.74+.21*crest);
    const round=amp*(.54-.24*crest)+release*.035;
    jawSmooth+=(jaw-jawSmooth)*attack;roundSmooth+=(round-roundSmooth)*(1-Math.exp(-dt*14));
    a.face[0]=jawSmooth;a.face[1]=roundSmooth;a.face[2]=brow+.12*inhale;
    let left=0,right=0;
    if(!reducedMotion)for(const at of blinkPlan[i]){
     left=Math.max(left,blinkAt(elapsed,at));right=Math.max(right,blinkAt(elapsed,at+.020+(i%3)*.008)*.93);
    }
    a.face[3]=left;a.face[4]=right;a.face[5]=Math.max(-1,Math.min(1,(look+.54*eyeSide*nameEyes)*.76));a.face[6]=amp*.37*crest;
   }
  }
  if(H){
   const k=1-smooth((time-12.86)/1.29);
   seated(H,k,1-smooth((time-4.45)/2.3),1);
   motion(H,'a7',.62+.38*clamp((time-12.52)/1.63),.35*smooth((time-11.7)/.82)*k);
   cue(H,'b25',time,12.95,14.76,.44,.15,.51);
   cue(H,'b16',time,19.14,21.7,.62,.18,.81);
   cue(H,'b9',time,72.4,75.2,.52,.21,.74);
   cue(H,'b1',time,74.7,77.4,.54,0,.43);
   cue(H,'b2',time,100,107,.46);
   const walk=(time-14.15)/2.48;
   if(walk>0&&walk<1)motion(H,'b1',walk*.42,.89*smooth(walk*7)*smooth((1-walk)*7),true);
   const halt=(time-19.14)/5.16;
   if(halt>0&&halt<1)motion(H,'b2',.17+.83*halt,.65*smooth(halt*6)*smooth((1-halt)*5),true);
   // Konuşma boşluklarında omuzları serbest bırak, ufka bir an bak.
   cue(H,'a3',time,25.4,29.9,.68);
   cue(H,'a4',time,30.2,36.4,.79);
   cue(H,'a3',time,59.1,63.6,.74);
   cue(H,'a4',time,80.4,86.6,.72);
   cue(H,'a3',time,92.2,96.7,.54);
   ground(H,(1-k)*(1-Math.abs(hClimb)*.55));
  }
  if(W){
   const reach=smooth((time-3.6)/.35)*(1-smooth((time-4.66)/.74));
   if(reach){
    aim(W,'upperarm_l','lowerarm_l',-.13,-1+.79*reach,.12+.64*reach);
    aim(W,'lowerarm_l','hand_l',-.97*reach,-1+reach,.17+.42*reach);
   }
   cue(W,'b4',time,11.6,13.7,.54,0,.34);
   cue(W,'b22',time,17.65,20.17,.66);
   cue(W,'b9',time,19.85,21.78,.38,.35,.7);
   cue(W,'b16',time,72.4,74.65,.52,.15,.77);
   cue(W,'b1',time,73.9,76.8,.45,0,.46);
   cue(W,'b5',time,76.55,79.15,.42,.6,1);
   cue(W,'b2',time,100,105.8,.55);
   const u=(time-18.5)/5.8;
   if(u>0&&u<1)motion(W,'b2',u,.57*Math.sin(Math.PI*u),true);
   cue(W,'a4',time,27.4,33.6,.59);
   cue(W,'a3',time,44,48.5,.44);
   cue(W,'a4',time,60.2,66.4,.56);
   ground(W,1);
   const listen=smooth((time-5)/1.8)*(1-smooth((time-11.4)/1.3));
   const talk=smooth((time-21)/2.6)*(1-smooth((time-100)/2))*(1-smooth((time-72.2)/1.1)+smooth((time-78.4)/1.7));
   const attention=listen+talk*(i===4||i===7||i===9?.27:.84);
   attend(W,H,attention);attend(H,W,attention*.86);
   for(const {a,i} of crew)attend(a,W,listen*smooth((time-5-i*.63)/1.5)*.93);
   if(W.lamp){
    W.bones.hand_r.getWorldQuaternion(q);W.copy.getWorldQuaternion(q2);
    W.lamp.quaternion.copy(q.invert().multiply(q2)).multiply(turn.setFromEuler(eul.set(0,0,ocean*3.4+thyraStep*.096-lanternLift*.09)));
   }
  }
 }
 const heroReady=obtain(heroClass).then(source=>{
  if(source&&!closed){H=actor(source,hero,'hero',heroClass);}
 });
 const thyraReady=obtain('cadi').then(guide=>{
  if(guide&&!closed){W=actor(guide,thyra,'guide','cadi');if(W){props(W);face(W);}}
 });
 // Yolcu modellerine kısa bir yükleme payı ver. Zayıf bağlantıda hazır rigler kullanılır.
 const wardrobe=['avci','bekci','cadi','sovalye'];
 const stock={};
 const costumes=Promise.all(wardrobe.map(async key=>{
  if(key===heroClass||key==='cadi')return;
  const src=await obtain(key);if(src&&!closed)stock[key]=src;
 }));
 const budget=new Promise(done=>setTimeout(done,3500));
 const ready=Promise.allSettled([heroReady,thyraReady,Promise.race([costumes,budget])]).then(out=>{
  if(!closed&&H&&W){
   stock[heroClass]=KG170.C[heroClass].g.scene;stock.cadi=KG170.C.cadi.g.scene;
   for(let i=0;i<4;i++){
    const key=stock[wardrobe[i]]?wardrobe[i]:i%2?'cadi':heroClass;
    passenger(stock[key],key,i);
   }
   const base=heroClass==='sovalye'?H:crew.find(c=>c.node.userData.costume==='sovalye')?.a||H;
   bindMotion(H,base);bindMotion(W,base);
   for(const c of crew)bindMotion(c.a,base);
  }
  for(const k of out)if(k.status==='rejected')console.warn('gemi177 oyuncu',k.reason);
  return {hero:!!H,thyra:!!W&&!!W.face};
 });
 function dispose(){
  if(closed)return;closed=true;stop.abort();extras.removeFromParent();extras.clear();
  for(const o of [hero,thyra]){o.removeFromParent();o.clear();}
  for(const k of skeletons)k.dispose();
  for(const k of ownedMaterials)k.dispose();
  for(const k of ownedGeometries)k.dispose();
 }
 return {hero,thyra,extras,update,dispose,ready,get heroPelvis(){return (presets[heroClass]||1.76)*.49;}};
}
