/* 553 · Default equipped gear finish. Only the local playable rig; no item,
   save or stat writes. Existing named and manually selected looks stay first. */
const EQUIP553=(()=>{
 const C=THREE,color={
  sovalye:{arm:[0xb4a490,0x9daeb3,0x9ba48d],eva:[0x9a7158,0xa07d5e,0x8e7c66],es:[0x9c869f,0x8ca7a8,0x849cb2],armes:[0xa28d78,0x849da0,0xa69bae],other:[0x8c8275,0x9ca1a5,0x9c934f]},
  cadi:{arm:[0x9898b4,0x91b2b1,0x9e8b9b],eva:[0x8a7d8d,0x9a7b68,0x718d81],es:[0x9c8db8,0x7ba7b0,0x989ab8],armes:[0xa49abf,0x8fa9b2,0x758b92],other:[0x988cac,0x8ca3a9,0x8a879e]}
 };
 const accent=[0xc2b6a6,0x859bb9,0xc3a677,0xb9895a,0xc5a484,0x8cafad,0xacc0bb];
 const states=new Map(),profiles=new WeakMap(),slots=['armor','helm','gloves','boots','belt'],seen=new Set();
 let activeRig=null;
 function model(it,cls,slot){
  if(!it||it.kind!=='gear'||it.unid||it.slot!==slot||!color[cls]||it.cls&&it.cls!==cls)return null;
  // Never change named, relic, set, quest or authored user gear.
  if(it.uid||it.set||it.setId||it.fate||it.bound||it.quest||it.km222||it.lockLook)return null;
  const old=profiles.get(it),name=it.base||it.name||slot;
  if(old?.name===name&&old.il===it.il&&old.rar===it.rar&&old.cls===cls&&old.slot===slot)return old;
  const base=baseOf(it.base),d=base?.d||'other';let h=0x811c9dc5;
  for(let i=0;i<name.length;i++)h=Math.imul(h^name.charCodeAt(i),0x01000193);
  const hash=h>>>0,rare=Math.max(0,Math.min(6,it.rar|0)),step=Math.max(1,Math.min(5,1+Math.floor((it.il||1)/20),1+rare));
  const family=hash%6,palette=color[cls][d]||color[cls].other;
  // Texture detail kept. Only layer color / folded relief separates the bases.
  const pigment=new C.Color(palette[hash%3]).lerp(new C.Color(accent[rare]),rare===0?.10:.16+rare*.033);
  const result={family,step,pigment,d,key:[hash,rare,step,d].join('/'),name,il:it.il,rar:it.rar,cls,slot};profiles.set(it,result);return result;
 }
 function dispose(q){
  if(q.geo&&q.geo!==q.stockGeo)q.geo.dispose();
  q.mat?.dispose();
 }
 function restore(q){
  if(q.ref.material===q.mat)q.ref.material=q.stock;
  if(q.geo&&q.ref.geometry===q.geo)q.ref.geometry=q.stockGeo;
 }
 function release(k){const q=states.get(k);if(q){restore(q);dispose(q);states.delete(k);}}
 function releaseAll(){for(const k of states.keys())release(k);activeRig=null;}
 function emanet(ref,slot,cls){
  const key=slot==='armor'?'emanet520_sov-naos':slot==='helm'?(cls==='cadi'?'emanet520_cad-hilal':'emanet520_sov-can'):null;
  return key&&ref?.parent?.children.some(o=>o.name===key&&o.visible&&(o.layers.mask&1));
 }
 function attach(k,ref,it,d,cls,slot){
  const old=states.get(k);
  if(old?.ref===ref&&old.it===it&&old.key===d.key&&ref.material===old.stock&&ref.geometry===old.stockGeo){
   ref.material=old.mat;if(old.geo)ref.geometry=old.geo;return;
  }
  release(k);
  const stock=ref.material,stockGeo=ref.geometry;
  if(!stock?.clone||!stock.color||Array.isArray(stock))return;
  const out=slot==='armor'&&ref.isSkinnedMesh?ARMOR539.make(ref,{
    id:cls==='cadi'?'witch-armor-'+(d.family+1)+'-'+d.step:'knight-armor-'+d.family+'-'+(d.step-1),
    kind:'armor',tier:d.step
  },cls):null;
  const mat=out?.material||stock.clone(),geo=out?.geometry||null;
  mat.userData={...stock.userData,...mat.userData,defaultEquip553:true};
  if(slot!=='weapon'&&mat.isMeshStandardMaterial){
   // Defence family is physical as well as chromatic: leather and padded
   // cloth must not inherit the stock plate's polished-metal response.
   if(d.d==='eva'||d.d==='es'){
    mat.metalness=d.d==='eva'?.07:.12;mat.metalnessMap=null;
    mat.roughness=d.d==='eva'?.92:.87;mat.envMapIntensity*=.72;
   }else if(d.d==='arm'||d.d==='armes'){
    mat.metalness=d.d==='arm'?.57:.36;mat.roughness=d.d==='arm'?.78:.86;
   }
  }
  const prior=out?mat.onBeforeCompile:stock.onBeforeCompile,program=out?mat.customProgramCacheKey:stock.customProgramCacheKey;
  const mix=slot==='armor'?.72:slot==='weapon'?.33:.51;
  const wornBuckle=cls==='sovalye'&&slot==='belt';
  mat.onBeforeCompile=function(shader){
   prior.call(stock,shader);
   // The Knight's stock strap is tucked under the apron. Keep it on the
   // same pelvis weights, bringing only its front arc through the cloth.
   // A tinted material can come back as another tint's stock (e.g. after the
   // revive fade swaps materials); its hook already injected these lines.
   const had=shader.fragmentShader.includes('uniform vec3 equipPigment553');
   if(wornBuckle&&!shader.vertexShader.includes('smoothstep(.045,.182,position.z)'))shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\ntransformed.z += .047*smoothstep(.045,.182,position.z);\ntransformed.x *= 1.0+.047*smoothstep(.04,.20,abs(position.x));');
   shader.uniforms.equipPigment553={value:d.pigment};shader.uniforms.equipMix553={value:mix};
   if(!had)shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 equipPigment553;\nuniform float equipMix553;')
    .replace('#include <map_fragment>','#include <map_fragment>\nfloat eg553=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));\ndiffuseColor.rgb=mix(diffuseColor.rgb,equipPigment553*(.26+.78*eg553),equipMix553);');
  };
  mat.customProgramCacheKey=()=>program.call(stock)+':equip553'+(wornBuckle?':belt560':'');
  states.set(k,{ref,it,key:d.key,mat,geo,stock,stockGeo});
  if(geo)ref.geometry=geo;ref.material=mat;
 }
 const original=eq170;
 eq170=function(r,K){
  if(r!==P?.rig)return original.apply(this,arguments);
  if(activeRig&&activeRig!==r)releaseAll();else for(const q of states.values())restore(q);
  const out=original.apply(this,arguments),cls=P.cls,E=MODE==='play'&&r.kgc===cls&&color[cls]?P.eq:null;
  if(!E){releaseAll();return out;}activeRig=r;
  for(const slot of slots){
   const it=E[slot],ref=K.parts['kg_'+slot];
   // Keep untinted level-one default chest and named/class visuals.
   const authored=slot==='armor'?(ARMOR539.currentId(it)||K.kiyamet183?.armor||K.forged223?.armor?.visible):
    slot==='helm'?(KMHELM540.currentId(it)||K.kiyamet183?.helm||K.forged223?.helm?.visible):
    slot==='boots'||slot==='belt'?KMLOWER546.currentId(it,slot):false;
   if(!it||!ref?.visible||!(ref.layers.mask&1)||authored||emanet(ref,slot,cls)||
      slot==='armor'&&K.parts.kg_start_armor?.visible){release(slot);continue;}
   const d=model(it,cls,slot);if(!d){release(slot);continue;}attach(slot,ref,it,d,cls,slot);
  }
  const weapon=E.weapon;
  // Preserve actual wielded geometry and both hands/grip. An explicit
  // collection, Emanet or named weapon takes precedence over default colour.
  const wd=weapon&&r.weapon?.visible&&weapon.il>1&&!P.cos?.glow&&!KMLOOK531.currentId(weapon)&&
   !r.weapon.children.some(o=>o.visible&&/^(?:emanet520_|km-look531-)/.test(o.name))&&model(weapon,cls,'weapon');
  seen.clear();
  if(wd){
   let i=0;r.weapon.traverse(m=>{
    if(m.isMesh){
     const k='w'+i++;
     // Don't recolour lamps, lens glass, emissive details or dark leather.
     if(m.visible&&(m.layers.mask&1)&&m.material?.color&&m.material.metalness>=.40&&
        !(m.material.emissiveIntensity>.02&&m.material.emissive?.getHex())){
      seen.add(k);attach(k,m,weapon,wd,cls,'weapon');
     }
    }
   });
  }
  for(const k of states.keys())if(k[0]==='w'&&!seen.has(k))release(k);
  return out;
 };
 const setWeapon553=setWeapon;setWeapon=function(r){
  if(activeRig===r)for(const k of states.keys())if(k[0]==='w')release(k);
  return setWeapon553.apply(this,arguments);
 };
 const disposeRig553=disposeRig;disposeRig=function(r){if(activeRig===r)releaseAll();return disposeRig553.apply(this,arguments);};
 const showTitle553=showTitle;showTitle=function(){releaseAll();return showTitle553.apply(this,arguments);};
 return Object.freeze({model});
})();
