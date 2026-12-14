/* 529 · Demirci: 260 yeni 3B model ile Şövalye ve Cadının önceki 300 işlik deseninin tembel yüklenen arşivi. */
const KMEQUIP200=(()=>{
/* Kül Şövalyesi concept collection: detached fantasy 3D equipment, +Z front. */
function knightSet(T){
 const hull=new T.MeshStandardMaterial({color:0x353940,metalness:.72,roughness:.44});
 const steel=new T.MeshStandardMaterial({color:0x68717b,metalness:.76,roughness:.39});
 const trim=new T.MeshStandardMaterial({color:0xa18151,metalness:.60,roughness:.40});
 const ash=new T.MeshStandardMaterial({color:0x573c38,roughness:.87});
 const spark=new T.MeshStandardMaterial({color:0x9e623f,emissive:0x692c18,emissiveIntensity:.24,metalness:.48,roughness:.43});
 const mat=[hull,steel,trim,ash,spark];
 function add(g,geo,c,x=0,y=0,z=0){
  const m=new T.Mesh(geo,mat[c]);m.position.set(x,y,z);g.add(m);return m;
 }
 // Tumbled edges retain dents and a physical face instead of a hard, rectangular profile.
 function plate(g,p,d,c,z=0){
  const sh=new T.Shape();
  for(let i=0;i<p.length;i++){
   const [x,y]=p[i],a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length];
   const r=.038,da=Math.min(.27,r/Math.max(.001,Math.hypot(a[0]-x,a[1]-y))),db=Math.min(.27,r/Math.max(.001,Math.hypot(b[0]-x,b[1]-y)));
   const lx=x+(a[0]-x)*da,ly=y+(a[1]-y)*da,rx=x+(b[0]-x)*db,ry=y+(b[1]-y)*db;
   if(i===0)sh.moveTo(lx,ly);else sh.lineTo(lx,ly);
   sh.quadraticCurveTo(x,y,rx,ry);
  }
  sh.closePath();
  const edge=Math.min(.032,d*.20);
  return add(g,new T.ExtrudeGeometry(sh,{depth:d,steps:1,bevelEnabled:true,bevelThickness:edge*.72,bevelSize:edge,bevelSegments:2,curveSegments:2}),c,0,0,z-d/2);
 }
 // Continuous embossed ribbon, not a cylinder grafted in sections. The
 // asymmetric section has a broad shoulder, shallow tail and one peaked rib.
 function edge(g,p,r,c){
  if(p.length<2)return;
  const coords=[],ids=[];
  for(let i=0;i<p.length;i++){
   const a=new T.Vector3(...p[Math.max(i-1,0)]),b=new T.Vector3(...p[Math.min(i+1,p.length-1)]),o=new T.Vector3(...p[i]);
   const t=b.sub(a).normalize(),n=new T.Vector3(0,0,1);if(Math.abs(t.dot(n))>.94)n.set(0,1,0);
   const x=n.clone().cross(t).normalize(),y=t.clone().cross(x).normalize();
   const tap=(i===0||i===p.length-1?.66:1)*r;
   // Real ridged edge, visibly asymmetric front to back.
   for(const [u,v] of [[-1.6,-.24],[-1.10,.22],[-.30,.60],[.31,.53],[1.08,.25],[1.52,-.21],[.78,-.38],[-.87,-.38]])
    coords.push(...o.clone().addScaledVector(x,u*tap).addScaledVector(y,v*tap).toArray());
   if(i){for(let k=0;k<8;k++){const j=(k+1)%8,A=(i-1)*8;ids.push(A+k,A+j,A+8+k,A+j,A+8+j,A+8+k);}}
  }
  const end=(p.length-1)*8;
  for(let i=1;i<7;i++)ids.push(0,i+1,i,end,end+i,end+i+1);
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(coords,3));
  geo.setIndex(ids);geo.computeVertexNormals();return add(g,geo,c);
 }
 function pin(g,x,y,z,r=.025,c=2){
  const m=add(g,new T.IcosahedronGeometry(r,0),c,x,y,z);m.scale.set(1.02,.85,c===4?.72:.45);return m;
 }
 // Raised strap/filigree rings are flat forged bands rather than torus pipes.
 function loop(g,x,y,z,r,t,c,sx=1,sy=1){
  const shape=new T.Shape(),hole=new T.Path(),rad=r+t*.7,ri=Math.max(.001,r-t*.7);
  for(let i=0;i<18;i++){const a=i*Math.PI/9,k=i===0?'moveTo':'lineTo',r2=rad*(1+.028*Math.cos(a*4));shape[k](Math.cos(a)*r2,Math.sin(a)*r2);}
  shape.closePath();
  for(let i=17;i>=0;i--){const a=i*Math.PI/9;hole[i===17?'moveTo':'lineTo'](Math.cos(a)*ri,Math.sin(a)*ri);}hole.closePath();shape.holes.push(hole);
  const m=add(g,new T.ExtrudeGeometry(shape,{depth:t*.62,bevelEnabled:true,bevelSegments:1,bevelThickness:t*.22,bevelSize:t*.22,steps:1,curveSegments:1}),c,x,y,z);
  m.scale.set(sx,sy,1);return m;
 }
 function waist(g,w,b,h,c,y){
  const xy=[[-b,-h/2],[b,-h/2],[b*.88,-h*.26],[w*.87,h*.28],[w,h/2],[-w,h/2],[-w*.89,h*.27],[-b*.88,-h*.24]];
  const m=plate(g,xy,Math.min(w,b)*1.42,c);m.position.y=y;return m;
 }
 const weapon=[
 ['İs Kılıcı',[[-.09,-.1],[.11,-.1],[.115,.82],[0,1.09],[-.105,.83]]],
 ['Çan Baltası',[[-.355,.56],[-.19,.74],[-.07,.70],[.14,.9],[.41,.79],[.38,.51],[.25,.39],[.11,.56],[-.14,.51],[-.28,.37]]],
 ['Demir Hüküm',[[-.15,.36],[.15,.36],[.28,.69],[.14,.91],[-.13,.91],[-.28,.70]]],
 ['Rün Çekici',[[-.34,.58],[-.18,.61],[-.18,.72],[.24,.72],[.38,.64],[.38,.83],[.24,.94],[-.22,.90],[-.34,.98]]],
 ['Yarık Orağı',[[-.11,.17],[.13,.38],[.23,.71],[.14,1.03],[-.05,1.12],[-.33,.97],[-.10,1.0],[.025,.88],[.01,.62]]],
 ['Kapı Kargısı',[[-.07,.38],[-.24,.56],[-.095,.61],[0,1.14],[.085,.63],[.24,.54],[.07,.38]]],
 ['Kor Pençesi',[[-.12,.04],[.13,.13],[.35,.62],[.30,1.04],[.22,.73],[.14,.44],[.02,.54],[-.14,.87],[-.35,.96],[-.21,.69]]],
 ['Yemin Nişanı',[[-.31,.52],[-.21,.83],[-.14,.68],[0,.97],[.14,.69],[.27,.79],[.32,.55],[.13,.39],[-.13,.39]]],
 ['Sessiz Dev',[[-.22,-.03],[.20,-.03],[.13,.88],[.055,1.07],[-.143,.87]]],
 ['Kül Yelpazesi',[[-.07,.31],[-.41,.68],[-.35,.93],[-.20,.80],[-.17,1.01],[.02,.92],[.23,1.06],[.25,.79],[.43,.68],[.1,.35]]]
 ];
 const weaponCuts=['Nöbet','Çentik','Mühür','Son Ocak'];
 function makeWeapon(a,j){
  const g=new T.Group(),p=weapon[a][1],long=a===5||a===9?.81:.64,wide=a===8?.075:.052;
  const d=([.08,.14,.22,.20,.065,.078,.075,.13,.098,.11])[a];
  const scale=[.82,.94,1.05,1.18][j],height=[.96,.89,1.11,1.02][j];
  const pp=p.map(([x,y],i)=>[x*scale+(j===1?(i%2?.028:-.015):j===3?y*(a%2?.08:-.06):0),y*height+(j===2&&i%3===0?.042:0)]);
  waist(g,wide*.84,wide,long,3,-long/2);waist(g,wide*.98,wide*.78,.105,1,-long+.025);
  // Short forging tang under the guard; the shaft meets the physical head on every shape.
  if(a!==0&&a!==8){
   const top=[0,.74,.62,.82,.89,.58,.52,.64,0,.73][a]*height;
   waist(g,wide*.59,wide*.82,top+.09,0,(top-.09)*.5);
   waist(g,wide*.92,wide*.95,.065,2,.055);
  }
  for(let i=0;i<2+j;i++)waist(g,wide*1.04,wide*1.04,.010,i===0&&j>1?2:0,-long+.085+i*long/(3+j));
  plate(g,pp,d,0);const wire=pp.map(([x,y])=>[x,y,d*.51]);
  const outline=[...wire,wire[0]];edge(g,outline,.012+j*.002,1);
  const guardY=a===0||a===8?-.055:.30;
  const gWidth=[.16,.23,.19,.28][j];
  if(j===0)plate(g,[[-gWidth,guardY],[0,guardY-.07],[gWidth,guardY],[0,guardY+.07]],.095,1);
  if(j===1)edge(g,[[-gWidth,guardY+.085,.013],[-.07,guardY,.013],[.07,guardY,.013],[gWidth,guardY+.085,.013]],.035,2);
  if(j===2)loop(g,0,guardY,.02,.126,.026,2,1.78,.68);
  if(j===3){plate(g,[[-gWidth,guardY+.081],[-.10,guardY-.05],[0,guardY-.105],[.12,guardY-.048],[gWidth,guardY+.079],[.11,guardY+.045],[0,guardY+.074],[-.12,guardY+.043]],.11,2);pin(g,0,guardY,.102,.052,4);}
  const bladeMid=pp.reduce((n,q)=>n+q[1],0)/pp.length;
  if(j>=2)for(let i=0;i<j-1;i++)pin(g,(i-(j-2)/2)*.055,bladeMid+(a%2?.04:0),d*.57,.024+i*.006,4);
  return g;
 }
 const armor=[
 ['Sarnıç Nöbetçisi',1.04,.92,.66],['Kül Zırhı',.92,.82,.92],['Çan Muhafızı',1.19,.92,1.15],
 ['Köprü Bekçisi',1.07,1.05,.78],['Taş Koro',.90,1.08,1.14],['Ocak Yargıcı',1.18,1.14,1.24]
 ];
 const grades=['Talas','Korin','Velder','Harn','Eidral'];
 function makeArmor(a,j){
  const g=new T.Group(),[_,sw,h,pa]=armor[a],w=(.49+.025*j)*sw,top=.41*h,lower=-(.38+.035*j)*h,half=(.38+.015*j)*pa;
  const p=[[-.20,top],[-w,top-.115],[-w*.90,-.08],[-w*.77,lower],[-.13,lower-.04],[.14,lower-.04],[w*.77,lower],[w*.90,-.08],[w,top-.115],[.20,top],[.135,top-.13],[-.133,top-.13]];
  const back=p.map(([x,y])=>[x*.98,y]);
  // Separate front and back shells; bridges close the side silhouette.
  plate(g,p,.125,0,.18);plate(g,back,.105,0,-.14);
  for(const s of [-1,1]){
   const m=plate(g,[[s*w*.82,-.29*h],[s*w*.95,-.19*h],[s*w*.88,.05*h],[s*w*.74,.125*h],[s*w*.66,-.20*h]],.25,0,0);
   const sh=new T.Group();sh.position.set(s*(w+.021),top-.133,.076);sh.rotation.z=-s*.21;g.add(sh);
   const q=a%3===0?[[-half*.22,.03],[-half*.07,.15],[half*.48,.24],[half*.69,.11],[half*.59,-.14],[.01,-.12]]:a%3===1?[[-.085,.015],[-.045,.133],[half*.25,.19],[half*.61,.11],[half*.83,-.035],[half*.51,-.151]]:[[-.10,.02],[-.03,.15],[half*.24,.23],[half*.65,.22],[half*.64,-.03],[half*.5,-.16]];
   for(let k=0;k<Math.min(1+j,4);k++){
    const shrink=1-k*.14;
    plate(sh,q.map(([x,y])=>[s*x*shrink,y-k*.049]),.14-k*.018,k===0?1:0,-k*.014);
   }
   for(let k=0;k<j;k++)pin(g,s*(w*.64-k*.04),top-.185-k*.055,.26,.016+k*.002,j>=3?2:1);
  }
  if(a===0||a===3){
   for(let k=0;k<2+j;k++){
    const y=top-.20-k*.083;
    edge(g,[[-w*.77,y,.255],[-w*.24,y-.04,.278],[0,y-.073,.28],[w*.25,y-.041,.276],[w*.77,y,.255]],.020,1);
   }
  } else if(a===1||a===4){
   for(const s of [-1,1])edge(g,[[s*.11,top-.12,.252],[s*w*.42,.037,.28],[s*.07,lower+.10,.258]],.029,2);
   loop(g,0,.016,.273,.14+j*.012,.024,1,1,.78);
  }else{
   for(const s of [-1,1])plate(g,[[s*.035,top-.126],[s*w*.74,top-.221],[s*w*.48,lower+.079],[s*.08,lower-.025]],.038,1,.28);
   loop(g,0,-.053,.322,.114+j*.013,.022,2,.7,1.2);
  }
  if(j>=3){pin(g,0,.045,.36,.052+j*.008,4);if(j>=4)for(const s of [-1,1])pin(g,s*.104,-.020,.313,.028,4);}
  return g;
 }
 const helm=[
 ['Kör Mazgal',.94,1.00],['Kül Yüzlüğü',1,1.08],['Kor Miğferi',.88,1.16],
 ['Nöbet Tokası',1.08,.98],['Kuyu Tacı',1.12,1.03],['Çan Maskesi',.98,1.15]
 ];
 function makeHelm(a,j){
  const g=new T.Group(),[_,fw,fh]=helm[a],x=(.34+j*.014)*fw,y=(.31+j*.027)*fh,z=.295+j*.014;
  const skull=add(g,new T.SphereGeometry(1,12,8,0,2*Math.PI,0,2.05),0,0,.015,-.039);skull.scale.set(x,y,z);
  for(const side of [-1,1]){
   const base=a%3===0?[[side*.025,.058],[side*x*.9,.067],[side*x*.96,-.065],[side*x*.66,-.26],[side*.043,-.165]]:
    a%3===1?[[side*.025,.061],[side*x*.96,.101],[side*x*.96,-.013],[side*x*.75,-.22],[side*.071,-.224]]:
    [[side*.025,.072],[side*x*.93,.08],[side*x*.84,-.069],[side*x*.97,-.22],[side*.10,-.185]];
   plate(g,base,.083,a%2===0?1:0,z*.72);
   edge(g,[[side*.03,.128,z*.9],[side*x*.49,.15,z*.85],[side*x*.89,.132,z*.65]],.024+j*.004,2);
   for(let i=0;i<j;i++)pin(g,side*(.09+.038*i),-.112+(.014*(i%2)),z*.936,.012+i*.002,j>=3?2:1);
   if(a===4||a===2||j>=3){
    const end=j%2===0?.27:.13;
    edge(g,[[side*x*.75,.145,.064],[side*x*.96,y*.89,.031],[side*(x+.06+j*.015),y+end,-.029]],.038,1);
   }
  }
  if(a===3||a===5)loop(g,0,-.07,z*.97,.095+j*.01,.026,2,1.46,.59);
  else plate(g,[[-.058,.115],[.058,.115],[.051,-.17],[0,-.229],[-.043,-.163]],.071,1,z*.87);
  if(j%2===0)plate(g,[[-.042,y*.7],[0,y+.052+j*.016],[.043,y*.7]],.217,j<2?1:2,-.059);
  else edge(g,[[0,y-.049,z*.78],[0,y+.063,.112],[0,y+.036,-z*.63]],.041,2);
  if(j>=3){pin(g,0,.135,z*1.08,.035+j*.004,4);if(j===4)for(const s of [-1,1])pin(g,s*.126,.165,z*.94,.020,4);}
  return g;
 }
 const result=[];
 weapon.forEach(([n],i)=>weaponCuts.forEach((cut,j)=>result.push({id:'knight-weapon-'+i+'-'+j,name:n+' · '+cut,kind:'weapon',tier:j===3?5:j+1,make:()=>makeWeapon(i,j)})));
 armor.forEach(([n],i)=>grades.forEach((cut,j)=>result.push({id:'knight-armor-'+i+'-'+j,name:n+' · '+cut,kind:'armor',tier:j+1,make:()=>makeArmor(i,j)})));
 helm.forEach(([n],i)=>grades.forEach((cut,j)=>result.push({id:'knight-helm-'+i+'-'+j,name:n+' · '+cut,kind:'helm',tier:j+1,make:()=>makeHelm(i,j)})));
 return result;
}

