/* Bestiyar prototipi: yalnız üç normal türün görünümü. Mevcut iskelet/animasyon korunur. */
const BESTIARY630=(()=>{
 const ids=['caster','wraith','golem'], V=(x,y,z)=>new THREE.Vector3(x,y,z);
 const cloth=(c,o=1)=>new THREE.MeshStandardMaterial({color:c,roughness:.96,transparent:o<1,opacity:o,depthWrite:o===1,side:THREE.DoubleSide});
 const veil=[cloth(0x8aa4ae,.78),cloth(0xc3d3d8,.55),cloth(0x5b7382,.38)], robe=[cloth(0x302532),cloth(0x463943),cloth(0x614f4b)];
 const bones=cloth(0xb9ae91),dark=cloth(0x231f1f),face=cloth(0xa0b6bc),staffMat=cloth(0x504537);
 const stones=[0x514943,0x665b51,0x50413b,0x796c5d].map(c=>cloth(c));
 const warm=new THREE.MeshStandardMaterial({color:0x913d1a,roughness:.94,emissive:0xe95a12,emissiveIntensity:.38});
 const jade=new THREE.MeshStandardMaterial({color:0x78baa5,roughness:.84,emissive:0x3b997f,emissiveIntensity:.48});
 const eye=new THREE.MeshBasicMaterial({color:0x30272b});
 const peb=new THREE.IcosahedronGeometry(1,0),upperStone=new THREE.IcosahedronGeometry(1,1),faceGeo=new THREE.SphereGeometry(1,12,8);
 const shredCache=new Map(),tubeCache=new Map();
 const ghostBob=new WeakMap();
 const hide=(...groups)=>groups.forEach(g=>g?.children.forEach(m=>{if(m.isMesh)m.visible=false;}));
 const ball=(g,m,x,y,z,sx,sy,sz,shape=faceGeo)=>mesh(shape,m,g,x,y,z,sx,sy,sz);
 function tube(g,m,pts,r){
  const key=JSON.stringify([pts,r]);let b=tubeCache.get(key);
  if(!b){b=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V(...p))),Math.max(5,pts.length*2),r,5,false);tubeCache.set(key,b);}
  return mesh(b,m,g,0,0,0);
 }
 function shred(g,m, a,l,w,y,rad,flair,seed){
  const key=[a,l,w,y,rad,flair,seed].join(',');let b=shredCache.get(key);
  if(!b){const p=[],ind=[];
  for(let i=0;i<=8;i++){
   const t=i/8, u=Math.sin(seed*7+i*1.49), arc=a+.18*Math.sin(seed+t*5)*t;
   const spread=rad+flair*t+.04*u*t, x=Math.sin(arc)*spread+.095*u*t,z=Math.cos(arc)*spread-.12*t*t;
   const band=w*(.9+.3*Math.sin(i*2.14+seed))*(1-.65*t);
   const ty=y-l*t+(i===8?u*.065:0);
   for(let j=-1;j<=1;j++)p.push(x+j*band*Math.cos(arc),ty+(j?u*.035*t:0),z-j*band*Math.sin(arc)+(!j?.018:0));
   if(i){const k=i*3;ind.push(k-3,k,k+1,k-3,k+1,k-2,k-2,k+1,k+2,k-2,k+2,k-1);}
  }
  b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(p,3));b.setIndex(ind);b.computeVertexNormals();shredCache.set(key,b);}
  const s=mesh(b,m,g,0,0,0);
  if(m.transparent)s.renderOrder=2;
  return s;
 }
 function hood(g,isGhost){
  const m=isGhost?veil[0]:robe[0],f=isGhost?face:bones;
  // Open face under forward draped crown, tapered jaw and hollow eye sockets.
  const sh=ball(g,m,0,.035,-.028,.184,.235,.161);sh.rotation.x=.07;
  ball(g,dark,0,-.025,.118,.124,.136,.042);
  ball(g,f,0,-.024,.137,.095,.105,.043);
  ball(g,f,0,-.084,.149,.062,.053,.040);
  ball(g,f,0,-.03,.18,.018,.024,.016,peb);
  for(const s of [-1,1]){
   ball(g,eye,s*.038,-.012,.177,.022,.018,.009);
   ball(g,f,s*.064,-.047,.16,.026,.022,.02,peb);
   shred(g,m,s*1.23,.38,.055,.12,.15,.065,s+4);
  }
 }
 function caster(r){
  hide(r.chest,r.hips,r.head,r.armR,r.armL);if(r.weapon)r.weapon.visible=false;
  // Bake all static details to one mesh per existing pivot. Do not merge any animated pivot.
  const rich=typeof HIGH==='undefined'||HIGH, key=rich?'high':'low';
  const variants=caster.cache||(caster.cache=new Map()), cached=variants.get(key)||new Map(), out=new Map();
  if(!variants.has(key))variants.set(key,cached);
  const groups={chest:r.chest,head:r.head,armL:r.armL,armR:r.armR,handL:r.handL,handR:r.handR};
  const mat=caster.mat||(caster.mat=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.96,side:THREE.DoubleSide}));
  function attach(){for(const [k,g] of Object.entries(groups)){const m=mesh(cached.get(k),mat,g,0,0,0);m.castShadow=true;m.receiveShadow=true;}}
  if(cached.size){attach();return;}
  const skin=0xb6a085, rim=0x806754, ink=0x1c161d, plum=0x3c2c3b, lining=0x59424a, dull=0x553949, wood=0x554339, darkwood=0x322922, jadeTint=0x598c77;
  for(const [k,g] of Object.entries(groups))out.set(k,{g,p:[],cs:[]});
  const Color=c=>new THREE.Color(c).convertSRGBToLinear();
  const clothF=(t,i,seed)=>.83+.1*Math.sin(i*.59+seed*2)+.066*Math.cos(t*62+i*4.8+seed);
  function add(k,geo,x,y,z,sx,sy,sz,col,rx=0,ry=0,rz=0){
   let {p,cs}=out.get(k);const a=geo.attributes.position, o=geo.index;
   const matrix=new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(sx,sy,sz));const q=V(0,0,0),c=Color(col);
   for(let n=0;n<(o?o.count:a.count);n++){q.fromBufferAttribute(a,o?o.getX(n):n).applyMatrix4(matrix);p.push(q.x,q.y,q.z);const f=.87+.11*Math.sin(q.x*68+q.y*44+q.z*56)+.045*Math.sin(q.y*142+q.x*71);cs.push(c.r*f,c.g*f,c.b*f);}
  }
  const pebble=new THREE.IcosahedronGeometry(1,rich?1:0),low=new THREE.IcosahedronGeometry(1,0);
  const gem=new THREE.OctahedronGeometry(1,0);
  const p=(k,col,x,y,z,a,b,c,rz=0)=>add(k,pebble,x,y,z,a,b,c,col,0,0,rz);
  function bark(k,col,pts,rad,segments=9,sides=5){const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V(...p))),rich?segments:Math.max(4,Math.ceil(.65*segments)),rad,rich?sides:Math.max(3,sides-1),false);add(k,g,0,0,0,1,1,1,col);g.dispose();}
  // The hood is an ellipsoid wrapped around a real opening; the inside lining has its own lip.
  function hoodShell(k,m,angle0,angle1,ys,side){
   const {p:raw,cs}=out.get(k),c=Color(m), rows=ys.length,segments=rich?16:10;
   const at=(i,j)=>{const [y,rx,depth,z]=ys[i],a=angle0+(angle1-angle0)*j/segments;return [Math.sin(a)*rx-.028*y, y+Math.sin(a*.7)*.011, z+Math.cos(a)*depth]}; 
   for(let i=0;i<rows-1;i++)for(let j=0;j<segments;j++){
    const va=at(i,j),vb=at(i+1,j),vc=at(i+1,j+1),vd=at(i,j+1);
    for(const v of side?[va,vb,vc,va,vc,vd]:[va,vc,vb,va,vd,vc]){
     raw.push(...v);const f=.91+.13*Math.sin(j*1.17)+.05*Math.cos(i*4.01+j*.76);cs.push(c.r*f,c.g*f,c.b*f);
    }
   }
  }
  function rag(k,col,a,len,w,y,rad,flair,n,shade=1){
   const {p:raw,cs}=out.get(k),c=Color(col),sides=rich?3:2,steps=rich?8:6;
   const point=(i,j)=>{
    const t=i/steps,u=j/sides*2-1,wave=Math.sin(n*5.2+t*8.3+u*2.5), angle=a+t*.18*Math.sin(n+t*3);
    const lenEnd=(.5+.5*Math.sin(n*1.29+j*4.7))*.16+t*.03;
    const r=rad+flair*t+.022*wave*Math.sin(t*2.7),width=w*(1+.12*Math.cos(i*.84+n)-.23*t)*(1-(i===steps?.24:0));
    return [Math.sin(angle)*r+u*width*Math.cos(angle), y-len*t+Math.pow(t,7)*lenEnd+.012*u,Math.cos(angle)*r-u*width*Math.sin(angle)+.021*Math.cos(u*7+n+t*3)];
   };
   const emit=(v,i,j)=>{raw.push(...v);const weft=(1-Math.abs(j/sides*2-1))*.06,gray=shade*clothF(i/steps,j,n)+weft;cs.push(c.r*gray,c.g*gray,c.b*gray);};
   for(let i=0;i<steps;i++)for(let j=0;j<sides;j++){
    const A=point(i,j),B=point(i+1,j),C=point(i+1,j+1),D=point(i,j+1);
    emit(A,i,j);emit(B,i+1,j);emit(C,i+1,j+1);emit(A,i,j);emit(C,i+1,j+1);emit(D,i,j+1);
   }
   return point;
  }
  const shell=[[.238,.008,.009,-.05],[.19,.125,.12,-.015],[.105,.184,.185,-.02],[.016,.182,.17,-.02],[-.107,.165,.154,-.009],[-.189,.148,.141,-.02]];
  hoodShell('head',plum,.7,2*Math.PI-.68,shell,true);
  hoodShell('head',ink,.55,2*Math.PI-.54,shell.map(([y,x,d,z])=>[y-.015,x*.86,d*.90,z+.008]),false);
  hoodShell('head',lining,.58,.83,shell.map(([y,x,d,z])=>[y,x*1.018,d*1.022,z]),true);
  hoodShell('head',lining,5.43,5.71,shell.map(([y,x,d,z])=>[y,x*1.015,d*1.023,z]),true);
  // Offset brow, recessed sockets, tapered planes on cheeks and jaw; no bright eyes.
  p('head',ink,0,.004,.05,.123,.147,.11,.12);
  p('head',skin,.005,.024,.093,.083,.108,.067,.09);
  p('head',0x9a846e,.013,-.095,.12,.069,.052,.038,.10);
  p('head',0x6e594b,.014,-.061,.155,.040,.013,.008,.05);
  p('head',0xb9a084,.004,-.014,.154,.016,.028,.024,-.18);
  for(const s of [-1,1]){
   const x=s*.039;
   p('head',0x1a1213,x+.003,.007,.149,.024,.019,.012,s*.13);
   p('head',0x9b846d,x,.041,.145,.030,.012,.019,.16*s);
   p('head',0xb19a80,x+s*.011,-.032,.146,.028,.015,.011,.24*s);
   p('head',0x69564c,x+s*.011,-.051,.127,.014,.036,.018,s*.54);
  }
  for(let i=0;i<5;i++)add('head',low,-.014+i*.012,-.067,.160,.005,.008-(i%2)*.002,.005,0xb19e7f,0,0,.12);
  rag('head',lining,1.36,.53,.054,.03,.16,.054,3);rag('head',plum,-1.36,.61,.052,.047,.15,.091,4);
  // Mantle then three staggered layers of long angular fabric and worn, mostly hidden linen.
  const collar=rich?14:11,folds=rich?12:9;
  for(let i=0;i<collar;i++){const a=i*6.283/collar;rag('chest',i%4===0?lining:plum,a,.39+(i%4)*.042,.133,.551+.075*Math.sin(a+.52),.235-.043*Math.cos(a),.108,i+2);}
  for(let i=0;i<folds;i++)rag('chest',i%5===0?lining:plum,i*6.283/folds+.14,1.15+(i%4)*.072,.122,.435,.243,.151,i+11,.91);
  for(let i=0;i<7;i++)rag('chest',i%3===0?rim:dull,i*.28-.87,.89+(i%3)*.16,.047,.317,.239,.137,33+i,.89);
  const trim=rag('chest',dull,-.81,.89,.073,.461,.264,.10,82);
  for(let i=1;i<=7;i++){const [x,y,z]=trim(Math.min(i,rich?8:6),rich?3:2);add('chest',low,x+.002,y,z+.007,.010,.006,.002,0x846e59,0,0,-.32);}
  // Ribs are hooked rather than horizontal sticks. Their open sternum reads at gameplay distance.
  bark('chest',0x9c876b,[[.018,.13,.272],[.009,.31,.298],[.004,.49,.269]],.015,9,5);
  for(let i=0;i<6;i++){
    const y=.475-i*.067,w=.142-i*.010;
    for(const s of [-1,1])bark('chest',i%2?0xa38d70:skin,[[0,y-.022,.296],[s*w*.54,y-.016,.311],[s*w,y+.016,.282],[s*(w+.035),y+.058,.199]],.011-i*.0006,6,5);
  }
  for(const [k,h,asym] of [['armL','handL',.13],['armR','handR',-.03]]){
   bark(k,0x765e53,[[0,.035,0],[.009,-.20,.008],[-.007,-.42,.022],[.012,-.60,.027]],.052,7,7);
   for(let j=0;j<5;j++)rag(k,[plum,dull,lining][j%3],j*1.257,.54+asym+.021*j,.063,.045,.072,.122,j+38);
   p(h,0x9f886d,0,-.015,.01,.045,.052,.034);
   const direction=k==='armR'?1:-1;
   for(let j=0;j<4;j++){
    const x=direction*(j-1.5)*.017;const y=-.033+(j%2)*.013;
    bark(h,skin,[[x,y,.022],[x+direction*.009,y-.025,.036],[x+direction*.015,y-.049,.025],[x+direction*.012,y-.056,.012]],.0062,4,4);
   }
   bark(h,skin,[[-direction*.031,-.011,.020],[-direction*.042,-.032,.048],[-direction*.023,-.050,.048]],.008,4,4);
  }
  // Knotted crescent staff: dark shaft, raised grain and a worn leather handwrap. No floating giant crystal.
  const branch=[[.033,-.57,-.020],[.014,-.29,-.002],[-.010,.04,.019],[-.023,.31,.008],[-.031,.61,.031],[-.068,.74,.037],[-.153,.847,.023],[-.152,.942,.030],[-.054,1.015,.059],[.064,1.005,.073],[.144,.936,.064],[.151,.855,.047]];
  bark('handR',wood,branch,.022,25,7);
  bark('handR',darkwood,[[-.019,.49,.030],[.033,.665,.040],[.068,.723,.057],[.044,.786,.063]],.012,8,5);
  bark('handR',wood,[[-.094,.763,.056],[-.067,.853,.058],[.004,.910,.070],[.089,.908,.064],[.124,.878,.049]],.012,11,5);
  bark('handR',0x8c745d,branch.map(([x,y,z],i)=>[x+.008*Math.sin(i*4),y,z+.019]),.0041,23,4);
  const wrap=Array.from({length:23},(_,i)=>{const t=i/22,a=t*6.283*4.5;return [-.008+Math.sin(a)*.024,-.12+t*.24,.015+Math.cos(a)*.026];});
  bark('handR',0x4c3731,wrap,.007,30,4);
  for(const [i,v] of [[0,[-.135,.902,.055]],[1,[-.104,.969,.072]],[2,[-.006,1.011,.082]],[3,[.088,.984,.081]],[4,[.131,.908,.069]]]){
   add('handR',gem,...v,.007+(i%2)*.002,.013,.006,jadeTint,.32,0,.45);
  }
  if(!cached.size) for(const [k,o] of out){
   const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));b.setAttribute('color',new THREE.Float32BufferAttribute(o.cs,3));b.computeVertexNormals();cached.set(k,b);
  }
  attach();
  pebble.dispose();low.dispose();gem.dispose();
 }
 function wraith(r){
  hide(r.chest,r.hips,r.head,r.armR,r.armL,r.handR,r.handL);
  if(r.weapon)r.weapon.visible=false;
  const fields=['chest','hips','head','armR','armL','handR','handL'],rich=typeof HIGH==='undefined'||HIGH;
  const maps=wraith.maps||(wraith.maps=new Map()), cached=maps.get(rich);
  if(cached){
   const sway=[];
   for(const k of fields)for(const original of cached[k]){
    const c=original.clone();r[k].add(c);if(c.userData.sway631)sway.push(c);
   }
   sway.sort((a,b)=>a.userData.sway631-b.userData.sway631);ghostBob.set(r,sway);return;
  }
  const originals=Object.fromEntries(fields.map(k=>[k,r[k].children.length]));
  const m=(c,op,emit=0)=>new THREE.MeshStandardMaterial({
   color:new THREE.Color(c).convertSRGBToLinear(),transparent:op<1,opacity:op,depthWrite:op===1,side:THREE.DoubleSide,
   roughness:.85,emissive:new THREE.Color(c).convertSRGBToLinear(),emissiveIntensity:emit
  });
  const flesh=m(0x9bafa8,1,.035),shadow=m(0x242b29,1,.01),lips=m(0x778984,1,.13);
  const liner=m(0x758985,.40,.19);liner.userData.look631='gauze';
  const shrouds=[m(0x9baaa2,.44,.22),m(0xd9e2d5,.33,.19),m(0x748a86,.38,.21),m(0xa3bab5,.25,.14)];
  shrouds.forEach((a,i)=>{a.userData.look631='gauze';a.userData.gauzeGrain=.15+i*.02;});
  const hemMat=m(0xdae4d9,.30,.28);hemMat.userData.look631='gauze';
  const pits=[],head=r.head;
  const GE=k=>{
   const d=k*k;return Math.exp(-d);
  };
  const geo=(U,W,fn)=>{
   const pp=[],uv=[],ii=[];
   for(let j=0;j<=W;j++)for(let i=0;i<=U;i++){const a=fn(i/U,j/W);pp.push(...a);uv.push(i/U,j/W);
    if(i&&j){const k=j*(U+1)+i;ii.push(k,k-U-1,k-1,k-1,k-U-1,k-U-2);}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pp,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ii);g.computeVertexNormals();return g;
  };
  const cranium=geo(rich?30:18,rich?24:12,(u,v)=>{
   const a=(u-.5)*Math.PI*2,t=(v-.5)*Math.PI, h=Math.sin(t), cs=Math.cos(t);
   const x=.123*Math.sin(a)*cs*(1-.20*Math.max(-h,0)),y=.176*h+.012;
   let z=.11*Math.cos(a)*cs+.008;const front=Math.max(0,Math.cos(a))**3;
   const eye=GE((Math.abs(x)-.042)/.027)*GE((y-.037)/.021);
   const cheek=GE((Math.abs(x)-.066)/.027)*GE((y+.015)/.037);
   const nose=GE(x/.022)*(.057*GE((y-.017)/.043)+.029*GE((y+.015)/.022));
   z+=front*(nose+.014*cheek-.029*eye+.010*GE((y+.063)/.032)*GE(x/.058));
   return [x,y,z+.10];
  });
  mesh(cranium,flesh,head,0,0,0);
  for(const s of [-1,1]){
   const eyePts=[[s*.018,.039,.206],[s*.041,.035,.200],[s*.061,.038,.193],[s*.072,.044,.188]];
   tube(head,shadow,eyePts,.0047);ball(head,shadow,s*.041,.034,.200,.008,.006,.008);tube(head,lips,eyePts.map(v=>[v[0],v[1]-.006,v[2]+.001]),.0023);
  }
  tube(head,shadow,[[-.035,-.064,.205],[-.015,-.066,.219],[.008,-.064,.223],[.033,-.063,.210]],.0025);
  mesh(geo(rich?22:13,rich?14:8,(u,v)=>{
   const a=Math.PI*(-.72+1.44*u), lateral=Math.sin(a), back=Math.cos(a);
   const r=(.073+Math.sin(v*2.13)*.108);
   return [lateral*r+.044*v*v,.226-.355*v+.022*Math.sin(a*2.4)*v,.107-back*(.09+.095*Math.sin(v*1.5))+.048*v];
  }),liner,head,0,0,0);
  // Sewn folds form continuous veils; each lower edge has tapered, split sections.
  function silk(g,material,curve,seed,U=rich?7:4,W=rich?13:8){
   const s=mesh(geo(U,W,curve),material,g,0,0,0);s.renderOrder=3;pits.push(s);return s;
  }
  function streamer(g,seed,ang,start,el,span,radius,toSide,layer){
   const sa=Math.sin(ang),ca=Math.cos(ang);
   const f=(u,t)=>{
    const q=u*2-1,wave=Math.sin(t*6.5+seed*.93),envelope=(.52+.64*Math.sin(Math.PI*t*.86))*(1-.72*t**5);
    const flutter=.035*Math.sin(t*14+q*2.7+seed)*t,tear=.065*(.6+.4*Math.sin(u*24+seed))*Math.pow(t,13);
    const spread=radius+.20*t+.11*t*t;
    const billow=(.042*Math.cos(q*7.5+seed+t*7)+.018*Math.sin(q*14+t*12))*(.67+.33*t);
    return [sa*(spread+billow)+q*span*ca*envelope+toSide*Math.pow(t,1.62)+flutter,
     start-el*t+tear+.08*wave*t+.032*q*Math.sin(t*10+seed)*t,
     ca*(spread+billow)-q*span*sa*envelope-.37*t*t+.045*Math.sin(seed+t*8)*t];
   };
   silk(g,shrouds[layer%4],f,seed);
   if(rich&&seed%3===1){
    for(const u of [.09,.82]){
     const path=Array.from({length:12},(_,i)=>f(u,i/11));const edge=tube(g,hemMat,path,.0022);edge.renderOrder=4;pits.push(edge);
    }
   }
  }
  // Body-side inner knot and asymmetric overlying undulation, with visible air gaps.
  ball(r.chest,shrouds[2],-.025,.368,.016,.157,.244,.103);
  ball(r.chest,liner,.017,.545,.046,.077,.165,.058);
  for(let i=0;i<(rich?10:7);i++)streamer(r.chest,i+1,.33+i*Math.PI/(rich?5:3.5),.49-[.0,.06,.02][i%3],.74+(i%4)*.13,.084+(i%3)*.022,.111+(i%4)*.024,.31-(i%5)*.083,i);
  for(let i=0;i<(rich?4:3);i++)streamer(head,i+33,.88+i*1.63,.095,.56+(i%3)*.08,.064,.100,.16-(i%3)*.03,i+1);
  for(const [i,ar] of [r.armL,r.armR].entries()){
   for(let j=0;j<(rich?3:2);j++)streamer(ar,52+i*5+j,j*2.09,.018,.61+.12*(j%2),.045,.044,i?-.04:.13,j+1);
   ball([r.handL,r.handR][i],liner,0,.02,0,.039,.065,.037);
  }
  pits.forEach((obj,i)=>obj.userData.sway631=i+1);
  maps.set(rich,Object.fromEntries(fields.map(k=>[k,r[k].children.slice(originals[k])])));
  ghostBob.set(r,pits);
 }
 function golem(r){
  hide(r.chest,r.head,r.legL,r.legR,r.armR,r.armL);
  const slots=['chest','head','armL','armR','legL','legR'];
  if(golem.model){
   for(const name of slots)for(const mesh of golem.model[name])r[name].add(mesh.clone());
   return;
  }
  const existing=Object.fromEntries(slots.map(k=>[k,r[k].children.length]));
  const rockBase=new THREE.IcosahedronGeometry(1,1), raw=rockBase.attributes.position.array, richRaw=new THREE.IcosahedronGeometry(1,2).attributes.position.array;
  const stoneMaterial=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1});
  const emberMaterial=new THREE.MeshStandardMaterial({color:0xe98138,emissive:0x9c3d11,emissiveIntensity:.24,roughness:.96,side:THREE.DoubleSide,vertexColors:true});
  const palette=[0x504238,0x66564b,0x5f5350,0x423930,0x796a59].map(x=>new THREE.Color(x).convertSRGBToLinear());
  let n=0;
  function assemble(p,parts){
   const pos=[], cols=[], cracks=[], fire=[];
   for(const [x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,vein=0] of parts){
    const k=++n,m=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,ry,rz)),tone=palette[k%palette.length];
    const shell=(typeof HIGH==='undefined'||HIGH)&&sx>.245&&sy>.18?richRaw:raw;
    for(let i=0;i<shell.length;i+=9){
     const points=[];
     for(let j=0;j<9;j+=3){
      const u=shell[i+j],v=shell[i+j+1],w=shell[i+j+2],a=1+.18*Math.sin(7*u+9*v+5*w+k*13)+.09*Math.cos(11*w-7*v+k);
      const pt=new THREE.Vector3((u*a+v*.21)*sx,v*a*sy,(w*a+u*.17)*sz).applyMatrix4(m);
      pt.x+=x;pt.y+=y;pt.z+=z;points.push(pt);
      pos.push(pt.x,pt.y,pt.z);
      const band=Math.sin((pt.y+x*.71)*67+k*.43),mica=Math.sin(pt.x*61+pt.z*109+k),shade=.82+.22*Math.abs(Math.cos(i*2.91+k*.72))+.12*band+.04*mica;
      cols.push(tone.r*shade,tone.g*shade,tone.b*shade);
     }
     if(!vein || (i/9+k)%11!==0)continue;
     const [a,b,c]=points;
     const normal=b.clone().sub(a).cross(c.clone().sub(a)).normalize();
     if(normal.z<.29)continue;
     const A=a.clone().lerp(b,.21).addScaledVector(normal,.0019);
     const B=a.clone().lerp(b,.49).lerp(c,.22).addScaledVector(normal,.002);
     const C=b.clone().lerp(c,.56).addScaledVector(normal,.002);
     for(const [l,h,w] of [[A,B,.007],[B,C,.0045]]){
      const d=h.clone().sub(l).cross(normal).normalize().multiplyScalar(w);
      for(const v of [l.clone().add(d),l.clone().sub(d),h,h,l.clone().sub(d),h.clone().sub(d.clone().multiplyScalar(.47))])cracks.push(v.x,v.y,v.z);
      const ee=d.multiplyScalar(.28),l2=l.clone().lerp(h,.12).addScaledVector(normal,.0012),h2=h.clone().lerp(l,.16).addScaledVector(normal,.0012);
      for(const q of [l2.clone().add(ee),l2.clone().sub(ee),h2])fire.push(q.x,q.y,q.z);
     }
    }
   }
   function mesh(vertices,c,material){
    if(!vertices.length)return;
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
    geo.computeVertexNormals();
    const out=new THREE.Mesh(geo,material);p.add(out);
   }
   mesh(pos,cols,stoneMaterial);
   if(cracks.length){
    const seamDark=new THREE.MeshStandardMaterial({color:0x241913,roughness:1,side:THREE.DoubleSide,vertexColors:true});
    mesh(cracks,cracks.map(()=>1),seamDark);
    mesh(fire,fire.map(()=>1),emberMaterial);
   }
  }
  assemble(r.chest,[
   [0,.34,-.04,.43,.45,.31,.26,0,-.15],[-.08,.09,0,.40,.27,.26,.24,.4,.04],
   [-.21,.36,.15,.25,.27,.19,-.21,-.34,.21,1],[.205,.275,.22,.23,.23,.16,.56,-.2,-.54,1],
   [-.026,.139,.237,.205,.13,.15,.17,.34,.04,1],[.10,.50,.19,.20,.19,.17,-.29,0,-.27,1],
   [-.36,.568,-.015,.35,.245,.35,-.25,-.17,.22,1],[.382,.557,-.053,.36,.255,.33,.1,.25,-.25,1],
   [-.42,.675,-.099,.301,.13,.282,-.42,.12,.27],[.504,.658,-.097,.269,.139,.238,.24,.63,-.18],
   [-.466,.467,.194,.15,.105,.144,.53,.23,.7],[.422,.416,.21,.151,.119,.127,.15,.5,-.42],
   [-.275,.573,.218,.18,.135,.148,.04,-.7,.36],[.265,.58,.19,.178,.103,.163,-.3,.32,-.1],
   [0,.69,-.152,.23,.13,.179,-.5,0,-.15],[-.254,.125,-.213,.195,.17,.118,.7,.2,-.45],
   [.207,.213,-.253,.164,.21,.141,.2,.4,-.16],[.014,.45,-.29,.212,.21,.14,-.14,0,.22]
  ]);
  assemble(r.head,[[.002,.045,.08,.153,.176,.14,-.24,.10,.04],[-.013,.092,.144,.142,.067,.14,.3,.12,-.13],
   [-.067,.008,.172,.074,.104,.071,-.2,.22,-.39],[.064,-.023,.169,.066,.08,.083,-.02,-.2,.26],
   [.008,-.072,.161,.116,.055,.09,.25,.1,-.09]]);
  for(const [i,p] of [r.armL,r.armR].entries()){
   const s=i?1:-1;
   assemble(p,[[0,-.158,0,.238,.29,.245,.3,s*.22,.16],[s*.095,-.197,.099,.163,.164,.173,-.35,0,s*.72,1],
    [s*.03,-.382,-.02,.166,.22,.171,.2,-s*.23,.29],[0,-.44,.035,.172,.118,.174,.03,.6,.14],
    [s*.023,-.678,-.025,.256,.287,.222,-.19,s*.33,.19,1],[-s*.09,-.641,.142,.168,.193,.147,.27,-s*.56,-.25,1],
    [s*.096,-.793,.122,.18,.155,.159,-.27,.06,.44],[.003,-.924,.032,.216,.148,.187,-.4,-s*.18,s*.2],
    [-s*.125,-.978,.122,.123,.11,.103,.17,.14,-.39],[-s*.005,-.997,.139,.112,.107,.094,.37,.14,.36],
    [s*.119,-.973,.093,.106,.12,.105,.45,.14,.38],[-s*.159,-.872,.075,.095,.116,.105,-.24,.13,.51]]);
  }
  for(const [i,p] of [r.legL,r.legR].entries()){
   const s=i?1:-1;
   assemble(p,[[0,-.156,0,.199,.248,.174,.38,s*.26,.3],[s*.052,-.277,.114,.15,.141,.133,-.32,-.4,-s*.4,1],
    [0,-.39,.006,.166,.20,.148,.16,.16,.22],[s*.04,-.481,.072,.15,.13,.144,.31,.27,.17],
    [s*.012,-.561,.099,.175,.09,.225,.02,-s*.2,s*.09],[-s*.07,-.585,.246,.097,.053,.087,.18,.21,.23]]);
  }
  const eyeBurn=new THREE.MeshStandardMaterial({color:0x44291e,emissive:0xaa3a13,emissiveIntensity:.31,roughness:1});
  for(const s of [-1,1]){
   const slit=ball(r.head,dark,s*.050,.032,.263,.042,.022,.023,peb);
   slit.rotation.z=s*.26;
   const glint=ball(r.head,eyeBurn,s*.046,.028,.281,.021,.0045,.008,peb);
   glint.rotation.z=s*.26;
  }
  golem.model=Object.fromEntries(slots.map(k=>[k,r[k].children.slice(existing[k])]));
  rockBase.dispose();
 }
 function apply(r,id){
  if(!r||r.gm||r.look630||!ids.includes(id))return false;
  ({caster,wraith,golem})[id](r);r.look630=id;return true;
 }
 function animate(r,t){const p=ghostBob.get(r);if(p)for(let i=0;i<p.length;i++)p[i].rotation.z=Math.sin(t*1.9+i*1.48)*(.019+.006*(i%4));}
 return {apply,animate};
})();
/* Folios 1–3. All geometry is baked per existing skeletal pivot; no gameplay properties or RNG. */
const BESTIARY_REGULAR_A=(()=>{
 const colors={
  zombie:[0x63594a,0x8f8370,0x4b4233,0x927f6f],fiend:[0x4f3732,0x805751,0x261f1c,0xa75b3c],
  caster:[0x54424e,0xbaa784,0x372d38,0x739385],brute:[0x5d5448,0x8f7d69,0x443a2c,0xa49370],
  archer:[0x594d42,0xb4a78b,0x46372b,0x788054],drowned:[0x46524a,0x738279,0x313f36,0x85918a],
  wraith:[0xa4b7bb,0xd0d4ca,0x627a80,0xa0babc],golem:[0x61544b,0x887968,0x442e28,0xac5d39],
  hound:[0x65453a,0xa67b5d,0x47342e,0xe8a661],imp:[0x6b493d,0xa86f4c,0x463330,0xe0944e],
  shade:[0x443843,0x988578,0x302731,0xa78f61],ghoul:[0x5d574e,0x948476,0x3b332b,0x969079],
  bomber:[0x665d44,0x887d60,0x443b29,0x9a8e57],charger:[0x694032,0x83523f,0x392b27,0xae916f],
  wolf:[0x646a71,0xa9a89f,0x43484e,0xc6b59c],treant:[0x655346,0x95816e,0x392f26,0x728450],
  necro:[0x5a4b40,0xa79277,0x3d3529,0x918358],cultist:[0x683a33,0xaa8975,0x432827,0xb87340]};
 const ids=Object.freeze(Object.keys(colors).flatMap(k=>k==='caster'||k==='wraith'||k==='golem'?['v_'+k]:[k,'v_'+k]));
 const geoCache=new Map(),materials=new Map(), V=(x,y,z)=>new THREE.Vector3(x,y,z);
 let prim=null;
 function primitives(){return prim||(prim={rounded:new THREE.IcosahedronGeometry(1,1),sharp:new THREE.IcosahedronGeometry(1,0),teeth:new THREE.OctahedronGeometry(1,0),band:new THREE.TorusGeometry(1,.16,4,8)});}
 function mat(glaze){
  if(!materials.has(glaze))materials.set(glaze,new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.92,side:THREE.DoubleSide,transparent:!!glaze,opacity:glaze?.64:1,depthWrite:!glaze}));
  return materials.get(glaze);
 }
 function scheme(k,elite,rich,beast){
  const c=colors[k],m=c[0],p=c[1],d=c[2],a=c[3],bone=0xbead90,rust=0x90513d,fabric=elite?(k==='wolf'?0x96938e:k==='necro'?0x656249:0x6d4b44):m;
  const parts=new Map(),one=primitives();
  function accumulate(target,g,clr,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){
   let b=parts.get(target);if(!b){b={p:[],c:[]};parts.set(target,b);}
   const {p,c}=b,P=g.attributes.position,ix=g.index,n=ix?ix.count:P.count,col=new THREE.Color(clr);
   const q=V(0,0,0),M=new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(sx,sy,sz));
   for(let i=0;i<n;i++){
    q.fromBufferAttribute(P,ix?ix.getX(i):i).applyMatrix4(M);
    const stain=.93+.079*Math.sin(51.9*q.x+29.1*q.y-47.3*q.z)+.055*Math.sin(81*q.y+55*q.x);
    p.push(q.x,q.y,q.z);c.push(col.r*stain,col.g*stain,col.b*stain);
   }
  }
  const ell=(t,col,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>accumulate(t,rich?one.rounded:one.sharp,col,x,y,z,sx,sy,sz,rx,ry,rz);
  const shard=(t,col,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>accumulate(t,one.sharp,col,x,y,z,sx,sy,sz,rx,ry,rz);
  const ring=(t,col,x,y,z,sx,sy,rz=0)=>accumulate(t,one.band,col,x,y,z,sx,sy,.021,0,0,rz);
  function sweep(t,col,points,start,end=start*.58){
   const curve=new THREE.CatmullRomCurve3(points.map(pt=>V(...pt))),n=(rich?2:1)*points.length+2,s=rich?5:4,frames=curve.computeFrenetFrames(n,false),vertices=[],ind=[];
   for(let i=0;i<=n;i++){
    const u=i/n,r=start+(end-start)*u,pt=curve.getPointAt(u);
    for(let j=0;j<s;j++){const angle=j/s*6.283; const q=pt.clone().addScaledVector(frames.normals[i],r*Math.cos(angle)).addScaledVector(frames.binormals[i],r*Math.sin(angle));vertices.push(q.x,q.y,q.z);}
    if(i)for(let j=0;j<s;j++){const a=(i-1)*s+j,b=(i-1)*s+(j+1)%s;ind.push(a,b,a+s,b,b+s,a+s);}
   }
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setIndex(ind);accumulate(t,g,col);g.dispose();
  }
  function hem(t,col,x,y,z,w,l,dr,seed){
   const steps=rich?10:7,s=rich?4:3,v=[],ind=[];
   for(let i=0;i<=steps;i++){const f=i/steps;for(let j=0;j<=s;j++){
    const jn=j/s*2-1,tw=Math.sin(f*7+seed)*f,edge=(.5+.5*Math.sin(j*3.7+seed))*Math.pow(f,8)*l*.23;
    v.push(x+jn*w*(1+.11*Math.cos(seed+f*12)-f*.34)+tw*dr,y-l*f+edge,z+dr*f+.021*Math.sin(j*2.3+seed+f*4));
   }}
   for(let i=0;i<steps;i++)for(let j=0;j<s;j++){const a=i*(s+1)+j,b=a+s+1;ind.push(a,b,b+1,a,b+1,a+1);}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ind);accumulate(t,g,col);g.dispose();
  }
  function bonyHead(horizontal=.99,old=false){
   const w=horizontal;
   ell('head',p,0,.024,-.013,.112*w,.154,.118);
   ell('head',p,.004,-.091,.055,.071*w,.05,.072);
   for(const s of [-1,1]){
    ell('head',d,s*.046*w,.017,.101,.028,.023,.013);
    shard('head',p,s*.065*w,-.028,.104,.030,.037,.022,0,0,s*.35);
    if(old)sweep('head',m,[[s*.08*w,.10,-.003],[s*.13*w,.012,.04],[s*.104*w,-.18,.08]],.026,.003);
   }
   ell('head',d,0,-.032,.112,.016,.024,.009);
   for(let i=0;i<5;i++)shard('head',bone,(i-2)*.012,-.067,.119,.005,.008,.007);
  }
  function shroud(col,long,bulk){
   for(let i=0;i<8;i++){const an=i/8*6.283;hem('chest',i%3===0?col:fabric,Math.sin(an)*bulk,.515+.05*Math.cos(an),Math.cos(an)*.208,.095,long*(.84+.075*(i%4)),Math.sin(an)*.19,i+5);}
   for(const [s,t] of [[-1,'armL'],[1,'armR']])for(let i=0;i<3;i++)hem(t,i===1?col:fabric,s*(i-1)*.061,-.053+i*.013,.065,.067,.32+(i%2)*.24,s*.045,i+11);
  }
  function hair(t,col,n,len,width,offset=.08){for(let i=0;i<n;i++){
   const a=i/n*6.283,rad=width*(.86+.12*Math.cos(i*3));const start=.075+.055*Math.sin(i*4);
   hem(t,i%3===0?a<2?col:p:col,Math.sin(a)*rad,start,Math.cos(a)*rad-offset,.020+(i%4)*.007,len*(.68+(i%3)*.17),.02*Math.sin(i),i+28);
  }}
  function plate(t,x,y,z,sx,sy,sz,turn){
   shard(t,rust,x,y,z,sx,sy,sz,.08,.24,turn);
   shard(t,0x988775,x,y+.01,z+.012,sx*.87,sy*.74,sz*.77,.08,.24,turn);
   for(let j=0;j<3;j++)shard(t,0xa59275,x+(j-1)*sx*.32,y+.018,z+sz*.73,.009,.008,.006);
  }
  function bound(chestAt=.27){sweep('chest',0x827158,[[-.24,.46,chestAt],[-.13,.33,chestAt+.02],[.02,.26,chestAt+.04],[.20,.16,chestAt-.025]],.023,.014);sweep('chest',0x534432,[[-.23,.447,chestAt+.018],[-.12,.302,chestAt+.035],[.038,.237,chestAt+.047],[.18,.16,chestAt-.007]],.008,.006);}
  function spine(t,col,positions){for(let i=0;i<positions.length;i++){const [x,y,z,u]=positions[i];shard(t,col,x,y,z,u*.54,u,u*.36,-.46,i*.52,.22*Math.sin(i));}}
  function hood(t,col,wide){
   ell(t,col,.008,.061,-.067,wide,.19,.128);ell(t,d,.004,-.026,.089,wide*.72,.126,.021);
   for(const s of [-1,1])hem(t,col,s*wide*.72,.104,.028,wide*.42,.30,s*.018,s+32);
  }
  function horn(t,s,notch){
   sweep(t,p,[[s*.072,.097,-.016],[s*.147,.198,-.04],[s*.201,.322,-.021],[s*(.156+notch*.033),.411,.056]],.038,.005);
  }
  function claw(t,length=.11){for(let j=0;j<3;j++){
   const x=(j-1)*.023;
   sweep(t,p,[[x,-.01,.023],[x*1.25,-length*.55,.047],[x*1.48,-length,.073],[x*1.42,-length*.98,.102]],.014,.002);
  }}
  function boneRibs(t,z,j=4){for(let i=0;i<j;i++)for(const s of [-1,1]){
   const h=.46-i*.066,w=.121-i*.009;sweep(t,bone,[[0,h-.012,z],[s*w*.69,h-.032,z+.015],[s*w,h-.014,z-.007],[s*w*1.21,h+.025,z-.035]],.012,.009);
  }}
  function woodArms(){
   for(const [s,t] of [[-1,'armL'],[1,'armR']])for(let i=0;i<5;i++){
    const x=(i-2)*.059;const q=.15+i*.018;sweep(t,i%3===0?p:m,[[x,.024,-.006],[x+s*.043,-.22,.035],[x+s*.086,-.49,.076],[x+s*.021,-.72,q],[x-s*.023,-.9,.19]],.037,.009);
   }
  }
  function fur(t,n,ax,ay,az,r,l,col){
   for(let i=0;i<n;i++){const an=(i*.62+.85)%6.28,x=ax+Math.sin(an)*r*(.67+.033*i),z=az+Math.cos(an)*r*.85+(i%3)*.023;
   hem(t,i%4?col:p,x,ay+.017*Math.cos(2*i),z,.048+(i%3)*.014,l*(.66+.14*(i%4)),i%2?.046:-.03,i+4);}
  }
  if(beast){
   const boar=k==='charger',wolf=k==='wolf',hound=k==='hound',old=elite&&!boar;
   ell('hips',m,0,.623,0,boar?.32:.205,boar?.39:.29,boar?.63:.57,boar?.13:0);
   ell('hips',p,0,boar?.823:.73,.245,boar?.298:hound?.274:.25,boar?.25:hound?.23:.199,boar?.37:.315);
   ell('hips',d,0,.55,-.327,boar?.246:.179,.216,.313);
   for(let i=0;i<(rich?15:10);i++)fur('hips',1+(i%2),((i%3)-1)*.13,.78+(i%4)*.017,.51-i*.062,boar?.22:.13,boar?.26:wolf?.29:.195,(boar&&i%3===0)?0x9b5e40:m);
   if(elite&&boar){for(let i=0;i<5;i++){plate('hips',-.25,.825-i*.008,.362-i*.147,.138,.117,.093,.55);hem('hips',0x66372f,.25,.84-i*.025,.38-i*.152,.087,.33,.045,i+2);}}
   if(elite&&wolf){for(let i=0;i<7;i++)shard('hips',0xa49e95,(i%3-1)*.08,.93,.388-i*.12,.061,.12,.13,-.55,0,.17);}
   ell('head',m,0,.013,.107,boar?.194:.151,.151,.202);
   ell('head',p,0,-.038,.268,boar?.107:hound?.104:.085,hound?.091:.077,boar?.204:hound?.172:.141);
   ell('head',d,.003,-.044,boar?.406:.347,boar?.084:.065,.051,.04);
   ell('head',d,0,-.105,.218,boar?.124:.09,.043,.12);
   for(const s of [-1,1]){
    sweep('head',hound?p:d,[[s*.084,.105,.022],[s*.122,.203,-.019],[s*(hound?.165:.143),hound?.306:.273,-.029]],boar?.046:hound?.051:.040,.004);
    shard('head',old?0xd3b184:a,s*.098,.037,.193,hound?.031:.023,.019,.019);
    if(boar)sweep('head',bone,[[s*.092,-.08,.286],[s*.158,-.071,.357],[s*.18,-.018,.392],[s*.182,.062,.355]],.037,.005);
    else {sweep('head',bone,[[s*.057,-.062,.246],[s*.065,-.108,.253]],.011,.002);hem('head',p,s*.115,.033,.117,.047,.152,s*.08,5+s);}
   }
   for(let i=0;i<4;i++){
    const t='leg'+i;const s=(i%2)?1:-1,front=i<2;
    sweep(t,front?p:m,[[0,.021,0],[s*.018,-.173,front?.026:-.052],[s*.005,-.30,front?.006:-.078],[s*.015,-.448,.024]],boar?.082:wolf||hound?.064:.047,boar?.047:hound?.042:.030);
    ell(t,hound?p:d,s*.012,-.472,.044,boar?.082:hound?.070:.063,.037,boar?.098:hound?.088:.077);
    if(wolf||old)hem(t,p,s*.019,-.07,-.017,.053,.21,s*.028,48+i);
   }
   if(!boar){sweep('tail',m,[[0,.019,-.006],[.025,-.066,-.288],[.028,-.17,-.452],[.078,-.179,-.517]],wolf?.103:.071,.015);fur('tail',4,0,-.07,-.252,.052,.16,p);}
   else sweep('tail',p,[[0,-.005,.002],[.045,-.028,-.087],[.057,.007,-.13],[.027,.047,-.16]],.026,.012);
  }else if(k==='treant'||k==='golem'){
   const tree=k==='treant';
   ell('chest',d,0,.322,0,.43,.454,.325);
   if(tree){
    for(let i=0;i<9;i++){
     const s=(i%2)?1:-1,x=(i-4)*.09,hh=(i%4)*.07;
     sweep('chest',i%3===0?p:m,[[x*.44,-.09,.13],[x*.81,.13,.28],[x,.389,.17],[x+s*.12,.63,.101],[x+s*.23,.70+hh,.004]],.055,.005);
    }
    for(const s of [-1,1]){
     sweep('head',p,[[s*.071,.032,-.006],[s*.152,.176,-.048],[s*.274,.284,-.056],[s*.327,.369,-.092]],.047,.003);
     sweep('head',m,[[s*.203,.218,-.052],[s*.205,.337,-.042],[s*.168,.39,-.029]],.025,.002);
     sweep('chest',m,[[s*.25,.446,.062],[s*.445,.641,.026],[s*.594,.791,.071],[s*.694,.878,.132]],.057,.011);
     if(elite)sweep('chest',p,[[s*.42,.60,-.03],[s*.58,.763,-.045],[s*.66,.95,-.009],[s*.79,1.006,.043]],.039,.003);
    }
    shard('chest',a,.004,.355,.277,.079,.081,.051);woodArms();
   }else{
    for(const s of [-1,1]){
     for(let i=0;i<6;i++){const x=s*(.13+(i%3)*.133),y=.23+.156*~~(i/2);shard('chest',i%2?p:fabric,x,y,.21-i*.031,.16+.021*i,.15,.17,.32*i,0,s*.24);}
     const t=s===-1?'armL':'armR';for(let i=0;i<5;i++)shard(t,i%2?fabric:p,s*(.024-.026*i),-.12-i*.196,.027*i,.162+.019*i,.17,.162,.34*i,0,s*.13*i);
    }
    shard('head',m,0,.035,.085,.129,.144,.157);
    sweep('chest',a,[[-.192,.32,.315],[-.047,.36,.323],[.037,.29,.313],[.116,.274,.269]],.014,.007);
    plate('chest',-.38,.634,.178,.265,.175,.138,.52);hem('chest',0x713e37,-.421,.633,.232,.134,.71,.083,31);
   }
   for(const [s,t] of [[-1,'legL'],[1,'legR']]){
    sweep(t,tree?p:m,[[0,.029,.009],[s*.028,-.176,.035],[s*.011,-.38,.012],[s*.073,-.585,.082]],.154,.106);
    shard(t,tree?d:p,s*.051,-.557,.105,.154,.083,.213);
   }
  }else{
   if(k==='wraith'){
    hood('head',p,.166);bonyHead(.76,true);hair('head',p,10,.51,.13,.063);
    shroud(m,1.10,.24);plate('chest',-.27,.56,.084,.162,.151,.100,.52);plate('chest',-.35,.48,.102,.116,.094,.094,.48);ring('chest',a,-.17,.44,.266,.040,.044,.3);
   }else if(k==='archer'){
    bonyHead(1);boneRibs('chest',.122,5);shroud(elite?0x676a4a:m,.46,.204);
    ell('chest',d,.12,.27,-.225,.065,.219,.076,.16,0,-.31);
    for(let i=0;i<4;i++){const x=.096+i*.023;sweep('chest',bone,[[x,.28,-.26],[x+.023,.58,-.247]],.007,.005);shard('chest',elite?0x697350:p,x+.02,.577,-.251,.018,.05,.008,.37,0,.21);}
    sweep('handL',0x6d4936,[[0,-.57,.016],[-.125,-.356,.015],[-.192,.001,.03],[-.121,.366,.015],[0,.57,.012]],.021,.009);
    sweep('handL',0xb1a288,[[0,-.56,.016],[0,.57,.012]],.004,.004);
    if(elite)for(let i=0;i<5;i++)hem('chest',0x748057,(i-2)*.069,.48-i*.043,.186,.042,.39+i*.023,.021,i+35);
   }else if(k==='fiend'||k==='imp'){
    const little=k==='imp';
    ell('chest',m,0,.309,.027,little?.204:.233,.326,.154,-.18);
    bonyHead(little?1.13:.92);
    for(const s of [-1,1])horn('head',s,little?1:0);
    sweep('chest',d,[[0,.1,-.158],[.049,-.115,-.31],[.198,-.25,-.52],[.346,-.33,-.552],[.394,-.324,-.468]],.038,.004);
    for(const t of ['handL','handR'])claw(t,little?.065:.109);
    if(little){shard('handL',a,0,.021,.084,.043,.063,.041,-.55);shard('handL',0xf6a947,.008,.051,.087,.020,.063,.022,-.60);shard('head',rust,.011,.083,.064,.045,.057,.065);}
    if(elite){shroud(0x7d493e,.70,.241);plate('chest',-.22,.546,.107,.146,.174,.094,.33);}
    else spine('chest',p,[[0,.605,-.139,.081],[0,.483,-.167,.071],[0,.375,-.172,.059]]);
   }else if(k==='caster'||k==='shade'||k==='necro'||k==='cultist'){
    const priest=k==='caster',veil=k==='shade',death=k==='necro';
    hood('head',fabric,veil?.138:.162);if(!veil)bonyHead(.78,death);shroud(death?0x766f58:priest?0x675467:fabric,1.116,.239);
    if(veil){
     for(let i=0;i<5;i++)hem('head',i%2?d:p,(i-2)*.036,.085,.118,.029,i===2?.423:.32,.011,i+82);
     ring('handR',a,.014,-.151,.08,.062,.076,.11);
     sweep('handR',a,[[.012,0,.044],[.01,-.113,.068],[.009,-.19,.071]],.008,.006);
     shard('handR',elite?0x85914f:bone,.015,-.15,.091,.027,.034,.016);
    }else if(death||priest){
     const shaft=[[.021,-.52,.014],[.005,-.091,.01],[-.012,.29,.019],[-.021,.64,.025],[-.019,.932,.031]];
     sweep('handR',0x615447,shaft,.024,.016);
     if(death){
      ring('handR',a,0,.941,.058,.132,.170,.09);
      ell('handR',bone,.006,.949,.09,.034,.049,.032);
      sweep('handR',bone,[[.006,.916,.095],[.01,.794,.085],[.01,.748,.059]],.025,.023);
      for(const s of [-1,1])sweep('handR',bone,[[0,.895,.088],[s*.052,.848,.096],[s*.035,.775,.092]],.016,.008);
      if(elite){for(let i=0;i<6;i++)hem('chest',0x7a8058,(i-3)*.073,.48,.239,.05,.58+(i%3)*.15,.021,i+12);}
     }else{
      boneRibs('chest',.287,7);
      sweep('handR',a,[[-.02,.69,.026],[-.125,.801,.054],[-.102,.923,.046],[.025,1.002,.031],[.14,.923,.059],[.151,.86,.053]],.027,.009);
      for(let i=0;i<5;i++)shard('chest',bone,(i-2)*.075,.52-.024*Math.abs(i-2),.234,.043,.098,.018,-.25,0,.5*(i-2));
     }
    }else{
     shard('handL',0xca7f48,0,.06,.029,.038,.054,.036,-.23);
     shard('handL',0xee9d4a,.015,.088,.045,.020,.044,.016,-.31);
     ring('chest',0x9a7355,.013,.365,.246,.035,.044);
     if(elite) for(let i=0;i<6;i++)hem('chest',0x776759,(i-2.5)*.082,.543,.212,.061,.69-(i%3)*.21,.05,i+9);
    }
   }else{
    const big=k==='brute',heavy=k==='bomber',water=k==='drowned',gh=k==='ghoul';
    bonyHead(big?1.14:gh?.83:.98,true);
    hair('head',water?0x5d6a61:gh?0x7d7166:0x746758,rich?12:8,gh?.73:big?.49:water?.45:.40,.103,.072);
    const width=big?.414:heavy?.364:gh?.234:.257;
    ell('chest',m,0,.318,.027,width,big?.363:.339,big?.227:heavy?.277:.169,.13);
    if(heavy){
     ell('chest',p,0,.252,.158,.337,.289,.242,.17);
     for(let i=0;i<5;i++){const sx=(i-2)*.089;sweep('chest',0x5f5541,[[sx*.27,.454,.213],[sx*.83,.378,.335],[sx,.251,.367],[sx*.72,.15,.344]],.008,.005);}
     bound(.329);ring('chest',0x826d51,-.06,.141,.358,.035,.042,-.27);
    }else if(big){
     bound(.244);shroud(p,.45,.311);
     const pick='handR';sweep(pick,0x584435,[[0,-.39,.032],[.025,-.04,.047],[.04,.21,.028],[.052,.48,.035]],.036,.025);
     ell(pick,0x686058,.018,.463,.03,.225,.129,.147,.13,0,.11);
     shard(pick,0x9f9279,-.161,.483,.034,.064,.093,.109,.02,0,-.30);
    }else if(water){
     shroud(0x5c7368,.64,.208);bound(.18);sweep('head',0x696456,[[-.137,.112,.074],[-.071,.135,.122],[.026,.13,.139],[.118,.118,.089]],.027,.017);
     for(let i=0;i<6;i++)hem('chest',0x627665,(i-2.5)*.088,.498-(i%3)*.102,.161,.046,.56,.08,i+43);
    }else if(gh){
     boneRibs('chest',.187,5);shroud(0x7d7263,.28,.197);
     if(elite){sweep('chest',rust,[[-.202,.451,.153],[-.108,.374,.247],[-.066,.283,.223]],.017,.012);for(let i=0;i<7;i++)hem('chest',0x514239,(i-3)*.076,.48,.238,.068,.88,.091,i+128);}
    }else{shroud(p,.78,.222);bound(.192);}
    if(elite&&!gh){
     for(let i=0;i<(big?5:3);i++)plate('chest',-.31+(i%2)*.029,.548-i*.078,.077+i*.047,.136,.102,.107,.53);
     ring('chest',rust,-.178,.355,.240,.038,.045,-.21);
     if(water)sweep('chest',0x934e39,[[-.213,.495,.177],[-.05,.416,.236],[.041,.348,.22]],.013,.009);
    }
    if(!k.match(/archer|wraith|golem|treant/)&&k!=='caster'){for(const t of ['handL','handR'])claw(t,gh?.155:water?.092:big?.054:.095);}
   }
   if(!['wraith','caster','necro','cultist','shade'].includes(k)){
    const bony=k==='archer', long=k==='ghoul';
    const bulky=k==='brute'||k==='bomber';
    for(const [s,t] of [[-1,'armL'],[1,'armR']]){
     const clr=bony?bone:k==='drowned'?0x738177:p;
     const width=bulky?.105:long?.065:.048;
     sweep(t,clr,[[s*.012,.006,0],[s*.039,-.14,.02],[s*.064,-.26,.023],[s*.024,-.40,.036],[s*.012,-.58,.05]],width,width*.54);
     if(bony){for(let i=0;i<3;i++)hem(t,elite?0x606a48:m,s*i*.018,-.142+i*.075,.056,.039,.233,.052,i+51);}
     if(bulky||k==='zombie'||k==='drowned'){for(let i=0;i<4;i++)hem(t,fabric,(i-1.5)*.06,-.095+i*.022,.084,.06,.32,.066,18+i);}
     if(k==='ghoul')sweep(t,0x8a7866,[[s*.032,-.149,.037],[s*.072,-.321,.031],[s*.031,-.490,.048]],.024,.010);
    }
    for(const [s,t] of [[-1,'legL'],[1,'legR']]){
     if(bony){sweep(t,bone,[[0,.01,.001],[s*.018,-.17,.023],[s*.033,-.31,.056],[s*.019,-.56,.034]],.031,.023);hem(t,fabric,s*.037,-.011,.061,.085,.35,.035,s+6);}
     else sweep(t,d,[[0,.011,.002],[s*.021,-.171,.033],[s*.014,-.336,.007],[s*.019,-.568,.058]],bulky?.106:.068,bulky?.071:.045);
     ell(t,bony?bone:k==='drowned'?m:d,s*.012,-.57,.075,bulky?.111:.076,.040,bulky?.144:.106);
    }
   }else if(k!=='wraith'){
    for(const t of ['armL','armR'])sweep(t,m,[[0,.01,.003],[.015,-.184,.02],[.031,-.378,.028],[.012,-.57,.053]],.054,.035);
    for(const t of ['handL','handR'])ell(t,p,.005,-.039,.026,.047,.058,.037);
   }
  }
  const ready=new Map();
  for(const [name,o] of parts){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(o.c,3));g.computeVertexNormals();g.computeBoundingSphere();ready.set(name,g);}
  return ready;
 }
 function apply(r,id){
  if(!r||r.look630||!ids.includes(id))return false;
  const elite=id.startsWith('v_'),base=id.replace(/^v_/,''),rich=typeof HIGH==='undefined'||HIGH,beast=Array.isArray(r.legs4);
  if(!r.head||!r.hips||(!beast&&(!r.armL||!r.armR)))return false;
  const key=id+(rich?':hi':':lo')+(beast?':b':':h');
  if(!geoCache.has(key))geoCache.set(key,scheme(base,elite,rich,beast));
  const cached=geoCache.get(key),glaze=base==='wraith';
  const pivots=Object.assign({hips:r.hips,chest:r.chest,head:r.head,armL:r.armL,armR:r.armR,handL:r.handL,handR:r.handR,legL:r.legL,legR:r.legR,tail:r.tail},Object.fromEntries((r.legs4||[]).map((g,i)=>['leg'+i,g])));
  // Full engine skin batching may have promoted old meshes above the rigid surfaces.
  if(r.sk17&&typeof unsk17==='function')unsk17(r);
  // Preserve existing multi-joint leg/tail/jaw surfaces rather than converting the
  // articulated animal motion back to wooden one-link legs. Also preserve its muzzle underside.
  const retain=new Set(r.q12?[...(r.legs4||[]),...(r.tail12||[]),r.jaw12].filter(Boolean):[]);
  for(const k of ['L','R'])for(const [joint,limb] of [['elbow','arm'],['knee','leg']])if(r[joint+k]&&r[limb+k])retain.add(r[limb+k]);
  const walker=o=>{if(retain.has(o))return;if(o.isMesh){o.visible=false;return;}for(const child of o.children)walker(child);};
  if(r.body)for(const item of r.body.children)walker(item);
  if(r.weapon)r.weapon.visible=false;
  let shown=0;
  for(const [name,g] of cached){
   const pivot=pivots[name];if(!pivot)continue;
   if(r.q12&&(/^leg\d$/.test(name)||name==='tail'))continue;
   const joint=name.match(/^(arm|leg)([LR])$/);if(joint&&r[(joint[1]==='arm'?'elbow':'knee')+joint[2]])continue;
   const o=new THREE.Mesh(g,mat(glaze&&name!=='head'));o.name='bestiar-a:'+id+':'+name;o.castShadow=!glaze;o.receiveShadow=true;o.userData.bestiar630=id;pivot.add(o);shown++;
  }
  if(!shown)return false;
  r.look630=id;r.bestiarATake=shown;return true;
 }
 return {ids,apply};
})();
/* Bestiyar 4–6: saray, bataklık, orman ve döküm foliosunun ayırt edici silüetleri. */
const BESTIARY_REGULAR_B=(()=>{
 const base=['gravedog','knight','crawler','siren','leech','eel','dryad','stag','spore','huntress','smelter','slag','forgeghost','magmaw','inquis','gargoyle','flagell','choir'];
 const ids=base.flatMap(k=>[k,'v_'+k]),cache=new Map(), done=new WeakSet();
 const rock=new THREE.IcosahedronGeometry(1,1),low=new THREE.IcosahedronGeometry(1,0);
 const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.91,side:THREE.DoubleSide});
 const ember=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.81,emissive:0x4e1d09,emissiveIntensity:.23,side:THREE.DoubleSide});
 function make(r,id){
  const k=id.replace(/^v_/,''),v=id.startsWith('v_'),parts={};
  const stack=(g,e=false)=>{const key=g+(e?':fire':'');return parts[key]??=( {g,e,p:[],c:[]} );};
  const tint=c=>new THREE.Color(c).convertSRGBToLinear();
  function add(g,geo,x,y,z,sx,sy,sz,c,rz=0,rx=0,e=false){
   const a=geo.attributes.position,i=geo.index,b=stack(g,e),col=tint(c),p=new THREE.Vector3();
   const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,0,rz)),new THREE.Vector3(sx,sy,sz));
   for(let j=0;j<(i?i.count:a.count);j++){p.fromBufferAttribute(a,i?i.getX(j):j).applyMatrix4(m);const f=.92+.13*Math.sin(p.x*47+p.z*61+p.y*27);b.p.push(p.x,p.y,p.z);b.c.push(col.r*f,col.g*f,col.b*f);}
  }
  const lump=(g,x,y,z,sx,sy,sz,c,rz=0,rx=0,e=false)=>add(g,rock,x,y,z,sx,sy,sz,c,rz,rx,e);
  const nub=(g,x,y,z,sx,sy,sz,c,rz=0,rx=0,e=false)=>add(g,low,x,y,z,sx,sy,sz,c,rz,rx,e);
  const line=(g,c,pts,w,e=false)=>{
   const a=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(a=>new THREE.Vector3(...a))),Math.min(16,pts.length*2),w,4,false);
   add(g,a,0,0,0,1,1,1,c,0,0,e);a.dispose();
  };
  const leaf=(g,c,pts)=>{
   const a=new THREE.BufferGeometry(),b=[];
   for(let i=1;i<pts.length-1;i++)b.push(...pts[0],...pts[i],...pts[i+1]);
   a.setAttribute('position',new THREE.Float32BufferAttribute(b,3));
   add(g,a,0,0,0,1,1,1,c);a.dispose();
  };
  const rag=(g,c,x,y,z,l,w,bend,seed)=>{
   for(let i=0;i<5;i++){const p=t=>[x+bend*t+.045*Math.sin(t*6+seed),y-l*t,z+.073*Math.sin(t*4+seed),w*(1-.83*t)];let a=p(i/5),b=p((i+1)/5);
    leaf(g,c,[[a[0]-a[3],a[1],a[2]],a.slice(0,3),[a[0]+a[3],a[1],a[2]],[b[0]+b[3],b[1],b[2]],b.slice(0,3),[b[0]-b[3],b[1],b[2]]]);
   }
  };
  const bark=v?0x675041:0x514332, bone=v?0xb5a387:0xbeb49a, moss=v?0x745c35:0x66674c, iron=v?0x573d36:0x66615b, ragc=v?0x593931:0x4b4942, shale=v?0x4c3834:0x353437, ash=v?0xb6a894:0xaaa18f, heat=v?0xf79550:0xc3612b;
  if(['gravedog','crawler','eel','stag','slag'].includes(k)){
   const trunk='hips',hd='head',tail='tail';
   if(k==='eel'){
    const col=v?0x4b4138:0x20424b, rim=v?0x9e4726:0x538896;
    const cp=t=>[.22*Math.sin(t*6),.68-.12*t+.16*Math.sin(t*3),.55-1.3*t];
    for(let i=0;i<12;i++){let t=i/12,[x,y,z]=cp(t);lump(trunk,x,y,z,.134-.067*t,.17-.101*t,.20,col,i*.12);
     for(const s of [-1,1])line(trunk,bone,[[x,y+.11,z],[x+s*.12,y+.045,z+.08],[x+s*.09,y-.09,z+.09]],.012);
     nub(trunk,rim,x,y+.14,z,.06,.046,.05,0,0,v);
    }
    line(tail,col,[[0,0,.11],[.13,.04,-.21],[.24,.08,-.35],[.12,.04,-.52]],.07);
    lump(hd,bone,0,.024,.18,.15,.091,.29);lump(hd,col,0,-.079,.20,.141,.04,.23);
    for(const s of [-1,1])for(let j=0;j<5;j++)nub(hd,bone,s*.09,-.014,j*.06+.09,.015,.039,.017,s*.33);
   }else if(k==='slag'){
    for(let j=0;j<6;j++){let t=j/5;for(const s of [-1,1]){
     lump(trunk,s*(.102+.025*Math.sin(t*3)),.69+.06*Math.sin(t*3),-.46+j*.15,.216,.103,.168,shale,s*.4,-.22);
     line(trunk,heat,[[0,.755,-.50+j*.146],[s*.16,.76,-.53+j*.146],[s*.255,.70,-.46+j*.146]],.009,true);
     if(v)rag(trunk,0x653929,s*.25,.73,-.4+j*.14,.31,.073,s*.045,j+s);
    }}
    lump(hd,shale,0,-.011,.15,.18,.15,.20);for(const s of [-1,1])line(hd,iron,[[s*.11,-.035,.21],[s*.22,-.089,.27],[s*.15,-.11,.39]],.034);
   }else{
    const deer=k==='stag', dog=k==='gravedog', zoff=dog?.06:k==='crawler'?-.05:0;
    if(deer){lump(trunk,bark,0,.66,-.04,.241,.227,.48);line(trunk,bark,[[0,.67,.18],[0,.90,.26],[0,1.05,.47]],.13);}
    else line(trunk,bone,[[0,.62,-.50],[0,.84,zoff-.24],[0,.82,zoff+.17],[0,.68,zoff+.45]],.056);
    for(let j=0;j<8;j++){
     const z=zoff-.42+j*.108, x=.14+.043*Math.sin(j*.5);
     for(const s of [-1,1]){
      if(!deer)line(trunk,bone,[[0,.81,z],[s*x,.75,z+.024],[s*(x+.041),.565,z+.06],[s*.064,.465,z+.07]],dog?.024:.024);
      if(deer&&j%2===0||v&&j%2!==0)rag(trunk,deer?(j%3===0&&v?0x674035:moss):iron,s*.17,.80,z,.27+(j%3)*.078,.064,s*.09,j);
     }
     if(!deer){nub(trunk,bone,0,.843,z,.053,dog?.081:.135,.039,0,-.34);if(v&&j>1)lump(trunk,iron,0,.86,z,.146,.055,.07,0,-.35);}
    }
    lump(hd,deer?bark:bone,0,.016,.14,deer?.098:.133,.124,.224);
    lump(hd,deer?moss:bone,0,-.074,.274,.088,.052,.164);
    for(const s of [-1,1]){
     nub(hd,0x261c19,s*.086,.025,.21,.039,.024,.04);
     nub(hd,deer?0x81905f:dog?0xe3a568:0x5a9a87,s*.102,.026,.236,dog?.024:.012,dog?.016:.009,.022);
     if(dog){
      line(hd,0xb59d7c,[[s*.081,.089,.055],[s*.136,.16,.021],[s*.164,.224,-.038]],.027);
      line(hd,bone,[[s*.115,.010,.17],[s*.133,-.051,.217],[s*.092,-.066,.30]],.020);
     }
     if(deer){
      line(hd,bone,[[s*.074,.059,.02],[s*.139,.191,-.012],[s*.31,.33,-.044],[s*.51,.44,-.10]],.019);
      for(let j=0;j<4;j++){let x=s*(.16+j*.086),y=.23+j*.043;line(hd,bone,[[x,y,-.05],[x+s*.014,y+.098,-.07],[x+s*.065,y+.163,-.05]],.008);if(v)rag(hd,0x6f382b,x,y,-.069,.20,.031,s*.07,j);}
     }
     else for(let j=0;j<4;j++)nub(hd,bone,s*.067,-.040,.24+j*.041,.010,.025,.010,s*.25);
    }
    line(tail,deer?bark:bone,[[0,0,.07],[.029,-.04,-.18],[.12,-.13,-.31],[.20,-.12,-.44]],.035);
   }
   for(let j=0;j<4;j++){
    const q='legs4.'+j,t=k==='stag'?.062:k==='slag'?.044:.053, col=k==='slag'?shale:k==='stag'?bark:bone;
    if(k==='eel')continue;
    line(q,col,[[0,.013,0],[.016,-.20,.033],[.034,-.34,-.047],[.016,-.49,.045]],t);
    for(let n=0;n<3;n++)nub(q,col,(n-1)*.037,-.48,.077,.026,.026,.058,n*.15);
   }
   return parts;
  }
  const bat=k==='gargoyle', lava=k==='magmaw',a=k==='knight',s=k==='siren',l=k==='leech',d=k==='dryad',m=k==='spore',h=k==='huntress',sm=k==='smelter',fg=k==='forgeghost',inq=k==='inquis',f=k==='flagell',ch=k==='choir';
  const c0=l?(v?0x505536:0x4d4541):d?bark:m?0x63523a:lava||bat?shale:inq||ch?ash:fg?iron:f?0x4a3b4e:sm?0x544337:ragc;
  const c1=l?moss:d?moss:m?0x947c4d:lava?heat:a||bat||fg?iron:h?moss:inq?0xac9370:f?0x635064:ash;
  lump('chest',0,.29,-.01,a?.236:lava||bat?.405:.241,.314,l?.246:.163,c0);
  lump('hips',0,-.064,0,.202,.141,.136,c0);
  if(l||m||lava)lump('chest',0,.19,.081,lava?.30:.241,.21,.19,c1);
  if(!lava&&!l&&!ch)lump('head',0,.013,.085,.113,.154,.111,s||d?0x978c7c:bone);
  if(lava||l){
   const rad=lava?.153:.102,col=lava?0x473c35:0x664a3a;
   lump('head',0,.04,.041,rad*1.47,rad*1.58,rad*.92,col);
   lump('head',0,.027,.14,rad*.9,rad*.86,.077,0x24191a);
   for(let i=0;i<20;i++){const t=i*Math.PI/10;
    nub('head',col,Math.cos(t)*rad,.025+Math.sin(t)*rad,.199,.037,.042,.055,t);
    if(i%2===0)nub('head',lava?heat:bone,Math.cos(t)*rad*.76,.025+Math.sin(t)*rad*.76,.201,.018,.022,.02,t,0,lava);
   }
   if(lava)lump('head',0,.029,.180,.064,.057,.023,heat,0,0,true);
  }
  if(a||sm){
   lump('head',0,.03,.084,.145,.16,.11,iron,0,.12);
   for(let i=-2;i<=2;i++)nub('head',0x28221f,i*.033,.002,.179,.009,.058,.012);
   if(a)leaf('head',iron,[[-.142,.07,.174],[0,.235,.075],[.123,.077,.171],[0,.022,.221]]);
  }
  if(bat){for(const x of [-1,1]){
   line('head',iron,[[x*.075,.066,.02],[x*.14,.17,.072],[x*.15,.235,.131]],.035);
   for(let i=0;i<4;i++)leaf('chest',iron,[[x*.19,.37,-.02],[x*(.48+i*.09),.77-i*.045,-.23],[x*(.74+i*.03),.33-i*.046,-.31],[x*.19,.19,-.071]]);
  }}
  if(s||d||a||h||inq||f||ch){
   for(let j=0;j<(ch?14:10);j++){const t=j*Math.PI*.2,x=Math.sin(t)*.18,z=-.06+Math.cos(t)*.15;
    if(j>=1&&j<=4)rag('chest',j%3?c0:c1,x,.54,z,.91+(j%3)*.13,.098,x*.71,j);
    if(s||d||ch||h||inq||f)rag('head',j%3?c1:c0,x*.79,.158,z,.42+(j%3)*.17,.05,x*.72,j);
   }
  }
  if(d||m||h||sm||fg||inq||f||ch||lava||a||bat){
   for(const x of [-1,1])for(let j=0;j<4;j++){
    const xx=x*(.17+j*.046),y=.47+j*.025;
    if(d||h||f||ch)line('chest',j%2?c1:bark,[[xx,y,.08],[xx+x*.09,y+.056,-.027],[xx+x*.16,y+.093,-.125]],.018);
    else lump('chest',xx,y,.002-j*.022,lava?.17:.115,.051,.12,j%3===0?c1:c0,x*(.09+j*.09),.22);
   }
  }
  if(m){
   lump('head',0,.154,.043,.255,.096,.217,c1,0,-.22);lump('head',.136,.184,-.065,.104,.062,.100,0xaa9561);
   for(let j=0;j<(v?19:12);j++){const x=.25*Math.sin(j*3.7),z=.13*Math.cos(j*3.7);lump('chest',x,.40+(j%5)*.04,z,.038+(j%4)*.012,.039,.045,j%3?0xa48c4c:0x8d7439);}
  }
  if(inq){for(let i=0;i<12;i++){const t=i*6.283/12;line('head',0xb39761,[[Math.cos(t)*.12,.078+Math.sin(t)*.12,.145],[Math.cos(t)*.222,.078+Math.sin(t)*.23,.118]],.010);}
   const x='handL';line(x,0x72583c,[[0,-.22,0],[0,.12,.018],[.02,.36,0]],.016);lump(x,0xa78a4d,0,-.26,0,.068,.097,.067);}
  if(f){for(let j=0;j<5;j++){const x=j*.032-.068;line('handR',0x77634c,[[0,.024,0],[x,-.08,.07],[x*1.75,-.23,.03],[x*2,-.46,-.02]],.009);}}
  if(fg){
   for(let j=0;j<8;j++){const dir=(j%2)*2-1;line('chest',heat,[[dir*.10,.02,-.13],[dir*.28,.22,-.17+j*.04],[dir*.32,.47,.023],[dir*.24,.61+j*.072,.02]],.013,true);}
   lump('chest',0,.52,.15,.176,.045,.137,iron);
  }
  if(v)for(const x of [-1,1]){
   const g=x>0?'armR':'armL';lump(g,0,-.13,0,.107,.123,.117,c1,x*.26);
   rag(g,f||sm||l||m?moss:ragc,0,-.08,-.039,.36,.084,x*.092,x);
   if(lava||fg)line(g,heat,[[0,-.03,.11],[x*.068,-.21,.107],[0,-.40,.08]],.01,true);
  }
  for(const [i,g] of ['armR','armL'].entries()){
   const r0=l||lava||bat||sm?.15:.079, len=l||lava||bat||sm?.80:.57,col=a?iron:d?bark:c0;
   line(g,col,[[0,-.02,0],[0,-.22,-.017],[.023,-len*.69,.018],[.005,-len,.012]],r0);
   if(fg||ch||inq||f||d||s||h)rag(g,c1,0,.019,-.011,ch?.78:.58,.081,(i?-.14:.15),i+4);
   if(lava||bat||l||sm)for(let j=0;j<4;j++)line(g,c1,[[(j-1.5)*.061,-len*.84,.034],[(j-1.5)*.077,-len-.04,.082],[(j-1.5)*.083,-len-.08,.15]],.028);
  }
  for(const g of ['legL','legR']){
   if(!r[g])continue;
   line(g,c0,[[0,-.027,0],[0,-.24,.031],[.020,-.44,-.015],[0,-.57,0]],a?.092:.105);
   lump(g,c1,0,-.565,.046,.096,.066,.134);
  }
  return parts;
 }
 function collect(r,id){
  if(cache.has(id))return cache.get(id);
  const typed={};for(const [key,b] of Object.entries(make(r,id))){
   if(!b.p.length)continue;
   const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));geo.computeVertexNormals();geo.computeBoundingSphere();
   typed[key]={geo,g:b.g,e:b.e};
  }
  cache.set(id,typed);return typed;
 }
 function apply(r,id){
  if(!r||!ids.includes(id)||done.has(r)||r.gm||!r.chest||!r.hips||!r.head)return false;
  const get=k=>k.startsWith('legs4.')?r.legs4?.[+k.slice(6)]:r[k];
  const data=collect(r,id),hideKeys=new Set(Object.values(data).map(b=>b.g));
  if(id.endsWith('eel'))r.legs4?.forEach((_,i)=>hideKeys.add('legs4.'+i));
  for(const key of hideKeys){const o=get(key);o?.children.forEach(c=>{if(c.isMesh&&!c.userData.own)c.visible=false;});}
  for(const b of Object.values(data)){const g=get(b.g);if(!g)continue;const o=new THREE.Mesh(b.geo,b.e?ember:mat);o.userData.bestiaryB=true;g.add(o);}
  done.add(r);return true;
 }
 return {ids,apply};
})();
/* Bestiyar 7–8 · özgün portre silüetleri, yerel hareket mafsallarıyla. */
const BESTIARY_REGULAR_C=(()=>{
 const V=(x,y,z)=>new THREE.Vector3(x,y,z);
 const mat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.88,vertexColors:true,side:THREE.DoubleSide});
 const veil=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.95,vertexColors:true,transparent:true,opacity:.42,depthWrite:false,side:THREE.DoubleSide});
 const G={egg:new THREE.IcosahedronGeometry(1,1),facet:new THREE.IcosahedronGeometry(1,0),box:new THREE.BoxGeometry(2,2,2)};
 const bone=0xa7987d, black=0x242221, bark=0x524537, iron=0x46413c, rust=0x81523a, ash=0x786f63, coal=0x372b27, fire=0xb7602f, frost=0x8ea8ad, blood=0x622a28;
 const recipes={}, cache=new Map(), state=new WeakMap();
 function scene(r,id){
  const groups={c:r.chest,h:r.head,p:r.hips,a:r.armL,b:r.armR,l:r.handL,j:r.handR,f:r.legL,g:r.legR,t:r.tail};
  if(r.legs4)r.legs4.forEach((v,i)=>groups['q'+i]=v);
  const b=new Map();
  function add(k,g,c,loc=[0,0,0],size=[1,1,1],e=[0,0,0],t=false,seed=0){
   const p=groups[k];if(!p)return;
   const key=k+':'+(+t), dst=b.get(key)||{k,t,xyz:[],cl:[]}; b.set(key,dst);
   const src=g.attributes.position, ii=g.index, n=ii?ii.count:src.count, color=new THREE.Color(c).convertSRGBToLinear();
   const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(...e)),m=new THREE.Matrix4().compose(V(...loc),q,V(...size)),a=V(0,0,0);
   for(let i=0;i<n;i++){a.fromBufferAttribute(src,ii?ii.getX(i):i).applyMatrix4(m);const shade=.89+.09*Math.sin(a.x*66+a.y*39+a.z*45+seed)+.03*Math.cos(a.y*100+a.z*129);dst.xyz.push(a.x,a.y,a.z);dst.cl.push(color.r*shade,color.g*shade,color.b*shade);}
  }
  const o=(k,c,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,shape='egg',t=false)=>add(k,G[shape],c,[x,y,z],[sx,sy,sz],[rx,ry,rz],t);
  function cord(k,c,pts,rad=.014,n=9){const a=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v=>V(...v))),n,rad,5,false);add(k,a,c);a.dispose();}
  function hoop(k,c,x,y,z,R,th,rx=0,ry=0,rz=0){const a=new THREE.TorusGeometry(R,th,5,12);add(k,a,c,[x,y,z],[1,1,1],[rx,ry,rz]);a.dispose();}
  function sheet(k,c,A,B,C,D,fold=.065,t=false,fray=1) {
   const out=[], p=[], rows=10, cols=7;
   for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){const v=i/rows,u=j/cols,x=(1-u)*(1-v),y=u*(1-v),z=(1-u)*v,w=u*v;
    p.push([A[0]*x+B[0]*y+C[0]*z+D[0]*w,A[1]*x+B[1]*y+C[1]*z+D[1]*w+fray*.048*v**6*Math.sin(j*4.17),A[2]*x+B[2]*y+C[2]*z+D[2]*w+fold*Math.sin(u*19+v*4)*Math.sin(v*2.5+.32)+fray*.024*Math.sin(i*1.42+j*.88)*v]);}
   for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const k=i*(cols+1)+j;out.push(...p[k],...p[k+1],...p[k+cols+1],...p[k+1],...p[k+cols+2],...p[k+cols+1]);}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(out,3));add(k,g,c,[0,0,0],[1,1,1],[0,0,0],t);g.dispose();
  }
  function cloak(colors,length=1.08,spread=.31,trans=false){
   for(let i=0;i<8;i++){let a=i*Math.PI/4+.29,q=a+.93, d=(x,y,z)=>[Math.cos(x)*z,y,Math.sin(x)*z];
    sheet('c',colors[i%colors.length],d(a,.64,.22),d(q,.61,.22),d(a-.15,.60-length-(i%3)*.08,spread+(i%3)*.02),d(q+.08,.59-length,spread),.067,trans,1.6);}
   for(const k of ['a','b'])sheet(k,colors[k==='b'?1:0]||colors[0],[-.09,.04,-.06],[.09,.025,.09],[-.16,-.54,-.03],[.13,-.64,.13],.053,trans,1.1);
  }
  function face(c=bone,hood=black){
   o('h',hood,0,.04,-.044,.168,.19,.17);o('h',black,0,-.009,.101,.123,.138,.064);
   o('h',c,0,.003,.147,.103,.117,.042);o('h',c,0,-.094,.154,.067,.051,.043);
   for(const s of [-1,1]){o('h',black,s*.041,.013,.182,.028,.018,.013);o('h',c,s*.073,-.025,.165,.023,.033,.027,0,0,s*.25);}
  }
  function ribs(c=bone){
   for(let i=0;i<5;i++)for(const s of [-1,1]){let y=.48-i*.066,q=.171-i*.01;cord('c',c,[[0,y-.024,.22],[s*q*.63,y,.267],[s*q,y+.025,.197],[s*(q+.025),y+.039,.10]],.012,7);}
   cord('c',c,[[0,.05,.19],[0,.30,.24],[0,.50,.21]],.014,7);
  }
  function armor(c=iron,trim=ash,n=4){ 
   for(let i=0;i<n;i++){const y=.52-i*.093;for(const s of [-1,1])o('c',i%2?c:trim,s*.105,y,.17,.132,.067,.071,-.29,0,s*.28,'facet');}
   for(const k of ['a','b']){o(k,c,0,-.078,0,.129,.14,.145,0,0,k==='a'?.16:-.16,'facet');o(k,trim,0,-.36,.035,.083,.188,.085,.08,0,0,'facet');}
   for(const k of ['f','g']){o(k,c,0,-.34,.035,.11,.249,.124,-.07,0,0,'facet');o(k,trim,0,-.56,.071,.102,.064,.14,0,0,0,'facet');}
  }
  function limbs(c=ash){ 
   for(const k of ['a','b']){o(k,c,0,-.14,0,.083,.18,.092);o(k,c,0,-.42,.007,.063,.18,.065);for(let x=-1;x<=1;x++)cord(k,c,[[x*.03,-.52,.026],[x*.033,-.60,.05],[x*.041,-.67,.066]],.010,5);}
   for(const k of ['f','g']){o(k,c,0,-.14,0,.08,.174,.085);o(k,c,0,-.385,.017,.065,.166,.063);o(k,c,0,-.559,.071,.08,.052,.127);}
  }
  function wings(c,inset){
   for(const s of [-1,1]){
    const p=[s*.19,.49,-.10],q=[s*.43,1.00,-.22],w=[s*.73,.81,-.27],e=[s*.83,.48,-.19];
    sheet('c',c,p,q,[s*.32,.24,-.21],w,.05);
    sheet('c',inset,q,w,[s*.36,.28,-.25],e,.039);
    cord('c',c,[p,q,w,e],.025,11);
    for(let i=0;i<4;i++)sheet('c',i%2?c:inset,[s*(.32+.11*i),.67+.06*i,-.24],[s*(.45+.10*i),.73+.032*i,-.24],[s*(.42+.095*i),.28-.038*i,-.26],[s*(.52+.10*i),.15+.065*i,-.24],.022,false,2.2);
   }
  }
  function staff(c=bark,end=bone){cord('j',c,[[.02,-.26,0],[-.025,.19,.01],[.014,.56,-.021],[.029,.82,0]],.024,13);o('j',end,.026,.82,0,.078,.106,.06,.1,0,.2,'facet');}
  function beast(c,accent,mode){
   const q=groups.q0;
   if(q){
    o('p',c,0,.61,-.015,.255,.235,.50,-.06);o('p',accent,0,.742,.17,.249,.165,.319,-.03);o('p',c,0,.70,-.32,.202,.184,.25);
    for(let i=0;i<4;i++){const k='q'+i;o(k,c,0,-.183,0,.072,.215,.08,.11);o(k,accent,0,-.397,.027,.059,.125,.064,-.16);o(k,c,0,-.477,.086,.081,.049,.111);}
    o('h',c,0,.019,.08,.183,.148,.201);o('h',accent,0,-.037,.310,.127,.089,.163);
    for(const s of [-1,1]){o('h',c,s*.132,.155,.031,.054,.116,.043,-.31,0,-s*.27,'facet');o('h',mode==='lava'?fire:mode==='shadow'?0xaeafb9:black,s*.098,.055,.244,.036,.023,.024);}
    cord('t',c,[[0,0,0],[0,-.033,-.20],[.055,-.13,-.32],[.09,-.14,-.42]],.052,10);
    for(let i=0;i<6;i++){const z=.38-i*.14,y=.817+Math.sin(i/5*Math.PI)*.088;
      if(mode==='bones'){for(const s of [-1,1])cord('p',accent,[[0,y,z],[s*.184,y-.035,z],[s*.226,y-.151,z-.014],[s*.13,y-.28,z-.054]],.021,8);}
      else if(mode==='plague'){o('p',accent,Math.sin(i*3)*.13,y-.007,z,.089,.100,.101,.2,0,i*.6,'facet');}
      else if(mode==='lava'){cord('p',fire,[[.118,y-.022,z],[.046,y+.012,z-.048],[-.034,y+.004,z+.04],[-.14,y-.023,z-.05]],.014,7);o('p',accent,0,y,z,.11,.12,.108,0,i*.24,.28,'facet');}
      else if(mode==='shadow')sheet('p',accent,[-.075,y-.04,z],[.081,y-.01,z],[.07,y+.12,z-.20],[-.035,y+.083,z-.27],.024);
    }
   }else{limbs(c);o('c',c,0,.34,0,.23,.32,.20);face(accent,c);if(mode==='bones')ribs(accent);}
  }
  const H={o,cord,hoop,sheet,cloak,face,ribs,armor,limbs,wings,staff,beast,groups};
  recipes[id](H);
  return [...b.values()].map(e=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(e.xyz,3));g.setAttribute('color',new THREE.Float32BufferAttribute(e.cl,3));g.computeVertexNormals();g.computeBoundingSphere();return [e.k,g,e.t];});
 }
 recipes.angel=({armor,wings,face,cloak,o,cord})=>{armor(iron,ash);face(bone,coal);cloak([coal,0x503326],.76,.32);wings(black,ash);o('h',rust,0,.15,-.044,.158,.088,.122,0,0,0,'facet');cord('j',bone,[[0,-.05,0],[0,.33,.02],[.009,.63,.025],[.007,.97,.04]],.031,8);};
 recipes.v_angel=({armor,wings,face,cloak,o,hoop})=>{armor(0x665546,rust,5);face(bone,black);cloak([coal,0x5d3d33],.85,.37);wings(coal,0x6c5f55);hoop('h',rust,0,.18,.017,.164,.023);for(const s of [-1,1])o('h',rust,s*.105,.19,.045,.059,.105,.048,0,0,s*.28,'facet');};
 recipes.goblin=({o,limbs,cord})=>{limbs(0x72674b);o('c',0x463a2e,0,.325,-.12,.272,.222,.199,.4);o('c',bark,0,.375,-.27,.228,.274,.187,-.27);o('h',0x76694f,0,-.043,.106,.136,.106,.132);o('h',0x867356,0,-.04,.239,.048,.061,.092,.32);for(const s of [-1,1]){o('h',ash,s*.143,.006,.089,.113,.041,.039,0,0,s*.39,'facet');cord('c',bone,[[s*.147,.53,-.23],[s*.17,.31,.13],[s*.105,.12,.177]],.011,7);}};
 recipes.mimic=({o,cord})=>{o('c',bark,0,.245,0,.322,.238,.235,0,0,0,'box');o('c',0x59402d,0,.583,-.068,.324,.108,.242,-.46,0,0,'box');o('c',black,0,.431,.006,.302,.09,.228,0,0,0,'box');for(const s of [-1,1]){o('c',iron,s*.228,.239,.239,.026,.244,.018,0,0,0,'box');cord('c',rust,[[s*.228,.39,.198],[s*.229,.469,.191],[s*.226,.626,.135]],.018,6);}for(let i=0;i<8;i++){const x=-.265+i*.076;for(const s of [-1,1])o('c',bone,x,.452+s*.049,.237,.022,.056,.016,s*.13,0,0,'facet');}};
 recipes.ghoul12=({limbs,face,cloak,cord})=>{limbs(ash);face(0x877663,bark);cloak([0x55493e,0x655446,bark],.85,.34);for(let i=0;i<3;i++)cord('b',bone,[[i*.035-.04,-.54,.06],[i*.039-.041,-.65,.115],[i*.041-.045,-.70,.111]],.013,6);};
 recipes.bloat12=({o,limbs,face,cord})=>{limbs(0x756d50);face(0x776550,bark);o('c',0x5a5040,0,.195,.082,.336,.36,.319,.26);for(let i=0;i<6;i++){const a=.7*i;o('c',0x74654d,Math.sin(a)*.23,.24+i*.05,.21+.07*Math.cos(a),.08,.043,.071,0,0,a*.25,'facet');}cord('c',bone,[[-.244,.41,.16],[-.171,.19,.30],[-.03,.05,.25],[.15,.14,.22]],.015,11);};
 recipes.serpent12=({o,cord,groups})=>{const k=groups.q0?'p':'c';o(k,0x534337,0,.42,.015,.183,.12,.245,.2);for(let i=0;i<7;i++){const a=i*.79,x=Math.sin(a)*.21,z=Math.cos(a)*.16-i*.045;o(k,i%2?bark:ash,x,.49+i*.019,z,.125,.105,.138,0,-a,.12,'facet');}const h='h';o(h,ash,0,.092,.095,.138,.089,.198,-.29);o(h,coal,0,.009,.29,.117,.040,.121,.2);cord(h,bone,[[-.068,.011,.232],[-.064,-.048,.304],[-.055,-.012,.33]],.009,5);};
 recipes.glass12=({face,cloak,sheet})=>{face(0xa5b9b6,frost);cloak([0xb7cccd,0x789a9d,0xc5d3ce],1.12,.39,true);for(const s of [-1,1])sheet('h',0xc3d7d7,[s*.05,.173,-.01],[s*.139,.132,.09],[s*.24,-.50,-.24],[s*.12,-.57,-.14],.044,true,2);};
 recipes.helmskel12=({face,limbs,ribs,armor,o,cord})=>{limbs(bone);face(bone,iron);ribs();armor(bark,rust,2);o('h',ash,0,.116,-.015,.164,.093,.157);cord('l',bark,[[0,-.35,.03],[.15,-.22,.06],[.20,.02,.0],[.135,.26,-.03],[0,.39,.06]],.025,14);cord('l',bone,[[0,-.35,.03],[.005,.0,.045],[0,.39,.06]],.006,6);};
 recipes.lavahound12=({beast})=>beast(0x513731,0x98603d,'lava');
 recipes.horned12=({face,cloak,ribs,staff,cord})=>{face(ash,coal);cloak([0x452622,0x743b30,bark],1.13,.41);ribs(bone);for(const s of [-1,1])cord('h',bone,[[s*.077,.093,0],[s*.165,.183,.025],[s*.229,.128,.081],[s*.228,.02,.091]],.026,11);staff(coal,0x764131);};
 recipes.bonebeast12=({beast})=>beast(0x6a5b4c,bone,'bones');
 recipes.shadowolf12=({beast})=>beast(0x414451,0x82818a,'shadow');
 recipes.rustknight12=({face,armor,cloak,o,cord})=>{armor(0x5a4437,0x936546,6);face(ashes631(),iron);cloak([coal,bark,0x5d3b35],.78,.34);o('h',rust,0,.088,.134,.129,.115,.063,0,0,0,'facet');cord('j',ash,[[0,-.14,.04],[.024,.22,.039],[.061,.52,.045],[.095,.87,.056]],.034,8);cord('j',bark,[[-.118,.145,.02],[0,.122,.037],[.14,.148,.052]],.032,6);};
 function ashes631(){return 0x76665a;}
 recipes.plague12=({beast})=>beast(0x4b4638,0x6e6746,'plague');
 recipes.whiteroot12=({cord,o,face})=>{face(0x928f78,bark);for(let i=0;i<11;i++){const a=i*2.399;let x=Math.cos(a),z=Math.sin(a);cord('c',i%2?bone:ash,[[x*.09,.51,z*.11],[x*.20,.31,z*.19],[x*.255,-.07,z*.30],[x*.39,-.48,z*.32]],.019+(i%3)*.006,11);}for(const s of [-1,1]){const k=s<0?'a':'b';for(let i=0;i<3;i++)cord(k,bone,[[s*.01,.1,0],[s*.08,-.24,.04*i],[s*.018,-.49,.04],[s*.106,-.71,.12]],.023-i*.006,9);cord('h',bone,[[s*.09,.08,0],[s*.18,.23,.031],[s*.27,.32,-.038],[s*.37,.302,-.05]],.017,10);}o('c',bark,0,.30,-.032,.18,.28,.14);};
 recipes.vortex12=({face,cloak,cord})=>{face(ash,coal);cloak([0x4d372c,0x8e4a31,coal],.93,.38,true);for(let j=0;j<4;j++){let p=[];for(let i=0;i<13;i++){const a=i/12*Math.PI*1.67+j*2.09,r=.26+.027*i;p.push([r*Math.cos(a),-.27+i*.063+j*.14,r*Math.sin(a)]);}cord('c',j%2?0x8c4630:fire,p,.016,15);}};
 recipes.chained12=({armor,cloak,o,limbs,hoop})=>{limbs(ash);armor(coal,ash,2);cloak([0x493529,bark],.69,.35);o('h',bark,0,.001,.009,.163,.183,.178);o('h',black,-.018,-.008,.174,.051,.016,.018);for(let i=0;i<7;i++)hoop('c',i%2?iron:rust,-.25+.076*i,.53-Math.sin(i/6*Math.PI)*.27,.211,.038,.009,0,i%2?1:0);for(const k of ['a','b'])hoop(k,iron,0,-.468,.02,.100,.022,1.57);};
 recipes.wingarg12=({face,wings,armor,limbs,o})=>{limbs(ash);armor(0x665c50,0x7b7367,4);face(ash,iron);wings(0x4c4642,0x676358);for(const s of [-1,1])o('h',ash,s*.148,.139,.045,.043,.131,.041,.1,0,-s*.27,'facet');};
 recipes.frostlich12=({face,cloak,staff,cord})=>{face(0xa6aca2,frost);cloak([0x5e7476,0x809b9d,0xb1bbb2],1.16,.42,true);staff(0x677c80,frost);for(const s of [-1,1])cord('h',frost,[[s*.06,.086,0],[s*.131,.154,.034],[s*.207,.244,-.033],[s*.134,.281,-.032]],.013,8);};
 recipes.reaper12=({face,cloak,cord})=>{face(0x826e60,0x251e20);cloak([0x211c20,0x332b2c,0x54463e],1.08,.36);cord('j',bark,[[0,-.45,.03],[.001,.11,.024],[.005,.45,.014],[.01,.89,.032]],.026,12);cord('j',ash,[[.01,.76,.033],[.115,.92,.035],[.30,.966,.04],[.421,.894,.041],[.456,.785,.044]],.043,17);};
 recipes.arbalist12=({armor,face,o,cord})=>{armor(iron,rust,5);face(ash,0x524436);o('j',bark,0,-.06,.22,.053,.068,.306,0,0,0,'box');cord('j',ash,[[-.25,-.001,.216],[-.14,.072,.342],[0,.081,.421],[.147,.061,.333],[.253,.002,.218]],.026,12);cord('j',bone,[[-.25,-.001,.216],[0,.048,.181],[.253,.002,.218]],.006,7);};
 recipes.bellpriest12=({face,cloak,o,cord,hoop})=>{face(0x9b896f,bark);cloak([0x655747,0x8b7862,0x4d463a],1.11,.41);cord('j',bark,[[.017,-.17,.011],[.023,.25,.011],[.015,.55,.015],[.12,.832,.015]],.024,10);for(let i=0;i<3;i++){const s=.052+i*.019;hoop('j',0x887044,.13,.73-i*.047,.015,s,.010,Math.PI/2);}o('j',bark,.127,.64,.015,.067,.09,.055);};
 recipes.bloodweave12=({face,cloak,cord})=>{face(0x957463,blood);cloak([blood,0x3a252b,0x693533],1.11,.41);for(let i=0;i<7;i++){let s=i%2?1:-1;cord('c',i%3?0x683532:0x9a6655,[[s*.02,.51,.22],[s*(.05+i*.016),.29,.292],[-s*.094,.03,.29],[s*.24,-.38,.24]],.008,11);}cord('j',bone,[[.033,-.08,.012],[.065,-.01,.05],[.104,.11,.057],[.17,.14,.041]],.010,8);};
 function apply(r,id){
  if(!recipes[id]||!r||r.gm||!r.chest||!r.head||state.has(r))return false;
  const slots={c:r.chest,h:r.head,p:r.hips,a:r.armL,b:r.armR,l:r.handL,j:r.handR,f:r.legL,g:r.legR,t:r.tail};if(r.legs4)r.legs4.forEach((p,i)=>slots['q'+i]=p);
  const tag=id+':'+(r.legs4?'q':'h');let pack=cache.get(tag);if(!pack){pack=scene(r,id);cache.set(tag,pack);}if(!pack.length)return false;
  const packed=new Set(pack.map(x=>x[0]));
  for(const k of new Set([...packed,'c','p','h','a','b','l','j','f','g','t']))slots[k]?.children.forEach(o=>{if(o.isMesh)o.visible=false;});
  if(r.weapon)r.weapon.visible=false;
  for(const [k,g,t] of pack){if(!slots[k])continue;const m=new THREE.Mesh(g,t?veil:mat);m.userData.own=1;m.castShadow=!t;m.receiveShadow=true;slots[k].add(m);}
  state.set(r,id);return true;
 }
 return {ids:Object.freeze(Object.keys(recipes)),apply};
})();
/* Folio 9: ilk mahzenlerin altı yerel yaratığı; yalnız görünüş katmanı. */
const BESTIARY_REGULAR_D=(()=>{
 const ids=['kemik_kamburu','ayna_yavrusu','ters_omur','kul_muhafizi','mezar_kandili','muhurcam'], cache=new Map();
 const C=c=>new THREE.Color(c).convertSRGBToLinear(),V=(a=0,b=0,c=0)=>new THREE.Vector3(a,b,c);
 const rock=new THREE.IcosahedronGeometry(1,1),tip=new THREE.IcosahedronGeometry(1,0),bead=new THREE.SphereGeometry(1,10,7);
 const surface=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.86,side:THREE.DoubleSide});
 const light=new THREE.MeshStandardMaterial({vertexColors:true,color:0xb6ac9d,emissive:0x2f1406,emissiveIntensity:.20,roughness:.63,side:THREE.DoubleSide});
 const limbNames=['armL','armR','legL','legR','handL','handR','leg4_0','leg4_1','leg4_2','leg4_3'], parts=['hips','chest','head','tail',...limbNames];
 function apply(r,id){
  if(!r?.body||!ids.includes(id)||r.lookD635)return false;
  const joints={...r};(r.legs4||[]).forEach((p,i)=>joints['leg4_'+i]=p);
  const key=id+'|'+r.kind+'|'+parts.filter(k=>joints[k]).join(',');
  // Keep shadows, health bars and local VFX outside the body; only old modeled meshes are hidden.
  const old=[];r.body.traverse(o=>{if(o.isMesh)old.push(o);});
  let spec=cache.get(key);
  if(!spec){
   const groups=new Map();
   function mesh(k,geo,c,loc=[0,0,0],size=[1,1,1],rot=[0,0,0],glow=false){
    if(!joints[k])return;const sk=k+'|'+(glow?1:0);if(!groups.has(sk))groups.set(sk,{k,glow,p:[],rgb:[]});
    const {p,rgb}=groups.get(sk),a=geo.attributes.position,I=geo.index,Q=new THREE.Matrix4().compose(V(...loc),new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)),V(...size)),v=V(),co=C(c);
    for(let i=0;i<(I?I.count:a.count);i++){v.fromBufferAttribute(a,I?I.getX(i):i).applyMatrix4(Q);
     const f=.89+.14*Math.sin(v.x*61+v.y*37+v.z*23)+.10*Math.cos(v.z*45-v.y*71);
     p.push(v.x,v.y,v.z);rgb.push(co.r*f,co.g*f,co.b*f);}
   }
   const mass=(k,c,x,y,z,a,b,d,rx=0,rz=0,g=rock)=>mesh(k,g,c,[x,y,z],[a,b,d],[rx,0,rz]);
   function cord(k,c,points,width,glow=false){
    const t=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(a=>V(...a))),Math.max(5,points.length*2),width,5,false);
    mesh(k,t,c,undefined,undefined,undefined,glow);t.dispose();
   }
   const strip=(k,c,p,q,w,seed)=>{
    const P=[],I=[];for(let j=0;j<=10;j++){const t=j/10,x=p[0]+(q[0]-p[0])*t+Math.sin(seed+t*8)*t*.042,y=p[1]+(q[1]-p[1])*t,z=p[2]+(q[2]-p[2])*t;let k0=P.length/3;
     for(let n=-1;n<=1;n++)P.push(x+n*w*(.93-.80*t)*(.87+.13*Math.sin(seed+j*3)),y+(n?Math.sin(seed+j*2+n)*.025*t:0),z-Math.abs(n)*.035);
     if(j)I.push(k0-3,k0,k0+1,k0-3,k0+1,k0-2,k0-2,k0+1,k0+2,k0-2,k0+2,k0-1);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);mesh(k,g,c);g.dispose();
   };
   const B=0xb3a08a,W=0x665950,S=0x3c302c,D=0x292224,Ca=0x503d42;
   if(id==='kemik_kamburu'){
    mass('chest',S,-.11,.39,.025,.45,.50,.28,.29,.24);mass('chest',W,-.21,.67,-.06,.37,.30,.27,.31,.41);
    mass('head',W,.058,-.176,.16,.154,.178,.154,.45,-.27);mass('head',D,.043,-.19,.285,.103,.073,.024);
    for(let j=0;j<8;j++){const x=-.35+.083*j,y=.68-.026*j;cord('chest',j%3===0?B:0x8e7e67,[[x,y,-.251],[x-.032,y+.18,-.161],[x-.071,y+.267,-.043],[x+.015,y+.14,.19],[x+.075,y-.042,.245]],.021);}
    for(const sd of [-1,1]){const a=sd<0?'armL':'armR',l=sd<0?'legL':'legR';
     mass(a,S,0,-.23,0,sd<0?.23:.15,.33,.17,0,sd*.12);mass(a,W,0,-.59,.035,.16,.28,.15);
     for(let j=0;j<3;j++)cord(a,B,[[.047*j-.055,-.73,.053],[.046*j-.061,-.91,.09],[.046*j-.058,-1.01,.128]],.016);
     mass(l,W,0,-.25,.05,.16,.27,.17);mass(l,S,0,-.49,.11,.15,.12,.20);}
   }else if(id==='ayna_yavrusu'){
    mass('hips',D,0,.57,-.05,.22,.19,.56,.11);mass('hips',0x4b4b50,-.11,.64,.23,.24,.19,.28,-.04,.31);
    mass('head',D,0,-.034,.127,.14,.137,.16,.25);
    mass('head',0xa99fa0,.025,-.02,.25,.123,.132,.06,.12,-.2,bead);
    for(const s of [-1,1])mass('head',0x171317,.052*s,-.019,.303,.023,.03,.012);
    cord('head',0x6c6267,[[-.051,.078,.280],[.018,.014,.314],[.052,-.019,.30],[.020,-.092,.282]],.008);
    for(let j=0;j<4;j++){const s=j%2?1:-1,k='leg4_'+j;
     cord(k,0x544851,[[0,0,0],[s*.19,-.08,-.09],[s*.09,-.27,.04],[s*.22,-.42,.14]],.028);
     for(let f=0;f<3;f++)cord(k,B,[[s*.21,-.38,.09],[s*.21+.033*f,-.45,.15],[s*.20+.033*f,-.45,.20]],.009);}
    for(let j=0;j<4;j++)mass('hips',0x3c3a43,-.14+.09*j,.714,-.46+j*.17,.094,.19,.073,.18,-.47);
   }else if(id==='ters_omur'){
    mass('hips',0x3a4543,.028,.60,-.05,.27,.24,.49,.24,.31);
    mass('head',0x4e5550,-.092,-.098,.13,.134,.16,.16,.27,-.41);
    for(let j=0;j<9;j++){const t=j/8,z=-.52+j*.13,h=.73+.22*Math.sin(t*3);
     cord('hips',j%2===0?0xb7b7a3:0x858c7e,[[-.133,h-.025,z],[.067,h+.16,z-.037],[.155,h+.093,z-.105],[.178,h-.04,z-.129]],.019);
     if(j%2===0)cord('hips',0x8a958d,[[.06,h,z],[.204,h-.078,z+.04],[.204,h-.225,z+.07]],.018);}
    for(let j=0;j<4;j++){const s=j%2?1:-1,k='leg4_'+j;cord(k,0x6a7771,[[0,0,0],[s*.18,-.06,0],[s*.25,-.27,.06],[s*.31,-.47,.145]],.039);cord(k,0xa8b4a4,[[s*.31,-.47,.145],[s*.33,-.475,.234]],.016);}
    cord('tail',0x83938a,[[0,0,0],[.095,.16,-.155],[.225,.043,-.356],[.18,.145,-.585]],.024);
   }else if(id==='kul_muhafizi'){
    mass('chest',S,0,.36,0,.32,.31,.19);mass('head',D,0,0,-.014,.170,.194,.153);mass('head',0x73675a,0,.006,.102,.138,.145,.096,0,-.03);
    cord('head',0x221b19,[[-.112,.032,.158],[.020,.010,.20],[.112,.057,.156]],.013);
    for(let j=0;j<6;j++){const y=.41-.079*j;mass('chest',j%2?S:W,.09,y,.11-j*.006,.237,.071,.111,0,.23);
     strip('chest',j%2?0x493235:0x433b36,[-.31+j*.11,.017,.02],[-.27+j*.092,-.52+.04*(j%3),.09],.10,j);}
    for(const sd of [-1,1]){const k=sd<0?'armL':'armR';for(let j=0;j<4;j++)mass(k,j<2?W:S,sd*.03,.04-j*.12,.03,.17-j*.011,.085,.146,.13,sd*.19);mass(k,S,0,-.47,.025,.097,.18,.093);}
    mass('handR',0x5a5044,0,.23,.029,.04,.43,.022,0,-.04,tip);
    cord('handR',W,[[-.11,.005,.029],[.15,.017,.029]],.019);
   }else if(id==='mezar_kandili'){
    mass('head',0x332723,.023,.041,-.03,.185,.218,.167,.12,.06);mass('head',D,.015,-.018,.116,.123,.142,.059);
    mass('chest',0x44352d,0,.35,0,.253,.26,.165);
    for(let i=0;i<9;i++){const a=i*6.283/9,x=Math.sin(a),z=Math.cos(a);strip('chest',i%3?S:W,[x*.16,.535,z*.15],[x*.28+.15,-.49+i%3*.086,z*.23-.251],.105,i);}
    for(let j=0;j<5;j++)strip('head',j%2?W:S,[-.15+j*.068,.12,.061],[-.23+j*.1,-.32,.013],.057,j+9);
    mass('head',0x783609,.015,-.008,.162,.068,.089,.036,0,.08,tip);
    cord('head',0xcf7b39,[[-.02,-.06,.186],[.023,-.014,.072+.116],[.032,.078,.185]],.021,true);
    for(let j=0;j<4;j++){const x=-.043+.044*j;cord('head',0x815841,[[x,-.079,.198],[x-.007,.07,.196]],.006);}
    for(const k of ['armL','armR'])for(let j=0;j<3;j++)strip(k,S,[-.07+j*.07,.00,0],[-.10+j*.092,-.66,.05],.08,j);
   }else if(id==='muhurcam'){
    mass('chest',0x372e43,0,.37,-.016,.29,.355,.17);mass('head',0x2f263b,.025,0,.09,.107,.151,.089);
    for(let i=0;i<12;i++){const t=i*6.283/12,x=Math.sin(t),z=Math.cos(t),y=.58+(i%4)*.04;
     mass('chest',[0x675277,0x50415b,0x382b49][i%3],x*.26,y,z*.153,.124,.29,.101,.23*Math.sin(t),-x*.58,tip);
     strip('chest',i%2?0x605369:0x4d3b58,[x*.14,.485,z*.13],[x*.36+.07,-.54+(i%4)*.07,z*.235-.09],.082,i);}
    for(let j=0;j<5;j++)mass('head',j%2?0x57426b:0x724f87,-.113+j*.055,.162+(2-Math.abs(2-j))*.04,.05,.053,.151,.059,-.35,(j-2)*-.19,tip);
    cord('head',0xaf8cd1,[[-.062,.024,.175],[.025,.072,.206],[.072,.013,.164]],.008,true);
    for(const k of ['armL','armR']){mass(k,0x584268,0,-.21,.015,.11,.24,.101,.22,.05,tip);mass(k,0x443453,0,-.56,.007,.094,.218,.085,.12,-.10,tip);}
    for(const k of ['legL','legR'])mass(k,0x3b2c46,0,-.29,.042,.117,.31,.096,.03,.07,tip);
   }
   spec=[];for(const {k,p,rgb,glow} of groups.values()){
    if(!p.length)continue;
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));geo.computeVertexNormals();geo.computeBoundingSphere();spec.push([k,geo,glow]);
   }
   if(!spec.length)return false;cache.set(key,spec);
  }
  old.forEach(m=>m.visible=false);
  for(const [k,geo,glow] of spec){const m=new THREE.Mesh(geo,glow?light:surface);m.castShadow=false;m.userData.cards635=true;joints[k].add(m);}
  r.lookD635=id;return true;
 }
 return {ids,apply};
})();
/* Folio 10. Distinct boss profiles on original animated pivots. */
const BESTIARY_BOSS_A=(()=>{
 const ids=['king','nun','kok','smith','bishop','ash_hask','ash_gisli'];
 const cache=new Map(),done=new WeakSet(),V=(x,y,z)=>new THREE.Vector3(x,y,z);
 const mats=new Map();const mat=(c,o=1,m=0,e=0)=>{const k=[c,o,m,e].join();if(!mats.has(k))mats.set(k,new THREE.MeshStandardMaterial({color:c,roughness:.93-m*.38,metalness:m,side:THREE.DoubleSide,transparent:o<1,opacity:o,depthWrite:o===1,emissive:e,emissiveIntensity:e?.72:0}));return mats.get(k)};
 const iron=mat(0x484144,1,.66),rust=mat(0x694739,1,.42),bronze=mat(0x82673e,1,.65),gold=mat(0xc0a365,1,.68),bone=mat(0xb6a68f),hideCloth=mat(0x3e312c),dirt=mat(0x332926),rootWood=mat(0x736049),oak=mat(0x4b4035),ragRed=mat(0x65362e),linen=mat(0xaca08d),ashy=mat(0x8e8881),plum=mat(0x55455b),tarnish=mat(0x999086,1,.23),coal=mat(0x312727),metalEdge=mat(0x8f7761,1,.56),ghost=mat(0xa5b1ac,.49),wet=mat(0x8c9a9a,.7),ember=mat(0xaa5020,1,0,0xd35a20),face=mat(0x92705b),beard=mat(0xb4a794);
 const forms={oval:new THREE.SphereGeometry(1,12,9),rock:new THREE.IcosahedronGeometry(1,1),bevel:new THREE.CylinderGeometry(.96,1,1,7),ring:new THREE.TorusGeometry(1,.13,5,12),panel:new THREE.BoxGeometry(1,1,1)};
 const templ=new Map();
 function assembler(){
  const parts=new Map();
  function add(p,g,m,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){
   const key=p+':'+m.id;let s=parts.get(key);if(!s)parts.set(key,s={p,m,pos:[],idx:[]});
   const data=g.attributes.position,ii=g.index,t=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,ry,rz)),tmp=V(),base=s.pos.length/3;
   for(let i=0;i<data.count;i++){tmp.fromBufferAttribute(data,i);tmp.set(tmp.x*sx,tmp.y*sy,tmp.z*sz).applyMatrix4(t);s.pos.push(tmp.x+x,tmp.y+y,tmp.z+z);}
   for(let i=0,n=ii?.count??data.count;i<n;i++)s.idx.push(base+(ii?ii.getX(i):i));
  }
  function curve(p,m,ps,r=.014){const k=JSON.stringify([ps,r]);if(!templ.has(k))templ.set(k,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps.map(v=>V(...v))),ps.length*2,r,6,false));add(p,templ.get(k),m,0,0,0);}
  function sheet(p,m,a,len,w,y,h,drift,seed,crease=.04){
   const k=JSON.stringify([a,len,w,y,h,drift,seed,crease]);let g=templ.get(k);
   if(!g){const v=[],ix=[];for(let i=0;i<=10;i++){
    const t=i/10,s=Math.sin(seed*4+4.9*t),s2=Math.sin(t*10+seed*7),angle=a+drift*t+.16*s*t,dist=h+.11*t+.11*s*t;
    for(let j=0;j<5;j++){const b=(j-2)/2,wa=w*(1-.19*t)*b,fray=i===10?(.065*Math.sin(seed*7+j*5)-.02*b*b):0;
     v.push(Math.sin(angle)*dist+wa*Math.cos(angle),y-len*t+fray+.025*s*b*t,Math.cos(angle)*dist-wa*Math.sin(angle)+crease*Math.sin(b*5.2+s2)*(.33+t*.67));}
    if(i)for(let j=0;j<4;j++){const n=(i-1)*5+j;ix.push(n,n+5,n+6,n,n+6,n+1);}
   }
   g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();templ.set(k,g);}
   add(p,g,m,0,0,0);
  }
  const form=(p,name,m,...v)=>add(p,forms[name],m,...v);
  function seal(){return Array.from(parts.values(),s=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(s.pos,3));g.setIndex(s.idx);g.computeVertexNormals();return {p:s.p,m:s.m,g};});}
  return {form,curve,sheet,seal,add};
 }
 function humanoid(a,{skin=face,co=iron,sa=rust,full=true,broad=1,chin=.1}={}){
  const {form:f,curve:c}=a;
  f('chest','oval',co,0,.31,-.017,.254*broad,.35,.20);
  f('head','oval',skin,0,.015,0,.136,.177,.111);
  f('head','oval',skin,-.003,-chin,.052,.09,.10,.098);
  f('head','rock',skin,-.007,-.025,.111,.026,.045,.039);
  f('hips','oval',co,0,.025,-.02,.23,.10,.165);
  for(const s of [-1,1]){
   const arm=s<0?'armL':'armR',leg=s<0?'legL':'legR';
   f('head','oval',coal,s*.051,.022,.108,.052,.015,.015,0,0,s*.15);
   f('head','oval',skin,s*.071,-.022,.075,.045,.04,.031,0,0,s*.33);
   f(arm,'oval',co,0,-.115,0,.092*broad,.21,.092);
   f(arm,'oval',sa,0,-.424,.008,.086*broad,.167,.08);
   f(arm,'oval',skin,0,-.58,.032,.068,.072,.057);
   if(full){
    f(leg,'oval',co,0,-.15,.005,.108,.226,.103);
    f(leg,'oval',sa,0,-.398,.02,.100,.205,.105);
    f(leg,'oval',dirt,0,-.58,.039,.099,.077,.15);
   }
  }
 }
 function pauldron(a,s,hi,lo,strength=1){
  const p=s<0?'armL':'armR', {form:f,curve:c}=a;
  for(let i=0;i<4;i++){
   const y=.02-i*.056,w=(.153-i*.014)*strength;
   f(p,'rock',i%2?hi:lo,s*.024,y,-.01,w,.104-i*.008,w*.78,.2,0,-s*.35);
   c(p,hi,[[s*.015,y-.022,.12*strength],[s*.084,y-.048,.109*strength],[s*.108,y-.063,.061]],.0075);
  }
 }
 function cape(a,col1,col2,opts={}){
  const {angle=.75,count=14,start=.56,len=1.05,w=.068,drift=.27,rad=.17}=opts;
  for(let i=0;i<count;i++)a.sheet('chest',i%4===0?col2:col1,Math.PI+angle*(2*i/(count-1)-1),len+.18*Math.sin(i*2.9),w,start,rad,drift*Math.sin(i*1.7),i);
  for(const s of [-1,1])for(let i=0;i<3;i++)a.sheet(s<0?'armL':'armR',i%2?col1:col2,s*(1.44+i*.53),.54+.16*(2-i),.06,.005,.062,s*.34,i+4);
 }
 function crown(a,royal){
  const {form:f,curve:c}=a;
  f('head','ring',bronze,0,.15,0,.133,.152,.077,Math.PI/2);
  for(let i=0;i<8;i++){
   const t=i*Math.PI/4;const x=Math.sin(t)*.133,z=Math.cos(t)*.133,n=.302+.045*Math.sin(i*3.8);
   if(royal)c('head',i%2?bronze:gold,[[x,.144,z],[x*1.03,.205,z*1.04],[x*.92,n,z*.96]],.015);
   else f('head','oval',gold,x,.144,z,.018,.031,.017);
  }
 }
 function hammer(a,p,m=iron,extent=.43){
  const {form:f,curve:c}=a;
  c(p,dirt,[[0,-extent,.006],[.01,-.21,.02],[.002,.20,.012],[.013,.38,0]],.035);
  for(let i=0;i<7;i++)f(p,'ring',rust,.008,-.13+i*.034,.016,.035,.035,.021,Math.PI/2);
  f(p,'rock',m,0,.36,0,.199,.092,.101,.18,0,-.12);
  f(p,'bevel',rust,-.136,.365,.01,.085,.110,.078,0,0,1.57);f(p,'bevel',metalEdge,.153,.351,-.008,.074,.098,.069,0,0,1.57);
 }
 function lantern(a){
  const {form:f,curve:c}=a,p='handL';
  c(p,iron,[[0,0,.04],[-.061,-.078,.045],[.003,-.13,.044],[.071,-.074,.04],[0,0,.04]],.014);
  f(p,'bevel',iron,0,-.14,.038,.087,.028,.085);f(p,'bevel',bronze,0,-.312,.038,.09,.033,.083);
  f(p,'oval',ember,0,-.236,.04,.061,.073,.046);
  for(let i=0;i<7;i++){let x=.081*Math.sin(i*.9),z=.038+.081*Math.cos(i*.9);c(p,iron,[[x,-.15,z],[x*.99,-.237,z],[x,-.31,z]],.009);}
 }
 function king(a){
  const {form:f,curve:c,sheet}=a;
  humanoid(a,{skin:bone,co:tarnish,sa:dirt,broad:1.11});cape(a,hideCloth,ragRed,{angle:1.45,len:1.16,w:.088,rad:.20});
  pauldron(a,-1,tarnish,iron,1.1);pauldron(a,1,metalEdge,iron,1.01);crown(a,true);
  for(let i=0;i<9;i++){const x=(i-4)*.022;
   c('head',i%3?bone:beard,[[x*.84,-.025,.107],[x,-.114,.133],[x*1.4,-.225+.04*Math.cos(i*8),.108],[x*1.16,-.325+.087*Math.sin(i*4),.122]],.013);
   sheet('chest',i%3?hideCloth:ragRed,(i-4)*.239,.78+.15*Math.sin(i*2),.051,.27,.192,.12*Math.sin(i*5),i);
  }
  c('chest',metalEdge,[[-.244,.47,.12],[-.114,.27,.177],[.035,.14,.188],[.223,.10,.152]],.014);
  f('handR','bevel',dirt,0,.105,.01,.035,.235,.035);
  f('handR','bevel',bronze,0,.001,.013,.053,.25,.053,0,0,1.57);
  f('handR','panel',tarnish,0,-.397,.015,.103,.821,.037,0,0,.04);
  f('handR','panel',metalEdge,0,-.392,.034,.012,.754,.014,0,0,.04);
  f('handR','rock',tarnish,-.017,-.806,.014,.053,.083,.027,0,0,.2);
 }
 function nun(a){
  const {form:f,curve:c,sheet}=a;
  humanoid(a,{skin:ashy,co:wet,sa:ghost,full:false,broad:.83});
  f('head','oval',wet,0,.023,-.055,.17,.204,.128);
  for(let i=0;i<22;i++){
   const n=i/22*6.283;
   sheet(i%3===0?'head':'chest',i%4===0?wet:ghost,n,i%3===0?.72:1.05+.27*Math.sin(i*2),.082,i%3===0?.17:.56,i%3===0?.132:.205,.72+.36*Math.cos(i*2.3),i,.070);
  }
  for(let i=0;i<9;i++)sheet('hips',i%3===0?wet:ghost,i*.698,.58+.27*Math.cos(i*2.2),.072,.02,.21,.62+Math.sin(i),i+44,.055);
  f('handR','ring',bronze,.018,-.036,.011,.095,.126,.091,0,.19);
  for(let i=0;i<3;i++){const x=(i-1)*.043;c('handR',bronze,[[x,-.069,.02],[x*.83,-.28,.063],[x*.7,-.515,.049]],.008);}
  f('handR','oval',bronze,.003,-.59,.052,.055,.093,.051);
  f('handR','ring',metalEdge,0,-.542,.051,.050,.05,.03,Math.PI/2);
 }
 function kok(a){
  const {form:f,curve:c}=a;
  humanoid(a,{skin:rootWood,co:oak,sa:rootWood,broad:1.56});
  f('chest','rock',rootWood,0,.269,.17,.287,.343,.236,-.16,0,-.2);
  f('chest','oval',mat(0x793d29,1,0,0x651e13),.042,.229,.301,.135,.165,.097);
  for(const s of [-1,1]){
   for(let j=0;j<4;j++){
    const x=s*(.08+j*.045),z=.38-(j%2)*.05;
    c('chest',j%2?oak:rootWood,[[x*.8,.586,0],[s*.337,.38,.082],[s*.195,.31,z],[x*.45,.142,z],[x,.013,.25]],.028+j*.005);
    c('head',j%2?rootWood:oak,[[x*.35,.046,-.017],[x*.97,.254,.011],[x*1.7,.32+j*.027,-.039],[x*2.29,.47+j*.025,-.035]],.023-j*.003);
    c('head',rootWood,[[x*1.7,.32+j*.027,-.039],[x*2.086,.30+j*.03,.036],[x*2.47,.418+j*.05,.1]],.011);
    const p=s<0?'armL':'armR';
    c(p,j%2?oak:rootWood,[[s*.03,0,-.033],[s*.135,-.22,z*.24],[s*.11,-.49,.087],[s*.03,-.74,.045],[s*.04,-.968,.031]],.028+j*.009);
   }
  }
  for(let i=0;i<12;i++){
   const x=(i-5.5)*.021;
   c('head',i%3?rootWood:oak,[[x*.82,.137,.036],[x*1.48,.031,.095],[x*1.64,-.168,.098],[x*2.3,-.235+.078*Math.sin(i),.065]],.016);
  }
 }
 function smith(a){
  const {form:f,curve:c,sheet}=a;
  humanoid(a,{skin:face,co:coal,sa:rust,broad:1.19});
  for(const s of [-1,1]){
   const p=s<0?'armL':'armR';
   f(p,'oval',face,0,-.136,.002,.124,.224,.111);
   f(p,'oval',face,0,-.58,.011,.104,.19,.101);f(p,'oval',rust,0,-.775,.011,.102,.128,.091);f(p,'oval',face,0,-.915,.031,.093,.097,.078);
   for(let i=0;i<6;i++)f(p,'ring',i%2?dirt:rust,0,-.589-i*.042,.016,.108,.102,.027,Math.PI/2,0,s*.155);
   for(let i=0;i<8;i++){
    const x=s*(.092+i*.009);
    c('head',i%3?ashy:beard,[[x*.58,.153,-.023],[x,.087,.026],[x*.89,-.036,.028],[x*1.15,-.221+.026*Math.sin(i*2),.068]],.0135);
   }
   for(let i=0;i<5;i++){
    const an=s*(.33+i*.49);
    sheet('hips',i%2?rust:hideCloth,an,.47+.075*Math.sin(i*8),.101,.06,.183,s*.16,i,.022);
    c('chest',i===0?rust:coal,[[s*.22,.5-i*.041,.153],[s*.11,.375-i*.041,.2],[s*.043,.298-i*.038,.205]],.012);
   }
  }
  f('chest','ring',metalEdge,.047,.042,.202,.07,.049,.055);
  sheet('hips',dirt,.06,.68,.115,.03,.22,.13,15,.033);
  hammer(a,'handR',iron,.75);
 }
 function bishop(a){
  const {form:f,curve:c,sheet}=a;
  humanoid(a,{skin:bone,co:plum,sa:linen,broad:1.02,full:false});cape(a,plum,linen,{angle:1.88,count:17,w:.079,len:1.3,rad:.198});
  const C=[[-.127,.04,.071],[-.145,.199,.087],[-.084,.292,.103],[-.006,.391,.102],[.076,.288,.111],[.146,.18,.091],[.128,.039,.077]];
  const p=[],ix=[];for(const [x,y,z] of C)p.push(x,y,z);
  p.push(0,.201,.160);for(let i=0;i<6;i++)ix.push(i,i+1,7);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();
  a.form('head','oval',linen,0,.167,-.003,.123,.165,.092);c('head',gold,C,.012);
  c('head',bronze,[[.003,.06,.145],[.002,.194,.19],[0,.309,.12]],.013);
  f('head','ring',gold,0,.21,-.119,.238,.239,.025);
  for(let i=0;i<14;i++){const t=i*Math.PI/7,x=Math.sin(t),y=Math.cos(t);c('head',bronze,[[x*.228,.21+y*.228,-.12],[x*.26,.21+y*.259,-.121],[x*(.30+(i%2)*.028),.21+y*(.30+(i%2)*.03),-.125]],.007);}
  for(let i=0;i<12;i++)sheet('hips',i%3?plum:linen,i*.5236,.62+.07*Math.cos(i*7),.08,.02,.216,.09,i,.024);
  for(const s of [-1,1]){
   sheet('chest',linen,s*.4,.98,.058,.49,.225,-s*.25,5,.03);
   c('chest',gold,[[s*.12,.50,.189],[s*.102,.27,.231],[s*.089,.03,.237],[s*.087,-.24,.248],[s*.07,-.453,.259]],.008);
  }
  c('handR',bronze,[[0,-.67,.014],[.005,-.31,.014],[0,.18,.019],[0,.66,.01]],.027);
  f('handR','ring',gold,0,.66,.024,.126,.129,.034);
  for(let i=0;i<12;i++){const t=i*6.283/12,x=Math.sin(t),y=Math.cos(t);c('handR',gold,[[x*.109,.66+y*.109,.024],[x*.16,.66+y*.16,.024]],.008);}
  c('handR',gold,[[0,.539,.028],[0,.745,.028]],.009);c('handR',gold,[[-.052,.66,.025],[.054,.66,.025]],.01);
 }
 function hask(a){
  const {form:f,curve:c,sheet}=a;
  humanoid(a,{skin:face,co:hideCloth,sa:iron,broad:1.32});
  cape(a,ragRed,hideCloth,{angle:1.98,count:17,len:1.11,w:.09,rad:.20});
  pauldron(a,-1,rust,iron,1.3);pauldron(a,1,hideCloth,rust,1.09);
  for(let i=0;i<19;i++){const x=(i-9)*.014;
   c('head',i%4===1?ashy:beard,[[x*.88,.103,.023],[x*1.18,.012,.093],[x*.94,-.096,.141],[x*1.09,-.23+.045*Math.sin(i*2.6),.141],[x*.62,-.318+.091*Math.sin(i*2),.119]],.012);
  }
  f('chest','oval',dirt,0,.052,.022,.306,.057,.206);
  f('chest','ring',bronze,.055,.056,.226,.075,.059,.039);
  for(let i=0;i<5;i++)sheet('hips',i%2?ragRed:hideCloth,(i-2)*.57,.56+.11*Math.cos(i*2),.084,.027,.198,.14,i+9,.034);
  lantern(a);hammer(a,'handR',iron,.63);
 }
 function gisli(a){
  const {form:f,curve:c,sheet}=a;
  humanoid(a,{skin:coal,co:iron,sa:rust,broad:1.14});
  f('head','bevel',rust,0,.069,.02,.147,.285,.145,.09,-.08,0);
  f('head','bevel',iron,0,.026,.03,.150,.133,.154,.09,-.08,0);
  c('head',metalEdge,[[-.102,.035,.142],[.014,.031,.175],[.113,.031,.140]],.017);
  c('head',coal,[[-.095,.05,.151],[.011,.048,.177],[.114,.045,.141]],.010);
  for(const s of [-1,1]){
   pauldron(a,s,bronze,iron,1.14);
   const p=s<0?'legL':'legR';for(let i=0;i<4;i++)f(p,'rock',i%2?rust:iron,0,-.22-i*.094,.053,.13-i*.010,.086,.088,0,.1,s*.15);
   c('chest',bronze,[[s*.243,.431,.121],[s*.163,.30,.173],[s*.095,.19,.198]],.017);
  }
  for(let i=0;i<7;i++)sheet('chest',i%2?linen:hideCloth,i*.897,.39+.05*Math.sin(i),.069,.57,.151,.18,i,.036);
  for(let i=0;i<5;i++)sheet('hips',i%3?hideCloth:linen,(i-2)*.54,.605+.097*Math.sin(i*3),.082,.03,.203,.31,i+6,.033);
  f('chest','ring',bronze,.12,.147,.195,.049,.063,.040);
  for(let i=0;i<9;i++)f('handR','ring',i%3?iron:rust,Math.sin(i*.71)*.053,-.055-i*.051,.071+.02*Math.cos(i*1.4),.034,.048,.026,.08,i%2?Math.PI/2:0,.16);
  f('handR','bevel',rust,-.029,-.569,.066,.083,.166,.080,.24,-.14,-.12);
  f('handR','ring',metalEdge,-.029,-.6,.066,.086,.085,.026,Math.PI/2,.1);
 }
 const builders={king,nun,kok,smith,bishop,ash_hask:hask,ash_gisli:gisli};
 function apply(r,id){
  if(!Object.hasOwn(builders,id)||!r?.head||!r.chest||!r.hips||!r.handR||done.has(r))return false;
  if(!cache.has(id)){const a=assembler();builders[id](a);cache.set(id,a.seal());}
  for(const k of ['chest','head','hips','armL','armR','legL','legR'])
   r[k]?.children.forEach(o=>{if(o.isMesh)o.visible=false;});
  if(r.weapon&&['king','smith','bishop','ash_hask','ash_gisli'].includes(id))r.weapon.visible=false;
  for(const p of cache.get(id))if(r[p.p]){const m=new THREE.Mesh(p.g,p.m);if(p.m.transparent)m.renderOrder=2;r[p.p].add(m);}
  done.add(r);return true;
 }
 return {ids,apply};
})();
/* Bestiyar 635 · Tüm 102 yaratık/varyant ve yedi karşılaşma portresi için gerçek model seçimi. */
const BESTIARY635=(()=>{
 const v2=['caster','wraith','golem'];
 const modules=[{ids:v2,apply:BESTIARY630.apply},BESTIARY_REGULAR_A,BESTIARY_REGULAR_B,BESTIARY_REGULAR_C,BESTIARY_REGULAR_D,BESTIARY_BOSS_A];
 const routes=new Map();
 for(const a of modules)for(const id of a.ids)routes.set(id,a);
 const ids=Object.freeze([...routes.keys()]);
 // Put size between body and the beast rig, not on the combat root or yaw.
 const dogs=Object.freeze({hound:1.24,gravedog:1.24,wolf:1.19,lavahound12:1.22,shadowolf12:1.22});
 const dark=new Set(['shade','ghoul','fiend','imp','goblin','drowned','wraith','caster','crawler','eel','slag','huntress','forgeghost','gargoyle','necro','glass12','horned12','ters_omur','ayna_yavrusu']);
 function family(id){return id.replace(/^v_/,'');}
 function shape(r,k){
  const gain=dogs[k],hip=r.hips;
  if(!gain||r.kind!=='beast'||!hip)return;
  if(!r.dogVisual635){
   if(hip.parent!==r.body)return;
   const pivot=new THREE.Group();r.body.add(pivot);pivot.add(hip);r.dogVisual635=pivot;
  }
  r.dogVisual635.scale.set(gain-.03,gain,gain-.03);
 }
 function readability(m,tag){
  // The same grade uniform gates the lift on the actual game camera only.
  if(!tag||!THREE.ShaderLib.standard.uniforms.ashGrade620)return;
  const gain=tag==='canine'?'1.0':'0.65';
  m.customProgramCacheKey=()=> 'ash-foe-read-'+tag;
  m.onBeforeCompile=shader=>{
   const anchor='#include <tonemapping_fragment>';
   if(!shader.fragmentShader.includes('uniform vec2 ashGrade620;'))return;
   shader.fragmentShader=shader.fragmentShader.replace(anchor,anchor+`
    #ifdef TONE_MAPPING
     if(ashGrade620.x>0.0){
      vec3 c635=gl_FragColor.rgb;
      float y635=dot(c635,vec3(.2126,.7152,.0722));
      float edge635=1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
      float form635=.44+.34*max(0.0,normal.y)+.22*edge635*edge635;
      float low635=1.0-smoothstep(.06,.38,y635);
      gl_FragColor.rgb=c635+low635*form635*${gain}*(.021+.16*c635);
     }
    #endif`);
  };
 }
 function artId(e,t=e?.t){
  if(e?.k557===1)return 'ash_hask';
  if(e?.k557===2)return 'ash_gisli';
  if(e?.guard||e?.w4gate){if(typeof e.name==='string'&&/\bHask\b/.test(e.name))return 'ash_hask';if(typeof e.name==='string'&&/\bGisli\b/.test(e.name))return 'ash_gisli';}
  return t;
 }
 function isolated(id,cb){
  const rng=Math.random;let h=0x6d2b79f5;
  for(let i=0;i<id.length;i++)h=Math.imul(h^id.charCodeAt(i),1664525);
  Math.random=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296;};
  try{return cb();}finally{Math.random=rng;}
 }
 function apply(e,t){
  const r=e?.rig,id=artId(e,t),model=routes.get(id);
  if(!model||!r?.body||r.gm||r.bestiary635===id||e.ally||e.dummy||e.pvp!=null||e.dead)return false;
  if(typeof SET!=='undefined'&&SET.bestiary635===false)return false;
  const prior=r.bestiary635;
  // A named encounter may have received its generic silhouette earlier in the same spawn.
  // Keep old art hidden, permit its portrait-specific pass, and restore all originals on failure.
  const old=[];const hadBatch=!!r.sk17;
  try{
   if(hadBatch&&typeof unsk17==='function')unsk17(r);
   r.body.traverse(o=>{if(o.isMesh)old.push([o,o.visible]);});
   if(!isolated(id,()=>model.apply(r,id))){
    if(hadBatch&&!prior&&typeof sk17==='function')sk17(r);
    return false;
   }
   if(model===modules[0]||prior||model===BESTIARY_BOSS_A){
    for(const [o] of old)o.visible=false;
   }
   const existing=new Set(old.map(([o])=>o)), hitMats=new Map(),k=family(id);
   const tag=dogs[k]?'canine':dark.has(k)?'shadow':'';
   r.body.traverseVisible(o=>{
    if(!o.isMesh||existing.has(o)||Array.isArray(o.material)||!o.material?.emissive)return;
    const initial=o.material;
    if(initial.emissive.getHex()!==0&&initial.emissiveIntensity>0)return; // Do not extinguish ember/ward geometry.
    let m=hitMats.get(initial);
    if(!m){m=initial.clone();m.emissiveIntensity=.22;if(initial.isMeshStandardMaterial&&!initial.transparent)readability(m,tag);hitMats.set(initial,m);(r.mats||(r.mats=[])).push(m);}
    o.material=m;
   });
   if(dogs[k])isolated(id,()=>shape(r,k));
   r.bestiary635=id;
   // Never hand over to an unrelated GLB, or merge vertex-painted art through the old non-color batch.
   if(r.kind==='skel')e.gmTry=1;
   return true;
  }catch(err){
   const keep=new Set(old.map(a=>a[0])),add=[];
   r.body.traverse(o=>{if(o.isMesh&&!keep.has(o))add.push(o);});
   for(const o of add)o.parent?.remove(o);
   for(const [o,v] of old)o.visible=v;
   if(hadBatch&&!prior&&typeof sk17==='function')sk17(r);
   console.warn('Bestiyar model fallback',id,err);
   return false;
  }
 }
 return {ids,artId,apply};
})();
{
 let guardBuild635=0;
 const originalSpawn635=spawnEnemy;
 spawnEnemy=function(z,t){
  const e=originalSpawn635.apply(this,arguments);
  if(!guardBuild635&&e&&z?.kind!=='town')BESTIARY635.apply(e,e.t||t);
  return e;
 };
 const originalGuard635=guard557;
 guard557=function(){
  guardBuild635++;
  try{const e=originalGuard635.apply(this,arguments);if(e)BESTIARY635.apply(e);return e;}
  finally{guardBuild635--;}
 };
 const originalZone635=spawnZone;
 spawnZone=function(z){
  const v=originalZone635.apply(this,arguments);
  // 545 swaps rig and type at the end of spawning. Only first install on that actual rig.
  if(z?.kind!=='town'&&z?.enemies)for(const e of z.enemies)BESTIARY635.apply(e);
  return v;
 };
 if(typeof bossAcc99==='function'){
  const previousAcc635=bossAcc99;
  bossAcc99=function(r){if(r?.bestiary635)return;return previousAcc635.apply(this,arguments);};
 }
 const visual635=animRig;
 animRig=function(r,dt,s){const out=visual635.apply(this,arguments);if(r?.look630==='wraith'&&Number.isFinite(s?.T))BESTIARY630.animate(r,s.T);return out;};
}
