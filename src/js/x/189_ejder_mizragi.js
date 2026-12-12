/* 189 · Ejder Mızrağı. Fırınlanmış mine, bakır pullar, nadir örneklerde çift kuyruklu sancak.
   Sadece mevcut eşyanın görünümü. Süpürme dışında yeni hareket veya efekt yok. */
{
 const models=[],hot=new THREE.Color(0xff9a29);
 function shape(rare){
  const ink=[0x524348,0x362735,0x1b1723,0x382332],scale=[0x889896,0x475c62,0x1d3136,0x597277],
   bronze=[0xe5bc78,0xb97742,0x66391f,0xcd905a],silk=[0xb42e2e,0x71182b,0x491623,0x9b2026],
   pearl=[0xffebbe,0xc6b9a3,0x78645a,0xe6d3ac],p=[],rgb=[],tint=new THREE.Color();
  function face(a,b,c,col){
   p.push(...a,...b,...c);tint.setHex(col).convertSRGBToLinear().multiplyScalar(.61);
   for(let j=0;j<3;j++)rgb.push(tint.r,tint.g,tint.b);
  }
  // Kıvrık pul ve kumaş kıvrımları tek opak parçada, iki yüze de renk işlenir.
  function fold(pal,rows){
   let prev,wide;
   for(const [z,x,y,w,h]of rows){
    const a=[];
    for(let i=0;i<8;i++){const t=i*Math.PI/4;a.push([x+w*Math.cos(t),y+h*Math.sin(t),z]);}
    if(prev)for(let i=0;i<8;i++){
     const j=(i+1)%8,col=pal[i<4?i:7-i];
     if(wide)face(prev[i],prev[j],a[j],col);
     if(w)face(prev[i],a[j],a[i],col);
    }
    prev=a;wide=w;
   }
  }
  fold(ink,[[-.415,0,0,0,0],[-.345,0,0,.045,.042],[-.295,0,0,.03,.03],[.98,0,0,.031,.031],[1.17,0,0,.051,.047],[1.34,0,0,0,0]]);
  for(const z of [-.324,-.095,.105,.276,.43,.89,1.04,1.16])fold(bronze,[[z-.022,0,0,0,0],[z,0,0,.042,.042],[z+.022,0,0,0,0]]);
  fold(scale,[[1.06,0,0,0,0],[1.24,0,0,.085,.057],[1.42,0,0,.061,.042],[1.59,0,0,.084,.034],[1.85,0,0,0,0]]);
  fold(pearl,[[1.38,0,0,0,0],[1.585,0,0,.057,.049],[1.85,0,0,0,0]]);
  fold(bronze,[[1.19,0,0,0,0],[1.37,0,0,.065,.075],[1.61,0,0,0,0]]);
  for(const d of [-1,1]){
   for(let j=0;j<3;j++){
    const z=1.06+j*.073,x=.054+j*.015;
    fold(j===1?bronze:scale,[[z,.026*d,0,0,0],[z+.104,x*d,0,.048,.054],[z+.19,(x+.066)*d,0,0,0]]);
   }
   fold(bronze,[[1.29,.05*d,0,0,0],[1.43,.114*d,0,.027,.028],[1.535,.091*d,0,.019,.021],[1.67,.144*d,0,0,0]]);
   if(rare){
    fold(scale,[[1.065,.245*d,0,0,0],[1.238,.171*d,0,.051,.023],[1.33,.138*d,0,.047,.032],[1.397,.074*d,0,0,0]]);
    fold(pearl,[[1.132,.222*d,0,0,0],[1.294,.183*d,0,.022,.025],[1.443,.241*d,0,0,0]]);
    fold(bronze,[[1.205,.187*d,0,0,0],[1.287,.142*d,0,.024,.035],[1.347,.106*d,0,0,0]]);
   }
  }
  if(rare){
   // Asimetrik iki kumaş kıvrımı; kare başına fizik hesabı yok.
   fold(silk,[[.62,-.264,.087,0,0],[.761,-.182,-.016,.037,.014],[.912,-.204,-.044,.05,.018],[1.065,-.097,.012,.062,.017],[1.182,0,0,0,0]]);
   fold(silk,[[.794,-.091,.042,0,0],[.935,-.087,.026,.029,.012],[1.054,-.044,-.018,.036,.016],[1.17,0,0,0,0]]);
   fold(bronze,[[.728,-.21,.01,0,0],[.913,-.23,-.044,.009,.018],[1.077,-.118,.012,.009,.018],[1.162,-.016,0,0,0]]);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
  return [g.rotateZ(.78),new THREE.OctahedronGeometry(1).scale(.035,.088,.084).rotateZ(.78)];
 }
 function make(it){
  const i=+(it.rar>=2),[body,eye]=models[i]||(models[i]=shape(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:26,specular:0x201619,emissive:0x030202});
  m.userData.tx13=1;mesh(body,m,w).userData.ol=1;
  const gem=mesh(eye,new THREE.MeshPhongMaterial({color:0x680c0b,flatShading:true,emissive:0x120101}),w,0,0,1.393);
  gem.userData.ol=1;gem.material.userData.tx13=1;w.kor182={gem,t:0,cast:null};return w;
 }
 // 182'nin ilk yuva kısayolu yerine özel temas süzgeci: Kül Süpürgesi ikinci yuvadadır.
 // ARCH.arc doğrudan temasını aynı becerinin alan etkisinden ve yankısından ayır.
 function contact(k,e,s,o){
  if(!s||s!==k.cast||!o||MODE!=='play'||P.cls!=='rahibe'||P.dead||P.roll>0||P.pend||!P.act||
     k.stamp!==P.actStamp||P.actSk!==s.sk||o.fx!==P.x||o.fz!==P.z||typeof o.noLuck!=='boolean'||o.kb!==(s.combo===2?7:3.5))return false;
  k.cast=null;return true;
 }
 const kit={base:'Ejder Mızrağı',cls:'rahibe',m:'spear',make,projectile:contact,life:.18,shine(k){
  const u=k.t/k.kit.life;
  k.gem.material.emissive.setHex(0x120101).lerp(hot,u*u);
  k.gem.scale.x=1+.88*u*(1-u);
 }};
 KIT182.set(kit.base,kit);
 const cast=uCast;uCast=function(s){
  const k=P?.rig?.weapon?.kor182,out=cast.apply(this,arguments);
  if(k?.kit===kit){k.cast=s?.sk===SKILLS.m_supurge?s:null;k.stamp=P.actStamp;}
  return out;
 };
}
