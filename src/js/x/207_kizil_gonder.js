/* 207 · Kızıl Gönder. Tören bayrağı: katlanmış al kumaş üzerine boyalı
   yarık güneş. Nadir kalıpta dış kabartmalar ve ikinci bir kısa flama. */
{
 const cache=[];
 function carve(rich){
  const plum=0x451b2d,ruby=0x923147,red=0xbe3940,brass=0xad6f48,gold=0xe6b773,
   dark=0x302c3b,iron=0x626372,bone=0xf5dfb2,tile=new THREE.BoxGeometry(),die=new THREE.OctahedronGeometry(1);
  const parts=[],c=new THREE.Color();
  function put(tint,g,...a){const p=PT(g,...a);p.tint=tint;parts.push(p);}
  function band(z,h,r,tint){put(tint,new THREE.CylinderGeometry(r,r*.92,h,6),0,0,z,Math.PI/2);}
  band(.328,1.45,.034,dark);
  for(const z of [-.37,-.139,.105,.687,.844,.997])band(z,.041,.043,brass);
  band(.913,.096,.048,ruby);
  put(plum,die,0,0,1.207,0,0,0,.109,.054,.286);
  for(const d of [-1,1]){
   put(brass,die,.074*d,0,1.233,0,-.23*d,0,.039,.05,.183);
   put(red,die,0,.029*d,1.224,0,0,0,.072,.045,.235);
   put(gold,die,0,.061*d,1.185,0,0,0,.037,.025,.083);
   put(iron,tile,.084*d,0,1.056,0,.57*d,0,.043,.063,.189);
   if(rich){
    put(brass,die,.146*d,0,1.098,0,.2*d,0,.046,.049,.156);
    put(iron,die,.153*d,0,1.152,0,-.37*d,0,.037,.036,.126);
    put(bone,die,.135*d,0,1.045,0,0,0,.027,.062,.057);
   }
  }
  const body=mergeParts(parts),rgb=[];
  for(const p of parts){
   c.setHex(p.tint).convertSRGBToLinear().multiplyScalar(.69);
   const n=p.g.index?p.g.index.count:p.g.attributes.position.count;
   for(let i=0;i<n;i++)rgb.push(c.r,c.g,c.b);
  }
  body.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  // Aynı kıvrımlar üzerinde boyalı desen; ayrı doku, saydamlık ve ışık yok.
  const pos=[],paint=[];
  function tri(a,b,d,col){
   pos.push(...a,...b,...d);c.setHex(col).convertSRGBToLinear().multiplyScalar(.8);
   for(let i=0;i<3;i++)paint.push(c.r,c.g,c.b);
  }
  function cloth(side,k){
   const x=[.018,.086,.168,.256,.322],y=[0,.047,-.018,.038,.012],z=[-.077,-.031,-.053,-.111,-.048];
   const point=(i,v)=>[x[i]*side*k,y[i]*side,k*(z[i]-.21+v*.24)];
   for(let i=0;i<4;i++){
    const tone=[ruby,red,ruby,red][i],a=point(i,0),b=point(i+1,0),d=point(i+1,1),e=point(i,1);
    const l=point(i,.45),r=point(i+1,.45),u=point(i,.9),v=point(i+1,.9);
    const h=point(i===1?i+1:i,.78),j=point(i===1?i+1:i,.12);
    if(i===1||i===2){
     const t=i===1?l:r,m=i===1?r:l;
     tri(a,b,j,tone);tri(t,i===1?a:b,j,tone);tri(t,j,m,i===1?gold:brass);tri(t,m,h,i===1?bone:gold);
     tri(u,v,h,tone);tri(t,i===1?u:v,h,tone);
    }else{tri(a,b,v,tone);tri(a,v,u,tone);}
    tri(u,v,d,brass);tri(u,d,e,gold);
    tri(a,b,[b[0],b[1],b[2]-k*(i%2?.047:.148)],tone);
   }
  }
  cloth(1,1);if(rich)cloth(-1,.61);
  const flag=new THREE.BufferGeometry();
  flag.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));flag.setAttribute('color',new THREE.Float32BufferAttribute(paint,3));flag.computeVertexNormals();
  return [body,flag];
 }
 function make(it){
  const i=+(it.rar>=2),geo=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  function part(g,z=0){
   const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:z?4:19,specular:0x130f18,emissive:0x030203,side:z?THREE.DoubleSide:THREE.FrontSide});
   m.userData.tx13=1;const o=mesh(g,m,w,0,0,z);o.userData.ol=1;o.rotation.set(0,0,.56,'ZXY');return o;
  }
  part(geo[0]);w.kor182={flag:part(geo[1],.99),t:0,shots:new WeakSet(),marks:new WeakSet()};return w;
 }
 function projectile(k,e,s,o){
  if(!o||P.dead||P.cls!=='rahibe'||MODE!=='play'||!k.shots.has(s))return false;
  for(let i=PROJ.length-1;i>=0;i--){
   const p=PROJ[i];
   if(p.s===s&&p.own==='p'&&p.kind==='arrowbig'&&k.marks.has(p)&&p.hit.has(e)&&o.fx===p.x-p.vx&&o.fz===p.z-p.vz)return k.shots.delete(s);
  }
  return false;
 }
 const kit={m:'spear',base:'Kızıl Gönder',cls:'rahibe',make,projectile,life:.24,shine(k){
  const u=k.t/k.kit.life,p=4*u*(1-u);
  k.flag.rotation.y=-.24*p;k.flag.rotation.x=.32*p*(2*u-1);
 }};
 KIT182.set(kit.base,kit);
 // Mızrak Fırlatışı: ikincil Yaylım Ateşi de aynı türü ve s örneğini kullanabilir.
 const cast=uCast,proj=ARCH.proj;
 uCast=function(s){
  const k=P?.rig?.weapon?.kor182,out=cast.apply(this,arguments);
  if(k?.kit===kit&&s?.sk===SKILLS.m_firlat)k.shots.add(s);
  return out;
 };
 ARCH.proj=function(s){
  const k=P?.rig?.weapon?.kor182,n=PROJ.length,out=proj.apply(this,arguments);
  if(k?.kit===kit&&k.shots.has(s))for(let i=n;i<PROJ.length;i++){
   const p=PROJ[i];if(p.s===s&&p.own==='p'&&p.kind==='arrowbig')k.marks.add(p);
  }
  return out;
 };
}
