/* 197 · Kıyamet Dişi. Dumanlı camda iki fay, arada asılı ayaz mührü.
   Nadir örnekte tek yana büyüyen gölge çerçevesi. */
{
 const cache=[],light=new THREE.Color(0x709bb2);
 function carve(rich){
  const ice=[0xe3f7ef,0x92d5cf,0x507d95,0x283a60],violet=[0xab9aac,0x666188,0x443355,0x272138],
   shade=[0x56546e,0x353249,0x242134,0x171523],salt=[0xecd5ad,0xbe9665,0x814d46,0x463039];
  const pos=[],rgb=[],c=new THREE.Color();
  function tri(a,b,d,col){
   pos.push(...a,...b,...d);c.setHex(col).convertSRGBToLinear().multiplyScalar(.67);
   for(let n=0;n<3;n++)rgb.push(c.r,c.g,c.b);
  }
  // Eğik kırık yüzler birbirine değmeden aynı opak ağda kalır.
  function facet(pal,rows){
   let prev,wide;
   for(const [z,x,w,h,y=0,lean=0]of rows){
    const row=[[1,0],[.52,.68],[.04,1],[-.7,.43],[-1,0],[-.7,-.43],[.04,-1],[.52,-.68]]
     .map(([a,b])=>[x+a*w,y+b*h,z+a*lean]);
    if(prev)for(let i=0;i<8;i++){
     const j=(i+1)%8,col=pal[i<4?i:7-i];
     if(wide)tri(prev[i],prev[j],row[j],col);
     if(w)tri(prev[i],row[j],row[i],col);
    }
    prev=row;wide=w;
   }
  }
  facet(shade,[[-.184,0,0,0],[-.124,0,.046,.045],[.118,0,.032,.033],[.18,0,0,0]]);
  for(const z of [-.104,.086,.116])facet(salt,[[z-.018,0,0,0],[z,0,.048,.043],[z+.016,0,0,0]]);
  facet(violet,[[.057,0,0,0],[.159,-.014,.103,.064],[.253,-.031,.081,.052,0,-.048],[.254,-.031,0,0]]);
  facet(ice,[[.271,-.026,0,0],[.273,-.026,.086,.054,0,-.048],[.404,-.067,.085,.041,0,.03],[.405,-.067,0,0]]);
  facet(ice,[[.428,-.064,0,0],[.43,-.064,.083,.037,0,.027],[.565,-.032,.058,.022],[.724,.068,0,0]]);
  facet(violet,[[.332,-.012,0,0],[.391,.046,.028,.019],[.516,.054,0,0]]);
  facet(salt,[[.091,-.031,0,0],[.158,.093,.034,.047],[.267,.161,0,0]]);
  facet(shade,[[.117,-.033,0,0],[.184,-.135,.04,.045],[.274,-.156,0,0]]);
  if(rich){
   facet(shade,[[.131,-.041,0,0],[.269,-.172,.044,.038],[.398,-.217,.031,.032],[.543,-.178,0,0]]);
   facet(salt,[[.181,-.117,0,0],[.249,-.161,.024,.046],[.369,-.217,0,0]]);
   for(let i=0;i<3;i++){
    const z=.304+i*.082,x=-.169-.017*i,y=.012*i;
    facet(i===1?ice:violet,[[z,x,0,0,y],[z+.067,x-.035,.042,.034,y],[z+.204,x+.043,0,0,y]]);
   }
   facet(ice,[[.201,.084,0,0],[.276,.121,.026,.022],[.394,.101,0,0]]);
   facet(salt,[[.302,-.102,0,0],[.352,-.155,.033,.029],[.394,-.208,0,0]]);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
  const crystal=new THREE.OctahedronGeometry(1),seal=mergeParts([-1,1].map(d=>PT(crystal,0,d*.058,0,0,.22,0,.027,.019,.063)));
  return [g.rotateZ(.96),seal.rotateZ(.96)];
 }
 function make(it){
  const i=+(it.rar>=2),[body,seal]=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,specular:0x131524,emissive:0x040306});
  m.userData.tx13=1;mesh(body,m,w).userData.ol=1;
  const gem=mesh(seal,new THREE.MeshPhongMaterial({color:0x359999,emissive:0x061315,flatShading:true}),w,-.012,-.017,.165);
  gem.userData.ol=1;gem.material.userData.tx13=1;w.kor182={gem,t:0,cast:null};return w;
 }
 // Bıçak Savurma iki kez tarar. O anki oyuncu konumu ve doğrudan yay imzası,
 // aynı büyünün alan etkisini, kopyasını ve önceki kullanımını dışarıda tutar.
 function contact(k,e,s,o){
  if(!s||s!==k.cast||!o||MODE!=='play'||P.cls!=='avci'||P.dead||P.roll>0||P.pend||!P.act||
     k.stamp!==P.actStamp||P.actSk!==s.sk||o.fx!==P.x||o.fz!==P.z||typeof o.noLuck!=='boolean'||o.kb!==(s.combo===2?7:3.5))return false;
  k.cast=null;return true;
 }
 const kit={base:'Kıyamet Dişi',cls:'avci',m:'dagger',make,projectile:contact,life:.19,shine(k){
  const u=k.t/k.kit.life,p=4*u*(1-u);
  k.gem.material.emissive.setHex(0x061315).lerp(light,u*u);
  k.gem.scale.set(1+.43*p,1+.43*p,1-.16*p);
 }};
 KIT182.set(kit.base,kit);
 const cast=uCast;uCast=function(s){
  const k=P?.rig?.weapon?.kor182,out=cast.apply(this,arguments);
  if(k?.kit===kit){k.cast=s?.sk===SKILLS.a_bicak?s:null;k.stamp=P.actStamp;}
  return out;
 };
}
