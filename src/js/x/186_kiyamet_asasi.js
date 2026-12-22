/* 186 · Kıyamet Asası: iki kanat arasında eğik bir tutulma halkası.
   Taban ve ganimet aynı; yalnız kuşanılan asanın doğrudan Kıvılcım Oku teması. */
{
 const cache=[],pi=Math.PI,slate=0x222337,iron=0x40495b,pewter=0x8395ab,silver=0xcfdae0,
  brass=0x97764b,edge=0xd4ba8a,ink=0x1c3042,blue=0x5385a1,ice=0xa3cde1,light=new THREE.Color(0x83cfff);
 function forge(rich){
  const parts=[[],[],[]],jewel=new THREE.OctahedronGeometry(1);
  function add(i,c,g,...pose){const p=PT(g,...pose);p.tint=c;parts[i].push(p);}
  function band(z,a,b,h,c){add(0,c,new THREE.CylinderGeometry(b,a,h,8),0,0,z,pi/2);}
  band(.17,.032,.025,.93,iron);band(.681,.026,.058,.106,slate);
  for(const z of [-.258,-.117,.117,.51,.63,.742])band(z,.042,.04,.026,brass);
  band(0,.035,.035,.21,ink);
  add(0,pewter,jewel,0,0,-.285,0,0,0,.052,.052,.089);
  add(0,edge,jewel,0,0,.655,0,0,0,.066,.066,.17);
  add(0,ink,jewel,0,0,.661,0,0,0,.071,.071,.097);
  const cord=(pts,r,c)=>add(0,c,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),10,r,5));
  for(const d of [-1,1]){
   cord([[0,0,.724],[.158*d,.013*d,.844],[.222*d,0,1.023],[.204*d,-.025*d,1.132],[.158*d,0,1.218]],.025,pewter);
   cord([[.031*d,0,.723],[.158*d,.032*d,.872],[.197*d,0,1.028],[.176*d,-.044*d,1.126]],.012,edge);
   add(0,silver,jewel,.171*d,0,1.185,0,-d*.42,0,.039,.036,.129);
   add(0,brass,jewel,.221*d,0,1.018,0,0,0,.042,.044,.085);
   add(0,ice,jewel,.226*d,0,1.022,0,0,0,.024,.055,.042);
   if(rich)for(let j=0;j<3;j++){
    const x=d*(.204-.039*j),z=.949-.059*j,t=d*(.42+.22*j);
    add(0,j===1?edge:iron,jewel,x,-.011*d,z,0,t,0,.039,.035,.146-.009*j);
    add(0,silver,jewel,x+.019*d,-.011*d,z-.009,0,t,0,.024,.038,.118-.009*j);
   }
  }
  add(1,edge,new THREE.TorusGeometry(.156,.014,5,24),0,0,0,pi/2);
  add(1,pewter,new THREE.TorusGeometry(.12,.009,5,20),0,0,0,pi/2+.47);
  for(const d of [-1,1])add(1,brass,jewel,0,0,.154*d,0,0,0,.037,.026,.069);
  add(2,blue,jewel,0,0,0,0,0,0,.069,.062,.115);
  add(2,ice,jewel,0,0,0,0,0,0,.034,.072,.072);
  return parts.map(list=>{
   const g=mergeParts(list),rgb=new Float32Array(g.attributes.position.count*3),col=new THREE.Color();let i=0;
   for(const p of list){
    col.setHex(p.tint).convertSRGBToLinear().multiplyScalar(.64);
    const n=p.g.index?p.g.index.count:p.g.attributes.position.count;
    for(let j=0;j<n;j++){col.toArray(rgb,i);i+=3;}
   }
   g.setAttribute('color',new THREE.BufferAttribute(rgb,3));return g.rotateZ(1.12); // elde hilal kenardan görünmesin
  });
 }
 function make(it){
  const i=+(it.rar>=2),g=cache[i]||(cache[i]=forge(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  const part=n=>{const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:26,specular:0x151b24,emissive:0x030303});m.userData.tx13=1;
   const o=mesh(g[n],m,w);o.userData.ol=1;return o;};
  part(0);const ring=part(1),core=part(2);ring.position.z=core.position.z=1.018;ring.rotation.z=.43;
  w.kor182={ring,core,t:0,shots:new WeakSet()};return w;
 }
 // updateProj doğrudan teması bildirirken p hâlâ listede; aynı büyünün
 // çevre hasarı, yankısı, eşya tetikleri ve başka oyuncunun efektleri geçmez.
 function projectile(k,e,s,o){
  if(!k.shots.has(s)||!o||P.dead||P.cls!=='cadi'||MODE!=='play')return false;
  for(let i=PROJ.length-1;i>=0;i--){
   const p=PROJ[i];
   if(p.s===s&&p.own==='p'&&p.kind==='bolt'&&p.hit.has(e)&&o.fx===p.x-p.vx&&o.fz===p.z-p.vz)return k.shots.delete(s);
  }
  return false;
 }
 const kit={m:'staff',base:'Kıyamet Asası',cls:'cadi',make,projectile,life:.23,shine(k){
  const u=k.t/k.kit.life,turn=u*Math.sin((1-u)*pi);
  k.ring.rotation.z=.43+1.72*turn;k.core.scale.setScalar(1+.28*turn);
  k.core.material.emissive.setHex(0x030303).lerp(light,u*u);
 }};
 KIT182.set(kit.base,kit);
 // Yalnız bedeli ödenmiş gerçek kullanım: havadaki her örneğin kaydı kendi asasında.
 const cast=uCast;uCast=function(s){
  const k=P?.rig?.weapon?.kor182,r=cast.apply(this,arguments);
  if(k?.kit===kit&&s?.sk===SKILLS.c_kivilcim)k.shots.add(s);
  return r;
 };
}
