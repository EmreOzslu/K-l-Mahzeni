/* 205 · Ay Kanatları. Biri öbürünün yansıması olan iki mat cam yelpaze;
   nadirde üst üste binen ikinci sıra. Üç yansımadan yalnız ilk temas açar. */
{
 const cache=[];
 function carve(rich){
  const ink=[0x615775,0x292337,0x1a1727,0x413554],rim=[0xd6bf90,0x9d755c,0x63464a,0xc59671],
   lilac=[0xe0d8eb,0xa494cc,0x635380,0xc1a4d0],plum=[0xc596bc,0x825b94,0x453457,0x976499],
   pearl=[0xe4ecf6,0xabb1d4,0x676793,0xb8b2dc];
  const pos=[[],[]],rgb=[[],[]],c=new THREE.Color();
  function facet(pal,rows,i=0){
   const tri=(a,b,d,color)=>{
    pos[i].push(...a,...b,...d);c.setHex(color).convertSRGBToLinear().multiplyScalar(.72);
    for(let n=0;n<3;n++)rgb[i].push(c.r,c.g,c.b);
   };
   let prev,wide;
   for(const [z,y,w,h,x=0]of rows){
    const row=[[x+h,y,z],[x,y+w,z],[x-h,y,z],[x,y-w,z]];
    if(prev)for(let j=0;j<4;j++){
     const k=(j+1)%4;
     if(wide)tri(prev[j],prev[k],row[k],pal[j]);
     if(w)tri(prev[j],row[k],row[j],pal[j]);
    }
    prev=row;wide=w;
   }
  }
  facet(ink,[[-.13,0,0,0],[-.09,0,.037,.035],[.077,0,.035,.035],[.149,0,.086,.049],[.235,0,0,0]]);
  for(const z of [-.088,.076,.111])facet(rim,[[z-.018,0,0,0],[z,0,.049,.039],[z+.018,0,0,0]]);
  // Üst kanatta iki ayrı tepe, aralarında açık bir çentik.
  facet(ink,[[.09,0,0,0],[.215,.049,.1,.033],[.38,.085,.086,.031],[.5,.14,0,0]]);
  facet(lilac,[[.129,.027,0,0],[.261,.111,.085,.05],[.424,.163,.064,.028],[.523,.151,0,0]]);
  facet(pearl,[[.188,.008,0,0],[.297,.022,.051,.039],[.437,.013,.033,.023],[.465,-.018,0,0]]);
  facet(rim,[[.14,.036,0,0],[.229,.158,.021,.019],[.317,.207,0,0]]);
  for(const d of [-1,1]){
   facet(plum,[[.115,0,0,0],[.231,.067,.04,.018,d*.047],[.417,.15,0,0,d*.034]]);
   facet(pearl,[[.093,0,0,0],[.147,0,.034,.024,d*.048],[.185,0,0,0,d*.049]]);
   if(!rich)continue;
   facet(plum,[[.139,.049,0,0],[.249,.172,.071,.031,d*.025],[.309,.257,.034,.017,d*.041],[.356,.285,0,0,d*.046]]);
   facet(pearl,[[.182,.089,0,0],[.285,.163,.047,.026,d*.045],[.409,.267,0,0,d*.055]]);
   facet(rim,[[.179,.069,0,0],[.248,.096,.014,.017,d*.065],[.318,.172,0,0,d*.072]]);
  }
  // Alt dilimlerin yerel başlangıcı ortak. Açı, tüm hareket boyunca elde sabit.
  facet(plum,[[0,0,0,0],[.093,-.053,.068,.034],[.21,-.116,.056,.028],[.274,-.171,0,0]],1);
  facet(lilac,[[.014,-.018,0,0],[.106,-.115,.049,.023],[.138,-.189,0,0]],1);
  if(rich)facet(pearl,[[.04,-.053,0,0],[.163,-.16,.04,.026],[.213,-.21,.034,.019],[.231,-.258,0,0]],1);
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
   const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:18,specular:0x171420,emissive:0x040305});
   m.userData.tx13=1;const o=mesh(g,m,w,0,0,z);o.userData.ol=1;o.rotation.set(0,0,.52,'ZXY');return o;
  }
  part(geo[0]);w.kor182={fan:part(geo[1],.147),t:0,shots:new WeakSet(),marks:new WeakSet()};return w;
 }
 function projectile(k,e,s,o){
  if(!o||P.dead||MODE!=='play'||P.cls!=='dansci'||!k.shots.has(s))return false;
  for(let i=PROJ.length-1;i>=0;i--){
   const p=PROJ[i];
   if(p.s===s&&p.own==='p'&&p.kind==='sword'&&k.marks.has(p)&&p.hit.has(e)&&o.fx===p.x-p.vx&&o.fz===p.z-p.vz)return k.shots.delete(s);
  }
  return false;
 }
 const kit={m:'blades',base:'Ay Kanatları',cls:'dansci',make,projectile,life:.23,shine(k){
  const u=k.t/k.kit.life,a=1.08*u*(1-u);
  k.fan.rotation.x=a;if(k.twin)k.twin.rotation.x=a;
  k.fan.material.specular.setHex(0x171420).addScalar(.16*u*u);
 }};
 KIT182.set(kit.base,kit);
 // 99w'nin aynalanmış sol yuvasını ve 191/199'un kendi eşleşmelerini koru.
 const equip=setWeapon;setWeapon=function(r,m){
  const out=equip.apply(this,arguments),k=r?.weapon?.kor182;
  if(m==='blades'&&r===P?.rig&&k?.kit===kit&&r.weaponL10){
   const left=r.weaponL10;
   left.clear();left.name=kit.base;
   for(const o of r.weapon.children){
    const twin=o.clone(false);left.add(twin);if(o===k.fan)k.twin=twin;
   }
  }
  return out;
 };
 // Ay Yayı: bedeli ödenen özgün üçlü. Yankı ve başka kaynaktaki yansımaları dışla.
 const cast=uCast,proj=ARCH.proj;
 uCast=function(s){
  const k=P?.rig?.weapon?.kor182,out=cast.apply(this,arguments);
  if(k?.kit===kit&&s?.sk===SKILLS.y_yay)k.shots.add(s);
  return out;
 };
 ARCH.proj=function(s){
  const k=P?.rig?.weapon?.kor182,n=PROJ.length,out=proj.apply(this,arguments);
  if(k?.kit===kit&&k.shots.has(s))for(let i=n;i<PROJ.length;i++){
   const p=PROJ[i];if(p.s===s&&p.own==='p'&&p.kind==='sword')k.marks.add(p);
  }
  return out;
 };
}
