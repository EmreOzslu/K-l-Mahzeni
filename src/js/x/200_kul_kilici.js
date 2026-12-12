/* 200 · Kül Kılıcı. Ocak isi, kör perçinler ve parçalı kül şeridi.
   Nadir biçimin iki kat demir yaprağı var; alev ve ışık kaynağı yok. */
{
 const cache=[];
 function carve(rich){
  const ash=[0xd3cabc,0x878890,0x51535d,0xa1a3a6],iron=[0x75757c,0x484854,0x292932,0x595a64],
   hide=[0x864e37,0x532f27,0x352120,0x6b392d],rust=[0xb89366,0x81634e,0x47312b,0x9d7854];
  const pos=[[],[]],rgb=[[],[]],c=new THREE.Color();
  function tri(a,b,d,col,i){
   pos[i].push(...a,...b,...d);
   c.setHex(col).convertSRGBToLinear().multiplyScalar(.66);
   for(let j=0;j<3;j++)rgb[i].push(c.r,c.g,c.b);
  }
  function fold(p,rows,i=0){
   let prev,wide;
   for(const [z,x,w,h]of rows){
    const r=[[x+w,0,z],[x,h,z],[x-w,0,z],[x,-h,z]];
    if(prev)for(let j=0;j<4;j++){
     const n=(j+1)%4;
     if(wide)tri(prev[j],prev[n],r[n],p[j],i);
     if(w)tri(prev[j],r[n],r[j],p[j],i);
    }
    prev=r;wide=w;
   }
  }
  fold(iron,[[-.193,0,0,0],[-.161,0,.052,.051],[-.106,0,.035,.035],[.129,0,.033,.035],[.2,0,0,0]]);
  for(let j=0;j<6;j++){
   const z=j*.037-.107;
   fold(hide,[[z-.029,0,0,0],[z,j%2?.005:-.003,.046,.046],[z+.023,0,0,0]]);
  }
  fold(ash,[[.105,0,0,0],[.18,0,.091,.032],[.26,0,.089,.034],[.315,-.006,.071,.035],
   [.64,.001,.066,.031],[.697,.01,.058,.028],[.727,.004,.064,.028],[.926,0,.062,.024],[1.06,-.017,0,0]]);
  fold(iron,[[.08,0,0,0],[.135,0,.172,.054],[.18,0,.131,.047],[.25,0,0,0]]);
  for(const d of [-1,1]){
   fold(iron,[[.076,.154*d,0,0],[.116,.144*d,.043,.044],[.158,.106*d,.029,.047],[.177,.049*d,0,0]]);
   if(rich){
    fold(iron,[[.048,.231*d,0,0],[.129,.189*d,.057,.039],[.198,.155*d,.044,.032],[.255,.106*d,0,0]]);
    fold(ash,[[.078,.222*d,0,0],[.136,.192*d,.02,.042],[.191,.155*d,.018,.036],[.236,.113*d,0,0]]);
    fold(iron,[[.113,.07*d,0,0],[.193,.074*d,.052,.049],[.243,.067*d,.042,.037],[.328,.039*d,0,0]]);
   }
   fold(rust,[[.117,.109*d,0,0],[.139,.109*d,.02,.059],[.161,.109*d,0,0]]);
  }
  fold(rust,[[.087,0,0,0],[.15,0,.042,.066],[.213,0,0,0]]);
  // Parçalı şerit tek yüzey olarak geri çekilir.
  fold(iron,[[.203,0,0,0],[.269,0,.042,.046],[.407,-.009,.029,.041],[.491,.013,0,0]],1);
  fold(iron,[[.412,.014,0,0],[.488,-.006,.028,.042],[.631,.002,.024,.039],[.691,-.013,0,0]],1);
  fold(iron,[[.645,.015,0,0],[.705,.009,.024,.037],[.855,-.008,.019,.032],[.966,-.014,0,0]],1);
  return pos.map((p,i)=>{
   const g=new THREE.BufferGeometry();
   g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(rgb[i],3));
   g.computeVertexNormals();return g.rotateZ(.29);
  });
 }
 function make(it){
  const i=+(it.rar>=2),geo=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  function part(g){
   const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:14,specular:0x17161a,emissive:0x030304});
   m.userData.tx13=1;const o=mesh(g,m,w);o.userData.ol=1;return o;
  }
  part(geo[0]);w.kor182={strip:part(geo[1]),t:0,cast:null};return w;
 }
 KIT182.set('Kül Kılıcı',{base:'Kül Kılıcı',m:'sword',make,life:.16,shine(k){
  const u=k.t/k.kit.life;
  k.strip.position.z=-.038*u*u;
  k.strip.material.specular.setHex(0x17161a).addScalar(.25*u*u);
 }});
}
