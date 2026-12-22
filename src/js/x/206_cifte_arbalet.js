/* 206 · Çifte Arbalet. Karşılıklı iki tılsım levhası, pirinç telkâri ve
   lacivert mine. Nadirde kenarlara açık, üç basamaklı birer arma eklenir. */
{
 const cache=[];
 function carve(rich){
  const ink=0x282437,iron=0x565064,edge=0xb98958,gilt=0xe0bf86,umber=0x785042,
   enamel=0x24506a,sea=0x578f98,opal=0xc3dfce,groups=[[],[]];
  const tile=new THREE.BoxGeometry(),die=new THREE.OctahedronGeometry(1),disc=new THREE.CylinderGeometry(1,1,1,6);
  function put(i,tint,g,x,y,z,w,h,b,a=0){
   const p=PT(g,x,y,z,0,a,0,w,h,b);p.tint=tint;groups[i].push(p);
  }
  put(0,ink,disc,0,0,.098,.063,.073,.29);
  put(0,umber,tile,0,.034,.015,.079,.033,.34);
  for(const z of [-.127,.078,.216])put(0,edge,tile,0,.021,z,.113,.073,.028);
  put(0,iron,die,0,.012,.389,.135,.081,.218);
  put(0,edge,die,0,.063,.392,.069,.047,.175);
  put(0,ink,die,0,.091,.383,.041,.026,.088);
  for(const d of [-1,1]){
   const x=.195*d;
   put(0,ink,disc,x,.017,.4,.151,.069,.192);
   put(0,edge,disc,x,.054,.4,.147,.018,.188);
   put(0,enamel,disc,x,.066,.4,.133,.013,.167);
   put(0,sea,disc,x,.074,.4,.104,.009,.129);
   put(0,ink,disc,x,.08,.4,.097,.009,.121);
   for(const t of [-1,1]){
    put(0,gilt,die,x,.073,.4+.15*t,.023,.018,.036);
    put(0,edge,tile,x+.084*d,.075,.4+.088*t,.011,.019,.105,-d*t*.78);
    if(rich){
     put(0,iron,tile,x+.127*d,.014,.4+t*.074,.061,.073,.178,t*d*.17);
     put(0,gilt,die,x+.134*d,.055,.4+t*.12,.041,.019,.078);
     put(0,edge,tile,x+.171*d,.029,.4+t*.098,.079,.023,.022,d*t*.53);
    }
   }
   if(rich){
    put(0,edge,tile,x+.206*d,.03,.4,.028,.036,.167);
    put(0,iron,die,x+.209*d,.042,.4,.048,.049,.091);
    put(0,opal,die,x+.209*d,.071,.4,.027,.024,.043);
   }
   // İki levhanın ortasındaki düz mühürler tek parça olarak karşılıklı kayar.
   put(1,gilt,tile,x,0,0,.102,.012,.102,.785);
   put(1,enamel,tile,x,.008,0,.081,.008,.081,.785);
   put(1,opal,die,x,.014,0,.018,.009,.045);
  }
  return groups.map(parts=>{
   const g=mergeParts(parts),rgb=new Float32Array(g.attributes.position.count*3),c=new THREE.Color();let n=0;
   for(const p of parts){
    c.setHex(p.tint).convertSRGBToLinear().multiplyScalar(.71);
    const end=n+(p.g.index?p.g.index.count:p.g.attributes.position.count);
    for(;n<end;n++)c.toArray(rgb,n*3);
   }
   g.setAttribute('color',new THREE.BufferAttribute(rgb,3));return g;
  });
 }
 function make(it){
  const i=+(it.rar>=2),geo=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  function part(g,y=0,z=0){
   const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:23,specular:0x14161d,emissive:0x020304});
   m.userData.tx13=1;const o=mesh(g,m,w,0,y,z);o.userData.ol=1;return o;
  }
  part(geo[0]);w.kor182={seals:part(geo[1],.092,.4),t:0,cast:null};return w;
 }
 // Saçma Atış'ın özgün koni teması. Özel lances, yankı ve alan komboları hariç.
 function contact(k,e,s,o){
  if(!s||s!==k.cast||!o||MODE!=='play'||P.cls!=='arbalet'||P.dead||P.roll>0||P.pend||!P.act||
     P.actStamp!==k.stamp||P.actSk!==s.sk||o.fx!==P.x||o.fz!==P.z||o.kb!==3||typeof o.noLuck!=='boolean')return false;
  k.cast=null;return true;
 }
 const kit={m:'xbow',base:'Çifte Arbalet',cls:'arbalet',make,projectile:contact,life:.2,shine(k){
  const u=k.t/k.kit.life,p=4*u*(1-u);
  k.seals.rotation.y=.21*p;k.seals.scale.x=1-.083*p;
  k.seals.material.specular.setHex(0x14161d).addScalar(.21*u*u);
 }};
 KIT182.set(kit.base,kit);
 const cast=uCast;uCast=function(s){
  const k=P?.rig?.weapon?.kor182,out=cast.apply(this,arguments);
  if(k?.kit===kit){k.cast=s?.sk===SKILLS.b_sacma?s:null;k.stamp=P.actStamp;}
  return out;
 };
}
