/* 538 · Anatomical full-set silhouettes and original reusable procedural surfaces. */
const KMART538=(()=>{
 const textures=new Map();
 const colors={iron:[105,110,112],brass:[140,122,92],cloth:[119,114,124],leather:[114,97,89],glass:[145,150,151]};
 function source(cls,kind,style){
  const key=cls+':'+kind+':'+style;if(textures.has(key))return textures.get(key);
  if(typeof document==='undefined')return null;
  const size=64,a=document.createElement('canvas'),b=document.createElement('canvas');a.width=a.height=b.width=b.height=size;
  const ac=a.getContext('2d'),bc=b.getContext('2d'),ad=ac.createImageData(size,size),bd=bc.createImageData(size,size);
  const color=colors[kind],clamp=v=>Math.min(255,Math.max(0,v));let seed=548273+kind.length*112+(cls==='cadi'?983:0);
  const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)-.5;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const i=4*(x+y*size),r=noise(),grain=kind==='cloth'?Math.sin(x*1.65)*Math.cos(y*1.77)*.13:
    kind==='leather'?Math.sin(x*1.29+y*.35)*Math.sin(y*.62-x*.19)*.15:
    kind==='glass'?Math.sin(x*.18+y*.36)*.07:Math.sin(x*.23+y*.031)*Math.sin(y*.89+x*.029)*.14;
   const scratch=(kind==='iron'||kind==='brass')&&((x+Math.floor(y/13))%19===0)?(.20+.08*r):0;
   const patina=(Math.sin(x*.146+y*.13)+Math.cos(y*.21-x*.14))*(kind==='glass'?.025:.069);
   const light=.92+.55*grain+.45*patina+scratch*.32+r*(style?.065:.095);
   for(let j=0;j<3;j++){ad.data[i+j]=clamp(color[j]*light+106);bd.data[i+j]=clamp(130+(grain+patina+scratch+r*.16)*230);}
   ad.data[i+3]=bd.data[i+3]=255;
  }
  ac.putImageData(ad,0,0);bc.putImageData(bd,0,0);
  const albedo=new THREE.CanvasTexture(a),bump=new THREE.CanvasTexture(b);albedo.encoding=THREE.sRGBEncoding;
  for(const t of [albedo,bump]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=2;t.name=key;}
  const v={albedo,bump};textures.set(key,v);return v;
 }
 function type(m){
  const c=m.color||{r:0,g:0,b:0};
  if(m.emissiveIntensity>.3&&m.emissive&&(m.emissive.r+m.emissive.g+m.emissive.b)>.14)return 'glass';
  return m.metalness>.25?(c.r>c.b*1.28?'brass':'iron'):(c.r>c.b*1.12?'leather':'cloth');
 }
 function finish(g,cls,tier){
  g.userData.kmTextured538=true;
  const replace=new Map();
  g.traverse(o=>{
   if(!o.isMesh||!o.material||Array.isArray(o.material))return;
   const old=o.material,geom=o.geometry,a=geom.attributes.position,tag=type(old);
   if(!geom.attributes.uv&&a){const uv=new Float32Array(a.count*2);
    for(let i=0;i<a.count;i++){uv[2*i]=a.getX(i)*1.65+a.getZ(i)*.91;uv[2*i+1]=a.getY(i)*1.8-a.getZ(i)*.41;}
    geom.setAttribute('uv',new THREE.BufferAttribute(uv,2));}
   if(!replace.has(old)){
    const m=old.clone(),t=source(cls,tag,tier>=4?1:0);
    if(t){m.map=t.albedo;if(tag!=='glass'){m.bumpMap=t.bump;m.bumpScale=tag==='cloth'?.003:.005;}}
    if(tier<=2){m.roughness=Math.max(.7,m.roughness??.7);m.emissiveIntensity=0;}
    else if(tier===3){m.roughness=Math.max(.5,m.roughness??.5);m.emissiveIntensity*=.5;}
    else if(tag==='glass'){m.roughness=Math.max(.25,m.roughness??.25);m.emissiveIntensity=Math.min(.86,m.emissiveIntensity*1.20);}
    replace.set(old,m);
   }
   o.material=replace.get(old);
  });
  return g;
 }
 function lower(cls,kind,f,j){
  const T=THREE, g=new T.Group(),witch=cls==='cadi',tier=j+1;
  const steel=new T.MeshStandardMaterial({color:witch?0x566070:0x45494d,metalness:.67,roughness:.56});
  const lining=new T.MeshStandardMaterial({color:witch?[0x252333,0x2c3436,0x3f2936][f]:[0x332929,0x313233,0x34413a][f],roughness:.91});
  const edge=new T.MeshStandardMaterial({color:tier<3?0x615c58:witch?0x938c9e:0xa68a59,metalness:.62,roughness:.45});
  const sig=tier>=4?new T.MeshStandardMaterial({color:witch?0x74a5b6:0xb78a4b,emissive:witch?0x397a98:0x64431f,emissiveIntensity:tier===5?.63:.37,metalness:.42,roughness:.33}):null;
  const add=(geo,m,x=0,y=0,z=0)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);g.add(q);return q;};
  const oval=(x,y,z,w,h,d,m)=>{const q=add(new T.SphereGeometry(1,12,8),m,x,y,z);q.scale.set(w,h,d);return q;};
  function plate(s,y,z,w,h,d,mat){
   const shape=new T.Shape();
   shape.moveTo(-w*.33,h*.50);shape.quadraticCurveTo(w*.05,h*.58,w*.44,h*.41);
   shape.quadraticCurveTo(w*.55,h*.29,w*.44,-h*.24);
   shape.quadraticCurveTo(w*.36,-h*.48,0,-h*.55);
   shape.quadraticCurveTo(-w*.45,-h*.50,-w*.49,-h*.15);
   shape.quadraticCurveTo(-w*.53,h*.30,-w*.33,h*.50);
   const m=add(new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelThickness:.005,bevelSize:.006,bevelSegments:2,curveSegments:5}),mat,s,y,z);m.rotation.y=s*1.06;return m;
  }
  const sep=witch?.128:.152;
  for(const sign of [-1,1]){
   const x=sign*(sep+f*.007);
   if(kind==='legs'){
    oval(x,.81-(witch?.065:0),0,.090+f*.012,.21,.083,lining);
    const h=witch?.32:.37,y=witch?.718:.776;
    if(witch&&f===1){
     plate(x+sign*.028,y-.035,.066,.218+j*.017,h+.14,.024,lining).rotation.z=sign*-.135;
     plate(x+sign*.038,y-.096,.087,.119+j*.014,h+.10,.019,steel).rotation.z=sign*-.157;
    }else{
     plate(x,y,.061,.184+f*.019,h,.027,steel);
     plate(x+sign*.048,y+.015,.053,.081+f*.026,h*.84,.021,edge).rotation.y=sign*.46;
    }
    oval(x,y-.28,.089,.086+f*.005,.100+j*.006,.047,steel);
    for(let q=0;q<Math.min(j+1,4);q++)plate(x,y-.096-q*.068,.104,.123+f*.015,.065,.013,q%2?edge:steel);
    if(sig)oval(x+sign*.032,y-.189,.133,tier===5?.020:.013,.030,.014,sig);
   }else{
    const y=witch?.21:.275;
    oval(x,.083,.086,.088+f*.008,.080,.190+f*.012,lining);
    oval(x,.046,.105,.096+f*.006,.040,.197+f*.01,steel);
    oval(x,.256,.008,.082+f*.009,.209,.094,lining);
    plate(x,y,.069,.137+f*.023,.30+f*.026,.027,steel);
    plate(x,y+.08,.084,.153,.031,.016,edge);
    for(let q=0;q<Math.min(1+j,4);q++)plate(x,.126+q*.051,.098,.127,.036,.015,q%2?edge:steel);
    if(sig)oval(x+sign*.021,.33,.12,.015,.025,.011,sig);
   }
  }
  return finish(g,cls,tier);
 }
 const titles={sovalye:{legs:['Geçit Tozluğu','Sarnıç Dizliği','Ocak Uylukluğu'],boots:['Sarnıç Çizmesi','Kuyubaşı Sabatonu','Yemin Çizmesi']},cadi:{legs:['Yel Katı','Perçinli Yağmur Eteği','Kırağı Tozluğu'],boots:['Sis Çizmesi','Şimşek İzliği','Gece Sarması']}};
 const levels=['Yolcu','Nöbetçi','Usta','Yeminli','Son Ocak'];
 const designs={};
 for(const cls of ['sovalye','cadi']){
  designs[cls]=[];
  for(const k of ['legs','boots'])for(let f=0;f<3;f++)for(let j=0;j<5;j++)designs[cls].push(Object.freeze({id:cls+'-'+k+'-'+f+'-'+j,cls,kind:k,tier:j+1,name:titles[cls][k][f]+' · '+levels[j],make:()=>lower(cls,k,f,j)}));
  Object.freeze(designs[cls]);
 }
 return Object.freeze({finish,list:cls=>designs[cls]||[]});
})();