function witchSet(T){
const metals=[0x535666,0x527478,0x777c91,0x968d83,0xb0a5a0],glass=[0x5ab4bf,0x70a2ee,0x8c72cf,0x5fcbc7,0xd5d6ff],cloth=[0x252939,0x28283b,0x30324d,0x343047,0x302841];
function palette(t){
 const m=(color,metalness,roughness,role)=>{const o=new T.MeshStandardMaterial({color,metalness,roughness});o.userData={role,tier:t+1};return o;};
 const stone=t<2?[0x454e54,0x506464][t]:glass[t],spec=m(stone,t<2?.12:.31,t<2?.76:.21,'stormglass');
 if(t>=2){spec.emissive.setHex([0,0,0x7661aa,0x459f9e,0x999abd][t]);spec.emissiveIntensity=[0,0,.10,.20,.31][t];}
 spec.flatShading=t>=2;
 return {metal:m(metals[t],.56+t*.045,.59-t*.065,'oxidized-metal'),edge:m([0x67615e,0x797472,0x928a82,0x9d958d,0xb1a494][t],.54+t*.055,.57-t*.055,'weathered-silver'),cloth:m(cloth[t],.035,.86-t*.026,'cloth'),leather:m(0x3d3239,.08,.82,'leather'),glass:spec};
}
function part(g,geo,m,x=0,y=0,z=0){const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o;}
function box(g,m,x,y,z,w,h,d){
 const X=w*.5,Y=h*.5,c=Math.min(X,Y)*.37;
 return plate(g,m,[[x-X+c,y-Y],[x+X-c,y-Y],[x+X,y-Y+c],[x+X,y+Y-c],[x+X-c,y+Y],[x-X+c,y+Y],[x-X,y+Y-c],[x-X,y-Y+c]],z-d*.5,d);
}
function linkCorners(rings,n){const ix=[];for(let i=1;i<rings;i++)for(let j=0;j<n;j++){const a=(i-1)*n+j,b=(i-1)*n+(j+1)%n,c=i*n+j,d=i*n+(j+1)%n;ix.push(a,c,b,b,c,d);}for(let j=1;j<n-1;j++)ix.push(0,j,j+1,(rings-1)*n,(rings-1)*n+j+1,(rings-1)*n+j);return ix;}
function rod(g,m,x,y,z,X,Y,Z,r=.04,r2=r,n=7){
 const a=new T.Vector3(x,y,z),b=new T.Vector3(X,Y,Z),len=a.distanceTo(b),steps=5,sides=6,verts=[];
 for(let i=0;i<steps;i++){const t=i/(steps-1),taper=.76+.24*Math.sin(Math.PI*t),radius=(r+(r2-r)*t)*taper;
 const sweep=Math.sin(Math.PI*t)*Math.min(len*.066,.055),twist=(t-.5)*.46;
 for(let j=0;j<sides;j++){const ang=j*2*Math.PI/sides+twist;
 verts.push(Math.cos(ang)*radius+sweep,(t-.5)*len,Math.sin(ang)*radius*.62+.31*sweep);}}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(linkCorners(steps,sides));geo.computeVertexNormals();
 const o=part(g,geo,m,(x+X)/2,(y+Y)/2,(z+Z)/2);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());return o;
}
function gem(g,m,x,y,z,w,h,d,n=0){
 const tier=m.userData.tier||3,stone=m.userData.role==='stormglass',high=stone&&tier>=3,soft=stone&&tier<=2;
 const geo=soft?new T.DodecahedronGeometry(1,0):n?new T.IcosahedronGeometry(1,0):new T.OctahedronGeometry(1);
 const o=part(g,geo,m,x,y,z),a=soft?.60+tier*.13:1;
 o.scale.set(w*a,h*a,d*(soft?.59:1));if(high)o.rotation.set(.12,.17*(tier-2),tier*.046);return o;
}
function ring(g,m,x,y,z,r,th=.025,n=12,rx=0,ry=0){
 // Warped, chamfered silver ribbon, not a round torus cross-section.
 const rings=Math.max(14,n),sides=4,verts=[],idx=[];
 for(let i=0;i<rings;i++){const a=i/rings*Math.PI*2,t=th*(.80+.22*Math.sin(a*3+.5)),rad=r*(.92+.075*Math.cos(a*2+.28));
  for(const [side,depth] of [[-1,-1],[1,-1],[1,1],[-1,1]])verts.push(Math.cos(a)*(rad+side*t),Math.sin(a)*(rad+side*t)*1.14,(Math.sin(a*2)*.32+depth*.48)*t);}
 for(let i=0;i<rings;i++)for(let j=0;j<sides;j++){const a=i*sides+j,b=i*sides+(j+1)%sides,c=((i+1)%rings)*sides+j,d=((i+1)%rings)*sides+(j+1)%sides;idx.push(a,c,b,b,c,d);}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();
 const o=part(g,geo,m,x,y,z);o.rotation.set(rx,ry,0);return o;
}
function plate(g,m,pts,z=.16,d=.09){
 const s=new T.Shape(),f=.15;
 for(let i=0,n=pts.length;i<n;i++){
  const [x,y]=pts[i],prev=pts[(i+n-1)%n],next=pts[(i+1)%n],
  ix=x+(prev[0]-x)*f,iy=y+(prev[1]-y)*f,ox=x+(next[0]-x)*f,oy=y+(next[1]-y)*f;
  if(i===0)s.moveTo(ix,iy);else s.lineTo(ix,iy);
  s.quadraticCurveTo(x,y,ox,oy);
 }s.closePath();
 const bevel=Math.min(.016,d*.28);
 return part(g,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,steps:1,curveSegments:2}),m,0,0,z);
}
function slash(g,m,x,y,w,h,z=.16){return plate(g,m,[[x-w,y],[x-.72*w,y+h*.31],[x+.02*w,y+h*.91],[x+.62*w,y+h],[x+w,y+h*.38],[x+.38*w,y-.105*h]],z,.067);}
function fabric(g,m,x,y,z,w,h,v){const verts=[x-w,y,z,x+w,y,z,x+w*.77,y-h*.52,z+.025,x+w*.38,y-h*.93,z-.1,x,y-h,z-.065,x-w*.58,y-h*.8,z-.11,x-w*.92,y-h*.35,z+.03,x,y-h*.33,z+.12+v*.02];const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex([0,1,7,1,2,7,2,3,7,3,4,7,4,5,7,5,6,7,6,0,7]);geo.computeVertexNormals();part(g,geo,m);}
function branch(g,m,x,y,z,s,w,h,v){const xx=x+s*w;rod(g,m,x,y,z,x+s*w*.24,y+h*.26,z,.044,.032);rod(g,m,x+s*w*.24,y+h*.26,z,x+s*w*.63,y+h*.59,z+.015*v,.032,.024);rod(g,m,x+s*w*.63,y+h*.59,z+.015*v,xx,y+h,z+.04*v,.024,.010);}
function weapon(a,v){const g=new T.Group(),m=palette([0,1,3,4][v]),y=.62+v*.07,w=.28+v*.035;
 if(a<4||a===7){const base=a===7?-1.05:-1.23;rod(g,m.leather,0,base,0,a===2?.15:0,y-.22,0,.035,.056);for(let j=0;j<v+2;j++)ring(g,m.edge,0,base+.23+j*.12,0,.064,.011,8,Math.PI/2);gem(g,m.glass,0,base-.04,0,.076,.16,.074);}
 switch(a){
 case 0:for(const s of [-1,1]){branch(g,m.metal,0,y-.35,0,s,w,.7,v);branch(g,m.edge,s*w*.34,y-.08,0,s,w*.96,.88-v*.045,v);gem(g,m.glass,s*w*.78,y+.56,.04,.08,.19+.04*v,.07);}gem(g,m.glass,0,y+.20,.03,.14,.28,.13);break;
 case 1:for(let j=0;j<v+1;j++)ring(g,m.edge,j*.06,y+.18+j*.11,0,w-j*.028,.035,8+v*2,j*.44,j*.37);gem(g,m.glass,.07*v,y+.38,0,.16,.32,.13,1);break;
 case 2:for(let j=0;j<3+v;j++){const k=j/(2+v),x=Math.sin(k*4.8)*w;rod(g,m.metal,.15*(1-k),y-.24+k*.73,0,x,y-.14+k*.73,.04,.042,.012);gem(g,m.glass,x,y-.09+k*.73,.075,.084,.15+.06*k,.062);}break;
 case 3:{const n=v+4;for(let j=0;j<n;j++){const a=j*2*Math.PI/n,x=Math.sin(a)*w,z=Math.cos(a)*w;rod(g,m.metal,x,y-.14,z,x*.49,y+.66,z*.49,.034,.02);rod(g,m.edge,x,y-.14,z,0,y-.3,0,.035,.025);}ring(g,m.edge,0,y+.48,0,w*.66,.025,n,Math.PI/2);gem(g,m.glass,0,y+.25,0,.15,.29,.15,1);break;}
 case 4:{rod(g,m.leather,0,-.62,0,0,.15,0,.065,.077);for(let j=0;j<2+v;j++)gem(g,j%2?m.edge:m.glass,Math.sin(j*2.4)*.13,.12+j*.14,Math.cos(j*2.4)*.10,.11,.23,.10);break;}
 case 5:{rod(g,m.metal,-.07,-.68,0,.10,.12,0,.055,.043);for(let j=0;j<v+2;j++){const x=.14+j*.07,y=.1+j*.13;slash(g,m.edge,x,y,.13,.33,.03);gem(g,m.glass,x+.03,y+.20,.13,.06,.105,.045);}break;}
 case 6:{gem(g,m.glass,0,.03,0,w+.03,w+.03,w+.03,1);for(let j=0;j<v+1;j++)ring(g,m.edge,0,.03,0,w+.13+j*.027,.029,9+v,j*1.33+.25,j*.83);for(let j=0;j<v;j++)gem(g,m.glass,w*Math.cos(j*2.1),.32+.11*j,w*Math.sin(j*2.1),.07,.125,.07);break;}
 case 7:for(const s of [-1,1]){branch(g,m.metal,0,y-.28,0,s,w+.21,.47,v);rod(g,m.edge,s*(w+.21),y+.19,0,s*(w+.14),y+.42,.03,.027,.014);}for(let j=0;j<v+2;j++){const x=(j-(v+1)/2)*.17;rod(g,m.edge,x,y+.15,0,x,y-.29-.08*(j%2),0,.01);gem(g,m.glass,x,y-.30-.08*(j%2),0,.085,.15,.085);}break;
 case 8:{const n=4+v;ring(g,m.metal,0,.42,0,w+.12,.043,n*2);for(let j=0;j<n;j++){const x=Math.sin(j*2*Math.PI/n),y=Math.cos(j*2*Math.PI/n);rod(g,m.edge,0,.42,0,x*(w+.2),.42+y*(w+.2),.02,.02);gem(g,m.glass,x*(w+.2),.42+y*(w+.2),.04,.085,.12,.08);}for(let j=0;j<=v;j++)gem(g,m.metal,.12*(j-v*.5),-.28-.1*(j%2),0,.065,.28,.065);break;}
 case 9:{plate(g,m.leather,[[-w,-.60],[w,-.60],[w+.07,.50],[-w,.62]],-.14,.18);for(let j=0;j<v+2;j++){const o=box(g,m.cloth,0,-.51+j*.05,.12,w*1.6,.05,.23);o.rotation.z=j*.09;}ring(g,m.edge,0,.06,.16,.18,.032,8+v);gem(g,m.glass,0,.05,.24,.14,.22,.08);break;}
 }
 if(v>=2){const c=m.glass;
  if(a<4||a===7){for(const side of [-1,1]){const xx=side*(.17+.024*v);slash(g,m.edge,xx,y-.06,.07,.22+.04*v,.035);gem(g,c,xx,y+.14,.096,.045,.085,.037);}}
  else if(a===6&&v===3){for(const x of [-.23,.23])gem(g,c,x,.17,.20,.064,.14,.050);}
  else if(a===9){for(const x of [-.16,.16])gem(g,c,x,.33,.25,.041,.071,.036);}
 }
 return g;}
