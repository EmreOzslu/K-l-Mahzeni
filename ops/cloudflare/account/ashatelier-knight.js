(() => {
'use strict';
const styles=[
 ['166a69','9ccccc','163333','317a6d','Dalgakıran','Yemin','Çapa','Sığınak','Gediksiz'],
 ['603347','d8a05d','271f2d','9d4247','Kızıl Ayin','Köz Pususu','Kara Sancak','Akşam Yargısı','Kül Mührü'],
 ['354658','c7d8da','182432','518ac5','Ayaz Nöbeti','Kış Kalesi','Gümüş Yemini','Buz Eşiği','Kuzey Tacı'],
 ['8b5739','ffbf62','302223','b85929','Ocak Hanedanı','Solmuş Tunç','Kızıl Karakol','Son Örs','Alev Kırağı'],
 ['4c7241','bcc982','25281d','6d9e42','Diken Tepesi','Orman Hükmü','Yaban Yemini','Kök Nöbeti','Kapalı Vadi'],
 ['322756','b88bd8','211524','7956b9','Sönük Yıldız','Alacakaranlık','Kayıp Taht','Mor Ferman','Derin Hüküm']
];
const families={
 helm:['Tepeli Vizör','Kapalı Mazgal','Boynuzlu Tolga','Taçlı Miğfer','Yaprak Siper','Eğimli Sallet'],
 weapon:['İki Elli Kılıç','Savaş Baltası','Ağır Gürz','Yontu Kılıç','Örs Çekici','Uzun Glaiv'],
 armor:['Zırh Levhası','Zincir Ceket','Katlı Pul Zırh','Kraliyet Zırhı','Bağlı Deri Yelek','Kalkanlı Brigandin'],
 boots:['Mafsallı Çizme','Yüksek Grev','Kısa Pabuç','Örgülü Tozluk','Mahmuzlu Çizme','Yivli Zırh Çizmesi'],
 gloves:['Mafsallı Eldiven','El Kalkanı','Örgü Elcik','Katlı Eldiven','Tırtıklı Gauntlet','Siperli Eldiven']
};
const attachments={helm:['head'],weapon:['hand_r'],armor:['spine_03','pelvis','clavicle_l','clavicle_r'],boots:['foot_l','foot_r'],gloves:['hand_l','hand_r']};
const items=Object.entries(families).flatMap(([slot,names])=>names.flatMap((family,f)=>Array.from({length:5},(_,v)=>({id:`knight-${slot}-${f+1}${v+1}`,name:styles[f][4+v]+' · '+family,slot,family,design:f,variant:v,tier:[1,20,40,60,80][v],attachments:attachments[slot]}))));
const axes={body:[0,1.27,0],head:[0,1.64,.005],footL:[.12,.12,0],footR:[-.12,.12,0],handL:[.32,.97,.025],handR:[-.32,.97,.025]};
function fabricate(T,i,quality='high'){
 const f=i.design,v=i.variant,q=quality==='low'?6:10; if(!Number.isInteger(f)||!styles[f]||!Number.isInteger(v)||v<0||v>4) throw new TypeError('Invalid equipment');
 const rough=[.45,.29,.36,.44,.52,.34][f], cols=styles[f].slice(0,4).map((s,j)=>new T.Color('#'+s).convertSRGBToLinear().multiplyScalar([.89,1,.65,.72][j]));
 const channels=new Map(), group=new T.Group();group.name=i.id;
 function add(g,c,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,bone=i.attachments[0]){
   const key=bone+'|'+(c===2?'cloth':'metal');let out=channels.get(key);
   if(!out)channels.set(key,out={p:[],n:[],c:[],bone,cloth:c===2});
   const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)),nm=new T.Matrix3().getNormalMatrix(m);
   const a=g.attributes.position,n=g.attributes.normal,jj=g.index,u=new T.Vector3(),w=new T.Vector3(),color=cols[c];
   for(let k=0;k<(jj?jj.count:a.count);k++){let j=jj?jj.getX(k):k;u.fromBufferAttribute(a,j).applyMatrix4(m);w.fromBufferAttribute(n,j).applyMatrix3(nm).normalize();out.p.push(u.x,u.y,u.z);out.n.push(w.x,w.y,w.z);out.c.push(color.r,color.g,color.b);}
   g.dispose();
 }
 function box(x,y,z,w,h,d,c=0,rx=0,ry=0,rz=0,bone){add(new T.BoxGeometry(w,h,d),c,x,y,z,1,1,1,rx,ry,rz,bone);}
 function orb(x,y,z,w,h,d,c=0,bone){add(new T.SphereGeometry(1,q,Math.max(4,q>>1)),c,x,y,z,w,h,d,0,0,0,bone);}
 function pipe(x,y,z,r1,r2,h,c=0,bone,rx=0,ry=0,rz=0){add(new T.CylinderGeometry(r1,r2,h,q,1),c,x,y,z,1,1,1,rx,ry,rz,bone);}
 function plate(x,y,z,shape,d,c=0,rz=0,bone,ry=0){
  let s=new T.Shape();shape.forEach(([u,w],j)=>j?s.lineTo(u,w):s.moveTo(u,w));s.closePath();
  const b=Math.min(d*.24,.007);
  add(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:1,steps:1,curveSegments:1}),c,x,y,z,1,1,1,0,ry,rz,bone);
 }
 function oval(x,y,z,rx,ry,t,c=1,bone,tilt=0){add(new T.TorusGeometry(1,t,q>6?5:3,q+4),c,x,y,z,rx,ry,.4,0,0,tilt,bone);}
 function pin(x,y,z,r=.012,c=1,bone){orb(x,y,z,r,r,r*.69,c,bone);}
 function shape(w,h,cut=.55,point=.32){
   return [[-w*.50,h*.5],[w*.50,h*.50],[w*cut,h*.10],[w*.35,-h*.35],[w*point,-h*.5],[-w*point,-h*.5],[-w*.35,-h*.35],[-w*cut,h*.10]];
 }
 function sigil(x,y,z,r,bone){const ns=[6,4,8,8,5,10][f],p=[]; for(let j=0;j<ns;j++){let a=j*2*Math.PI/ns,rr=r*(j%2?(.36+v*.06):1);p.push([rr*Math.sin(a),rr*Math.cos(a)]);}plate(x,y,z,p,.008,1,v*.13,bone);pin(x,y,z+.013,r*.26,3,bone);}
 if(i.slot==='helm'){
   const wid=[.124,.131,.138,.125,.123,.129][f]+v*.004, ht=[.137,.145,.150,.119,.132,.139][f]+v*.006;
   orb(0,1.652,.007,wid,ht,.105+v*.005,0);
   orb(0,1.612,-.014,wid*.95,.115,.110,2);
   plate(0,1.595,.095,[[-wid*.91,.035],[-wid*.68,.068],[-.032,.048],[0,.023],[.032,.048],[wid*.68,.068],[wid*.91,.035],[wid*.76,-.046],[.04,-.09],[-.04,-.09],[-wid*.76,-.046]],.020,0);
   for(const s of [-1,1]){
     box(s*.061,1.645,.117,.080,.012+v*.002,.010,2,0,0,s*(.07+.06*f));
     for(let j=0;j<3+v;j++) pin(s*(.051+j*.016),1.593+(j%2)*.013,.123,.0075,1);
     if(f===0) plate(s*.112,1.675,.036,[[0,.04],[s*(.04+v*.006),.01],[s*.03,-.11],[0,-.079]],.016,1,0,undefined,s*.15);
     if(f===1) for(let j=0;j<3+v;j++)box(s*(.026+.018*j),1.59,.136,.006,.047-.004*j,.009,1,0,0,s*.12);
     if(f===2) for(let j=0;j<3;j++)pipe(s*(.11+j*.033),1.737+j*(.032+v*.004),-.006+j*.009,.019-j*.006,.026-j*.005,.066+v*.004,1,undefined,0,0,-s*(.63-j*.24));
     if(f===3) for(let j=0;j<2+v;j++){let x=s*(.025+.023*j);plate(x,1.762,.039,[[-.014,-.016],[.014,-.016],[.008,.026],[0,.062+v*.009],[-.007,.026]],.015,1,-s*.14);}
     if(f===4)plate(s*.081,1.741,.053,[[0,-.025],[s*.052,.015],[s*(.084+v*.011),.091],[s*.011,.054],[-s*.019,.008]],.014,3,0,undefined,s*.19);
     if(f===5) plate(s*.092,1.62,-.035,[[0,.047],[s*.028,.028],[s*(.057+v*.012),-.033],[s*.026,-.090],[-s*.013,-.067]],.020,1,0,undefined,s*.32);
   }
   const Crest=f===0||v>=3;
   if(Crest) plate(0,1.78,0,[[0,-.040],[.03,-.033],[.022,.059+v*.009],[0,.090+v*.013],[-.024,.037],[-.029,-.034]],.055,v>=2?1:3);
   sigil(0,1.692,.109,.018+v*.003,'head');
 }else if(i.slot==='weapon'){
   const L=[.74,.50,.53,.81,.56,.78][f]+v*.052,x=-.326,z=.036,y=1.026, reach=y+L;
   pipe(x,y-.053,z,.021,.023,.25+v*.019,2);
   for(let j=0;j<8+v;j++) box(x,y-.17+j*.024,z+.021,.040,.009,.009,j%3===0?1:2,0,0,j%2?.16:-.16);
   const w=.12+v*.019;
   pipe(x,y-.198-v*.01,z,.048,.028,.06,0);sigil(x,y-.20-v*.009,z+.045,.036,'hand_r');
   if(f===0||f===3||f===5){
    const k=f===3?1.42:f===5?.77:1,tail=f===5?.56:.046;
    if(f===5){
     // From the leather grip at y-.053 through the end of the blade socket at y+.69.
     pipe(x,y+.292,z,.025,.029,.752,2);
     box(x,y+.294,z+.018,.016,.686,.020,0);
     for(const j of [0,1,2,3,4])pipe(x,y+.076+j*.128,z,.030+v*.0012,.030+v*.0012,.024,j%2?3:1);
     pipe(x,y+.618,z,.033,.028,.099,0);
    } else {
     // Short ricasso overlaps both grip collar and the visible steel heel.
     pipe(x,y+.079,z,.028,.023,.166,0);
    }
    plate(x,y+.069,z,[[0,L],[-w*.40*k,L-.113],[-w*.43*k,tail+.13],[-w*.60*k,tail+.045],[-w*.22*k,tail],[w*.22*k,tail],[w*.60*k,tail+.045],[w*.43*k,tail+.13],[w*.40*k,L-.11]],.022,0);
    plate(x,y+.089,z+.026,[[0,L-.004],[-.017,tail+.05],[-.006,tail+.008],[.014,tail+.05]],.006,1);
    for(let j=0;j<=v;j++)pin(x,y+.20+tail+j*.049,z+.036,.009,3);
    for(const s of [-1,1]) plate(x,y+.10,z,[[-s*.019,-.026],[s*(.099+v*.013),-.014],[s*(.142+v*.014),.031+s*.012],[s*.083,.014],[s*.009,.043]],.034,1);
   }else{
    pipe(x,y+.30,z,.032,.029,L,0);
    if(f===1) for(const s of v%2?[-1,1]:[1])plate(x,reach-.102,z,[[s*.01,-.047],[s*.086,-.071],[s*(.157+v*.025),-.117],[s*(.208+v*.031),.018],[s*(.169+v*.015),.128],[s*.076,.073],[s*.015,.046]],.030,0);
    if(f===2){
     orb(x,reach-.053,z,.086+v*.008,.111,.076,0);
     for(let j=0;j<5+v;j++){const a=j*Math.PI*2/(5+v);pipe(x+Math.cos(a)*.083,reach-.038,z+Math.sin(a)*.081,.004,.025,.10+v*.014,1,undefined,Math.sin(a)*.72,0,-Math.cos(a)*.83);}
    }
    if(f===4) for(const s of [-1,1]){
      box(x+s*.067,reach-.077,z,.101+v*.013,.121+v*.013,.114,0);
      plate(x+s*(.081+v*.007),reach-.076,z+.062,shape(.058,.136,.55,.22),.017,1);
    }
    sigil(x,reach-.080,z+.052,.044+v*.006,'hand_r');
   }
 }else if(i.slot==='armor'){
   const w=[.38,.37,.40,.40,.36,.40][f]+v*.011;
   orb(0,1.302,0,w*.57,.245,.129,2,'spine_03');
   if(f!==1&&f!==2){
    const cutouts={
     0:[[-.46,.39],[-.29,.53],[-.10,.47],[0,.36],[.10,.47],[.29,.53],[.46,.39],[.42,.02],[.28,-.44],[0,-.52],[-.28,-.44],[-.42,.02]],
     3:[[-.51,.37],[-.33,.54],[-.16,.58],[0,.46],[.16,.58],[.33,.54],[.51,.37],[.42,.11],[.35,-.22],[.22,-.47],[0,-.39],[-.22,-.47],[-.35,-.22],[-.42,.11]],
     4:[[-.44,.34],[-.24,.47],[-.14,.37],[.12,.43],[.36,.55],[.47,.35],[.34,-.03],[.39,-.29],[.21,-.53],[-.25,-.45],[-.37,-.23]],
     5:[[-.50,.44],[-.34,.39],[-.17,.52],[0,.36],[.17,.52],[.34,.39],[.50,.44],[.37,.19],[.43,-.14],[.27,-.43],[0,-.57],[-.27,-.43],[-.43,-.14],[-.37,.19]]
    };
    plate(0,1.33,.110,cutouts[f].map(([a,b])=>[a*w,b*.40]),.025,f===4?2:0,0,'spine_03');
    for(const s of [-1,1]){
     if(f===0||f===3)plate(s*(f===0?.094:.110),1.408,.140,[[s*-.064,.026],[s*.042,.069],[s*.069,.045],[s*.048,-.024],[s*-.021,-.052]],.012,f===3?1:3,-s*.16,'spine_03');
     if(f===4||f===5)for(let j=0;j<3+v;j++)pin(s*(.103+j*.011),1.455-j*.028,.163,.0058+v*.0005,j%3===0?3:1,'spine_03');
    }
    if(f===0||f===3)plate(0,1.34,.150,[[0,.126],[.019,.066],[.028,-.068],[0,-.121],[-.028,-.068],[-.019,.066]],.013,f===0?0:1,0,'spine_03');
   }
   for(const s of [-1,1]){
    const b=s>0?'clavicle_l':'clavicle_r';
    let shoulder=[.091,.053,.080,.105,.065,.086][f]+v*.015;
    orb(s*.213,1.425,.011,shoulder,.064+v*.009,.11,f===4?2:0,b);
    for(let j=0;j<2+v;j++)plate(s*(.211+.014*j),1.45-.032*j,.094,shape(shoulder*(1.05+.075*j),.074,.48,.30),.013,j%2?3:1,-s*(.18+.035*j),b);
    let hips=.063+.011*f+.004*v;
    plate(s*.09,1.038,.094,shape(hips,[.13,.15,.10,.20,.11,.17][f]+v*.027,.48+.025*f,.17+.025*(f%3)),.014,f===4||f===3?2:0,s*.025,'pelvis');
    for(let j=0;j<2+v;j++){pin(s*(.096+.019*j),1.365-(j%2)*.028,.15,.008,1,'spine_03');}
    if(f===4||f===5)box(s*.108,1.33,.151,.038,.31,.014,1,0,0,s*.34,'spine_03');
   }
   if(f===1||f===2)for(let a=0;a<5+v;a++)for(let b=0;b<6;b++){
     const x=(b-2.5+.38*(a%2))*.055,y=1.465-a*.041;
     if(f===1)oval(x,y,.144-.13*x*x,.020,.024,.13,b%2?1:0,'spine_03',.3*(a%2?1:-1));
     else plate(x,y,.142,shape(.050,.056,.51,.21),.007,a%3===0?1:0,0,'spine_03');
   }
   for(let k=0;k<=v;k++)plate(0,1.212-k*.039,.14,shape(w*(.81-k*.08),.055,.57,.31),.012,k%2?1:0,0,'spine_03');
   sigil(0,1.382,.166,.037+v*.008,'spine_03');
 }else if(i.slot==='boots'||i.slot==='gloves'){
   const isBoot=i.slot==='boots';
   for(const s of [-1,1]){
    const b=isBoot?(s>0?'foot_l':'foot_r'):(s>0?'hand_l':'hand_r');
    let x=s*(isBoot?.126:.326), y=isBoot?.11:.973,z=.015;
    const L=isBoot?[.22,.34,.132,.26,.21,.29][f]+v*.021:[.155,.177,.12,.18,.14,.19][f]+v*.012;
    const W=isBoot?.071+v*.005:.054+v*.003;
    if(isBoot){
     orb(x,y-.040,z+.080,W,.049,.145,2,b);
     box(x,y-.079,z+.069,W*1.90,.026,.222,0,0,0,0,b);
     for(let j=0;j<2+v;j++)plate(x,y-.014+j*.022,z+.172-j*.018,shape(W*1.75,.039,.52,.23),.023,j>1&&j%2?1:0,0,b);
     if(f===4||f===5)plate(x,y-.025,z-.068,[[-.037,.022],[.037,.022],[.063,-.008],[.006,-.034],[-.047,-.026]],.045,1,0,b);
    }else{
     orb(x,y-.039,z+.014,W,.080,.047,2,b);
     for(let j=0;j<4;j++){
      const xx=x+(.031-j*.021)*s;
      orb(xx,y-.082+(j===0?.008:0),z+.025,.011,.031+(v%3)*.005,.014,0,b);
      pin(xx,y-.071,z+.044,.010,1,b);
     }
     orb(x+s*.049,y-.023,z+.019,.022,.040,.021,0,b);
    }
    orb(x,y+L*.36,z,W*.94,L*.50,isBoot?.073:.049,2,b);
    if(f===2||f===3)for(let j=0;j<3+v;j++){
     const yy=y+.019+j*(L/(3+v));
     box(x,yy,z+(isBoot?.079:.053),W*1.55,.026+.002*v,.012,j%2?3:0,0,0,j%2?.13:-.13,b);
     for(const m of [-1,1])pin(x+m*W*.59,yy,z+(isBoot?.095:.067),.0055,1,b);
    }else{
     plate(x,y+L*.36,z+(isBoot?.048:.057),shape(W*(1.30+.097*f),L,.56,.16+.024*v),.013,0,0,b);
     for(let j=0;j<=v;j++)box(x,y+.01+j*(L/7),z+(isBoot?.075:.081),W*1.18,.008,.008,j%2?3:1,0,0,j%2?.10:-.10,b);
    }
    if(f===1||f===4)for(let j=0;j<2+v;j++)plate(x+W*.66*s,y+L*.3+j*.021,z+.055,[[0,.023],[s*(.031+v*.009),.029],[s*.012,-.015],[0,-.012]],.011,1,0,b);
    sigil(x,y+L*.55,z+(isBoot?.087:.074),.016+v*.004,b);
   }
 } else throw new RangeError('Unknown slot');
 for(const out of channels.values()){
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(out.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(out.n,3));g.setAttribute('color',new T.Float32BufferAttribute(out.c,3));if(i.slot==='weapon'){
    const m=new T.Matrix4().makeTranslation(-.326,.973,.036)
      .multiply(new T.Matrix4().makeRotationZ(.23))
      .multiply(new T.Matrix4().makeTranslation(.326,-.973,-.036));
    g.applyMatrix4(m);
   }
   g.computeBoundingSphere();
   const m=new T.MeshStandardMaterial({vertexColors:true,metalness:out.cloth?.05:.69,roughness:out.cloth?.84:rough,side:T.DoubleSide});
   const el=new T.Mesh(g,m);el.name=out.bone+(out.cloth?'-cloth':'-forged');el.userData.attachment=out.bone;group.add(el);
 }
 group.userData={id:i.id,slot:i.slot,tier:i.tier,attachments:i.attachments,coordinate:'Y-up +Z front; standing preview, rigid bone attachments'};
 return group;
}
function mountToKnightBind(T,g,rigRoot){
 // Native import must be in bind pose when attaching; attach handles differing joint world axes.
 const offset={foot_l:axes.footL,foot_r:axes.footR,hand_l:axes.handL,hand_r:axes.handR};
 const mounted=[];
 rigRoot.updateWorldMatrix(true,true);
 for(const el of [...g.children]){
  const b=el.userData.attachment,bone=rigRoot.getObjectByName(b);
  if(!bone?.isBone)throw new Error('Missing Knight bind joint '+b);
  if(offset[b]){
   const local=rigRoot.worldToLocal(bone.getWorldPosition(new T.Vector3()));
   el.position.copy(local).sub(new T.Vector3(...offset[b]));
   if(g.userData.slot==='weapon')el.position.z-=.011;
  }
  rigRoot.add(el);el.updateWorldMatrix(true,false);bone.attach(el);mounted.push(el);
 }
 return mounted;
}
globalThis.AshKnight300={items,fabricate,axes,mountToKnightBind};
})();
