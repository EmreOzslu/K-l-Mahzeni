/* 185 · Zincir Bekçisi. İki ayrı sarkaç: dövme demir damla ve açık kafeste mühür.
   Sabit parçalar yalnız ilk kuşanışta birleştirilir; bağlantı gözü hareketin merkezidir. */
{
 const cache=[],pi=Math.PI,iron=0x858a96,steel=0xcac5b8,slag=0x4a4652,bronze=0x9c633b,gold=0xe1ac61,
  hide=0x51352a,ink=0x2e2630,seal=0x439c9b,fire=new THREE.Color(0x9adecd);
 function forge(cage,rich){
  const buckets=[[],[],[]],rim=cage?gold:rich?bronze:iron,link=new THREE.TorusGeometry(.031,.011,5,10);
  function add(i,col,g,...pose){const p=PT(g,...pose);p.tint=col;buckets[i].push(p);}
  function drum(i,col,z,a,b,h){add(i,col,new THREE.CylinderGeometry(b,a,h,8),0,0,z,pi/2);}
  const jewel=new THREE.OctahedronGeometry(1);
  add(0,rim,jewel,0,0,-.135,0,0,0,.053,.053,.055);
  drum(0,hide,.102,.033,.029,.446);
  for(let j=0;j<5;j++)drum(0,ink,-.091+j*.044,.037,.043,.038);
  for(const z of [.125,.305])drum(0,rim,z,.047,.046,.036);
  drum(0,slag,.34,.047,.027,.051);
  add(0,rim,link,0,0,.381,pi/2);
  const hinge=.39;
  for(let i=0;i<5;i++)add(1,i===4?rim:i%2?steel:iron,link,0,0,.032+i*.052,pi/2,i%2?0:pi/2,0,1,1.39,1);
  drum(1,rim,.291,.029,.067,.051);
  if(!cage){
   drum(1,slag,.35,.066,.125,.09);
   drum(1,iron,.432,.125,.065,.074);
   drum(1,rim,.396,.129,.129,.022);
   add(1,steel,jewel,0,0,.468,0,0,0,.072,.072,.05);
   for(let j=0;j<8;j++){
    const a=j*pi/4;
    add(1,rich?gold:steel,jewel,.108*Math.cos(a),.108*Math.sin(a),.391,0,0,a,.041,.025,.088);
   }
   if(rich)drum(1,bronze,.328,.09,.098,.026);
  }else{
   // Üst ve alt rozet arasında boşluklu, burulmuş kemerler.
   drum(1,bronze,.32,.057,.101,.033);drum(1,slag,.526,.094,.053,.047);
   drum(1,gold,.546,.064,.033,.036);
   add(1,bronze,jewel,0,0,.569,0,0,0,.047,.047,.058);
   for(let j=0;j<6;j++){
    const a=j*pi/3;
    const v=(r,t,z)=>new THREE.Vector3(r*Math.cos(t),r*Math.sin(t),z);
    const rib=new THREE.CatmullRomCurve3([v(.066,a,.313),v(.13,a+.14,.36),v(.146,a+.31,.427),v(.086,a+.5,.515),v(.05,a+.54,.54)]);
    add(1,j%2?gold:steel,new THREE.TubeGeometry(rib,6,.017,4));
    add(1,bronze,jewel,.148*Math.cos(a+.31),.148*Math.sin(a+.31),.425,0,0,a+.31,.028,.034,.058);
    if(rich){
     const t=a+.14;add(1,gold,jewel,.125*Math.cos(t),.125*Math.sin(t),.345,.52*Math.sin(t),-.52*Math.cos(t),t,.021,.026,.081);
    }
   }
   for(const z of [.341,.5])add(1,gold,new THREE.TorusGeometry(.109,.012,4,12),0,0,z);
   add(2,seal,jewel,0,0,0,0,0,.38,.084,.084,.127);
   add(2,steel,new THREE.TorusGeometry(.078,.009,4,10),0,0,0,.38);
  }
  const geo=buckets.filter(b=>b.length).map(b=>{
   const g=mergeParts(b),rgb=new Float32Array(g.attributes.position.count*3),c=new THREE.Color();let o=0;
   for(const p of b){
    c.setHex(p.tint).convertSRGBToLinear().multiplyScalar(.63);
    const n=p.g.index?p.g.index.count:p.g.attributes.position.count;
    for(let j=0;j<n;j++){c.toArray(rgb,o);o+=3;}
   }
   g.setAttribute('color',new THREE.BufferAttribute(rgb,3));return g;
  });
  return {geo,hinge};
 }
 function make(it){
  const cage=it.base==='Kafes Gürzü',rich=it.rar>=2,key=(cage?2:0)+Number(rich);
  const {geo,hinge}=cache[key]||(cache[key]=forge(cage,rich)),w=new THREE.Group();
  w.userData.silah72=1;w.name=it.base;
  const part=(i,o)=>{const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:22,specular:0x19171a,emissive:0x030303});m.userData.tx13=1;
   const q=mesh(geo[i],m,o);q.userData.ol=1;return q;};
  part(0,w);const chain=part(1,w),core=cage?part(2,chain):null;
  chain.position.z=hinge;chain.rotation.x=.8;if(core)core.position.z=.419;
  w.kor182={chain,core,t:0,cast:null};return w;
 }
 const spec={m:'flail',cls:'bekci',arc:'z_savur',make};
 KIT182.set('Zincirli Gürz',{...spec,base:'Zincirli Gürz',life:.17,shine(k){
  const u=k.t/k.kit.life;k.chain.rotation.x=.8+.28*u*Math.sin((1-u)*pi*2);
  k.chain.material.specular.setHex(0x19171a).addScalar(.38*u*u);
 }});
 KIT182.set('Kafes Gürzü',{...spec,base:'Kafes Gürzü',life:.24,shine(k){
  const u=k.t/k.kit.life;k.chain.rotation.x=.8+.21*u*Math.sin((1-u)*pi*2);
  k.core.rotation.z=1.5*u*Math.sin((1-u)*pi);k.core.material.emissive.setHex(0x030303).lerp(fire,u*u);
 }});
}
