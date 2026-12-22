/* 190 · Gölge Yayı. İki kara yaprak arasında yosun damlaları; nadir örnekte oyuk defne kanatları.
   Yalnız mevcut tabanın görünümü ve doğrudan Hızlı Ok temasındaki kısa vurgu. */
{
 const models=[],moss=new THREE.Color(0xbce06a);
 function carve(rich){
  const ink=[0x374344,0x17242a,0x10151f,0x303636],patina=[0x9abda2,0x51867a,0x285554,0x3c7667],
   leaf=[0x788d50,0x405d3f,0x172d2a,0x556d47],amber=[0xe0c283,0xb08042,0x73462b,0xb99564];
  const pos=[],rgb=[],color=new THREE.Color();
  function tri(a,b,c,t){
   pos.push(...a,...b,...c);color.setHex(t).convertSRGBToLinear().multiplyScalar(.64);
   for(let i=0;i<3;i++)rgb.push(color.r,color.g,color.b);
  }
  // Koyu kıvrım, yükselen orta damar ve iki ayrı yüzün kenarları tek geometride.
  function lobe(rows,pal,d=1){
   let last,wide;
   for(const [y,z,w,h,x=0]of rows){
    const row=[];
    for(let i=0;i<8;i++){
     const a=i*Math.PI/4;
     row.push([x+h*Math.cos(a),d*y,z-d*w*Math.sin(a)]);
    }
    if(last)for(let i=0;i<8;i++){
     const j=(i+1)%8,c=pal[i<4?i:7-i];
     if(wide)tri(last[i],last[j],row[j],c);
     if(w)tri(last[i],row[j],row[i],c);
    }
    last=row;wide=w;
   }
  }
  lobe([[-.154,0,0,0],[-.099,0,.031,.029],[.099,0,.031,.029],[.154,0,0,0]],ink);
  for(const d of [-1,1]){
   lobe([[.056,0,0,0],[.145,.023,.055,.045],[.244,.082,.087,.054],[.347,.109,.059,.038],[.475,.045,.039,.025],[.591,-.076,.021,.017],[.683,-.102,0,0]],ink,d);
   lobe([[.107,0,0,0],[.192,.016,.032,.045],[.326,.031,.034,.028],[.443,-.045,0,0]],leaf,d);
   lobe([[.122,.05,0,0],[.223,.151,.026,.031],[.346,.158,.021,.026],[.444,.106,.016,.014],[.591,-.06,0,0]],patina,d);
   lobe([[.246,.072,0,0],[.379,.104,.028,.041],[.548,-.024,.018,.029],[.656,-.089,0,0]],leaf,d);
   lobe([[.099,0,0,0],[.184,.038,.019,.052],[.305,.096,.013,.051],[.474,.054,0,0]],amber,d);
   for(const y of [.081,.11])lobe([[y-.013,0,0,0],[y,0,.041,.041],[y+.013,0,0,0]],amber,d);
   if(rich){
    // Defne tacının tüyleri arasında gerçek boşluklar kalır.
    lobe([[.183,.132,0,0],[.26,.229,.031,.026],[.361,.274,.022,.018],[.493,.24,0,0]],patina,d);
    lobe([[.232,.139,0,0],[.369,.179,.036,.03],[.518,.147,.027,.02],[.608,.07,0,0]],leaf,d);
    lobe([[.312,.164,0,0],[.439,.154,.014,.029],[.543,.12,0,0]],amber,d);
    lobe([[.302,.061,0,0],[.425,-.06,.033,.023],[.54,-.197,0,0]],patina,d);
    lobe([[.35,.054,0,0],[.445,-.026,.02,.029],[.522,-.154,0,0]],ink,d);
   }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
  const bud=new THREE.OctahedronGeometry(1),seeds=mergeParts([-1,1].map(d=>PT(bud,0,d*.226,.069,d*.38,0,0,.065,.068,.03)));
  return [g.rotateY(.61),seeds.rotateY(.61)];
 }
 function make(it){
  const i=+(it.rar>=2),[wings,seeds]=models[i]||(models[i]=carve(i)),w=new THREE.Group();
  w.name=it.base;w.userData.silah72=1;
  const m=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:24,specular:0x121810,emissive:0x020302});
  m.userData.tx13=1;mesh(wings,m,w).userData.ol=1;
  const gem=mesh(seeds,new THREE.MeshPhongMaterial({color:0x404d0e,flatShading:true,emissive:0x061102}),w);
  gem.userData.ol=1;gem.material.userData.tx13=1;w.kor182={gem,t:0,shots:new WeakSet()};return w;
 }
 // Çıkış gecikmeli; etkin poz yerine bedeli ödenen örneği izle. Çoklu Atış,
 // yankı ve kule okları aynı örneği kullanmaz; Yaylım Ateşi ise arrowbig üretir.
 function projectile(k,e,s,o){
  if(!o||P.dead||P.cls!=='avci'||MODE!=='play'||!k.shots.has(s))return false;
  for(let i=PROJ.length-1;i>=0;i--){
   const p=PROJ[i];
   if(p.s===s&&p.own==='p'&&p.kind==='arrow'&&p.hit.has(e)&&o.fx===p.x-p.vx&&o.fz===p.z-p.vz)return k.shots.delete(s);
  }
  return false;
 }
 const kit={base:'Gölge Yayı',m:'bow',cls:'avci',make,projectile,life:.19,shine(k){
  const u=k.t/k.kit.life;
  k.gem.material.emissive.setHex(0x061102).lerp(moss,u*u);
  k.gem.scale.y=1+.104*u*(1-u);
 }};
 KIT182.set(kit.base,kit);
 const cast=uCast;uCast=function(s){
  const k=P?.rig?.weapon?.kor182,out=cast.apply(this,arguments);
  if(k?.kit===kit&&s?.sk===SKILLS.a_hizli)k.shots.add(s);
  return out;
 };
}
