/* 175 · Kül Denizi: gezilebilir ölçekte gemi seti, 3D dalga/köpük ve uzak mat resimler.
   Dünya, ışıkları ve kaynakları yalnız ara sahneye aittir. */
function shipScene175({renderer,heroClass,player,reducedMotion}={}){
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
 const floor=[],cargo=[],holdSide=[];
 const roomWidth=3.16,stern=-6.32,aft=4.04;
 for(let ix=-7;ix<=7;ix++){
  const cuts=[stern,-4.24,-1.80,.62,2.65,aft];
  for(let iz=1;iz<cuts.length-1;iz++)cuts[iz]+=(Math.abs(ix)%2)*.47;
  for(let iz=0;iz<cuts.length-1;iz++){
   const lo=cuts[iz],hi=cuts[iz+1];floor.push([ix*.42,-.063,(lo+hi)*.5,.413,.12,hi-lo-.018,0,0,0,stain()]);
  }
 }
 // The overhead camera sees a real envelope and lower planking, not a room on an infinite black plane.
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
  holdSide.push(side);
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
 // Tavan çizilmez: oyundaki kesit kamera açısı için kiriş ve döşeme göz hizasını kapatmaz.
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

 const bunk=group(hold,-.76,0,1.05);
 bx(bunk,trim,0,.15,0,.85,.23,2.04);bx(bunk,quilt,0,.267,0,.82,.10,1.94);
 mesh(bunk,ball,linen,0,.32,.77,.351,.086,.24);
 for(const x of [-.33,.33])for(const z of [-.83,.83])bx(bunk,keel,x,.12,z,.14,.25,.13);
 const holdLight=lantern(hold,-1.70,1.37,-.55,1.14);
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
  deck.push([0,-.053+.095*Math.pow(Math.abs(z/8.1),4),z,w*2,.11,.278,0,0,0,stain()]);
  if(i%3===0)for(const n of [-1,1])nails.push([n*Math.min(w*.8,1.60),.011,z,.022,.021,.022]);
 }
 for(const n of [-1,1])for(let i=0;i<21;i++){
  const z=(i-10)*.742,x=n*breadth(z)*.985,y=.19*Math.pow(Math.abs(z/8.16),4);
  balusters.push([x,.225+y,z,.073,.47,.073,0,0,-n*.10]);
  if(i%4===0)balusters.push([x,.51+y,z,.114,.044,.115]);
 }
 inst(ship,box,plank,deck);inst(ship,box,trim,balusters);inst(ship,round,iron,nails);
 const mizzen=group(ship,0,0,3.6),mast=group(ship,0,0,.44);
 mesh(mast,taper,oiled,0,2.67,0,.156,5.74,.155);tube(mast,iron,0,.29,0,.186,.30);
 bx(mast,oiled,0,4.70,0,4.46,.124,.125);tube(mast,iron,0,4.8,0,.197,.105);
 const sail=sheet(mast,linen,0,3.29,-.06,4.12,2.91,.51,true);
 mesh(mizzen,taper,trim,0,1.49,0,.103,3.21,.103);bx(mizzen,trim,0,2.55,0,2.31,.094,.086);
 const aftSail=sheet(mizzen,linen,0,1.94,-.01,2.11,1.21,.21);
 for(const n of [-1,1]){
  for(const off of [1.55,2.5])pipe(ship,[[0,5.40,.44],[n*1.29,1.86,off*.74],[n*(2.13-off*.08),.47,off]],.012,hemp,8);
  pipe(ship,[[n*2.16,4.70,.44],[n*1.72,2.64,-.28],[n*1.10,.63,-3.41]],.012,hemp,8);
  pipe(ship,[[0,5.42,.46],[n*.67,1.84,-4.66],[n*.47,.64,-7.66]],.015,hemp,10);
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
 const deckLamp=lantern(ship,-1.64,.59,-3.94,.88);
 lantern(ship,1.12,.54,-5.83,.76);lantern(ship,-1.90,.73,1.95,.82);
 for(const [x,z,a] of [[1.59,1.96,.64],[1.71,2.72,.58],[-1.53,3.33,.62]])panel(dCargo,x,0,z,a,a*.78,a*.98);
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
 const ocean=M(new T.ShaderMaterial({uniforms:{t:clockUniform,mood:seaMood},vertexShader:`
 uniform float t;varying vec2 P;varying float D;
 void main(){
  P=position.xz;
  float a=sin(P.y*.86+P.x*.31+t*1.12),b=sin(P.y*1.17-P.x*.55+t*.63);
  vec3 k=position;k.y+=a*.095+b*.045;
  vec4 q=modelViewMatrix*vec4(k,1.0); D=length(q.xyz);gl_Position=projectionMatrix*q;
 }`,
 fragmentShader:`
 uniform float t;uniform float mood;varying vec2 P;varying float D;
 void main(){
  vec2 q=P;
  float skew=sin(q.x*.32-q.y*.19+t*.2);
  float a=sin(q.y*1.05+q.x*.31+t*1.12+skew*.87);
  float b=sin(q.y*1.88-q.x*.48+t*.64+sin(q.x*.29+q.y*.48)*.83);
  float r=sin(q.y*8.31+q.x*.98+t*1.93+sin(q.x*.94-q.y*.23)*1.55);
  float s=sin(q.y*14.90-q.x*2.51+t*1.52+skew*.99);
  float distant=smoothstep(25.,81.,D);
  float shade=.50+.22*a+.13*b+.055*r+.021*s;
  vec3 ink=mix(vec3(.045,.092,.122),vec3(.14,.234,.249),shade);
  // A low broad moving reflection, not point highlights arranged in a repeat grid.
  float sheen=.057*(r*.5+.5)*(.41+.59*smoothstep(-.3,.83,a+b*.44))*(1.-distant);
  float span=exp(-abs(q.x+q.y*.30+7.)*.15);
  ink+=vec3(.39,.55,.57)*sheen*(.42+.58*span);
  float bowZ=clamp(q.y/8.32,-1.,1.);
  float flared=2.59*pow(max(.003,1.-pow(abs(bowZ),1.70)),.68);
  float along=1.-smoothstep(6.7,8.4,abs(q.y));
  float rim=exp(-abs(abs(q.x)-flared-.20-.090*r)*6.9)*along;
  float fringe=exp(-abs(abs(q.x)-flared-.40-.13*r)*4.1)*along;
  float wakeWidth=1.42+max(0.,q.y-5.1)*.16;
  float wake=exp(-abs(abs(q.x)-wakeWidth+.12*r)*3.6)*smoothstep(3.9,8.9,q.y)*(1.-smoothstep(12.,21.,q.y));
  float lace=smoothstep(-.57,.66,.69*r+.22*s+.27*b);
  ink+=vec3(.27,.39,.39)*lace*(rim*.55+fringe*.18+wake*.26);
  ink=mix(ink,vec3(.128,.180,.206),distant*.82);
  gl_FragColor=vec4(mix(vec3(.048,.061,.071),ink,mood),1.);
 }`}));
 const oceanG=G(new T.PlaneGeometry(185,170,45,40).rotateX(-Math.PI/2).translate(0,0,-32));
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
 const cast=typeof makeShipActors177==='function'?makeShipActors177({heroClass,player,reducedMotion:reduce}):null;
 if(cast){
  if(cast.hero)actors.add(cast.hero);
  if(cast.thyra)actors.add(cast.thyra);
 }
 const view=new T.Vector4(),look=new T.Vector3(),berthUp=new T.Vector3();
 // Continuous blocking in scene time; camera cuts and viewport never move an actor.
 // Seconds are locked to the Turkish/English narrative clock in 176 (not shot-local time).
 const heroPath=[
  [0,-.16,.94,2.93], [14.15,-.16,.94,2.93], [15.83,.56,-2.13,2.89],
  [16.63,.86,-3.16,Math.PI], [19.14,.86,-5.05,Math.PI], [19.72,.87,-5.19,3.46],
  [21.65,.67,-4.92,-1.13+Math.PI*2], [24.30,.70,-3.92,-1.90+Math.PI*2],
  [66.9,.70,-3.92,-1.90+Math.PI*2], [69.2,.70,-3.92,3.06], [75.2,.68,-5.04,3.06],
  [78.3,.68,-5.04,-1.88+Math.PI*2], [100,.68,-5.04,-1.88+Math.PI*2],
  [107,.47,-5.62,3.39]
 ];
 const thyraPath=[
  [0,.43,-1.50,-.43], [5,.43,-1.50,-.43], [6.55,-.02,-.01,-.62], [11.45,-.02,-.01,-.62],
  [12.65,.11,-.48,-2.83], [15.11,.86,-3.16,-Math.PI], [17.62,.86,-5.05,-Math.PI],
  [18.50,.06,-5.30,-1.78], [21.4,-.40,-4.62,1.24-Math.PI*2], [24.30,-.44,-4.31,1.24-Math.PI*2],
  [66.9,-.44,-4.31,1.24-Math.PI*2], [68.4,-.44,-4.31,-3.02], [73.7,-.55,-5.44,-3.02],
  [76.15,-.55,-5.44,1.26-Math.PI*2], [100,-.55,-5.44,1.26-Math.PI*2],
  [105.8,-.85,-5.91,-3.23]
 ];
 function stairProgress175(time,guide){
  const at=guide?15.11:16.63;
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
 // Aynı rig: sırtüstü → dirsek desteği → oturuş → ayaklar zeminde.
 function wakeActor175(actor,time){
  if(!actor||time>=14.15)return 0;
  const brace=ease((time-10.4)/1.45),sit=ease((time-11.85)/1.05),stand=ease((time-13.02)/1.13);
  const hip=cast.heroPelvis||.88;
  const pitch=Math.PI*.5-.49*brace-1.08*sit+.14*Math.sin(Math.PI*stand);
  const yaw=mix(Math.PI,2.93,sit);
  actor.rotation.set(Math.max(0,pitch),yaw,-.13*brace*(1-sit),'XYZ');
  berthUp.set(0,hip,0).applyQuaternion(actor.quaternion);
  const x=mix(-.76,-.16,sit),y=mix(mix(.52,.72,sit),hip,stand),z=mix(1.10,.94,sit);
  actor.position.set(x-berthUp.x,floorY175+y-berthUp.y,z-berthUp.z);
  return (brace+.7*sit)*(1-stand);
 }
 let last='',start=0;
 /* Oyun kamerasıyla aynı 40° lens ve eğim; oynanış uzaklığı / 1.5.
    Here rows are stage aim points, yaw offsets and dolly duration, not close-up cameras. */
 const shots={
  establish:[0,-1.4,.15,.50,-2.15,.23,-.46,-.36,5],
  hold:[-.32,.22,.30,-.10,-.18,.29,.30,.36,5.5],
  call:[-.23,-.65,.35,.02,-1.21,.32,.31,.26,6.8],
  rise:[-.30,.35,.43,.75,-4.60,.51,.31,.22,6.0],
  stairs:[.75,-4.60,.51,.75,-4.71,.67,.22,.20,1.14],
  deck:[.35,-4.88,.64,.13,-3.84,.42,.20,.26,8.5],
  look:[.04,-3.70,.64,.14,-3.88,.48,.22,.18,9],
  sea:[1.40,-5.01,.23,2.21,-5.49,.17,.43,.51,10],
  lee:[-1.38,-3.61,.21,-2.19,-4.24,.20,-.36,-.45,10],
  thyra:[-.18,-3.56,.52,-.02,-3.95,.45,.15,.22,10],
  hero:[.40,-3.66,.51,.28,-3.94,.43,.29,.22,10],
  harbor:[.05,-5.7,.44,.17,-6.55,.37,.27,.23,9],
  lighthouse:[-5.77,-1.14,1.40,-5.64,-1.64,1.52,.24,.31,9,1],
  mooring:[-1.62,6.55,.41,-1.46,6.01,.29,-.20,-.13,10,1],
  portHero:[.51,-5.18,.45,.26,-5.60,.37,.19,.25,9],
  land:[.13,-6.66,.41,.11,-7.49,.28,.20,.15,7]
 };
 function render({time=0,beat='hold',shot,index=0,elapsed=0,speaking=false,mouth=0,phase,voiced}={}){
  if(dead)return;
  const b=beat==='wake'?'hold':beat==='arrival'?'harbor':shot==='rise'?'rise':beat;
  const inside=time<19.14,port=b==='harbor'||b==='land';
  const airY=floorY175*(1-ease((time-16.20)/2.94));
  const take=inside?(b==='deck'?'stairs':b):shot==='sea'&&index>6?'lee':shot==='hero'&&port?'portHero':shot==='arrival'?'land':shots[shot]?shot:b;
  const q=shots[take]||shots.hold,tag=take+index;
  if(tag!==last){last=tag;start=time-elapsed;}
  const clock=Math.max(elapsed,time-start),t=reduce?0:time,slide=reduce?.50:ease(clock/q[8]),wind=Math.sin(t*1.36),tilt=Math.sin(t*.89);
  hold.visible=inside;ship.visible=!inside;dock.visible=port;
  seaMood.value=inside?.50:1;oceanSurface.position.y=inside?floorY175-.86:-.91;
  if(exterior.userData.rain)exterior.userData.rain.visible=!inside;
  skyPlane.visible=!inside&&!!sky.map;
  const matte=take==='mooring'&&seawall.map?seawall:harbor;
  harborPlane.material=matte;harborPlane.visible=port&&!!matte.map;
  matte.opacity=.76;
  dock.position.z=port?mix(-30,-12,clamp((Math.max(0,index-9)+slide)/4)):-30;
  if(port){const k=reduce?1:.89+.18*(Math.exp(-Math.pow((clock%6-1.2)*3.3,2))+Math.exp(-Math.pow((clock%6-2.75)*3.8,2)));beacon.scale.set(.42*k,.57*k,.42*k);}
  clockUniform.value=t;
  ship.position.y=wind*.043;ship.rotation.set(wind*.013,0,tilt*.037);
  hold.rotation.z=tilt*.009;sail.rotation.x=wind*.048; sail.rotation.y=.047*tilt; aftSail.rotation.y=-.086*tilt;
  holdLight.rotation.z=wind*.086;endLight.rotation.z=-tilt*.09;deckLamp.rotation.z=-.051*wind;
  motes.position.y=Math.sin(t*.24)*.48;motes.position.x=Math.sin(t*.4)*.51;
  world.background.setHex(inside?0x19191c:0x324750);
  world.fog.color.setHex(inside?0x211d1b:0x607275);
  /* Fog ranges are reset after calculating the isometric distance. */
  key.color.setHex(inside?0xfdd2a8:0xc9e1ec);key.intensity=inside?.93:1.11;
  rim.intensity=inside?.58:1.05;
  ambient.intensity=inside?.69:.80;
  lamp.intensity=(inside?2.25:1.05)*(1+.064*Math.sin(t*6.1)+.061*Math.sin(t*17.4));
  lamp.position.set(inside?-.98:-1.68,inside?1.60+floorY175:.83,inside?.59:-4.0);
  fill.intensity=inside?(b==='call'?1.25:.74):.64;fill.position.set(1.8,2.30+(inside?floorY175:0),inside?-2.14:-5.8);
  renderer.getViewport(view);
  const aspect=Math.max(.05,view.z/Math.max(1,view.w)),narrow=ease((1.14-aspect)/.67);
  const mobile=typeof document!=='undefined'&&document.body?.classList.contains('mob');
  const portrait=aspect<1/1.05,period=mobile?.81:1.35;
  const portraitScale=portrait?1.24*1.2:1,scale=period*portraitScale/1.5;
  const height=(portrait?19:13.8)*scale,back=(portrait?9:7.6)*scale;
  const yaw=mix(q[6],q[7],slide)*(1-.60*narrow);
  const tx=mix(q[0],q[3],slide),tz=mix(q[1],q[4],slide)+(q[9]?dock.position.z:0),ty=mix(q[2],q[5],slide);
  const distance=Math.hypot(height,back);
  look.set(tx,ty+airY,tz);
  cam.position.set(tx+Math.sin(yaw)*back,ty+airY+height,tz+Math.cos(yaw)*back);
  // Preserve the far side of the cutaway and the ribs, hide only the near-side wall.
  holdSide[0].visible=yaw>=0;holdSide[1].visible=yaw<0;
  world.fog.near=distance+(inside?3.0:4.8);world.fog.far=distance+(inside?17:54);
  const fov=40;
  if(cam.aspect!==aspect||cam.fov!==fov){cam.aspect=aspect;cam.fov=fov;cam.updateProjectionMatrix();}
  cam.lookAt(look);
  const farH=Math.tan(fov*Math.PI/360)*132;
  const skyHalfHeight=Math.max(farH,farH*aspect/(16/9))*1.03;
  skyPlane.scale.set(skyHalfHeight*(16/9),skyHalfHeight,1);
  if(port){
   harborPlane.position.x=take==='lighthouse'?-2.5:0;
   harborPlane.position.z=take==='mooring'?-2.9:-4.5;
   harborPlane.rotation.x=-.73;
  }
  if(cast){
   const blend=ease((time-18.8)/.78);
   actors.position.y=ship.position.y*blend;
   actors.rotation.set(ship.rotation.x*blend,0,mix(hold.rotation.z,ship.rotation.z,blend));
   const th=cast.thyra,h=cast.hero;
   if(h)h.visible=true;
   if(th)th.visible=time>=5;
   if(h)h.rotation.set(0,0,0);
   const heroStep=placeActor175(h,heroPath,time),thyraStep=placeActor175(th,thyraPath,time,true);
   const bracing=wakeActor175(h,time),hStair=stairProgress175(time,false),tStair=stairProgress175(time,true);
   const stairGait=p=>p>0&&p<1?Math.sin(Math.PI*p*stair175.n)*ease(p*8)*ease((1-p)*8):0;
   cast.update?.({beat:b,shot,index,time,elapsed,speaking,mouth,phase,voiced,heroStep,thyraStep,bracing,hClimb:stairGait(hStair),tClimb:stairGait(tStair)});
  }
  const exposure=renderer.toneMappingExposure;
  try{renderer.toneMappingExposure=inside?1.09:1.17;renderer.render(world,cam);}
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
