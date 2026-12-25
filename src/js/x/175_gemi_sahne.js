/* 175 · Kül Denizi: gezilebilir ölçekte gemi seti, 3D dalga/köpük ve uzak mat resimler.
   Dünya, ışıkları ve kaynakları yalnız ara sahneye aittir. */
function shipScene175({renderer,heroClass,player,reducedMotion,oyuncusuz}={}){
 if(!renderer||typeof THREE==='undefined')return null;
 const T=THREE,world=new T.Scene(),cam=new T.PerspectiveCamera(41,1,.048,180);
 const reduce=reducedMotion??(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 const geometries=new Set(),materials=new Set(),textures=new Set(),ready=[];
 const G=x=>(geometries.add(x),x),M=x=>(materials.add(x),x),C=x=>new T.Color().setHex(x).convertSRGBToLinear();
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>{const f=clamp(x);return f*f*(3-2*f);},mix=(a,b,t)=>a+(b-a)*t;
 let seed=0xb1765,dead=false;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const box=G(new T.BoxGeometry(1,1,1)),round=G(new T.CylinderGeometry(1,1,1,10)),ball=G(new T.SphereGeometry(1,10,7));
 const taper=G(new T.CylinderGeometry(.76,1,1,8)),plate=G(new T.PlaneGeometry(2,2));
 const group=(p,x=0,y=0,z=0)=>{const o=new T.Group();p.add(o);o.position.set(x,y,z);return o;};
 const mesh=(p,g,m,x=0,y=0,z=0,a=1,b=a,c=a)=>{const o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);o.scale.set(a,b,c);return o;};
 const bx=(p,m,x,y,z,a,b,c)=>mesh(p,box,m,x,y,z,a,b,c),tube=(p,m,x,y,z,a,b,c=a)=>mesh(p,round,m,x,y,z,a,b,c);
 const basic=(c,o={})=>M(new T.MeshBasicMaterial({color:C(c),...o}));
 const lit=(c,o={})=>M(new T.MeshPhongMaterial({color:C(c),shininess:16,specular:C(0x554e48),...o}));
 function texture(m,url,repeat=1,normal=false){
  if(typeof document==='undefined')return;
  ready.push(new Promise(resolve=>{
   const tx=new T.TextureLoader().load(url,loaded=>{
    if(dead){loaded.dispose();resolve(false);return;}
    if(normal)m.normalMap=loaded;else m.map=loaded;
    m.needsUpdate=true;resolve(true);
   },undefined,()=>resolve(false));
   if(!normal)tx.encoding=T.sRGBEncoding;
   tx.anisotropy=Math.min(4,renderer.capabilities?.getMaxAnisotropy?.()||1);
   tx.minFilter=T.LinearMipmapLinearFilter;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(repeat,repeat);
   textures.add(tx);
  }));
 }
 const hwood=lit(0xb99575,{shininess:23}),plank=lit(0xb2a397,{shininess:24,specular:C(0x63717a)});
 const keel=lit(0x594939),trim=lit(0x736652,{shininess:27}),iron=lit(0x3a454d,{shininess:64,specular:C(0x8b9b9c)});
 const rib=lit(0x312a20,{shininess:8}),oiled=lit(0x3f322a,{shininess:27}),tile=lit(0x242b2e,{shininess:17});
 const hemp=lit(0x7c6241,{shininess:2}),bronze=lit(0xb69a62,{shininess:42}),linen=lit(0x938773,{shininess:3,side:T.DoubleSide});
 const quilt=lit(0x755758,{shininess:6,side:T.DoubleSide}),stone=lit(0x686c68,{shininess:4}),lampCore=basic(0xffc27f,{toneMapped:false});
 texture(hwood,'assets/tex/medieval_wood_diff.webp');texture(plank,'assets/tex/old_planks_02_diff.webp');
 texture(hwood,'assets/tex/medieval_wood_nor.webp',1,true);texture(plank,'assets/tex/old_planks_02_nor.webp',1,true);
 texture(linen,'assets/tex/rough_linen_diff.webp',2);texture(quilt,'assets/tex/ni_cloth_1_diff.webp',2);
 texture(stone,'assets/tex/castle_wall_varriation_diff.webp');
 hwood.normalScale.set(.56,.56);plank.normalScale.set(.48,.48);
 function inst(p,g,m,rows){
  const o=new T.InstancedMesh(g,m,rows.length),d=new T.Object3D(),color=new T.Color();
  rows.forEach(([x,y,z,a,b,c,rx=0,ry=0,rz=0,t],i)=>{
   d.position.set(x,y,z);d.scale.set(a,b,c);d.rotation.set(rx,ry,rz);d.updateMatrix();o.setMatrixAt(i,d.matrix);
   if(t!==undefined)o.setColorAt(i,color.setHex(t).convertSRGBToLinear());
  });p.add(o);return o;
 }
 function pipe(p,pts,r,m,seg=16,n=5){
  const path=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)));
  return mesh(p,G(new T.TubeGeometry(path,seg,r,n,false)),m);
 }
 const colorList=[0xd0a27a,0xddb798,0xb08f73,0xc09978,0xd6a47b,0xbea992];
 const stain=()=>colorList[Math.floor(rand()*colorList.length)];
 function panel(rows,x,y,z,w,h,d){rows.push([x,y+h*.5,z,w,h,d,0,0,0,stain()]);
  for(const n of [-1,1])rows.push([x+n*w*.40,y+h*.5,z+d*.511,w*.095,h,.04,0,0,0,0x725a46]);
  rows.push([x,y+h*.5,z+d*.527,w*.09,h*1.15,.05,0,0,.70,0x725a46]);}
 const hold=group(world),ship=group(world),dock=group(world,0,0,-26);
 const ambient=new T.HemisphereLight(0xb1c2e0,0x41382f,.96);
 const key=new T.DirectionalLight(0xbbd2e4,1.3),rim=new T.DirectionalLight(0xb0b8db,.8);
 const lamp=new T.PointLight(0xffb77f,3.25,8,2),fill=new T.PointLight(0x99b0b6,.82,10,1.7);
 world.add(cam,ambient,key,key.target,rim,lamp,fill);key.position.set(-1,5,1.75);rim.position.set(3,3,-4);
 world.background=new T.Color(0x22383d);world.fog=new T.Fog(0x456064,8,50);
 let glow=null;
 if(typeof document!=='undefined'){
  const c=document.createElement('canvas');c.width=c.height=64;const cx=c.getContext('2d');
  if(cx){const gr=cx.createRadialGradient(32,32,1,32,32,32);
   gr.addColorStop(0,'rgba(255,218,143,0.50)');gr.addColorStop(.27,'rgba(245,147,61,0.32)');gr.addColorStop(.65,'rgba(241,99,40,0.10)');gr.addColorStop(1,'rgba(241,92,33,0)');
   cx.fillStyle=gr;cx.fillRect(0,0,64,64);glow=new T.CanvasTexture(c);textures.add(glow);}
 }
 const aura=glow?M(new T.SpriteMaterial({map:glow,transparent:true,depthWrite:false,toneMapped:false})):null;
 function lantern(p,x,y,z,k=1){
  const a=group(p,x,y,z);a.scale.setScalar(k);
  mesh(a,taper,bronze,0,.15,0,.13,.105,.13);tube(a,bronze,0,-.115,0,.124,.04);
  tube(a,lampCore,0,.012,0,.063,.203);for(let i=0;i<6;i++){
   const t=i*Math.PI/3;bx(a,iron,Math.cos(t)*.094,.01,Math.sin(t)*.094,.015,.243,.015);
  }
  if(aura){const a2=new T.Sprite(aura);a2.scale.set(1.48,1.48,1);a.add(a2);}
  return a;
 }
 function sheet(p,m,x,y,z,w,h,bulge=.2,herald=false){
  const g=G(new T.PlaneGeometry(w,h,16,12)),a=g.attributes.position;
  for(let i=0;i<a.count;i++){
   const u=a.getX(i)/(w*.5),v=a.getY(i)/(h*.5),px=a.getX(i),py=a.getY(i);
   a.setXYZ(i,px*(1-.14*(1-v)*.5),py+.11*u*u-(v<-.91?.10*Math.pow(Math.abs(Math.sin(u*15.4)),4):0),
    bulge*(1-u*u)*(1-v*v)+.031*Math.sin(u*21.4)*(.3+.7*(1-v*v)));
  }
  g.computeVertexNormals();const o=mesh(p,g,m,x,y,z);
  if(herald){
   const med=group(o,0,-.04,bulge+.035),ink=basic(0x462f30,{side:T.DoubleSide});
   bx(med,ink,0,.21,0,.39,.015,.008);bx(med,ink,0,-.21,0,.39,.015,.008);
   for(const j of [-1,0,1])bx(med,ink,j*.09,0,0,.023,.41,.01);
  }
  return o;
 }
 /* Ambar: dalga ile birlikte kayan kavisli omurga, döşeme, kirişler ve yük. */
 const floor=[],cargo=[];
 const roomWidth=3.16,stern=-6.32,aft=4.04;
 for(let ix=-7;ix<=7;ix++){
  const cuts=[stern,-4.24,-1.80,.62,2.65,aft];
  for(let iz=1;iz<cuts.length-1;iz++)cuts[iz]+=(Math.abs(ix)%2)*.47;
  for(let iz=0;iz<cuts.length-1;iz++){
   const lo=cuts[iz],hi=cuts[iz+1];floor.push([ix*.42,-.063,(lo+hi)*.5,.413,.12,hi-lo-.018,0,0,0,stain()]);
  }
 }

 const outline=new T.Shape(),shapePoints=[];
 for(const n of [-1,1])for(let i=0;i<17;i++){
  const z=n*(i/16*14.60-7.30),w=(.13+3.39*Math.pow(Math.max(0,1-(z/7.43)**4),.46));
  shapePoints.push([n*w,z]);
 }
 shapePoints.forEach(([x,z],i)=>i?outline.lineTo(x,-z):outline.moveTo(x,-z));outline.closePath();
 const bilge=G(new T.ExtrudeGeometry(outline,{depth:.33,bevelEnabled:false}));
 bilge.rotateX(-Math.PI/2);
 mesh(hold,bilge,rib,0,-.50,-.68);
 const bulk=[],stringers=[];
 for(let j=0;j<13;j++){
  const y=.09+j*.163;
  bulk.push([0,y,stern-.07,6.35,.157,.19,0,0,0,stain()]);
  if(j<4)bulk.push([0,y,aft+.06,6.34,.157,.18,0,0,0,stain()]);
 }
 for(const n of [-1,1])for(const z of [-5.40,-3.7,-1.5,.71,2.9]){
  stringers.push([n*roomWidth,.032,z,.18,.13,2.1,0,0,0],[n*3.41,-.08,z,.095,.22,2.1,0,0,0]);
 }
 inst(hold,box,hwood,bulk);inst(hold,box,oiled,stringers);
 for(const n of [-1,1]){
  const side=group(hold),slats=[],joints=[];

  for(let j=0;j<12;j++){
   const y=.13+j*.207,x=n*(2.29+.75*Math.sin(y*.65));
   slats.push([x,y,-1.12,.16,.208,10.3,0,0,-n*.24,stain()]);
  }
  for(const z of [-5.7,-4.35,-2.68,-.78,1.26,3.1]){
   pipe(side,[[n*2.00,-.05,z],[n*2.39,.39,z],[n*2.74,1.31,z],[n*2.91,2.36,z],[n*2.62,2.65,z]],.112,rib,10,6);
   joints.push([n*2.59,2.57,z,.45,.22,.21,0,0,n*.37]);
  }
  inst(side,box,hwood,slats);inst(side,box,oiled,joints);
 }
 // Kıç yükü ve sancaktaki sandıklar.
 for(const [x,y,z,a] of [[-2.10,0,2.63,.81],[-2.59,0,.18,.91],[-2.28,0,-1.8,.84],[2.65,0,-.35,.95],[2.54,.95,-.32,.64],[-2,0,-5,.82],[2.1,0,-5.2,.85]])panel(cargo,x,y,z,a,a*.94,a*.83);
 inst(hold,box,hwood,floor);inst(hold,box,hwood,cargo);
 // The continuous stair uses the same trajectory as the actors. Eight open
 // oak treads, upper lip and a rail; cabin and deck now have different elevations.
 const stair175={x:.86,z:-3.16,n:8,run:.236,rise:.20},floorY175=-1.60;
 const stair=group(hold,stair175.x,0,stair175.z);
 hold.position.y=floorY175;
 for(let i=1;i<=stair175.n;i++){
  const z=-stair175.run*i,y=stair175.rise*i;
  bx(stair,hwood,0,y-.041,z,1.11,.082,.260);
  bx(stair,trim,0,y-.069,z+.115,1.13,.070,.042);
  if(i%2)bx(stair,bronze,.46,y+.005,z,.028,.012,.028);
 }
 for(const n of [-1,1]){
  pipe(stair,[[n*.53,.64,.04],[n*.53,1.06,-.49],[n*.53,1.58,-1.12],[n*.53,2.22,-1.89]],.037,oiled,14,8);
  for(const i of [0,3,6,8])bx(stair,trim,n*.52,.357+i*.20,-i*.236,.063,.68,.067);
 }
 bx(stair,oiled,0,1.548,-2.18,1.48,.10,.56);

 // Üst sahanlık. Kapı sağ menteşesinden dışarı açılır.
 const portal=group(hold,.86,1.6,-5.38),door=group(portal,.78);
 door.name='Güverte kapısı';
 const battens=[],wall=[],joists=[];
 for(let i=0;i<8;i++)battens.push([-.096-i*.194,1.09,0,.191,2.19,.09,0,0,0,stain()]);
 inst(door,box,hwood,battens);
 for(const y of [.21,1.1,1.99])bx(door,iron,-.77,y,.058,1.52,.079,.035);
 mesh(door,ball,bronze,-1.32,1.1,.14,.077);
 for(let i=0;i<19;i++){
  wall.push([-2.29,-1.5+i*.21,0,2.99,.205,.16],[1.49,-1.5+i*.21,0,1.42,.205,.16]);
 }
 for(const n of [-1,1])bx(portal,oiled,n*.84,1.11,.09,.15,2.31,.27);
 bx(portal,trim,0,2.29,.07,2.01,.19,.29);
 inst(portal,box,hwood,wall);
 for(const z of [-4.7,-3.2,-1.4,.46,2.5,3.85]){
  joists.push([0,3.86,z,6,.24,.26]);
  for(const n of [-1,1])joists.push([n*2.66,1.91,z,.19,3.85,.23],[n*2.13,3.26,z,.2,1.69,.22,0,0,n*.76]);
 }
 inst(hold,box,oiled,joists);
 bx(hold,hwood,0,3.99,-.72,6.3,.13,9.65);
 bx(hold,hwood,0,2.05,4.12,6.28,4.1,.12);
 for(const n of [-1,1])bx(hold,hwood,n*2.94,3.14,-.72,.18,1.78,9.65);
 const daylight=basic(0xfde4af,{toneMapped:false,fog:false});
 bx(portal,daylight,0,1.12,-.87,3.2,2.6,.02);
 const opening={value:0};
 // Eğimli toz perdesi ve kirişlerin arasından döşemeye uzanan ışık.
 const shafts=M(new T.ShaderMaterial({uniforms:{open:opening},transparent:true,depthWrite:false,
  side:T.DoubleSide,blending:T.AdditiveBlending,
  vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;uniform float open;
   void main(){
    float edge=smoothstep(.0,.17,v.x)*(1.-smoothstep(.75,1.,v.x));
    float haze=.75+.15*sin(43.*v.x)+.10*sin(74.*v.x);
    gl_FragColor=vec4(1.,.83,.56,open*edge*haze*pow(v.y,1.7)*.32);
   }`}));
 const lightFan=group(portal);
 for(let i=0;i<4;i++){
  const ray=mesh(lightFan,plate,shafts,-.46,-.1+i*.27,3.34,1.45,3.68,1);
  ray.rotation.order='YXZ';ray.rotation.set(-1.05+i*.025,-.14,0);
 }
 const pool=M(new T.ShaderMaterial({uniforms:{open:opening},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;uniform float open;void main(){
   float u=v.x-.5+.18*(v.y-.5);
   float sun=(1.-smoothstep(.23,.29,abs(u)))*smoothstep(.0,.42,v.y);
   sun*=.36+.64*smoothstep(.06,.1,abs(u-.042));
   gl_FragColor=vec4(1.,.73,.38,.48*open*sun);
  }`}));
 const spill=mesh(hold,plate,pool,-.06,.006,-.33,2.05,2.96,1);spill.rotation.x=-Math.PI/2;
 const stools=[],bands=[],staves=[];
 const castSeats=[[-1.83,-.45,1.46],[-1.69,1.46,2.38],[.85,1.94,3.45],[1.84,.42,-1.81]];
 for(const [x,z,yaw] of [[-.76,1.10,2.93],...castSeats]){
  stools.push([x,.327,z,.572,.046,.504]);
  const X=x-Math.sin(yaw)*.61,Z=z-Math.cos(yaw)*.61;
  staves.push([X,.57,Z,.392,1.14,.392]);
  for(const y of [.065,.24,.89,1.082])bands.push([X,y,Z,.406,.051,.406]);
 }
 inst(hold,box,quilt,stools);inst(hold,round,hwood,staves);inst(hold,round,iron,bands);
 // Yük ambarı. Fıçı başları, ipler ve takozlar tekil çizimler yerine
 // malzeme başına tek seferde çizilir.
 const lids=[],hoops=[],timber=[],ties=[],rivets=[];
 const ropeRing=G(new T.TorusGeometry(1,.044,5,24));
 for(const [x,,z] of staves){
  lids.push([x,1.143,z,.365,.016,.365]);
  for(let i=0;i<10;i++){
   const angle=i*Math.PI/5;
   rivets.push([x+.405*Math.sin(angle),.89,z+.405*Math.cos(angle),.016,.016,.016]);
  }
  for(let i=0;i<3;i++)hoops.push([x,.53+i*.034,z,.404,.404,.404,Math.PI*.5]);
 }
 for(const [x,z] of [[-.76,1.1],...castSeats]){
  for(const d of [-1,1]){
   timber.push([x,.17,z+d*.253,.62,.34,.038,0,0,0,stain()]);
   timber.push([x+d*.29,.17,z,.036,.34,.48,0,0,0,stain()]);
   ties.push([x+d*.207,.178,z,.033,.355,.552]);
  }
 }
 for(const z of [-4.21,-3.35,-2.55]){
  const h=z===-3.35?2:1;
  for(let j=0;j<h;j++){
   timber.push([-1.42,.38+j*.755,z,.89,.75,.77,0,0,0,0x95785e]);
   for(const dx of [-.32,.32])ties.push([-1.42+dx,.38+j*.755,z,.05,.768,.785]);
  }
 }
 inst(hold,round,hwood,lids);inst(hold,box,plank,timber);inst(hold,box,iron,ties);
 inst(hold,ropeRing,hemp,hoops);inst(hold,ball,bronze,rivets);
 // Arka bölmedeki yük ağı ve üst kotta asılı gemici halatları.
 const net=[];
 for(const d of [-1,1])for(let i=-4;i<=4;i++){
  const x=i*.44;
  net.push([x,1.81,3.88+d*.012,.022,2.64,.022,0,0,d*.61]);
 }
 inst(hold,box,hemp,net);
 for(const d of [-1,1])pipe(hold,[[d*2.4,3.4,3.5],[d*2.18,2.22,1.6],[d*2.45,3.45,-1.45],[d*2.18,2.34,-3.1],[d*2.4,3.36,-4.7]],.032,hemp,28);
 const holdLight=lantern(hold,-1.94,1.66,-.98,.92);
 const endLight=lantern(hold,2.29,2.22,-3.98,.74);
 function barrel(p,x,y,z,k){
  mesh(p,taper,hwood,x,y+.23*k,z,.24*k,.45*k,.24*k);tube(p,hwood,x,y+.49*k,z,.23*k,.07*k);
  for(const h of [.10,.365])tube(p,iron,x,y+h*k,z,.24*k,.033*k);
 }
 for(const [x,z,r] of [[-2.3,1.44,1.2],[2.27,1.25,1.25],[2.4,-2.34,1.4],[-2.13,-3.64,.84]])barrel(hold,x,0,z,r);
 /* Güverte: gerçek gövde kaplaması, daralan omurga, küpeşte, hareketli yelken. */
 const breadth=z=>2.55*Math.pow(Math.max(.001,1-Math.pow(Math.abs(z)/8.32,1.70)),.68);
 const hullBand=[[-1.66,.10],[-1.27,.37],[-.94,.66],[-.58,.84],[-.25,.98],[.055,1.0],[.36,.98]];
 for(const side of [-1,1]){
  const v=[],uv=[],ix=[],K=40;
  for(let i=0;i<=K;i++){
   const z=(i/K-.5)*16.64,w=.006+breadth(z)*Math.max(0,1-Math.pow(Math.abs(z)/8.32,19)),sheer=.19*Math.pow(Math.abs(z/8.16),4);
   for(let j=0;j<hullBand.length;j++){
    const [y,k]=hullBand[j];v.push(side*w*k,y+sheer,z);uv.push(i/K*5,j*.21);
   }
   if(i)for(let j=0;j<hullBand.length-1;j++){
    const a=(i-1)*hullBand.length+j,b=i*hullBand.length+j;
    if(side<0)ix.push(a,b,a+1,b,b+1,a+1);else ix.push(a,a+1,b,b,a+1,b+1);
   }
  }
  const g=G(new T.BufferGeometry());g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
  mesh(ship,g,hwood);
  for(const [y,r,k] of [[.50,.092,.985],[.12,.054,1.006],[-.32,.049,.958]]){
   const pts=Array.from({length:23},(_,i)=>{const z=i*16.64/22-8.32,w=breadth(z)*Math.max(0,1-Math.pow(Math.abs(z)/8.32,18));
    return [side*w*k,y+.19*Math.pow(Math.abs(z/8.16),4),z];});
   pipe(ship,pts,r,y>.2?oiled:rib,42,6);
  }
 }
 const deck=[],balusters=[],nails=[],dCargo=[];
 for(let i=0;i<57;i++){
  const z=(i-28)*.285,w=breadth(z)*1.012;
  for(const offset of [-.095,0,.095]){
   const across=breadth(z+offset)*1.012;
   const join=across*(.5+.16*Math.sin(i*2.24+offset*17));
   for(const n of [-1,1])deck.push([n<0?join-across:join,-.053+.095*Math.pow(Math.abs(z/8.1),4),z+offset,
    (n<0?join:across-join)*2-.004,.11,.092,0,0,0,stain()]);
  }
  if(i%3===0)for(const n of [-1,1])nails.push([n*Math.min(w*.8,1.60),.011,z,.022,.021,.022]);
 }
 for(const n of [-1,1])for(let i=0;i<21;i++){
  const z=(i-10)*.742,x=n*breadth(z)*.985,y=.19*Math.pow(Math.abs(z/8.16),4);
  balusters.push([x,.225+y,z,.073,.47,.073,0,0,-n*.10]);
  if(i%4===0)balusters.push([x,.51+y,z,.114,.044,.115]);
 }
 inst(ship,box,plank,deck);inst(ship,box,trim,balusters);inst(ship,round,iron,nails);
 ship.name='Kül kalyonu';ship.scale.set(3,1.6,3);ship.position.z=10;
 const inlays=[],fasteners=[];
 for(let j=0;j<48;j++){
  const z=(j-23.5)*.318,w=breadth(z);
  for(const n of [-1,1]){
   const y=.19*Math.pow(Math.abs(z/8.16),4);
   const yaw=Math.atan2(n*(breadth(z+.08)-breadth(z-.08)),.16);
   inlays.push([n*w*.985,.298+y,z,.035,.037,.329/Math.cos(yaw),0,yaw]);
   fasteners.push([n*w*.985,.535+y,z,.039,.047,.052]);
  }
 }
 inst(ship,box,trim,inlays);inst(ship,round,bronze,fasteners);
 const mizzen=group(ship,0,0,3.6),mast=group(ship,0,0,.44);
 mesh(mast,taper,oiled,0,2.67,0,.156,5.74,.155);tube(mast,iron,0,.29,0,.186,.30);
 bx(mast,oiled,0,4.70,0,4.46,.124,.125);tube(mast,iron,0,4.8,0,.197,.105);
 mast.scale.y=1.84;mizzen.scale.y=1.84;
 const sail=sheet(mast,linen,0,3.29,-.06,4.12,2.91,.51,true);
 mesh(mizzen,taper,trim,0,1.49,0,.103,3.21,.103);bx(mizzen,trim,0,2.55,0,2.31,.094,.086);
 const aftSail=sheet(mizzen,linen,0,1.94,-.01,2.11,1.21,.21);
 for(const n of [-1,1]){
  for(const off of [1.55,2.5])pipe(ship,[[0,9.94,.44],[n*1.29,1.86,off*.74],[n*(2.13-off*.08),.47,off]],.012,hemp,8);
  pipe(ship,[[n*2.16,8.65,.44],[n*1.72,2.64,-.28],[n*1.10,.63,-3.41]],.012,hemp,8);
  pipe(ship,[[0,9.97,.46],[n*.67,1.84,-4.66],[n*.47,.64,-7.66]],.015,hemp,10);
  for(let i=0;i<2;i++)pipe(ship,Array.from({length:23},(_,j)=>{const v=j/22*6.25,rr=.24-j*.002;return [n*1.39+rr*Math.cos(v),.026+i*.017,1.17+rr*Math.sin(v)];}),.013,hemp,23);
 }
 // The stem closes both rails. The low forecastle hatch has metal straps and pin handles.
 pipe(ship,[[0,-.38,-8.08],[0,.47,-8.29],[0,.73,-8.35]],.105,oiled,8,6);
 bx(ship,oiled,0,.095,-6.28,1.18,.16,.88);
 for(const n of [-1,1]){bx(ship,iron,n*.44,.187,-6.28,.093,.022,.91);bx(ship,bronze,n*.19,.190,-6.28,.07,.03,.13);}
 for(const n of [-1,1]){
  for(const z of [-7.27,-6.53])if(breadth(z)>1.0){
   bx(ship,oiled,n*.54,.13,z,.36,.16,.30);
   mesh(ship,round,iron,n*.54,.32,z,.055,.36,.055);
  }
 }
 const fittings=group(ship);fittings.scale.set(1/3,1/1.6,1/3);
 // Rıhtıma bağlanmaya hazır halat, bocurgat ve ambar ağzı.
 const pins=[],coils=[],braces=[];
 for(const n of [-1,1]){
  for(let i=0;i<3;i++){
   const x=n*(3.12+.26*i),z=-16.57+i*1.13;
   pins.push([x,.31,z,.11,.58,.11],[x,.65,z,.164,.11,.164]);
   for(let j=0;j<3;j++)coils.push([x,.08+j*.05,z,.27+j*.02,.27+j*.02,.27,-Math.PI/2]);
  }
  for(let j=0;j<11;j++)braces.push([n*1.11,.146,-8.3+j*.21,.091,.085,.17]);
 }
 inst(fittings,round,iron,pins);inst(fittings,G(new T.TorusGeometry(1,.111,5,20)),hemp,coils);
 inst(fittings,box,bronze,braces);
 bx(fittings,oiled,0,.082,-7.2,2.54,.149,2.57);
 const deckLamp=lantern(fittings,-4.87,.98,-11.82,.88);
 /* 1087: fırtınayı kayan fener anlatır; güvertede yalpayla bir bordadan ötekine sürüklenir */
 const slideLamp=/[?&]c1087=0/.test(location.search)?null:lantern(fittings,0,.13,-5.52,.94);
 lantern(fittings,3.23,.87,-17.49,.92);lantern(fittings,-5.7,1.05,5.85,.96);
 for(const [x,z,a] of [[1.59,1.96,.64],[1.71,2.72,.58],[-1.53,3.33,.62]])panel(dCargo,x,0,z,a,a*.78,a*.98);
 for(const side of [-1,1]){
  for(let i=0;i<8;i++){
   const z=-2.87+i*.67,x=side*(breadth(z)-.43);
   panel(dCargo,x,0,z,.46,.49,.58);
   if(i%3===1)panel(dCargo,x,.49,z,.39,.37,.49);
  }
  for(let i=0;i<4;i++)pipe(ship,[[0,9.2,.44],[side*1.32,4.25,.36+i*.48],[side*2.41,.51,.20+i*.72]],.009,hemp,9);
 }
 inst(ship,box,hwood,dCargo);
 barrel(ship,-1.81,0,.4,1);barrel(ship,1.83,0,-.41,.92);barrel(ship,-1.62,0,3.5,1.24);
 /* Yakın liman, uzak kasaba mat resmin önünde gerçek 3D iskele. */
 const quay=[],hposts=[],bollards=[],market=[],dockBases=[],dockLights=[],pavers=[];
 for(let i=0;i<42;i++){
  const x=(i-20.5)*.77;
  quay.push([x,-.24,1.7,.754,.17,5.52,0,0,0,stain()]);
  if(i%3===0){hposts.push([x,-.61,4.5,.19,1.45,.21]);
   bollards.push([x,.10,4.38,.13,.56,.11],[x,.33,4.38,.16,.07,.14]);}
  if(i%6===0){dockBases.push([x,.49,3.90,.084,.67,.084]);dockLights.push([x,.88,3.90,.084,.12,.084]);}
  if(i%5===0){const w=.52+rand()*.40,z=-.42+rand()*.94;
   panel(market,x+.22*rand(),-.16,z,w,w*(.72+rand()*.29),w*.79);
   if(i%10===0)panel(market,x-.31,-.16,z-.60,w*.79,w*.61,w*.65);
  }
 }
 bx(dock,rib,0,-.73,-2.25,31,1.07,3.64);
 for(let x=0;x<38;x++)for(let j=0;j<5;j++){
  const u=(x-18.5)*.82+(j%2)*.23,lum=.83+rand()*.15;
  pavers.push([u,-.154+rand()*.018,-.42-j*.73,.797,.134,.705,0,0,0,new T.Color(lum,lum,lum).getHex()]);
 }
 inst(dock,box,stone,pavers);
 const tower=group(dock,-6.42,-.82,-1.92);tower.name='kmLighthouse175';
 mesh(tower,taper,stone,0,2.16,0,1.1,4.38,1.1);
 tube(tower,keel,0,4.21,0,1.29,.24,1.29);
 for(const n of [-1,1])for(const m of [-1,1])bx(tower,iron,n*.53,4.74,m*.54,.13,1.18,.13);
 const beacon=tube(tower,lampCore,0,4.77,0,.42,.57,.42);
 tube(tower,iron,0,5.28,0,1.03,.14,1.03);
 const roof=G(new T.ConeGeometry(1.13,.93,8));
 mesh(tower,roof,tile,0,5.78,0);
 for(let i=0;i<8;i++){
  const a=i*Math.PI*.25;
  pipe(tower,[[Math.cos(a)*1.10,5.33,Math.sin(a)*1.10],[Math.cos(a)*.49,5.83,Math.sin(a)*.49],[0,6.27,0]],.017,iron,5,4);
 }
 tube(tower,iron,0,6.32,0,.048,.24);
 mesh(tower,ball,bronze,0,6.49,0,.092,.09,.092);
 for(const y of [1.26,2.31,3.32])bx(tower,iron,0,y,1.025,.14,.43,.03);
 if(aura){const signal=new T.Sprite(aura);beacon.add(signal);signal.scale.set(8.3,6.6,1);}
 inst(dock,box,trim,dockBases);inst(dock,round,lampCore,dockLights);
 inst(dock,box,plank,quay);inst(dock,box,trim,hposts);inst(dock,round,iron,bollards);inst(dock,box,hwood,market);
 /* Uzak tabakalar 2D mat resimdir; gerçek kamera, gemi, kıyı ve oyuncu önlerindedir. */
 const sky=basic(0xffffff,{fog:false,toneMapped:false});
 const harbor=basic(0xffffff,{fog:false,toneMapped:false,transparent:true,depthWrite:false,opacity:0});
 const seawall=basic(0xffffff,{fog:false,toneMapped:false,transparent:true,depthWrite:false,opacity:0});
 texture(sky,'assets/intro/ship2-sky.webp');texture(harbor,'assets/intro/ship2-harbor.webp');texture(seawall,'assets/intro/ship2-quay.webp');
 // Ufuk sisini kamera eğiminden bağımsız, dünya yönünde hesapla.
 sky.onBeforeCompile=sh=>{
  sh.vertexShader='varying float altitude;\n'+sh.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\naltitude=normalize((modelMatrix*vec4(position,1.)).xyz-cameraPosition).y;');
  sh.fragmentShader='varying float altitude;\n'+sh.fragmentShader.replace('#include <encodings_fragment>',
   '#include <encodings_fragment>\ngl_FragColor.rgb=mix(vec3(.37,.46,.50),gl_FragColor.rgb,smoothstep(-.015,.22,altitude));');
 };
 const skyPlane=mesh(cam,plate,sky,0,0,-131);
 skyPlane.material.depthWrite=false;skyPlane.renderOrder=-2;skyPlane.frustumCulled=false;
 const harborPlane=mesh(dock,plate,harbor,0,3.05,-4.7,14.4,4.8,1);
 harborPlane.rotation.x=-.54;
 if(typeof document!=='undefined'){
  const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d');
  if(ctx){
   const g=ctx.createRadialGradient(32,31,10,32,32,31);
   g.addColorStop(0,'#fff');g.addColorStop(.65,'#ddd');g.addColorStop(1,'#000');
   ctx.fillStyle=g;ctx.fillRect(0,0,64,64);
   const reveal=new T.CanvasTexture(c);textures.add(reveal);
   harbor.alphaMap=seawall.alphaMap=reveal;
  }
 }
 const exterior=new T.Group();world.add(exterior);
 const clockUniform={value:0},seaMood={value:1};
 const low=typeof LOW!=='undefined'&&LOW;
 const ocean=M(new T.ShaderMaterial({uniforms:{t:clockUniform,mood:seaMood},vertexShader:`
 uniform float t;varying vec3 P;
 void main(){
  vec3 k=position;
  k.y+=(1.-smoothstep(38.,78.,length(k.xz)))*(.23*sin(k.z*.51+k.x*.31-t*1.12)+.12*sin(k.z*.81-k.x*.49-t*.93)+.055*sin(k.x*1.42+k.z*.38-t*1.63));
  P=(modelMatrix*vec4(k,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,
 fragmentShader:`
 uniform float t,mood;varying vec3 P;
 float hash(vec2 v){vec3 p=fract(vec3(v.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
 void main(){
  vec3 V=normalize(cameraPosition-P);
  float d=length(cameraPosition-P);
  vec2 q=P.xz;
  float a=cos(dot(q,vec2(.31,.51))-t*1.12),b=cos(dot(q,vec2(-.49,.81))-t*.93),c=cos(dot(q,vec2(1.42,.38))-t*1.63);
  vec2 slope=vec2(.071,.117)*a+vec2(-.059,.097)*b+vec2(.078,.021)*c;
  vec2 flow=q*vec2(1.6,4.1)-vec2(.48,1.86)*t;
  float warp=noise(q*.69-t*.35),foam=noise(flow*.67+2.*warp);
  slope+=(vec2(foam,noise(flow.yx*1.84+warp*3.))-.5)*.42*(1.-smoothstep(18.,70.,d));
  vec3 N=normalize(vec3(-slope.x,1.,-slope.y)),R=reflect(-V,N);
  float fres=.055+.945*pow(1.-max(dot(N,V),0.),4.);
  vec3 sky=mix(vec3(.69,.75,.75),vec3(.16,.29,.39),smoothstep(.0,.74,R.y));
  vec3 water=mix(vec3(.023,.082,.115),vec3(.083,.29,.31),clamp(.42+a*.24+b*.16+warp*.19,0.,1.));
  float z=(q.y-10.)/24.96;
  float beam=7.65*pow(max(.001,1.-pow(abs(z),1.70)),.68);
  float edge=abs(q.x)-beam*.87;
  float side=1.-smoothstep(.91,1.04,abs(z));
  vec3 col=mix(water,sky,fres);
  col*=1.-.57*exp(-max(edge,0.)*.39)*side;
  float glint=max(0.,dot(R,normalize(vec3(-.44,.31,-.84))));
  col+=vec3(1.,.81,.53)*(.28*pow(glint,24.)+1.5*pow(glint,220.));
  float wake=abs(abs(q.x)-max(0.,q.y+15.)*.295);
  float lace=exp(-abs(edge-.37+warp*.68)*1.22)*side+exp(-wake*.94)*smoothstep(-15.,-7.,q.y);
  col=mix(col,vec3(.8,.91,.9),smoothstep(.21,.88,lace*(foam+.55*warp))*.94);
  gl_FragColor=vec4(mix(col,vec3(.37,.46,.50),smoothstep(42.,94.,d))*mood,1.);
 }`}));
 const oceanG=G(new T.PlaneGeometry(210,210,low?64:124,low?64:124).rotateX(-Math.PI/2));
 const oceanSurface=mesh(exterior,oceanG,ocean,0,-.91,0);
 // İnce yağmur tek çizim: cam alanında görülebilir, yüzleri örtmez.
 if(!reduce){
  const rainP=[],rainA=[];
  for(let i=0;i<94;i++){
   const x=(rand()-.50)*16,y=rand()*6,z=-rand()*18,k=rand();
   rainP.push(x,y,z,x,y,z);rainA.push(0,k,1,k);
  }
  const rainG=G(new T.BufferGeometry());
  rainG.setAttribute('position',new T.Float32BufferAttribute(rainP,3));
  rainG.setAttribute('rseed',new T.Float32BufferAttribute(rainA,2));
  const rainMat=M(new T.ShaderMaterial({uniforms:{t:clockUniform},transparent:true,depthWrite:false,
   vertexShader:`
    attribute vec2 rseed;uniform float t;varying float a;
    void main(){
     float age=fract(position.y/6.+t*(.49+.18*rseed.y));
     vec3 p=position;p.y=3.8-age*6.0+.095*rseed.x;
     p.x+=age*.63-.022*rseed.x;
     a=(.10+.12*rseed.y)*smoothstep(.01,.10,age)*(1.-smoothstep(.79,.99,age));
     a*=smoothstep(.60,3.0,-p.z)*(1.-smoothstep(9.,17.,-p.z));
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
   fragmentShader:`varying float a;void main(){gl_FragColor=vec4(.51,.68,.72,a);}`
  }));
  const rain=new T.LineSegments(rainG,rainMat);rain.frustumCulled=false;rain.name='kmRain175';cam.add(rain);
  exterior.userData.rain=rain;
 }
 /* Matlar yüklenene kadar da geometri ve gerçek ışıklarla okunur. */
 const airDots=[];
 for(let i=0;i<70;i++)airDots.push((rand()-.5)*12,rand()*5,(rand()-.53)*19);
 const airG=G(new T.BufferGeometry());
 airG.setAttribute('position',new T.Float32BufferAttribute(airDots,3));
 const motesMat=M(new T.PointsMaterial({color:0xffd2a3,size:.018,transparent:true,depthWrite:false,opacity:.57}));
 const motes=new T.Points(airG,motesMat);hold.add(motes);
 /* Gerçek rigler 177'de; sahnenin blokajı 175'te. */
 const actors=group(world);
 const cast=!oyuncusuz&&typeof makeShipActors177==='function'?makeShipActors177({heroClass,player,reducedMotion:reduce,seats:castSeats}):null;
 if(cast){
  if(cast.extras)actors.add(cast.extras);
  if(cast.hero)actors.add(cast.hero);
  if(cast.thyra)actors.add(cast.thyra);
 }
 const view=new T.Vector4(),look=new T.Vector3();
 // Continuous blocking in scene time; camera cuts and viewport never move an actor.
 // Seconds are locked to the Turkish/English narrative clock in 176 (not shot-local time).
 const heroPath=[
  [0,-.16,.94,2.93], [14.15,-.16,.94,2.93], [15.83,.56,-2.13,2.89],
  [16.63,.86,-3.16,Math.PI], [19.14,.86,-5.05,Math.PI], [19.72,.87,-5.19,3.46],
  [21.65,.67,-4.92,-1.13+Math.PI*2], [24.30,.70,-3.92,-1.90+Math.PI*2],
  [72.4,.70,-3.92,-1.90+Math.PI*2], [74.7,.70,-3.92,3.06], [77.4,.68,-5.04,3.06],
  [79.7,.68,-5.04,-1.88+Math.PI*2], [100,.68,-5.04,-1.88+Math.PI*2],
  [107,.47,-5.62,3.39]
 ];
 const thyraPath=[
  [0,.66,-5.87,0], [4.32,.66,-5.87,0], [5.88,.85,-5.05,-.31], [11.45,.85,-5.05,-.31],
  [12.65,.79,-5.06,-2.93], [13.63,.84,-5.28,-Math.PI], [17.62,.86,-5.29,-Math.PI],
  [18.50,.06,-5.30,-1.78], [21.4,-.40,-4.62,1.24-Math.PI*2], [24.30,-.44,-4.31,1.24-Math.PI*2],
  [72.4,-.44,-4.31,1.24-Math.PI*2], [73.9,-.44,-4.31,-3.02], [76.8,-.55,-5.44,-3.02],
  [79.15,-.55,-5.44,1.26-Math.PI*2], [100,-.55,-5.44,1.26-Math.PI*2],
  [105.8,-.85,-5.91,-3.23]
 ];
 function stairProgress175(time,guide){
  if(guide)return 1;
  const at=16.63;
  return ease((time-at)/2.51);
 }
 function stairHeight175(p){
  const step=p*stair175.n,k=Math.floor(step);
  return floorY175+stair175.rise*(k+ease(step-k));
 }
 function placeActor175(actor,path,time,guide=false){
  if(!actor)return 0;
  let i=1;while(i<path.length-1&&time>=path[i][0])i++;
  const a=path[i-1],b=path[i],p=clamp((time-a[0])/(b[0]-a[0])),v=ease(p);
  const dx=b[1]-a[1],dz=b[2]-a[2],d=Math.hypot(dx,dz);
  const da=Math.atan2(Math.sin(b[3]-a[3]),Math.cos(b[3]-a[3]));
  const climb=stairProgress175(time,guide);
  const deckY=stairHeight175(climb)+.018*ease((climb-.94)/.06);
  actor.position.set(a[1]+dx*v,deckY,a[2]+dz*v);
  actor.rotation.y=a[3]+da*v;
  return reduce||d<.05?0:Math.sin((time-5)*7.6)*Math.min(1,d/(b[0]-a[0])*1.45)*Math.sin(Math.PI*p);
 }
 // Otururken ağırlığı oturağa, kalkarken ayakların üzerine taşı.
 function wakeActor175(actor,time){
  if(!actor||time>=14.15)return 0;
  const lean=ease((time-11.7)/1.16),rise=ease((time-12.86)/1.29);
  actor.position.set(mix(-.76,-.16,rise),floorY175-.49*(1-rise),1.1-.16*lean);
  return lean*(1-rise);
 }
 // Plan başına göz, bakış, son göz ve bakış, lens. Kesimler oyuncuyu taşımaz.
 const shots={
  hold:[1.04,-.38,-2.45,-.23,-.87,.95,.31,-.68,-1.07,-.7,-.68,1.1,38],
  call:[-.11,.18,.22,.85,.68,-5.26,.29,.68,-2.39,.86,1.2,-5.18,39],
  reaction:[.18,-.59,-1.74,-.45,-.81,1.1,.03,-.44,-1.29,-.55,-.65,1.13,37],
  rise:[.77,-.78,-.45,-.74,-.82,1.09,1.27,.07,-1.9,-.16,-.44,.94,43],
  stairs:[-1.04,.25,2.32,.41,-.68,-.68,-.75,1.22,-1.87,.76,.57,-4.87,48],
  deck:[-26,15,-28,0,3,6,-20,6,-21,0,2.1,1,46],
  look:[3.9,2.3,-8.9,0,1,-4.2,2.7,1.75,-7.5,0,1.2,-4.22,39],
  sea:[-8.6,1.04,-15,-3.8,.2,-5.1,-10.7,1.6,-9,-5.1,.61,-1,42],
  lee:[-1.65,1.95,-1.61,-.2,1.11,-5.81,-1.29,1.65,-2.45,.01,1.35,-5.4,39],
  name:[.74,1.48,-6.2,-.12,1.14,-4.22,.44,1.56,-6.78,-.11,1.21,-4.86,39],
  thyra:[1.81,1.61,-6.07,-.34,1.33,-4.24,1.26,1.52,-5.45,-.42,1.35,-4.32,37],
  hero:[-1.44,1.57,-5.73,.59,1.32,-3.95,-1.03,1.66,-5.08,.68,1.45,-3.92,37],
  harbor:[0,4,2,0,1,-5,1,3,1,0,1,-5,40],
  lighthouse:[-1.43,1.1,9.6,-6.18,2.37,-1.74,-3.87,2.7,5.46,-6.4,3.24,-1.91,44],
  mooring:[7.63,3.24,10.73,-2,.34,-.92,2.91,1.88,9.16,-2.8,.49,-.88,40],
  portHero:[-1.73,1.57,-6.9,.6,1.31,-5.07,-.87,1.44,-6.33,.66,1.39,-5.06,39],
  land:[.24,1.97,-2.16,-.5,1.34,-7,.58,4.55,.6,-1,1.18,-11.8,41]
 };
 // Sabit kare kenarı kararması, altyazı ve arayüz bunun üstünde kalır.
 const edgeMat=M(new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,
  vertexShader:`varying vec2 v;void main(){v=position.xy;gl_Position=vec4(v,0.,1.);}`,
  fragmentShader:`varying vec2 v;void main(){
   float edge=smoothstep(.24,1.89,dot(v,v));
   gl_FragColor=vec4(.012,.018,.04,edge*.48);
  }`}));
 const vignette=mesh(cam,plate,edgeMat);vignette.frustumCulled=false;vignette.renderOrder=100;
 const shadeMat=M(new T.ShaderMaterial({transparent:true,depthWrite:false,
  vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(.015,.009,.005,.76*(1.-smoothstep(.04,1.,length(v))));}`}));
 const stainMat=M(new T.ShaderMaterial({transparent:true,depthWrite:false,
  vertexShader:`varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(.018,.009,.001,.71*(1.-smoothstep(.27,1.,dot(v,v))));}`}));
 const ambientOcclusion=[];
 for(const [x,y,z] of staves)ambientOcclusion.push([x,.009,z,.83,.73,1,-Math.PI/2]);
 for(const [x,y,z,w,h,d] of timber)if(y>.3&&y<.6)ambientOcclusion.push([x,.012,z,w,.86*d,1,-Math.PI/2]);
 inst(hold,plate,stainMat,ambientOcclusion);
 // Omuzdan başlayıp başın altında daralan izdüşüm. Aydınlıkla beraber yön değiştirir.
 const castShadow=M(new T.ShaderMaterial({transparent:true,depthWrite:false,
  vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;void main(){
   float u=v.x-.085*sin(v.y*3.);
   float chest=length(vec2(u/.63,(v.y+.05)/.76));
   float crown=length(vec2((u+.045)/.38,(v.y+.72)/.24));
   float legs=length(vec2((abs(u)-.26)/.22,(v.y-.57)/.51));
   float ink=1.-smoothstep(.47,1.17,min(min(crown,chest),legs));
   gl_FragColor=vec4(.014,.009,.007,.36*ink);
  }`}));
 const feet=[],silhouettes=[];
 if(cast||oyuncusuz)for(let i=0;i<(cast?6:1);i++){
  const mark=mesh(actors,plate,shadeMat,0,0,0,.46,.65,1);
  mark.rotation.x=-Math.PI/2;feet.push(mark);
  const body=mesh(actors,plate,castShadow);body.rotation.x=-Math.PI/2;silhouettes.push(body);
 }
 function render({time=0,beat='hold',shot,index=0,elapsed=0,speaking=false,mouth=0,phase,voiced,vitrin}={}){
  if(dead)return;
  const b=beat==='wake'?'hold':beat==='arrival'?'harbor':shot==='rise'?'rise':beat;
  const inside=time<19.14,port=b==='harbor'||b==='land';
  const open=ease((time-3.77)/1.56),t=reduce?0:time,wind=Math.sin(t*1.36),tilt=Math.sin(t*.89);
  opening.value=open;door.rotation.y=-open*1.52;
  lightFan.visible=spill.visible=open>.001;
  lightFan.scale.x=.1+.9*open;lightFan.position.x=-.61*(1-open);
  const take=index===8?'name':inside?(time<3.46?'hold':time<9.62?'call':time<12?'reaction':time<14.15?'rise':'stairs'):
   shot==='sea'&&index>6?'lee':shot==='hero'&&port?'portHero':shot==='arrival'?'land':
   index===3&&time>24?'look':shots[shot]?shot:b;
  const q=shots[take]||shots.hold;
  const slide=reduce?.5:ease(inside?(time<3.46?time/3.46:time<9.62?(time-3.46)/6.16:time<12?(time-9.62)/2.38:time<14.15?(time-12)/2.15:(time-14.15)/4.99):
   index===3?(time>24?(time-24)/3:(time-19.14)/4.86):phase||0);
  const clock=elapsed;
  hold.visible=inside;ship.visible=!inside;dock.visible=port;
  exterior.visible=!inside;oceanSurface.position.y=-1.27;
  if(exterior.userData.rain)exterior.userData.rain.visible=!inside;
  skyPlane.visible=!inside&&!!sky.map;
  const matte=take==='mooring'&&seawall.map?seawall:harbor;
  harborPlane.material=matte;harborPlane.visible=port&&!!matte.map;
  matte.opacity=.76;
  dock.position.z=port?mix(-42,-20.15,clamp((time-77)/35)):-30;
  if(port){const k=reduce?1:.89+.18*(Math.exp(-Math.pow((clock%6-1.2)*3.3,2))+Math.exp(-Math.pow((clock%6-2.75)*3.8,2)));beacon.scale.set(.42*k,.57*k,.42*k);}
  clockUniform.value=t;
  ship.position.y=wind*.043;ship.rotation.set(wind*.013,0,tilt*.037);
  if(slideLamp)ship.rotation.z=tilt*.052;hold.rotation.z=tilt*.009;sail.rotation.x=wind*.048; sail.rotation.y=.047*tilt; aftSail.rotation.y=-.086*tilt;
  holdLight.rotation.z=wind*.086;endLight.rotation.z=-tilt*.09;deckLamp.rotation.z=-.051*wind;
  if(slideLamp){/* yalpa tepeye varınca kayar, bordaya dayanınca durur */const s=Math.sin(t*.89-.75),g=Math.sign(s)*Math.min(1,Math.pow(Math.abs(s),.55)*1.12);slideLamp.position.x=1.72*g;slideLamp.rotation.y=g*2.3;slideLamp.rotation.z=.16*Math.cos(t*.89-.75);}
  motes.position.y=Math.sin(t*.24)*.48;motes.position.x=Math.sin(t*.4)*.51;
  world.background.setHex(inside?0x19191c:0x324750);
  world.fog.color.setHex(inside?0x211d1b:0x607275);
  key.color.setHex(inside?0xabc9fb:0xd3e7ff);key.intensity=inside?.22:.67;
  rim.color.setHex(inside?0xffebc2:0xffdeb4);rim.intensity=inside?.19+1.88*open:1.76;
  rim.position.set(inside?1:-4,inside?2.6:2,-5);
  ambient.intensity=inside?.39:.58;
  lamp.intensity=(inside?2.03:1.12)*(1+.064*Math.sin(t*6.1)+.061*Math.sin(t*17.4));
  lamp.position.set(inside?-1.31:-1.68,inside?-.23:.83,inside?-.27:-4.0);
  fill.color.setHex(inside?0xffedcf:0x99b0b6);
  fill.intensity=inside?.14+1.1*open:.83;fill.position.set(inside?.79:1.8,inside?1.77:2.3,inside?-5.96:-5.8);
  motesMat.opacity=.31+.54*open;
  renderer.getViewport(view);
  const aspect=Math.max(.05,view.z/Math.max(1,view.w)),narrow=ease((1.14-aspect)/.67);
  const offset=take==='lighthouse'||take==='mooring'?dock.position.z:0;
  look.set(mix(q[3],q[9],slide),mix(q[4],q[10],slide),mix(q[5],q[11],slide)+offset);
  cam.position.set(mix(q[0],q[6],slide),mix(q[1],q[7],slide),mix(q[2],q[8],slide)+offset);
  // Geniş planlarda düşey açıyı yataya doğru %20 azalt.
  const back=Math.hypot(cam.position.x-look.x,cam.position.z-look.z);
  cam.position.y=look.y+back*Math.tan(Math.atan2(cam.position.y-look.y,back)*.80);
  // Optik açıyı koru. Dar ekran telafisinden sonra odağa uzaklığı %40 artır.
  cam.position.lerp(look,1-1.4*(1+.24*narrow));
  // Dikey ekranda kıç duvarının arkasına geçme.
  if(inside)cam.position.z=Math.min(3.64,cam.position.z);
  const distance=cam.position.distanceTo(look);
  world.fog.near=inside?3.72:Math.max(7,distance*.67);world.fog.far=inside?17:Math.max(74,distance+46);
  const fov=q[12]+narrow*18;
  if(cam.aspect!==aspect||cam.fov!==fov){cam.aspect=aspect;cam.fov=fov;cam.updateProjectionMatrix();}
  cam.lookAt(look);
  const farH=Math.tan(fov*Math.PI/360)*132;
  const skyHalfHeight=Math.max(farH,farH*aspect/(16/9))*1.03;
  skyPlane.scale.set(skyHalfHeight*(16/9),skyHalfHeight,1);
  if(port){
   harborPlane.position.x=take==='lighthouse'?-2.5:0;
   harborPlane.position.z=take==='mooring'?-2.9:-4.5;
   harborPlane.rotation.x=0;harborPlane.scale.set(28,8,1);harborPlane.position.y=6;
  }
  if(cast){
   const blend=ease((time-18.8)/.78);
   actors.position.y=(ship.position.y+10*Math.sin(ship.rotation.x))*blend;
   actors.rotation.set(ship.rotation.x*blend,0,mix(hold.rotation.z,ship.rotation.z,blend));
   const th=cast.thyra,h=cast.hero;
   if(h)h.visible=true;
   if(th)th.visible=!inside||time>=3.76&&time<14.15;
   if(h)h.rotation.set(0,0,0);
   const heroStep=placeActor175(h,heroPath,time),thyraStep=placeActor175(th,thyraPath,time,true);
   const bracing=wakeActor175(h,time),hStair=stairProgress175(time,false),tStair=stairProgress175(time,true);
   const stairGait=p=>p>0&&p<1?Math.sin(Math.PI*p*stair175.n)*ease(p*8)*ease((1-p)*8):0;
   cast.update?.({beat:b,shot,index,time,elapsed,speaking,mouth,phase,voiced,heroStep,thyraStep,bracing,hClimb:stairGait(hStair),tClimb:stairGait(tStair)});
   for(let i=0;i<feet.length;i++){
    const a=i===0?h:i===1?th:cast.extras?.children[i-2],shadow=feet[i];
    shadow.visible=!!a?.visible&&!(inside&&(i===1||i===0&&time>16.63));
    const body=silhouettes[i];
    body.visible=shadow.visible&&!low&&(!inside||open>.005);
    if(!shadow.visible)continue;
    if(body.visible){
     const reach=inside?open*(i===0&&time>14?.97:.54):.87;
     const angle=inside?Math.atan2(a.position.x-.86,a.position.z+5.4):.78;
     body.rotation.z=angle;body.scale.set(.52,reach,1);
     body.position.set(a.position.x+Math.sin(angle)*reach,inside?floorY175+.012:.028,a.position.z+Math.cos(angle)*reach);
    }
    const stretch=inside?open:.57;
    shadow.position.set(a.position.x+(inside?-.09:.24)*stretch,inside?floorY175+.013:.026,a.position.z+stretch*.35);
    shadow.scale.y=.47+stretch*.82;shadow.rotation.z=inside?-.16:.62;
   }
  }
  /* 1089 güverte vitrini: aynı gemi, kendi kadrajı ve ışığı */
  if(vitrin)vitrin({skyPlane,feet,silhouettes,world,cam,actors,ship,ambient,key,rim,lamp,fill,sky,seaMood,aspect});
  const exposure=renderer.toneMappingExposure;
  try{renderer.toneMappingExposure=inside?.89:1.05;renderer.render(world,cam);}
  finally{renderer.toneMappingExposure=exposure;}
 }
 function dispose(){
  if(dead)return;dead=true;
  cast?.dispose?.();
  world.traverse(x=>{if(x.isInstancedMesh)x.dispose?.();});
  for(const x of geometries)x.dispose();
  for(const x of materials)x.dispose();
  for(const x of textures)x.dispose();
  world.clear();
 }
 return {render,dispose,ready:Promise.allSettled(ready).then(()=>cast?.ready??{hero:false,thyra:false})};
}
