/* 538 · Anatomical full-set silhouettes and original reusable procedural surfaces. */
const KMART538=(()=>{
 const textures=new Map();
 const pal={iron:[180,185,187],brass:[197,184,156],cloth:[192,187,189],leather:[187,175,165],glass:[230,233,232]};
 function source(cls,kind,style){
  const key=cls+':'+kind+':'+style;if(textures.has(key))return textures.get(key);
  if(typeof document==='undefined')return null;
  const size=64,a=document.createElement('canvas'),b=document.createElement('canvas'),c=document.createElement('canvas');
  for(const x of [a,b,c])x.width=x.height=size;
  const ac=a.getContext('2d'),bc=b.getContext('2d'),cc=c.getContext('2d'),ad=ac.createImageData(size,size),bd=bc.createImageData(size,size),cd=cc.createImageData(size,size);
  const color=pal[kind],clamp=v=>Math.min(255,Math.max(0,v)),metal=kind==='iron'||kind==='brass';let seed=573581+kind.length*179+(cls==='cadi'?983:0);
  const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  // Deterministic lattice axes and scratch marks; same noise calls and
  // interpolation/multiply order, with no per-pixel wrap or smoothing setup.
  const grids=[4,8,16,32].map(n=>{
   const v=Array.from({length:n*n},noise),lo=new Uint8Array(size),hi=new Uint8Array(size),blend=new Float64Array(size);
   for(let i=0;i<size;i++){const x=i*n/size,X=Math.floor(x),f=x-X;lo[i]=X;hi[i]=(X+1)%n;blend[i]=f*f*(3-2*f);}
   return[n,v,lo,hi,blend];
  });
  function field(k,x,y){
   const [n,v,lo,hi,blend]=grids[k],X=lo[x],X1=hi[x],Y=lo[y]*n,Y1=hi[y]*n,f=blend[x],g=blend[y];
   return ((v[Y+X]*(1-f)+v[Y+X1]*f)*(1-g)+(v[Y1+X]*(1-f)+v[Y1+X1]*f)*g)-.5;
  }
  const marks=Array.from({length:metal?16:0},()=>{
   const xx=noise()*size,yy=noise()*size,len=4+noise()*16,angle=noise()*Math.PI,w=noise();
   const dx=new Float64Array(size),dy=new Float64Array(size);
   for(let i=0;i<size;i++){dx[i]=(i-xx+96)%64-32;dy[i]=(i-yy+96)%64-32;}
   return[dx,dy,len,Math.cos(angle),Math.sin(angle),w];
  });
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const f0=field(0,x,y),f1=field(1,x,y),f2=field(2,x,y),f3=field(3,x,y);
   const spot=f0*.44+f1*.32+f2*.17+f3*.07,n=noise()-.5;
   let etch=0;
   for(const [xx,yy,len,r,s,w] of marks){
    const dx=xx[x],dy=yy[y],l=dx*r+dy*s,h=dx*s-dy*r;
    if(Math.abs(l)<len*.5&&Math.abs(h)<.72&&Math.abs(h)>.19)etch+=w*(1-Math.abs(l)*2/len)*.35;
   }
   const hammer=metal?f2*.68+f3*.29:
    kind==='cloth'?Math.sin(x*2.1+f1*1.6)*Math.cos(y*2.4)*.10:f3*.34;
   const soot=Math.max(0,.18-spot)*.35,weather=spot*(style?.38:.54)+hammer*.22+n*.044;
   const i=4*(x+y*size),height=clamp(129+hammer*154+spot*50+etch*55+n*13),roughness=clamp((kind==='glass'?169:229)+spot*56-etch*46);
   for(let j=0;j<3;j++){
    const stain=metal&&j===0?soot*(kind==='brass'?29:17):0;
    ad.data[i+j]=clamp(color[j]*(1+weather+etch)-soot*124+stain);
    bd.data[i+j]=height;cd.data[i+j]=roughness;
   }
   ad.data[i+3]=bd.data[i+3]=cd.data[i+3]=255;
  }
  ac.putImageData(ad,0,0);bc.putImageData(bd,0,0);cc.putImageData(cd,0,0);
  const albedo=new THREE.CanvasTexture(a),bump=new THREE.CanvasTexture(b),rough=new THREE.CanvasTexture(c);albedo.encoding=THREE.sRGBEncoding;
  for(const t of [albedo,bump,rough]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=2;t.name=key;}
  const v={albedo,bump,rough};textures.set(key,v);return v;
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
   const old=o.material,geom=o.geometry,a=geom.attributes.position;
   if(!geom.attributes.uv&&a){const uv=new Float32Array(a.count*2);
    for(let i=0;i<a.count;i++){uv[2*i]=a.getX(i)*1.65+a.getZ(i)*.91;uv[2*i+1]=a.getY(i)*1.8-a.getZ(i)*.41;}
    geom.setAttribute('uv',new THREE.BufferAttribute(uv,2));}
   let m=replace.get(old);
   if(!m){
    const tag=type(old);m=old.clone();const t=source(cls,tag,tier>=4?1:0);
    if(t){m.map=t.albedo;if(tag!=='glass'){m.bumpMap=t.bump;m.roughnessMap=t.rough;m.bumpScale=tag==='cloth'?.0025:.0033;}}
    if(tier<=2){m.roughness=Math.max(.82,m.roughness??.82);m.emissiveIntensity=0;}
    else if(tier===3){m.roughness=Math.max(.5,m.roughness??.5);m.emissiveIntensity*=.5;}
    else if(tag==='glass'){m.roughness=Math.max(.25,m.roughness??.25);m.emissiveIntensity=Math.min(.86,m.emissiveIntensity*1.20);}
    replace.set(old,m);
   }
   o.material=m;
  });
  return g;
 }
 function lower(cls,kind,f,j){
  const T=THREE, g=new T.Group(),witch=cls==='cadi',tier=j+1;
  const steel=new T.MeshStandardMaterial({color:witch?0x52606a:0x3a4145,metalness:.67,roughness:.56});
  const lining=new T.MeshStandardMaterial({color:witch?[0x252333,0x2c3436,0x3f2936][f]:[0x332929,0x313233,0x34413a][f],roughness:.91});
  const edge=new T.MeshStandardMaterial({color:tier<3?0x615c58:witch?0x827985:0x886d47,metalness:.62,roughness:.45});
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
    for(let q=0;q<Math.min(1+(j>>1),3);q++){const k=plate(x+sign*.012*q,y-.102-q*.092,.104,.134+f*.010,.092,.015,q===0?edge:steel);k.rotation.z=sign*(.047+q*.035);}
    if(sig)oval(x+sign*.032,y-.189,.133,tier===5?.020:.013,.030,.014,sig);
   }else{
    const y=witch?.21:.275;
    oval(x,.083,.086,.088+f*.008,.080,.190+f*.012,lining);
    oval(x,.046,.105,.096+f*.006,.040,.197+f*.01,steel);
    oval(x,.256,.008,.082+f*.009,.209,.094,lining);
    plate(x,y,.069,.137+f*.023,.30+f*.026,.027,steel);
    plate(x,y+.08,.084,.153,.031,.016,edge);
    for(let q=0;q<Math.min(1+(j>>1),3);q++){const k=plate(x+sign*.008*q,.141+q*.069,.098,.136,.072,.016,q===0?steel:edge);k.rotation.z=sign*(q*.075);}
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
