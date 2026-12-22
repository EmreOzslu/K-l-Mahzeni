/* 198 · Falanks Kargısı. Kat kat tunç tören arması, iki kül kurdelesi;
   nadirde yarık yelpaze ve kabartma rozetler. */
{
 const cache=[];
 function carve(rich){
  const ash=[0xc5bdb3,0x807b80,0x494356,0x29263c],bronze=[0xeac184,0xbb7750,0x704337,0x422933],
   ink=[0x625453,0x3f373d,0x302634,0x201b28],blue=[0x84a29e,0x3c6972,0x183842,0x172537];
  const pos=[],rgb=[],c=new THREE.Color();
  function tri(a,b,d,col){
   pos.push(...a,...b,...d);c.setHex(col).convertSRGBToLinear().multiplyScalar(.67);
   for(let n=0;n<3;n++)rgb.push(c.r,c.g,c.b);
  }
  function facet(pal,rows){
   let prev,wide;
   for(const [z,x,w,h,y=0]of rows){
    const row=[[1,0],[.52,.68],[.04,1],[-.7,.43],[-1,0],[-.7,-.43],[.04,-1],[.52,-.68]]
     .map(([a,b])=>[x+a*w,y+b*h,z]);
    if(prev)for(let i=0;i<8;i++){
     const j=(i+1)%8,col=pal[i<4?i:7-i];
     if(wide)tri(prev[i],prev[j],row[j],col);
     if(w)tri(prev[i],row[j],row[i],col);
    }
    prev=row;wide=w;
   }
  }
  facet(ink,[[-.418,0,0,0],[-.345,0,.047,.04],[-.275,0,.031,.031],[.95,0,.032,.032],[1.13,0,.061,.045],[1.25,0,0,0]]);
  for(const z of [-.313,-.143,.113,.608,.833,.947,1.021])facet(bronze,[[z-.023,0,0,0],[z,0,.045,.049],[z+.023,0,0,0]]);
  facet(blue,[[.88,0,0,0],[1.038,0,.082,.06],[1.15,0,.043,.055],[1.21,0,0,0]]);
  // Geniş dilimler ve iç içe oyulmuş yüzeyler iki yönden de okunur.
  facet(bronze,[[1.018,0,0,0],[1.124,0,.104,.061],[1.199,0,.156,.066],[1.329,0,.141,.067],[1.502,0,.047,.038],[1.53,0,0,0]]);
  facet(ink,[[1.111,0,0,0],[1.232,0,.127,.076],[1.293,0,.12,.076],[1.468,0,0,0]]);
  facet(bronze,[[1.175,0,0,0],[1.254,0,.084,.088],[1.421,0,0,0]]);
  for(const d of [-1,1]){
   facet(ash,[[.545+.066*d,d*.174,0,0,.034],[.665+.033*d,d*.142,.033,.013,-.013],[.788,d*.154,.024,.014,.02],[.901,d*.095,.031,.013,-.02],[1.039,d*.084,.034,.016],[1.069,d*.033,0,0]]);
   facet(blue,[[.695,d*.149,0,0],[.757,d*.152,.029,.02],[.804,d*.151,0,0]]);
   facet(bronze,[[.957,d*.048,0,0],[1.036,d*.096,.035,.027],[1.102,d*.072,0,0]]);
   if(!rich)continue;
   for(let i=0;i<3;i++){
    const x=d*(.212+.04*i),z=1.404-.087*i;
    facet(i===1?blue:bronze,[[1.05+i*.016,d*.052,0,0],[z-.101,x*.84,.054,.037],[z-.032,x,.048,.035],[z,x,0,0]]);
    facet(ash,[[z-.072,x*.926,0,0],[z-.045,x*.966,.023,.048],[z-.021,x*.993,0,0]]);
   }
   facet(blue,[[1.063,d*.056,0,0],[1.137,d*.146,.059,.058],[1.261,d*.168,0,0]]);
   facet(bronze,[[1.093,d*.123,0,0],[1.149,d*.14,.04,.068],[1.224,d*.155,0,0]]);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
  const gem=new THREE.OctahedronGeometry(1),stamp=mergeParts([-1,1].map(d=>PT(gem,0,d*.088,0,0,0,0,.048,.029,.079)));
  return [g.rotateZ(.81),stamp.rotateZ(.81)];
 }
 function make(it){
  const i=+(it.rar>=2),[body,seal]=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:22,specular:0x191411,emissive:0x040303});
  m.userData.tx13=1;mesh(body,m,w).userData.ol=1;
  const gem=mesh(seal,new THREE.MeshPhongMaterial({color:0x416960,specular:0x241c15,flatShading:true}),w,0,0,1.268);
  gem.userData.ol=1;gem.material.userData.tx13=1;w.kor182={gem,t:0,cast:null};return w;
 }
 // Delici Dürtüş, ARCH.line temasını hareketten sonraki konumdan bildirir.
 // Aynı kullanımın alan etkisi, yankısı ve ikinci hedefi mührü tekrarlamaz.
 function contact(k,e,s,o){
  if(!s||s!==k.cast||!o||MODE!=='play'||P.cls!=='rahibe'||P.dead||P.roll>0||P.pend||
     k.stamp!==P.actStamp||P.actSk!==s.sk||o.fx!==P.x||o.fz!==P.z||o.kb!==5||typeof o.noLuck!=='boolean')return false;
  k.cast=null;return true;
 }
 const kit={base:'Falanks Kargısı',cls:'rahibe',m:'spear',make,projectile:contact,life:.21,shine(k){
  const u=k.t/k.kit.life,p=4*u*(1-u);
  k.gem.scale.set(1+.29*p,1+.29*p,1-.17*p);
  k.gem.material.specular.setHex(0x241c15).addScalar(.32*u*u);
 }};
 KIT182.set(kit.base,kit);
 const cast=uCast;uCast=function(s){
  const k=P?.rig?.weapon?.kor182,out=cast.apply(this,arguments);
  if(k?.kit===kit){k.cast=s?.sk===SKILLS.m_durtus?s:null;k.stamp=P.actStamp;}
  return out;
 };
}
