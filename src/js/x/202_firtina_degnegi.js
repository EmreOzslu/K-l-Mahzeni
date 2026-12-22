/* 202 · Fırtına Değneği. Kıyıya vurmuş dal, bronz bulutlar ve katlı kuvars.
   Çırak biçimi açık; nadirde ikinci bir rüzgâr kıvrımı tohumu sarar. */
{
 const cache=[],dew=new THREE.Color(0x2a677b);
 function carve(rich){
  const wood=[0xb8a283,0x886653,0x563e39,0xab8869],bark=[0x8c6f63,0x584145,0x332933,0x745654],
   bronze=[0xe1b278,0x9c6e4e,0x603f38,0xb98559],salt=[0x7f9c99,0x577776,0x2b494e,0x628a8b],
   blue=[0xbee4ea,0x76a6c2,0x476584,0x88c9d7],frost=[0xe6f6ee,0xa6c7d2,0x719ab5,0xccede7];
  const v=[[],[]],rgb=[[],[]],c=new THREE.Color();
  function tri(a,b,q,col,i){
   v[i].push(...a,...b,...q);c.setHex(col).convertSRGBToLinear().multiplyScalar(.65);
   for(let j=0;j<3;j++)rgb[i].push(c.r,c.g,c.b);
  }
  function fold(p,rows,i=0){
   let prev,wide;
   for(const [z,x,w,h,y=0]of rows){
    const row=[[x+w,y,z],[x,y+h,z],[x-w,y,z],[x,y-h,z]];
    if(prev)for(let j=0;j<4;j++){
     const n=(j+1)%4;
     if(wide)tri(prev[j],prev[n],row[n],p[j],i);
     if(w)tri(prev[j],row[n],row[j],p[j],i);
    }
    prev=row;wide=w;
   }
  }
  fold(wood,[[-.142,-.015,0,0],[-.109,-.008,.039,.028],[.086,0,.032,.034],[.17,.019,.044,.041],
   [.25,-.013,.029,.031],[.327,-.018,.046,.039],[.398,.012,.051,.042],[.466,-.006,0,0]]);
  fold(bark,[[.054,0,0,0],[.173,.036,.017,.038],[.269,-.01,.008,.029],[.315,-.042,.018,.025],[.381,-.018,0,0]]);
  for(const z of [-.088,.099,.124])fold(bronze,[[z-.021,0,0,0],[z,.003,.049,.044],[z+.019,.009,0,0]]);
  fold(salt,[[.285,-.019,0,0],[.348,-.008,.067,.055],[.401,.006,.052,.048],[.434,0,0,0]]);
  for(const d of [-1,1]){
   const curl=(p,rows)=>fold(p,rows.map(([z,x,w,h])=>[z,x*d,w,h]));
   curl(bronze,[[.324,0,0,0],[.377,.045,.042,.041],[.412,.09,.044,.034],[.466,.112,.022,.023],[.51,.079,0,0]]);
   curl(wood,[[.35,.094,0,0],[.402,.072,.017,.042],[.44,.094,0,0]]);
   if(rich){
    curl(salt,[[.294,.033,0,0],[.362,.125,.045,.029],[.391,.171,.034,.026],[.454,.189,0,0]]);
    curl(bronze,[[.364,.159,0,0],[.447,.148,.021,.021],[.513,.136,.033,.03],[.568,.065,0,0]]);
    curl(bronze,[[.39,.113,0,0],[.424,.172,.024,.019],[.479,.23,0,0]]);
   }
  }
  // Üç kuvars yüzü aynı noktadan eğilir.
  fold(blue,[[-.022,0,0,0],[.049,.004,.064,.054],[.116,.022,.047,.042],[.196,-.01,0,0]],1);
  fold(frost,[[.009,.016,0,0],[.062,-.031,.028,.025,-.026],[.146,-.046,0,0,-.007]],1);
  fold(frost,[[.038,.016,0,0],[.087,.033,.022,.023,.025],[.161,.051,0,0,.005]],1);
  return v.map((a,i)=>{
   const g=new THREE.BufferGeometry();
   g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g.setAttribute('color',new THREE.Float32BufferAttribute(rgb[i],3));
   g.computeVertexNormals();return g.rotateZ(.77);
  });
 }
 function make(it){
  const i=+(it.rar>=2),geo=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  function part(g,z=0){
   const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:17,specular:0x18181c,emissive:0x040506});
   m.userData.tx13=1;const o=mesh(g,m,w,0,0,z);o.userData.ol=1;return o;
  }
  part(geo[0]);w.kor182={seed:part(geo[1],.393),t:0,shots:new WeakSet()};return w;
 }
 // Asanın doğrudan Kıvılcım Oku temas denetimi; bekleyen atışlar ayrı.
 const kit={base:'Fırtına Değneği',cls:'cadi',m:'wand',make,projectile:KIT182.get('Kıyamet Asası').projectile,life:.22,shine(k){
  const u=k.t/k.kit.life;
  k.seed.rotation.y=-1.18*u*(1-u);
  k.seed.material.emissive.setHex(0x040506).lerp(dew,u*u);
 }};
 KIT182.set(kit.base,kit);
 const cast=uCast;uCast=function(s){
  const k=P?.rig?.weapon?.kor182,r=cast.apply(this,arguments);
  if(k?.kit===kit&&s?.sk===SKILLS.c_kivilcim)k.shots.add(s);
  return r;
 };
}
