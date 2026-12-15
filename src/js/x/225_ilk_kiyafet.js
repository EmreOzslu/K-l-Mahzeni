/* 225 · İlk kıyafet: yeni oyunun ödünç göğüslüğü ve gemideki aynı silüet.
   Kayıtlara yalnız görünüm işareti girer; başlangıç eşyasının özellikleri değişmez. */
{
 const fresh=new WeakSet(),plainMats=new WeakMap(),hemCuts=new WeakMap(),plainSet=new WeakSet();
 const colors={
  sovalye:[0x744a37,.48,1.15],bekci:[0x6d6657,-.24,1.16],avci:[0x58624d,-.50,1.07],
  arbalet:[0x62584c,.48,1.22],rahibe:[0x706556,-.38,1.08],dansci:[0x665766,.32,1.13],
  cadi:[0x52606b,-.34,1.17],rahip:[0x67514d,.28,1.07]
 };
 const marked=p=>p?.eq?.armor?.kmStarter225===1;
 const starter=p=>marked(p)||(p&&fresh.has(p)&&!p.eq?.armor);
 const begin=startGame,stats=calcStats;
 startGame=function(p,isNew){if(p&&isNew)fresh.add(p);return begin.apply(this,arguments);};
 calcStats=function(){
  const a=P?.eq?.armor;
  if(a&&fresh.has(P)){
   if(!a.uid&&!a.km222&&a.il===1&&a.rar===0)a.kmStarter225=1;
   fresh.delete(P);
  }
  return stats.apply(this,arguments);
 };
 const look=eqLook,sig=eqSig;
 eqLook=function(){const o=look.apply(this,arguments);
  if(starter(P)){o.cloak=null;o.col=colors[P.cls]?.[0]||0x5e5b56;o.pads=null;o.padsBig=false;o.eqR={...o.eqR,ar:-1};
   if(!P.eq?.helm){o.helm=null;o.helmE=0;o.helmS='';}}
  return o;
 };
 eqSig=function(){return sig.apply(this,arguments)+(starter(P)?'|ilk225':'');};
 function capeLess(m,key){
  const g=m?.geometry,p=g?.attributes.position;
  // Knight: omit the cape, shoulder mantle, fur rolls and clasps. Skin weights and
  // material groups are not altered. No command ever mutates the shared GLB.
  if(hemCuts.has(g))return hemCuts.get(g);
  if(p?.count!==6991||!g.index||Math.abs(p.getX(2866)+.233)+Math.abs(p.getY(2866)-1.53)+Math.abs(p.getZ(2866)+.030)>.001)return null;
  const end=key==='sovalye'?6651:3503;
  const a=g.index.array,ix=[];
  for(let i=0;i<a.length;i+=3){
   const n=(a[i]>=2866&&a[i]<end)+(a[i+1]>=2866&&a[i+1]<end)+(a[i+2]>=2866&&a[i+2]<end);
   if(n===0)ix.push(a[i],a[i+1],a[i+2]);else if(n!==3)return null;
  }
  if(ix.length===a.length)return null;
  const k=new THREE.BufferGeometry();
  for(const n in g.attributes){
   const v=g.attributes[n],d=v.itemSize,src=v.array;
   const a=new src.constructor(src.length-(end-2866)*d);
   a.set(src.subarray(0,2866*d));a.set(src.subarray(end*d),2866*d);
   k.setAttribute(n,new THREE.BufferAttribute(a,d,v.normalized));
  }
  k.setIndex(ix.map(i=>i<2866?i:i-(end-2866)));k.boundingSphere=g.boundingSphere;k.boundingBox=g.boundingBox;
  hemCuts.set(g,k);hemCuts.set(k,k);return k;
 }
 function cloth(old,key,base,chest){
  if(!old?.isMeshStandardMaterial||!old.map||plainSet.has(old))return old;
  const mobileChest=MOBILE&&key==='sovalye'&&chest&&old.userData.ashChest170===true;
  const list=plainMats.get(old)||Object.create(null),slot=key+(base?'/base':'/cloth')+(mobileChest?'/slate':'');
  if(list[slot])return list[slot];
  const [hex,side,patchY]=colors[key],m=old.clone(),tint=new THREE.Color(mobileChest?0x585c66:hex).convertSRGBToLinear();
  m.userData.rim170=old.userData.rim170;m.userData.kafesTint=old.userData.kafesTint;
  if(!base){m.metalness=0;m.roughness=.96;m.emissiveMap=null;m.emissive.setHex(0);}
  m.onBeforeCompile=function(sh,r){
   old.onBeforeCompile.call(this,sh,r);
   sh.uniforms.tone225={value:tint};
   sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 local225;')
    .replace('#include <begin_vertex>','#include <begin_vertex>\nlocal225=position;');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 local225;uniform vec3 tone225;')
    .replace(/if\(gl_FrontFacing\)totalEmissiveRadiance\+=rimC170[^;]*;/,'')
    .replace('#include <color_fragment>',`
     #include <color_fragment>
     vec3 a225=diffuseColor.rgb;
     float y225=dot(a225,vec3(.2126,.7152,.0722));
     float skin225=smoothstep(.033,.087,a225.r-a225.b)*smoothstep(.13,.28,a225.r);
     float fabric225=${base?'(1.-smoothstep(1.373,1.454,local225.y))*(1.-.95*skin225*smoothstep(.27,.40,abs(local225.x)))':'1.'};
     vec2 patch225=vec2(local225.x-(${(side*.205).toFixed(4)}),local225.y-${patchY.toFixed(4)});
     patch225.x+=patch225.y*${side.toFixed(3)};
     float patchEdge225=max(abs(patch225.x)/.038,abs(patch225.y)/.048);
     float patchIn225=(1.-smoothstep(.89,1.05,patchEdge225))*smoothstep(.045,.092,local225.z);
     float thread225=smoothstep(.72,.82,patchEdge225)*patchIn225;
     float divisor225=max(.015,y225);
     vec3 worn225=tone225*(.44+.68*sqrt(y225)*2.0)+.30*y225*min(vec3(1.26),a225/divisor225);
     worn225*=1.-.15*patchIn225;
     worn225+=vec3(.038,.030,.022)*thread225;
     ${mobileChest?`
     float clothFold225=smoothstep(.19,.64,y225);
     worn225*=mix(.91,1.16,clothFold225);
     worn225+=vec3(.029,.022,.011)*thread225;
     `:''}
     diffuseColor.rgb=mix(a225,worn225,${base?'.83':'.96'}*fabric225);
     `)
    .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-fabric225;')
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.96,fabric225);');
  };
  m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|225|'+slot;
  list[slot]=m;plainMats.set(old,list);plainSet.add(m);return m;
 }
 function plain(pt,key,E,remember){
  if(!colors[key])return;
  const start=pt.kg_start_armor,mesh=pt.kg_armor,base=pt.kg_base;
  if(!mesh||!base)return;
  if(start){
   const cut=capeLess(start,key);
   if(cut){if(remember)remember.geo??=start.geometry;start.geometry=cut;start.visible=true;}else start.visible=false;
  }
  mesh.visible=false;
  if(!E.helm&&pt.kg_helm)pt.kg_helm.visible=false;
  for(const m of [base,start,pt.kg_start_gloves,pt.kg_start_boots,pt.kg_shoes]){
   if(!m?.visible)continue;
   const next=cloth(m.material,key,m===base,m===start);
   if(next!==m.material){if(remember&&!remember.mats.has(m))remember.mats.set(m,m.material);m.material=next;}
  }
 }
 // Gemideki kahraman sentetik başlangıç eşyasıyla giyinir. Thyra'nın malzemesi
 // ve sahnedeki diğer modeller bu kancayı kullanmaz.
 const shipLook=look170;
 look170=function(pt,kafes,E,display){
  const result=shipLook.apply(this,arguments);
  if(MODE==='ship176'&&!display&&E?.armor?.il===1&&E.armor.rar===0&&!E.armor.kind&&!E.armor.id){
   const cls=SHIP176.active?.player?.cls;
   for(const k of kafes)k.visible=false;
   plain(pt,cls,E);
  }
  return result;
 };
 const equip=eq170;
 eq170=function(r,K){
  const on=P?.rig===r&&MODE!=='create'&&(starter(P)||r.kgc==='sovalye'&&!P.eq.armor),old=K.restore225;
  if(old&&!on){
   for(const [m,t] of old.mats)m.material=t;
   if(old.geo)K.parts.kg_start_armor.geometry=old.geo;
   K.restore225=null;
  }
  const result=equip.apply(this,arguments);
  if(!on)return result;
  const keep=K.restore225||(K.restore225={mats:new Map(),geo:null});
  plain(K.parts,r.kgc,P.eq,keep);
  for(const k of K.kafes)k.visible=false;
  if(K.panel213)K.panel213.visible=false;
  return result;
 };
}