function armor(a,v){const g=new T.Group(),m=palette(v),w=.45+a*.021,h=.59+v*.044;const f=m.cloth.clone();f.side=T.DoubleSide;
 plate(g,m.leather,[[-w,-.50],[-w*.68,.11],[-w,.45],[-w*.71,h],[w*.71,h],[w,.45],[w*.68,.11],[w,-.50]],-.19,.33);
 fabric(g,f,0,-.25,-.09,w+.12,.6+v*.11,v);
 switch(a){
 case 0:for(let j=0;j<3+v;j++){const y=.37-j*.11,x=(j%2?-.07:.07);plate(g,m.metal,[[x-w*.75,y],[x+w*.75,y],[x+w*.63,y-.07],[x,y-.17],[x-w*.63,y-.07]],.17,.047);}break;
 case 1:for(const s of [-1,1]){for(let j=0;j<v+2;j++)slash(g,m.edge,s*(w*.84+j*.08),.27-j*.08,.19,.39+j*.05,.13-j*.022);fabric(g,f,s*w*.71,.42,-.13,.22+.045*v,.70+v*.06,v); }gem(g,m.glass,0,.34,.29,.12,.22,.10);break;
 case 2:for(let j=0;j<v+3;j++){const x=(j-(v+2)/2)*.128;rod(g,m.edge,x,.48,.25,x*.58,-.36,.22,.029,.021,6);gem(g,m.glass,x,.25-((j+v)%3)*.12,.26,.064,.13,.07);}break;
 case 3:for(const s of [-1,1]){plate(g,m.metal,[[s*w*.09,.38],[s*w*.77,.55],[s*(w+.21+.055*v),.63],[s*(w+.23),.23],[s*w*.74,.13],[s*w*.5,.02]],.19,.11);for(let j=0;j<=v;j++)gem(g,m.glass,s*(w*.56+j*.093),.31+j*.034,.33,.082,.13,.062);}
 gem(g,m.glass,0,.02,.22,.13,.24,.10);break;
 case 4:for(let j=0;j<=v;j++)ring(g,j%2?m.edge:m.metal,0,.05,.255+j*.02,.20+j*.049,.027,8+v,j*.26,j*.41);gem(g,m.glass,0,.05,.39,.14,.21,.10,1);for(const s of [-1,1])fabric(g,f,s*.26,.27,-.17,.27+v*.02,.93,v);break;
 case 5:for(const s of [-1,1]){for(let j=0;j<v+3;j++){const x=s*(.13+.067*j),y=.49-j*.12;const q=box(g,m.metal,x,y,.19,.21,.16,.11);q.rotation.z=s*(.28+j*.04);gem(g,m.glass,s*(w*.68+j*.05),y,.14,.061,.11,.063);}fabric(g,f,s*w*.65,.23,-.11,.19,.8+v*.10,v);}
 }
 if(v>=3){const n=v===4?4:2;
  for(let j=0;j<n;j++){const x=(j-(n-1)*.5)*.09;
   plate(g,m.edge,[[x-.028,.18],[x,.23],[x+.028,.18],[x,.09]],.34,.03);
   gem(g,m.glass,x,.163,.394,.024,.039,.022);
  }
 }
 return g;}
