/* 203 · Ölüm Tırpanı. Yıkanmış ahşap, yarım fosil ve çentikli yas halkası.
   Nadirde iki kaburga uzar; Kıyamet'in açık çemberi ve ruh taşları burada yok. */
{
 const cache=[];
 function carve(rich){
  const wood=[0x996e50,0x6a4737,0x392830,0x744f40],bone=[0xe1d1ae,0xb8a68a,0x827468,0xc2a884],
   ash=[0x786968,0x483e41,0x2d2830,0x5a4e4b],cord=[0xa27054,0x754738,0x482833,0x865041];
  const pos=[[],[]],rgb=[[],[]],c=new THREE.Color();
  function tri(a,b,q,col,i){
   pos[i].push(...a,...b,...q);c.setHex(col).convertSRGBToLinear().multiplyScalar(.65);
   for(let j=0;j<3;j++)rgb[i].push(c.r,c.g,c.b);
  }
  function rib(p,rows,i=0){
   let prev,wide;
   for(const [z,y,w,h,t=0]of rows){
    const dx=w*Math.cos(t),dy=w*Math.sin(t);
    const row=[[h,y,z],[0,y+dx,z+dy],[-h,y,z],[0,y-dx,z-dy]];
    if(prev)for(let j=0;j<4;j++){
     const n=(j+1)%4;
     if(wide)tri(prev[j],prev[n],row[n],p[j],i);
     if(w)tri(prev[j],row[n],row[j],p[j],i);
    }
    prev=row;wide=w;
   }
  }
  rib(wood,[[-.353,-.018,0,0],[-.291,0,.053,.046],[-.211,0,.034,.031],[.347,0,.034,.035],
   [.456,.013,.044,.036],[.644,-.009,.036,.036],[.838,.018,.052,.046],[1.028,-.003,.053,.042],[1.146,.029,0,0]]);
  rib(ash,[[.33,0,0,0],[.484,.029,.019,.034],[.635,.012,.023,.024],[.736,-.027,0,0]]);
  for(const z of [-.253,-.172,.139,.302,.633,.662])
   rib(cord,[[z-.021,0,0,0],[z,0,.051,.047],[z+.023,0,0,0]]);
  // Koyu cila ve fosil kabuk iki ayrı kabartmadır.
  rib(ash,[[.818,.017,0,0],[.965,.031,.089,.062],[1.094,-.034,.085,.051,.69],
   [1.158,-.171,.072,.044,1.38],[1.137,-.345,.061,.039,1.85],[1.046,-.477,.049,.029,2.32],[.879,-.526,0,0,3]]);
  rib(bone,[[.932,.062,0,0],[1.077,-.027,.058,.063,.57],[1.133,-.171,.057,.049,1.37],
   [1.096,-.317,.047,.043,2.03],[1.034,-.438,.035,.031,2.28],[.878,-.532,0,0,3]]);
  rib(wood,[[.93,.014,0,0],[1.042,.022,.047,.069,.45],[1.123,-.092,.023,.037,1.18],[1.134,-.204,0,0,1.4]]);
  if(rich){
   for(let j=0;j<2;j++){
    const k=j*.069;
    rib(ash,[[.921,.015,0,0],[1.053,.122-k,.039,.048],[1.178,.089-k,.048,.041,.56],
     [1.236+k,-.017-k,.037,.031,1.12],[1.27+k,-.151-k*(1+j),0,0,1.5]]);
    rib(bone,[[1.043,.117-k,0,0],[1.172,.091-k,.02,.046,.56],[1.233+k,-.017-k,.019,.034,1.12],
     [1.258+k,-.122-k,0,0,1.45]]);
   }
  }
  rib(ash,[[-.117,0,0,0],[-.063,0,.072,.062],[.066,.016,.071,.063],[.128,.017,0,0]],1);
  for(const z of [-.045,.004,.052])
   rib(bone,[[z-.018,0,0,0],[z,.007,.079,.071],[z+.008,.014,0,0]],1);
  return pos.map((p,i)=>{
   const g=new THREE.BufferGeometry();
   g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(rgb[i],3));
   g.computeVertexNormals();return g;
  });
 }
 function make(it){
  const i=+(it.rar>=2),geo=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  function part(g,z=0){
   const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:14,specular:0x171416,emissive:0x040303});
   m.userData.tx13=1;const o=mesh(g,m,w,0,0,z);o.userData.ol=1;return o;
  }
  part(geo[0]);w.kor182={band:part(geo[1],.798),t:0,cast:null};return w;
 }
 KIT182.set('Ölüm Tırpanı',{base:'Ölüm Tırpanı',cls:'rahip',m:'scythe',arc:'r_kesik',make,life:.19,shine(k){
  const u=k.t/k.kit.life;
  k.band.rotation.z=2.7*u*(1-u);
  k.band.material.specular.setHex(0x171416).addScalar(.22*u*u);
 }});
}
