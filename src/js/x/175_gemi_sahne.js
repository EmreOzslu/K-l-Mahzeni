/* 175 · Gemi açılışı: yalnız ara sahneye ait sahne ve kaynaklar.
   Oyunun WebGLRenderer'ını ödünç alır; dünya, ışık ve kamera ayarlarını değiştirmez. */
function shipScene175({renderer,heroClass,reducedMotion}={}){
 if(!renderer||typeof THREE==='undefined')return null;
 const T=THREE,world=new T.Scene(),cam=new T.PerspectiveCamera(39,1,.055,120);
 const reduce=reducedMotion??(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 const geo=new Set(),mat=new Set(),tex=new Set();
 const G=g=>(geo.add(g),g),M=m=>(mat.add(m),m);
 const C=c=>new T.Color().setHex(c).convertSRGBToLinear();
 const B=c=>M(new T.MeshBasicMaterial({color:C(c)}));
 const P=(c,e=0,n=14)=>M(new T.MeshPhongMaterial({color:C(c),emissive:C(e),shininess:n,specular:C(0x4e4540)}));
 const box=G(new T.BoxGeometry(1,1,1)),sphere=G(new T.SphereGeometry(1,14,10));
 const cylinder=G(new T.CylinderGeometry(1,1,1,10)),taper=G(new T.CylinderGeometry(.78,1,1,12));
 const disk=G(new T.CircleGeometry(1,56));
 const grp=(p,x=0,y=0,z=0)=>{const o=new T.Group();p.add(o);o.position.set(x,y,z);return o;};
 const mesh=(p,g,m,x,y,z,a=1,b=a,c=a)=>{const o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);o.scale.set(a,b,c);return o;};
 const bx=(p,m,x,y,z,a,b,c)=>mesh(p,box,m,x,y,z,a,b,c);
 const el=(p,m,x,y,z,a,b,c)=>mesh(p,sphere,m,x,y,z,a,b,c);
 const cy=(p,m,x,y,z,a,b,c=a)=>mesh(p,cylinder,m,x,y,z,a,b,c);
 const cl=(v)=>Math.min(1,Math.max(0,v));
 const s=(v)=>{const m=cl(v);return m*m*(3-2*m);};
 const lerp=(a,b,w)=>a+(b-a)*w;
 let seed=0xa17c9;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const inst=(p,g,m,rows)=>{
  const out=new T.InstancedMesh(g,m,rows.length),d=new T.Object3D(),col=new T.Color();
  rows.forEach(([x,y,z,a,b,c,rx=0,ry=0,rz=0,t],i)=>{
   d.position.set(x,y,z);d.scale.set(a,b,c);d.rotation.set(rx,ry,rz);d.updateMatrix();out.setMatrixAt(i,d.matrix);
   if(t!==undefined)out.setColorAt(i,col.setHex(t).convertSRGBToLinear());
  });
  out.instanceMatrix.needsUpdate=true;p.add(out);return out;
 };
 const hold=grp(world),ship=grp(world),shore=grp(world,0,0,-50);
 const fogC=new T.Color(),look=new T.Vector3(),vp=new T.Vector4();
 world.fog=new T.Fog(fogC,13,77);
 world.background=new T.Color();
 const ambient=new T.HemisphereLight(0x9bacba,0x624638,.81);
 world.add(ambient);
 const key=new T.DirectionalLight(0xffca97,1.3),rim=new T.DirectionalLight(0x93b6c2,.76);
 const fire=new T.PointLight(0xffa85d,2.6,4.4,2);
 world.add(key,key.target,rim,fire);key.position.set(1.87,2.35,2.80);rim.position.set(-2.3,4,-6);
 fire.position.set(-1.52,1.46,-.54);
 const trim=P(0x4b3328),darkWood=P(0x30211c),wood=P(0xffffff,0x080403,8);
 const iron=P(0x393937,0x030303,25),tar=P(0x111316),rope=P(0xb39869,0x080503,5);
 const brass=P(0xa57c46,0x140a03,29),lit=B(0xffc27b),faded=B(0xe6a773);
 const woodPalette=[0x755442,0x6c513f,0x604836,0x513f37,0x735540,0x554034];
 wood.onBeforeCompile=sh=>{
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 timber;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 woodP=vec4(position,1.);\n#ifdef USE_INSTANCING\nwoodP=instanceMatrix*woodP;\n#endif\ntimber=(modelMatrix*woodP).xyz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 timber;')
   .replace('#include <color_fragment>','#include <color_fragment>\nfloat woodG=sin(timber.y*71.+timber.z*96.+sin(timber.x*4.2+timber.z*5.)*.9);\nfloat woodT=sin(timber.x*9.+timber.y*44.+timber.z*19.);\ndiffuseColor.rgb*=.86+woodG*.08+woodT*.06;');
 };
 const stain=()=>woodPalette[Math.floor(rand()*woodPalette.length)];
 let glow;
 if(typeof document!=='undefined'){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
  const ctx=canvas.getContext('2d');
  if(ctx){const grd=ctx.createRadialGradient(32,32,0,32,32,32);
   grd.addColorStop(0,'rgba(255,178,87,0.44)');grd.addColorStop(.38,'rgba(255,116,42,0.23)');grd.addColorStop(1,'rgba(255,92,30,0)');
   ctx.fillStyle=grd;ctx.fillRect(0,0,64,64);glow=new T.CanvasTexture(canvas);tex.add(glow);}
 }
 const flare=glow?M(new T.SpriteMaterial({map:glow,transparent:true,depthWrite:false})):null;
 function lantern(p,x,y,z,k=1){
  const o=grp(p,x,y,z);o.scale.setScalar(k);
  const cap=mesh(o,taper,brass,0,.105,0,.135,.11,.12);cap.rotation.y=Math.PI*.25;
  cy(o,brass,0,-.105,0,.135,.045,.12);bx(o,lit,0,0,0,.124,.16,.116);
  for(const a of [-1,1])for(const b of [-1,1])bx(o,iron,a*.071,0,b*.066,.015,.19,.016);
  if(flare){const sp=new T.Sprite(flare);sp.scale.set(.9,.9,1);o.add(sp);}
  return o;
 }
 function crateRows(rows,x,y,z,a){rows.push([x,y+a*.42,z,a,a*.84,a*.74,0,0,0,stain()]);
  for(const k of [-1,1]){rows.push([x+k*a*.39,y+a*.42,z+a*.376,a*.10,a*.84,.025,0,0,0,0x483229]);
   rows.push([x,y+a*.42+k*a*.32,z+a*.382,a*.99,a*.09,.026,0,0,0,0x705340]);}
  rows.push([x,y+a*.42,z+a*.397,a*.08,a*.98,.031,0,0,.86,0x584135]);}
 const hPlanks=[],hBeams=[],cargo=[];
 for(let i=0;i<29;i++)hPlanks.push([0,-.057,i*.31-4.5,6.9,.11,.301,0,0,0,stain()]);
 for(let i=0;i<15;i++)for(const n of [-1,1]){
  hPlanks.push([n*3.3,.19+i*.17,-.46,.12,.157,9.13,0,0,n*.045,stain()]);
  if(i<10)hPlanks.push([n*2.4,.19+i*.17,-4.96,1.85,.16,.13,0,0,0,stain()]);
 }
 for(const a of [-3.8,-2.1,-.4,1.3,3])for(const n of [-1,1])hBeams.push([n*3.18,1.3,a,.16,2.75,.2,0,0,n*-.10]);
 for(const a of [-3.9,-2.3,-.7,1.1,2.9])hBeams.push([0,2.74,a,6.6,.20,.26]);
 for(const [x,z,a] of [[-2.52,2.5,.9],[-2.6,.3,1.0],[-2.65,-.68,.83],[2.61,1.3,.75],[2.69,.2,.92],[-2.48,-3.8,.83],[2.02,-4.2,.55]])crateRows(cargo,x,0,z,a);
 crateRows(cargo,-2.6,.84,.3,.61);crateRows(cargo,2.69,.77,.23,.6);
 inst(hold,box,wood,hPlanks);inst(hold,box,darkWood,hBeams);inst(hold,box,wood,cargo);
 const ladder=grp(hold,1.2,0,-4.36),ladderWood=P(0x655044);
 for(const n of [-1,1])bx(ladder,ladderWood,n*.39,1.46,0,.108,3.01,.155);
 for(let i=0;i<9;i++)bx(ladder,ladderWood,0,.254+i*.30,0,.84,.086,.14);
 ladder.rotation.x=-.12;
 bx(hold,tar,0,2.93,0,6.6,.11,8.14);
 for(const n of [-1,1])for(const c of [-1,1]){
  const b=grp(hold,n*(2.14+(c===1?.36:0)),0,c*2.39);
  el(b,darkWood,0,.387,0,.27,.39,.26);for(const y of [.21,.55])cy(b,iron,0,y,0,.247,.038,.24);
 }
 const holdLamp=lantern(hold,-1.7,1.41,-.71,1.12);
 const holdLampTwo=lantern(hold,2.66,2.33,-2.44,.83);
 const rug=P(0x564043);
 const bed=grp(hold,-.76,0,1.05);
 bx(bed,trim,0,.13,0,.84,.23,1.99);bx(bed,rug,0,.25,0,.85,.11,1.94);
 el(bed,rope,0,.32,.73,.35,.09,.235);
 const planks=[],rails=[],posts=[],joists=[],dockCases=[];
 for(let i=0;i<28;i++){const z=(i-13.5)*.52,w=4.8-1.75*Math.pow(Math.abs(z)/7,2);planks.push([0,-.052,z,w,.105,.510,0,0,0,stain()]);}
 for(const n of [-1,1])for(let i=0;i<14;i++){
  const z=(i-6.5)*1.04, x=n*(2.34-.84*Math.pow(z/7,2)),a=-n*.202*z;
  rails.push([x,.458,z,.14,.087,1.12,0,a,0]);rails.push([x,-.13,z,.19,.30,1.12,0,a,0]);rails.push([x*.95,-.48,z,.17,.36,1.12,0,a,0]);
  if(i%2===0)posts.push([x,.239,z,.105,.51,.109]);
 }
 inst(ship,box,wood,planks);inst(ship,box,trim,rails);inst(ship,box,rope,posts);
 const mast=grp(ship,0,0,.44);
 cy(mast,trim,0,2.34,0,.118,4.74);cy(mast,brass,0,.31,0,.146,.132);
 bx(mast,trim,0,3.85,0,3.71,.11,.10);
 const sailG=G(new T.PlaneGeometry(3.48,2.7,15,12));
 let sailPos=sailG.attributes.position;
 for(let j=0;j<sailPos.count;j++){
  const x=sailPos.getX(j),y=sailPos.getY(j),u=x/1.74,v=y/1.35;
  sailPos.setXYZ(j,x*(.9+.10*v),y+.11*Math.abs(u),.55*(1-u*u)*(1-v*v)+.055*Math.cos(x*16)*(1-v*v));
 }
 sailG.computeVertexNormals();
 const sailM=P(0x8a8271,0x101a1a,5);sailM.side=T.DoubleSide;
 const sail=mesh(mast,sailG,sailM,0,2.42,-.055);
 const ropeBetween=(p,a,b,r)=>{const v=new T.Vector3(...a),w=new T.Vector3(...b),d=w.clone().sub(v);
  const o=cy(p,rope,(v.x+w.x)*.5,(v.y+w.y)*.5,(v.z+w.z)*.5,r,d.length());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());};
 for(const n of [-1,1]){ropeBetween(ship,[0,4.65,.44],[n*2.07,.55,2.2],.023);ropeBetween(ship,[n*1.76,3.85,.44],[n*2.03,.48,-2.9],.016);}
 lantern(ship,-1.74,.53,-4.0,.85);lantern(ship,1.58,.53,-5.1,.78);
 for(const z of [3.4,4.25])crateRows(dockCases,-1.56,0,z,.67);
 inst(ship,box,wood,dockCases);
 /* Uzak Kale: siluet katmanları ve iskele fenerleri. */
 const cliff=P(0x293538,0x091313,5),wall=P(0x424a47,0x101b1b,7),roof=P(0x383637,0x121318,6);
 const shoreCliff=[],shoreWall=[],shoreRoof=[],windows=[];
 const cone=G(new T.ConeGeometry(1,1,4));
 for(let i=0;i<31;i++){
  const x=(i-15)*1.79,y=1.2+Math.exp(-x*x/224)*4.15+rand()*2.4,z=-5-rand()*4;
  shoreCliff.push([x,y*.38,z,4+rand()*4,y,4+rand()*3,0,rand()*.4,rand()*.12-.06]);
  if(i>3&&i<28){
   const h=1.74+rand()*3.25,w=1.15+rand()*.86,sx=x+rand()*.45,sy=y*.84,sz=z+rand()*2.8;
   shoreWall.push([sx,sy+h*.5,sz,w,h,2.35]);shoreRoof.push([sx,sy+h+.53,sz,w*.82,1.15,1.65,0,Math.PI/4,0]);
   if(rand()>.3)windows.push([sx,sy+h*.60,sz+1.185,.12,.21,.045]);
  }
 }
 for(const [x,z,h] of [[-4.5,-14,13.1],[.5,-14.3,17.8],[6.1,-13.4,14.7],[-8,-12.5,10.7]]){
  shoreWall.push([x,h*.5-1,z,2.9,h,2.9]);
  shoreRoof.push([x,h+.25,z,2.38,2.6,2.38,0,Math.PI/4,0]);
  windows.push([x,h-3,z+1.458,.19,.5,.05]);
 }
 for(let i=0;i<21;i++){const x=(i-10)*1.27;joists.push([x,-.08,3.1,1.227,.15,3.8]);if(i%3===0)joists.push([x,-.44,4.4,.17,1.83,.17]);}
 for(let i=0;i<7;i++)lantern(shore,(i-3)*3.61,.72,4.4,.8);
 inst(shore,box,wood,joists.map(r=>r.concat([0,0,0,stain()])));inst(shore,box,cliff,shoreCliff);
 inst(shore,box,wall,shoreWall);inst(shore,cone,roof,shoreRoof);inst(shore,box,faded,windows);
 const moon=mesh(world,disk,B(0xc8dbcd),-16,17,-81,4.3);moon.rotation.y=-.17;
 const seaClock={value:0};
 const seaMat=M(new T.ShaderMaterial({uniforms:{t:seaClock},vertexShader:`
 varying vec2 p; varying float d;
 void main(){vec4 v=modelViewMatrix*vec4(position,1.);d=length(v.xyz);p=position.xy;gl_Position=projectionMatrix*v;}`,
 fragmentShader:`
 uniform float t; varying vec2 p; varying float d;
 void main(){float a=sin(p.y*1.8+p.x*.34+t)+sin(p.y*3.7-p.x*.32+t*.72)*.28;
 float crest=pow(max(a*.78,0.),8.);float c=sin(p.x*.62+p.y*.27+t*.29)*.43+.57;
 vec3 water=vec3(.060,.100,.115)+crest*.138*c*vec3(.58,.85,.90);
 float glint=exp(-abs(p.x+8.+p.y*.14)*.22)*pow(max(a*.73,0.),5.)*.20;
 water+=vec3(.67,.75,.69)*glint; water=mix(water,vec3(.14,.205,.218),smoothstep(17.,81.,d));gl_FragColor=vec4(water,1.);}
 `}));
 const sea=mesh(world,G(new T.PlaneGeometry(230,220)),seaMat,0,-.87,-36);sea.rotation.x=-Math.PI/2;
 /* Thyra: rain cape, copper braid, worn linen, and articulated facial features.
    Local +Z faces the viewer. Facial meshes only move inside the cutscene. */
 const skin=P(0xc89479,0x1e0d08,23),skinShade=P(0xa76c57,0x170907,13);
 const linen=P(0xb6aa92,0x10100a,6),coat=P(0x28434c,0x091417,9),coatD=P(0x192b31,0x070e15,7);
 const thread=P(0x5d7374,0x081316,11),rust=P(0xa4482b,0x150704,5);
 const leather=P(0x4c3027,0x090302,13),wetBoot=P(0x292421,0x070502,22);
 const hair=P(0x563124,0x190603,24),hairDark=P(0x321d19,0x130403,16),strand=P(0x80523a,0x170705,22);
 const white=P(0xd2c2ac,0x28170f,18),iris=P(0x4c7370,0x0c1e1a,23),pupil=P(0x18100d,0x040202,18);
 const mouthInk=B(0x26151a),lip=P(0x9b5351,0x160707,17),lipMain=P(0xae6461,0x1b0807,23);
 function patch(p,m,pts,idx){
  const g=G(new T.BufferGeometry());g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(idx);g.computeVertexNormals();
  return mesh(p,g,m,0,0,0);
 }
 const root=grp(world),torso=grp(root,0,.90,0);
 // Narrow waist and natural shoulder width; movement is split at hip, chest, neck and elbow.
 el(torso,coatD,0,.06,0,.191,.175,.114);
 el(torso,leather,0,.218,.003,.161,.209,.099);
 el(torso,coat,0,.365,-.006,.201,.187,.12);
 el(torso,leather,0,.268,.071,.128,.164,.051);
 bx(torso,linen,0,.358,.119,.055,.224,.017);
 const skirt=mesh(root,G(new T.CylinderGeometry(.177,.224,.415,14,1,true)),coatD,0,.745,0,1,1,.65);
 const cloak=grp(torso,0,.355,-.065);
 const capeMat=P(0x29434a,0x081318,8);capeMat.side=T.DoubleSide;
 patch(cloak,capeMat,[-.23,.11,-.018,-.24,-.2,-.115,-.214,-.76,-.064,-.113,-.8,-.142,0,-.776,-.106,.104,-.815,-.128,.237,-.74,-.057,.258,-.17,-.102,.224,.10,-.016,0,-.06,-.1,0,-.37,-.16],
  [0,1,9,0,9,8,8,9,7,1,2,10,1,10,9,9,10,7,7,10,6,2,3,10,3,4,10,4,5,10,5,6,10]);
 patch(cloak,capeMat,[-.246,.085,.068,-.15,.09,.15,-.121,-.22,.199,-.197,-.52,.143,-.255,-.40,.059],
  [0,2,1,0,4,2,4,3,2]);
 patch(cloak,capeMat,[.246,.085,.064,.148,.09,.15,.124,-.275,.188,.211,-.571,.139,.253,-.40,.051],
  [0,1,2,0,2,4,4,2,3]);
 const shoulders=[],knees=[],legs=[],forearms=[];
 for(const side of [-1,1]){
  const upper=grp(torso,side*.194,.407,0),lower=grp(upper,0,-.233,0);
  el(upper,coat,0,-.042,0,.073,.108,.075);el(upper,coat,0,-.132,0,.052,.126,.059);
  el(lower,coatD,0,-.091,0,.045,.109,.050);
  cy(lower,thread,0,-.173,0,.051,.035,.049);el(lower,skin,0,-.218,.01,.035,.056,.033);
  el(lower,skinShade,side*.022,-.208,.031,.016,.039,.016);
  shoulders.push(upper);forearms.push(lower);
  const leg=grp(root,side*.087,.882,0),knee=grp(leg,0,-.423,0);
  el(leg,coatD,0,-.199,0,.076,.238,.078);
  el(knee,wetBoot,0,-.185,0,.059,.188,.058);
  cy(knee,leather,0,-.04,0,.063,.09);el(knee,wetBoot,0,-.404,.048,.066,.062,.133);
  legs.push(leg);knees.push(knee);
 }
 const handLamp=lantern(forearms[0],0,-.346,.021,.71);
 const lampLoop=mesh(forearms[0],G(new T.TorusGeometry(.032,.009,5,12)),brass,0,-.248,.024);
 lampLoop.scale.y=1.13;
 const purse=grp(torso,.175,.039,.018);el(purse,leather,0,0,0,.063,.104,.08);
 bx(purse,brass,.008,.021,.071,.035,.026,.014);
 cy(torso,rust,0,.479,0,.101,.057,.096);
 el(torso,rust,-.066,.462,.069,.059,.045,.050);
 const scarf=bx(torso,rust,-.067,.321,.137,.048,.224,.019);scarf.rotation.z=.166;
 const brooch=el(torso,brass,.133,.397,.13,.033,.035,.016);
 el(torso,thread,.133,.397,.142,.015,.017,.006);
 const strap=bx(torso,leather,.046,.254,.139,.028,.383,.020);strap.rotation.z=.43;
 const mark=bx(torso,brass,.092,.35,.156,.044,.041,.018);mark.rotation.z=.43;
 cy(torso,skin,0,.52,0,.049,.092,.051);
 const head=grp(torso,0,.529,0);
 const faceG=G(new T.SphereGeometry(1,24,17));
 const fa=faceG.attributes.position;
 for(let i=0;i<fa.count;i++){
  const x=fa.getX(i),y=fa.getY(i),z=fa.getZ(i), jaw=s((y+.83)/.80);
  fa.setXYZ(i,x*(.085+.021*jaw),.124+y*.127,z*(.081+.017*jaw)+(y<0?.006*(1-jaw):0));
 }
 faceG.computeVertexNormals();
 mesh(head,faceG,skin,0,0,0);
 const capG=G(new T.SphereGeometry(1,20,13,0,Math.PI*2,0,Math.PI*.55));
 mesh(head,capG,hair,0,.14,-.017,.11,.133,.105).rotation.x=-.12;
 el(head,hairDark,0,.118,-.057,.104,.095,.073);
 const hairSwipe=el(head,strand,-.031,.226,.044,.079,.030,.064);hairSwipe.rotation.z=.28;
 const fringe=el(head,hair,.059,.20,.05,.04,.053,.053);fringe.rotation.z=.46;
 const braid=grp(head,.029,.108,-.086);
 for(let i=0;i<8;i++){
  el(braid,i%2?hair:strand,Math.sin(i*1.7)*.011,-i*.039,-.011*i,.031-i*.0014,.033-i*.0013,.026-i*.001);
 }
 el(braid,rust,0,-.286,-.078,.020,.016,.017);
 el(head,skin,.0,.126,.087,.015,.029,.029);
 el(head,skin,0,.106,.102,.018,.013,.021);
 el(head,skin,0,.030,.051,.032,.018,.024);
 const lids=[],brows=[];
 for(const n of [-1,1]){
  el(head,skin,n*.102,.117,.001,.018,.032,.019);
  el(head,brass,n*.107,.092,.010,.009,.012,.006);
  const cX=n*.039;
  el(head,skinShade,cX,.143,.077,.027,.010,.016);
  const eye=grp(head,cX,.143,.089);
  eye.rotation.y=n*.14;lids.push(eye);
  el(eye,white,0,0,0,.019,.0055,.0048);
  el(eye,iris,-n*.001,0,.004,.006,.006,.002);
  el(eye,pupil,-n*.002,0,.0056,.0034,.0038,.0014);
  el(eye,linen,-.0026,.0033,.008,.0017,.0017,.0014);
  const brow=el(head,hairDark,cX,.164,.087,.021,.0026,.0049);
  brows.push(brow);
 }
 const lips=grp(head,0,.073,.084);
 const opening=el(lips,mouthInk,0,-.0007,.0022,.026,.0035,.0042);
 const upperLip=el(lips,lip,0,.0024,.005,.026,.0037,.0039);
 const lowerLip=el(lips,lipMain,0,-.0032,.005,.024,.0044,.0041);
 const jaw=el(head,skin,0,.044,.060,.034,.019,.018);
 const tooth=el(lips,linen,0,0,.006,.016,.0018,.0012);
 const shadowMat=M(new T.MeshBasicMaterial({color:0x0f1313,transparent:true,opacity:.30,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
 const contact=mesh(world,disk,shadowMat,0,.003,0,.31,.23,1);contact.rotation.x=-Math.PI/2;

 /* Use a lightweight always-available stand-in in the dark hold. A second GLB fetch
    would stall this scene on mobile; the distinct class palette survives the cut. */
 const colors={sovalye:0x734938,bekci:0x4e6352,cadi:0x4c5e78,rahip:0x7a4d4b,rahibe:0x7c614c,dansci:0x68667d,avci:0x566654,arbalet:0x846549};
 const advent=grp(bed,0,.40,0.10),heroCloth=P(colors[heroClass]||colors.sovalye,0x080605,13);
 const heroCape=P(0x32292a,0x070405,8);
 const heroChest=grp(advent,0,0,0);
 el(heroChest,heroCloth,0,0,0,.27,.153,.38);
 el(heroChest,heroCape,0,.135,.042,.249,.032,.306);
 bx(heroChest,leather,0,.14,-.04,.441,.047,.054).rotation.y=.08;
 bx(heroChest,brass,.045,.169,-.05,.047,.018,.055);
 const sleeper=grp(heroChest,0,.04,.405);
 el(sleeper,heroCape,0,.039,0,.124,.134,.137);
 el(sleeper,skin,0,.048,.072,.080,.084,.073);
 for(const n of [-1,1]){
  el(heroChest,heroCloth,n*.257,-.005,.01,.073,.080,.253);
  el(heroChest,wetBoot,n*.116,-.035,-.51,.085,.091,.267);
 }
 const deckHero=grp(ship,.2,0,1.25);
 el(deckHero,heroCloth,0,1.25,0,.259,.34,.135);
 el(deckHero,heroCape,0,.976,.057,.251,.444,.132);
 el(deckHero,heroCape,0,1.675,0,.123,.138,.113);
 for(const n of [-1,1]){
  el(deckHero,heroCloth,n*.265,1.20,0,.065,.265,.076);
  el(deckHero,wetBoot,n*.100,.352,0,.087,.365,.081);
 }
 let dead=false,lastBeat,beatStart=0;
 const HROW=[.74,.48,2.62,-.87,.50,1.15,.86,.53,2.47,-.85,.56,1.00,37],
 CROW=[.17,1.35,.79,.34,1.14,-1.38,.19,1.40,.65,.36,1.16,-1.42,39],
 DROW=[1.47,1.69,-2.44,.16,1.06,-4.08,1.16,1.65,-2.99,-.23,1.13,-4.52,39],
 PROW=[2.07,1.47,2.54,-.97,1.74,-21,1.76,1.55,2.32,-.41,2.14,-18,44];
 function render({time=0,beat='hold',elapsed=0,speaking=false,mouth=0,phase}={}){
  if(dead)return;
  const interior=beat==='hold'||beat==='call',call=beat==='call',walk=beat==='deck',app=beat==='harbor';
  hold.visible=interior;ship.visible=shore.visible=sea.visible=moon.visible=!interior;
  advent.visible=!call; deckHero.visible=app;
  if(beat!==lastBeat){lastBeat=beat;beatStart=time-elapsed;}
  const clock=Math.max(elapsed,time-beatStart);
  const t=reduce?0:time,slide=reduce?0:s(clock/(app?4.3:walk?10:3.2));
  const playPhase=Number.isFinite(phase)?cl(phase):(elapsed%3.8)/3.8;
  const lipPos=speaking?cl(mouth):0;
  const sway=Math.sin(t*1.29),roll=Math.sin(t*.71);
  seaClock.value=t*.72;shore.position.z=app?lerp(-63,-28,reduce?.68:slide):-63;
  ship.rotation.z=roll*.022;ship.rotation.x=sway*.008;sail.rotation.x=sway*.015;
  hold.rotation.z=roll*.005;deckHero.rotation.y=-.16;deckHero.position.y=.01+sway*.008;
  holdLamp.rotation.z=.055*sway;holdLampTwo.rotation.z=.025*roll;
  root.visible=beat!=='hold';contact.visible=call||walk;
  const walkLead=walk&&!reduce?s(clock/2.55):1,wfreq=reduce?0:clock*6.7;
  const step=walk&&!reduce?Math.sin(wfreq)*(1-s((clock-1.64)/.94)):0;
  const beckon=call&&!reduce?s(elapsed/.60)*(1-s((elapsed-2.7)/1.02)):0;
  const indicate=app&&!reduce?s(elapsed/.82)*(1-s((elapsed-3)/1.6)):0;
  const phrase=(!reduce&&speaking?Math.sin(Math.PI*playPhase)*.10:0);
  const breath=Math.sin(t*2.3)*.008;
  if(call){root.position.set(.36,.009,-1.47);root.rotation.y=-.035+Math.sin(t*1.2)*.061;}
  else if(app){root.position.set(-.55,.009,-3.91);root.rotation.y=Math.PI-.61;}
  else{root.position.set(lerp(.24,-.24,walkLead),.008+Math.abs(step)*.034,lerp(-3.44,-4.60,walkLead));root.rotation.y=reduce?.56:lerp(2.24,.42,s((clock-1.01)/1.28));}
  contact.position.x=root.position.x;contact.position.z=root.position.z;
  torso.position.y=.90+breath;torso.rotation.x=(call?.071:0)+step*.035;
  torso.rotation.y=step*.081-phrase*.56;torso.rotation.z=step*.032;
  cloak.rotation.x=Math.sin(t*2.2)*(.021+Math.abs(step)*.09);cloak.rotation.y=Math.sin(t*1.42)*.038;
  skirt.rotation.z=-step*.026;head.rotation.y=phrase+Math.sin(t*.78)*.076+(app?-.12:0);
  head.rotation.x=-.048+Math.sin(t*1.72)*.046+lipPos*.026;
  head.rotation.z=Math.sin(t*1.35)*.032;
  braid.rotation.x=.024*Math.sin(t*2.11)+step*.14;
  shoulders[0].rotation.set(-.19+step*.23,0,-.147);
  shoulders[1].rotation.set(-.10-step*.28-beckon*.81-indicate*1.05,0,.147+beckon*.31+indicate*.22);
  forearms[0].rotation.x=-.51+Math.sin(t*2.05)*.075;
  forearms[1].rotation.x=-.13-beckon*(1.15+.30*Math.sin(t*5.7))-phrase*1.68+indicate*.025;
  forearms[1].rotation.z=(beckon*.14+indicate*.08)*Math.sin(t*2.19);
  handLamp.rotation.z=Math.sin(t*2.11)*.082-step*.15; lampLoop.rotation.z=handLamp.rotation.z;
  for(let i=0;i<2;i++){
   const n=i===0?-1:1;legs[i].rotation.x=n*step*.47;
   knees[i].rotation.x=Math.max(0,n*step)*.58;
   brows[i].position.y=.165+lipPos*.002+(i===0?phrase*.027:phrase*.016);
   brows[i].rotation.z=n*(.084-phrase*.7);
   const blink=reduce?1:1-.93*Math.exp(-Math.pow(((time+i*.018)%4.53-4.15)*20,2));
   lids[i].scale.y=blink;
  }
  opening.scale.y=.0018+lipPos*.0072;opening.scale.x=.021+lipPos*.002;
  upperLip.position.y=.0020+lipPos*.003;lowerLip.position.y=-.0027-lipPos*.0072;
  jaw.position.y=.046-lipPos*.0065; tooth.visible=lipPos>.38;
  tooth.position.y=.001+lipPos*.0025;
  heroChest.rotation.x=.010*Math.sin(t*2.2);
  sleeper.rotation.z=-.09+slide*.092;
  const q=beat==='hold'?HROW:call?CROW:app?PROW:DROW;
  cam.position.set(lerp(q[0],q[6],slide),lerp(q[1],q[7],slide),lerp(q[2],q[8],slide));
  look.set(lerp(q[3],q[9],slide),lerp(q[4],q[10],slide),lerp(q[5],q[11],slide)+(!interior&&!app?-walkLead*.02:0));
  renderer.getViewport(vp);
  const aspect=vp.z/Math.max(1,vp.w);
  const fov=aspect<1?q[12]+Math.min(16,(1-aspect)*30):q[12];
  // Portrait: place Thyra clear of the left crop while keeping the harbor in frame.
  const portrait=s((1.10-aspect)/.67);
  if(app)look.x-=3.8*portrait;
  else if(walk){look.x-=.32*portrait*(1-walkLead);look.z+=.26*portrait*(1-walkLead);}
  if(cam.aspect!==aspect||cam.fov!==fov){cam.aspect=aspect;cam.fov=fov;cam.updateProjectionMatrix();}
  cam.lookAt(look);
  world.background.setHex(interior?0x17141b:0x405659);
  world.fog.color.copy(world.background);world.fog.near=interior?6.5:17;
  world.fog.far=interior?19:86;
  key.intensity=interior?1.14:.92;key.color.setHex(interior?0xffbd80:0xb9d0c9);
  ambient.intensity=interior?.59:.81;rim.intensity=interior?.76:1.01;
  fire.intensity=interior?2.75:1.04;
  fire.position.set(interior?-1.52:-1.36,interior?1.43:.65,interior?-.54:-3.03);
  const exposure=renderer.toneMappingExposure;
  try{renderer.toneMappingExposure=interior?.91:1.04;renderer.render(world,cam);}
  finally{renderer.toneMappingExposure=exposure;}
 }
 function dispose(){if(dead)return;dead=true;world.traverse(o=>{if(o.isInstancedMesh&&o.dispose)o.dispose();});
  for(const x of geo)x.dispose();for(const x of mat)x.dispose();for(const x of tex)x.dispose();world.clear();}
 return {render,dispose};
}
