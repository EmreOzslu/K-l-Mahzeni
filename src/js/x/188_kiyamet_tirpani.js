/* 188 · Kıyamet Tırpanı. Bakır pası üzerinde kırık kemik ay; boşlukta üç ruh taşı.
   Eşya, hasar ve kayıt aynı. Işık yalnız Kemik Kesik'in ilk doğrulanmış temasında. */
{
 const cache=[],cold=new THREE.Color(0x5ef5ca);
 function carve(rich){
  const ivory=[0xf0e5c9,0xc7ad89,0x897157,0xd8c8a9],tarnish=[0x88bcae,0x437e75,0x23494a,0x356764],
   bronze=[0xd7ae68,0xad7849,0x73422c,0x986538],ebony=[0x594151,0x372b35,0x18141e,0x2e2630];
  const p=[],rgb=[],tint=new THREE.Color();
  const face=(a,b,c,col)=>{
   p.push(...a,...b,...c);tint.setHex(col).convertSRGBToLinear().multiplyScalar(.62);
   for(let i=0;i<3;i++)rgb.push(tint.r,tint.g,tint.b);
  };
  // Kesitler ayın kıvrımını izler; iki yüzde de kırık plakaların arası görünür.
  function relief(rows,pal){
   let prev,wide;
   for(const [y,z,w,h,t=0] of rows){
    const section=[];
    for(let i=0;i<8;i++){
     const a=i*Math.PI/4,d=w*Math.sin(a);
     section.push([h*Math.cos(a),y+d*Math.cos(t),z+d*Math.sin(t)]);
    }
    if(prev)for(let i=0;i<8;i++){
     const j=(i+1)%8,col=pal[i<4?i:7-i];
     if(wide)face(prev[i],prev[j],section[j],col);
     if(w)face(prev[i],section[j],section[i],col);
    }
    prev=section;wide=w;
   }
  }
  function arch(a,b,n,offset,w,h,pal){
   const rows=[];
   for(let i=0;i<=n;i++){
    const u=i/n,t=a+(b-a)*u,f=i===0||i===n?0:Math.pow(Math.sin(u*Math.PI),.58);
    rows.push([(.333+offset)*Math.cos(t)-.224,.94+(.301+offset)*Math.sin(t),w*f,h*f,t]);
   }
   relief(rows,pal);
  }
  relief([[0,-.365,0,0],[0,-.298,.051,.05],[0,-.249,.032,.032],[0,.32,.032,.032],[.014,.64,.038,.035],[0,.84,.061,.05],[0,1.103,.039,.037],[0,1.2,0,0]],ebony);
  for(const z of [-.28,-.14,.086,.31,.64,.82])relief([[0,z-.029,0,0],[0,z,.051,.046],[0,z+.028,0,0]],bronze);
  for(const d of [-1,1]){
   relief([[0,.32,0,0],[d*.038,.539,.016,.024],[d*.03,.723,.021,.027],[0,.827,0,0]],tarnish);
   relief([[0,.71,0,0],[d*.062,.878,.036,.037],[d*.048,1.007,.031,.028],[0,1.156,0,0]],ivory);
  }
  arch(-.55,4.44,18,0,.073,.05,tarnish);
  arch(-.23,3.72,15,.059,.02,.022,bronze);
  for(const [a,b] of [[-.49,.32],[.36,1.01],[1.05,1.79],[1.83,2.43],[2.47,3.12],[3.16,3.73]])
   arch(a,b,4,.017,.071,.064,ivory);
  arch(3.77,4.5,5,.012,.031,.04,ivory);
  arch(-.23,2.56,9,-.087,.017,.021,bronze);
  if(rich){
   // Adak tacı: ikinci kırık hilal ve üç mühür.
   arch(.06,1.52,7,.128,.018,.017,tarnish);
   arch(1.62,2.76,6,.128,.018,.017,tarnish);
   for(const t of [.54,1.16,1.82]){
    const spike=(off,w,h)=>[(.333+off)*Math.cos(t)-.224,.94+(.301+off)*Math.sin(t),w,h,t-Math.PI/2];
    relief([spike(.025,0,0),spike(.113,.044,.037),spike(.193,0,0)],ivory);
    relief([spike(.045,0,0),spike(.112,.023,.043),spike(.154,0,0)],bronze);
   }
  }
  const shell=new THREE.BufferGeometry();
  shell.setAttribute('position',new THREE.Float32BufferAttribute(p,3));shell.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));shell.computeVertexNormals();
  const jewel=new THREE.OctahedronGeometry(1),soul=mergeParts([PT(jewel,0,0,0,0,0,0,.047,.052,.094),PT(jewel,0,0,-.137,0,0,0,.019,.021,.032),PT(jewel,0,0,.122,0,0,0,.016,.018,.025)]);
  return [shell,soul];
 }
 function make(it){
  const i=+(it.rar>=2),[shell,soul]=cache[i]||(cache[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:20,specular:0x121815,emissive:0x030302});
  m.userData.tx13=1;mesh(shell,m,w).userData.ol=1;
  const gem=mesh(soul,new THREE.MeshPhongMaterial({color:0x104337,flatShading:true,emissive:0x02110c}),w,0,-.235,.963);
  gem.userData.ol=1;gem.material.userData.tx13=1;
  w.kor182={gem,t:0,cast:null};return w;
 }
 const kit={m:'scythe',base:'Kıyamet Tırpanı',cls:'rahip',arc:'r_kesik',make,life:.21,shine(k){
  const u=k.t/k.kit.life;
  k.gem.material.emissive.setHex(0x02110c).lerp(cold,u*u);
  k.gem.rotation.x=.64*u*Math.sin((1-u)*Math.PI);
 }};
 KIT182.set(kit.base,kit);
}
