/* 204 · Kül Mızrağı. Geçit alayının küt damgası; kül ağacı, yıpranmış tunç
   ve iki yüzde oynayan mat taş. Nadir kalıpta köşeler basamaklıdır. */
{
 const cache=[];
 function carve(rich){
  const ash=0x826354,coal=0x443536,grey=0x636475,rust=0x996549,bronze=0xc59261,
   cloth=0x834437,ink=0x322e3c,stone=0x809296,chip=0xc8c2aa;
  const group=[[],[]],box=new THREE.BoxGeometry(),cut=new THREE.OctahedronGeometry(1);
  function put(i,tint,g,...pose){const p=PT(g,...pose);p.tint=tint;group[i].push(p);}
  function band(z,h,r,c){put(0,c,new THREE.CylinderGeometry(r,r*.93,h,6),0,0,z,Math.PI/2);}
  function panel(c,x,z,w,h,b,tilt=0){put(0,c,box,x,0,z,0,tilt,0,w,b,h);}
  band(.351,1.49,.034,ash);
  band(-.018,.28,.036,coal);
  for(const z of [-.363,-.142,.118,.76,.938])band(z,.039,.042,rust);
  band(1.035,.179,.051,coal);
  band(1.071,.067,.063,bronze);
  // Yakanın altında farklı boyda iki yıpranmış kumaş ucu.
  for(const d of [-1,1]){
   put(0,cloth,cut,.068*d,0,d<0?.911:.943,0,-d*.29,0,.04,.027,d<0?.167:.132);
   put(0,rust,cut,.05*d,0,1.026,0,-d*.28,0,.023,.044,.073);
   panel(grey,d*.065,1.127,.056,.167,.071,d*.59);
  }
  panel(ink,0,1.249,.204,.228,.072);
  for(const d of [-1,1]){
   panel(rust,d*.112,1.248,.029,.214,.095);
   panel(bronze,0,1.248+d*.103,.217,.027,.102);
   for(const t of [-1,1]){
    put(0,ash,cut,d*.107,0,1.248+t*.103,0,0,0,.037,.064,.033);
    if(!rich)continue;
    panel(grey,d*.146,1.248+t*.088,.065,.117,.079);
    panel(rust,d*.121,1.248+t*.139,.102,.04,.084);
    put(0,bronze,cut,d*.152,0,1.248+t*.11,0,0,0,.034,.061,.047);
   }
   if(rich)panel(coal,d*.173,1.248,.029,.143,.053);
   put(1,stone,box,0,.044*d,0,0,.785,0,.086,.019,.086);
   put(1,chip,cut,0,.051*d,0,0,0,0,.018,.015,.046);
  }
  return group.map(parts=>{
   const g=mergeParts(parts),rgb=new Float32Array(g.attributes.position.count*3),c=new THREE.Color();let n=0;
   for(const p of parts){
    c.setHex(p.tint).convertSRGBToLinear().multiplyScalar(.69);
    const end=n+(p.g.index?p.g.index.count:p.g.attributes.position.count);
    for(;n<end;n++)c.toArray(rgb,n*3);
   }
   g.setAttribute('color',new THREE.BufferAttribute(rgb,3));return g;
  });
 }
 function make(it){
  const i=+(it.rar>=2),geo=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  function part(g,z=0){
   const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:16,specular:0x14151b,emissive:0x030302});
   m.userData.tx13=1;const o=mesh(g,m,w,0,0,z);o.userData.ol=1;o.rotation.set(0,0,.68,'ZXY');return o;
  }
  part(geo[0]);w.kor182={seal:part(geo[1],1.248),t:0,cast:null};return w;
 }
 // Falanks'ın Delici Dürtüş denetimi, yalnız bu eşyada yakalanan asıl kullanım.
 const kit={base:'Kül Mızrağı',cls:'rahibe',m:'spear',make,projectile:KIT182.get('Falanks Kargısı').projectile,life:.18,shine(k){
  const u=k.t/k.kit.life;
  k.seal.rotation.y=2.8*u*(1-u);
  k.seal.material.specular.setHex(0x14151b).addScalar(.22*u*u);
 }};
 KIT182.set(kit.base,kit);
 const cast=uCast;uCast=function(s){
  const k=P?.rig?.weapon?.kor182,out=cast.apply(this,arguments);
  if(k?.kit===kit){k.cast=s?.sk===SKILLS.m_durtus?s:null;k.stamp=P.actStamp;}
  return out;
 };
}