function helm(a,v){const g=new T.Group(),m=palette(v),w=.32+v*.014,h=.26+v*.06,f=m.cloth.clone();f.side=T.DoubleSide;
 const c=part(g,new T.SphereGeometry(1,10,6,0,Math.PI*2,0,Math.PI*.75),a===0||a===4?m.cloth:m.metal,0,.02,0);c.scale.set(w,.32,.26);
 switch(a){
 case 0:for(const s of [-1,1]){fabric(g,f,s*.26,.15,-.08,.19+v*.02,.55+v*.10,v);slash(g,m.edge,s*.17,.15,.13,.22+.10*v,.20);}gem(g,m.glass,0,.22,.29,.093,.18,.07);break;
 case 1:for(let j=0,n=4+v;j<n;j++){const ang=j*2*Math.PI/n,x=w*Math.sin(ang),z=.23*Math.cos(ang);rod(g,m.metal,x,.08,z,x*1.28,.24+h*(1+(j%2)*.37),z*1.13,.038,.012);gem(g,m.glass,x*1.30,.25+h*(1+(j%2)*.37),z*1.15,.045,.11,.044);}break;
 case 2:for(const s of [-1,1]){for(let j=0;j<v+2;j++){const x=s*(.19+j*.073);slash(g,m.edge,x,.03+j*.075,.12,.38+j*.064,.07-j*.022);}gem(g,m.glass,s*.23,.19,.27,.09,.16,.065);}break;
 case 3:{plate(g,m.metal,[[-w,-.20],[-w,.13],[-.13,.25],[0,.13],[.13,.25],[w,.13],[w,-.20],[0,-.34]],.18,.07);for(let j=0;j<v+2;j++){const x=(j-(v+1)/2)*.10;gem(g,m.glass,x,.02+(j%2)*.055,.26,.049,.078,.045);}for(const s of [-1,1])branch(g,m.edge,s*.24,.08,.11,s,.19,h+.13,v);break;}
 case 4:for(let j=0;j<=v;j++)ring(g,m.edge,0,.13+j*.105,-.17,.30+j*.042,.023,10+v,j*.24,j*.37);fabric(g,f,0,.22,-.20,.35,.61+.09*v,v);gem(g,m.glass,0,.23+h,.02,.10,.22,.10,1);break;
 case 5:for(const s of [-1,1]){const k=w+.12;branch(g,m.metal,s*.19,.06,.01,s,k,.25+h,v);for(let j=0;j<=v;j++){const x=s*(.26+.074*j),y=.22+.081*j;branch(g,m.edge,x,y,-.08,s,.12,.24+j*.03,v);gem(g,m.glass,x+s*.05,y+.1,.07,.062,.105,.054);}}gem(g,m.glass,0,.22,.29,.10,.20,.085);break;
 }
 if(v>=3){for(const side of [-1,1]){
  const x=side*(w*.69);plate(g,m.edge,[[x-.04,.07],[x,.13],[x+.04,.07],[x,-.046]],.24,.03);
  gem(g,m.glass,x,.055,.276,.031,.055,.02);
  if(v===4)gem(g,m.glass,x+side*.06,.14,.22,.035,.076,.03);
 }}
 return g;}
