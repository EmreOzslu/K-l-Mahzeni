/* 177 · Açılış oyuncuları: seçilen sınıfın önbellekteki KG170 GLB'si + MakeHuman tabanlı Thyra.
   Yalnız klon iskeletler/özel malzemeler değişir; oyun ağı, sınıf dokuları ve orijinal rig değişmez. */
function makeShipActors177({heroClass,player,reducedMotion=false}={}){
 const T=THREE,hero=new T.Group(),sleeper=new T.Group(),thyra=new T.Group();
 hero.name='Ship Hero';sleeper.name='Ship Hero · Berth';thyra.name='Thyra · Harbour Guide';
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
 let closed=false,H=null,B=null,W=null,firstDeck=null;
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
  const bed=role==='bed',guide=role==='guide',stand=new T.Group();
  const block=bed?new T.Group():where;if(bed)where.add(block);block.add(stand);stand.add(copy);
  const allowedGuide=new Set(['kg_base','kg_boots','kg_gloves']);
  copy.traverse(o=>{
   if(o.isBone){bones[o.name]=o;rest[o.name]=o.quaternion.clone();return;}
   if(!o.isMesh)return;
   if(o.skeleton)skeletons.add(o.skeleton);
   if(guide)o.visible=allowedGuide.has(o.name);
   else if(parts.has(o.name))o.visible=parts.get(o.name);
   else o.visible=!/^kg_start/.test(o.name)&&o.name!=='kg_shoes';
   if(!o.visible)return;
   const src=o.material,baseGuide=guide&&o.name==='kg_base';
   const assign=z=>{
    let entry=cachedMat.get(z);if(!entry){entry={};cachedMat.set(z,entry);}
    const slot=baseGuide?'base':'common';return entry[slot]||(entry[slot]=skinCopy(z,guide,baseGuide));
   };
   o.material=Array.isArray(src)?src.map(assign):assign(src);o.castShadow=false;
  });
  const base=copy.getObjectByName('kg_base');
  const baseGeo=base?.geometry;if(baseGeo)baseGeo.computeBoundingBox();
  if(baseGeo?.boundingBox)bbox.copy(baseGeo.boundingBox);else bbox.setFromObject(copy);
  const size=bbox.max.y-bbox.min.y,k=(presets[key]||1.76)/Math.max(1.2,size);
  copy.scale.multiplyScalar(k);copy.position.y-=bbox.min.y*k;
  if(bed){block.rotation.set(Math.PI/2,Math.PI,0,'XYZ');stand.position.y=-(presets[key]||1.76)*.50;block.position.y=.03;}
  const data={copy,bones,rest,base,bed,guide,armSign:1};
  copy.updateMatrixWorld(true);
  if(bones.upperarm_l&&bones.upperarm_r){
   const lx=bones.upperarm_l.getWorldPosition(new T.Vector3()).x,rx=bones.upperarm_r.getWorldPosition(new T.Vector3()).x;
   data.armSign=lx>=rx?1:-1;
  }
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
  const names=['jawOpen','lipRound','listeningBrow','blink'],axes=names.map(()=>new Float32Array(attr.count*3));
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
   const lid=eyes*window(y-1.612,.014);axes[3][i3+1]=-Math.max(0,y-1.608)*lid*.92;
  }
  g.morphTargetsRelative=true;g.morphAttributes.position=axes.map((ab,i)=>{const b=new T.BufferAttribute(ab,3);b.name=names[i];return b;});
  mesh.geometry=g;mesh.updateMorphTargets();a.face=mesh.morphTargetInfluences;
 }
 const shown=(a,yes)=>{if(a)a.copy.visible=yes;};
 function update({beat,time=0,elapsed=0,mouth=0,phase=0,speaking=false,step=0,walkLead=1}={}){
  if(closed)return;
  const hold=beat==='hold',call=beat==='call',deck=beat==='deck',harbor=beat==='harbor';
  shown(H,deck||harbor);shown(B,hold||call);shown(W,!hold);
  const t=reducedMotion?0:time;
  if(deck&&firstDeck===null)firstDeck=time-elapsed;
  const sec=deck?time-firstDeck:elapsed;
  const lean=reducedMotion?0:Math.sin(t*2.1)*.018;
  if(B&&(hold||call)){
   const a=B,awake=reducedMotion?0:smooth((elapsed-.68)/2.4)*(hold?.5:1);
   restTurn(a,'spine_03',.035*awake+lean,0,.045*awake);
   restTurn(a,'head',.05-.18*awake,-.33*awake,.07*awake);
   for(const d of ['l','r']){
    const sign=d==='l'?a.armSign:-a.armSign;
    aim(a,'upperarm_'+d,'lowerarm_'+d,.19*sign,-1,.21);
    aim(a,'lowerarm_'+d,'hand_'+d,-.54*sign,-.43,.21);
   }
  }
  if(H&&(deck||harbor)){
   const a=H;
   restTurn(a,'spine_03',lean,0,0);restTurn(a,'head',.04,.20+.045*Math.sin(t),.01);
   for(const d of ['l','r']){
    const sign=d==='l'?a.armSign:-a.armSign;
    const move=deck&&!reducedMotion?step*sign:0;
    aim(a,'upperarm_'+d,'lowerarm_'+d,sign*.16,-1,.22*move);
    aim(a,'lowerarm_'+d,'hand_'+d,sign*.073,-1,.16+.23*move);
    aim(a,'thigh_'+d,'calf_'+d,sign*.059,-1,move*.34);
    aim(a,'calf_'+d,'foot_'+d,0,-1,-Math.max(0,-move)*.47);
    aim(a,'foot_'+d,'ball_'+d,0,-.20,1);
   }
  }
  if(W&&!hold){
   const a=W,word=speaking&&!reducedMotion?Math.sin(Math.PI*clamp(phase)):0;
   const beckon=!reducedMotion&&call?smooth((elapsed-.35)/.55)*(1-smooth((elapsed-2.81)/1.22)):0;
   const point=!reducedMotion&&harbor?smooth((elapsed-.51)/.8)*(1-smooth((elapsed-3)/1.2)):0;
   const gait=reducedMotion||!deck?0:step;
   restTurn(a,'spine_01',.02+lean,.032*gait,0);
   restTurn(a,'spine_03',.015+lean,-.034*gait-.06*beckon,.034*gait);
   restTurn(a,'neck_01',.01+.018*word,.041*Math.sin(t*.62),0);
   restTurn(a,'head',-.023+lean+.025*word,(call?-.044:harbor?-.09:.11)+.055*Math.sin(t*.67),-.028-.028*word);
   for(const d of ['l','r']){
    const s=d==='l'?a.armSign:-a.armSign;
    const lift=d==='l'?beckon:point,swing=gait*s;
    aim(a,'upperarm_'+d,'lowerarm_'+d,s*(.145+.18*lift),-1+lift*.56, .13+.49*lift+.20*swing);
    aim(a,'lowerarm_'+d,'hand_'+d,s*(.065+.22*point),-1+lift*(1.1+.13*Math.sin(t*5)),.22+.83*lift+.30*swing);
    restTurn(a,'hand_'+d,.11+.19*beckon*Math.sin(t*6.8),0,-.04*s);
    for(const name of ['middle','index','ring','pinky']){
     const open=d==='l'?beckon:0;
     restTurn(a,name+'_01_'+d,-.12-.20*open+Math.sin(t*5.2)*open*.14,0,0);
     restTurn(a,name+'_02_'+d,-.11+.19*open,0,0);
    }
    aim(a,'thigh_'+d,'calf_'+d,s*.038,-1,swing*.36);
    aim(a,'calf_'+d,'foot_'+d,0,-1,-Math.max(0,-swing)*.52);
    aim(a,'foot_'+d,'ball_'+d,0,-.20,1);
   }
   if(a.lamp){
    a.bones.hand_r.getWorldQuaternion(q);
    a.copy.getWorldQuaternion(q2);a.lamp.quaternion.copy(q.invert().multiply(q2));
    a.lamp.rotateZ(Math.sin(t*2.5)*.08+gait*.09);
   }
   if(a.face){
    const amplitude=speaking?clamp(mouth):0;
    a.face[0]=amplitude*(.73+.22*Math.sin(sec*12)**2);
    a.face[1]=amplitude*(.25+.54*Math.sin(sec*8.2+.6)**2);
    a.face[2]=.20*word+amplitude*.26;
    a.face[3]=reducedMotion?0:Math.max(0,1-Math.abs((t+.71)%4.6-3.88)*12);
   }
  }
 }
 const heroReady=obtain(heroClass).then(source=>{
  if(source&&!closed){H=actor(source,hero,'hero',heroClass);B=actor(source,sleeper,'bed',heroClass);}
 });
 const thyraReady=obtain('cadi').then(guide=>{
  if(guide&&!closed){W=actor(guide,thyra,'guide','cadi');if(W){props(W);face(W);}}
 });
 const ready=Promise.allSettled([heroReady,thyraReady]).then(out=>{
  for(const k of out)if(k.status==='rejected')console.warn('gemi177 oyuncu',k.reason);
  return {hero:!!H&&!!B,thyra:!!W&&!!W.face};
 });
 function dispose(){
  if(closed)return;closed=true;
  for(const o of [hero,sleeper,thyra]){o.removeFromParent();o.clear();}
  for(const k of skeletons)k.dispose();
  for(const k of ownedMaterials)k.dispose();
  for(const k of ownedGeometries)k.dispose();
 }
 return {hero,sleeper,thyra,update,dispose,ready};
}
