/* 192 · Ejder Kılıcı. İki kara mine kıvrımı arasında yüzen seladon pullar.
   Yalnız mevcut taban; ilk doğrulanmış Yarma temasını 182 bildirir. */
{
 const cache=[],mint=new THREE.Color(0x64dbb5);
 function carve(rich){
  const coal=[0x60677c,0x252c42,0x151a29,0x374056],jade=[0x78a8a0,0x355659,0x142d39,0x507b75],
   trim=[0xe0c392,0x977757,0x503c37,0xc4986a],pearl=[0xecf9da,0x75c7a6,0x317779,0x9fe3c2];
  const xyz=[[],[]],rgb=[[],[]],c=new THREE.Color();
  function tri(a,b,d,col,i){
   xyz[i].push(...a,...b,...d);c.setHex(col).convertSRGBToLinear().multiplyScalar(.67);
   for(let j=0;j<3;j++)rgb[i].push(c.r,c.g,c.b);
  }
  // Her pul iki eğimli yüz ve kırıklı bir dış kontur taşır.
  function fold(rows,palette,i=0){
   let last,wide;
   for(const [z,x,w,h]of rows){
    const row=[[x+w,0,z],[x+.42*w,.82*h,z],[x-.14*w,h,z],[x-w,0,z],[x-.14*w,-h,z],[x+.42*w,-.82*h,z]];
    if(last)for(let j=0;j<6;j++){
     const n=(j+1)%6,col=palette[j===4?3:j<3?j:5-j];
     if(wide)tri(last[j],last[n],row[n],col,i);
     if(w)tri(last[j],row[n],row[j],col,i);
    }
    last=row;wide=w;
   }
  }
  fold([[-.228,0,0,0],[-.166,0,.061,.045],[-.125,0,.033,.033],[.113,0,.032,.03],[.225,0,0,0]],coal);
  for(const z of [-.135,-.094,.075,.109])fold([[z-.019,0,0,0],[z,0,.048,.044],[z+.019,0,0,0]],trim);
  fold([[-.201,0,0,0],[-.163,0,.027,.055],[-.129,0,0,0]],jade);
  for(const d of [-1,1]){
   const fan=(p,col)=>fold(p.map(([z,x,w,h])=>[z,x*d,w,h]),col);
   fan([[.092,.019,0,0],[.192,.045,.067,.049],[.397,.097,.052,.039],[.587,.086,.031,.032],[.783,.043,.037,.03],[.918,.061,.029,.019],[1.185,.004,0,0]],coal);
   fan([[.239,.113,0,0],[.376,.139,.02,.022],[.559,.115,.013,.017],[.762,.079,0,0]],jade);
   fan([[.664,.058,0,0],[.86,.07,.017,.028],[1.18,.005,0,0]],jade);
   fan([[.078,.167,0,0],[.147,.114,.071,.038],[.256,.098,.066,.048],[.431,.204,0,0]],coal);
   fan([[.116,.148,0,0],[.199,.129,.032,.049],[.309,.14,.027,.035],[.415,.197,0,0]],trim);
   fan([[.177,.083,0,0],[.273,.094,.047,.048],[.378,.066,.016,.034],[.465,.068,0,0]],jade);
   if(rich){
    // İkinci kanat sırası: aralarda ışık geçen açık, kademeli bir siluet.
    fan([[.091,.246,0,0],[.203,.194,.071,.043],[.307,.215,.053,.031],[.46,.327,0,0]],coal);
    fan([[.189,.218,0,0],[.274,.244,.035,.04],[.348,.248,.022,.029],[.449,.32,0,0]],trim);
    fan([[.242,.223,0,0],[.32,.239,.021,.042],[.4,.289,0,0]],jade);
    fan([[.326,.128,0,0],[.414,.151,.043,.03],[.563,.171,.02,.021],[.745,.123,0,0]],coal);
    fan([[.368,.154,0,0],[.441,.173,.016,.029],[.546,.181,0,0]],trim);
   }
  }
  fold([[.068,0,0,0],[.193,0,.127,.067],[.321,0,.062,.053],[.397,0,0,0]],trim);
  fold([[.101,0,0,0],[.189,0,.101,.076],[.282,0,.06,.068],[.369,0,0,0]],coal);
  fold([[.13,0,0,0],[.208,0,.058,.091],[.276,0,.033,.079],[.324,0,0,0]],pearl,1);
  fold([[.154,0,0,0],[.213,0,.014,.105],[.282,0,0,0]],coal);
  for(const [z,x,w] of [[.421,.005,.037],[.565,-.009,.031],[.681,.001,.016],[.903,0,.018]])
   fold([[z-.057,x*.3,0,0],[z,x,w,.027],[z+.061,x*.3,0,0]],pearl,1);
  return xyz.map((p,i)=>{
   const g=new THREE.BufferGeometry();
   g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(rgb[i],3));g.computeVertexNormals();
   return g.rotateZ(.32);
  });
 }
 function make(it){
  const i=+(it.rar>=2),geo=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  const part=g=>{
   const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:27,specular:0x181c20,emissive:0x020405});
   m.userData.tx13=1;const o=mesh(g,m,w);o.userData.ol=1;return o;
  };
  part(geo[0]);w.kor182={gem:part(geo[1]),t:0,cast:null};return w;
 }
 KIT182.set('Ejder Kılıcı',{base:'Ejder Kılıcı',m:'sword',make,life:.17,shine(k){
  const u=k.t/k.kit.life;
  k.gem.material.emissive.setHex(0x020405).lerp(mint,u*u);
 }});
}