const W=['Çatallı Fırtına Asası','Yörünge Asası','Yıldırım Dalı','Fırtına Kafesi','Damar Değneği','Akım Değneği','Fırtınagözü Küresi','Çan Asası','Dönen Mühür','Gök Yazmaları'];
const A=['Katmanlı Gök Zırhı','Rüzgâr Omuzluğu','Paratoner Zırhı','Çift Hücreli Zırh','Göz Duvarı Kaftanı','Yarık Levha'];
const H=['Sis Başlığı','Akım Tacı','Kanatlı Başlık','Siper Maskesi','Yörünge Tülü','Gök Boynuzu'];
const names=['Yitik','Fısıltı','Fırtınalı','Derin','Göksel'],out=[];
for(const [kind,list,n,build] of [['weapon',W,4,weapon],['armor',A,5,armor],['helm',H,5,helm]])for(let a=0;a<list.length;a++)for(let v=0;v<n;v++){
 const tier=n===4?[1,2,4,5][v]:v+1;
 out.push({id:`witch-${kind}-${a+1}-${v+1}`,name:`${names[tier-1]} ${list[a]}`,kind,tier,make:()=>build(a,v)});
}
return out;
}

 // Lightweight descriptors at open; geometry is created only for the selected model.
 let shelf;
 function catalog(){
  if(!shelf){
   const format=(rows,cls)=>Object.freeze(rows.map(e=>Object.freeze({...e,cls,make:()=>{const g=KMART538.finish(e.make(),cls,e.tier);g.userData.kmTextured538=true;return g;}})).concat(KMART538.list(cls)));
   shelf=seeded(0x529e,()=>({sovalye:format(knightSet(THREE),'sovalye'),cadi:format(witchSet(THREE),'cadi')}));
  }
  return shelf;
 }
 const ref={skeleton:{bones:['spine_01','spine_02','spine_03','head','upperarm_l','upperarm_r'].map(name=>({name}))}};
 function oldItem(id){
  const q=/^old-(sovalye|cadi)-(armor|helm|weapon)-(10|20|30|40|50|60|70|80|90|100)-([0-4])$/.exec(id);
  if(!q)return null;
  const [,cls,kind,l,f]=q,L=Number(l),F=Number(f);
  const d=cls==='sovalye'?OCAK451.at(kind,L/10,F):CADI452.registry.find(e=>e.slot===kind&&e.il===L&&e.f===F);
  if(!d)return null;
  return {id,cls,kind,name:d.name,tier:L/10,legacy:true,make(){
   const geometry=cls==='sovalye'?OCAK451.build(d,3,ref,GEAR223.rows.sovalye,'sword'):CADI452.preview(d,3,ref);
   if(!geometry)throw Error('Catalog geometry');
   geometry.deleteAttribute('skinIndex');geometry.deleteAttribute('skinWeight');
   const g=new THREE.Group();
   const material=new THREE.MeshPhongMaterial({vertexColors:true,shininess:24,side:THREE.DoubleSide});
   const mesh=new THREE.Mesh(geometry,material);
   if(kind==='weapon'&&(cls==='sovalye'||d.m!=='orb'))mesh.rotation.x=-Math.PI*.5;
   g.add(mesh);return g;
  }};
 }
 function list(cls){return catalog()[cls]||[];}
 function get(id){
  if(typeof id!=='string')return null;
  if(id.startsWith('old-'))return oldItem(id);
  return list(id.startsWith('knight-')||id.startsWith('sovalye-')?'sovalye':'cadi').find(e=>e.id===id)||null;
 }
 function dispose(g,shared){
  const geometries=new Set(),materials=new Set();
  g.traverse(m=>{if(m.isMesh){geometries.add(m.geometry);for(const t of [].concat(m.material))materials.add(t);}});
  for(const g of geometries)g.dispose();
  if(!shared)for(const m of materials)m.dispose();
 }
 function draw(e,canvas,turn){
  const size=256,s=new THREE.Scene(),cam=new THREE.OrthographicCamera(),g=e.make();
  const shade=new THREE.Color(e.cls==='cadi'?0x20282b:0x282624);
  s.background=shade;
  const light=(color,power,x,y,z)=>{const l=new THREE.DirectionalLight(color,power);l.position.set(x,y,z);s.add(l);};
  light(0xffcc92,1.4,-3,5,6);light(0xa6c6ff,.62,4,2,5);light(0x83cdbc,1.2,2,4,-4);
  s.add(new THREE.HemisphereLight(0xe6e0d5,0x414757,.51));
  const box=new THREE.Box3().setFromObject(g),mid=box.getCenter(new THREE.Vector3()),pivot=new THREE.Group();
  const ext=box.getSize(new THREE.Vector3()),range=Math.max(ext.x,ext.y,ext.z);
  if(!(range>.00001&&Number.isFinite(range)))throw Error('Catalog bounds');
  g.position.sub(mid);pivot.add(g);if(e.kind==='weapon')pivot.rotation.z=-.16;s.add(pivot);
  const a=.40+turn;cam.position.set(Math.sin(a)*4,.91,Math.cos(a)*4);cam.lookAt(0,0,0);
  cam.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(pivot);let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity;
  const point=new THREE.Vector3();for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z]){
   point.set(x,y,z).applyMatrix4(cam.matrixWorldInverse);left=Math.min(left,point.x);right=Math.max(right,point.x);bottom=Math.min(bottom,point.y);top=Math.max(top,point.y);}
  const h=Math.max(right-left,top-bottom)*.61,cx=(left+right)*.5,cy=(bottom+top)*.5;
  cam.left=cx-h;cam.right=cx+h;cam.bottom=cy-h;cam.top=cy+h;cam.near=.01;cam.far=100;cam.updateProjectionMatrix();
  const prev=renderer.getRenderTarget(),face=renderer.getActiveCubeFace(),mip=renderer.getActiveMipmapLevel();
  const vp=renderer.getViewport(new THREE.Vector4()),sc=renderer.getScissor(new THREE.Vector4()),clip=renderer.getScissorTest(),auto=renderer.autoClear;
  const target=new THREE.WebGLRenderTarget(size,size,{depthBuffer:true});
  target.texture.encoding=THREE.sRGBEncoding;
  try{
   renderer.setRenderTarget(target);renderer.setScissorTest(false);renderer.autoClear=true;renderer.render(s,cam);
   const pix=new Uint8Array(size*size*4);renderer.readRenderTargetPixels(target,0,0,size,size,pix);
   const ctx=canvas.getContext('2d'),image=ctx.createImageData(size,size),stride=size*4;
   for(let y=0;y<size;y++)image.data.set(pix.subarray(y*stride,(y+1)*stride),(size-1-y)*stride);
   ctx.putImageData(image,0,0);
  }finally{
   renderer.setRenderTarget(prev,face,mip);renderer.setViewport(vp);renderer.setScissor(sc);renderer.setScissorTest(clip);renderer.autoClear=auto;
   target.dispose();dispose(g,e.cls==='sovalye'&&!e.legacy&&!g.userData.kmTextured538);
  }
 }
 function show(id,host){
  const e=get(id);if(!host||!e)return ()=>{};
  const canvas=document.createElement('canvas'),controls=document.createElement('div'),prev=document.createElement('button'),next=document.createElement('button');
  canvas.width=canvas.height=256;canvas.className='kmEquipCanvas529';canvas.setAttribute('role','img');canvas.setAttribute('aria-label',e.name);
  canvas.style.cssText='display:block;width:100%;max-width:250px;height:auto;aspect-ratio:1;object-fit:contain;margin:auto;border-radius:5px;background:#242424';
  controls.style.cssText='display:flex;align-items:center;justify-content:center;gap:6px;margin:3px 0';
  for(const [button,ar,tx] of [[prev,-1,'←'],[next,1,'→']]){
   button.type='button';button.className='btn sm';button.style.minHeight='38px';button.textContent=tx;
   button.setAttribute('aria-label',T16(ar<0?'Modeli sola çevir':'Modeli sağa çevir',ar<0?'Rotate model left':'Rotate model right'));
   controls.appendChild(button);
  }
  host.replaceChildren(canvas,controls);
  let turn=0;
  function paint(){
   try{seeded(0x529f,()=>draw(e,canvas,turn));}
   catch(_){const ctx=canvas.getContext('2d');ctx.fillStyle='#242424';ctx.fillRect(0,0,256,256);ctx.fillStyle='#e6dcc8';ctx.textAlign='center';ctx.font='13px system-ui';ctx.fillText(T16('3B önizleme açılamadı','3D preview unavailable'),128,127);}
  }
  prev.onclick=()=>{turn-=Math.PI/4;paint();};next.onclick=()=>{turn+=Math.PI/4;paint();};
  // The offscreen draw is synchronous and temporary; no extra context or game-loop hook.
  paint();
  return ()=>{prev.onclick=next.onclick=null;canvas.remove();controls.remove();};
 }
 return Object.freeze({list,get,show,canShow:id=>!!get(id)});
})();
