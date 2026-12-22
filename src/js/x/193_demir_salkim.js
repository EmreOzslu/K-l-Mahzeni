/* 193 · Demir Salkım. Üç mühür yaprağı altında asılı arma damlaları;
   nadirde içi boş ikinci bir taç. Sadece ilk Zincir Savuruşu temasında açılır. */
{
 const cache=[],tilt=.47;
 function carve(rich){
  const night=[0x748197,0x324051,0x182233,0x485063],salt=[0x98d6c4,0x4f9289,0x1d4149,0x39736c],
   brass=[0xf1d199,0xb57b50,0x5d3d35,0xd39d6a],garnet=[0xb27378,0x73394d,0x3d273c,0x935569];
  const xyz=[[],[]],rgb=[[],[]],c=new THREE.Color();
  function tri(a,b,d,color,i){
   xyz[i].push(...a,...b,...d);c.setHex(color).convertSRGBToLinear().multiplyScalar(.69);
   for(let j=0;j<3;j++)rgb[i].push(c.r,c.g,c.b);
  }
  function petal(i,rows,palette){
   let prev,wide;
   for(const [z,x,w,h,y=0]of rows){
    const row=[[x+w,y,z],[x+w*.59,y+h*.74,z],[x,y+h,z],[x-w*.68,y+h*.75,z],
     [x-w,y,z],[x-w*.68,y-h*.75,z],[x,y-h,z],[x+w*.59,y-h*.74,z]];
    if(prev)for(let j=0;j<8;j++){
     const k=(j+1)%8,col=palette[j<4?j:7-j];
     if(wide)tri(prev[j],prev[k],row[k],col,i);
     if(w)tri(prev[j],row[k],row[j],col,i);
    }
    prev=row;wide=w;
   }
  }
  petal(0,[[-.178,0,0,0],[-.114,0,.049,.043],[.155,0,.033,.033],[.24,0,.054,.045],[.344,0,0,0]],night);
  for(const z of [-.104,.128,.179])petal(0,[[z-.018,0,0,0],[z,0,.051,.049],[z+.018,0,0,0]],brass);
  petal(0,[[.129,0,0,0],[.218,0,.099,.057],[.289,0,.064,.066],[.348,0,0,0]],salt);
  for(const d of [-1,0,1]){
   const x=d*.183,center=!d,z=center?.364:.225,y=center?.038:-.021;
   petal(0,[[.191,0,0,0],[.291,x*.63,.055,.049],[.38,x,.04,.037],[.443,x,0,0]],night);
   petal(0,[[.254,x*.49,0,0],[.328,x*.91,.033,.055],[.42,x,0,0]],brass);
   // Her armanın iki yüzünde sır, koyu mine ve ince bir baklava.
   const crest=(rows,pal)=>petal(1,rows.map(([s,w,h])=>[z+s,x,w,h,y]),pal);
   crest([[-.165,0,0],[-.082,.046,.051],[-.035,.089,.066],[.051,.073,.056],[.143,0,0]],night);
   crest([[-.103,0,0],[-.068,.071,.062],[-.053,.086,.065],[-.029,0,0]],brass);
   crest([[-.077,0,0],[-.008,.068,.08],[.022,.056,.071],[.129,0,0]],center?garnet:salt);
   crest([[-.063,0,0],[.004,.029,.092],[.089,0,0]],brass);
   crest([[-.035,0,0],[.002,.016,.098],[.05,0,0]],night);
   if(rich){
    crest([[.046,0,0],[.098,.044,.038],[.175,0,0]],brass);
    crest([[.078,0,0],[.137,.025,.029],[.22,0,0]],salt);
   }
  }
  if(rich)for(const d of [-1,1]){
   const fan=(rows,pal)=>petal(0,rows.map(([z,x,w,h])=>[z,d*x,w,h]),pal);
   fan([[.179,.042,0,0],[.208,.181,.055,.039],[.319,.301,.025,.026],[.412,.268,0,0]],brass);
   fan([[.199,.125,0,0],[.262,.218,.034,.041],[.345,.288,0,0]],salt);
   fan([[.123,.197,0,0],[.19,.199,.037,.035],[.25,.235,0,0]],garnet);
   fan([[.211,.042,0,0],[.304,.116,.019,.069],[.364,.148,0,0]],brass);
  }
  return xyz.map((p,i)=>{
   const g=new THREE.BufferGeometry();
   g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(rgb[i],3));g.computeVertexNormals();
   return g;
  });
 }
 function make(it){
  const i=+(it.rar>=2),geo=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  const part=g=>{
   const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:25,specular:0x15161d,emissive:0x030405});
   m.userData.tx13=1;const o=mesh(g,m,w);o.userData.ol=1;return o;
  };
  part(geo[0]);const seals=part(geo[1]);seals.position.z=.41;seals.rotation.x=tilt;
  w.kor182={seals,t:0,cast:null};return w;
 }
 KIT182.set('Demir Salkım',{base:'Demir Salkım',m:'flail',cls:'bekci',arc:'z_savur',make,life:.21,shine(k){
  const u=k.t/k.kit.life;
  k.seals.scale.x=1+.09*4*u*(1-u);
  k.seals.rotation.z=.19*u*Math.sin((1-u)*Math.PI*2);
  k.seals.material.specular.setHex(0x15161d).addScalar(.22*u*u);
 }});
}
