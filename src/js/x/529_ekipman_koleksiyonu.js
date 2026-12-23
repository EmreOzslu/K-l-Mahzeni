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
  const m=new T.Mesh(geo,mat[c]||c);m.position.set(x,y,z);g.add(m);return m;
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
 // Curved pressed shell patches, with an inner return at the exposed edges.
 function shell(g,n,h,point,m,wall=.026){
  const p=[],uv=[],id=[],stride=n+1,count=stride*(h+1);
  for(let layer=0;layer<2;layer++)for(let y=0;y<=h;y++)for(let x=0;x<=n;x++){
   const q=point(x/n,y/h);p.push(q[0],q[1],q[2]-(layer?(q[2]<0?-wall:wall):0));uv.push(x/n,y/h);
  }
  const quad=(a,b,c,d)=>id.push(a,b,c,a,c,d);
  for(let y=0;y<h;y++)for(let x=0;x<n;x++){
   const a=y*stride+x,b=a+1,c=b+stride,d=a+stride;
   quad(a,b,c,d);quad(count+d,count+c,count+b,count+a);
  }
  for(let y=0;y<=h;y++)for(let x=0;x<=n;x++){
   const a=y*stride+x;
   if(x<n&&(y===0||y===h))quad(a,a+count,a+count+1,a+1);
   if(y<h&&(x===0||x===n))quad(a,a+stride,a+stride+count,a+count);
  }
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(id);geo.computeVertexNormals();
  const mesh=add(g,geo,m);
  if(mesh.material.side!==T.DoubleSide){mesh.material=mesh.material.clone();mesh.material.side=T.DoubleSide;}
  return mesh;
 }
 const knightArmorMat541=[
  [0x4f6d67,0x324a46,0x8e9271,0x274539,0x446957],
  [0x6a4638,0x514134,0xa57c58,0x552e25,0x8a583d],
  [0x7e6642,0x505344,0xbaa27a,0x342f28,0x8e5739],
  [0x455759,0x394b4d,0x9c9b80,0x42291f,0x4a7280],
  [0x5c5265,0x454052,0x9a8f83,0x352b43,0x6f5a78],
  [0x784b3e,0x513c37,0xb39664,0x3c4a41,0x914e38]
 ].map((row,i)=>row.map((color,k)=>{
  const m=new T.MeshStandardMaterial({color,metalness:k===3?.04:k===0&&i===1?.20:.61,roughness:k===3?.92:k===0&&i===1?.83:.57});
  m.userData={role:k===3?'cloth':k===0&&i===1?'leather':'metal',family:i};return m;
 }));
 function makeArmor(a,j){
  const g=new T.Group(),[_,sw,h,pa]=armor[a],width=(.472+.013*j)*sw,top=.445*h,lower=-(.43+.03*j)*h;
  const [base,dark,rim,lining,enamel]=knightArmorMat541[a];g.userData.kmFamily541=a;
  g.userData.kmTorsoWrap541=true;
  const tilt=.018*(a-2);
  const shape=(t,u)=>{const a0=(t-.5)*2,rr=Math.abs(a0),sn=Math.sin(u*Math.PI),upper=width*(.79+.16*sn+.122*u-.136*Math.exp(-(((u-.25)/.19)**2)));
   return [a0*upper+(1-u)*tilt,lower+(top-lower)*u+.073*Math.sin(t*Math.PI)*u-.125*(1-rr)*u**6-.05*Math.cos(a0*Math.PI)*((1-u)**4),
    .091+.181*Math.pow(Math.max(0,1-rr*rr),.72)+.063*sn*Math.pow(Math.max(0,1-rr),.64)+.019*u];};
  // Pressed chest dome with a low neckline at centre and closed side returns.
  shell(g,13,6,shape,base,.025);
  shell(g,10,5,(x,y)=>{const [u,v,z]=shape(x,y);return [u*.99,v-.011,-z*.94];},dark,.022);
  for(const side of [-1,1]){
   shell(g,5,3,(t,u)=>{
    const p=shape(side>0?1:0,u);
    const curve=Math.sin(t*Math.PI);return [p[0]+side*.039*curve,p[1]-.025,(1-1.94*t)*p[2]];
   },lining,.021);
   // Rounded, asymmetrically hinged shoulder cups; each lame opens toward
   // the arm in crescent shapes rather than repeating a straight horizontal rib.
   const tall=side===((a+j)%2?-1:1)?1:.78,origin=side*(width*.88+.013);
   for(let k=0;k<Math.min(1+j,3);k++){
    const rr=(.187+.019*pa)*tall*(1-.11*k),hh=(.135+.026*pa)*tall;
    const pauldron=(t,u)=>{
     const ang=(t-.5)*2.45,lip=Math.sin(u*Math.PI*.5),tip=Math.cos(ang);
     return [origin+side*(.016+rr*lip*tip+k*.016),top-.095+hh*Math.cos(u*1.66)*tip-k*.056-.035*Math.abs(Math.sin(ang)),.028+rr*.93*Math.sin(ang)*lip];
    };
    shell(g,7,3,pauldron,k===0?(j<2?dark:base):(k===1?lining:dark),.019);
    if(k===0||j>=3)edge(g,Array.from({length:7},(_,i)=>{const p=pauldron(i/6,1);p[2]+=.009;return p;}),.009,k===0&&j>=2?rim:dark);
   }
   for(let k=0;k<Math.min(2+j,4);k++){const p=shape(.5+side*(.31-.037*k),.61-.064*k);pin(g,p[0],p[1],p[2]+.019,.012+k*.002,j>=3?2:1);}
  }
  // Overlapping descending fauld: tapered, oblique lames only at waist.
  for(let k=0;k<2+Math.min(1,j);k++){
   const lame=(x,y)=>{
    const t=.12+x*.76,rr=Math.abs(2*x-1),p=shape(t,.29-.076*k-y*.097);
    return [p[0]*(1+.032*k),p[1]-.035*Math.sin(x*Math.PI)-.015*Math.cos(x*Math.PI)*tilt*30,p[2]+.013+k*.009+.025*Math.sin(y*Math.PI*.8)*(1-rr*.55)];
   };
   shell(g,10,2,lame,k%2?lining:dark,.016);
   if(k===0||j>=3)edge(g,Array.from({length:7},(_,i)=>{const p=lame(i/6,1);p[2]+=.006;return p;}),.008,j>=3?rim:dark);
  }
  // Family marks are chased into the chest plane, not clipped-on trophies.
  const trails=[
   [[[.22,.62],[.35,.51],[.48,.62],[.61,.51],[.76,.64]]], // Sarnıç: lockstep water mark
   [[[.24,.78],[.40,.61],[.54,.58],[.70,.40]],[[.31,.48],[.49,.55],[.59,.72]]], // Kül: split seam
   [[[.23,.53],[.35,.68],[.50,.77],[.65,.68],[.78,.53]],[[.38,.45],[.50,.42],[.62,.45]]], // Çan: lip
   [[[.23,.47],[.30,.66],[.44,.71]],[[.56,.71],[.70,.66],[.77,.47]]], // Köprü: twin arches
   [[[.34,.45],[.39,.70],[.48,.51],[.56,.73],[.66,.47]]], // Koro: rhythm
   [[[.25,.55],[.41,.58],[.53,.74],[.56,.53],[.75,.47]],[[.36,.48],[.50,.38],[.65,.46]]] // Ocak: coal tongues
  ][a];
  for(const [i,q] of trails.entries()){
   if(i&&j<2)continue;
   edge(g,q.map(([u,v])=>{const w=shape(u,v);w[2]+=.007;return w;}),j<2?.006:.011,j>=3?rim:enamel);
  }
  if(j>=3){
   const p=shape(.5,.67);loop(g,p[0],p[1],p[2]+.012,.074+j*.006,.011,rim,.79,1.17);
   pin(g,p[0],p[1],p[2]+.031,.039+j*.004,4);
   if(j>=4)for(const side of [-1,1]){const u=shape(.5+side*.167,.68);pin(g,u[0],u[1],u[2]+.021,.022,4);}
  }
  return g;
 }
 const helm=[
 ['Kör Mazgal',.94,1.00],['Kül Yüzlüğü',1,1.08],['Kor Miğferi',.88,1.16],
 ['Nöbet Tokası',1.08,.98],['Kuyu Tacı',1.12,1.03],['Çan Maskesi',.98,1.15]
 ];
 function makeHelm(a,j){
  const g=new T.Group(),[_,fw,fh]=helm[a],rx=(.34+j*.012)*fw,ry=(.315+j*.017)*fh,rz=.291+j*.012;
  // Kettle brim, sallet, barbute, nasal helm, bascinet and armet families.
  const cut=[1.62,1.95,1.79,1.64,1.88,1.96][a],tail=[.015,.12,.062,.028,.085,.052][a];
  const bell=(t,u)=>{
   const ang=2*Math.PI*t,front=Math.cos(ang),side=Math.sin(ang);
   const phi=.04+(cut+(front<0?tail:-tail)*Math.abs(front))*u;
   const scale=Math.pow(Math.sin(phi),.90),point=a===4?.065:a===2?.040:.015;
   return [rx*side*scale*(.97+.035*Math.sin(Math.PI*u)),.046+ry*Math.cos(phi)+point*(1-u)**2,
    rz*front*scale*(front<0?1+tail*u:.94)-.044];
  };
  shell(g,18,8,bell,j<2?0:1,.022);
  const topRim=(t,u)=>{
   const d=bell(t,1),ang=t*Math.PI*2,front=Math.cos(ang),wide=a===0?.132:a===1?.056:a===3?.090:.041;
   const base=wide*(.81+.19*Math.abs(front))*(.79+.10*j);
   return [d[0]+Math.sin(ang)*base*u,d[1]-u*(a===0?.047:.027)+Math.sin(ang*2)*.012*u,d[2]+front*base*u];
  };
  shell(g,18,2,topRim,j>=3?2:1,.019);
  // Face opens in distinct ways: cheek guards don't read as robot mouth grille.
  if(a!==0||j>=2){
   for(const side of [-1,1]){
    const cheek=(t,u)=>{
     const ang=side*(.27+(1-t)*1.26),lift=(a===1?.15:a===2?.21:a===4?.175:.13)*(1+.055*j);
     const pinch=1-u*(a===2?.045:.18),xx=side*.024*(1-u);
     return [Math.sin(ang)*rx*pinch+xx,.084-u*lift-(a===2?.060:.017)*t+Math.sin(t*Math.PI)*.022,
      Math.cos(ang)*rz*(1-.09*u)-.025+.014*Math.sin(Math.PI*u)];
    };
    shell(g,8,4,cheek,j<2?0:1,.022);
    if(j>=1)edge(g,Array.from({length:8},(_,i)=>{const p=cheek(i/7,.12);p[2]+=.012;return p;}),.009,j>=3?2:1);
   }
  }
  if(a===3||a===4){
   const nasal=(t,u)=>[(t-.5)*(.078+.013*j)*(1-u*.63),.136-u*.189,rz-.008+.036*Math.sin(u*Math.PI*.7)];
   shell(g,4,4,nasal,1,.018);
  }
  if(a===1||a===5){
   const visor=(t,u)=>{const ang=(t-.5)*1.60;return [Math.sin(ang)*rx*.99,.046-u*.137+.025*Math.sin(Math.PI*t),rz*Math.cos(ang)+.042*Math.sin(Math.PI*u)-.004];};
   shell(g,12,4,visor,j<2?0:1,.019);
   if(j>=2)for(const s of [-1,1])pin(g,s*rx*.69,.015,rz*.76,.021,2);
  }
  // Broad low embossed crest on a dome, not antenna spikes.
  if(j>=2){
   const band=Array.from({length:11},(_,i)=>{const u=.88-i*.074,q=bell(i<5?0:.5,Math.abs(u-.48)*1.70);q[1]+=.009;return q;});
   // Split front/back at apex, avoiding a straight unsupported bar.
   edge(g,band.slice(0,5),.016,j>=3?2:1);edge(g,band.slice(6),.016,j>=3?2:1);
  }
  if(j>=3){
   const jewel=bell(0,.72);jewel[2]+=.018;
   pin(g,jewel[0],jewel[1],jewel[2],.033+j*.004,4);
   if(j===4)for(const side of [-1,1]){const q=bell(side*.11,.80);pin(g,q[0],q[1],q[2]+.018,.020,4);}
  }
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
// Dyed cloth and weathered metals share the same ash-dark values; each
// atelier gets its own stitching, clasp and construction motifs.
const cloth541=[
 [0x3d5b53,0x557b72,0x789787,0x9a896d], [0x4b455f,0x685c78,0x85829a,0xac9076],
 [0x544434,0x6c5944,0x88917a,0xa98356], [0x354d62,0x4d6680,0x7d8fa1,0x887180],
 [0x543845,0x715164,0x9a7a89,0x9c8264], [0x425645,0x60705d,0x889685,0xb19a6c]
];
function armor(a,v){
 const g=new T.Group(),origin=palette(v),row=cloth541[a];
 const tone=(color,metalness,roughness,role)=>{const m=new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide});m.userData={role,tier:v+1,family:a};return m;};
 const soft=tone(row[0],.035,.91,'cloth'),ribbon=tone(row[1],.035,.87,'cloth'),
   scale=tone(row[2],a===0||a===4?.22:.53,.64,'oxidized-metal'),clasp=tone(row[3],.55,.51,'weathered-silver');
 g.userData.kmFamily541=a;g.userData.kmTorsoWrap541=true;
 function fitted(nx,ny,point,m,lining=0){
  const p=[],uv=[],ix=[],w=nx+1,N=w*(ny+1);
  for(let layer=0;layer<(lining?2:1);layer++)for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   const [x,y,z]=point(i/nx,j/ny),back=layer?lining:0;
   p.push(x*(1-back),y,z*(1-back));uv.push(i/nx,j/ny);
  }
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
   const A=j*w+i,B=A+1,C=B+w,D=A+w;
   ix.push(A,B,C,A,C,D);if(lining)ix.push(A+N,D+N,C+N,A+N,C+N,B+N);
  }
  if(lining)for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   const A=j*w+i;
   if(i<nx&&(!j||j===ny))ix.push(A,A+N,A+1+N,A,A+1+N,A+1);
   if(j<ny&&(!i||i===nx))ix.push(A,A+w,A+w+N,A,A+w+N,A+N);
  }
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(ix);geo.computeVertexNormals();return part(g,geo,m);
 }
 const radius=.427+a*.013+v*.006,depth=.265+a*.007,high=.565+v*.029,low=-.495-v*.024;
 // Continuous darted tunic: full depth, fitted waist, open neckline.
 function body(t,u,proud=0){
  const ang=2*Math.PI*t,front=Math.cos(ang),side=Math.sin(ang),fold=.012*Math.cos(ang*6+u*7+a*.32);
  const waist=Math.exp(-(((u-.315)/.185)**2));
  const xr=radius*(.89+.16*u-.225*waist),zr=depth*(.90+.17*u-.17*waist);
  const topline=-(front>0?.133:.064)*Math.pow(Math.abs(front),4)*Math.pow(u,8);
  return [side*(xr+proud+fold),low+(high-low)*u+topline,front*(zr+proud+fold)+(front>0?.035:0)*Math.sin(Math.PI*u)**2];
 }
 fitted(22,10,body,soft,.065);
 // Wrap seam, shoulder gussets and a placket keep every visual firmly sewn.
 const hem=(x,y)=>body(x,.071+.056*y+.022*Math.sin(x*Math.PI*2),.022);
 fitted(18,2,hem,ribbon,.048);
 const neckline=(x,y)=>body(x,.894+.081*y,.026);
 fitted(18,2,neckline,a%2?scale:ribbon,.04);
 const rearYoke=(x,y)=>body(.28+x*.44,.80+.10*y+.028*Math.sin(Math.PI*x),.024);
 fitted(9,2,rearYoke,scale,.04);
 for(const s of [-1,1]){
  const side=s*.245;
  const cup=(x,y)=>{
   const u=.70+.258*y,arm=(x-.5)*.184;const p=body(side+arm,u,.018);
   p[0]+=s*(.049+.015*v)*Math.sin(Math.PI*y)*Math.sin(Math.PI*x);p[1]+=.029*Math.sin(Math.PI*x)*y;
   return p;
  };
  fitted(8,4,cup,a===0||a===4?ribbon:scale,.045);
  if(v>=2){
   const bind=(x,y)=>body(side+(x-.5)*.192,.757+.038*y+.033*Math.sin(x*Math.PI),.044);
   fitted(8,2,bind,clasp,.05);
  }
 }
 const shapes=[
  [[[.02,.706],[.072,.66],[.10,.55]], [[-.025,.69],[-.066,.64],[-.088,.54]]], // cloud pleats
  [[[-.10,.80],[-.02,.66],[.078,.62]],[[.09,.56],[.025,.48],[-.052,.39]]], // crossed draft
  [[[-.07,.79],[-.017,.72],[-.037,.59],[.025,.59],[-.005,.44]],[[.058,.75],[.083,.657],[.050,.54]]], // conductor
  [[[-.088,.56],[-.075,.70],[-.034,.76],[-.012,.64]], [[.087,.56],[.074,.70],[.03,.76],[.01,.64]]], // twin cells
  [[[-.083,.60],[-.050,.72],[0,.76],[.050,.72],[.083,.60]], [[.082,.60],[.050,.53],[0,.50],[-.050,.53],[-.083,.60]]], // eye
  [[[-.10,.73],[-.03,.68],[.018,.59],[.08,.55]], [[-.067,.54],[-.034,.44],[.054,.41]]], // split plate
 ][a];
 for(const [k,trail] of shapes.entries()){
  if(k&&v===0&&a!==3)continue;
  const patch=(x,y)=>{
   const n=trail.length-1,t=x*n,i=Math.min(n-1,Math.floor(t)),f=t-i,[p0,q0]=trail[i],[p1,q1]=trail[i+1],sine=Math.sin(Math.PI*x);
   return body(p0+(p1-p0)*f+(y-.5)*(.020+.011*sine),q0+(q1-q0)*f+(y-.5)*.033,.039+.008*v);
  };
  fitted(5+v,2,patch,k||v<2?ribbon:clasp,.055);
 }
 // Rank of the piece dictates its inlaid focus, never hovering in space.
 const focus=body(a===1?.036:a===5?-.025:0,a===4?.62:.65,.054);
 gem(g,v>=3?origin.glass:clasp,focus[0],focus[1],focus[2],.030+.007*v,.034+.014*v,.014+.004*v,v>=3?1:0);
 if(v>=3)for(const q of [-1,1]){
  const p=body(q*(.058+.012*(a%2)),.655-.028*(a%3),.063);
  gem(g,origin.glass,p[0],p[1],p[2],.021+.004*v,.030+.006*v,.017);
 }
 return g;
}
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
 let shelf,lookup,witchLegacy;
 function catalog(){
  if(!shelf){
   const format=(rows,cls)=>Object.freeze(rows.map(e=>Object.freeze({...e,cls,make:()=>{const g=KMART538.finish(e.make(),cls,e.tier);g.userData.kmTextured538=true;return g;}})).concat(KMART538.list(cls)));
   shelf=seeded(0x529e,()=>({sovalye:format(knightSet(THREE),'sovalye'),cadi:format(witchSet(THREE),'cadi')}));
  }
  return shelf;
 }
 const ref={skeleton:{bones:['spine_01','spine_02','spine_03','head','upperarm_l','upperarm_r'].map(name=>({name}))}};
 function oldDesign(id){
  const q=/^old-(sovalye|cadi)-(armor|helm|weapon)-(10|20|30|40|50|60|70|80|90|100)-([0-4])$/.exec(id);
  if(!q)return null;
  const [,cls,kind,l,f]=q,L=Number(l),F=Number(f);
  if(cls==='sovalye')return OCAK451.at(kind,L/10,F)||null;
  if(!witchLegacy){witchLegacy=new Map();for(const e of CADI452.registry){const k=e.slot+'-'+e.il+'-'+e.f;if(!witchLegacy.has(k))witchLegacy.set(k,e);}}
  return witchLegacy.get(kind+'-'+L+'-'+F)||null;
 }
 function oldItem(id){
  const d=oldDesign(id);if(!d)return null;
  const cls=d.cls,kind=d.slot;
  return {id,cls,kind,name:d.name,tier:(d.level||d.il)/10,legacy:true,make(){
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
 // Valid classes own immutable ordered descriptors. Unknown/prototype keys do not initialize the shelf.
 function list(cls){return cls==='sovalye'||cls==='cadi'?catalog()[cls]:[];}
 function get(id){
  if(typeof id!=='string')return null;
  if(id.startsWith('old-'))return oldItem(id);
  const cls=id.startsWith('knight-')||id.startsWith('sovalye-')?'sovalye':'cadi';
  if(!lookup)lookup=new Map();
  if(!lookup.has(cls)){const index=new Map();for(const e of list(cls))if(!index.has(e.id))index.set(e.id,e);lookup.set(cls,index);}
  return lookup.get(cls).get(id)||null;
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
 return Object.freeze({list,get,show,canShow:id=>typeof id==='string'&&!!(id.startsWith('old-')?oldDesign(id):get(id))});
})();
