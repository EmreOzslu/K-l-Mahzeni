/* 199 · Hilal Bıçakları: isli talim ayları, çentikli kalay ve hardal sargı.
   Nadirde yüzey yaprak gibi genişler, iki yana küçük aylar işlenir. */
{
 const cache=[];
 function carve(rich){
  const soot=[0x555461,0x2b2b34,0x191b25,0x484550],tin=[0xc6bfad,0x867f7a,0x54505a,0x9e9890],
   cord=[0xc28b45,0x925a32,0x56362f,0x996844],slate=[0x86878a,0x4a4a58,0x2e303f,0x626272];
  const pos=[],rgb=[],c=new THREE.Color();
  const tri=(a,b,d,color)=>{
   pos.push(...a,...b,...d);c.setHex(color).convertSRGBToLinear().multiplyScalar(.67);
   for(let i=0;i<3;i++)rgb.push(c.r,c.g,c.b);
  };
  function facet(pal,rows){
   let prev,wide;
   for(const [z,y,w,h,x=0]of rows){
    const row=[[x+h,y,z],[x,y+w,z],[x-h,y,z],[x,y-w,z]];
    if(prev)for(let i=0;i<4;i++){
     const j=(i+1)%4;
     if(wide)tri(prev[i],prev[j],row[j],pal[i]);
     if(w)tri(prev[i],row[j],row[i],pal[i]);
    }
    prev=row;wide=w;
   }
  }
  facet(soot,[[-.129,0,0,0],[-.096,0,.037,.037],[.109,0,.04,.04],[.156,0,0,0]]);
  for(let i=0;i<6;i++){
   const z=i*.032-.088;
   facet(cord,[[z-.024,0,0,0],[z,0,.045,.046],[z+.022,0,0,0]]);
  }
  const w=rich?.127:.088;
  facet(soot,[[.063,0,0,0],[.134,.018,.082,.039],[.221,.048,w,.041],[.331,.027,w*.9,.033],
   [.428,-.039,.065,.022],[.477,-.117,.037,.017],[.49,-.134,0,0]]);
  facet(tin,[[.098,.048,0,0],[.151,.107,.021,.016],[.221,.049+w,.019,.013],[.268,.046+w,.018,.015],
   [.287,.03+w,.01,.009],[.303,.036+w,.018,.014],[.37,.007+w*.83,.019,.013],[.427,.023,.017,.012],
   [.48,-.082,.016,.011],[.495,-.131,0,0]]);
  for(const d of [-1,1]){
   facet(slate,[[.092,-.028,0,0],[.193,.01,.042,.011,.026*d],[.296,-.004,.024,.008,.025*d],[.432,-.076,0,0,.014*d]]);
   if(!rich)continue;
   facet(slate,[[.119,.064,0,0,.012*d],[.203,.086,.061,.007,.028*d],[.339,.071,.041,.008,.024*d],[.427,.012,0,0,.009*d]]);
   for(let i=0;i<2;i++){
    const z=.204+i*.087,y=.098-i*.008,x=.039*d;
    facet(i?tin:cord,[[z-.039,y-.02,0,0,x],[z-.025,y+.007,.009,.004,x],
     [z,y+.018,.012,.004,x],[z+.027,y+.003,.009,.004,x],[z+.038,y-.02,0,0,x]]);
   }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
  const die=new THREE.OctahedronGeometry(1),seals=mergeParts([-1,1].map(d=>PT(die,d*.043,.006,0,.38,0,0,.013,.026,.05)));
  return [g.rotateZ(.54),seals.rotateZ(.54)];
 }
 function make(it){
  const i=+(it.rar>=2),[body,seal]=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  const metal=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:18,specular:0x17171c,emissive:0x030304});
  metal.userData.tx13=1;mesh(body,metal,w).userData.ol=1;
  const mark=mesh(seal,new THREE.MeshPhongMaterial({color:0x966236,flatShading:true,specular:0x241912}),w,0,0,.14);
  mark.userData.ol=1;mark.material.userData.tx13=1;w.kor182={mark,t:0,cast:null};return w;
 }
 const kit={m:'blades',base:'Hilal Bıçakları',cls:'dansci',arc:'y_kesik',make,life:.18,shine(k){
  const u=k.t/k.kit.life,a=1.66*u*(1-u);
  k.mark.rotation.x=a;if(k.twin)k.twin.rotation.x=-a;
  k.mark.material.specular.setHex(0x241912).addScalar(.22*u*u);
 }};
 KIT182.set(kit.base,kit);
 // Yalnız yerel eşleşmiş çift: 99w'nin sol yuvası ve aynalaması aynı kalır.
 const equip=setWeapon;setWeapon=function(r,m){
  const out=equip.apply(this,arguments),k=r?.weapon?.kor182;
  if(m==='blades'&&r===P?.rig&&k?.kit===kit&&r.weaponL10){
   const left=r.weaponL10;
   left.clear();left.name=kit.base;
   for(const o of r.weapon.children){
    const twin=o.clone(false);left.add(twin);if(o===k.mark)k.twin=twin;
   }
  }
  return out;
 };
}
