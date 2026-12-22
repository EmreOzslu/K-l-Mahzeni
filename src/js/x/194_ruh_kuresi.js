/* 194 · Ruh Küresi: bronz meridyenlerde sıkışmış bir fırtına.
   Sol elde iki opak parça; ışık, saydam kabuk ve sürekli güncelleme yok. */
{
 const cache=[],tau=2*Math.PI;
 function cage(rich){
  const pieces=[],stone=new THREE.OctahedronGeometry(1),brass=0xb98457,gold=0xf3d49c,ink=0x353449,opal=0x9be5e6;
  function add(color,g,...args){const p=PT(g,...args);p.tint=color;pieces.push(p);}
  function hoop(r,width,tilt,color,start=0,span=tau){
   const g=new THREE.TorusGeometry(r,width,5,Math.ceil(24*span/tau),span);
   add(color,g.rotateZ(start).rotateX(Math.PI/2).rotateZ(tilt));
  }
  hoop(.16,.014,.42,brass);hoop(.155,.009,-.94,gold);
  for(const d of [-1,1]){
   add(ink,stone,0,0,.153*d,0,0,.42,.051,.044,.061);
   add(gold,stone,0,0,.169*d,0,0,.42,.051,.042,.026);
   add(opal,stone,0,0,.183*d,0,0,.42,.033,.025,.05);
   add(gold,stone,.145*d,.065*d,0,0,0,.42,.033,.028,.052);
   add(ink,stone,.148*d,.067*d,0,0,0,.42,.039,.019,.031);
  }
  // Kırık yörünge: asimetrik iki yay ve aradaki asılı mihenk taşları.
  if(rich){
   hoop(.215,.016,-.28,brass,-.33,2.69);
   hoop(.215,.01,-.28,gold,2.81,1.04);
   for(const a of [-.33,.34,1.17,2.36,2.81,3.85]){
    const x=.215*Math.cos(a),z=.215*Math.sin(a);
    add(ink,stone,x*.961,-x*.276,z,0,Math.PI/2-a,-.28,.029,.027,.054);
    add(gold,stone,x*.961,-x*.276,z,0,Math.PI/2-a,-.28,.018,.032,.043);
   }
   add(opal,stone,-.175,.05,.113,0,.54,0,.022,.022,.037);
   add(gold,stone,.232,-.065,.081,0,.18,0,.018,.018,.062);
  }
  const g=mergeParts(pieces),rgb=[],c=new THREE.Color();
  for(const p of pieces){
   c.setHex(p.tint).convertSRGBToLinear().multiplyScalar(.7);
   const n=p.g.index?p.g.index.count:p.g.attributes.position.count;
   for(let i=0;i<n;i++)rgb.push(c.r,c.g,c.b);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));return g;
 }
 // Yüzeydeki sis kıvrımları bir kez hesaplanır; iki nadirlik de aynı taşı kullanır.
 function cloud(){
  const g=new THREE.IcosahedronGeometry(1,3),v=g.attributes.position,rgb=[];
  const [night,smoke,ice]=[0x191e37,0x546080,0xb7eced].map(n=>new THREE.Color(n).convertSRGBToLinear()),c=new THREE.Color();
  for(let i=0;i<v.count;i++){
   const x=v.getX(i),y=v.getY(i),z=v.getZ(i),curl=Math.sin(4*x+3*y+Math.sin(6*z)),wave=z+.22*curl-.14*Math.cos(5*y-3*x);
   const r=.123+.009*curl+.007*Math.sin(6*y+4*z);
   v.setXYZ(i,x*r,y*r,z*r);
   c.copy(night).lerp(smoke,.47+.45*curl).lerp(ice,Math.exp(-12*wave*wave));
   rgb.push(c.r,c.g,c.b);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));g.computeVertexNormals();return g;
 }
 let vapor;
 function make(it){
  const i=+(it.rar>=2),w=new THREE.Group();w.name=it.base;w.userData.silah72=1;
  const part=(g,m)=>{m.userData.tx13=1;const o=mesh(g,m,w,0,.063,.19);o.userData.ol=1;return o;};
  const ring=part(cache[i]||(cache[i]=cage(i)),new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,specular:0x241d15,emissive:0x040304}));
  const gem=part(vapor||(vapor=cloud()),new THREE.MeshBasicMaterial({vertexColors:true}));
  w.kor182={ring,gem,t:0,shots:new WeakSet()};return w;
 }
 // Asayla aynı doğrudan Kıvılcım Oku denetimi; her kürenin atışları ayrı.
 const kit={base:'Ruh Küresi',cls:'cadi',m:'orb',make,projectile:KIT182.get('Kıyamet Asası').projectile,life:.24,shine(k){
  const u=k.t/k.kit.life,p=4*u*(1-u);
  k.ring.rotation.z=.31*p;k.gem.rotation.z=-.79*p;k.gem.scale.setScalar(1+.071*p);
  k.gem.material.color.setScalar(1+.32*u*u);
 }};
 KIT182.set(kit.base,kit);
 const cast=uCast;uCast=function(s){
  const k=P?.rig?.weapon?.kor182,r=cast.apply(this,arguments);
  if(k?.kit===kit&&s?.sk===SKILLS.c_kivilcim)k.shots.add(s);
  return r;
 };
}
