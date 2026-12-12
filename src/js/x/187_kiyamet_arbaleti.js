/* 187 · Kıyamet Arbaleti: parçalı tutulma, iki tunç kanat, kehribar göz.
   Yalnız mevcut tabanın görünümü. Nadir örneklerde ikinci sıra kabartma tüyler. */
{
 const cache=[],sun=new THREE.Color(0xffa044);
 function forge(rich){
  const steel=[0x8997a5,0x465266,0x242633,0x566172],gold=[0xeac489,0xc0874b,0x70422c,0xa77446],
   ink=[0x534d52,0x28222c,0x16151f,0x443441],rim=[0xc2d4da,0x809799,0x566a73,0x97afba];
  const p=[],colors=[],tone=new THREE.Color();
  function tri(a,b,c,col){
   p.push(...a,...b,...c);tone.setHex(col).convertSRGBToLinear().multiplyScalar(.65);
   for(let i=0;i<3;i++)colors.push(tone.r,tone.g,tone.b);
  }
  // Sekiz yüzlü kabartma şeritler; aynı opak geometride iki yana ayna.
  function ribbon(rows,pal,d=0){
   let prev,wide;
   for(const [q,u,y,w,h]of rows){
    const a=[];
    for(let i=0;i<8;i++){
     const t=i*Math.PI/4,x=w*Math.cos(t),v=y+h*Math.sin(t);
     a.push(d?[d*q,v,u-d*x]:[u+x,v,q]);
    }
    if(prev)for(let i=0;i<8;i++){const j=(i+1)%8,c=pal[i<4?i:7-i];
     if(wide)tri(prev[i],prev[j],a[j],c);
     if(w)tri(prev[i],a[j],a[i],c);
    }
    prev=a;wide=w;
   }
  }
  ribbon([[-.19,0,0,0,0],[-.13,0,0,.063,.058],[.05,0,0,.043,.042],[.26,0,0,.069,.06],[.42,0,.02,.102,.064],[.61,0,.035,.044,.04],[.7,0,.04,0,0]],ink);
  ribbon([[-.15,0,.04,0,0],[-.08,0,.043,.053,.021],[.19,0,.051,.027,.018],[.34,0,.067,.06,.021],[.61,0,.068,0,0]],steel);
  for(const d of [-1,1]){
   ribbon([[0,.48,.03,.061,.044],[.14,.498,.025,.066,.051],[.245,.446,.04,.055,.042],[.335,.342,.06,.033,.023],[.373,.216,.081,0,0]],steel,d);
   ribbon([[.04,.52,.059,0,0],[.134,.544,.06,.024,.023],[.265,.464,.069,.021,.014],[.327,.374,.083,0,0]],gold,d);
   ribbon([[.108,.46,.049,0,0],[.208,.389,.064,.021,.021],[.282,.264,.074,0,0]],rim,d);
   ribbon([[.16,0,.04,0,0],[.32,d*.051,.051,.022,.025],[.47,d*.084,.053,.029,.028],[.63,d*.048,.078,0,0]],gold);
   // İki kutupta kesilen yarım halkalar.
   const arc=[];
   for(let i=0;i<=12;i++){const a=(i+1)*Math.PI/14;arc.push([.447-.116*Math.cos(a),d*.123*Math.sin(a),.091,i===0||i===12?0:.017,i===0||i===12?0:.016]);}
   ribbon(arc,gold);
   if(rich)for(let j=0;j<3;j++){
    const x=.066+j*.062,z=.501-j*j*.019;
    ribbon([[x,z,.041,0,0],[x+.054,z+.039,.063,.038,.029],[x+.123,z+.111-j*.012,.067,0,0]],j===1?gold:rim,d);
    ribbon([[x+.019,z+.013,.072,0,0],[x+.056,z+.043,.089,.013,.012],[x+.091,z+.079,.083,0,0]],ink,d);
   }
  }
  for(const z of [-.092,.094,.182])ribbon([[z-.016,0,0,0,0],[z,0,0,.068,.066],[z+.016,0,0,0,0]],gold);
  ribbon([[.303,0,.093,0,0],[.447,0,.088,.079,.025],[.591,0,.093,0,0]],rim);
  const body=new THREE.BufferGeometry();
  body.setAttribute('position',new THREE.Float32BufferAttribute(p,3));body.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));body.computeVertexNormals();
  return [body,new THREE.OctahedronGeometry(1).scale(.055,.034,.104)];
 }
 function make(it){
  const i=+(it.rar>=2),[body,eye]=cache[i]||(cache[i]=forge(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:32,specular:0x18161a,emissive:0x030203});
  m.userData.tx13=1;mesh(body,m,w).userData.ol=1;
  const gem=mesh(eye,new THREE.MeshPhongMaterial({color:0xc06122,flatShading:true,emissive:0x130301}),w,0,.117,.447);
  gem.material.userData.tx13=1;gem.userData.ol=1;
  w.kor182={gem,t:0,shots:new WeakSet(),marks:new WeakSet()};return w;
 }
 function projectile(k,e,s,o){
  if(!o||P.dead||MODE!=='play'||P.cls!=='arbalet'||!k.shots.has(s))return false;
  for(let i=PROJ.length-1;i>=0;i--){
   const p=PROJ[i];
   if(p.s===s&&k.marks.has(p)&&p.hit.has(e)&&o.fx===p.x-p.vx&&o.fz===p.z-p.vz)return k.shots.delete(s);
  }
  return false;
 }
 const kit={m:'xbow',base:'Kıyamet Arbaleti',cls:'arbalet',make,projectile,life:.18,shine(k){
  const u=k.t/k.kit.life;
  k.gem.material.emissive.setHex(0x130301).lerp(sun,u*u);
  k.gem.scale.y=1+.62*u*(1-u);
 }};
 KIT182.set(kit.base,kit);
 // Yaylım Ateşi aynı s ile arrowbig üretir. Yalnız asıl Cıvata Atışı örneklerini mühürle.
 const cast=uCast,proj=ARCH.proj;
 uCast=function(s){
  const k=P?.rig?.weapon?.kor182,out=cast.apply(this,arguments);
  if(k?.kit===kit&&s?.sk===SKILLS.b_atis)k.shots.add(s);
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
