/* 191 · Tutulma Çiftesi. İki gümüş ayın kırık yansımaları; nadirde dışarıda ikinci, açık bir taç. */
{
 const cache=[],ice=new THREE.Color(0x98cee8);
 function carve(rich){
  const dusk=[0x73637e,0x43354c,0x251c34,0x45345a],glass=[0xe5effa,0x91afc6,0x435976,0xc4b7db],
   brass=[0xe9cea4,0xae8256,0x684437,0xbe956d],plum=[0xcf9ebf,0x916089,0x482f58,0x9e7895];
  const pos=[],rgb=[],c=new THREE.Color();
  function tri(a,b,d,color){
   pos.push(...a,...b,...d);c.setHex(color).convertSRGBToLinear().multiplyScalar(.64);
   for(let i=0;i<3;i++)rgb.push(c.r,c.g,c.b);
  }
  // Dört yüzlü kesit; dilimler arasında camın kırık kenarı açık kalır.
  function facet(rows,palette){
   let last,wide;
   for(const [z,y,w,h,t=Math.PI/2,x=0]of rows){
    const v=w*Math.sin(t),u=w*Math.cos(t);
    const row=[[x+h,y,z],[x,y+v,z-u],[x-h,y,z],[x,y-v,z+u]];
    if(last)for(let i=0;i<4;i++){
     const j=(i+1)%4;
     if(wide)tri(last[i],last[j],row[j],palette[i]);
     if(w)tri(last[i],row[j],row[i],palette[i]);
    }
    last=row;wide=w;
   }
  }
  function arc(a,b,n,r,w,h,p,x=0){
   const rows=[];
   for(let i=0;i<=n;i++){
    const t=a+(b-a)*i/n,f=i&&i<n?1:0;
    rows.push([.339-r*Math.cos(t),r*Math.sin(t),f*w,f*h,t,x]);
   }
   facet(rows,p);
  }
  facet([[-.108,0,0,0],[-.066,0,.032,.029],[.077,0,.029,.027],[.129,0,.064,.046],[.184,0,0,0]],dusk);
  for(const z of [-.066,.079,.121])facet([[z-.015,0,0,0],[z,0,.045,.038],[z+.015,0,0,0]],brass);
  arc(-2.22,2.22,15,.196,.042,.028,dusk);
  for(const [a,b] of [[-2.51,-1.54],[-1.52,-.66],[-.65,.65],[.66,1.52],[1.54,2.51]]){
   arc(a,b,5,.211,.032,.026,glass,.014);
   arc(a,b,4,.178,.012,.016,brass,.013);
  }
  arc(-1.17,1.17,8,.142,.017,.016,plum);
  if(rich){
   for(const d of [-1,1]){
    for(const t of [.9,1.72,2.54]){
     arc(d*t-.394,d*t+.394,6,.29,.019,.021,brass);
     arc(d*t-.333,d*t+.333,4,.304,.014,.023,glass,.008);
    }
    facet([[.262,.244*d,0,0],[.365,.285*d,.066,.037],[.53,.216*d,0,0]],plum);
    facet([[.295,.262*d,0,0],[.368,.303*d,.032,.045],[.49,.246*d,0,0]],glass);
   }
  }
  const shell=new THREE.BufferGeometry();
  shell.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));shell.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));shell.computeVertexNormals();
  const shard=new THREE.OctahedronGeometry(1);
  const mir=mergeParts([PT(shard,0,0,0,.31,0,0,.044,.057,.094),
   ...[-1,1].map(d=>PT(shard,0,d*.086,-d*.041,.31,0,0,.018,.025,.045))]);
  return [shell.rotateZ(.47),mir.rotateZ(.47)];
 }
 function make(it){
  const i=+(it.rar>=2),[shell,mir]=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:31,specular:0x1c1821,emissive:0x030204});
  m.userData.tx13=1;mesh(shell,m,w).userData.ol=1;
  const gem=mesh(mir,new THREE.MeshPhongMaterial({color:0x9ec7e8,flatShading:true,emissive:0x071022}),w,0,0,.352);
  gem.userData.ol=1;gem.material.userData.tx13=1;
  w.kor182={gem,t:0,cast:null};return w;
 }
 const kit={m:'blades',base:'Tutulma Çiftesi',cls:'dansci',arc:'y_kesik',make,life:.18,shine(k){
  const u=k.t/k.kit.life;
  k.gem.material.emissive.setHex(0x071022).lerp(ice,u*u);
 }};
 KIT182.set(kit.base,kit);
 // 99w ikinci eli WSEED sıfırlandıktan sonra kurar. Mevcut sol yuvayı ve ayna
 // dönüşümünü koru; yalnız seçilmiş çiftin malzemesi, geometrisi ve vurgusu ortak.
 const equip=setWeapon;setWeapon=function(r,m){
  const out=equip.apply(this,arguments);
  if(m==='blades'&&r===P?.rig&&r?.weapon?.kor182?.kit===kit&&r.weaponL10){
   const left=r.weaponL10;
   left.clear();left.name=kit.base;
   for(const piece of r.weapon.children)left.add(piece.clone(false));
  }
  return out;
 };
}
