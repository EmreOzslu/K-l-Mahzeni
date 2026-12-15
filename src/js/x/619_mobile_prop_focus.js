/* 619 · Identify unopened loot by the lid and its catch, not a floating glow.
   Use local coordinates instead of tiled wood UVs; only reuse the existing draws. */
const PROP619=(()=>{
 const cache=new WeakMap(),original=new WeakMap();
 const kinds=new Set(['chest','gchest','vault']); // Keep curse red and its rune untouched.
 function surface(base,part){
  let variants=cache.get(base);
  if(!variants){variants=[];cache.set(base,variants);}
  if(variants[part])return variants[part];
  const m=base.clone(),before=base.onBeforeCompile,key=base.customProgramCacheKey();
  if(part===2){
   m.onBeforeCompile=before;m.customProgramCacheKey=base.customProgramCacheKey;
   m.emissive.setRGB(.36,.185,.043);m.emissiveIntensity=.78;
   if(m.isMeshStandardMaterial){m.metalness=.56;m.roughness=.43;}
  }else{
   m.customProgramCacheKey=()=>key+'|ash-brass619';
   m.onBeforeCompile=function(s,r){
    before.call(this,s,r);
    const v='#include <begin_vertex>',f='#include <emissivemap_fragment>';
    if(!s.vertexShader.includes(v)||!s.fragmentShader.includes(f))return;
    s.uniforms.lid619={value:part};
    s.vertexShader='varying vec3 local619;\n'+s.vertexShader.replace(v,v+'\nlocal619=position;');
    s.fragmentShader='varying vec3 local619; uniform float lid619;\n'+s.fragmentShader.replace(f,f+`
vec3 a619=abs(local619);
float top619=lid619*smoothstep(.45,.5,local619.y);
float rail619=abs(a619.x-.318);
float edge619=min(.50-a619.x,(.50-a619.z)*.65);
float inlay619=1.-smoothstep(.024,.052,rail619);
float lip619=(1.-smoothstep(.007,.036,edge619))*top619;
float ink619=max(1.-smoothstep(.058,.095,rail619),(1.-smoothstep(.031,.056,edge619))*top619);
float catch619=a619.x+.64*abs(local619.z-.11);
float jewel619=top619*(1.-smoothstep(.10,.145,catch619));
float band619=max(lip619,max(inlay619*(.47+.53*lid619),jewel619));
ink619=max(ink619,top619*(1.-smoothstep(.16,.21,catch619)));
ink619=max(ink619,(1.-lid619)*smoothstep(.34,.49,local619.y));
diffuseColor.rgb*=mix(.70,.98,lid619)*(1.-.79*ink619);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.355,.107),band619*.79);
totalEmissiveRadiance+=vec3(.23,.113,.032)*band619+vec3(.26,.155,.06)*jewel619;`);
   };
  }
  return variants[part]=m;
 }
 function style(node,part,on){
  if(!node?.isMesh||node.geometry!==RG.box)return;
  const m=node.material;
  if(!m?.emissive||(!m.isMeshLambertMaterial&&!m.isMeshStandardMaterial))return;
  if(!on){
   if(original.has(node)){node.material=original.get(node);original.delete(node);}
   return;
  }
  if(original.has(node))return;
  const alt=surface(m,part);
  original.set(node,m);node.material=alt;
 }
 // These tiny pickups have private, disposable materials. Keep their size, opacity,
 // outer aura, pickup radius, rare colours and magnet timing exactly as authored.
 const tints=new WeakMap();
 function dye(m,hex,on,intensity){
  if(!m?.color)return;
  const old=tints.get(m);
  if(!on){
   if(old){m.color.copy(old.color);if(m.emissive)m.emissiveIntensity=old.ei;tints.delete(m);}
  }else if(!old){
   tints.set(m,{color:m.color.clone(),ei:m.emissiveIntensity});
   m.color.setHex(hex);
   if(m.emissive&&intensity!=null)m.emissiveIntensity=intensity;
  }
 }
 function pickups(list,on){
  for(const o of list){
   if(o.kind==='orb'&&(o.ot==='life'||o.ot==='mana')){
    const core=o.g?.children[0];
    if(core?.geometry===FXG.sph&&core.material?.isMeshBasicMaterial)
     dye(core.material,o.ot==='life'?0xff7162:0x65baff,on);
   }else if(o.kind==='cur'&&o.ck==='wis'){
    const token=o.g?.children[0];
    if(!token?.isGroup)continue;
    const paper=token.children[0],seal=token.children[1];
    if(paper?.geometry!==RG.cyl||seal?.geometry!==RG.tor)continue;
    dye(paper.material,0xf3dbab,on,.46);
    dye(seal.material,0x611d19,on);
   }
  }
 }
 function sync(on=true){
  if(!Z?.inter||Z.kind!=='dungeon')return;
  if(Z.ground?.length)pickups(Z.ground,on);
  for(const it of Z.inter){
   if(!kinds.has(it.kind))continue;
   const g=it.g,lid=g?.userData?.lid;
   if(!lid||lid.parent!==g)continue;
   const show=on&&!it.hidden&&!it.used;
   style(g.children[0],0,show);style(lid.children[0],1,show);
   style(g.children[2],2,show);style(lid.children[1],2,show);
  }
 }
 let last=null,wait=0;
 if(MOBILE)XTICK.push(dt=>{
  if(MODE!=='play'||!Z||Z.kind!=='dungeon')return;
  if(last===Z&&(wait-=dt)>0)return;
  last=Z;wait=.14;sync();
 });
 return {sync};
})();
