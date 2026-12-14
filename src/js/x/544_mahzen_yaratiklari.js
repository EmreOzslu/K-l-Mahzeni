/* 544 – original Kül Mahzeni creature silhouettes; purely visual, stock rig drives every joint. */
const KMEN544=(()=>{
 const definitions=[
  ['kemik_kamburu',[0x2f2626,0x766657,0xada084,0x914338,0xffb76f]],
  ['ayna_yavrusu',[0x242837,0x5b536a,0xa58191,0x8a4563,0xffa4c1]],
  ['ters_omur',[0x232824,0x4d6255,0x8c9280,0x56693c,0xd2da78]],
  ['kul_muhafizi',[0x2a292c,0x52525c,0xa08d72,0x744b3f,0xffa663]],
  ['mezar_kandili',[0x232933,0x3b494f,0xa18861,0x57756c,0xb0f2dc]],
  ['muhurcam',[0x222b39,0x506278,0xa4b9c2,0x634968,0xb6ceff]],
 ];
 const ids=definitions.map(x=>x[0]);
 function build(e,i=ids.indexOf(e?.t)){
  const r=e?.rig;if(i<0||i>=6||!r?.body||r.kmen544)return false;
  const color=definitions[i][1].map(x=>new THREE.Color(x));
  const material=typeof LOW!=='undefined'&&LOW?new THREE.MeshLambertMaterial({vertexColors:true}):new THREE.MeshStandardMaterial({vertexColors:true,roughness:.77,metalness:i===3?.31:.07});
  const soul=new THREE.MeshBasicMaterial({vertexColors:true});
  if(r.mats){r.mats.push(material);}
  const drop=[];
  r.body.traverse(m=>{if(m.isMesh)drop.push(m);});
  const beast=r.kind==='beast', wall=r.kind==='golem', groups=new Map();
  function add(node,verts,faces,c){
   if(!node)return;
   let bucket=groups.get(node);if(!bucket){bucket=[[],[],[],[]];groups.set(node,bucket);}
   const v=bucket[c===4?2:0],cl=bucket[c===4?3:1],co=color[c];
   for(const tri of faces)for(const j of tri){
    const pt=verts[j];v.push(...pt);
    const edges=c===4?1:(.85+.1*Math.sin(j*1.43+pt[0]*7+pt[2]*9)+.07*Math.cos(j*2.11+pt[1]*19));
    cl.push(co.r*edges,co.g*edges,co.b*edges);
   }
  }
  function pod(node,x,y,z,w,h,d,c,rx=0,rz=0,shape=0){
   if(!node)return;
   const q=[],face=[],n=10,rings=[[-1,.23],[-.61,.80],[.06,1],[.67,.78],[1,.27]];
   const sx=Math.sin(rx),cx=Math.cos(rx),sz=Math.sin(rz),cz=Math.cos(rz);
   for(let j=0;j<5;j++)for(let k=0;k<n;k++){
    const a=k*Math.PI*2/n+(j%2)*.13,g=rings[j][1]*(1+shape*.10*Math.sin(k*2.01+j*1.7));
    const X=Math.sin(a)*w*g,Y=h*rings[j][0],Z=Math.cos(a)*d*g;
    const yy=Y*cx-Z*sx, zz=Y*sx+Z*cx;
    q.push([x+X*cz-yy*sz,y+X*sz+yy*cz,z+zz]);
   }
   for(let j=0;j<4;j++)for(let k=0;k<n;k++){
    const a=j*n+k,b=j*n+(k+1)%n;
    face.push([a,b,b+n],[a,b+n,a+n]);
   }
   for(let k=1;k<n-1;k++)face.push([0,k+1,k],[4*n,4*n+k,4*n+k+1]);
   add(node,q,face,c);
  }
  function shard(node,a,b,w,d,c,bend=0){
   const q=[],f=[],vx=b[0]-a[0],vy=b[1]-a[1],vz=b[2]-a[2],l=Math.hypot(vx,vy,vz)||1;
   const up=new THREE.Vector3(vx/l,vy/l,vz/l), ref=Math.abs(up.z)>.92?new THREE.Vector3(0,1,0):new THREE.Vector3(0,0,1);
   const X=up.clone().cross(ref).normalize(), Z=up.clone().cross(X).normalize();
   for(let j=0;j<3;j++) {
    const t=[0,.44,1][j], k=[.64,1,.04][j];
    for(let u=0;u<6;u++){
     const ang=u*Math.PI/3;
     q.push(a.map((x,n)=>x+(b[n]-x)*t+X.getComponent(n)*(Math.cos(ang)*w*k+bend*Math.sin(t*Math.PI))+Z.getComponent(n)*Math.sin(ang)*d*k));
    }
   }
   for(let j=0;j<2;j++)for(let k=0;k<6;k++){
    const a=j*6+k,b=j*6+(k+1)%6;f.push([a,b,b+6],[a,b+6,a+6]);
   }
   for(let k=1;k<5;k++)f.push([0,k+1,k],[12,k+12,k+13]);
   add(node,q,f,c);
  }
  const h=r.hips,b=r.chest||h,f=r.head||b;
  const shoulder=beast?.25:wall?.44:.30, ch=beast?.66:.32, head=beast?.20:0;
  const body=beast?h:b;
  const eyes=(x,y,z,gap=.071)=>{
   for(const side of [-1,1]){pod(f,x+side*gap,y,z,.056,.038,.022,0,0,0,.48);
    pod(f,x+side*gap,y,z+.020,.033,.017,.010,4,0,side*.21,.4);}
  };
  const slash=(p,x,y,z,dx,dy,dz,w,c)=>shard(p,[x,y,z],[x+dx,y+dy,z+dz],w,w*.36,c);
  const limb=(n,len,width,a,cap)=>{
   if(!n)return;
   pod(n,0,-len*.22,-.017,width,len*.38,width*.91,a,0,.10,.68);
   pod(n,0,-len*.70,.045,width*.68,len*.30,width*.82,cap,0,-.13,.62);
   if(a!==2)pod(n,0,-len*.94,.063,width*.74,len*.12,width*1.14,0,.08,0,.62);
  };
  const legs=beast?r.legs4:[r.legL,r.legR];
  (legs||[]).forEach((n,j)=>{const w=i===1?.053:wall?.13:.087;limb(n,beast?.50:.60,w*(j%2?.88:1.16),0,1);});
  if(!beast){
   limb(r.armL,wall?.92:.58,i===0?.18:.102,1,2);
   limb(r.armR,wall?.92:.58,i===0?.075:i===3?.12:.10,0,1);
  }
  if(i===0){
   pod(body,-.13,ch+.09,-.065,shoulder*1.28,.40,.29,1,.41,-.31,.64);
   pod(body,.16,ch-.09,.035,.22,.24,.19,0,.2,.28,.67);
   pod(f,.10,head-.12,.16,.16,.155,.16,2,-.35,.28,.9);eyes(.095,head-.12,.298);
   pod(body,-shoulder*.82,ch+.23,-.045,.245,.244,.22,0,-.18,.53,.93);
   pod(body,-shoulder*.67,ch+.21,-.105,.27,.27,.18,3,-.29,.36,.91);
   for(let j=0;j<5;j++){
    slash(body,-.25+j*.11,ch+.25+j*.02,-.19,-.11+j*.05,.37-j*.051,-.12,.045,2);
    slash(body,-.25+j*.102,ch-.14+j*.06,.15,-.12,.045,.13,.05,3);
   }
   for(let j=0;j<3;j++)slash(r.handL||f,-.10+j*.095,0,.09,-.15+j*.10,-.19,.10,.04,2);
  }else if(i===1){
   pod(body,.05,ch,-.09,.33,.27,beast?.53:.26,0,.06,-.16,.76);
   pod(body,-.09,ch+.04,-.26,.27,.19,.26,1,-.26,.24,.71);
   pod(f,-.017,head-.04,.18,.19,.13,.23,2,.25,2.94,.92);eyes(-.022,head-.088,.378,.08);
   slash(f,-.115,head-.03,.283,.22,.095,.059,.037,3);
   (legs||[]).forEach((p,j)=>{const sd=j%2?1:-1;
    pod(p,sd*.044,-.058,0,.072,.094,.076,3,.29,sd*.46,1);
    slash(p,0,-.08,.01,sd*(j<2?.29:.21),-.13,-.11,.063,1);
    slash(p,sd*.21,-.18,-.03,sd*.11,-.33,.11,.035,2);
   });
   for(let j=0;j<3;j++)slash(body,-.19+j*.16,ch+.12,-.23,-.15+j*.07,.23,-.39,.041,1);
  }else if(i===2){
   pod(body,-.07,ch,-.11,.36,.23,beast?.52:.25,0,-.16,.39,.67);
   pod(body,.26,ch+.10,-.03,.25,.32,.23,1,.43,-.47,1);
   pod(f,-.24,head-.09,.11,.20,.15,.20,1,.14,-1.24,1);
   eyes(-.26,head-.06,.302,.066);
   for(let j=0;j<4;j++) {
    slash(body,.13+j*.09,ch+.10+j*.085,-.20,.33-j*.044,.11,.10-j*.02,.071,j%2?2:1);
    slash(body,-.18+j*.08,ch-.02,.14,-.12,.10-j*.031,.10,.033,3);
   }
   if(r.tail){slash(r.tail,0,0,0,.18,.17,-.48,.089,1);slash(r.tail,.12,.12,-.21,.22,.23,-.36,.047,2);}
  }else if(i===3){
   pod(body,0,ch,0,shoulder*1.09,.33,.235,1,.09,0,.39);
   pod(f,0,head,.015,.163,.198,.18,1,.02,.06,.62);eyes(.012,head+.015,.184,.078);
   slash(f,-.07,head-.095,.15,.13,.007,.032,.042,2);
   for(let j=0;j<3;j++){
    pod(body,-shoulder*.94,ch+.15+j*.067,.015,.215-j*.04,.12,.227-j*.06,2,.14,.18+j*.17,.71);
    slash(body,.13+j*.047,ch+.25+j*.038,.10,.22,.11,.036,.041,1);
   }
   slash(body,-.15,ch-.17,.215,.34,.26,.018,.052,2);
   for(let j=0;j<3;j++)pod(body,.025,ch-.22+j*.093,.020,.33-j*.022,.072,.203-j*.018,0,-.08,.11,.51);
   if(r.handR){slash(r.handR,0,.06,0,.024,-.17,.03,.058,2);slash(r.handR,.02,-.06,.03,.08,.76,.04,.141,1);slash(r.handR,.06,.05,.057,.05,.61,.01,.042,3);}
  }else if(i===4){
   pod(body,0,ch-.03,-.035,shoulder*.87,.34,.23,0,.025,0,.51);
   pod(f,0,head+.045,-.025,.21,.23,.191,1,-.21,.06,.56);
   pod(body,0,ch+.143,-.064,shoulder*1.21,.171,.158,1,.14,-.13,.8);
   pod(f,0,head+.005,.145,.121,.16,.051,0,.08,0,.38);
   eyes(0,head+.035,.197,.056);
   for(let j=0;j<5;j++){
    slash(body,-.20+j*.093,ch-.05,.037,-.13+j*.063,-.75+(j%2)*.1,-.23,.105,j%2?1:0);
    if(j===0||j===4)slash(body,-.20+j*.093,ch+.15,.05,-.19+j*.105,-.67,-.096,.071,3);
   }
   const hand=r.handL||body;
   pod(hand,0,-.091,.055,.134,.22,.125,2,-.09,0,.7);
   pod(hand,0,-.091,.153,.075,.145,.052,4,.12,0,.79);
   for(let j=0;j<3;j++)slash(hand,-.086+j*.085,-.208,.177,.022,.29,.024,.021,0);
  }else{
   pod(body,-.04,ch,.00,shoulder*1.17,.37,.27,0,-.125,.28,.91);
   pod(f,.024,head+.015,.064,.19,.17,.18,1,0,-.09,.91);
   pod(f,.021,head+.031,.225,.073,.058,.034,4,-.07,.29,1);
   for(let j=0;j<8;j++){
    const sd=j<5?-1:1,k=j%5;
    slash(body,sd*(.08+k*.056),ch+.09+(k%3)*.094,-.055+(j%2)*.126,
       sd*(.11+(.315-.052*k)),.14+.057*k,.06-k*.041,.06+(j%2)*.034,j%3===0?2:1);
   }
   slash(body,-.24,ch-.05,.217,.41,.31,.071,.086,2);
   slash(body,-.068,ch+.041,.284,.23,.18,.064,.035,4);
  }
  let draws=0,tri=0;
  for(const [group,[v,c,a,b]] of groups){
   for(const [pos,col,mat] of [[v,c,material],[a,b,soul]])if(pos.length){
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
    geo.computeVertexNormals();geo.computeBoundingSphere();geo.userData.own6=true;
    const o=new THREE.Mesh(geo,mat);o.userData.kmen544=true;o.castShadow=false;
    group.add(o);draws++;tri+=pos.length/9;
   }
  }
  for(const m of drop){
   if(m.geometry?.userData?.own6)m.geometry.dispose();
   m.parent?.remove(m);
  }
  r.weapon=null;
  r.kmen544={id:ids[i],draws,tri};return true;
 }
 return {ids,build};
})();
{
 const last544=spawnEnemy;spawnEnemy=function(z,t){
  const e=last544.apply(this,arguments);
  if(e&&KMEN544.ids.includes(t))try{KMEN544.build(e);}catch(err){console.warn('KMEN544',err);}
  return e;
 };
 const gm544=gmEnemy;gmEnemy=function(e){return e?.rig?.kmen544?false:gm544.apply(this,arguments);};
}
