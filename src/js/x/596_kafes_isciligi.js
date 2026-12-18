/* 596 · Kafes Ağzı: soğuk demir inişi ve Bekçi'nin sıcak fırın eşiği.
   Sadece elle yapılmış gerçek kat 1. Dekor/silah teması, ızgara, ganimet,
   bekçi, geçiş ve öğretici aynı kalır. Yeni ışık nesnesi/texture/pass yok. */
const KAFES596=(()=>{
 const ON596=z=>SET.kafes596!==false&&z?.hand557===1&&z===building;
 let building=null,solidMat=null,bakeMat=null,G=null;
 const assets=new Map(),C=new THREE.Color(),EPS=.00001;
 const pos=new THREE.Vector3(),normal=new THREE.Vector3(),sample=new THREE.Vector3(),
  shift=new THREE.Vector3(),scale=new THREE.Vector3(),rot=new THREE.Quaternion(),euler=new THREE.Euler(),
  matrix=new THREE.Matrix4(),normMatrix=new THREE.Matrix3();
 const palette={
  slate:[0x41505b,0x4a5662,0x364651,0x4b5056,0x506069],
  iron:[0x31404c,0x414a50,0x454f58,0x485765,0x354450],
  ash:[0x6e7780,0x5a6570,0x75828b,0x626e74],
  wood:[0x514239,0x594738,0x413730,0x494038,0x5c4b3c],
  kiln:[0x434043,0x554949,0x5e514a,0x4b4548,0x62554e],
  rust:[0x624338,0x765142,0x58463b,0x6e493b],
  bronze:[0x74593e,0x7d674a,0x98764e,0x6d563f,0x796044]
 };
 function color(k,i=0){const a=palette[k];return a[i%a.length];}
 function chamfer(){
  // 44 triangles: six panel faces, twelve hand-beveled edges, eight corners.
  // A one-step extrusion of an octagon would spend over twice as many faces.
  const p=[],A=.50,B=.426;
  function face(a,b,c,d){
   const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],
    out=(u[1]*v[2]-u[2]*v[1])*a[0]+(u[2]*v[0]-u[0]*v[2])*a[1]+(u[0]*v[1]-u[1]*v[0])*a[2];
   if(out>=0){p.push(...a,...b,...c);if(d)p.push(...a,...c,...d);}
   else{p.push(...a,...c,...b);if(d)p.push(...a,...d,...c);}
  }
  function v(i,j,k,a,b,c){const t=[0,0,0];t[i]=a;t[j]=b;t[k]=c;return t;}
  for(let i=0;i<3;i++){
   const j=(i+1)%3,k=(i+2)%3;
   for(const s of[-1,1])face(v(i,j,k,s*A,-B,-B),v(i,j,k,s*A,B,-B),v(i,j,k,s*A,B,B),v(i,j,k,s*A,-B,B));
   for(const s of[-1,1])for(const t of[-1,1])
    face(v(i,j,k,s*A,t*B,-B),v(i,j,k,s*B,t*A,-B),v(i,j,k,s*B,t*A,B),v(i,j,k,s*A,t*B,B));
  }
  for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])
   face([x*A,y*B,z*B],[x*B,y*A,z*B],[x*B,y*B,z*A]);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();return g;
 }
 function geo(){
  if(G)return G;
  const cut=chamfer();
  const hoop=new THREE.TorusGeometry(1,.105,4,LOW?12:18);
  const profile=p=>new THREE.LatheGeometry(p.map(([r,y])=>new THREE.Vector2(r,y)),LOW?16:24);
  const bell=profile([
   [.19,.08],[.25,.02],[.32,-.13],[.36,-.30],[.39,-.59],[.46,-.79],
   [.62,-.94],[.79,-1.03],[.81,-1.11],[.74,-1.16],[.65,-1.13],
   [.64,-1.07],[.53,-.88],[.43,-.67],[.30,-.31],[.24,-.11],[.19,.02]
  ]);
  const bowl=profile([[.26,-.19],[.41,-.12],[.57,.02],[.62,.10],[.62,.16],[.55,.18],[.48,.08],[.42,.03],[.28,-.04],[.26,-.19]]);
  return G={cut,hoop,bell,bowl,rod:new THREE.CylinderGeometry(.5,.5,1,6,1)};
 }
 function mash(){
  const verts=[],nors=[],inks=[];
  function add(g,c,x,y,z,sx,sy,sz,ry=0,rx=0,rz=0){
   if(Math.min(sx,sy,sz)<EPS)return;
   rot.setFromEuler(euler.set(rx,ry,rz,'YXZ'));
   matrix.compose(shift.set(x,y,z),rot,scale.set(sx,sy,sz));normMatrix.getNormalMatrix(matrix);
   const p=g.attributes.position,n=g.attributes.normal,I=g.index;
   // The renderer's Lambert colors are linear. Feed true pigment rather
   // than raw byte values so cool iron and warm stone don't both turn chalk.
   C.setHex(c).convertSRGBToLinear();
   for(let j=0,l=I?I.count:p.count;j<l;j++){
    const i=I?I.getX(j):j;
    normal.fromBufferAttribute(n,i).applyMatrix3(normMatrix).normalize();
    sample.fromBufferAttribute(p,i);
    pos.copy(sample).applyMatrix4(matrix);
    const y=pos.y,noise=Math.sin(9.37*(pos.x+pos.z)+5.12*y)*Math.sin(18.91*pos.x-12.71*pos.z);
    const d=.92+normal.y*.06+noise*.055;
    verts.push(pos.x,y,pos.z);nors.push(normal.x,normal.y,normal.z);inks.push(C.r*d,C.g*d,C.b*d);
   }
  }
  const stone=(c,x,y,z,w,h,d,ry=0,rx=0,rz=0)=>add(Math.min(w,h,d)<.078?RG.box:geo().cut,c,x,y,z,w,h,d,ry,rx,rz);
  function bar(c,ax,ay,az,bx,by,bz,w,depth=w){
   const dx=bx-ax,dy=by-ay,dz=bz-az,l=Math.hypot(dx,dy,dz);if(l<EPS)return;
   stone(c,(ax+bx)*.5,(ay+by)*.5,(az+bz)*.5,w,l,depth,Math.atan2(dx,dz),Math.acos(Math.max(-1,Math.min(1,dy/l))));
  }
  const hoop=(c,x,y,z,r,ry=0,rx=0,rz=0,size=1)=>add(geo().hoop,c,x,y,z,r,r*size,r,ry,rx,rz);
  const tube=(c,x,y,z,w,h,d,ry=0,rx=0,rz=0)=>add(geo().rod,c,x,y,z,w,h,d,ry,rx,rz);
  function bake(){
   const g=new THREE.BufferGeometry();
   g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nors,3));g.setAttribute('color',new THREE.Float32BufferAttribute(inks,3));
   g.computeBoundingSphere();
   return g;
  }
  return {add,stone,bar,hoop,tube,bake};
 }
 function material(){
  if(!solidMat)solidMat=new THREE.MeshLambertMaterial({vertexColors:true,emissive:0x080a0d,emissiveIntensity:.45});
  return solidMat;
 }
 function model(parent,key,tri,x=0,y=0,z=0){
  if(!assets.has(key)){const w=mash();tri(w);assets.set(key,w.bake());}
  const s=new THREE.Mesh(assets.get(key),material());s.name='Kafes596 '+key;
  s.userData.keep12=1;s.position.set(x,y,z);parent.add(s);return s;
 }
 function oval(x,z,rx,rz,hex,a,arr,ink,angle=0,kind=0){
  const N=LOW?12:MOBILE?16:22,rr=[0,.32,.67,1],fade=[1,.86,.36,0],cs=Math.cos(angle),sn=Math.sin(angle);
  const col=C.setHex(hex).convertSRGBToLinear(),r=col.r,g=col.g,b=col.b;
  const p=(i,j)=>{
   const u=i/N*6.2831853,w=rr[j],x0=Math.cos(u)*w*rx,z0=Math.sin(u)*w*rz;
   arr.push(x+x0*cs-z0*sn,.019+kind*.0003,z+x0*sn+z0*cs);
   ink.push(r,g,b,fade[j]*a*(.94+.06*Math.sin(u*5)));
  };
  for(let j=0;j<3;j++)for(let i=0;i<N;i++){
   // Upward winding: transparent DoubleSide would submit both faces.
   p(i,j);p(i+1,j+1);p(i,j+1);
   if(j){p(i,j);p(i+1,j);p(i+1,j+1);}
  }
 }
 function baked(z,key,list){
  if(!bakeMat)bakeMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.FrontSide,
   polygonOffset:true,polygonOffsetFactor:-3,fog:true,
   uniforms:THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
   vertexShader:`attribute vec4 tint596;varying vec4 vTint596;
    #include <fog_pars_vertex>
    void main(){vTint596=tint596;vec4 mvPosition=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
    }`,
   fragmentShader:`varying vec4 vTint596;
    #include <fog_pars_fragment>
    void main(){if(vTint596.a<.006)discard;gl_FragColor=vTint596;
    #include <tonemapping_fragment>
    #include <encodings_fragment>
    #include <fog_fragment>
    }`});
  if(!assets.has(key)){
   const v=[],t=[];for(let i=0;i<list.length;i++){const a=list[i];oval(...a.slice(0,6),v,t,a[6]||0,i);}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('tint596',new THREE.Float32BufferAttribute(t,4));g.computeBoundingSphere();assets.set(key,g);
  }
  const m=new THREE.Mesh(assets.get(key),bakeMat);m.name='Kafes596 '+key;m.userData.keep12=1;m.renderOrder=-4;z.group.add(m); // Below hostile cues for every camera yaw.
 }
 function cage(w){
  const {stone,bar,hoop,tube,add}=w;
  // Iron ash-pan; uneven, individually scarred wooden slats show transport wear.
  stone(0x27313a,0,.031,0,3.32,.064,3.29);
  for(let i=0;i<8;i++){
   const x=-1.33+i*.38;
   stone(color('wood',i),x,.078,.065,.349,.086,3.08+(i%3)*.018,Math.sin(i*4.1)*.015);
   stone(color('iron',i),x,.124,.56-.16*i,.25,.014,.044,.08);
   if(!LOW)stone(0x716253,x+.06,.127,-.76+(i%2)*.51,.027,.013,.45,.008);
  }
  for(const side of[-1,1]){
   const cx=side*1.50;
   for(const z of[-1.45,1.45]){
    stone(color('iron',z<0?2:3),cx,1.43,z,.14,2.84,.14);
    stone(color('rust',1),cx,.12,z,.23,.21,.24);
    stone(color('ash',2),cx,2.74,z,.21,.20,.21);
    for(let u=0;u<2;u++)tube(0x7c6859,cx+side*.075,.27+u*.17,z,.064,.045,.064,0,0,Math.PI*.5);
   }
   for(const y of[.24,1.18,2.72])
    stone(color(y===1.18?'rust':'iron',side>0?3:1),cx,y,0,.095,.105,3.03);
   for(let i=0;i<6;i++){
    const z=-1.2+i*.47,b=side*.028*Math.sin(i*1.3),cut=i===3&&side===1;
    bar(color('iron',i),cx,.17,z,cx+b,.93,z-.026,.065);
    bar(color(cut?'rust':'iron',i+1),cx+b,.93,z-.026,cx+side*(cut?.26:.048),cut?1.79:2.72,z+.036,.061);
   }
   bar(0x6e655b,cx,.23,-1.45,cx,1.18,-.72,.054);
   // Broken front doors folded outward; central ~two meters read as a clear exit.
   for(let j=0;j<2;j++){
    const x=cx+side*(.11+j*.105),q=1.28+j*.06;
    bar(color('iron',j),x,.15,q,x+side*.14,.82+j*.24,q-.36,.07);
   }
   // The original hanging chain remains; no coincident duplicate links.
  }
  for(const z of[-1.46,1.49]){
   stone(0x3c484f,0,.18,z,3.06,.12,.14);
   for(const x of[-1.12,-.78,.78,1.12])tube(0x736d63,x,.244,z,.068,.029,.068);
  }
  // Two side suspension ribs, no X lattice across the playable silhouette.
  for(const side of[-1,1])
   bar(0x4a555c,side*1.49,2.83,-1.42,side*1.49,2.80,1.42,.095);
  // Faded enamel foundry plate photographed by the cold shaft.
  const x=-1.52,y=1.62,q=.22;
  stone(0x5d686e,x,y,q,.053,.37,.60);
  stone(0x3b484d,x-.028,y,q,.018,.26,.46);
  for(const s of[-1,1])bar(0x829090,x-.046,y-.081,q,x-.046,y+.075,q+s*.126,.016);
  bar(0x829090,x-.047,y-.084,q-.13,x-.047,y-.084,q+.13,.017);
 }
 function lidTrack(w){
  const {stone,bar,tube}=w;
  // Set into the flagstone, not a floating waypoint; old stone drainage reaches the corridor.
  for(const s of[-1,1]){
   for(let i=0;i<6;i++){
    const z=76.9-i*.51,x=35.1+s*.95;
    stone(color('slate',i),x,.025,z,.31,.043,.49,Math.sin(i*7)*.022);
    if(i%3===0)tube(0x8b8272,x+s*.056,.063,z,.037,.019,.031);
   }
  }
  for(let i=0;i<10;i++){
   const x=35+i*.10,z=74.9+.63*Math.sin(i*.25);
   bar(color('ash',i),x,.024,z,x-.019,.028,z-.074,.013);
  }
 }
 function threshold(w){
  const {stone,bar,tube,hoop,add}=w;
  for(const s of[-1,1]){
   const x=35+s*2.02,z=31.37+(s>0?.20:0); // merged with existing corridor edge.
   stone(color('kiln',1),x,.16,z,1.07,.31,1.28);
   stone(color('kiln',4),x,.37,z,1.01,.14,1.03);
   for(let i=0;i<5;i++){
    const y=.56+i*.43,span=.92-i*.035;
    stone(color('kiln',i),x+(i%2)*s*.041,y,z+(i%3-1)*.031,span,.413,.92,.07*s*(i%2),0,.028*s);
    if(i===0||i===3)baseScratch(w,x,y,z+.466,s,i);
   }
   stone(color('slate',4),x,2.64,z,.94,.19,1.05);
   stone(color('rust',2),x+s*.1,2.84,z,.65,.23,.82,0,0,-s*.17);
   // Broken archivolt turns inwards, leaving an open crown and sightline.
   for(let i=1;i<=3;i++){const m=i/3;
    stone(color('kiln',i+1),x-s*m*.80,2.8+i*.15,z,.47,.28,.87,0,.012,s*(.14+m*.76));
    if(i===3)stone(color('ash',i),x-s*.79,3.34,z+.405,.21,.18,.08,0,0,-s*.39);
   }
   const lx=x-s*.39,lz=z+.46;
   stone(0x302d2d,lx,.82,lz,.34,.38,.25);
   add(geo().bowl,0x5b4334,lx,1.09,lz,.44,.53,.44);
   tube(0x301e1d,lx,1.13,lz,.48,.044,.48);
   for(let j=0;j<5;j++){
    const angle=j*1.23,cx=lx+Math.cos(angle)*.138,cz=lz+Math.sin(angle)*.118;
    stone(j%2?0xbf6d3e:0xa34925,cx,1.18+.04*(j%2),cz,.136,.089,.142,angle,0,.21);
   }
   // Soot-black ribs catch a narrow rim of warm bounce.
   for(let i=0;i<3;i++)
    bar(color('iron',i),lx-.15+i*.14,.88,lz+.12,lx-.15+i*.14,1.37,lz+.12,.042);
  }
  // Wagon lip and split pin scars only: red enemy attacks own the aisle.
  for(let ix=0;ix<7;ix++){
   const x=33.42+ix*.52;
   stone(color('slate',ix),x,.037,32.04,.48,.051,.42,Math.sin(ix*3.7)*.045);
   if(ix%2)bar(color('ash',ix),x-.13,.068,32.16,x+.09,.065,32.13,.014);
  }
 }
 function baseScratch(w,x,y,z,s,i){
  for(let j=0;j<3;j++)w.bar(color('ash',i+j),x+s*(.22+j*.055),y-.08,z,x+s*(.15+j*.051),y+.071,z+.007,.014);
 }
 function gallows(w){
  for(const s of[-1,1]){
   const x=s*1.91;
   w.stone(color('kiln',2+s),x,.18,0,.76,.33,.80);
   w.stone(color('kiln',4),x,.38,0,.64,.12,.72);
   w.stone(color('wood',3),x,1.78,0,.40,2.91,.44,.03*s);
   w.stone(color('iron',1),x,.74,0,.47,.14,.5);
   w.stone(color('iron',0),x,2.82,0,.48,.14,.50);
   w.bar(0x4a3e3a,x,2.38,.31,x-s*.82,3.32,.27,.20,.18);
   w.bar(0x494138,x,2.38,-.31,x-s*.82,3.32,-.27,.20,.18);
  }
  w.stone(color('wood',1),0,3.29,0,4.43,.38,.42);
  w.stone(color('iron',2),0,3.21,0,.55,.27,.57);
  for(const s of[-1,1]){
   w.tube(color('rust',2),s*1.83,3.25,.264,.114,.042,.114,0,Math.PI/2);
   w.stone(color('rust',3),s*1.33,.039,1.02,.23,.045,.69,s*.11);
  }
 }
 function tollBell(w){
  const {add,hoop,stone,tube}=w;
  add(geo().bell,color('bronze',0),0,-.025,0,1.05,1.03,1.05);
  for(const [y,r,k]of[[-.33,.379,1],[-.65,.418,2],[-.92,.531,0],[-1.098,.79,3]])
   hoop(color('bronze',k),0,y,0,r,0,Math.PI/2,0);
  for(let i=0;i<9;i++){
   const a=i/9*6.2832,x=Math.sin(a)*.465,z=Math.cos(a)*.465;
   tube(color('bronze',i),x,-.75,z,.057,.064,.057,a,Math.PI/2);
  }
  tube(0x2e2c2c,0,-.52,0,.071,.98,.071);tube(0x51413a,0,-1.155,0,.185,.20,.185);
  stone(0x473f3a,0,.017,0,.38,.16,.33);
  // Incised maker's mark, readable as a chevron rather than a hazard circle.
  for(const s of[-1,1])w.bar(0xa8845e,0,-.51,.414,s*.124,-.65,.433,.027);
 }
 function paint(z){
  model(z.group,'cold track',lidTrack);
  model(z.group,'warm threshold',threshold);
  baked(z,'cold contact and reflected light',[
   [35.03,79.62,1.93,2.09,0x101820,.63,.12],
   [34.50,77.21,2.44,2.66,0x466e8a,.31,-.23],
   [36.15,74.73,1.95,1.17,0x596c7b,.26,.08],
   [33.82,79.44,.38,1.67,0x11191e,.52,.12],
   [37.17,79.43,.41,1.59,0x11191e,.49,.12]
  ]);
  baked(z,'kiln contact and reflected light',[
   [32.93,31.48,.92,.90,0x17171b,.68,.10],
   [37.16,31.53,.87,.86,0x16171b,.64,-.10],
   [33.85,30.50,1.52,2.30,0xb47e4b,.38,-.52],
   [36.10,30.60,1.50,1.82,0x865b43,.31,.61],
   [34.03,12.49,1.25,1.05,0x181514,.56,0],
   [37.13,12.62,1.35,1.05,0x170f10,.63,0],
   [34.70,14.42,3.62,2.84,0x73543d,.24,-.26]
  ]);
  // The fixed, existing light pool samples these positions; no allocation to LP.
  z.lights.push({x:33.58,y:1.28,z:31.72,c:0xffae6d,i:2.2,r:6.9},
    {x:36.37,y:1.40,z:31.84,c:0xe68e53,i:1.45,r:5.2});
  z.art596={solid:5,baked:2,newLP:0};
 }
 // Three consumes Math.random for object UUIDs. The native calls must each
 // consume the same seeded sequence even when we replace their drawn mesh.
 const visualRandom=mulberry(0x5965a83f); // Separate UUID stream, never the live RNG.
 function artOnly(fn){
  const rng=Math.random;Math.random=visualRandom;
  try{return fn();}finally{Math.random=rng;}
 }
 const oldCage=cage557;cage557=function(z,x,q){
  const g=oldCage.apply(this,arguments);
  if(!ON596(z)||x!==35.5||q!==79.6||!g)return g;
  artOnly(()=>{g.clear();model(g,'forged descent cage',cage);});return g;
 };
 const oldShaft=shaft557;shaft557=function(z,x,q){
  const children=z.group.children.length,n=z.lights.length;
  const out=oldShaft.apply(this,arguments);
  if(!ON596(z)||x!==35.5||q!==79.6)return out;
  // Preserve the exact native ash emitter and RNG; replace only this draw.
  for(let i=z.group.children.length-1;i>=children;i--){
   const o=z.group.children[i];
   if(o.geometry===G557.shaft&&o.position.x===x&&o.position.z===q)z.group.remove(o);
  }
  const light=z.lights[n];
  if(light)Object.assign(light,{x:x-1.02,y:4.1,z:q-1.12,c:0x91c0dd,i:2.28,r:9.4});
  return out;
 };
 const oldBell=bell557;bell557=function(k,z,x,q){
  const g=oldBell.apply(this,arguments);
  if(!ON596(z)||x!==35.5||q!==12.4||!g)return g;
  // Keep the native support batches and their random stream. The new
  // hammered casings fit over them; only the existing pivot's bell changes.
  artOnly(()=>{g.clear();model(z.group,'bell gallows',gallows,x,0,q);model(g,'cast bronze bell',tollBell);});
  return g;
 };
 const oldStage=d1_557;d1_557=function(k,z){
  if(SET.kafes596===false||z?.hand557!==1)return oldStage.apply(this,arguments);
  const old=decal;
  building=z;
  decal=function(t,x,q,s,c,o,life,b,zone){
   const mark=old.apply(this,arguments);
   // Maintain original allocation and seeded draw, but don't paint the
   // huge red ring under Hask, or the dark opaque stain over the cage.
   if(zone===z&&mark?.m&&((x===35.5&&q===20.5&&s===15)||(x===35.5&&q===79.6&&s===4.4)))mark.m.visible=false;
   return mark;
  };
  try{const out=oldStage.apply(this,arguments);artOnly(()=>paint(z));return out;}
  finally{decal=old;building=null;}
 };
 return Object.freeze({});
})();
