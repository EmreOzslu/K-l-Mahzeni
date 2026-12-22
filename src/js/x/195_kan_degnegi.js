/* 195 · Kan Değneği. Kemik halkalarda nar taneleri, nadirde yana açılan oyma taç.
   Kemik Mızrağı'nın ilk doğrudan temasında yalnız çekirdekler hareket eder. */
{
 const cache=[],heart=new THREE.Color(0x5b0608),tau=2*Math.PI;
 function carve(rich){
  const bone=0xead7b5,shade=0x917765,jet=0x352534,gilt=0xc59058,red=0x802533;
  const bark=[],gems=[],drop=new THREE.OctahedronGeometry(1),seed=new THREE.IcosahedronGeometry(1);
  function add(color,g,...args){const p=PT(g,...args);p.tint=color;bark.push(p);}
  const collar=(z,r,h,c)=>add(c,new THREE.CylinderGeometry(r,r*.9,h,8),0,0,z,Math.PI/2);
  collar(.145,.034,.54,jet);
  for(const z of [-.105,.115,.269,.32])collar(z,.044,.02,gilt);
  add(shade,drop,0,0,-.126,0,0,0,.053,.053,.066);
  add(bone,drop,0,0,.271,0,0,.46,.054,.054,.139);
  add(red,drop,0,0,.253,0,0,.46,.059,.046,.076);
  for(const d of [-1,1]){
   const z=.524+d*.145;
   add(bone,new THREE.TorusGeometry(.072,.021,5,10),0,0,z);
   collar(z+.024*d,.061,.024,shade);
   add(gilt,drop,0,0,z+.042*d,0,0,0,.046,.046,.073);
   for(let i=0;i<5;i++){
    const a=tau*i/5;
    add(jet,drop,.082*Math.cos(a),.082*Math.sin(a),z,0,0,a,.017,.013,.026);
   }
  }
  for(let i=0;i<4;i++){
   const a=tau*i/4+.27,points=[];
   for(const [r,z,t]of [[.061,.369,-.34],[.129,.464,-.12],[.138,.551,.1],[.063,.674,.4]])
    points.push(new THREE.Vector3(r*Math.cos(a+t),r*Math.sin(a+t),z));
   add(i%2?shade:bone,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),8,.014,4));
   add(gilt,drop,.141*Math.cos(a),.141*Math.sin(a),.514,0,0,a,.021,.021,.044);
  }
  if(rich){
   // Omurganın yalnız bir yanında ters kıvrılan dişler; karşıda iki küçük adak.
   const spine=[[.048,0,.33],[.204,0,.429],[.226,0,.601],[.131,0,.765],[.038,0,.787]];
   add(shade,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spine.map(p=>new THREE.Vector3(...p))),14,.022,5));
   for(const [x,z,a,l]of [[.217,.447,.66,.089],[.231,.543,.39,.127],[.201,.657,.21,.109],[.132,.739,-.31,.087]]){
    add(bone,drop,x,0,z,0,a,0,.043,.027,l);
    add(gilt,drop,x+.011,0,z,0,a,0,.045,.034,l*.45);
    add(red,drop,x+.019,0,z,0,a,0,.024,.038,l*.29);
   }
   for(const d of [-1,1]){
    add(gilt,drop,-.138,0,.52+d*.081,0,-d*.47,0,.032,.038,.087);
    add(bone,drop,-.166,0,.52+d*.117,0,-d*.47,0,.024,.022,.074);
   }
  }
  gems.push(PT(seed,0,0,0,0,.2,0,.061,.061,.125));
  for(let i=0;i<8;i++){
   const a=tau*i/8;
   gems.push(PT(seed,.075*Math.cos(a),.075*Math.sin(a),i%2?.036:-.038,.14,.1,a,.032,.043,.065));
  }
  const g=mergeParts(bark),rgb=[],c=new THREE.Color();
  for(const p of bark){
   c.setHex(p.tint).convertSRGBToLinear().multiplyScalar(.69);
   const n=p.g.index?p.g.index.count:p.g.attributes.position.count;
   for(let i=0;i<n;i++)rgb.push(c.r,c.g,c.b);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  const fruit=mergeParts(gems),tints=[];
  for(let i=0;i<gems.length;i++){
   c.setHex(i?[0xcf2331,0x88152d,0xfc5541,0xb8193c][i%4]:0x530e23).convertSRGBToLinear().multiplyScalar(.67);
   for(let j=0;j<seed.attributes.position.count;j++)tints.push(c.r,c.g,c.b);
  }
  fruit.setAttribute('color',new THREE.Float32BufferAttribute(tints,3));return [g.rotateZ(.52),fruit];
 }
 function make(it){
  const i=+(it.rar>=2),[shell,fruit]=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  const part=(g,m,z)=>{const o=mesh(g,new THREE.MeshPhongMaterial(m),w,0,0,z);o.material.userData.tx13=1;o.userData.ol=1;return o;};
  part(shell,{vertexColors:true,flatShading:true,specular:0x171313,emissive:0x030304},0);
  const gem=part(fruit,{vertexColors:true,flatShading:true,shininess:28,specular:0x1c0e0e,emissive:0x070001},.524);
  w.kor182={gem,t:0,shots:new WeakSet(),marks:new WeakSet()};return w;
 }
 function projectile(k,e,s,o){
  if(!o||P.dead||MODE!=='play'||P.cls!=='rahip'||!k.shots.has(s))return false;
  for(let i=PROJ.length-1;i>=0;i--){
   const p=PROJ[i];
   if(p.s===s&&p.own==='p'&&p.kind==='spear'&&k.marks.has(p)&&p.hit.has(e)&&o.fx===p.x-p.vx&&o.fz===p.z-p.vz)return k.shots.delete(s);
  }
  return false;
 }
 const kit={m:'wand',base:'Kan Değneği',cls:'rahip',make,projectile,life:.22,shine(k){
  const u=k.t/k.kit.life,p=4*u*(1-u);
  k.gem.rotation.z=.57*p;k.gem.scale.set(1+.1*p,1+.1*p,1-.13*p);
  k.gem.material.emissive.setHex(0x070001).lerp(heart,u*u);
 }};
 KIT182.set(kit.base,kit);
 // Kemik Fırtınası da aynı s ile spear üretir; yalnız asıl büyünün örneklerini izle.
 const cast=uCast,proj=ARCH.proj;
 uCast=function(s){
  const k=P?.rig?.weapon?.kor182,out=cast.apply(this,arguments);
  if(k?.kit===kit&&s?.sk===SKILLS.r_mizrak)k.shots.add(s);
  return out;
 };
 ARCH.proj=function(s){
  const k=P?.rig?.weapon?.kor182,n=PROJ.length,out=proj.apply(this,arguments);
  if(k?.kit===kit&&k.shots.has(s))for(let i=n;i<PROJ.length;i++){
   const p=PROJ[i];if(p.s===s&&p.own==='p'&&p.kind==='spear')k.marks.add(p);
  }
  return out;
 };
}
