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

/* Ashbelow | Fırtına Cadısı | original equipment library. No dependencies except caller's Three. */
(()=>{
const orders=[
 ['Astrolab','Gökkuzgunu','Kutup','Sekiz Yön','Gök Gözlemcisi'],
 ['Oniks','Karadut','Geceyazı','Bozkeçe','Kara Ayin'],
 ['Mürver','Ayazotu','Dulorman','Kırağı','Orman Kâhini'],
 ['Denizcamı','Kıyısis','Sedef','Akıntı','Dip Akıntısı'],
 ['Bakırkül','Köz Mührü','Narateş','Ocak','Körük Nöbeti'],
 ['Yıldırım','Gümüşyarık','Fırtınataşı','Boşluk','Gökgürültüsü']
];
const lore=['Yıldız haritası / pirinç ve lacivert','Manastır / oniks ve vişne','Kış ormanı / deri ve kemik','Batık mâbet / sedef ve oksit','Son ocak / bakır ve köz','Dağ fırtınası / siyah gümüş ve eflatun'];
const paints=[[0x182939,0x39547e,0xbe9157,0xd1d9fc,0x9bbff8],[0x211722,0x643049,0x976c5a,0xe8bee5,0xbc758b],[0x233025,0x647643,0xab855c,0xe3d5a8,0x9eb676],[0x17373a,0x347e80,0x8f936c,0xe4e6c8,0x80cdba],[0x331e25,0x8a3c33,0xac683e,0xf6b972,0xc25f46],[0x222436,0x5b4c80,0x898594,0xdec3ed,0xa18be0]];
const labels={
 helm:['Hâlesi','Maskesi','Kukuletası','Tacığı','Başlığı','Taçlığı'],
 armor:['Yıldız Pelerini','Ayin Kaftanı','Ormancı Cübbesi','Sedef Zırhı','Köz Mantosu','Fırtına Kaftanı'],
 weapon:['Asası','Değneği','Ruh Odağı','Küre Asası','Kor Değneği','Yıldırım Asası'],
 boots:['Seyir Botu','Yemin Çizmesi','Deri Botu','Sedef Çizmesi','Köz Botu','Yıldırım Botu'],
 gloves:['Gök Eldiveni','Ayin Manşeti','Kâhin Eldiveni','Sedef Eldiveni','Kor Eldiveni','Fırtına Eldiveni']};
const items=Object.entries(labels).flatMap(([slot,types])=>orders.flatMap((variants,f)=>variants.map((name,v)=>Object.freeze({id:'witch-'+slot+'-'+(f+1)+(v+1),name:name+' '+types[f],slot,family:lore[f],variant:v+1,profile:f,loadout:'witch',headName:types[f]}))));
function fabricate(T,item,quality='high'){
 if(!items.some(z=>z.id===item?.id))throw new RangeError('Unknown witch equipment');
 const f=item.profile,v=item.variant-1,lo=quality==='low',b=paints[f],n=lo?7:12, q=(k)=>Math.sin(k*1.22+v*2.39+f*.7);
 const root=new T.Group();root.name=item.id;root.userData.item=item;
 const bins=b.map(()=>[]); const uv=(x,y,z)=>[x,y,z];
 const tri=(i,a,b,c)=>{const x=b.map((z,j)=>z-a[j]),y=c.map((z,j)=>z-a[j]);if(Math.hypot(x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0])>=1e-9)bins[i].push(...a,...b,...c);};
 const quad=(c,a,b,d,e)=>{tri(c,a,b,d);tri(c,a,d,e);};
 function hull(c,layers,count=n,theta=0){
  let rings=layers.map(([x,y,z,a,b,tilt=0])=>Array.from({length:count},(_,i)=>{let t=(i/count)*Math.PI*2+theta;return [x+a*Math.cos(t),y+tilt*Math.cos(t),z+b*Math.sin(t)]}));
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<count;i++){let k=(i+1)%count;quad(c,rings[j][i],rings[j+1][i],rings[j+1][k],rings[j][k])}
  for(let i=1;i<count-1;i++){tri(c,rings[0][0],rings[0][i+1],rings[0][i]);let a=rings.at(-1);tri(c,a[0],a[i],a[i+1]);}
 }
 function cord(c,a,b,r,sides=lo?4:7){
  const p=new T.Vector3(...a),z=new T.Vector3(...b),d=z.clone().sub(p).normalize(),s=d.clone().cross(Math.abs(d.z)>.85?new T.Vector3(0,1,0):new T.Vector3(0,0,1)).normalize(),u=d.clone().cross(s);
  const ring=(p,i)=>p.clone().addScaledVector(s,Math.cos(Math.PI*2*i/sides)*r).addScaledVector(u,Math.sin(Math.PI*2*i/sides)*r).toArray();
  for(let i=0;i<sides;i++)quad(c,ring(p,i),ring(p,i+1),ring(z,i+1),ring(z,i));
 }
 const line=(c,p,r)=>p.slice(1).forEach((u,i)=>cord(c,p[i],u,r));
 function plate(c,p,depth=.013,edge=2){
  const ctr=[0,1,2].map(i=>p.reduce((s,z)=>s+z[i],0)/p.length),d=p.map(z=>[.83*z[0]+.17*ctr[0],.83*z[1]+.17*ctr[1],z[2]+depth]);
  for(let i=0;i<p.length;i++){const k=(i+1)%p.length;quad(edge,p[i],p[k],d[k],d[i]);tri(c,d[i],d[k],ctr.map((x,j)=>x+(j===2?depth*1.5:0)));}
 }
 function jewel(x,y,z,r,c=3,ar=1.35,count=6){hull(c,[[x,y-r*ar,z,0,0],[x,y-r*.18,z,r,r*.66],[x,y+r*.32,z,r*.76,r*.56],[x,y+r*ar,z,0,0]],count,.18*v)}
 function orbit(c,x,y,z,r,t,start=0,span=Math.PI*2,flat=1){
  const num=lo?9:17,p=Array.from({length:num+1},(_,i)=>{let a=start+span*i/num;return [x+Math.cos(a)*r,y+Math.sin(a)*r*flat,z+.012*Math.sin(3*a)]});
  line(c,p,t)
 }
 function studs(x,y,z,width,step,num,size=.006){for(let j=0;j<num;j++)jewel(x+width*(j/(num-1)-.5),y+step*j,z,size,2,.77,4)}
 function helm(){
  const h=1.61,s=.014*v,a=.103+s*.22;
  if(f===0){hull(0,[[0,h+.030,.002,.112,.137],[0,h+.085,.002,a,.126],[0,h+.110,0,.073,.079]],n);
   orbit(2,0,h+.125,-.042,.161+s,.012,.12*v,Math.PI*1.73+.05*v,1.1);
   orbit(2,0,h+.125,-.042,.139+s,.004,.29,Math.PI*1.85,1.13);
   for(let i=0;i<2+v;i++){let t=(i+1)/(3+v)*Math.PI;
    jewel(Math.cos(t)*(.158+s),h+.125+Math.sin(t)*(.178+s),-.028,.013+(i%2)*.004);}
  }else if(f===1){hull(0,[[0,h-.14,-.009,a*.84,.109],[0,h-.048,.015,.116,.132],[0,h+.079,-.003,.12,.122],[0,h+.117,0,.062,.07]]);
   const dy=.019*v,ext=.017*v;
   for(let dir of [-1,1]){plate(1,[[0,h+.044,.14],[dir*(.104+ext),h+.082+dy,.051],[dir*.114,h-.058,.08],[dir*(.049+ext*.2),h-.117,.129],[dir*.024,h-.024,.147]]);
    line(4,[[dir*.016,h-.015,.165],[dir*.067,h+.004,.158],[dir*.099,h+.032,.133]],.005)}
  }else if(f===2){hull(1,[[0,1.39,0,.16,.154],[0,1.56,-.028,.126,.122],[0,1.68,-.012,.12,.124],[.019*q(5),1.745+s,-.037,.058,.05],[.040*q(3),1.771+s,-.045,.005,.009]],n);
   for(let d of [-1,1]){plate(0,[[d*.101,1.66,.086],[d*(.15+s),1.54,.1],[d*.087,1.438+s,.147],[d*.061,1.507,.158],[d*.079,1.62,.122]]);
    line(3,[[d*.076,1.657,.133],[d*.102,1.58,.124],[d*.068,1.495,.149]],.005)}
  }else if(f===3){hull(2,[[0,h-.06,.002,.103,.12],[0,h+.093,-.025,.118,.108],[0,h+.133,-.019,.057,.066]],9);
   for(let d of [-1,1])for(let i=0;i<3+(v%3);i++){const r=i*.030;plate(i%2?3:1,[[d*(.011+r),h+.061,.122],[d*(.04+r),h+.14+v*.016,-.035],[d*(.093+r),h+.18+i*.021,-.049],[d*(.092+r),h+.104,.009],[d*(.057+r),h+.056,.079]])}
  }else if(f===4){hull(1,[[0,h-.067,0,.111,.134],[0,h+.028,0,.125,.119],[0,h+.096,-.013,.101,.104]]);
   for(let i=0;i<5+v;i++){let t=i/(5+v)*6.28, x=Math.cos(t)*.12,z=Math.sin(t)*.106;plate(2,[[x*.72,h+.03,z],[x,h+.075,z],[x*1.4,h+.167+.016*(i%3)+s,z*1.15],[x*1.19,h+.089,z]],.010,1);}
   jewel(0,h+.069,.137,.025+.003*v,3);
  }else{hull(0,[[0,h-.047,0,.101,.119],[0,h+.069,-.016,.122,.113],[0,h+.108,-.013,.072,.07]],n);
   for(let d of [-1,1]){line(2,[[d*.051,h+.007,.135],[d*.15,h+.115,.036],[d*(.15+s),h+.165,-.022],[d*(.189+s),h+.172+s,-.09]],.019);
    for(let j=0;j<=v;j++)plate(j%2?1:4,[[d*(.062+.023*j),h+.074+.025*j,.103],[d*(.096+.033*j),h+.149+.020*j,.05],[d*(.121+.034*j),h+.144+.021*j,.016],[d*(.098+.031*j),h+.074+.02*j,.075]])}
  }
  if(!lo) studs(0,h+.030,.148,.074,.002,5+v,.004);
 }
 function armor(){
  const len=[.46,.54,.41,.28,.62,.37][f]+.026*v, bwidth=.177+.014*(v%3), flare=.03+.018*v;
  hull(0,[[0,1.01,.002,.149,.113],[0,1.14,.004,.127,.102],[0,1.32,.028,.164,.121],[0,1.41,.002,.191,.113],[0,1.477,-.013,.085,.075]],n);
  for(let d of [-1,1]){
   const front=.128,cap=.015*v;
   for(let i=0;i<(f===3?4:v%3+2);i++){
    const a=(i+1)*.039,s=.021*i, y=1.446-s;
    let xy;
    if(f===0)xy=[[.078+a,y,.064],[.132+a,y+.087+cap,-.005],[.184+a,y+.067,-.035],[.159+a,y-.037,.005],[.103+a,y-.040,.067]];
    if(f===1)xy=[[.076+a,y,.080],[.104+a,y+.047,-.063],[.152+a,y+.023,-.04],[.173+a,y-.09,.001],[.116+a,y-.102,.077]];
    if(f===2)xy=[[.057+a,y,.080],[.104+a,y+.022,-.07],[.193+a,y-.022-cap,-.02],[.132+a,y-.062,.019],[.104+a,y-.035,.079]];
    if(f===3)xy=[[.070+a,y,.067],[.123+a,y+.05,-.033],[.181+a,y+.04+cap,-.057],[.161+a,y-.047,.022],[.096+a,y-.044,.069]];
    if(f===4)xy=[[.067+a,y,.084],[.124+a,y+.054,-.047],[.171+a,y+.061+cap,-.063],[.152+a,y-.066,.037],[.102+a,y-.067,.083]];
    if(f===5)xy=[[.061+a,y,.09],[.122+a,y+.079,-.002],[.157+a,y+.046+cap,-.031],[.17+a,y-.016,.009],[.109+a,y-.049,.072]];
    plate(i%2?4:1,xy.map(([x,y,z])=>[x*d,y,z]),.012);
   }
   const edge=(j,wide,fwd)=>[d*(bwidth+wide+.022*q(j)),1.065-len*j,fwd];
   const xa=(f===1?.05:.073)+.006*v, xa2=xa*.72;
   const verts=[[d*.027,1.109,front],[d*(xa+.041),1.09,front-.019],edge(.62,flare,.075),edge(.85,flare*.57,.086),[d*xa2,1.055-len,.111+.009*v],[d*.018,1.075-len*(f===3?.65:.87),.146]];
   plate(1,verts,.014,2); plate(0,[[d*.077,1.103,-.115],[d*.169,1.079,-.08],edge(.72,flare,-.106),edge(.94,flare*.44,-.127),[d*.034,1.087-len*.97,-.146]],.012,4);
   if(!lo){
    line(3,[[d*.061,1.067,.143],[d*.075,1.04-len*.31,.154],[d*.094,1.04-len*.70,.141],[d*xa2,1.055-len*.89,.142]],.004);
    for(let j=0;j<4;j++)jewel(d*(.061+.013*j),1.323-.052*j,.152,.006+j*.001,2,.9,4);
   }
  }
  plate(4,[[-.090,1.322,.130],[0,1.367+.009*v,.141],[.092,1.322,.130],[.069,1.21,.122],[0,1.131,.134],[-.068,1.212,.123]],.017,2);
  orbit(2,0,1.266,.17,.044+.003*v,.006,0,Math.PI*2,1.13);
  jewel(0,1.263,.182,.022+.002*v,3,.962,5+(f%2));
 }
 function weapon(){
  const bx=-.49,by=.61,bz=.15, len=[.94,.64,.31,.84,.65,.90][f]+.061*v,Y=by+len;
  const val=[.021,.016,.025,.023,.019,.017][f],w=.108+.015*v;
  if(f===2){
   jewel(bx,Y+.025,bz,.081+.006*v,3,1.05,7);
   for(let i=0;i<3+(v%3);i++){let a=i/(3+(v%3))*6.283, x=Math.cos(a),z=Math.sin(a);
    line(2,[[bx+x*.03,Y-.08,bz+z*.03],[bx+x*w,Y-.015,bz+z*w],[bx+x*w*1.14,Y+.083,bz+z*w*1.14],[bx+x*w*.72,Y+.128,bz+z*w*.72]],.010);}
    orbit(4,bx,Y+.009,bz+.021,w,.006,.07*v,Math.PI*1.7,1.16);
  }else{
   hull(0,[[bx,by-.34,bz,val*.84,val*.76],[bx,by-.25,bz,val,val],[bx-.014*q(1),by+.24,bz,val*.93,val*.94],[bx+.016*q(3),Y-.075,bz,val*.84,val*.90],[bx,Y+.012,bz,val*1.2,val*1.12]],lo?6:9);
   for(let i=0;i<(lo?3:8);i++){let y=by+.034*i;
    hull(i%2?0:1,[[bx,y,bz,val*1.32,val*1.19],[bx,y+.022,bz,val*1.26,val*1.13]],7);}
   jewel(bx,by-.358,bz,val*1.18,2,1.75,5);
   if(f===0){orbit(2,bx,Y+.09,bz,w,.014,0,6.29,1.14);orbit(4,bx,Y+.09,bz-.011,w*.83,.005,.10,5.2+.17*v,1.32);jewel(bx,Y+.091,bz,.036+.004*v,3);
    for(let i=0;i<3+v;i++)jewel(bx-w*.63+i*w*1.26/(2+v),Y+.172+.01*(i%2),bz,.008,2,1.1,5);}
   if(f===1){for(let d of [-1,1])plate(1,[[bx,Y-.025,bz],[bx+d*w*.48,Y+.043,bz],[bx+d*w*.44,Y+.129,bz],[bx+d*w*.22,Y+.182+.013*v,bz],[bx+d*w*.135,Y+.071,bz]]);jewel(bx,Y+.084,bz,.028,3);}
   if(f===3){jewel(bx,Y+.065,bz,.052+.006*v,3,1.05,8);for(let i=0;i<4+v;i++){let a=i/(4+v)*6.284,s=Math.cos(a),z=Math.sin(a);line(2,[[bx,Y-.047,bz],[bx+s*w*.78,Y+.015,bz+z*w*.78],[bx+s*w,Y+.092,bz+z*w],[bx+s*w*.66,Y+.153,bz+z*w*.66]],.010);}}
   if(f===4){for(let d of [-1,1])for(let i=0;i<3+v%3;i++){const h=i*.029;plate(i%2?4:1,[[bx,Y+h,bz],[bx+d*w*.44,Y+.07+h,bz],[bx+d*w*.56,Y+.144+h,bz],[bx+d*w*.27,Y+.113+h,bz]],.02,2);}jewel(bx,Y+.09,bz+.018,.025+.003*v,3);}
   if(f===5){for(let d of [-1,1])line(2,[[bx,Y-.068,bz],[bx+d*w*.70,Y+.028,bz],[bx+d*w*.42,Y+.068,bz],[bx+d*w*.88,Y+.14,bz],[bx+d*w*.64,Y+.2+.025*v,bz]],.013);jewel(bx,Y+.072,bz,.031+.004*v,4,2.9,5);}
  }
 }
 function boots(){
  const top=[.34,.39,.31,.43,.33,.36][f]+.023*v;
  for(let d of [-1,1]){
   let x=d*.105,toe=.142+.011*v, toeW=.054+.005*((v+f)%3);
   hull(0,[[x,.023,.052,.075,.146],[x,.044,.052,.077,.145],[x,.061,.025,.070,.129]],10);
   hull(1,[[x,.059,.048,.066,.147],[x,.082,.044,.065,.127],[x,.124,.001,.059,.078],[x,.197,-.008,.056,.062],[x+d*.011,top,-.010,.066+v*.002,.066,.031*q(7)]],n);
   hull(2,[[x+d*.011,top-.015,-.01,.069,.071,.031*q(7)],[x+d*.011,top+.003,-.012,.073,.070,.031*q(7)]],n);
   for(let i=0;i<2+((f+v)%4);i++){
    const y=.13+(top-.139)*i/(2+((f+v)%4)),z=.057,dw=.051+.003*v;
    plate(i%2?4:1,[[x-dw,y,z],[x-dw*.52,y+.041,z+.02],[x,y+.043+(f%3)*.019,z+.023],[x+dw*.81,y+.035,z+.008],[x+dw,y+.004,z]],.008);
   }
   if(f===0||f===3){plate(4,[[x-toeW,.057,toe],[x-toeW*.65,.095,toe+.010],[x,.111,toe+.01],[x+toeW*.78,.100,toe+.006],[x+toeW,.060,toe]],.010);
    if(!lo)studs(x,.088,toe+.03,toeW*1.38,0,5,.006);}
   if(f===1||f===2){for(let j=0;j<3+v;j++){const a=.133+j*(top-.144)/(3+v);line(3,[[x-.044,a,.051],[x+.044,a+.020,.055],[x-.044,a+.039,.051]],.0038);}}
   if(f>=4){const h=top+.045+v*.007;plate(2,[[x-.068,top-.047,.034],[x-.031,h,.046],[x,h+.018,.061],[x+.046,h-.002,.047],[x+.066,top-.066,.03]],.014);jewel(x,top-.018,.071,.019,4);}
   if(!lo){line(2,[[x-toeW,.078,toe],[x,.068,toe+.057],[x+toeW,.078,toe]],.0045);for(let j=0;j<5;j++)jewel(x+d*.05,.142+j*.022,.076,.004,3,.8,4);}
  }
 }
 function gloves(){
  const x=.335,h=1.054,cuff=.127+.016*v;
  for(let d of [-1,1]){
   const cx=d*x,z=.015;
   hull(0,[[cx+d*.025,h-.128,z,.037,.035],[cx+d*.024,h-.080,z,.044,.043],[cx+d*.004,h-.017,z,.048,.041]],n);
   hull(1,[[cx+d*.012,h-.025,z,.046,.046],[cx-d*.014,h+.051,z,.054,.045],[cx-d*.044,h+cuff,z,.062+.003*v,.057]],n);
   hull(2,[[cx-d*.044,h+cuff-.017,z,.065,.061],[cx-d*.045,h+cuff,z,.065+.002*v,.060]],n);
   for(let j=0;j<4;j++){const xx=cx+d*.022+(j-1.5)*.019,y=h-.105-(j===1?.025:.009);line(1,[[xx,h-.078,.033],[xx+d*.003,y-.025,.032],[xx+d*.002,y-.04,.017]],.011-.0008*j);if(!lo)jewel(xx,h-.088,.049,.006,2,.67,4);}
   line(0,[[cx-d*.020,h-.060,.044],[cx-d*.034,h-.093,.053],[cx-d*.040,h-.112,.054]],.015);
   for(let j=0;j<2+v%3;j++){let y=h-.065+j*.038;const a=.039+.005*v;plate(j%2?4:1,[[cx-a,y,.048],[cx-a*.65,y+.032,.062],[cx-d*.053,y+.038+.008*f,.061],[cx+a*.67,y+.014,.055],[cx+a,y-.006,.049]],.008);}
   if(f===0||f===3){orbit(2,cx,h+.024,.076,.027+.003*v,.005,0,6.283,1.04);jewel(cx,h+.024,.083,.015,3);}
   if(f===1||f===2){for(let j=0;j<3+v;j++)line(3,[[cx-.026,h+j*.023,.058],[cx+.024,h+.013+j*.023,.058]],.0035);}
   if(f>=4){plate(4,[[cx-.053,h+.08,.056],[cx-d*.071,h+cuff+.040,.065],[cx-d*.035,h+cuff+.052,.051],[cx+.048,h+cuff+.021,.060],[cx+.053,h+.082,.059]],.017);jewel(cx-d*.025,h+cuff,.087,.016+.002*v,3);}
   if(!lo)studs(cx-d*.026,h+cuff-.019,.076,.078,0,5,.0047);
  }
 }
 ({helm,armor,weapon,boots,gloves})[item.slot]();
 // Merge all pigments into one mesh with vertex colors: one world draw call per item.
 const P=[],C=[];bins.forEach((buf,k)=>{const c=new T.Color(b[k]);
  if(Number(T.REVISION)<=147&&(!T.ColorManagement||T.ColorManagement.legacyMode))c.convertSRGBToLinear();
  c.multiplyScalar(k===2?.72:k===3?.89:k===0?.85:k===1?1.02:.95);
  for(let i=0;i<buf.length;i+=3){P.push(buf[i],buf[i+1],buf[i+2]);C.push(c.r,c.g,c.b);}});
 // Measured Ashbelow cadi.glb rest-fit outlines: stance is wider at the ankle and
 // the gloved hand points forward at rest. Convert design-space to that pose.
 for(let i=0;i<P.length;i+=3){
  const x=P[i],y=P[i+1],z=P[i+2],d=Math.sign(x);
  if(item.slot==='boots'){P[i]=x+d*(.064-.085*y);}
  if(item.slot==='gloves'){P[i]=x+d*(.061- .31*(y-1.045));P[i+1]=1.066+(y-1.045)*.77;P[i+2]=z+.139-.65*(y-1.045);}
  if(item.slot==='armor'){P[i]*=1.08;P[i+2]*=1.38;}
  if(item.slot==='helm'){P[i+2]+=.018;}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();g.computeBoundingBox();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,metalness:item.slot==='helm'||item.slot==='weapon'?.30:.19,roughness:item.slot==='armor'?.71:.49}));root.add(m);
 root.userData.triangles=P.length/9;return root;
}
globalThis.AshWitch300=Object.freeze({items:Object.freeze(items),fabricate});
})();

(() => {
'use strict';
const styles=[
 ['535453','a19781','35281c','68695f','Toz Nöbeti','Eski Köprü','Kireççukur','Sararmış Mühür','Gri Tabur'],
 ['55554d','bd9f5b','362825','816136','Mum İskelesi','Demir Ferman','Siper Geçidi','Üç Yemin','Son Savunma'],
 ['625f50','c9b08c','271d1b','754b3b','Taş Harman','Gece Çanı','Kör Kor','Kızıl Fener','Eski Saray'],
 ['423b3c','b3a5a3','3f2328','83514d','Kara Ova','Dumanlı Şapel','Kanlı Halat','Kül Kasrı','Yitik İmparator'],
 ['4f5248','b9a579','382c1e','87754e','Kervan Taşı','Çanlı Tepe','Tuz Yolu','Demirharman','İç Kale'],
 ['53545b','abb5b0','222124','676877','Gece Karakolu','Kuzgun Fermanı','Yıkık Alay','Yas Salonu','Suskun Yargıç']
];
const families={
 helm:['Kalkan Burunlu Başlık','Kavisli Sallet','Yarık Gözlü Armet','Perçinli Kapalı Miğfer','Sırt Omurgalı Miğfer','Dik Damgalı Başlık'],
 weapon:['Omurgalı Estok','İki Ağızlı Ay Baltası','Şapkalı Savaş Gürzü','Dar Sırtlı Bıçak','Mahmuzlu Gagalı Çekiç','İki Uçlu Fauchard'],
 armor:['Balenli Göğüslük','Örs Halkalı Hauberk','Çapraz Lamelli Zırh','Uzun Sancak Brigandini','Yol Derisi Kaftan','Sekiz Perçinli Ağır Plaka'],
 boots:['Yarık Burun Sabaton','Kaldırımlı Grev','Tokalı Yol Botu','Keten Sarmal Çizme','Tırnaklı Demir Çizme','İşli Nöbetçi Çizmesi'],
 gloves:['Ayrık Parmaklı Eldiven','Kepçeli Eldiven','Perçinli İş Eldiveni','Uzun Muhafız Eldiveni','Kemerli Avuçluk','Kaburgalı Bileklik']
};
const sourceRef={
 helm:['painterly-400-00.png:r4','painted-equip-00.png:r2','painterly-400-00.png:r5','painted-equip-00.png:r2','painterly-400-00.png:r5','painted-equip-00.png:r2'],
 weapon:['painted-weapons-01.png:r0','painted-weapons-01.png:r1','gear-model-00.png:r0','painterly-400-01.png:r8','painted-weapons-01.png:r1','gear-model-00.png:r2'],
 armor:['painterly-400-00.png:r2','painterly-400-00.png:r2','painted-equip-00.png:r0','painted-equip-00.png:r1','painterly-400-00.png:r0','painterly-400-00.png:r2'],
 boots: Array(6).fill('painterly-400-00.png:r7'),
 gloves: Array(6).fill('painterly-400-00.png:r6')
};
const attachments={helm:['head'],weapon:['hand_r'],armor:['spine_03','pelvis','clavicle_l','clavicle_r'],boots:['foot_l','foot_r'],gloves:['hand_l','hand_r']};
const items=Object.entries(families).flatMap(([slot,names])=>names.flatMap((family,f)=>Array.from({length:5},(_,v)=>({id:`knight-folio-${slot}-${f+1}${v+1}`,name:styles[f][4+v]+' · '+family,slot,family,design:f,variant:v,sourceRef:sourceRef[slot][f],tier:[1,20,40,60,80][v],attachments:attachments[slot]}))));
const axes={body:[0,1.27,0],head:[0,1.64,.005],footL:[.12,.12,0],footR:[-.12,.12,0],handL:[.32,.97,.025],handR:[-.32,.97,.025]};
function fabricate(T,i,quality='high'){
 const f=i.design,v=i.variant,q=quality==='low'?6:10; if(!Number.isInteger(f)||!styles[f]||!Number.isInteger(v)||v<0||v>4) throw new TypeError('Invalid equipment');
 const rough=[.64,.61,.60,.62,.69,.59][f], cols=styles[f].slice(0,4).map((s,j)=>new T.Color('#'+s).convertSRGBToLinear().multiplyScalar([.89,1,.65,.72][j]));
 const channels=new Map(), group=new T.Group();group.name=i.id;
 function add(g,c,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,bone=i.attachments[0]){
   const key=bone+'|'+(c===2?'cloth':'metal');let out=channels.get(key);
   if(!out)channels.set(key,out={p:[],n:[],c:[],bone,cloth:c===2});
   const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)),nm=new T.Matrix3().getNormalMatrix(m);
   const a=g.attributes.position,n=g.attributes.normal,jj=g.index,u=new T.Vector3(),w=new T.Vector3(),color=cols[c];
   for(let k=0;k<(jj?jj.count:a.count);k++){let j=jj?jj.getX(k):k;u.fromBufferAttribute(a,j).applyMatrix4(m);w.fromBufferAttribute(n,j).applyMatrix3(nm).normalize();out.p.push(u.x,u.y,u.z);out.n.push(w.x,w.y,w.z);const sm=.91+.10*Math.sin(u.x*59+u.z*77)+.039*Math.sin(u.y*133-u.x*167)+.05*Math.sin(u.z*131+u.y*101);
   out.c.push(color.r*sm,color.g*sm,color.b*sm);}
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
 function strip(points,width,dep,c,bone){
  for(let j=1;j<points.length;j++){const a=points[j-1],z=points[j],dx=z[0]-a[0],dy=z[1]-a[1];box((a[0]+z[0])/2,(a[1]+z[1])/2,(a[2]+z[2])/2,width,Math.hypot(dx,dy)+width*.46,dep,c,0,0,-Math.atan2(dx,dy),bone);}
 }
 function stitches(x,y,z,h,c,bone,dx=0,steps=5){for(let j=0;j<steps;j++)box(x+dx*j/(steps-1),y+j*h/(steps-1),z,.005,.011,.005,c,0,0,j%2?.15:-.13,bone);}
 function targe(w,h,point=.43){return [[-w*.44,h*.42],[-w*.28,h*.52],[w*.26,h*.52],[w*.42,h*.41],[w*.49,h*.08],[w*.34,-h*.36],[w*(point-.22),-h*.48],[0,-h*.54],[-w*(point-.22),-h*.48],[-w*.34,-h*.36],[-w*.49,h*.08]];}
 function eye(x,y,z,w,b){
  box(x,y,z,w,.014,.007,2,0,0,x*.8,b);
  strip([[x-w*.51,y-.012,z+.005],[x,y-.015,z+.008],[x+w*.51,y-.010,z+.005]],.004,.005,1,b);
 }
 function roller(x,y,z,r,b){oval(x,y,z,r,r*.75,.15,1,b);pin(x,y,z+.004,r*.34,3,b);}
 if(i.slot==='helm'){
  const b='head',w=[.115,.128,.121,.122,.111,.119][f]+v*.003,y=1.65;
  orb(0,y-.025,-.017,w+.003,.110,.112,2,b);
  orb(0,y+.047,-.004,w,.10+v*.005,.115+v*.003,0,b);
  if(f===0){
   plate(0,y-.03,.102,[[-w*.97,.048],[-w*.60,.052],[-.019,.037],[-.015,-.080],[.017,-.083],[.024,.039],[w*.60,.050],[w*.97,.041],[w*.91,.069],[-w*.91,.065]],.018,0,0,b);
   strip([[0,y-.103,.133],[0,y-.014,.143],[0,y+.056,.119],[0,y+.115,.078]],.011,.008,1,b);
  }else{
   const J=[0,.061,.071,.079,.061,.089][f]+v*.004;
   plate(0,y-.017,.102,[[-w*.91,.042],[-w*.54,.071],[-.030,.052],[0,.027],[.030,.052],[w*.54,.071],[w*.91,.042],[w*.79,-J*.60],[w*.33,-J],[0,-J-.010],[-w*.33,-J],[-w*.79,-J*.60]],.019,0,0,b);
   for(const s of [-1,1])eye(s*.054,y+.026,.128,.073-v*.002,b);
  }
  for(const side of [-1,1]){
   const xx=side;
   const wing=[.023,.051,.028,.041,.047,.028][f]+v*.004;
   plate(xx*.077,y-.011,.026,[[0,.057],[xx*.047,.038],[xx*(.051+wing),-.027],[xx*(.024+wing*.72),-.086],[xx*.017,-.067],[-xx*.018,-.034]],.030,3,0,b,xx*.29);
   strip([[xx*.029,y-.063,.130],[xx*.081,y-.047,.124],[xx*.104,y-.014,.110]],.006,.007,1,b);
   for(let q0=0;q0<3+v;q0++)pin(xx*(.029+q0*.010),y-.057+(q0%2)*.014,.130,.0042,1,b);
   if(f===1||f===3)plate(xx*(.045+.004*v),y+.051,-.026,[[0,.025],[xx*.075,.047],[xx*.092,.011],[xx*.045,-.050],[0,-.022]],.018,0,0,b);
   if(f===4||f===5)for(let k=0;k<=v;k++){const zz=-.086+k*.025;plate(xx*(.022+.006*k),y+.116,zz,[[-.017,-.013],[.016,-.015],[0,.026+k*.004]],.019,3,0,b);}
  }
  if(f===2||f===5)roller(0,y+.092,.110,.012+v*.002,b);
 }else if(i.slot==='weapon'){
  const x=-.326,y=1.026,z=.036,b='hand_r',style=[.69,.49,.47,.71,.53,.76][f],L=style+v*.045,w=[.080,.132,.087,.095,.145,.095][f]+v*.010,tail=f===5?.405:.021;
  pipe(x,y-.055,z,.022,.024,.24,2,b);
  for(let j=0;j<8+v;j++)box(x,y-.145+j*.019,z+.020,.031,.005,.008,j%4?3:1,0,0,.34,b);
  pipe(x,y-.184,z,.031,.022,.045,0,b);
  if([0,3,5].includes(f)){
   const shaftEnd=tail+.100, a0=-.145;
   pipe(x,y+(shaftEnd+a0)/2,z,.019,.026,shaftEnd-a0,0,b);
   if(f===5) for(let j=0;j<5;j++)pipe(x,y+.034+j*.080,z,.026,.026,.018,j%2?3:1,b);
   const lean=f===3?.069:f===5?.035:0;
   const outline=[[0,tail],[-w*.48,tail+.036],[-w*.54,tail+.168],[-w*.51,L-.085],[lean,L],[lean+w*.49,L-.10],[w*.56,tail+.178],[w*.48,tail+.05],[w*.16,tail+.007]];
   plate(x,y+.048,z,outline,.018,0,0,b);
   // Hollow grind painted by a lowered dark central fuller and a narrow raised edge, not weapon glow.
   plate(x,y+.048,z+.020,[[0,tail+.033],[-w*.11,tail+.093],[-w*.13,L-.153],[lean*.24,L-.08],[w*.10,L-.156],[w*.07,tail+.085]],.004,2,0,b);
   strip(outline.slice(2,6).map(([u,t])=>[x+u,y+.048+t,z+.005]),.008,.009,1,b);
   for(const s of [-1,1])plate(x,y+.089,z,[[0,-.020],[s*.068,-.014],[s*(.101+.006*v),.011],[s*.086,.029+s*.002],[s*.041,.013],[0,.026]],.022,3,0,b);
   for(let j=0;j<=v;j++)roller(x,y+tail+.125+.035*j,z+.023,.009,b);
  }else{
   pipe(x,y+.22,z,.023,.025,L+.11,0,b);
   if(f===1){
    for(const s of [-1,1]){
     const shrink=s<0&&v%2===0?.65:1;
     const P=[[0,.034],[s*.080*shrink,.062],[s*(.139+v*.014)*shrink,.118],[s*(.206+v*.009)*shrink,.050],[s*(.210+v*.014)*shrink,-.070],[s*.145*shrink,-.115],[s*.067*shrink,-.058],[0,-.029]];
     plate(x,y+L-.057,z,P,.026,0,0,b);
     strip(P.slice(2,6).map(([u,t])=>[x+u,y+L-.057+t,z+.012]),.013,.011,1,b);
    }
   }else if(f===2){
    orb(x,y+L-.058,z,w,.084+v*.010,w,0,b);
    for(let a=0;a<5+v;a++){const an=a*2*Math.PI/(5+v); const xx=Math.sin(an)*w,zz=Math.cos(an)*w;pipe(x+xx,y+L-.056,z+zz,.010,.025,.068,1,b,Math.cos(an)*1.2,0,-Math.sin(an)*1.2);}
    pipe(x,y+L+.031,z,.006,.030,.060,3,b);
   }else{
    const yy=y+L-.048;
    plate(x,yy,z,[[-w*.82,-.070],[-w*.94,.028],[-w*.68,.073],[w*.55,.048],[w*.96,.022],[w*1.21,-.007],[w*.81,-.014],[w*.47,-.055]],.040,0,0,b);
    plate(x-w*.72,yy,z+.045,targe(.045,.11),.012,1,0,b);
   }
   roller(x,y+L-.054,z+.052,.020+v*.002,b);
  }
 }else if(i.slot==='armor'){
  const b='spine_03',w=[.355,.382,.389,.366,.356,.402][f]+v*.010,y=1.32;
  orb(0,y-.013,0,w*.54,.249,.135,2,b);
  const neckline=f===4?.034:f===3?.044:.01;
  plate(0,y,.101,[[-w*.48,.162],[-w*.26,.190],[-.054,.160+neckline],[0,.101+neckline],[.054,.160+neckline],[w*.26,.190],[w*.48,.162],[w*.50,.042],[w*.37,-.172],[w*.22,-.189],[-w*.22,-.189],[-w*.37,-.172],[-w*.50,.042]],.024,[1,2,4].includes(f)?2:0,0,b);
  for(const s of [-1,1]){
   const clav=s>0?'clavicle_l':'clavicle_r';
   orb(s*.208,1.421,.002,.088+v*.010,.065+v*.005,.105,f===4?2:0,clav);
   for(let j=0;j<2+(v>1)+(v>3);j++)plate(s*(.205+.013*j),1.427-.042*j,.079,targe([.102,.081,.101,.121,.088,.130][f]+v*.013,.094),.013,j===0?0:3,s*.17,clav);
   for(let j=0;j<3+v;j++)pin(s*(w*.32+j*.004),1.437-j*.032,.141,.005,1,b);
   const high=.132+v*.022+[0,.021,.046,.060,.031,.018][f];
   plate(s*.095,1.022,.113,targe(.090+f*.005+v*.004,high),.009,[1,3,4].includes(f)?2:0,s*.025,'pelvis');
   stitches(s*.129,1.01-high*.37,.140,high*.67,1,'pelvis',s*.012,3+v);
   strip([[s*.014,1.386,.148],[s*.083,1.449,.149],[s*.152,1.473,.136]],.012,.009,3,b);
   if(f===3||f===4){strip([[s*.136,1.47,.148],[s*.098,1.33,.160],[s*.044,1.183,.146]],.025,.012,2,b);roller(s*.083,1.292,.169,.021,b);}
  }
  if(f===1||f===2||f===5)for(let r=0;r<4+v;r++)for(let j=0;j<5;j++){
   const x=(j-2+.23*(r%2))*.055,Y=1.464-r*.034,Z=.134+.012*(1-(x/.178)**2);
   if(f===1)oval(x,Y,Z,.021,.024,.15,j%3===0?1:3,b,(r%2)*.7-.3);
   else if(f===2)plate(x,Y,Z,[[.018,.027],[.034,.009],[.027,-.026],[-.026,-.021],[-.030,.017]],.006,(j+r)%4===0?1:0,0,b);
   else {if(r%2===0)pin(x,Y,.152,.006,1,b);if(v>=2&&r%2===1)box(x,Y,.147,.029,.010,.007,3,0,0,.15,b);}
  }
  for(let q0=0;q0<2+v;q0++)plate(0,1.200-q0*.026,.137,targe(w*(.74-q0*.04),.052),.012,q0===0?3:0,0,b);
  strip([[-w*.46,1.07,.133],[-w*.24,1.083,.145],[0,1.073,.155],[w*.24,1.083,.145],[w*.46,1.07,.133]],.032,.009,2,'pelvis');
  roller(0,1.074,.165,.022+v*.004,'pelvis');
  if(v>1) sigil(0,1.382,.168,.021+v*.003,b);
 }else if(i.slot==='boots'||i.slot==='gloves'){
  const boot=i.slot==='boots';
  for(const side of [-1,1]){
   const bone=boot?(side>0?'foot_l':'foot_r'):(side>0?'hand_l':'hand_r');
   const x=side*(boot?.123:.326),y=boot?.105:.971;
   const L=(boot?[.235,.291,.158,.244,.221,.26][f]:[.126,.156,.132,.193,.146,.172][f])+v*.012,W=(boot?.067:.055)+v*.0024;
   if(boot){
    orb(x,y-.046,.080,W,.043,.130,2,bone);
    const sole=[[-.86,-1], [.82,-1],[.97,-.12],[.70,.74],[.33,1],[-.46,.95],[-.84,.62],[-1,-.08]];
    const sh=new T.Shape();sole.forEach(([a,b],p)=>p?sh.lineTo(a*W,b*.115):sh.moveTo(a*W,b*.115));sh.closePath();
    add(new T.ExtrudeGeometry(sh,{depth:.026,bevelEnabled:true,bevelSize:.007,bevelThickness:.004,bevelSegments:1}),2,x,y-.076,.084,1,1,1,-Math.PI/2,0,0,bone);
    if(f!==2)for(let j=0;j<2+v;j++)plate(x,y-.008+j*.014,.169-j*.016,targe(W*(1.44-.075*j),.036),.011,j===0?3:0,0,bone);
    else stitches(x-side*.036,y-.023,.171,.053,1,bone,side*.018,5+v);
   }else{
    orb(x,y-.023,.024,W,.070,.041,2,bone);
    for(let j=0;j<4;j++){
     const X=x+side*(.031-.020*j),Y=y-.079+(j===0?.011:0);
     orb(X,Y,.024,.012,.031,.015,2,bone);
     if(f!==1)for(let k=0;k<(v>1?3:2);k++)plate(X,Y+.014*k,.039,targe(.016,.023),.005,k%2?0:3,side*.07,bone);
    }
    orb(x+side*.041,y-.006,.023,.020,.039,.016,2,bone);
   }
   orb(x,y+L*.35,.012,W*.91,L*.50,boot?.057:.047,2,bone);
   if(f===2||f===3){for(let j=0;j<3+v;j++){
     const Y=y+.026+j*L/(4+v);
     strip([[x-W*.65,Y,.049],[x,Y+(j%2?.013:-.012),.068],[x+W*.69,Y,.049]],.019,.009,j%2?3:2,bone); pin(x+W*.39,Y,.079,.005,1,bone);
   }} else{
    plate(x,y+L*.37,.048,targe(W*(1.5+.042*f),L),.012,0,side*.06,bone);
    if(f!==1||v>0)for(let j=0;j<3+v;j++)strip([[x-W*.41,y+.025+L*j/(v+5),.070],[x,y+.035+L*j/(v+5),.076],[x+W*.51,y+.025+L*j/(v+5),.072]],.008,.007,j%2?1:3,bone);
   }
   stitches(x+side*W*.54,y+.015,.076,L*.64,1,bone,-side*.007,4+v);
   roller(x+side*.019,y+.053,.083,.012+v*.0011,bone);
  }
 }else throw new RangeError('Unknown slot');
 for(const out of channels.values()){
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(out.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(out.n,3));g.setAttribute('color',new T.Float32BufferAttribute(out.c,3));if(i.slot==='weapon'){
    const m=new T.Matrix4().makeTranslation(-.326,.973,.036)
      .multiply(new T.Matrix4().makeRotationZ(.23))
      .multiply(new T.Matrix4().makeTranslation(.326,-.973,-.036));
    g.applyMatrix4(m);
   }
   g.computeBoundingSphere();
   const m=new T.MeshStandardMaterial({vertexColors:true,metalness:out.cloth?.035:.53,roughness:out.cloth?.84:rough,side:T.DoubleSide});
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
globalThis.AshKnightFolios={items,fabricate,axes,mountToKnightBind};
})();

/* Ashbelow Fırtına Cadısı • İkinci koleksiyon • original mesh interpretations of shipped 2D art
   Runtime requires only Three supplied by caller. No texture downloads or procedural loops during frame. */
(()=>{
const themes=[
 {key:'chancel',name:'Çanaltı',med:'Dokuma keten, isli bronz',d:[0x221911,0x583d2a,0x8b7259,0xad9580,0xb0845d],refs:['4,1','3,1','2,3','5,1','5,3']},
 {key:'cairn',name:'Taş Dua',med:'Koyu taş, kemik dikişi',d:[0x282421,0x504840,0x838175,0xcbbea7,0xabb2a6],refs:['4,2','3,2','2,4','5,2','5,4']},
 {key:'mire',name:'Sis Bataklığı',med:'Nemli deri, patinalı sedef',d:[0x29251b,0x45443a,0x808673,0xbab498,0xa69a79],refs:['4,3','3,5','2,5','5,7','5,5']},
 {key:'noctuary',name:'Kara Kitap',med:'Morumsu is yünü, gümüş işlemeler',d:[0x261f23,0x474048,0x89847e,0xc0ad89,0x8c7da2],refs:['4,4','4,10','2,8','5,8','5,6']},
 {key:'votive',name:'Adak Aynası',med:'Dövülmüş bakır, kumaş arması',d:[0x2c1c18,0x604334,0x9b764e,0xdeb98b,0xb77855],refs:['4,7','3,7','2,9','5,8','5,9']},
 {key:'eclipse',name:'Kor Tutulması',med:'Gece çeliği, soluk altın ve kor taşı',d:[0x282225,0x483745,0xac9067,0xcaaf88,0xaf725e],refs:['4,10','3,10','2,10','5,8','5,10']}
];
const starts=[
 ['Yitik Dua','Gece Çanı','Rahip Yolu','Fener Hücresi','Kırık Kubbe'],['Mezar Sınırı','Ayaz Mabedi','Kemik Durağı','Çakıl Yankısı','Sarnıç Ağıdı'],['Bataklık Yeli','Saz Tokası','Paslı Berraklık','Sığ Su','Çamur Yemini'],['Sessiz Sayfa','Mürekkep Kolu','Gece Nöbeti','Yitik Harf','Kör Yazman'],['Solgun Adak','Kor Tanığı','Çatlak Yaldız','Nar Kozu','Fildişi Yemin'],['Kül Kehaneti','Tutulma Geçidi','Çatlak Ufuk','Yedinci Kül','Yıldızsız Ay']
];
const slots=['helm','weapon','armor','boots','gloves'];
const ends=[['Kukulası','Baş Sargısı','Sivri Şapkası','Hac Örtüsü','Ayin Tacı','Kor Hâlesi'],['Dal Asası','Ay Değneği','Anahtar Asası','Parçalı Küre','Bakır Kandili','Kor Gözü'],['Yol Cübbesi','Mezar Pelerini','Saz Dokuması','Lahit Kaftanı','Adak Zırhı','Tutulma Mantosu'],['Yol Çizmesi','Sarnıç Botu','Saz Çizmesi','Yazman Botu','Adak Çizmesi','Tutulma Çizmesi'],['Yol Eldiveni','Kemik Sargısı','Saz Eldiveni','Yazman Manşeti','Adak Eldiveni','Tutulma Pençesi']];
const items=Object.freeze(slots.flatMap((slot,i)=>themes.flatMap((p,f)=>starts[f].map((prefix,v)=>Object.freeze({id:'witch-folio-'+slot+'-'+(f+1)+(v+1),slot,name:prefix+' '+ends[i][f],family:p.name+' / '+p.med,variant:v+1,profile:f,loadout:'witch',reference:(i===1?'painted-weapons-01.png':'painted-equip-00.png')+':r'+p.refs[i].replace(',','c')})))));
function fabricate(T,item,quality='high'){
 if(!items.includes(item))item=items.find(x=>x.id===item?.id);
 if(!item)throw new RangeError('Unknown Witch folio');
 const f=item.profile,v=item.variant,lo=quality==='low',TWO=2*Math.PI,prof=themes[f], sw=.011*v, rnd=(i)=>Math.sin(i*1.635+v*2.119+f*3.227);
 const bins=[[],[],[],[],[]];const xp=(p,x=0,y=0,z=0)=>[p[0]+x,p[1]+y,p[2]+z];const mid=(a,b,t=.5)=>a.map((x,i)=>x+(b[i]-x)*t);
 function face(c,a,b,d,t=1){
  const u=b.map((x,i)=>x-a[i]),v=d.map((x,i)=>x-a[i]);
  if(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])<1e-9)return;
  bins[c].push([a,b,d,t]);
 }
 function quad(c,a,b,d,e,t){face(c,a,b,d,t);face(c,a,d,e,t);}
 function skin(cl,rings,close=true,fn=null){
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<rings[j].length-(close?0:1);i++){let k=(i+1)%rings[j].length;quad(cl,rings[j][i],rings[j][k],rings[j+1][k],rings[j+1][i],fn?.(i,j)??1);}
 }
 function rings(c,L,N=lo?8:18,fold=0,range=TWO,shift=0){
  const closed=Math.abs(range-TWO)<1e-5;
  const rings=L.map(([x,y,z,xr,zr,dr=0],j)=>Array.from({length:N+(closed?0:1)},(_,i)=>{
   const t=TWO*i/N*(range/TWO)+shift, w=1+(fold+dr)*Math.sin(t*(5+f%2)+rnd(j+5)*.35);
   return [x+xr*Math.cos(t)*w,y+dr*.095*Math.cos(t*(2+f%3)),z+zr*Math.sin(t)*w];}));
  skin(c,rings,closed,(i,j)=>.84+.25*Math.abs(Math.sin(i*2.6+j*.46)));
  return rings;
 }
 function wire(c,ps,r,sides=lo?4:7,taper=0){
  for(let i=1;i<ps.length;i++){
   const A=new T.Vector3(...ps[i-1]),B=new T.Vector3(...ps[i]),u=B.clone().sub(A).normalize();
   const right=u.clone().cross(Math.abs(u.z)>.93?new T.Vector3(0,1,0):new T.Vector3(0,0,1)).normalize(),up=u.clone().cross(right);
   const R=(p,j,m)=>p.clone().addScaledVector(right,m*r*Math.cos(TWO*j/sides)).addScaledVector(up,m*r*Math.sin(TWO*j/sides)).toArray();
   for(let j=0;j<sides;j++){quad(c,R(A,j,1-taper*(i-1)/(ps.length-1)),R(A,j+1,1-taper*(i-1)/(ps.length-1)),R(B,j+1,1-taper*i/(ps.length-1)),R(B,j,1-taper*i/(ps.length-1)),.91+.13*Math.cos(j*2.52));}
  }
 }
 function edge(c,ps,r,close=true){wire(c,close?[...ps,ps[0]]:ps,r);}
 function forging(c,ps,depth=.016,band=.16){
  const ctr=[0,1,2].map(i=>ps.reduce((s,p)=>s+p[i],0)/ps.length);
  const inside=ps.map(p=>xp(mid(p,ctr,band),0,0,depth));
  for(let i=0;i<ps.length;i++){
   let k=(i+1)%ps.length;quad(2,ps[i],ps[k],inside[k],inside[i],.82+.3*(i%2));face(c,inside[i],inside[k],xp(ctr,0,0,depth*1.75),.90+.033*i);
   if(!lo)quad(0,xp(ps[i],0,0,-depth*.56),xp(ps[k],0,0,-depth*.56),ps[k],ps[i]);
  }
  return inside;
 }
 function aura(x,y,z,r,sx,sy,phase=0,span=TWO,facets=lo?10:28){
  return Array.from({length:facets+1},(_,i)=>{let s=i*span/facets+phase;return [x+r*sx*Math.cos(s),y+r*sy*Math.sin(s),z+.0045*Math.cos(s*4+v)];});
 }
 function stone(x,y,z,r,c=4,n=6,ar=1){
  let A=aura(x,y,z,r,1,ar,.22*v,TWO,n).slice(0,-1),B=A.map(p=>xp(mid(p,[x,y,z],.26),0,0,r*.48));
  for(let i=0;i<A.length;i++){const j=(i+1)%A.length;quad(c,A[i],A[j],B[j],B[i],.65+(i%3)*.21);face(c,B[i],B[j],[x,y,z+r*.82],.82+(i%4)*.16);}
 }
 function rune(x,y,z,s,type=0){
  const p=[[[0,-1],[0,1],[-.7,.22],[.56,.47]], [[-.7,-1],[.51,.8],[.68,-.35],[-.71,.48],[.67,.21]], [[0,1],[.79,.31],[0,-1],[-.79,.31],[0,1]], [[-.75,.75],[.7,.75],[-.02,-.76],[-.02,1]],[[.64,.06],[0,-.8],[-.62,-.21],[0,.81],[0,-.91]], [[-.69,.70],[.69,.72],[-.67,-.66],[.7,-.61]]];
  wire(3,p[type%p.length].map(([a,b])=>[x+a*s,y+b*s,z]),lo?.0027:.0022,lo?4:5);
 }
 function stitches(p,c=3,r=.0023){
  if(lo)return;
  for(let i=1;i<p.length;i++){
   const stack=Math.ceil(Math.hypot(...p[i].map((x,j)=>x-p[i-1][j]))/.019);
   for(let j=0;j<stack;j++){const a=mid(p[i-1],p[i],j/stack),b=mid(p[i-1],p[i],(j+.42)/stack);wire(c,[a,xp(b,.003,.003,.002)],r,4)}
  }
 }
 function helm(){
  if(f<4){
   // Open-front hood: arc falls round whole back, face is an actual hole.
   const R=lo?9:22;
   if(f===2){ // Ring brim and crooked conical crown, not a hood with a band.
    const width=.189+sw*.77, lean=.024*v;
    const brim=rings(1,[[0,1.646,.012,width,.165,.14],[0,1.664,.008,width*.86,.144,.085],[0,1.674,-.017,.103,.092,.068]],R,.055);
    edge(2,brim[0],.005);stitches(brim[0],3,.0028);
    const cap=rings(0,[[0,1.673,-.030,.108,.097],[.018,1.719,-.045,.098,.083],[.031,1.783,-.042,.072,.067],[.053+lean*.6,1.831,-.043,.048,.052],[.083+lean,1.863,-.048,.020,.026],[.127+lean,1.865+sw,-.058,.003,.002]],R,.068);
    edge(1,cap[0],.009);stone(.037,1.702,.064,.022+sw*.22,4,5,1.13);rune(.056,1.744,.057,.022,2);
    return;
   }
   const arcs=[];for(let j=0;j<(lo?4:7);j++){
    let t=j/((lo?4:7)-1),y=(f===1?1.49:f===3?1.40:1.447)+t*((f===1?.284:.405)+.012*v);
    let w=(.097+.018*v/5)*Math.sin(Math.PI*(.17+.81*t))+.028;
    if(f===3)w+=.036*(1-t)**1.3;
    const gap=.27+.78*Math.sin(Math.PI*t*.87)*(1-t*.57)+(f===1?.19*(1-t):f===3?.12:0);
    let arc=Array.from({length:R+1},(_,i)=>{const phi=gap+(i/R)*(TWO-2*gap),a=phi+Math.PI*.5;const seam=(1+(.05+.012*v)*Math.sin(phi*8+f+.3*j));return [w*Math.cos(a)*seam+.023*rnd(2)*t*t*(f===1?1.7:1),y+.02*Math.sin(phi*3+v)*(1-t),-.026+w*.95*Math.sin(a)+(i===0||i===R?.023:0)];});
    arcs.push(arc);
   }
   skin(1,arcs,false,(i,j)=>.70+.31*Math.sin((i+.7*j)*.90)**2);
   for(let n of [0,R]){const e=arcs.map(z=>xp(z[n],0,0,.004));edge(2,e,.0055+sw*.09,false);stitches(e,3,.0027);}
   edge(0,arcs[0],.009,false);
   if(f===1)for(let j=0;j<4+v%3;j++)edge(j%2?1:0,aura(0,1.486+j*.038,.015,.124+j*.006,1,.105,.21*j,Math.PI*1.20,13),.012,false);
   if(f===3){for(let d of [-1,1]){const p=[[d*.105,1.66,.066],[d*.154,1.59,.069],[d*.139,1.484,.098],[d*.105,1.37-sw,.107],[d*.077,1.482,.123]];
    forging(1,p,.009,.10);stitches(p);rune(d*.124,1.478,.124,.026,d<0?4:3);}}
   stone(.022*rnd(2),1.671,.133,.019+sw*.09,4,5,1.6);
  }else{
   for(let side of [-1,1]){
    const w=.140+sw*.60;
    const lineC=[[0,1.650,.148],[side*w*.59,1.638,.128],[side*w,1.651,.040],[side*w*1.04,1.635,-.041],[side*w*.59,1.66,-.101]];
    wire(0,lineC,.018);wire(2,lineC.map(x=>xp(x,0,.012,.002)),.009);
    const n=(f===4?2:4)+v%3;
    for(let i=0;i<n;i++){const x=side*(.015+i*.020),y=1.651+i*.008,top=.07+sw*.73+.028*Math.cos(i*.84);
      const p=[[x,y,.159-i*.008],[x+side*.019,y+.026,.158-i*.010],[x+side*(.032+sw*.24),y+top,.137-i*.012],[x+side*.043,y+top*.45,.115-i*.008],[x+side*.037,y,.141-i*.008]];
      forging(i%2?1:4,p,.009,.31);if(!lo)stitches(p,3,.0019);}
   }
   const rad=.023+sw*.29;stone(0,1.685,.182,rad,4,7,1.42);
   edge(2,aura(0,1.685,.180,rad*1.29,1,1.23),.005,false);
  }
 }
 function armor(){
  const N=lo?10:23,h=[.67,.57,.49,.61,.44,.705][f]+.026*v;
  const bottom=1.051-h,fl=[.221,.164,.242,.207,.180,.253][f]+.011*v;
  const p=rings(1,[[0,bottom,.033,fl,.163,.18],[0,bottom+h*.22,.020,fl*.85,.146,.11],[0,1.05,.012,.171,.128],[0,1.187,.018,.156,.142],[0,1.33,.018,.192,.161],[0,1.429,-.014,.190,.145],[0,1.483,.006,.086,.079]],N,.074+.016*f);
  edge(2,p[0],lo?.005:.008);edge(0,p[1],.006);edge(2,p.at(-1),.009);
  const fronts=[];
  // Six distinct external volume patterns keyed to the painted garment families.
  if(f===0||f===1){
   const y=f===0?1.41:1.445,n=lo?12:26;
   const P=rings(f===0?0:1,[[0,y-.155,-.060,.225+.006*v,.169,.104],[0,y-.077,-.041,.207,.156,.067],[0,y,-.013,.179,.121],[0,y+.031,-.011,.115,.104]],n,.10,f===0?4.911:4.15,2.02+(f===0?0:.25));
   edge(2,P[0],.006,false);stitches(P[0],3);
  }else if(f===2||f===3){
   const n=lo?4:8;
   for(let i=0;i<n;i++){const a=i/n*TWO,r=f===2?.189:.174,x=Math.cos(a),z=Math.sin(a);
    const A=[x*r*.93,1.093,z*.139],B=[x*(r+.035),.964+.042*rnd(i),z*.174],C=[x*(r+.048)+.03*z,bottom+h*(.18+.12*i/n),z*.201-.025*x];
    const w=f===2?.041:.027,d=[z*w,0,-x*w],q=(p,m)=>xp(p,d[0]*m,0,d[2]*m);const poly=[q(A,-.45),q(A,.4),q(B,.93),C,q(B,-.92)];
    forging(i%3?1:0,poly,.009,.22);if(!lo)stitches(poly,3,.0019);
   }
  }else{
   for(let side of [-1,1])for(let i=0;i<(f===4?2:3);i++){const y=1.464-i*.027,a=.121+i*.032,w=.108+sw*.17;
    const p=[[side*a,y,.141],[side*(a+.022),y+.036,-.001],[side*(a+w),y+.056+(f===5?.058:0),-.058],[side*(a+w),y-.049,-.016],[side*(a+.033),y-.054,.121]];
    forging(i%2?2:1,p,.014,.25);
   }
  }
  for(let d of [-1,1]){
   let waist=d*(.069+.003*f),stride=d*(.09+.005*v);
   const laps=[[d*.072,1.404,.123],[d*(.161+.016*f),1.441,.112],[d*(.224+.014*v),1.405,.086],[d*(.161+.008*v),1.345,.170],[waist,1.162,.174],[d*.026,1.213,.194]];
   forging(f>3?2:0,laps,.011,.172);stitches(laps,3,.0024);
   let overlap=[[d*.037,1.093,.163],[d*.117,1.149,.156],[d*(.144+.007*v),.908,.176],[d*(.178+.010*f),bottom+.02+sw*.68,.178],[stride,bottom-.016,.196],[d*.047,bottom+.014+sw,.201]];
   const trim=forging(f%2?1:0,overlap,.009,.11);stitches(trim,3,.0021);
   const seam=[[d*.041,1.081,.201],[d*.071,.903,.204],[d*.086,bottom+.083,.218]];
   wire(2,seam,lo?.004:.005);stitches(seam);
   const u=f<2?1:f<4?2:3+v%2;
   for(let i=0;i<u;i++){
    const y=1.426-i*.023,h=.062+sw*.28+f*.007,x=.106+i*.038;
    const wing=[[d*(x-.034),y,.114],[d*(x+.01),y+h,-.014],[d*(x+.091),y+h*.64,-.045],[d*(x+.092),y-.034,.049],[d*(x+.018),y-.051,.110]];
    forging(f>3?1:0,wing,.012,.13);if(!lo)stitches(wing,3,.0027);
   }
   for(let i=0;i<(lo?2:4+v%3);i++)stone(d*(.050+.016*i),1.288-.032*i,.199-i*.004,.006+i*.00055,2,5,.95);
   rune(d*.105,.991,.205,.020+sw*.16,(f+v)%6);
   fronts.push(seam);
  }
  // True fastening volume all round the waist plus layered front medallion.
  const belts=rings(0,[[0,1.067,.020,.176,.136],[0,1.10,.019,.178,.140],[0,1.122,.019,.172,.134]],N,.027);
  belts.forEach(q=>edge(2,q,.005));
  const seal=.037+sw*.25;stone(0,1.092,.218,seal,1,lo?6:9,1.18);
  edge(2,aura(0,1.092,.225,seal*1.23,1,1.2,.14),.006,false);
  rune(0,1.092,.267,seal*.54,f);
  if(!lo)for(let i=0;i<6;i++)stone(Math.sin(i*TWO/6)*seal*1.26,1.092+Math.cos(i*TWO/6)*seal*1.4,.232,.004,3,4);
 }
 function weapon(){
  const X=-.50,Z=.24,Y=.62+[.92,.43,1.06,.35,.86,1.02][f]+sw*2.1,y0=.47,w=.109+sw*.56;
  const steps=lo?7:13;
  const hinge=(i)=>{const q=i/steps;return [X+.036*rnd(i*.38)*Math.sin(Math.PI*q),y0+(Y-y0)*q,Z-.011*Math.sin(q*Math.PI*3+f)]};
  const L=Array.from({length:steps+1},(_,i)=>hinge(i));
  if(f!==3){
   wire(0,L,.013+sw*.14,lo?5:8,.38);
   if(!lo)for(let j=0;j<3;j++)wire(j===0?1:2,L.map(([x,y,z],i)=>[x+.013*Math.cos(i*.9+j*TWO/3),y,z+.015*Math.sin(i*.9+j*TWO/3)]),.0027,4,.27);
   const loop=lo?18:38,tw=Array.from({length:loop+1},(_,i)=>{const j=i/loop*TWO*(4+v%3);return [X+.020*Math.cos(j),.618+.158*(i/loop),Z+.019*Math.sin(j)];});wire(1,tw,.0058,lo?4:6);
   for(let y of [.608,.785,Y-.103])edge(2,aura(X,y,Z,.017,.88,.36,0,TWO,lo?6:12),.005,false);
   stone(X,y0+.009,Z+.017,.020,2,5,1.32);
  }
  if(f===0){ // R3 forked wood staff, grain, linen and a tiny talisman.
   for(let d of [-1,1]){let a=d===1?1:.67+v*.03;const s=[[X,Y-.105,Z],[X+d*w*.28,Y-.018,Z-.01],[X+d*w*.55,Y+.044,Z],[X+d*w*.84,Y+.097*a,Z-.022],[X+d*w*.79,Y+.153*a,Z-.012],[X+d*w*(1.07+.05*d),Y+(.189+sw)*a,Z+.013]];
    wire(1,s,.019,lo?6:9,.92);if(!lo)wire(2,s.map(x=>xp(x,0,.006,.009)),.004,5,.68);}
   wire(2,[[X-w*.32,Y+.037,Z],[X-w*.35,Y-.074,Z+.02]],.003,4);stone(X-w*.35,Y-.108,Z+.021,.023,4,5,1.22);
  }
  if(f===1){ // R3 moon wand - real negative space, point tips and hammered perimeter.
   const ring=aura(X,Y+.082,Z,w,.82,1.12,-.82,4.66+v*.14);for(let i=1;i<ring.length;i++){const t=Math.sin(Math.PI*i/(ring.length-1));const a=ring[i-1],b=ring[i];const k=.008+.022*t;quad(2,a,b,xp(b,k*.74,-k,k*.3),xp(a,k*.74,-k,k*.3));}
   wire(2,ring,.008,lo?4:7,.85);stone(X,Y+.081,Z+.008,w*.25,4,6,1.18);
  }
  if(f===2){ // Painted cage-key; side blades are hollow and ring physically hangs.
   forging(1,[[X-.04,Y-.062,Z],[X-.03,Y+.101,Z],[X-.006,Y+.126,Z],[X+.028,Y+.096,Z],[X+.031,Y-.046,Z]],.022);
   for(let d of [-1,1])wire(2,[[X+d*.015,Y-.047,Z],[X+d*w*.52,Y-.014,Z],[X+d*w*.65,Y+.024,Z+.017],[X+d*w*.56,Y+.062,Z+.018],[X+d*w*.68,Y+.099+sw*.4,Z]],.009,lo?4:8,.7);
   edge(2,aura(X+w*.36,Y-.057,Z+.027,.030+sw*.17,1,1.18),.006,false);
   rune(X,Y+.059,Z+.035,.022,4);
  }
  if(f===3){ // Crescent cage around the orb: no shaft; one hollow ritual focus.
   stone(X,Y-.09,Z+.06,w*.64,4,lo?7:12,1.05);
   for(let j=0;j<3+v%3;j++){const t=TWO*j/(3+v%3);const arc=aura(X+.007*Math.cos(t),Y-.090,Z+.049+.051*Math.sin(t),w,.86,1.12,t,5.35);
     wire(2,arc,.008+sw*.025,lo?5:8,.61);}
   for(let d of [-1,1])for(let j=0;j<2+v%3;j++)stone(X+d*(.046+j*.014),Y-.082+j*.037,Z+.116,.013,3,5,.8);
  }
  if(f===4){ // Painted amber lantern in suspended iron ribs.
   const a=w*.55;
   for(let d of [-1,1])for(let dz of [-1,1])wire(2,[[X,Y-.085,Z],[X+d*a,Y-.030,Z+dz*a*.72],[X+d*a*.91,Y+.070,Z+dz*a*.70],[X+d*a*.30,Y+.119,Z+dz*a*.21],[X,Y+.139,Z]],.0075,lo?4:7);
   for(let y of [Y-.03,Y+.07])wire(0,[[X-a,y,Z-a*.7],[X+a,y,Z-a*.7],[X+a,y,Z+a*.7],[X-a,y,Z+a*.7],[X-a,y,Z-a*.7]],.008);
   stone(X,Y+.018,Z+a*.38,w*.33,4,6,1.38);
   edge(2,aura(X,Y+.149,Z,.021,1,1.21),.0045,false);
  }
  if(f===5){ // Eclipsed sun, alternating cast rays and engraving halo.
   const k=lo?8:14+2*(v%3);edge(0,aura(X,Y+.066,Z,w*.63,1,1.06),.017,false);edge(2,aura(X,Y+.066,Z+.019,w*.69,1,1.06),.010,false);
   for(let j=0;j<k;j++){const t=j*TWO/k,c=Math.cos(t),s=Math.sin(t),sx=-s,sy=c,A=[X+w*.59*c,Y+.066+w*.62*s,Z],B=[X+w*(1+.18*(j%2))*c,Y+.066+w*(1.05+.18*(j%2))*s,Z-.012*rnd(j)];
     forging(j%2?2:1,[xp(A,sx*.012,sy*.012),B,xp(A,-sx*.012,-sy*.012)],.008,.23);}
   stone(X,Y+.066,Z+.044,w*.39,4,8,1.09);rune(X,Y+.066,Z+.086,w*.19,v+f);
  }
 }
 function boots(){
  const height=[.28,.31,.37,.29,.40,.42][f]+sw*.51;
  for(let d of [-1,1]){
   const x=d*.169,z=.037,w=.062+.0016*v,toe=.143+.006*v;
   const shape=[
    [x,.015,z,w*1.09,toe],[x,.034,z,w*1.12,toe*1.02],[x,.066,z+.003,w*1.08,toe*.98],[x-d*.006,.111,z-.014,w*1.04,toe*.83],
    [x-d*.020,.156,z-.039,w*.84,toe*.58],[x-d*.027,.237,z-.047,w*.86,toe*.54],[x-d*.029,height,z-.056,w*.98,toe*.57,.078*Math.sin(v)]
   ];
   const R=rings(1,shape,lo?9:18,.051);edge(0,R[0],.012);edge(2,R[1],.005);edge(2,R.at(-1),.007);stitches(R.at(-1),3);
   const cap=[[x-w*.84,.055,z+toe*.84],[x-w*.50,.090,z+toe*.91],[x,.116,z+toe*.90],[x+w*.50,.092,z+toe*.91],[x+w*.84,.055,z+toe*.84],[x+w*.44,.041,z+toe*.96],[x-w*.43,.041,z+toe*.96]];
   const p=forging(f<3?0:1,cap,.008,.18);stitches(p,2,.0025);
   if(f<3){
    for(let i=0;i<3+v%3;i++){const y=.131+(height-.151)*i/(3+v%3),z=.099-.024*i/(3+v%3),w=.047;
     wire(0,[[x-w,y,z],[x+w*.47,y+.014,z+.001]],.012,5);wire(2,[[x-w*.62,y+.012,z+.010],[x+w*.46,y-.002,z+.010]],.003,4);if(!lo)stone(x+w*.49,y,z+.015,.011,3,5,1.13);}
   }else{
    for(let i=0;i<2+v%3;i++){const y=.157+(height-.172)*i/(2+v%3);
      forging(1,[[x-d*.061,y,.073],[x-d*.028,y+.022,.102],[x+.024*d,y+.038+.009*f,.098],[x+.043*d,y-.006,.092],[x-d*.019,y-.026,.105]],.01,.23);}
    rune(x-d*.021,height-.059,.122,.026,f+v);
    if(!lo)edge(0,[[x-d*.055,.159,.101],[x-d*.044,.268,.095],[x-d*.053,height-.001,.084]],.004,false);
   }
  }
 }
 function gloves(){
  const ht=.15+sw*.52;
  for(let d of [-1,1]){
   const X=d*.382,Y=1.027,Z=.148,P=d*.044;
   const base=[[X+P,Y-.009,Z+.039,.041,.046],[X+P*.79,Y+.023,Z+.029,.042,.048],[X+P*.48,Y+.056,Z+.009,.046,.047],[X+P*.15,Y+ht*.77,Z-.028,.050,.054],[X-P*.22,Y+ht,Z-.047,.054+sw*.24,.056]];
   const LR=rings(1,base,lo?8:16,.051);edge(2,LR.at(-1),.007);stitches(LR[1],2,.0025);
   // Finger elements in Witch-specific rest pose: thumb on the inside, 4 separate rounded phalanges.
   for(let i=0;i<4;i++){
    let xx=X+P+(i-1.5)*.014, l=.042+.004*(i===1||i===2)+sw*.17, j=[xx,Y+.005,Z+.054], k=xp(j,d*.006,-l*.55,.037+rnd(i)*.007),m=xp(k,-d*.010,-l*.42,.011);
    wire(0,[j,k,m],.011,lo?5:8,.24);
    wire(f>2?2:1,[xp(j,0,.004,.008),xp(k,0,.003,.007)],.010,lo?4:6,.22);
    if(!lo){stone(k[0],k[1]+.004,k[2]+.010,.006,3,5,1.18);wire(2,[k,m],.005,5,.6);}
   }
   wire(0,[[X-P*.20,Y+.025,Z+.061],[X-P*.38,Y-.009,Z+.073],[X-P*.49,Y-.016,Z+.105]],.013,lo?5:8,.29);
   const wrist=[[X-.049,Y+.056,Z+.058],[X+.036,Y+.022,Z+.086],[X+.050,Y+.071,Z+.055],[X+.031,Y+ht,Z+.001],[X-.033,Y+ht+.009,Z-.005]];
   const vplate=forging(f<3?0:1,wrist,.011,.16);stitches(vplate,3);
   if(f<3){
    for(let i=0;i<3+v%3;i++){
     let t=i/(3+v%3),y=Y+.057+ht*t*.58,z=Z+.069-.040*t;
     wire(2,[[X-.026,y,z],[X+.028,y+.013,z+.002]],.004,4);
    }
   }else{
    const sx=X-.005*d,sy=Y+.104;
    stone(sx,sy,Z+.07,.026+sw*.17,4,7,1.41);
    rune(sx,sy+.001,Z+.10,.012,f+v);
    if(!lo)for(let i=0;i<4;i++)stone(X+(i-1.5)*.021,Y+.051+i*.003,Z+.085,.005,3,4,1.1);
   }
  }
 }
 ({helm,armor,weapon,boots,gloves})[item.slot]();
 const root=new T.Group();root.name=item.id;root.userData.item=item;
 const P=[],C=[];
 for(let i=0;i<5;i++){const c=new T.Color(prof.d[i]);if(Number(T.REVISION)<=147&&(!T.ColorManagement||T.ColorManagement.legacyMode))c.convertSRGBToLinear();
  for(const [a,b,d,t] of bins[i]){P.push(...a,...b,...d);for(let j=0;j<3;j++){const z=t*(.90+.14*((j+1)%3)/2);C.push(c.r*z,c.g*z,c.b*z);}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();g.computeBoundingBox();
 root.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:item.slot==='armor'?.24:.40,roughness:item.slot==='armor'?.77:.61})));
 root.userData.triangles=P.length/9;return root;
}
globalThis.AshWitchFolios=Object.freeze({items,fabricate});
})();

(() => {
'use strict';
const styles=[
 ['4b4d4f','a1aaa4','332b23','735f37','Yelkovan','Taş Bekçisi','Yol Keseni','Tuz Madeni','Puslu Hudut'],
 ['5c4a3e','b6a080','2d2422','7b482d','Bakırdere','Kör Örs','Turna Kolu','Çatlak Siper','Kömürhane'],
 ['464752','ada7a0','312d3c','6c665c','Ak Geçit','Arduvaz','Kırçıl Ova','Eski Gümrük','Sarp Dönemeç'],
 ['443e38','ba9d71','443039','716565','Fenerci','Tortu Yolu','Kül Sırtı','Kestane Karakolu','Çıkmaz Nöbet'],
 ['4d5549','a99f83','3a2f23','8b714b','Ardıç Yaylası','Gürgen Boğazı','Yağlı Kuytu','Yelici','Gecikmiş Kervan'],
 ['353e41','a39987','27252a','7e6d5b','Kerkenez','Islak Tonoz','Kuyu Bekçisi','Uçurum Yolu','Yontu Kale']
];
const families={
 helm:['Savaş Başlığı','Boyun Kafesli Başlık','Dövme Yüzlük','Yivli Pot','Dökme Ense Siperliği','Kasnaklı Tolga'],
 weapon:['Ağız Yivli Büyük Kılıç','Kasnaklı Balta','Taneli Topuz','Kıvrık Palaska','Keser Çekiç','Uzun Saplı Kesici'],
 armor:['İç Askılı Cuirass','Ağır Torso Lameli','Dilgili Keten ve Çelik','Kuru Deri Katı','Katmanlı Bostancı Kaftanı','Ters Kemerli Sırt Zırhı'],
 boots:['Topuk Pabuçları','Meşe Tabanlı Savaş Botu','Yivli Boğaz Çizmesi','Kısa Demir Konç','Çift Tokalı Dizlikli Çizme','Çelik Eşik Botu'],
 gloves:['Yüksek Bilek Eldiveni','Tek Tokalı Zırh Eldiveni','Fırın Eldiveni','Menteşeli Deri Elcik','Feçeli Çelik Avuç','Eklem Halkalı Muhafızlık']
};
// Each folio column gives a different build, not a rank-only reskin.
// [body/edge width, height/length multiplier, slant, cuff/grip length, teeth/plating, hole seam, asymmetry]
const pattern=[
 [[85,101,-11,105,3,0,1],[106,88,2,91,1,4,-1],[92,117,6,118,4,1,0],[121,92,-5,126,2,3,1],[103,109,10,95,5,2,-1]],
 [[103,99,11,116,4,2,0],[86,85,-8,98,1,0,1],[128,106,0,130,2,3,-1],[99,115,7,89,3,4,0],[113,93,-5,110,5,1,1]],
 [[88,111,-7,105,5,1,-1],[108,96,5,95,2,3,0],[119,84,-12,125,1,0,1],[91,120,11,114,3,4,-1],[112,105,3,101,4,2,0]],
 [[115,92,6,91,2,4,1],[94,116,-9,109,4,2,-1],[101,86,-14,125,1,1,0],[120,104,3,101,3,0,1],[88,123,11,117,5,3,-1]],
 [[90,116,-7,113,3,3,0],[121,91,10,98,4,0,1],[104,107,-13,129,5,4,-1],[115,86,4,104,1,1,0],[96,120,0,91,2,2,1]],
 [[117,97,11,110,1,2,-1],[96,116,-7,92,3,0,0],[110,83,-3,119,4,4,1],[89,109,2,107,2,3,-1],[105,120,-11,131,5,1,0]]
];
const sourceRef={
 helm:['painterly-400-00.png:r4','painted-equip-00.png:r2','painterly-400-00.png:r5','painted-equip-00.png:r2','painterly-400-00.png:r5','painted-equip-00.png:r2'],
 weapon:['painted-weapons-01.png:r0','painted-weapons-01.png:r1','gear-model-00.png:r0','painterly-400-01.png:r8','painted-weapons-01.png:r1','gear-model-00.png:r2'],
 armor:['painterly-400-00.png:r2','painterly-400-00.png:r2','painted-equip-00.png:r0','painted-equip-00.png:r1','painterly-400-00.png:r0','painterly-400-00.png:r2'],
 boots: Array(6).fill('painterly-400-00.png:r7'),
 gloves: Array(6).fill('painterly-400-00.png:r6')
};
const attachments={helm:['head'],weapon:['hand_r'],armor:['spine_03','pelvis','clavicle_l','clavicle_r'],boots:['foot_l','foot_r'],gloves:['hand_l','hand_r']};
const items=Object.entries(families).flatMap(([slot,names])=>names.flatMap((family,f)=>Array.from({length:5},(_,v)=>({id:`knight-relic-${slot}-${f+1}${v+1}`,name:styles[f][4+v]+' · '+family,slot,family,design:f,variant:v,sourceRef:sourceRef[slot][f],profile:pattern[f][v],detailRank:[1,2,4,3,5][v],rarityHint:['normal','magic','rare','rare','unique'][v],tier:[1,20,40,60,80][v],attachments:attachments[slot]}))));
const axes={body:[0,1.27,0],head:[0,1.64,.005],footL:[.12,.12,0],footR:[-.12,.12,0],handL:[.32,.97,.025],handR:[-.32,.97,.025]};
function fabricate(T,i,quality='high'){
 const f=i.design,v=i.variant,q=quality==='low'?6:10; if(!Number.isInteger(f)||!styles[f]||!Number.isInteger(v)||v<0||v>4) throw new TypeError('Invalid equipment');
 const [width,height,slant,cuff,teeth,seam,asym]=pattern[f][v];const W0=width/100,H0=height/100,A=slant/100,C0=cuff/100;
 const rough=[.62,.58,.63,.65,.68,.61][f], cols=styles[f].slice(0,4).map((s,j)=>new T.Color('#'+s).convertSRGBToLinear().multiplyScalar([.89,1,.65,.72][j]));
 const channels=new Map(), group=new T.Group();group.name=i.id;
 function add(g,c,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,bone=i.attachments[0]){
   const key=bone+'|'+(c===2?'cloth':'metal');let out=channels.get(key);
   if(!out)channels.set(key,out={p:[],n:[],c:[],bone,cloth:c===2});
   const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)),nm=new T.Matrix3().getNormalMatrix(m);
   const a=g.attributes.position,n=g.attributes.normal,jj=g.index,u=new T.Vector3(),w=new T.Vector3(),color=cols[c];
   for(let k=0;k<(jj?jj.count:a.count);k++){let j=jj?jj.getX(k):k;u.fromBufferAttribute(a,j).applyMatrix4(m);w.fromBufferAttribute(n,j).applyMatrix3(nm).normalize();out.p.push(u.x,u.y,u.z);out.n.push(w.x,w.y,w.z);const sm=.91+.10*Math.sin(u.x*59+u.z*77)+.039*Math.sin(u.y*133-u.x*167)+.05*Math.sin(u.z*131+u.y*101);
   out.c.push(color.r*sm,color.g*sm,color.b*sm);}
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
 function strip(points,width,dep,c,bone){
  for(let j=1;j<points.length;j++){const a=points[j-1],z=points[j],dx=z[0]-a[0],dy=z[1]-a[1];box((a[0]+z[0])/2,(a[1]+z[1])/2,(a[2]+z[2])/2,width,Math.hypot(dx,dy)+width*.46,dep,c,0,0,-Math.atan2(dx,dy),bone);}
 }
 function stitches(x,y,z,h,c,bone,dx=0,steps=5){for(let j=0;j<steps;j++)box(x+dx*j/(steps-1),y+j*h/(steps-1),z,.005,.011,.005,c,0,0,j%2?.15:-.13,bone);}
 function targe(w,h,point=.43){return [[-w*.44,h*.42],[-w*.28,h*.52],[w*.26,h*.52],[w*.42,h*.41],[w*.49,h*.08],[w*.34,-h*.36],[w*(point-.22),-h*.48],[0,-h*.54],[-w*(point-.22),-h*.48],[-w*.34,-h*.36],[-w*.49,h*.08]];}
 function eye(x,y,z,w,b){
  box(x,y,z,w,.014,.007,2,0,0,x*.8,b);
  strip([[x-w*.51,y-.012,z+.005],[x,y-.015,z+.008],[x+w*.51,y-.010,z+.005]],.004,.005,1,b);
 }
 function roller(x,y,z,r,b){oval(x,y,z,r,r*.75,.15,1,b);pin(x,y,z+.004,r*.34,3,b);}
 function facet(x,y,z,w,h,d,rows,rims,bone){
   // Rounded and forged shell: continuous closed rings, graduated metal and exposed liners.
   const seg=quality==='low'?8:12,pos=[],norm=[],pal=[];
   const point=(j,t)=>{const [wx,zz,hy,px,pz]=rows[j],a=t*2*Math.PI/seg;return new T.Vector3(Math.sin(a)*w*wx+w*px,h*hy,Math.cos(a)*d*zz+d*pz);};
   for(let j=0;j<rows.length-1;j++) for(let k=0;k<seg;k++){
    let a=point(j,k),bb=point(j,k+1),c=point(j+1,k+1),e=point(j+1,k);
    const tint=rims.includes(j)?(k%3===0?3:1):(j===0?2:0);
    for(const [u,v0,w0] of [[a,bb,c],[a,c,e]]){
     const n=v0.clone().sub(u).cross(w0.clone().sub(u)).normalize();
     pos.push(...u.toArray(),...v0.toArray(),...w0.toArray());norm.push(...n.toArray(),...n.toArray(),...n.toArray());pal.push(tint);
    }
   }
   const addShell=(k)=>{
    const g=new T.BufferGeometry(),pv=[],nv=[];
    for(let j=0;j<pal.length;j++)if(pal[j]===k){pv.push(...pos.slice(9*j,9*j+9));nv.push(...norm.slice(9*j,9*j+9));}
    if(pv.length){g.setAttribute('position',new T.Float32BufferAttribute(pv,3));g.setAttribute('normal',new T.Float32BufferAttribute(nv,3));add(g,k,x,y,z);}
   };
   for(let k=0;k<4;k++)addShell(k);
 }
 function stitchLane(x,y,z,dx,dy,c,bone,steps){for(let j=0;j<steps;j++){const t=j/(steps-1);box(x+t*dx,y+t*dy,z,.004,.008,.005,c,0,0,.45+j%3*.34,bone);}}
 function cuts(x,y,z,w,h,bone){
  // Shallow tooling marks; inspired by rolled edges and etched bands in the hand-painted sprites.
  if(seam===0)for(let j=0;j<5+teeth;j++)pin(x-w*.47+w*j/(4+teeth),y+Math.sin(j*.48)*h*.18,z,.0039,j%3===0?1:3,bone);
  if(seam===1||seam===2)for(let k=-1;k<=1;k+=2)strip([[x,y-h*.41,z],[x+k*w*.22,y-h*.01,z+.003],[x+k*w*.44,y+h*.40,z]],.0048,.005,seam===1?1:3,bone);
  if(seam===3){oval(x,y,z,w*.34,h*.42,.14,1,bone,.13);pin(x,y,z+.008,w*.08,3,bone);}
  if(seam===4)for(let j=0;j<3+teeth;j++)box(x-.034+j*.010,y+Math.sin(j*1.31)*.005,z,.004,.014,.006,j%2?3:1,0,0,.48+asym*.16,bone);
 }
 if(i.slot==='helm'){
   const b='head',w=(.119+.004*f)*W0,h=.148*H0,y=1.663;
   const eyeY=y+.016+h*A,d=.115+C0*.009;
   const crown=[[.79,.85,-.76,0,0],[1,1,-.31,0,0],[.99,1.05,.18,0,-.04],[.91,.99,.42,A*.25,-.06],[.63,.74,.70,A*.42,-.09],[.32,.44,.88,A*.38,-.11],[.008,.008,1.01,A*.33,-.12]];
   if(seam===1||f===3){crown[4]=[.86,.94,.64,A*.4,-.10];crown[5]=[.73,.81,.71,A*.24,-.12];crown[6]=[.008,.008,.72,A*.32,-.11];}
   if(seam===4||f===5){crown[3]=[.88,.89,.46,A*1.4,-.03];crown[4]=[.49,.66,.73,A*2.0,-.03];crown[5]=[.26,.47,1.01,A*2.2,-.06];crown[6]=[.008,.008,1.10,A*1.55,-.10];}
   facet(0,y,-.013,w,h,d,crown,[1,f%2===0?4:2],b);
   const a=w*(.28+seam*.045),y0=[.03,.039,.053,.071,.060,.035][f]*H0,drop=.042*H0+.011*teeth;
   for(const s0 of [-1,1]){
    const flare=(.024+teeth*.008)*(1+s0*asym*.28), zz=d*.77;
    let out=[[s0*.01,.043],[s0*w*.75,.060],[s0*(w*.63+flare),.018],[s0*(w*.67+flare*.52),-drop*.72],[s0*a,-drop],[s0*.009,-drop*.29]];
    if(seam===0)out=[[s0*a,.045],[s0*(w+flare*.21),.046],[s0*(w+flare*.45),-.007],[s0*(w*.77),-drop],[s0*a,-drop*.63]];
    if(seam===4)out=[[s0*.015,.015],[s0*.031,.045],[s0*(w+flare),.035],[s0*(w+flare),-.016],[s0*w*.76,-drop*.55],[0,-drop*.88]];
    plate(0,y-y0,zz,out,.018,0,0,b,s0*.13);
    const lip=out.slice(2,5).map(([a0,r])=>[a0,y-y0+r,zz+.018]);
    strip(lip,.0055,.009,1,b);
    for(let j=0;j<teeth;j++)pin(s0*(.033+j*.012),y-y0-drop*.36+(j%2)*.014,zz+.027,.004,1,b);
    if(seam!==0)eye(s0*w*.43,eyeY,d+.010,.072*W0,b);
    if(f===1||f===4){
      plate(s0*w*.62,y-.041,-d*.52,[[0,.062],[s0*.064,.043],[s0*(.070+C0*.010),-.065],[s0*.032,-.091],[-s0*.022,-.058]],.023,3,-s0*.17,b,s0*.3);
    }
   }
   if(f===0||f===2||f===5)strip([[A*.06,y+h*.94,.029],[0,y+h*.65,d*.78],[0,y+h*.38,d+.007],[0,y+.047,d+.018]],.010,.010,f===2?0:3,b);
   if(seam===2)plate(0,y-.043,d+.004,[[-.013,.080],[.014,.080],[.023,-.053],[.006,-.067],[-.020,-.056]],.022,1,A,b);
   cuts(0,y+.074,d+.011,.064,.042,b);
 }else if(i.slot==='weapon'){
   const x=-.326,y=1.026,z=.036,b='hand_r',L=[.69,.49,.51,.64,.47,.72][f]*H0,w=[.092,.145,.083,.111,.109,.098][f]*W0,tail=f===5?.36*C0:.015,A1= A*(f===3?.75:.19);
   const low=-.164*C0, shaftEnd=f===5?tail+.095:(f===0||f===3?.131:L+.028);
   pipe(x,y+(shaftEnd+low)/2,z,.019+C0*.006,.023,shaftEnd-low,2,b);
   for(let j=0;j<8+teeth;j++)box(x,y+low+.019+j*.017,z+.022,.035,.005,.008,j%4?3:1,0,0,.24+A,b);
   if(f===5)for(let j=0;j<=teeth;j++)pipe(x,y+tail*.91*j/teeth,z,.026,.027,.014,1,b);
   if(seam%2)orb(x,y+low,z,.030*C0,.035,.029,0,b);
   else plate(x,y+low,z,targe(.055*C0,.075),.027,3,A,b);
   if([0,3,5].includes(f)){
    const start=y+.041, t0=tail+.013,dip=(L-tail)*.25, shoulder=t0+(L-tail)*.60;
    const Wp=w*(.49+teeth*.035),tip=L+(seam===3?.027:0);
    let P=[[-w*.19,t0],[-w*.45,t0+.060],[-w*.50,t0+dip],[-w*.46+A1*.2,shoulder],[-w*.40+A1*.7,L-.084],[A1,tip],[w*.44+A1*.7,L-.110],[Wp+A1*.37,shoulder],[w*.54,t0+dip],[w*.44,t0+.058],[w*.19,t0]];
    if(seam===0||seam===3)P[4]=[-Wp+A1*.9,L-.038];
    if(seam===1||seam===4){P[3]=[-w*.28+A1*.2,shoulder];P[7]=[w*.32+A1*.37,shoulder];}
    if(f===5){P[2]=[-w*.67,t0+dip];P[3]=[-w*.23+A1*.2,shoulder];P[8]=[w*.64,t0+dip];}
    plate(x,start,z,P,.022,0,0,b);
    for(const u of [P.slice(2,6),P.slice(5,9)])strip(u.map(([a,t])=>[x+a,start+t,z+.013]),.008,.009,1,b);
    strip([[x,y+t0+.09,z+.026],[x+A1*.21,y+shoulder,z+.026],[x+A1*.7,y+L-.085,z+.026]],.007,.006,3,b);
    const q=.068+.010*teeth;
    for(const si of [-1,1]){
     const K=q*(1+si*.16*asym);
     plate(x,y+.066,z,[[0,-.012],[si*(K*.68),-K*(.19+A*3)],[si*K,-K*(.02+A*3)],[si*K*.96,K*.19],[si*(K*.48),K*.23],[0,.027]],.019,0,0,b);
     pin(x+si*K*.81,y+.061+si*A*.03,z+.028,.013,1,b);
    }
    cuts(x,y+t0+.120,z+.030,.042,.033,b);
   }else if(f===1){
     const mid=y+L-.04;
     for(const ss of [-1,1]){
      const k=1+ss*asym*.29,q=w*k;
      const P=[[0,.045],[ss*q*.47,.092],[ss*q*.91,.106+(teeth*.005)],[ss*q*1.24,.038],[ss*q*1.26,-.045],[ss*q*.88,-.085-(seam*.007)],[ss*q*.40,-.043],[0,-.024]];
      plate(x,mid,z,P,.020,0,0,b);
      strip(P.slice(2,6).map(([a,v0])=>[x+a,mid+v0,z+.013]),.010,.009,1,b);
     }
     cuts(x,mid,z+.031,.048,.048,b);
   }else if(f===2){
    facet(x,y+L-.026,z,w,.104,w,[[.36,.36,-.68,0,0],[.78,.72,-.42,0,0],[1,1,-.16,0,0],[.97,.97,.23,0,0],[.71,.71,.61,0,0],[.14,.19,.77,0,0]], [1,4],b);
    for(let j=0;j<3+teeth;j++){
      const a=2*Math.PI*j/(3+teeth),xx=Math.sin(a)*w,zz=Math.cos(a)*w;
      pipe(x+xx,y+L-.025+((j%2)*.020),z+zz,.007,.022,.051+C0*.016,1,b,Math.cos(a)*1.22,0,-Math.sin(a)*1.22);
    }
    roller(x,y+L-.035,z+w,.028,b);
   }else{
    const yy=y+L-.024,P=[[-w*.92,-.049],[-w*.91,.058],[-w*.57,.067+teeth*.005],[w*.37,.043],[w*.82,.028],[w*1.43,-.020-A],[w*.94,-.027],[w*.66,-.054],[-w*.40,-.062]];
    plate(x,yy,z,P,.045,0,0,b);
    for(let j=0;j<teeth;j++)plate(x-w*.89,yy,.054+j*.009,targe(.025,.092),.010,j%2?3:1,0,b);
    cuts(x+w*.09,yy,z+.053,.053,.034,b);
   }
 }else if(i.slot==='armor'){
   const b='spine_03',w=[.382,.372,.355,.365,.401,.399][f]*Math.sqrt(W0),y=1.28,h=[.33,.37,.34,.39,.37,.395][f]*H0,d=.143;
   const variantCode=10*(f+1)+(v+1);
   const armorCut={21:[.018,.52,1.03],35:[.235,.48,.78],51:[.195,.19,1.01],62:[.092,.16,1.15]}[variantCode];
   const rows=[[.66,.80,-.50,0,0],[.77,.95,-.36,-.04,0],[1,1.10,.05,0,0],[.92,1.01,.26,0,0],[.63,.84,.55,A,0],[.49,.71,.61,A,0]];
   if(seam===4){rows[2]=[1.17,1.15,.07,0,0];rows[4]=[.79,.75,.49,A,0];}
   if(armorCut){
    rows[0][0]*=armorCut[2];rows[1][0]*=armorCut[2];rows[4][0]*=armorCut[2];rows[5][0]*=armorCut[2];
   }
   facet(0,y,.001,w*.51,h,d,rows,[1],b);
   for(const u of [-1,1]){
    const C=u>0?'clavicle_l':'clavicle_r';
    const aw=(.089+.010*teeth)*(1+asym*u*.16),ah=(.072+.018*(seam%3))*H0,off=.17+aw*.45;
    orb(u*off,1.43,.004,aw,.063*H0,.099,2,C);
    for(let j=0;j<2+(teeth%3);j++){
     let Q=targe(aw*(1.63-j*.14),ah*(.95+j*.096),.14+seam*.09);
     if(armorCut&&j===0){const outer=(u<0&&variantCode===51)||variantCode===35||variantCode===62?armorCut[1]:0;
      Q=Q.map(([x,z])=>[x*(1+outer),z+Math.max(0,x*u)*outer*1.66]);
     }
     plate(u*(off+j*.013),1.440-j*.032,.084,Q,.012,j%2?3:0,u*(A-.11*j),C);
    }
    const zz=.153,br=w*(.50+u*A*.14);
    const xp=seam===0? .027:(seam===1?.087:.057);
    const V=[[u*xp,y+h*.39,zz],[u*(br*.64),y+h*.27,zz+.011],[u*(br*.83),y-h*.10,zz-.004],[u*(br*.64),y-h*.30,zz-.008]];
    strip(V,.017*C0,.007,2,b);
    stitchLane(u*(br*.65),y-h*.13,.165,u*(-br*.21),h*.40,1,b,4+teeth);
    roller(u*br*.54,y+h*.16,.173,.014,b);
    let H=.135*C0+u*asym*.024+(f%3)*.053+(armorCut?(variantCode===62?u*.043:armorCut[0]*(u>0?1:.29)):0),Hw=.092+f*.007+teeth*.004;
    const rootx=u*(.083+.019*W0);
    plate(rootx,1.014,.118,targe(Hw,H,.13+seam*.11),.014,f===3||f===4?2:0,u*(.13+asym*.08),'pelvis');
    cuts(rootx,1.011,.147,Hw*.57,H*.47,'pelvis');
   }
   for(let j=0;j<2+(teeth%4);j++){
    const q=.033+j*.007;
    plate(0,y-.066-j*.031,.147,targe(w*(.77-j*.053),q),.012,j%3?0:3,0,b);
   }
   const key=f===1||f===2||f===5;
   if(key)for(let r=0;r<3+teeth;r++)for(let j=0;j<4+(seam%2);j++){
    const P=(j-(3+seam%2)/2)*.062*W0+((r%2)*.009),Q=y+.136-r*.035;
    if(f===1)plate(P,Q,.154,targe(.064,.041,.2+seam*.04),.008,(r+j)%3===0?3:0,A,b);
    if(f===2)oval(P,Q,.155,.021,.025,.14,(j+r)%3===0?1:3,b,Math.PI*r*.12);
    if(f===5)plate(P,Q,.155,[[.011,.030],[.032,-.002],[.002,-.029],[-.022,-.008],[-.022,.016]],.006,j%3?0:3,A,b);
   }
   if(!key)for(let j=0;j<3+teeth;j++)strip([[-w*.20,y+.153-j*.030,.162],[0,y+.145-j*.030,.176],[w*.18,y+.155-j*.030,.163]],.007,.007,f===4?2:3,b);
   cuts(0,y+.050,.180,.086,.070,b);
 }else if(i.slot==='boots'||i.slot==='gloves'){
   const boot=i.slot==='boots',variantCode=10*(f+1)+(v+1);
   // Each reassigned cut is an intentional distinct glove silhouette; integral hand footprint remains.
   const glove={12:[.54,1.35,.05],13:[1.38,1.15,.03],15:[1.28,1.14,.082],21:[.87,1.53,.040],31:[.61,1.15,.045],32:[.89,1.07,.09],41:[1.17,1.70,.034],42:[1.43,1.16,.09],43:[.75,1.35,.027],54:[.68,1.68,.08],55:[1.02,1.25,.11],61:[.53,1.55,.08],64:[1.27,1.36,.054],65:[1.70,1.15,.05]}[variantCode];
   const length=(boot?[.216,.170,.285,.135,.300,.220][f]:[.158,.125,.157,.150,.185,.139][f])*C0;
   for(const u of [-1,1]){
    const b=boot?(u>0?'foot_l':'foot_r'):(u>0?'hand_l':'hand_r'),x=u*(boot?.123:.326),y=boot?.101:.971,W=(boot?.064:.052)*W0, D=(boot?.063:.047)*(1+u*asym*.092),s0=u*A;
    const shell=[[.53,.70,-.29,0,0],[.72,.89,-.13,0,0],[.93,1,.13,0,-.08],[.83,.93,.46,s0,-.10],[.79,.79,.75,s0*.9,-.05],[.82,.76,.91,s0*.8,-.04]];
    if(seam===1||seam===2){shell[4]=[1.05,.99,.74,s0,-.09];shell[5]=[1.10,.92,.78,s0,-.08];}
    if(seam===3){shell[5]=[.60,.74,1.03,s0,-.10];}
    if(!boot&&glove){
     shell[3][0]*=glove[1]*.95;shell[4][0]*=glove[1];shell[5][0]*=glove[1];shell[5][2]*=glove[0];
     shell[4][2]=shell[5][2]*.83;
    }
    facet(x,y,.017,W,length,D,shell,[1,(seam%2)?4:3],b);
    if(boot){
     const toe=(.124+.012*teeth)*H0,heel=(.058+.009*(f%4))*W0;
     orb(x,y-.053,toe*.40,W,.042,toe*.87,2,b);
     plate(x,y-.044,.036,[[ -W*.68,-.024],[W*.68,-.024],[W*.74,.013],[W*.28,.024],[-W*.51,.014]],toe*.96,3,0,b);
     const P=targe(W*(1.4+seam*.09),.039+teeth*.003,.14+seam*.10);
     for(let q=0;q<2+(teeth%4);q++)plate(x,y-.024+.013*q,toe*.96-q*.021,P,.012,q%2?3:0,s0,b);
     box(x,y-.065,-heel*.42,W*1.22,.032,heel,2,0,0,s0,b);
     if(f>=4)box(x,y-.029,-heel*.76,W*1.64,.034,heel*.36,1,0,s0,0,b);
    }else{
     orb(x,y-.028,.025,W,.068,.040,2,b);
     for(let j=0;j<4;j++){
      const spread=glove&&[12,31,43,61].includes(variantCode)?(1+((j%3)*.15)):(1+seam*.023);
      const fx=x+u*(.031-.021*j)*spread,fy=y-(.079-(j%3)*.003)*(1+asym*u*.06)*(glove&&[15,32,55,64].includes(variantCode)?1.13+.10*(j%2):1);
      orb(fx,fy,.024,.011,.026+H0*.004,.014,2,b);
      if(f!==2||teeth>2)for(let k=0;k<2+(seam%2);k++)plate(fx,fy+.012*k,.037,targe(.015,.020,.15+seam*.08),.004,(k+j)%2?0:3,s0,b);
     }
     orb(x+u*.042,y-.011,.027,.019,.032,.018,2,b);
    }
    // Visible cuff / toe construction choices, not a palette variation. Preserve wrist/sole fit.
    const shapeID=(f*2+v)%5, y1=y+length*.68, zz=D+.026;
    if(boot){
     if(shapeID===0){
      for(const side of [-1,1])plate(x+side*W*.72,y+.081,.028,[[0,-.059],[side*.030,-.052],[side*.046,.038],[side*.020,.122],[0,.105],[-side*.006,.012]],.032,0,side*.10,b,side*.34);
     }else if(shapeID===1){
      plate(x,y+.131,.048,targe(W*1.46,.100+seam*.011,.26),.020,3,s0,b);
      plate(x,y-.013,.071,[[ -W*.91,-.021],[W*.91,-.021],[W*1.03,.024],[W*.62,.040],[-W*.63,.037],[-W*.96,.024]],.092*H0,0,0,b);
     }else if(shapeID===2){
      plate(x+u*W*.40,y1,.054,targe(W*1.55,.131+C0*.024,.16),.022,0,-u*.26,b,u*.22);
      plate(x,y+.115,-.053,[[ -W*.87,-.028],[W*.87,-.028],[W*.92,.083],[0,.129],[-W*.84,.078]],.020,3,s0,b);
     }else if(shapeID===3){
      orb(x+u*W*.67,y+.022,.058,W*.55,.046,.059,3,b);
      plate(x,y+.039,.137,[[ -W*.83,-.019],[W*.83,-.019],[W*.69,.026],[0,.042],[-W*.56,.029]],.053*W0,0,s0,b);
     }else{
      plate(x,y+.026,-.031,[[ -W*.83,-.050],[W*.93,-.043],[W*.95,.013],[W*.53,.049],[0,.057],[-W*.49,.046],[-W*.71,.022]],.063,3,0,b);
      if(asym)plate(x+u*W*.55,y+.132,.070,targe(W*.93,.112+.017*teeth,.23),.028,0,u*.28,b);
     }
    }else{
     if(glove){
      const gy=y+length*.64;
      if([13,42,65].includes(variantCode)){ // forked long wrist guards; center open
       for(const t of [-1,1])plate(x+t*W*.48,gy,.037,[[ -W*.33,-.029],[W*.31,-.021],[W*.24,glove[2]],[0,glove[2]+(t*asym)*.026],[-W*.24,glove[2]*.73]],.021,0,t*.14,b,t*.25);
      }else if([32,55,64].includes(variantCode)){ // shield-shaped extension on hand's outside only
       plate(x+u*W*.67,gy,.041,[[0,-.035],[u*glove[2]*.68,-.017],[u*glove[2],.019],[u*glove[2]*.64,.052],[0,.025],[-u*.011,.004]],.022,0,u*.08,b);
      }else if([15,21,41,54].includes(variantCode)){ // angled cut cuff with different outer rise
       plate(x,gy,.053,[[ -W*.98,-.040],[W*.96,-.040],[W*1.12,glove[2]*(.82+A*3)],[W*.32,glove[2]*.74],[-W*1.10,glove[2]*(.67-A*4)]],.021,0,u*.08,b);
      }else if([12,31,43,61].includes(variantCode)){ // short closed mesh links; silhouette and void show on sides
       oval(x+u*W*.64,gy,.061,.036+glove[2]*.30,.032+glove[2]*.51,.18,0,b,-u*.30);
       pin(x+u*W*.39,gy-.020,.065,.010,1,b);
      }
     }
     if(shapeID===0){
      plate(x+u*.015,y1,zz,targe(W*2.06,length*.52,.23),.025,0,-u*.17,b);
      strip([[x-u*W*.65,y1-.020,zz+.025],[x,y1+.020,zz+.031],[x+u*W*.63,y1-.016,zz+.025]],.006,.005,1,b);
     }else if(shapeID===1){
      const yy=y-.045;
      plate(x,yy,.052,[[ -W*.97,-.027],[W*.95,-.018],[W*.93,.022],[W*.67,.051],[-W*.54,.048],[-W*.98,.027]],.026,0,s0,b);
      for(let j=0;j<3;j++)pin(x+W*(j-1)*.55,yy,.086,.012*(.85+j*.11),3,b);
     }else if(shapeID===2){
      plate(x+u*.031,y1-.017,zz,[[0,-.026],[u*.054,-.029],[u*.067,.014],[u*.039,.056],[0,.029],[-u*.016,.011]],.019,0,u*.09,b);
      cuts(x+u*.055,y1,zz+.026,.033,.036,b);
     }else if(shapeID===3){
      facet(x,y1+.029,.019,W*1.02,.077,D*1.12,[[.68,.72,-.28,0,0],[.82,.85,.03,0,0],[1.06,1,.43,s0,0],[1.1,1.01,.49,s0,0]], [2],b);
      for(let s1 of [-1,1])roller(x+s1*W*.60,y+.047,.077,.010,b);
     }else{
      plate(x,y+.029,.059,targe(W*1.14,length*.54,.29),.027,0,u*.08,b);
      for(let j=0;j<3;j++)plate(x+u*W*.65,y+.009+j*.026,.034,[[0,-.014],[u*.036,-.010],[u*(.029+j*.007),.026],[0,.017]],.017,3,0,b);
     }
    }
    const P=targe(W*(.97+.14*seam),length*(.72+.06*seam),.18+.08*seam);
    if(f!==2||seam%2)plate(x,y+length*.43,D+.023,P,.011,0,s0,b);
    for(let j=0;j<2+(teeth%4);j++){
       const y0=y+.023+j*length*.12;
       strip([[x-W*.55,y0,.060],[x,y0+.008+slant*.0008,D+.044],[x+W*.61,y0-.007,.063]],.010*H0,.008,j%2?3:2,b);
       pin(x+W*.32*u,y0,D+.046,.006,1,b);
    }
    stitches(x+W*.53*u,y+.023,D+.039,length*.62,1,b,-u*.012,4+teeth);
    cuts(x,y+length*.60,D+.05,W*.75,length*.24,b);
   }
 }else throw new RangeError('Unknown slot');
 for(const out of channels.values()){
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(out.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(out.n,3));g.setAttribute('color',new T.Float32BufferAttribute(out.c,3));if(i.slot==='weapon'){
    const m=new T.Matrix4().makeTranslation(-.326,.973,.036)
      .multiply(new T.Matrix4().makeRotationZ(.23))
      .multiply(new T.Matrix4().makeTranslation(.326,-.973,-.036));
    g.applyMatrix4(m);
   }
   g.computeBoundingSphere();
   const m=new T.MeshStandardMaterial({vertexColors:true,metalness:out.cloth?.035:.53,roughness:out.cloth?.84:rough,side:T.DoubleSide});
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
  if(b==='head'){el.position.y+=.041;el.position.z+=.037;}
  if(offset[b]){
   const local=rigRoot.worldToLocal(bone.getWorldPosition(new T.Vector3()));
   el.position.copy(local).sub(new T.Vector3(...offset[b]));
   if(g.userData.slot==='weapon')el.position.z-=.011;
  }
  rigRoot.add(el);el.updateWorldMatrix(true,false);bone.attach(el);mounted.push(el);
 }
 return mounted;
}
globalThis.AshKnightRelics={items,fabricate,axes,mountToKnightBind};
})();

/* Ashbelow Fırtına Cadısı – Üçüncü koleksiyon. Independent silhouettes, delivered offline. */
(()=>{
const sources=[
 ['Ayaz Kilidi','Pamuk, mat mavi demir ve kırık mine',[0x1e2429,0x414a52,0x899b9e,0xc6d9d3,0x849189]],
 ['Karaburun','Yağlı kömür, oksit ve koyu keçe',[0x191718,0x343031,0x7a6e60,0xbfb29b,0x8e765f]],
 ['Kül Pası','Keten, ceviz deri ve kiremit boyası',[0x271a15,0x704637,0x96664d,0xc6ac83,0xa97455]],
 ['Gecetaşı','Lahit taşı ve çürük gümüş',[0x242328,0x474958,0x9c9087,0xc9beac,0x7a7a93]],
 ['Kendi Gölgesi','Aşınmış kalay, eritilmiş mor pigment',[0x26222d,0x594c61,0x9a8495,0xccc0cb,0x987492]],
 ['Kurt Kütüğü','Islak ahşap, yosun ve kemik',[0x2c2620,0x545640,0x917f55,0xb4aa7d,0x75845a]],
 ['Kandilli Geçit','Yanmış ceviz, koyu cilalı bronz',[0x2d201c,0x6a4934,0x9a7957,0xdbbf8a,0xa26f55]],
 ['Tuz Soluğu','Dikişli yağmurluk ve yeşil bakır',[0x172529,0x435a57,0x858c70,0xc1c5a6,0x5c9a92]],
 ['Toz Mührü','Tozlu mum, koyu kumtaşı ve nar',[0x332622,0x6e4a4c,0xa08774,0xd4bca4,0x9a6158]],
 ['Kor Kütüphanesi','Katran, dövme metal ve buğulu şarap',[0x1f1919,0x53413a,0x927562,0xd7b091,0xab6855]]
];
const groups={
 helm:['Yarım Mesh','Alın Siperliği','Gezgin Kuşluğu','Yırtık Kuşak','Gözcü Takkesi','Boynuzlu Örtü','İki Uçlu Duvak','İplik Tacı','Örgülü Kukuleta','Hançer Hilali'],
 weapon:['Ayaklı Küre','Çifte Anahtar','Kemik Kanca','Çengel Değneği','Sarkıt Çanı','İçi Boş Ay','Yol Feneri','İkiz Yaprak','Saat Asası','Sırt Nişanı'],
 armor:['Dar Mühür Yeleği','Kuzey Paltosu','Çapraz Dokulu Cüppe','Çözgü Pelerini','Yazman Önlüğü','Orman Omuzluğu','Yol Keçesi','Sedef Yağmurluğu','Mezar Robası','Köz Yakası'],
 boots:['Kısa Deri Iskarpin','Yokuş Çizmesi','Yama Botu','Şerit Dizliği','Körüklü Çizme','Tırnak Sargısı','Yün Konç','Tuz Çizmesi','Kama Topuk','Menteşeli Bot'],
 gloves:['Parmak Ucu Açık','Kısa Vurma','Avuç Sargısı','Ekli Elcik','Ruh Örgüsü','Toprak Pençesi','Madenci Tulum','Zil Manşeti','Uzun Salpa','Çift Ağızlı Deri']
};
const moods=['Kör Nöbet','Delik Kar','İkindi','Kaya Gölgesi','Kış Ağıdı','İz Avı','Uzun Gece','Nemli Oda','Kaybolan Kayıt','Son Ocak'];
const cuts=['Yolcu','Nöbetçi','Usta'];
const icons={helm:[1,4,3,2,4,2,4,7,1,10],weapon:[10,4,2,1,7,6,7,5,9,8],armor:[1,4,5,6,7,8,3,4,9,10],boots:[1,2,7,8,1,2,7,8,7,8],gloves:[3,4,3,5,6,9,4,6,9,10]};
const items=Object.freeze(Object.entries(groups).flatMap(([slot,styles],j)=>styles.flatMap((style,f)=>cuts.map((cut,v)=>Object.freeze({id:'witch-relic-'+slot+'-'+String(f+1).padStart(2,'0')+'-'+(v+1),slot,name:moods[f]+' '+style+' / '+cut,family:style+' · '+sources[f][1],variant:v+1,profile:f,loadout:'witch',reference:(slot==='weapon'?'painted-weapons-01.png':'painted-equip-00.png')+':r'+({helm:4,weapon:f===0?4:3,armor:2,boots:5,gloves:5}[slot])+'c'+icons[slot][f]})))));
function fabricate(T,item,quality='high'){
 if(!items.includes(item))item=items.find(x=>x.id===item?.id);
 if(!item)throw new RangeError('Unknown Witch relic');
 const f=item.profile,v=item.variant,lo=quality==='low',TWO=2*Math.PI,prof={d:sources[f][2]},sw=.015*v,rnd=(i)=>Math.sin(i*1.635+v*2.119+f*3.227),trait=v-1;
 const bins=[[],[],[],[],[]];const xp=(p,x=0,y=0,z=0)=>[p[0]+x,p[1]+y,p[2]+z];const mid=(a,b,t=.5)=>a.map((x,i)=>x+(b[i]-x)*t);
 function face(c,a,b,d,t=1){
  const u=b.map((x,i)=>x-a[i]),v=d.map((x,i)=>x-a[i]);
  if(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])<1e-9)return;
  bins[c].push([a,b,d,t]);
 }
 function quad(c,a,b,d,e,t){face(c,a,b,d,t);face(c,a,d,e,t);}
 function skin(cl,rings,close=true,fn=null){
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<rings[j].length-(close?0:1);i++){let k=(i+1)%rings[j].length;quad(cl,rings[j][i],rings[j][k],rings[j+1][k],rings[j+1][i],fn?.(i,j)??1);}
 }
 function rings(c,L,N=lo?8:18,fold=0,range=TWO,shift=0){
  const closed=Math.abs(range-TWO)<1e-5;
  const rings=L.map(([x,y,z,xr,zr,dr=0],j)=>Array.from({length:N+(closed?0:1)},(_,i)=>{
   const t=TWO*i/N*(range/TWO)+shift, w=1+(fold+dr)*Math.sin(t*(5+f%2)+rnd(j+5)*.35);
   return [x+xr*Math.cos(t)*w,y+dr*.095*Math.cos(t*(2+f%3)),z+zr*Math.sin(t)*w];}));
  skin(c,rings,closed,(i,j)=>.84+.25*Math.abs(Math.sin(i*2.6+j*.46)));
  return rings;
 }
 function wire(c,ps,r,sides=lo?4:7,taper=0){
  for(let i=1;i<ps.length;i++){
   const A=new T.Vector3(...ps[i-1]),B=new T.Vector3(...ps[i]),u=B.clone().sub(A).normalize();
   const right=u.clone().cross(Math.abs(u.z)>.93?new T.Vector3(0,1,0):new T.Vector3(0,0,1)).normalize(),up=u.clone().cross(right);
   const R=(p,j,m)=>p.clone().addScaledVector(right,m*r*Math.cos(TWO*j/sides)).addScaledVector(up,m*r*Math.sin(TWO*j/sides)).toArray();
   for(let j=0;j<sides;j++){quad(c,R(A,j,1-taper*(i-1)/(ps.length-1)),R(A,j+1,1-taper*(i-1)/(ps.length-1)),R(B,j+1,1-taper*i/(ps.length-1)),R(B,j,1-taper*i/(ps.length-1)),.91+.13*Math.cos(j*2.52));}
  }
 }
 function edge(c,ps,r,close=true){wire(c,close?[...ps,ps[0]]:ps,r);}
 function forging(c,ps,depth=.016,band=.16){
  const ctr=[0,1,2].map(i=>ps.reduce((s,p)=>s+p[i],0)/ps.length);
  const inside=ps.map(p=>xp(mid(p,ctr,band),0,0,depth));
  for(let i=0;i<ps.length;i++){
   let k=(i+1)%ps.length;quad(2,ps[i],ps[k],inside[k],inside[i],.82+.3*(i%2));face(c,inside[i],inside[k],xp(ctr,0,0,depth*1.75),.90+.033*i);
   if(!lo)quad(0,xp(ps[i],0,0,-depth*.56),xp(ps[k],0,0,-depth*.56),ps[k],ps[i]);
  }
  return inside;
 }
 function aura(x,y,z,r,sx,sy,phase=0,span=TWO,facets=lo?10:28){
  return Array.from({length:facets+1},(_,i)=>{let s=i*span/facets+phase;return [x+r*sx*Math.cos(s),y+r*sy*Math.sin(s),z+.0045*Math.cos(s*4+v)];});
 }
 function stone(x,y,z,r,c=4,n=6,ar=1){
  let A=aura(x,y,z,r,1,ar,.22*v,TWO,n).slice(0,-1),B=A.map(p=>xp(mid(p,[x,y,z],.26),0,0,r*.48));
  for(let i=0;i<A.length;i++){const j=(i+1)%A.length;quad(c,A[i],A[j],B[j],B[i],.65+(i%3)*.21);face(c,B[i],B[j],[x,y,z+r*.82],.82+(i%4)*.16);}
 }
 function rune(x,y,z,s,type=0){
  const p=[[[0,-1],[0,1],[-.7,.22],[.56,.47]], [[-.7,-1],[.51,.8],[.68,-.35],[-.71,.48],[.67,.21]], [[0,1],[.79,.31],[0,-1],[-.79,.31],[0,1]], [[-.75,.75],[.7,.75],[-.02,-.76],[-.02,1]],[[.64,.06],[0,-.8],[-.62,-.21],[0,.81],[0,-.91]], [[-.69,.70],[.69,.72],[-.67,-.66],[.7,-.61]]];
  wire(3,p[type%p.length].map(([a,b])=>[x+a*s,y+b*s,z]),lo?.0027:.0022,lo?4:5);
 }
 function stitches(p,c=3,r=.0023){
  if(lo)return;
  for(let i=1;i<p.length;i++){
   const stack=Math.ceil(Math.hypot(...p[i].map((x,j)=>x-p[i-1][j]))/.019);
   for(let j=0;j<stack;j++){const a=mid(p[i-1],p[i],j/stack),b=mid(p[i-1],p[i],(j+.42)/stack);wire(c,[a,xp(b,.003,.003,.002)],r,4)}
  }
 }
 const d2=(p,d)=>p.map(([x,y,z])=>[d*x,y,z]);
 const band=(c,y,xr,zr,phase=0,span=TWO,z=.018)=>{const a=aura(0,y,z,1,xr,.009,phase,span);a.forEach((x,i)=>{x[2]+=Math.sin(phase+span*i/(a.length-1))*zr});edge(c,a,.0065,false);return a};
 function plateSym(c,d,p,depth=.015){return forging(c,d2(p,d),depth,.17);}
 function staffHead(x,y,z,k,v){
  const w=.086+sw*.7;
  switch(k){
  case 0: // preserved open-bottom stand, not a ring and stick
   for(let i=0;i<3+(v===3);i++){const a=TWO*i/(3+(v===3)),d=Math.cos(a),e=Math.sin(a);
    wire(2,[[x+d*w*.93,y-.133,z+e*w*.93],[x+d*w*.76,y-.059,z+e*w*.76],[x+d*w*.41,y-.030,z+e*w*.41]],.013,lo?4:7,.45);}
   stone(x,y+.028,z,w*.67,4,lo?6:10,1.22);for(let m=0;m<2+v%2;m++)wire(2,aura(x,y+.029,z+.017*m,w*(.73+.09*m),1.05,.83,-.7+.83*m,4.32+.3*v),.005,lo?4:7);
   break;
  case 1: // interlocking wards of offset forged keys
   for(let d of [-1,1]){const o=x+d*.036,e=y+d*.042;
    wire(2,[[x,y-.065,z],[o,e-.066,z-.009],[o,e+.089,z],[o+d*w*.38,e+.089,z],[o+d*w*.38,e+.046,z],[o+d*w*.67,e+.046,z]],.013,lo?5:8);
    forging(1,[[o-d*.014,e+.046,z],[o+d*w*.27,e+.061,z],[o+d*w*.67,e+.025,z],[o+d*w*.64,e-.007,z],[o,e+.013,z]],.012);}
   if(v>=2)stone(x,y+.07,z+.022,.019+.002*v,4,5,1.82);
   break;
  case 2: // flint hook and hanging bone or nail lattice
   wire(2,[[x,y-.111,z],[x-w*.26,y-.032,z],[x-w*.58,y+.055,z],[x-w*.46,y+.137,z],[x+w*.14,y+.170,z],[x+w*.65,y+.113,z],[x+w*.68,y+.056,z],[x+w*.37,y+.026,z]],.019,lo?4:8,.77);
   for(let i=0;i<v;i++){let q=x+(i-1)*w*.28;wire(3,[[q,y+.123,z],[q+.011,y+.045,z+.008],[q-.013,y-.020-.016*i,z+.006]],.007,5,.73);}
   break;
  case 3: // a side carving extends lower than the head
   for(let j=0;j<3+v%2;j++){const y0=y+j*.041;let x0=x-.015*j;
    forging(j%2?1:2,[[x0,y0-.062,z],[x0+w*.47,y0-.068,z],[x0+w*.91,y0-.006,z],[x0+w*.72,y0+.041,z],[x0+w*.36,y0+.014,z],[x0+w*.11,y0+.022,z]],.012);}
   wire(0,[[x-.012,y-.122,z],[x-.024,y+.13,z+.01],[x-w*.36,y+.183+sw,z]],.017,7,.72);
   break;
  case 4: // solid inverted bell with exposed clapper
   const bells=rings(2,[[x,y+.022,z,w*.75,w*.75],[x,y+.050,z,w*.59,w*.59],[x,y+.097,z,w*.37,w*.37],[x,y+.143+sw,z,w*.22,w*.22]],lo?9:19,.045);
   edge(1,bells[0],.009);wire(3,[[x,y+.072,z],[x,y-.034-sw*.3,z]],.006);stone(x,y-.041-sw*.3,z+.013,w*.18,4);
   if(!lo)for(let j=0;j<7;j++)stone(x+Math.sin(j*TWO/7)*w*.47,y+.068,z+Math.cos(j*TWO/7)*w*.43,.0058,1,5);
   break;
  case 5: { // moon ground plane open with carved crease
   const arc=aura(x,y+.060,z,w,1.14,1.63,-.39,4.32+.12*v,lo?11:24);
   for(let j=1;j<arc.length;j++){const m=Math.sin(j/(arc.length-1)*Math.PI),p=arc[j-1],q=arc[j],b=.012+.034*m;quad(2,p,q,xp(q,b,-b,.014),xp(p,b,-b,.014));}
   edge(1,arc,.009,false);if(v!==1)rune(x-w*.44,y+.105,z+.027,.026,5);
   break;}
  case 6:
   stone(x,y+.037,z+.022,w*.40,4,lo?6:10,1.75);
   for(let n=0;n<4+v%2;n++){let a=n*TWO/(4+v%2),q=Math.cos(a),r=Math.sin(a);wire(2,[[x,y-.055,z],[x+q*w*.81,y+.009,z+r*w*.69],[x+q*w*.80,y+.095+sw*.35,z+r*w*.65],[x,y+.166+sw*.91,z]],.008,lo?4:8);}
   break;
  case 7:
   for(let d of [-1,1])for(let i=0;i<(d===1?v+1:2);i++){const yy=y+i*.031;const u=1+i*.24;const a=[[x,yy-.025,z],[x+d*w*.62*u,yy+.027,z-.012],[x+d*w*.80*u,yy+.081+sw,z-.018],[x+d*w*.43*u,yy+.066,z],[x+d*w*.13*u,yy+.045,z+.014]];forging(4,a,.008,.17);if(!lo)wire(3,[a[0],mid(a[0],a[2]),a[2]],.0028);}
   break;
  case 8:
   for(let k=0;k<3;k++){const scale=1-.19*k;wire(k%2?1:2,aura(x+w*.14*k,y+.064+k*.035,z+(.027*k),w*scale,1,1.19,.18*k,5.67),.0075,lo?5:8);}
   wire(2,[[x,y-.028,z+.076],[x,y+.095,z+.086],[x+w*.043*v,y+.128,z+.096]],.006,5,.49);stone(x,y+.098,z+.062,.015+.003*v,4);
   break;
  default: // long tablet, split tines and wax lashing
   for(let d of [-1,1]){
    const A=[[x+d*.017,y-.071,z],[x+d*w*.55,y-.027,z],[x+d*w*.68,y+.111,z],[x+d*w*.20,y+.158+sw,z],[x+d*.007,y+.058,z]];
    forging(d===1?1:0,A,.016,.23);wire(2,[A[0],A[1],A[2],A[3]],.005);
   }
   rune(x,y+.033,z+.039,.033+sw*.17,v+1);
   break;
  }
 }
 function weapon(){
  const x=-.50,z=.20,y=f===0?1.10:[0,1.66,1.46,1.19,1.48,1.59,1.51,1.58,1.62,1.49][f]+(v-2)*.14;
  if(f!==0){
   const foot=[.30,.18,.51,.43,.35,.22,.40,.31,.48,.36][f]+(v-2)*.044,N=lo?7:13;
   const path=Array.from({length:N},(_,i)=>{const a=i/(N-1);return [x+.041*Math.sin(Math.PI*a)*Math.sin(4.1*a+.7*f)*(v===1?.20:1.0),foot+(y-foot-.03)*a,z+.018*Math.sin(6.1*a+f)]});
   wire(0,path,.014+f%3*.0027,lo?5:9,.25);if(!lo)for(let k=0;k<3;k++)wire(k===1?2:1,path.map(p=>xp(p,Math.cos(k*2.21)*.011,0,Math.sin(k*2.21)*.013)),.003,4,.35);
   const grip=Math.max(.59,foot+.08),kk=lo?21:39;
   wire(1,Array.from({length:kk},(_,i)=>{const a=i/(kk-1);return [x+.021*Math.cos(TWO*a*(4+v)),grip+a*(.135+.027*v),z+.022*Math.sin(TWO*a*(4+v))]}),.0063,lo?4:7);
   if(v===1)stone(x,foot,z+.025,.021,2,5,1.24);
   if(v===2){const b=[[x-.01,foot+.17,z],[x-.08,foot+.10,z],[x-.042,foot+.014,z],[x-.021,foot+.053,z]];forging(1,b,.012);}
   if(v===3){edge(2,aura(x,foot+.066,z,.061,.63,1.33,.18,5.31),.009,false);stone(x,foot+.057,z,.024,4,6,1.18);}
  }
  staffHead(x,y,z,f,v);
 }
 function helm(){
  const h=1.651,N=lo?11:24,dv=v-2;
  if([0,1,3,4].includes(f)){
   const eyes=f===0?.131:f===1?.116:f===3?.138:.098;
   const span=v===1?4.46:v===2?5.28:4.05,sz=.014*dv;
   const top=f===0?.138:f===1?.077:f===3?.110:.202;
   const base=rings(f===1?2:1,[[.008*dv,h-.02,.023,eyes,.139],[.007*dv,h+.029,.010,eyes+.006,.121],[.014*dv,h+top*.66,-.014,.101,.094],[.038*dv,h+top+sz,-.039,.045,.049]],N,.060,span,2.3+dv*.45);
   edge(2,base[0],.0065,false);edge(0,base.at(-1),.008,false);
   for(let d of [-1,1]){
    const p=[[d*.033,h+.026,.151],[d*.101,h+.065,.087],[d*(.124+sw*.55),h-.034,.067],[d*.095,h-(f===0?.108:f===1?.034:f===3?.172:.079)-sw*.52,.126],[d*.039,h-.057,.143]];
    forging(f===1?2:0,p,.012,.14);if(!lo)stitches(p,3);
    if(f===4){band(2,h+.027,.169+sw*.44,.149,2.44,5.6);rune(d*.074,h+.063,.144,.021,v+d+3);}
   }
   if(f===1)plateSym(1,1,[[-.08,h+.029,.127],[.089,h+.041,.134],[.106,h-.013,.163],[-.039,h-.031,.186],[-.085,h-.02,.154]],.009);
   if(f===3||f===0)for(let i=0;i<v+1;i++)wire(3,[[.021,h-.055-.019*i,.165],[-.052,h-.043-.019*i,.167],[.037,h-.028-.016*i,.160]],.0037,4);
   if(v===3)for(let d of [-1,1]){const arc=[[d*.073,h+.062,.101],[d*.138,h+.112,.031],[d*.173,h+.157,-.079],[d*.14,h+.205,-.11]];wire(2,arc,.013,7,.77);}
  }else if([2,5,6,8].includes(f)){
   const W=[.142,.147,.172][v-1],base=[1.41,1.49,1.36][v-1],roof=f===2?1.85:f===5?1.77:f===6?1.78:1.81;
   const rs=[];
   for(let j=0;j<(lo?4:7);j++){
    const t=j/((lo?4:7)-1),gap=.49+1.04*Math.sin(Math.PI*t)*(.96-.23*t),span=TWO-2*gap;
    const rr=W*(.65+.35*Math.sin(Math.PI*t))*(1-.86*t**4),tz=(f===2?.079:f===5?.021:f===6?.042:.034)*(dv===0?.56:dv);
    rs.push(Array.from({length:N+1},(_,i)=>{const a=gap+i/N*span+Math.PI*.5,m=1+.057*Math.sin(a*(f===6?6:9));
     return [rr*Math.cos(a)*m+tz*t**2,base+(roof-base)*t+.016*Math.sin(a*2+f)*(1-t),-.034+rr*Math.sin(a)*m];}));
   }
   skin(1,rs,false,(i,j)=>.63+.35*Math.sin(i*.81+j*.21)**2);
   for(let j of [0,N]){const a=rs.map(p=>xp(p[j],0,0,.012));edge(2,a,.007,false);stitches(a,3,.0025);}
   if(f===2){const center=.037*dv;const brim=rings(0,[[center,1.678,-.037,.201+sw*.24,.173,.151],[center,1.703,-.007,.131,.116],[0,1.72,.001,.101,.091]],N,.046);edge(2,brim[0],.005);}
   if(f===5)for(let d of v===1?[-1]:[-1,1])wire(2,[[d*.084,1.679,.081],[d*.115,1.756,.021],[d*(.163+sw*.51),1.827,-.032],[d*(.174+sw*.6),1.893+sw,-.090]],.017,lo?5:8,.82);
   if(f===6)for(let d of v===1?[1]:[-1,1]){const p=[[d*.096,1.635,.087],[d*.142,1.549,.136],[d*(.195+sw),1.374,.111],[d*.154,1.352-sw,.128],[d*.057,1.523,.151]];forging(1,p,.007);stitches(p);}
   if(f===8)for(let r=0;r<2+v;r++)edge(r%2?2:0,rs[Math.min(rs.length-1,r+1)].map(x=>xp(x,0,.003,.006)),.006,true);
  }else{
   const q=v===1?1:v===2?1.24:1.46;
   const a=band(2,h-.005,.114*q,.115,Math.PI*1.13,Math.PI*1.98,.013);stitches(a,3);
   for(let d of [-1,1]){
    if(f===7){
     const k=v+2;for(let i=0;i<k;i++){const x=.015+i*.023;wire(2,[[d*x,h+.007,.149],[d*(x+.004),h+.066+i*.005,.147-i*.015],[d*(x+.037),h+.092+sw-i*.009,.126-i*.014],[d*(x+.049),h+.026,.127-i*.014]],.0042,lo?4:7,.55);}
    }else{
     const X=d*(.046+.019*v);const a=[[X,h-.016,.14],[X+d*.061,h+.041,.132],[X+d*(.11+sw*.46),h+.098,.052],[X+d*(.089+sw*.49),h+.180+.038*v,.022],[X+d*.046,h+.133,.081],[X+d*.043,h+.067,.154]];forging(1,a,.019,.19);stitches(a,3);}
   }
   const q2=.020+sw*.44;stone(0,h+.033,.184,q2,4,7,1.65);
   if(v===3)rune(0,h+.048,.222,.017,f);
  }
 }
 function armor(){
  const lengthPlan={1:[.446,.825,.674],2:[.626,.528,.853],4:[.278,.362,.395],6:[.522,.375,.643],7:[.674,.897,.503],8:[.74,.611,.926]};
  const len=lengthPlan[f]?.[v-1]??([.13,.79,.67,.33,.56,.40,.50,.72,.83,.24][f]+(v-2)*.09),N=lo?10:24;
  const bottom=1.046-len,fl=[.178,.245,.204,.236,.163,.196,.257,.201,.278,.152][f]+sw*.60;
  const body=rings(1,[[0,bottom,.015,fl,.162,.08],[0,bottom+len*.32,.012,fl*.93,.154,.064],[0,1.051,.014,.165,.141],[0,1.20,.010,.157,.151],[0,1.344,.011,.191,.157],[0,1.432,-.006,.178,.136],[0,1.481,.012,.080,.067]],N,.068+.011*(f%4));
  if((f===1&&v===1)||(f===8&&v===3)||(f===2&&v===3)){
   // Long back or side tails with open passage in front, visible from three-quarter/side.
   const d=f===2?-1:1,w=.12+f*.002;
   for(let j=0;j<2;j++){
    const x=(j?1:-1)*d*.083,z=j?.151:-.174,Y=bottom-.047-.092*j;
    const pa=[[x-.068,1.072,z],[x+.086,1.040,z],[x+w,Y+.056,z-.061],[x+.033,Y-.044,z-.094],[x-.074,Y-.080,z-.067],[x-w,Y+.086,z]];
    forging(j?0:1,pa,.009);stitches(pa,2);}
  }
  if((f===1&&v===2)||(f===6&&v===3)||(f===7&&v===2)){
    // One shoulder and upper-arm cloak is external to body and has a long uneven pointed drape.
    const d=f===7?-1:1,h=f===1?.045:.012;const p=[[d*.099,1.445,.135],[d*.178,1.491,.004],[d*.347,1.412+h,-.087],[d*.323,1.217,-.103],[d*.253,.952+sw,.075],[d*.189,1.160,.140]];
    forging(1,p,.016);stitches(p,3);wire(0,[[d*.108,1.382,.155],[d*.244,1.363,.142],[d*.276,1.092,.084]],.007);
  }
  if((f===1&&v===3)||(f===4&&v===3)||(f===7&&v===3)||(f===8&&v===2)){
    // Half mantle/spiked padded sleeve, designed to look different unlit.
    for(let d of (f===8?[-1,1]:[f===1?-1:1])){
     const y=f===4?1.45:1.48;const p=[[d*.058,y-.033,.122],[d*.110,y+.145,.042],[d*.202,y+.109,-.034],[d*.305,y+.060,-.084],[d*.282,y-.074,.082],[d*.171,y-.135,.131]];
     forging(f===7?0:1,p,.014);stitches(p,3);
    }
  }
  edge(2,body[0],.006);edge(0,body[1],.004);edge(2,body.at(-1),.007);stitches(body[0],3);
  if(f===1||f===3||f===6||f===7){
   const y=f===3?1.456:1.425,rr=[.23,.286,.338][v-1],drop=f===3?.31:f===7?.49:f===6?.27:.36;
   const cap=rings(f===7?0:1,[[0,y-drop-v*.031,-.062,rr,.173,.081],[0,y-.17,-.037,rr*.82,.161,.09],[0,y-.067,-.016,.211,.143],[0,y+.014,-.010,.099,.106]],N,.093,Math.PI*(f===7?1.62:f===3?1.84:1.40),2.26-.18*v);
   edge(2,cap[0],.009,false);stitches(cap[0],3,.0025);
   for(let i=0;i<(lo?2:4+v);i++){let a=cap.map(row=>row[Math.min(row.length-1,Math.floor(row.length*(i+.5)/(lo?2:4+v)))]);if(!lo)stitches(a,2,.002);}
  }
  if(f===4||f===2||f===8){
   const n=f===8?v+3:f===4?(v===1?1:v===2?2:3):v===3?3:2;
   for(let i=0;i<n;i++){const x=.25*(i+.5)/n-.125,w=f===4?.055:.047,z=.188-.014*Math.abs(x);
    const top= f===4?1.139:1.214,dy=(i%2===0?-.032:.065)+.015*rnd(i);
    const p=[[x-w,top,z],[x+w,top+.012,z],[x+w+(f===8?.053:.021),bottom+dy+.06,z+.027],[x+w*.22,bottom+dy-.039,z+.038],[x-w-.026,bottom+dy+.024,z+.024]];
    const p2=forging(i%2?0:1,p,.010,.15);stitches(p2,3);rune(x,bottom+.19+dy,z+.055,.022,f+v+i);}
  }
  if([0,5,9].includes(f)){
   for(let d of [-1,1]){
    const j=v===1?(d===1?2:0):v===2?2:d===1?4:3;
    for(let i=0;i<j;i++){const x=.103+i*.039,y=1.427-i*.019,w=(f===5?.142:f===9?.084:.079)+sw*.34;plateSym(i%2?0:1,d,[[x-.036,y-.038,.118],[x,y+.054,.035],[x+w*.68,y+.105*(f===9?1.1:.68),-.021],[x+w,y+.051,-.053],[x+w*.7,y-.042,.019],[x+.008,y-.064,.117]],.018);}
   }
   if(f===0){const p=[[-.128,1.30,.153],[0,1.399,.141],[.130,1.29,.153],[.121,1.126,.153],[.004,1.083,.186],[-.11,1.144,.156]];const a=forging(0,p,.019,.18);stitches(a,3);}
  }
  // Fastenings deliberately indexed on silhouette, not rarity palette.
  if(v===1){for(let i=0;i<3;i++){const x=-.079+.016*i,y=1.232-.037*i;stone(x,y,.203,.012,2,6);wire(1,[[x,y,.198],[x+.092,y+.028,.205]],.006,lo?4:6);}}
  if(v===2){const c=.044+.002*(f%3);for(let d of [-1,1]){const belt=[[-.097*d,1.211,.17],[.086*d,1.337,.183],[.13*d,1.395,.141]];wire(0,belt,.015);if(!lo)stitches(belt,3);}stone(0,1.267,.225,c,4,lo?6:9);edge(2,aura(0,1.267,.226,c*1.28,1,1.11),.005,false);}
  if(v===3){const n=f%3+3;for(let i=0;i<n;i++){let y=1.263-.054*i;const p=[[-.077-i*.010,y+.028,.173],[0,y+.017,.197],[.099+i*.007,y+.026,.175],[.046,y-.022,.203],[-.041,y-.026,.197]];forging(i%2?0:1,p,.009);rune(0,y+.002,.217,.017,f+i);}}
 }
 function boots(){
  const bootPlan={1:[.275,.464,.409],6:[.408,.278,.486],7:[.346,.577,.429],8:[.218,.349,.299],9:[.357,.487,.303]};
  const high=bootPlan[f]?.[v-1]??([.16,.40,.24,.56,.33,.19,.39,.48,.29,.44][f]+(v-2)*.026);
  const leg=[.068,.074,.059,.061,.083,.066,.079,.066,.072,.062][f],toe=[.133,.165,.148,.163,.151,.182,.159,.170,.188,.169][f]+sw*.32;
  for(let d of [-1,1]){
   const X=d*.163,Z=.037,w=leg,tip=toe,offset=v===1?0:v===2?.011:.021;
   const vest=[[X,.010+offset,Z,w*1.08,tip*.94],[X,.041+offset,Z,w*1.11,tip],[X,.082+offset,Z,w*1.03,tip*.94],[X-.011*d,.117,Z-.007,w*.91,tip*.77],[X-.027*d,.16,Z-.026,w*.81,tip*.58],[X-.03*d,high,Z-.034,w*(f===6?1.27:f===4?1.04:.97),tip*.55,.121*(v-2)]];
   if((f===6&&v===1)||(f===7&&v===2)||(f===8&&v===2)){vest[vest.length-1][3]*=1.58;vest[vest.length-1][4]*=1.25;}
   if(f===1&&v===2){vest[4][3]*=.77;vest[5][3]*=1.31;vest[5][5]=.79;}
   if(f===9&&v===2){vest[3][2]-=.041;vest[4][2]-=.049;vest[5][2]-=.054;vest[5][5]=-.3;}
   if(f===9&&v===3){
    vest[5][3]*=1.38;vest[5][4]*=1.34;
    const p=[[X+.004*d,.128,Z-.075],[X+d*.089,.172,Z-.106],[X+d*.106,.276,Z-.072],[X+d*.065,.337,Z-.011],[X+d*.027,.254,Z+.037],[X+d*.004,.213,Z+.054]];
    forging(0,p,.018);stitches(p,3);rune(X+d*.063,.219,Z+.015,.017,f+4);
   }
   const rr=rings(1,vest,lo?9:18,.047);
   if((f===8&&v===1)||(f===9&&v===2)){
    const x=X-d*.015,ch=high*.85;
    const p=[[x-w*.55,ch-.102,Z-.055],[x-w*.89,ch+.043,Z-.053],[x-d*w*.42,ch+.119,Z-.024],[x+d*w*.78,ch+.085,Z-.005],[x+w*.79,ch-.080,Z+.032]];
    forging(1,p,.012);stitches(p,3);
   }
   if((f===6&&v===2)||(f===7&&v===1)){
    const t=d*Math.sign(X),Y=high*.75;
    const p=[[X-t*.039,Y-.06,Z+.066],[X+t*.079,Y-.044,Z+.095],[X+t*.101,Y+.016,Z+.067],[X+t*.065,Y+.071,Z+.022],[X+t*.027,Y+.048,Z+.024]];
    forging(0,p,.012);rune(X+t*.051,Y+.008,Z+.102,.020,f);
   }
   edge(0,rr[0],.011);edge(2,rr[1],.0054);edge(2,rr.at(-1),.006);
   if(v!==1)for(let j=0;j<v;j++){const side=[X-d*.02,.018+j*.012,Z-.061],L=[[...side,w*.81,tip*.45],[...xp(side,0,.012,0),w*.86,tip*.47]];rings(0,L,lo?6:12,.042);}
   if(f===0||f===1||f===2||f===4){
    const n=[3,5,2,4][[0,1,2,4].indexOf(f)]+v-1;
    for(let i=0;i<n;i++){const y=.097+(high-.11)*(i+.35)/n,xx=X-d*.021*i/n,z=Z+tip*(1-.48*i/n),q=.027+sw*.33;
      if(f===4)wire(0,[[xx-q,y,z-.010],[xx,y+.013,z+.023],[xx+q,y,z-.012]],.011,lo?4:8);
      else if(f===2)forging(0,[[xx-q,y-.017,z],[xx-q*.50,y+.027,z+.004],[xx+q*.70,y+.017,z+.005],[xx+q,y-.017,z]],.006);
      else wire(3,[[xx-q,y,z],[xx+q,y+.022,z],[xx-q,y+.044,z]],.004,lo?4:6);
      if(!lo)stone(xx+q,y+.005,z+.010,.006,2,4);}
   }else if([3,7,9].includes(f)){
    for(let j=0;j<2+v;j++){const t=j/(2+v),y=.119+(high-.16)*t,z=Z+tip*(.95-.42*t),xx=X-d*.015*t,W=w*(.78+.044*j);
     const pa=[[xx-W,y+.014,z],[xx-W*.6,y+.043,z+.026],[xx+d*W*.22,y+.050+sw*.42,z+.022],[xx+W,y+.012,z],[xx+W*.56,y-.033,z+.019],[xx-W*.48,y-.024,z+.017]];forging(j%2?0:1,pa,.012,.20);if(!lo)stitches(pa,3);}
   }else if(f===5||f===8){
    for(let j=0;j<2+v;j++){const t=j/(1+v),xx=X+w*(.84*t-.42),z=Z+tip+.028+.014*Math.cos(t*Math.PI);const pa=[[xx-.019,.052,z-.043],[xx,.111+j*.012,z-.033],[xx+.016,.071,z+.044],[xx+.011,.035,z+.036]];forging(j%2?1:2,pa,.009,.19);}
   }else{
    const n=lo?3:5;for(let i=0;i<n;i++){const r0=.071+sw*.23,y=high-.016*i;const R=rings(i%2?0:1,[[X-d*.03,y-.012,Z-.031,r0,tip*.57],[X-d*.03,y,Z-.030,r0+.011,tip*.63]],lo?8:15,.087);edge(3,R[0],.003);}
   }
   if(v===3){const pa=[[X-.05,high-.10,Z+.12],[X-.03,high+.059,Z+.036],[X+.006,high+.089,Z+.039],[X+.047,high+.046,Z+.036],[X+.05,high-.08,Z+.12]];forging(f%2?0:1,pa,.013,.21);rune(X,high+.008,Z+.12,.022,f);}
  }
 }
 function gloves(){
  const t=[.072,.102,.109,.163,.147,.131,.206,.167,.242,.183][f]+(v-2)*.021;
  for(let d of [-1,1]){
   const x=d*.428,y=1.036,z=.184, w=.039+.003*(f%3);
   const off=d*.035;
   const rs=rings(1,[[x+off*.37,y-.041,z+.018,w,w*.69],[x+off*.11,y+.021,z+.010,w*1.02,w*.79],[x-off*.42,y+t*.62,z-.029,w*.96,w*.84],[x-off*.77,y+t,z-.058,w*(f===6?1.53:f===7?1.40:1.12)+sw*.3,w*.91]],lo?8:16,.052);
   edge(2,rs.at(-1),.0061);stitches(rs[0],3,.0022);
   const n=f===0?(v===3?4:2):4;
   for(let i=0;i<n;i++){
    let xx=x+(i-1.5)*.021+off*.38,front=y-.024,ff=[.055,.029,.042,.049,.058,.056,.040,.048,.062,.048][f]+(i===1||i===2?.009:0)+(v-2)*.008;
    let A=[xx,front,z+.042],B=xp(A,.003*d,-ff*.57,.018),C=xp(B,-.006*d,-ff*.48,.015),dd=f===0?.010:f===1?.016:.013;
    wire(0,[A,B,C],dd,lo?5:8,.33);
    if(f===5||f===9||v===3){const claw=[xp(B,-.013,.008,.007),xp(B,.015,.009,.008),xp(C,.011,-.019,.018),xp(C,-.001,-.044-.003*i,.008),xp(C,-.011,.011,.004)];forging(2,claw,.006,.19);}
    else if(f===1||f===3)wire(2,[xp(A,0,.006,.009),xp(B,0,.008,.009)],.0091,lo?4:6,.37);
    else if(!lo)stitches([xp(A,0,.003,.012),xp(B,0,.003,.013),xp(C,0,.002,.014)],3,.0019);
   }
   wire(0,[[x-off*.99,y-.009,z+.029],[x-off*1.46,y-.042,z+.053],[x-off*1.55,y-.074,z+.075]],.013,lo?5:8,.46);
   if(f===2||f===4){const n=lo?3:5+v;
    for(let j=0;j<n;j++){const a=(j+1)/(n+1),x0=x-off*a*.77,Y=y-.022+a*(t+.026),Z=z+.056-.093*a;
     wire(j%2?0:2,[[x0-w*.98,Y,Z],[x0,Y+.018,Z+.014],[x0+w*.98,Y-.004,Z]],.007,lo?4:7);
     if(f===4&&!lo)stone(x0,Y+.018,Z+.018,.0064,4,5);}
   }else if(f===6||f===7||f===8){
    for(let n=0;n<2+v;n++){const Y=y+t*.39+n*t*.16,x0=x-off*.54,z0=z+.028-n*.012;const u=w*(v===3?1.69:1.30);
     forging(n%2?0:1,[[x0-u,Y-.025,z0],[x0-u*.66,Y+.035,z0-.018],[x0+u*.43,Y+.052,z0-.021],[x0+u,Y+.043,z0-.008],[x0+u*.61,Y-.025,z0+.023]],.01);}
    if(f===7){const O=x-off*.44;stone(O,y+t*.55,z+.070,.018,2,5,1.45);if(!lo){wire(2,[[O,y+t*.65,z+.028],[O-d*.019,y+t*.44,z+.057]],.0035);stone(O-d*.019,y+t*.403,z+.054,.012,3,5,.96);}}
   }else if(f===1||f===3||f===5||f===9){
    const N=1+v;
    for(let j=0;j<N;j++){let Y=y+.023+.024*j,z0=z+.054-.009*j,w0=w*(j%2?1.09:1.23);forging(j%2?0:1,[[x-w0,Y,z0],[x-w0*.51-off*.2,Y+.03,z0+.008],[x+w0*.61,Y+.036,z0],[x+w0,Y+.007,z0-.011],[x+.014,Y-.017,z0+.007]],.0075);}
    if(!lo)rune(x,y+.066,z+.070,.025,f);
   }
   if(v===2){
    const b=[[x-off*.58-w,y+t*.81,z-.024],[x-off*.58-w,y+t*.81,z+.049],[x-off*.58+w,y+t*.87,z+.036],[x-off*.58+w,y+t*.87,z-.032]];edge(2,b,.006);stone(x-off*.58,y+t*.84,z+.049,.015,4);
   }
  }
 }
 ({helm,armor,weapon,boots,gloves})[item.slot]();
 const root=new T.Group();root.name=item.id;root.userData.item=item;
 const P=[],C=[];
 for(let i=0;i<5;i++){const c=new T.Color(prof.d[i]);if(Number(T.REVISION)<=147&&(!T.ColorManagement||T.ColorManagement.legacyMode))c.convertSRGBToLinear();
  for(const [a,b,d,t] of bins[i]){P.push(...a,...b,...d);for(let j=0;j<3;j++){const z=t*(.90+.14*((j+1)%3)/2);C.push(c.r*z,c.g*z,c.b*z);}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();g.computeBoundingBox();
 root.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:item.slot==='armor'?.24:.40,roughness:item.slot==='armor'?.77:.61})));
 root.userData.triangles=P.length/9;return root;
}
globalThis.AshWitchRelics=Object.freeze({items,fabricate});
})();

(() => {
'use strict';
const styles=[
 ['495151','b69361','2c261d','7f664e','Kemik Örsü','Sis Fermanı','Erimiş Yemin','Kesik Uç','Kuyunun Sonu'],
 ['655247','ba9780','312424','956552','Kara Bilezik','Gömü Ocağı','Kanlı Çivi','Hışım Ocağı','Çentikli Duvar'],
 ['5c5762','aeafb2','29252e','79768a','Ay Nöbeti','Kırık Çatı','Talih Eşiği','Taşın Anısı','Kuytu Ayak'],
 ['434841','c5a982','2e2b21','7b8157','Kurt Damarı','Sökük Mühür','Eski Dövme','Bakır Barut','Solan Alay'],
 ['aeaa91','e3cb84','352e3d','a9a0c2','Ufkun Kapısı','Birinci Tutulma','Kayan Yıldız','Güneş Tacı','Kozmik Menteşe'],
 ['65677a','d5d9da','232028','9f88bd','Aralığın Işığı','Gece Çemberi','Sönmeyen Mercek','Boşluğun Basamağı','Ak Karanlık']
];
const families={
 helm:['Kemerlenmiş Miğfer','Kırık Armet','Birleşik Burunluk','Göçük Boyun Siperliği','Güneş Çatısı','Yıldızgözü'],
 weapon:['Yamalı Estok','Mahzen Baltası','İçten Yivli Gönder','Bilinmeyen Çekiç','Tutulma Orak Kılıcı','Halkalı Boşluk Kılıcı'],
 armor:['Köprülü Çelik','Kapanan Bakır Cuirass','Çökük Palaska','Islak Levha','Göğün Kasnağı','Ay Yörüngesi'],
 boots:['Bilezikli Sabaton','Çentikli Grev','Taş Ayakkabı','Çivili Dolak','Kutup Yörüngesi','Boşluk Pabucu'],
 gloves:['Perçinli Yumruk','Siper Yumruğu','Çember Parmak','Yivli Demir Eldiven','Güneş Başparmağı','Asılı Parmaklık']
};
const pattern=[
 [[.81,1.04,-.12,1.15,3],[1.10,.85,.13,.94,2],[.92,1.17,.07,1.29,5],[1.24,.94,-.08,1.07,1],[1.07,1.21,.11,.94,6]],
 [[1.15,.93,.08,1.10,6],[.84,1.21,-.11,.98,4],[1.26,1.05,.06,1.32,3],[.96,.89,-.06,1.28,1],[1.19,1.23,.13,.89,5]],
 [[.90,1.19,-.13,1.25,4],[1.10,.87,.10,.96,2],[.83,1.03,-.07,1.16,3],[1.24,1.07,.11,.84,1],[1.04,1.21,-.10,1.33,6]],
 [[1.16,.87,.13,1.17,3],[.91,1.13,-.09,.89,5],[1.06,.91,.07,1.29,4],[.87,1.25,.11,1.11,6],[1.27,1.04,-.08,.94,2]],
 [[.90,1.15,-.070,1.02,1],[1.14,.91,.15,1.17,4],[.79,1.31,-.11,1.23,3],[1.30,1.00,.07,.91,2],[1.02,1.25,.18,1.27,5]],
 [[1.24,.83,-.18,.96,3],[.97,1.09,.11,1.31,1],[1.20,1.17,-.12,1.14,2],[.87,.96,.18,.89,5],[1.07,1.32,-.09,1.25,4]]
];
const attachments={helm:['head'],weapon:['hand_r'],armor:['spine_03','pelvis','clavicle_l','clavicle_r'],boots:['foot_l','foot_r'],gloves:['hand_l','hand_r']};
const items=Object.entries(families).flatMap(([slot,ns])=>ns.flatMap((family,f)=>Array.from({length:5},(_,v)=>{
 const rarity=f>=4?'divine':'mythic';return {id:`knight-${rarity}-${slot}-${f+1}${v+1}`,rarity,slot,family,name:styles[f][4+v]+' · '+family,design:f,variant:v,detailRank:v+1,profile:pattern[f][v],tier:f>=4?100:80,attachments:attachments[slot]};
})));
const axes={body:[0,1.27,0],head:[0,1.64,.005],footL:[.12,.12,0],footR:[-.12,.12,0],handL:[.32,.97,.025],handR:[-.32,.97,.025]};
function fabricate(T,i,quality='high'){
 const f=i.design,v=i.variant,q=quality==='low'?6:10; if(!Number.isInteger(f)||!styles[f]||!Number.isInteger(v)||v<0||v>4) throw new TypeError('Invalid equipment');
 const [W0,H0,A,C0,teeth]=pattern[f][v], celestial=f>=4;
 const seam=(f+v)%5, asym=Math.sign(A); const model=10*(f+1)+v+1; const rough=[.69,.62,.68,.66,.39,.43][f], cols=styles[f].slice(0,4).map((s,j)=>new T.Color('#'+s).convertSRGBToLinear().multiplyScalar(celestial?[.87,1,.63,.92][j]:[.88,1,.66,.72][j]));
 const channels=new Map(), group=new T.Group();group.name=i.id;
 function add(g,c,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,bone=i.attachments[0]){
   const key=bone+'|'+(c===2?'cloth':'metal');let out=channels.get(key);
   if(!out)channels.set(key,out={p:[],n:[],c:[],bone,cloth:c===2});
   const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)),nm=new T.Matrix3().getNormalMatrix(m);
   const a=g.attributes.position,n=g.attributes.normal,jj=g.index,u=new T.Vector3(),w=new T.Vector3(),color=cols[c];
   for(let k=0;k<(jj?jj.count:a.count);k++){let j=jj?jj.getX(k):k;u.fromBufferAttribute(a,j).applyMatrix4(m);w.fromBufferAttribute(n,j).applyMatrix3(nm).normalize();out.p.push(u.x,u.y,u.z);out.n.push(w.x,w.y,w.z);const sm=.91+.10*Math.sin(u.x*59+u.z*77)+.039*Math.sin(u.y*133-u.x*167)+.05*Math.sin(u.z*131+u.y*101);
   out.c.push(color.r*sm,color.g*sm,color.b*sm);}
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
 function strip(points,width,dep,c,bone){
  for(let j=1;j<points.length;j++){const a=points[j-1],z=points[j],dx=z[0]-a[0],dy=z[1]-a[1];box((a[0]+z[0])/2,(a[1]+z[1])/2,(a[2]+z[2])/2,width,Math.hypot(dx,dy)+width*.46,dep,c,0,0,-Math.atan2(dx,dy),bone);}
 }
 function stitches(x,y,z,h,c,bone,dx=0,steps=5){for(let j=0;j<steps;j++)box(x+dx*j/(steps-1),y+j*h/(steps-1),z,.005,.011,.005,c,0,0,j%2?.15:-.13,bone);}
 function targe(w,h,point=.43){return [[-w*.44,h*.42],[-w*.28,h*.52],[w*.26,h*.52],[w*.42,h*.41],[w*.49,h*.08],[w*.34,-h*.36],[w*(point-.22),-h*.48],[0,-h*.54],[-w*(point-.22),-h*.48],[-w*.34,-h*.36],[-w*.49,h*.08]];}
 function eye(x,y,z,w,b){
  box(x,y,z,w,.014,.007,2,0,0,x*.8,b);
  strip([[x-w*.51,y-.012,z+.005],[x,y-.015,z+.008],[x+w*.51,y-.010,z+.005]],.004,.005,1,b);
 }
 function roller(x,y,z,r,b){oval(x,y,z,r,r*.75,.15,1,b);pin(x,y,z+.004,r*.34,3,b);}
 function facet(x,y,z,w,h,d,rows,rims,bone){
   // Rounded and forged shell: continuous closed rings, graduated metal and exposed liners.
   const seg=quality==='low'?8:12,pos=[],norm=[],pal=[];
   const point=(j,t)=>{const [wx,zz,hy,px,pz]=rows[j],a=t*2*Math.PI/seg;return new T.Vector3(Math.sin(a)*w*wx+w*px,h*hy,Math.cos(a)*d*zz+d*pz);};
   for(let j=0;j<rows.length-1;j++) for(let k=0;k<seg;k++){
    let a=point(j,k),bb=point(j,k+1),c=point(j+1,k+1),e=point(j+1,k);
    const tint=rims.includes(j)?(k%3===0?3:1):(j===0?2:0);
    for(const [u,v0,w0] of [[a,bb,c],[a,c,e]]){
     const n=v0.clone().sub(u).cross(w0.clone().sub(u)).normalize();
     pos.push(...u.toArray(),...v0.toArray(),...w0.toArray());norm.push(...n.toArray(),...n.toArray(),...n.toArray());pal.push(tint);
    }
   }
   const addShell=(k)=>{
    const g=new T.BufferGeometry(),pv=[],nv=[];
    for(let j=0;j<pal.length;j++)if(pal[j]===k){pv.push(...pos.slice(9*j,9*j+9));nv.push(...norm.slice(9*j,9*j+9));}
    if(pv.length){g.setAttribute('position',new T.Float32BufferAttribute(pv,3));g.setAttribute('normal',new T.Float32BufferAttribute(nv,3));add(g,k,x,y,z);}
   };
   for(let k=0;k<4;k++)addShell(k);
 }
 function stitchLane(x,y,z,dx,dy,c,bone,steps){for(let j=0;j<steps;j++){const t=j/(steps-1);box(x+t*dx,y+t*dy,z,.004,.008,.005,c,0,0,.45+j%3*.34,bone);}}
 function cuts(x,y,z,w,h,bone){
  // Shallow tooling marks; inspired by rolled edges and etched bands in the hand-painted sprites.
  if(seam===0)for(let j=0;j<5+teeth;j++)pin(x-w*.47+w*j/(4+teeth),y+Math.sin(j*.48)*h*.18,z,.0039,j%3===0?1:3,bone);
  if(seam===1||seam===2)for(let k=-1;k<=1;k+=2)strip([[x,y-h*.41,z],[x+k*w*.22,y-h*.01,z+.003],[x+k*w*.44,y+h*.40,z]],.0048,.005,seam===1?1:3,bone);
  if(seam===3){oval(x,y,z,w*.34,h*.42,.14,1,bone,.13);pin(x,y,z+.008,w*.08,3,bone);}
  if(seam===4)for(let j=0;j<3+teeth;j++)box(x-.034+j*.010,y+Math.sin(j*1.31)*.005,z,.004,.014,.006,j%2?3:1,0,0,.48+asym*.16,bone);
 }
 function aperture(x,y,z,P,holes,d,c,b,rz=0){
  const sh=new T.Shape();
  P.forEach(([u,w],j)=>j?sh.lineTo(u,w):sh.moveTo(u,w));sh.closePath();
  for(const D0 of holes){
   const path=new T.Path();
   D0.forEach(([u,w],j)=>j?path.lineTo(u,w):path.moveTo(u,w));path.closePath();sh.holes.push(path);
  }
  const e=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelThickness:.004,bevelSize:.005,bevelSegments:1,curveSegments:1});
  add(e,c,x,y,z,1,1,1,0,0,rz,b);
 }
 function circle(a,b,n=10){return Array.from({length:n},(_,k)=>[Math.sin(k/n*Math.PI*2)*a,Math.cos(k/n*Math.PI*2)*b]);}
 function shard(x,y,z,w,h,c,b,rz=0,lean=0){
  plate(x,y,z,[[-w*.40,-h*.19],[-w*.36,h*.05],[lean,h*.56],[w*.53,h*.16],[w*.29,-h*.30],[0,-h*.49]],.014,c,rz,b);
 }
 function staples(points,w,b){for(let j=1;j<points.length;j++){const [x,y,z]=points[j], [a0,a1]=points[j-1];const D=Math.hypot(x-a0,y-a1);if(D<.001)continue;const dt=Math.atan2(x-a0,y-a1);
  const xx=(x+a0)*.5, yy=(y+a1)*.5;
  box(xx,yy,z,w,D*.74,.009,3,0,0,-dt,b);box(xx,yy,z+.006,D*.70,w*.41,.009,1,0,0,-dt,b);pin(xx,yy,z+.014,w*.31,1,b);
 }}
 function rail(n,x,y,z,wx,hy,b,c=1){const a=[];for(let j=0;j<n;j++){let t=j/(n-1);a.push([x+wx*Math.sin(t*Math.PI),y+t*hy,z+.025*t*(1-t)]);}strip(a,.008,.009,c,b);return a;}
 function orbit(x,y,z,w,h,b,c=1,tilt=A){
   aperture(x,y,z,circle(w,h,quality==='low'?11:17),[circle(w*.71,h*.72,quality==='low'?11:17)],.009,c,b,tilt);
 }
 if(i.slot==='helm'){
   const b='head',w=.120*W0,y=1.655,h=.137*H0;
   if(celestial){
    const air=(v===2||v===3)?.058:.022,ww=w*(1+.075*teeth);
    orb(0,y,-.023,w*.82,h*.87,.102,2,b);
    for(const dir of [-1,1]){
     const dx=dir*(ww*.69+air*.41);
     plate(dx,y-.018,.054,targe(w*.56,.097+teeth*.019,.27),.021,0,-dir*(A+v*.06),b,dir*.42);
     shard(dx,y+.063,.057,w*(.43+v*.06),h*(.72+v*.09),1,b,-dir*.29,dir*.022);
    }
    if(v===0||v===3||v===4)orbit(0,y+.110+air,.012,ww*1.13,h*(.62+v*.065),b,f===4?1:0,A);
    if(v%2||f===5)for(let k=0;k<2+(teeth%3);k++){const xx=(k-(1+(teeth%3))*.5)*ww*.76;shard(xx,y+.116+Math.abs(xx)*.24,.080,.050,h*(1.0+(k%2)*.32),k%2?1:0,b,-xx*2.2,xx*.28);}
    aperture(0,y+.026,.116,[[-ww*.9,.025],[-ww*.50,.066],[0,.045],[ww*.50,.066],[ww*.90,.024],[ww*.74,-.034],[0,-.056],[-ww*.74,-.034]],[[[-ww*.56,.017],[-ww*.22,.028],[-.018,.004],[-ww*.48,-.008]],[[ww*.56,.017],[ww*.22,.028],[.018,.004],[ww*.48,-.008]]],.010,1,b);
    if(v!==1)shard(0,y+.025,.138,w*.65,.096,3,b,A,A*.13);
   }else{
    orb(0,y+.017,.008,w,h,.126,0,b);
    orb(0,y-.025,-.009,w*.97,h*.82,.113,2,b);
    const tt=.030+teeth*.013;const no=A*.30;
    const out=[[-w*.94,.074],[-w*.54,.083],[-.043,.058+no],[.056,.060+no],[w*.91,.073],[w*.99,.021],[w*.63,-tt],[.012,-tt*.82],[-w*.71,-tt],[-w*.87,.014]];
    if(v===0||v===3)out[7]=[A*.22,-tt*1.27];
    const visorScale={12:[1.22,.54],13:[.85,1.46],14:[1.34,.79],15:[.76,1.23],25:[1.21,.78],31:[.69,.83],32:[.79,1.28],33:[1.13,.71],35:[1.29,.93],42:[.81,1.27],43:[1.27,.64]}[model]||[1,1];
    if(model===31||model===13)out[7]=[model===31?.021:-.034,-tt*1.51];
    const V0=out.map(([a,c])=>[a*visorScale[0],c*visorScale[1]]);
    aperture(0,y-.015,.112,V0,[[[-w*.62,.046],[-w*.29,.047],[-.014,.030],[-w*.54,.019]],[[w*.64,.041],[w*.25,.051],[.018,.029],[w*.53,.024]]],.019,0,b,A*.64);
    if(model===12){
      const brim=[[-w*1.47,.018],[-w*1.0,.055],[w*.56,.042],[w*1.44,.016],[w*.86,-.016],[-w*1.43,-.023]];
      aperture(0,y+.039,-.051,brim,[],.222,0,b,A*.52);
      plate(-w*.58,y-.048,.083,targe(w*1.07,.097,.21),.025,3,.38,b);
    }else if(model===32){
      plate(0,y+.054,.120,[[-w*.53,.050],[-w*.37,.093],[.013,.122],[w*.59,.067],[.022,.014]],.042,3,-A,b);
      for(const u of [-1,1])shard(u*w*.63,y-.058,.066,w*.62,h*1.28,0,b,-u*.28,u*.015);
    }else if(model===15){
      shard(-w*.14,y+.143,.053,w*.57,h*1.14,3,b,A*.38,-.025);
      plate(0,y-.070,.121,[[-w*.68,.039],[0,.050],[w*.50,.022],[.026,-.092],[-.036,-.052]],.018,0,A,b);
    }else if(model===35){
      for(const u of [-1,1])plate(u*w*.64,y+.035,.021,[[0,.064],[u*w*.74,.089],[u*w*1.01,.019],[u*w*.58,-.069],[u*.012,-.072]],.040,3,-u*.13,b);
      orbit(0,y+.094,-.014,w*.74,h*.46,b,0,A);
    }else if(model===13||model===42){
      const dir=model===13?1:-1;
      plate(dir*w*.62,y-.048,.050,[[0,.080],[dir*.074,.054],[dir*.085,-.044],[dir*.055,-.101],[-dir*.027,-.006]],.025,0,dir*.19,b);
    }else if(model===45){
      const p=[[0,-.031],[w*.37,.026],[w*.82,.116],[w*.54,.157],[-w*.065,.108],[-w*.52,.017]];
      plate(w*.74,y+.122,-.032,p,.051,0,.18,b,.12);
      shard(-w*.55,y+.059,-.039,w*.60,h*1.12,3,b,.43,-.025);
    }else if(model===14||model===25||model===33||model===43){
      const u=model===14||model===43?-1:1;
      shard(u*w*.72,y+.064,.033,w*.83,h*.93,0,b,u*(-.66-v*.12),u*.071);
    }
    const jaw=[[-w*.77,.029],[-w*.81,-.055],[-.021,-.068],[w*.34,-.057],[w*.86,-.025]];
    staples(jaw.map(([a0,b0])=>[a0,y+b0,.142]),.011,b);
    if(f===1||v===4)shard(A*.08,y+.109,.031,w*.51,h*(.74+.081*teeth),3,b,A*3,A*.31);
    if(f===3||v===2)for(const u of [-1,1])plate(u*w*.79,y-.035,-.032,targe(w*.67,h*.92,.24),.025,3,u*.30,b,u*.45);
    for(let j=0;j<teeth;j++)pin((j-(teeth-1)/2)*.019,y+.072+Math.sin(j*.7)*.023,.135,.0054,1,b);
   }
 }else if(i.slot==='weapon'){
   const b='hand_r',x=-.326,y=1.026,z=.036,L=[.76,.56,.67,.48,.76,.81][f]*H0,w=[.097,.174,.107,.129,.105,.093][f]*W0;
   const lower=-.193*C0,upper=celestial?(v===1||v===4?L*.63:L*.47):L*.79;
   pipe(x,y+(upper+lower)/2,z,.026,.022,upper-lower,2,b);
   for(let j=0;j<8+teeth;j++)box(x,y+lower+.018+j*.019,z+.020,.038,.007,.008,j%3?3:1,0,0,.29+A,b);
   pipe(x,y+lower,z,.039,.026,.043,1,b);
   // Tang bridges every grip socket; never rely on a transparent decoration for support.
   pipe(x,y+.054,z,.030,.029,.166,0,b);
   if(celestial){
    const tail=upper-.07, xf=A*.39, extension=w*(1.1+teeth*.086);
    const P=[[-w*.24,tail],[-extension*.63,tail+.08],[-extension*.77,L-.170],[xf*.56-w*.55,L-.061],[xf,L+.023],[extension*.97+xf*.35,L-.145],[extension*.70,L-.248],[w*.51,tail+.033],[w*.20,tail]];
    const h=Math.max(.041,(L-tail)*.28), at=L-h*1.58;
    const window=circle(w*.37,h,7).map(([a,aa])=>[a+xf*.25,aa+at]);
    const gaps=(v===0||v===3||f===5)?[window]:[];
    aperture(x,y+.033,z,P,gaps,.020,0,b);
    strip(P.slice(1,7).map(([p,q])=>[x+p,y+.031+q,z+.021]),.010,.010,1,b);
    if(v===1||v===2||f===5)orbit(x,y+tail-.006,z+.033,w*(.65+v*.09),.058+.014*teeth,b,1,A);
    if(v===4||v===0)orbit(x+A*.19,y+L-.16,z-.024,w*.62,.091*H0,b,3,-A*.65);
    for(const u of [-1,1])shard(x+u*w*.63,y+.089,z,w*.53,.110+teeth*.012,1,b,-u*.73,u*.036);
   }else if(f===0||f===2){
    const xf=A*.47,t=.035+f*.04;
    const P=[[-w*.26,t],[-w*.59,t+.063],[-w*.51,L*.48],[-w*.59,L*.68],[-w*.38,L-.058],[xf,L+.028],[w*.62+xf*.48,L-.102],[w*.47,L*.53],[w*.57,t+.084],[w*.24,t]];
    if(v===2||v===4){P.splice(3,0,[-w*.34,L*.60]);P.splice(7,0,[w*.27,L*.69]);}
    aperture(x,y+.043,z,P,[],.026,0,b);
    strip(P.slice(1,7).map(([u,w0])=>[x+u,y+.043+w0,z+.023]),.009,.009,1,b);
    const zl=z+.032;
    const stitching=rail(4+teeth,x-.004,y+.21,zl,A*.36,Math.min(.38,L*.56),b,3);
    staples(stitching,.007,b);
    for(const u of [-1,1])plate(x,y+.086,z,[[0,-.023],[u*(w*.97),-.017],[u*(w*1.42),.015],[u*(w*.96),.038+u*A*.064],[0,.025]],.028,3,0,b);
   }else{
    const yy=y+L-.044;
    pipe(x,y+L*.52,z,.026,.030,L*.84,0,b);
    const lh=(f===3?[.75,1.28,.56,.92,1.18]:[.60,.83,.72,1,1.14])[v]*w, rr=lh*(1+A*.91);
    let P=[[-lh*1.12,-.065],[-lh*1.26,.027],[-lh*.80,.098],[rr*.59,.074],[rr*1.21,.036],[rr*(1.34+.075*teeth),-.017],[rr*.82,-.062],[rr*.38,-.082],[-lh*.44,-.073]];
    if(model===43){P=[[-lh*1.36,-.061],[-lh*1.53,.035],[-lh*.80,.088],[-.022,.077],[.049,.067],[.130,.109],[.104,.054],[.136,.003],[.061,.018],[.018,-.058],[-lh*.51,-.073]];}
    if(model===41)P.push([-.024,-.122],[-lh*.56,-.092]);
    if(model===42)P[4]=[rr*1.22,.065];

    const gaps=v%3===1?[circle(.028+v*.002,.034,7)]:[];
    aperture(x,yy,z,P,gaps,.036,0,b);
    strip(P.slice(1,7).map(([u,w0])=>[x+u,yy+w0,z+.025]),.015,.010,1,b);
    const sts=[[-lh*.75,-.023],[-lh*.32,.004],[rr*.19,-.025],[rr*.71,-.041]].map(([a,c])=>[x+a,yy+c,z+.045]);
    staples(sts,.012,b);
   }
 }else if(i.slot==='armor'){
   const b='spine_03',w=(.380+f*.004)*Math.sqrt(W0),h=.373*H0,y=1.290;
   const rows=[[.65,.77,-.50,0,0],[.78,.93,-.35,-.05,0],[1,1.04,.05,0,0],[.93,1.03,.24,A,0],[.71,.80,.49,A,0],[.55,.77,.58,A,0]];
   facet(0,y,.002,w*.49,h,.148,rows,[1],b);
   for(const u of [-1,1]){
    const bb=u>0?'clavicle_l':'clavicle_r',dd=(.082+.012*teeth)*W0*(1+u*A*.94),xx=u*(.214+(f%3)*.018),HH=(.107+(v%3)*.024)*H0;
    if(celestial){
      const crown=u*(.022+.009*teeth);
      const P=[[-dd*.46,.04],[0,.082],[u*dd*.71,.081+crown*u],[u*dd*.92,-.004],[u*dd*.52,-.046],[-u*dd*.36,-.017]];
      aperture(xx,1.43,.080,P,v%2?[circle(dd*.267,.023,5)]:[],.013,0,bb,u*.05);
      if(v===1||v===4)orbit(xx+u*.034,1.415,.126,dd*.52,.059,bb,1,u*A);
      else shard(xx+u*.018,1.468,.092,dd*.82,.162*(1+v*.11),1,bb,-u*.45,u*.035);
      const hem=.150+v*.025;
      plate(u*.102,1.017,.112,targe(.089+v*.015,hem,.14+v*.07),.012,f===4?0:2,u*(A+.13),'pelvis');
    }else{
      orb(xx,1.422,.002,dd,.051,.104,2,bb);
      for(let k=0;k<1+(teeth%4);k++){
       const span=dd*(1.26-k*.11),offset=xx+u*.015*k;
       plate(offset,1.466-k*.036,.082,targe(span,HH,.19+v*.06),.016,k%3===0?0:3,u*(A-.11*k),bb);
      }
      const adjust={15:[.163,.22],22:[.115,.04],31:[.132,-.12],42:[.071,.23],44:[.116,.14],45:[.133,-.11]}[model];
      const hem=(.142+(teeth%3)*.055)*(1+A*u*.45)+(adjust?adjust[0]*(u>0?.94:.31):0);
      if(adjust){
       const P2=targe(dd*(1.64+adjust[1]),HH*(1+adjust[1]*2),.23);
       plate(xx+u*.024,1.497+adjust[1]*.18,.085,P2,.022,0,u*(A+adjust[1]),bb);
       if(model===44||model===31)shard(xx+u*.039,1.514,.086,dd*.67,HH*.94,3,bb,-u*.73,u*.04);
      }
      plate(u*.114,1.022,.119,targe(.108*.9+v*.008,hem,.19+f*.071),.012,f===1||f===3?2:0,u*A,'pelvis');
      cuts(u*.113,1.024,.145,.062,hem*.55,'pelvis');
    }
   }
   const T0=[[-w*.45,.155],[-w*.22,.190],[0,.105],[w*.22,.195],[w*.45,.160],[w*.46,.045],[w*.35,-h*.33],[.014,-h*.47],[-w*.37,-h*.37],[-w*.49,.031]];
   if(celestial){
    const ringW=.068+v*.010,ringH=.080+teeth*.007;
    aperture(0,y+.011,.150,T0,[circle(ringW,ringH,10).map(([a,c])=>[a,c+.044])],.017,0,b,A);
    orbit(0,y+.055,.185,ringW*1.11,ringH*1.10,b,1,A);
    for(const u of [-1,1])shard(u*w*.25,y+h*.21,.201,w*.19,.148,1,b,-u*.70,u*.018);
    if(v>1)orbit(0,y-.107,.173,ringW*.84,.046,b,3,-A);
   }else{
    aperture(0,y+.011,.150,T0,[],.014,0,b,A);
    const sts=[[-w*.32,.128],[-w*.17,.081],[-w*.02,.129],[w*.067,.031],[w*.15,-.027],[w*.27,-.042]].map(([a,c],j)=>[a,y+c+.008*(j%3),.181]);
    strip(sts,.019,.011,2,b);staples(sts,.013,b);
    for(let j=0;j<teeth;j++)plate(j%2===0?.036:-.046,y+.069-j*.034,.174,targe(.092+teeth*.007,.047,.17),.010,j%2?3:0,Math.sin(j*1.4)*.16,b);
   }
   strip([[-w*.42,1.096,.119],[0,1.078,.164],[w*.43,1.10,.127]],.030,.012,2,'pelvis');roller(0,1.079,.180,.022+v*.003,'pelvis');
 }else if(i.slot==='boots'||i.slot==='gloves'){
   const boot=i.slot==='boots',L=(boot?[.165,.258,.214,.272,.196,.206][f]:[.164,.158,.138,.184,.170,.200][f])*C0*(boot?1:model===35&&!celestial?1.55:model===55&&celestial?.70:1),w=(boot?.066:.052)*W0*(boot?1:model===35&&!celestial?.84:model===55&&celestial?1.28:1);
   for(const u of [-1,1]){
    const b=boot?(u>0?'foot_l':'foot_r'):(u>0?'hand_l':'hand_r'),x=u*(boot?.123:.326),y=boot?.103:.971,dd=(boot?.066:.045)*H0,as=u*A;
    orb(x,y+L*.28,.004,w*.80,L*.54,dd,2,b);
    if(boot){
     orb(x,y-.047,.101,w,.043,.105*H0,2,b);
     if(!celestial)box(x,y-.070,.093,w*1.50,.023,.173*H0,0,0,as,0,b);
     for(let j=0;j<2+teeth%3;j++)plate(x,y-.019+j*.019,.171*H0-j*.012,targe(w*(1.43-j*.13),.036,.16+teeth*.035),.010,j===0?1:0,as,b);
    }else{
     orb(x,y-.026,.025,w,.058,.035,2,b);
     for(let j=0;j<4;j++){
      const xx=x+(j-1.5)*.020*u*(1+v*.025),yy=y-.080+.010*Math.sin(j*1.2);
      orb(xx,yy,.023,.01275,.027*H0,.014,2,b);
      if(celestial&&j%2===0)orbit(xx,yy,.044,.0145,.022,b,1,as);
      else plate(xx,yy+.007,.039,targe(.016,.041,.20+v*.07),.005,0,as,b);
     }
     orb(x+u*.049,y-.014,.022,.019,.038,.017,2,b);
    }
    const ww=w*(1.38+(teeth%4)*.108), hh=L*(.73+(v%3)*.11), yy=y+L*.39;
    if(celestial){
     const P=[[-ww*.45,-hh*.44],[ww*.03,-hh*.52],[ww*.52,-hh*.22],[ww*.59,hh*.14],[ww*.16,hh*.51],[-ww*.32,hh*.61],[-ww*.54,hh*.23]];
     const open=circle(ww*.30,hh*.27,6).map(([a,c])=>[a+u*as*.12,c+.005]);
     aperture(x,yy,dd+.019,P,[open],.016,0,b,as+.16*(v%2));
     if(v===1||v===3||f===5)orbit(x+u*ww*.43,yy+.016,dd+.044,ww*.48,hh*.34,b,1,as);
     else shard(x+u*ww*.41,yy+.014,dd+.043,ww*.58,hh*1.27,1,b,-u*.45,u*.019);
    }else{
     const left=[-ww*.60,-hh*.35], right=[ww*.60,hh*.40];
     const P=[left,[-ww*.28,-hh*.52],[ww*.41,-hh*.40],[ww*.50,-hh*.04],right,[ww*.15,hh*.55],[-ww*.53,hh*.40],[-ww*.50,hh*.01]];
     if(v%2===0)P[6]=[-ww*.71,hh*.32];
     aperture(x,yy,dd+.017,P,[],.014,0,b,as*.56);
     const sts=[[-ww*.42,-hh*.27],[-ww*.21,0],[ww*.13,-hh*.11],[ww*.42,hh*.24]].map(([a,c])=>[x+a,yy+c,dd+.043]);
     strip(sts,.014,.010,2,b);staples(sts,.012,b);
     if(boot&&[14,22,31,34,42].includes(model)){
      const shape={14:[.033,.121,-.043],22:[.045,.131,.097],31:[.052,.081,.155],34:[.074,.121,.045],42:[.051,.175,-.026]}[model];
      plate(x+u*w*.53,yy+shape[2],.044,targe(shape[0]*1.78,shape[1],.31),.035,0,-u*.26,b);
     }else if(!boot&&[12,15,21,22,25,35,42,44].includes(model)){
      const shape={12:[.052,.094,.047],15:[.074,.085,.048],21:[.050,.149,.088],22:[.070,.061,.005],25:[.033,.131,.063],35:[.072,.111,.032],42:[.058,.126,.095],44:[.093,.069,-.014]}[model];
      plate(x+u*w*.48,yy+shape[2],.053,targe(shape[0]*1.75,shape[1],.19+v*.059),.030,0,-u*.23,b);
     }
     if(v===3||v===4||f===2)plate(x+u*w*.62,yy+.029,.042,targe(w*.85,hh*.84,.31),.019,3,u*.23,b);
    }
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
   const m=new T.MeshStandardMaterial({vertexColors:true,metalness:out.cloth?.035:.53,roughness:out.cloth?.84:rough,side:T.DoubleSide});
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
  if(b==='head'){el.position.y+=.041;el.position.z+=.037;}
  if(offset[b]){
   const local=rigRoot.worldToLocal(bone.getWorldPosition(new T.Vector3()));
   el.position.copy(local).sub(new T.Vector3(...offset[b]));
   if(g.userData.slot==='weapon')el.position.z-=.011;
  }
  rigRoot.add(el);el.updateWorldMatrix(true,false);bone.attach(el);mounted.push(el);
 }
 return mounted;
}
globalThis.AshKnightPrestige={items,fabricate,axes,mountToKnightBind};
})();

/* Ashbelow • Fırtına Cadısı • Prestige series: 100 Mythic + 50 Divine. */
(()=>{
const order=['helm','weapon','armor','boots','gloves'];
const myth=['Çatlak Mihrap','Kor Lahdi','Kör Volkan','Kara Bazalt','İlk Mühür','Ak Ateş','Mor Duman','Kül Mahkemesi','Yakılmış Yemin','Gecedüğümü'];
const divine=['Göksüz Ay','Yitik Yıldız','Ay Feneri','Kutuplar Birliği','Sonsuzluk Mührü'];
const palette=[
[0x161720,0x3c404c,0x785133,0xf6b079,0xbc532e],[0x2c1919,0x563538,0x94705b,0xe8b77e,0xde783c],[0x1a1a19,0x49413d,0x866a4b,0xf0bb8b,0xa65b39],
[0x151b20,0x383a43,0x78878d,0xdde1d2,0x7b9390],[0x29241c,0x554133,0xa48042,0xebc484,0x998458],[0x211d2a,0x484a65,0xa08368,0xe4d09c,0xd3855f],
[0x241e2b,0x503047,0x9d7899,0xecbfac,0xbfadae],[0x2d2023,0x6e4148,0x9e7763,0xf4c68d,0xc07b5d],[0x211a20,0x50313b,0xb78a5d,0xeccb89,0xd05d45],[0x151d26,0x393d57,0x949cb9,0xe5dbc6,0x867cb2],
[0x1c273a,0x4a6983,0xafa7b5,0xd7eaff,0x8dc8f9],[0x27253a,0x5d5978,0xb79cba,0xf4dafa,0xad97ec],[0x1b3032,0x386567,0x8eaeaa,0xdef8ef,0x86e5d7],[0x262841,0x4e5f8e,0xc3b0aa,0xece7e7,0xb9bdef],[0x30232b,0x615a81,0xd5bca1,0xf5e0ab,0xf8ac80]
];
const labels={
helm:['Mihrap Taçı','Yarım Maske','Boynuz Miğfer','Obsidyen Örtü','Mühür Serpuşu','Çift Göz Tacı','Duman Başlığı','Yargıç Peçesi','Kor Sargısı','Gölgeli Kasket','Ay Kapısı','Yıldız Diademi','Gök Peçesi','Kutupsal Haleler','Paralaks Tacı'],
weapon:['Mihrap Feneri','Lahit Anahtarı','Volkan Asası','Bazalt Çatalı','Mühür Çemberi','Beyaz Kor Küresi','Duman Çanı','Yargı Gönye','Ateş Spirali','İçbükey Ayna','Ay Mili','Yıldız Kafesi','Gelgit Kudreti','Kutupsal Mercek','Paralaks Değneği'],
armor:['Mihrap Zırhı','Lahit Mantoluğu','Volkan Dışlığı','Bazalt Göğüslüğü','İlk Mezar Cübbesi','Kor Örtüsü','Duman Peştamalı','Mahkeme Kaftanı','Kor Labirenti','Nöbetçi Pelerini','Ay Kubbesi','Yıldız Palası','Gök Yelkeni','Kutup Zırhı','Paralaks Sargısı'],
boots:['Mihrap Botu','Lahit Koncu','Volkan Dizliği','Bazalt Tabanı','Mühür Lastiği','Kızıl Topuk','Duman Çizmesi','Mahkeme Botu','Yanık Konç','Düğümlü Çizme','Ay Bileği','Yıldız Topuğu','Gök Rıhtımı','Kutup Pençesi','Paralaks Botu'],
gloves:['Mihrap Elciği','Lahit Pençesi','Volkan Sargısı','Bazalt Karşılığı','İlk Mühür Eldiveni','Beyaz Kor Manşeti','Duman Lifleri','Yargıç Eldiveni','Kor Avucu','Gece Bilekliği','Ay Mührü','Yıldız Köprüsü','Gök Gönye','Kutup Düğümü','Paralaks Kavrama']
};
const items=Object.freeze(order.flatMap(slot=>[...myth,...divine].flatMap((name,f)=>[1,2].map(v=>Object.freeze({id:'witch-'+(f<10?'mythic':'divine')+'-'+slot+'-'+String(f+1).padStart(2,'0')+'-'+v,slot,name:name+' · '+labels[slot][f]+(v===1?' / Yankı':' / Yükseliş'),family:labels[slot][f],variant:v,profile:f,loadout:'witch',rarity:f<10?'mythic':'divine'})))));
function fabricate(T,item,quality='high'){
 if(!items.includes(item))item=items.find(x=>x.id===item?.id);
 if(!item)throw new RangeError('Unknown prestige item');
 const f=item.profile,v=item.variant,lo=quality==='low',div=f>=10,k=div?f-10:f,TWO=2*Math.PI,prof={d:palette[f]},sw=.018*v,rnd=(i)=>Math.sin(i*1.635+v*2.119+f*3.227),m=v-1;
 const bins=[[],[],[],[],[]];const xp=(p,x=0,y=0,z=0)=>[p[0]+x,p[1]+y,p[2]+z];const mid=(a,b,t=.5)=>a.map((x,i)=>x+(b[i]-x)*t);
 function face(c,a,b,d,t=1){
  const u=b.map((x,i)=>x-a[i]),v=d.map((x,i)=>x-a[i]);
  if(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])<1e-9)return;
  bins[c].push([a,b,d,t]);
 }
 function quad(c,a,b,d,e,t){face(c,a,b,d,t);face(c,a,d,e,t);}
 function skin(cl,rings,close=true,fn=null){
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<rings[j].length-(close?0:1);i++){let k=(i+1)%rings[j].length;quad(cl,rings[j][i],rings[j][k],rings[j+1][k],rings[j+1][i],fn?.(i,j)??1);}
 }
 function rings(c,L,N=lo?8:18,fold=0,range=TWO,shift=0){
  const closed=Math.abs(range-TWO)<1e-5;
  const rings=L.map(([x,y,z,xr,zr,dr=0],j)=>Array.from({length:N+(closed?0:1)},(_,i)=>{
   const t=TWO*i/N*(range/TWO)+shift, w=1+(fold+dr)*Math.sin(t*(5+f%2)+rnd(j+5)*.35);
   return [x+xr*Math.cos(t)*w,y+dr*.095*Math.cos(t*(2+f%3)),z+zr*Math.sin(t)*w];}));
  skin(c,rings,closed,(i,j)=>.84+.25*Math.abs(Math.sin(i*2.6+j*.46)));
  return rings;
 }
 function wire(c,ps,r,sides=lo?4:7,taper=0){
  for(let i=1;i<ps.length;i++){
   const A=new T.Vector3(...ps[i-1]),B=new T.Vector3(...ps[i]),u=B.clone().sub(A).normalize();
   const right=u.clone().cross(Math.abs(u.z)>.93?new T.Vector3(0,1,0):new T.Vector3(0,0,1)).normalize(),up=u.clone().cross(right);
   const R=(p,j,m)=>p.clone().addScaledVector(right,m*r*Math.cos(TWO*j/sides)).addScaledVector(up,m*r*Math.sin(TWO*j/sides)).toArray();
   for(let j=0;j<sides;j++){quad(c,R(A,j,1-taper*(i-1)/(ps.length-1)),R(A,j+1,1-taper*(i-1)/(ps.length-1)),R(B,j+1,1-taper*i/(ps.length-1)),R(B,j,1-taper*i/(ps.length-1)),.91+.13*Math.cos(j*2.52));}
  }
 }
 function edge(c,ps,r,close=true){wire(c,close?[...ps,ps[0]]:ps,r);}
 function forging(c,ps,depth=.016,band=.16){
  const ctr=[0,1,2].map(i=>ps.reduce((s,p)=>s+p[i],0)/ps.length);
  const inside=ps.map(p=>xp(mid(p,ctr,band),0,0,depth));
  for(let i=0;i<ps.length;i++){
   let k=(i+1)%ps.length;quad(2,ps[i],ps[k],inside[k],inside[i],.82+.3*(i%2));face(c,inside[i],inside[k],xp(ctr,0,0,depth*1.75),.90+.033*i);
   if(!lo)quad(0,xp(ps[i],0,0,-depth*.56),xp(ps[k],0,0,-depth*.56),ps[k],ps[i]);
  }
  return inside;
 }
 function aura(x,y,z,r,sx,sy,phase=0,span=TWO,facets=lo?10:28){
  return Array.from({length:facets+1},(_,i)=>{let s=i*span/facets+phase;return [x+r*sx*Math.cos(s),y+r*sy*Math.sin(s),z+.0045*Math.cos(s*4+v)];});
 }
 function stone(x,y,z,r,c=4,n=6,ar=1){
  let A=aura(x,y,z,r,1,ar,.22*v,TWO,n).slice(0,-1),B=A.map(p=>xp(mid(p,[x,y,z],.26),0,0,r*.48));
  for(let i=0;i<A.length;i++){const j=(i+1)%A.length;quad(c,A[i],A[j],B[j],B[i],.65+(i%3)*.21);face(c,B[i],B[j],[x,y,z+r*.82],.82+(i%4)*.16);}
 }
 function rune(x,y,z,s,type=0){
  const p=[[[0,-1],[0,1],[-.7,.22],[.56,.47]], [[-.7,-1],[.51,.8],[.68,-.35],[-.71,.48],[.67,.21]], [[0,1],[.79,.31],[0,-1],[-.79,.31],[0,1]], [[-.75,.75],[.7,.75],[-.02,-.76],[-.02,1]],[[.64,.06],[0,-.8],[-.62,-.21],[0,.81],[0,-.91]], [[-.69,.70],[.69,.72],[-.67,-.66],[.7,-.61]]];
  wire(3,p[type%p.length].map(([a,b])=>[x+a*s,y+b*s,z]),lo?.0027:.0022,lo?4:5);
 }
 function stitches(p,c=3,r=.0023){
  if(lo)return;
  for(let i=1;i<p.length;i++){
   const stack=Math.ceil(Math.hypot(...p[i].map((x,j)=>x-p[i-1][j]))/.019);
   for(let j=0;j<stack;j++){const a=mid(p[i-1],p[i],j/stack),b=mid(p[i-1],p[i],(j+.42)/stack);wire(c,[a,xp(b,.003,.003,.002)],r,4)}
  }
 }
 const V=(d,a)=>a.map(([x,y,z])=>[x*d,y,z]);
 const poly=(c,x,y,z,r,n=7,stretch=1)=>aura(x,y,z,r,1,stretch,.18*v,TWO,n).slice(0,-1);
 function glyph(x,y,z,s,pattern){
  const main=poly(2,x,y,z,s,pattern%3+4,1.14);
  edge(2,main,.0039);rune(x,y,z+.012,s*.52,pattern);
  if(!lo)for(let i=0;i<main.length;i++){const [X,Y,Z]=main[i];stone(X,Y,Z,s*.13,3,4,1.13);}
 }
 function obsidian(p,s,density=5){
  const [x,y,z]=p;
  for(let i=0;i<density;i++){
   const a=i*TWO/density,k=s*(.63+.36*Math.abs(rnd(i))),dx=Math.cos(a)*k,dz=Math.sin(a)*k;
   const q=[[x+dx*.43,y-s*.28,z+dz*.52],[x+dx,y+k*.72,z+dz*.88],[x+dx*.68,y+s*(1.38+.47*Math.sin(i+v)),z+dz*.52],[x+dx*.20,y+s*.33,z+dz*.23]];
   forging(i%2?1:0,q,s*.18,.20);
  }
 }
 function fractal(c,x,y,z,len,ang,depth){
  const a=[x,y,z],b=[x+Math.cos(ang)*len,y+Math.sin(ang)*len,z+Math.sin(ang*2)*len*.20];
  wire(c,[a,b],Math.max(.0027,len*.057),lo?4:7,.44);
  if(depth>0){fractal(c,b[0],b[1],b[2],len*.55,ang+.69,depth-1);fractal(c,b[0],b[1],b[2],len*.49,ang-1.02,depth-1);}
  else stone(...b,len*.21,4,5,1.2);
 }
 function meridian(x,y,z,r,n,part=TWO,phi=0,k=1){
  const bands=Array.from({length:n},(_,i)=>aura(x,y,z+.015*i,r*(1-.12*i),k,1.07+.05*i,phi+i*.60,part,lo?11:25));
  bands.forEach((a,i)=>wire(i%2===0?2:3,a,.0069-i*.0011,lo?4:7,.22));
 }
 function weapon(){
  const x=-.50,z=.22,y=f===5||f===11?1.07:1.50+.029*k+(m*.099),w=.101+sw*.78;
  if(f!==5&&f!==11){
   const n=lo?7:13,foot=.26+.045*(f%5)-m*.029;
   wire(0,Array.from({length:n},(_,i)=>{let a=i/(n-1);return [x+.023*Math.sin(8*a+k)*a,foot+a*(y-foot),z+.019*Math.sin(a*6+k)]}),.016+.003*(k%3),lo?5:9,.31);
   const grip=[x,.64,z];
   wire(2,Array.from({length:lo?24:41},(_,i)=>{const a=i/((lo?24:41)-1);return [grip[0]+.024*Math.cos(a*TWO*(4+v)),grip[1]+.165*a,grip[2]+.024*Math.sin(a*TWO*(4+v))]}),.0040,lo?4:7);
   if(div)fractal(3,x,foot+.10,z,.071,-Math.PI*.48,lo?0:1);else obsidian([x,foot+.021,z],.033,lo?3:6);
  }
  if(div){
   const a0=k*.66+m*.31;
   for(let i=0;i<k%3+2+m;i++)fractal(3,x,y+.036,z,w*(.66+.10*i),a0+i*TWO/(k%3+2+m),lo?1:2);
   meridian(x,y+.03,z,w,2+k%3,k===0?4.73:k===3?3.99:TWO,a0,k===1?1.26:.88+.13*k);
   stone(x,y+.036,z+.067,w*(k===1?.55:.29),4,lo?7:11,k===3?1.75:1.1);
   if(!lo)glyph(x,y+.04,z+.104,w*.29,k+1);
  }else{
   const a=[[-.08,-.044],[.008,-.089],[.087,-.044],[.091,.058],[.036,.145],[-.046,.151],[-.093,.064]];
   if(k===0||k===6||k===9){
    const ps=a.map(([u,h])=>[x+u*(1+sw*4),y+h,z]);const R=forging(k===6?1:0,ps,.019);
    for(let d of [-1,1])wire(2,[[x-d*.055,y-.022,z-.033],[x-d*.098,y+.028,z],[x-d*.072,y+.124,z+.013],[x-d*.030,y+.164+sw,z]],.010,lo?4:8);
    if(k===6)wire(3,[[x,y-.030,z+.032],[x,y-.128,z+.036]],.0048);
    if(k===9)meridian(x,y+.015,z+.056,w*.68,2,4.0,2.9,1);
    glyph(x,y+.025,z+.042,w*.39,k);
   }else if(k===1||k===3||k===7){
    for(let d of v===1?[-1,1]:[-1,0,1]){
     const H=[[x+d*.015,y-.043,z],[x+d*w*.65,y+.026,z],[x+d*w*.75,y+.110,z],[x+d*(w*.48+sw),y+.169+sw,z],[x+d*w*.36,y+.110,z],[x+d*.022,y+.038,z+.009]];
     if(d!==0){forging(k===1?2:1,H,.012);wire(3,[H[0],H[1],H[2],H[3]],.0045);}else stone(x,y+.067,z+.044,w*.24,4,5,1.65);
    }
    if(k===1)edge(2,aura(x+w*.47,y+.02,z+.035,w*.30,1,.89),.008,false);
   }else{
    obsidian([x,y+.042,z],w*.72,lo?4:k===2?9:7);
    stone(x,y+.068,z+.072,w*.36,4,lo?6:9,1.47);
    if(k===4||k===8)meridian(x,y+.064,z+.029,w,2+(m>0),k===8?4.17:TWO,m*.94,1.02);
    if(k===5)for(let i=0;i<4+m;i++){let a=i*TWO/(4+m);fractal(2,x,y+.064,z,w*.84,a,lo?0:1);}
   }
  }
 }
 function helm(){
  const y=1.650,R=lo?9:24;
  if(div){
   const r=.128+sw*.73+k*.008;
   if(k===0||k===4)meridian(0,y+.129,-.072,r,2+m,4.33+k*.17,.63,1.01);
   if(k===2||k===3)for(let d of [-1,1])meridian(d*.104,y+.072+d*.025,-.040,r*.68,2+(k===3),k===2?4.68:5.31,-.65*d,d===1?1.04:1.31);
   for(let d of [-1,1]){
    for(let i=0;i<(k===1?3:2)+m;i++)fractal(2,d*(.042+i*.025),y+.025+i*.023,.105-i*.037,.075+.026*i+.016*k,d>0?.91+.25*k:2.18-.19*k,lo?1:2);
    const p=V(d,[[.023,y-.023,.153],[.062,y+.01,.135],[.147+sw*.75,y+.054,.048],[.167+sw*.75,y+.141,-.009],[.128,y+.118,.000],[.089,y+.055,.101]]);
    forging(1,p,.016,.18);
   }
   meridian(0,y+.012,.029,.116+sw*.6,2,k===1?3.95:5.04,-.53,1.08);
   const t=.023+sw*.32;stone(0,y+.034,.174,t,4,lo?6:9,1.69);
   if(k===3||m)glyph(0,y+.111,.140,.030+.004*k,v+k);
  }else{
   if(k===9){
    // Gecedüğümü: an open lock clasp, rather than the full Basalt cloth head.
    const d=m?1:-1;
    meridian(d*.034,y+.061,-.013,.147+sw*.66,2,4.48,1.14+d*.56,1.13);
    const pa=V(d,[[.022,y+.051,.163],[.089,y+.087,.130],[.189,y+.123,.048],[.209+sw,y+.179,-.029],[.141,y+.120,-.040],[.093,y+.020,.107],[.045,y-.044,.150]]);
    forging(1,pa,.014);stitches(pa,3);obsidian([d*.106,y+.130,-.039],.052+sw*.26,lo?3:5);
   }else if([1,3,6,7,8].includes(k)){
    const gap=k===1?.66:k===6?.94:k===7?1.14:k===3?.39:.48;
    const rr=rings(k===7?0:1,[[0,y-(k===7?.252:k===6?.154:.103)-sw*1.1,.001,.135,.131,.16],[0,y-.027,.006,.127,.134,.13],[0,y+.055,-.015,.130,.119,.074],[sw*rnd(1),y+.113+sw*.85,-.044,.079,.074],[sw*rnd(2)*1.5,y+.139+sw,-.051,.019,.025]],R,.081,TWO-gap*2,Math.PI*.50+gap);
    for(const j of [0,R]){const p=rr.map(a=>xp(a[j],0,0,.008));wire(2,p,.0075);stitches(p,3);}
    if(k===1||k===8){
     const pa=[[-.067,y-.022,.137],[-.026,y+.051,.145],[.096,y+.049,.118],[.121,y-.019,.094],[.066,y-.090,.120],[.006,y-.101,.145]];
     forging(k===1?1:0,pa,.013);
    }
    if(k===3||k===9)obsidian([.041* (m?1:-1),y+.121,-.040],.065+sw*.60,lo?3:5+k%2);
   }else{
    for(let d of [-1,1]){
     wire(2,[[0,y+.006,.143],[d*.070,y-.011,.138],[d*.133,y+.032,.049],[d*.133,y+.071,-.022],[d*.082,y+.051,-.106]],.012,lo?5:8);
     if(k===2){wire(0,[[d*.061,y+.058,.087],[d*.128,y+.103,-.026],[d*.156,y+.159,-.053],[d*(.185+sw*.74),y+.265+sw,-.083]],.020,lo?6:10,.84);}
     else if(k===4)for(let i=0;i<3+m;i++)glyph(d*(.022+i*.027),y+.053+i*.018,.154-i*.018,.018,k+i);
     else obsidian([d*.079,y+.044,.071],.060+sw*.66,lo?3:5);
    }
   }
   const u=.025+sw*.30;stone(0,y+.038,.174,u,4,lo?5:8,k===8?2.18:1.19);if(!lo)glyph(.061*(m?-1:1),y-.027,.175,.014,k);
  }
 }
 function armor(){
  const hPlan={0:[.35,.509],1:[.475,.904],2:[.22,.303],3:[.149,.438],5:[.55,.698],6:[.377,.617],7:[.794,.515],8:[.448,.533],9:[.825,.561]};
  const length=hPlan[f]?.[v-1]??([.48,.81,.33,.21,.78,.55,.41,.63,.29,.72,.37,.62,.84,.50,.70][f]+(m?.094:-.017)),low=1.045-length,R=lo?10:25;
  const off=[.16,.212,.184,.156,.224,.182,.234,.208,.196,.269,.227,.184,.242,.216,.245][f]+sw*.84;
  const fit=rings(1,[[0,low,.015,off,.166,.116],[0,low+length*.38,.015,off*.88,.163,.10],[0,1.051,.014,.163,.143],[0,1.19,.024,.155,.160],[0,1.329,.009,.194,.168],[0,1.432,-.013,.185,.136],[0,1.477,.002,.086,.079]],R,.083+.014*(f%3));
  if(!div&&f===3){
    const d=m?-1:1,y=m?1.47:1.408;
    const P=V(d,[[.058,y,.134],[.116,y+.125,.043],[.294,y+.09,-.08],[.255,y-.024,-.104],[.192,.95+m*.012,-.089],[.108,.91,.104],[.061,1.205,.159]]);
    forging(m?0:1,P,.015);stitches(P,3,.003);glyph(d*.194,1.214,.093,.031,4);
  }
  if(!div&&(f===0||f===6||f===7||f===9)&&m){
    // Half-mantles, each with a long tail and a distinctive raised shoulder.
    const d=f===7?1:-1,y=f===0?1.45:1.49,x0=f===6?.304:.273;
    const b=V(d,[[.070,y-.022,.147],[.134,y+.096,.039],[x0,y+.105,-.057],[x0+.043,y-.075,-.113],[.204,low+.118,-.107],[.111,low+.029,.140],[.069,1.137,.175]]);
    forging(f===0?0:1,b,.016);stitches(b,3,.0027);
  }
  if(!div&&(f===5||f===8)){
   const k=f===5?2:3+m;
   for(let i=0;i<k;i++){let x=(i+.5)/k*.414-.207,z=i%2?.181:-.175,w=.045+.008*m,y=low-.037-.092*(i%2);
    const P=[[x-w,1.077,z],[x+w,1.106,z],[x+w*1.47,y+.085,z+.057],[x+w*.33,y-.024,z+.091],[x-w*1.35,y+.022,z+.071]];
    forging(i%2?1:0,P,.011);stitches(P,2);}
  }
  edge(2,fit[0],.008);stitches(fit[0],div?3:2,.0027);edge(0,fit[1],.007);edge(2,fit.at(-1),.008);stitches(fit.at(-1),3);
  for(let d of (k===1&&m?[-1]:[-1,1])){
   if(div){
    for(let i=0;i<(k===2?4:k===4?3:2)+m;i++){
     const x=.084+.047*i,y=1.43-.026*i,L=.092+sw*.92+.022*k;
     const pa=V(d,[[x-.029,y-.043,.138],[x-.005,y+.059,.039],[x+L*.67,y+.078+i*.014,-.048],[x+L,y+.025,-.074],[x+L*.78,y-.054,.038],[x+.019,y-.069,.138]]);
     forging(i%2?0:1,pa,.012);if(!lo)stitches(pa,3,.0025);
     fractal(3,d*(x+.019),y+.025,.137,.051+.009*k,d===1?1.15:1.99,lo?0:1);
    }
    const b=V(d,[[.045,1.08,.181],[.104,1.148,.160],[off*.87,.914,.177],[off*1.11,low+.032,.169],[off*.51,low-.041-m*.065,.186],[.036,low+.041+k*.016,.195]]);
    forging(1,b,.014,.156);stitches(b,2);glyph(d*.089,1.014,.215,.025+sw*.14,k+v);
    if(k===0||k===3)meridian(d*.100,1.226,.158,.063+sw*.34,2,4.76,d>0?.78:2.34,1.17);
   }else{
    if(k===1||k===6||k===7||k===9){
     const pa=V(d,[[.062,1.392,.150],[.131,1.471,.061],[.270+sw,1.403,-.088],[.243+sw*.92,1.244,-.13],[.187+sw,1.022-.031*k,.030],[.082,1.179,.160]]);
     forging(1,pa,.011,.13);stitches(pa,3);
    }else{obsidian([d*(.187+sw*.23),1.386,.047],.071+sw*.63,lo?3:5+k%2);}
    const p=V(d,[[.025,1.110,.184],[.119,1.125,.172],[off*.92,.931,.193],[off*1.02,low+.023+sw*(k%3),.208],[off*.49,low-.051,.221],[.018,low+.062,.213]]);
    forging(k%2?0:1,p,.012);stitches(p,3);if(k===2||k===5||k===8)wire(4,V(d,[[.103,1.063,.201],[.09,.998,.218],[.126,.964,.219],[.085,low+.177,.230],[.104,low+.104,.238]]),.0047);
    if(k===0||k===4||k===7)glyph(d*.091,1.002,.216,.026+sw*.16,k+v);
   }
  }
  const A=[[-.103,1.318,.159],[0,1.378,.174],[.108,1.323,.160],[.084,1.225,.172],[0,1.177,.186],[-.080,1.224,.179]];
  forging(0,A,.018,.17);stitches(A,3);stone(0,1.274,.211,.037+sw*.22,4,lo?6:9,1.18);glyph(0,1.275,.263,.035+sw*.19,f);
 }
 function boots(){
  const h=[.25,.51,.43,.29,.42,.30,.53,.49,.41,.36,.26,.47,.56,.35,.46][f]+(m?.061:-.031)-(f===14&&m?.145:0);
  const wide=[.057,.074,.065,.080,.061,.065,.069,.075,.063,.069,.064,.062,.064,.072,.067][f];
  for(let d of [-1,1]){
   const x=.167*d,z=.033,t=.140+sw*.32+k*.003,y0=m?.039:.010;
   const rr=rings(1,[[x,y0,z,wide*1.1,t],[x,y0+.029,z,wide*1.12,t*1.03],[x,.083,z,wide*1.02,t*.97],[x-d*.014,.114,z-.012,wide*.88,t*.79],[x-d*.025,.162,z-.029,wide*.83,t*.60],[x-d*.031,h,z-.042,wide*(m?1.22:.91),t*.58,.062*k]],lo?9:20,.059);
   edge(0,rr[0],.013);edge(2,rr[1],.007);edge(2,rr.at(-1),.008);stitches(rr.at(-1),3);
   const toe=[[x-wide,.068,z+t*.85],[x-wide*.36,.102,z+t*.96],[x+wide*.47,.101,z+t*.96],[x+wide,.063,z+t*.84],[x+wide*.43,.039,z+t*1.13],[x-wide*.43,.039,z+t*1.10]];
   forging(0,toe,.009);stitches(toe,2);
   if(div){
    const Y=h*.87, p=[[x-d*.045,Y-.083,z+.084],[x-d*.049,Y+.065,z+.054],[x-d*.016,Y+.093+m*.043,z+.024],[x+d*(.065+sw),Y+.059,z-.008],[x+d*.051,Y-.056,z+.072]];
    forging(1,p,.015);stitches(p,3);
    meridian(x-d*.022,Y-.016,z+.085,.039+sw*.28,2,k===0?TWO:4.3,k*.42,1.15);
    fractal(3,x+d*.035,Y+.009,z+.070,.054+sw*.24,.72+1.82*(d===-1),lo?0:1);
    if(f===14&&m){const a=[[x+d*.016,Y-.060,z+.066],[x+d*.068,Y-.014,z+.102],[x+d*.127,Y+.036,z+.073],[x+d*.093,Y+.081,z-.002],[x+d*.046,Y+.049,z+.019]];forging(1,a,.010);stitches(a,3);fractal(2,x+d*.098,Y+.042,z+.063,.040,d>0?.61:2.57,lo?0:1);}
    stone(x-d*.021,Y-.012,z+.122,.014+sw*.30,4,6,1.4);
   }else if([0,2,3,5,8].includes(k)){
    for(let j=0;j<2+m+(k%2);j++){const y=.137+(h-.132)*j/(2+m+k%2),xx=x-d*.022*j/(2+m),z0=z+.095-.026*j/(2+m),w=wide*.91;
     const p=[[xx-w,y-.016,z0],[xx-w*.48,y+.038,z0+.019],[xx+w*.49,y+.056,z0+.016],[xx+w,y+.014,z0+.008],[xx+w*.36,y-.031,z0+.024]];
     forging(j%2?0:1,p,.012,.24);if(!lo)stitches(p,3);}
    if(m)obsidian([x+d*.045,h-.045,z+.021],.044+sw*.20,lo?3:5+(k%3));
   }else{
    for(let j=0;j<3+m+k%3;j++){const a=j/(3+m+k%3),Y=.139+a*(h-.134),X=x-d*.025*a,Z=z+.101-.034*a;
     wire(0,[[X-.049,Y,Z],[X,Y+.012,Z+.018],[X+.036,Y+.003,Z]],.009,lo?4:7);
     if(!lo)stone(X+.039,Y+.009,Z+.013,.0085,2,5,1.3);}
    if(m||k===9)glyph(x-d*.023,h-.032,z+.091,.029+sw*.17,k+v);
   }
  }
 }
 function gloves(){
  const h=[.16,.11,.204,.155,.18,.114,.207,.240,.175,.146,.147,.185,.226,.157,.197][f]+.027*m;
  for(let d of [-1,1]){
   const x=.428*d,z=.180,y=1.036,w=.041+(.003*(k%3)),bias=.035*d;
   const rr=rings(1,[[x+bias*.44,y-.042,z+.031,w,w*.74],[x+bias*.20,y+.011,z+.020,w*1.05,w*.81],[x-bias*.47,y+h*.60,z-.024,w,w*.90],[x-bias*.78,y+h,z-.057,w*(m?1.33:1.10),w*.93,.117*(k%4)]],lo?9:19,.062);
   edge(2,rr.at(-1),.008);stitches(rr.at(-1),3);
   for(let j=0;j<4;j++){
    const xx=x+bias*.42+(j-1.5)*.020,s=k===1?.082:k===3?.048:k===5?.027:.053;
    const A=[xx,y-.026,z+.053],B=xp(A,.004*d,-.48*s,.029),C=xp(B,-.007*d,-.52*s,.015);
    wire(0,[A,B,C],.0123,lo?4:8,.34);
    if(div||m||k===1||k===3){
     const p=[xp(A,-.012,.002,.007),xp(A,.013,.009,.008),xp(B,.013,-.009,.013),xp(C,.005,-.023+.003*j,.013),xp(C,-.010,.004,.011),xp(B,-.012,.012,.010)];
     forging(div?1:0,p,.007,.19);
    }else if(!lo)stitches([xp(A,0,.005,.013),xp(B,0,.003,.015),xp(C,0,.001,.010)],3,.0022);
   }
   wire(0,[[x-bias*.94,y-.007,z+.042],[x-bias*1.39,y-.037,z+.063],[x-bias*1.52,y-.067,z+.092]],.013,lo?4:9,.38);
   const X=x-bias*.58,Y=y+h*.68,Z=z+.053;
   if(div){
    const p=[[X-.056,Y-.051,Z],[X-.023,Y+.085,Z-.066],[X+.049,Y+.071,Z-.036],[X+.057,Y-.023,Z],[X+.016,Y-.067,Z+.021]];
    forging(1,p,.012);stitches(p,3);
    meridian(X,Y,Z+.036,.036+sw*.26,2,k===2?4.13:5.33,.21*k,1.22);
    fractal(3,X,Y,Z+.049,.040+sw*.25,d>0?.83+k*.12:2.11-k*.10,lo?0:2);
    stone(X,Y,Z+.064,.015+sw*.16,4,lo?6:8,k===3?1.60:1.11);
   }else{
    if(k===2||k===3||k===8)obsidian([X+d*.019,Y+.020,Z-.010],.037+sw*.34,lo?3:6);
    else for(let j=0;j<2+m;j++){let h0=Y-.036+j*.039;
      const p=[[X-.046,h0-.014,Z],[X-.029,h0+.033,Z-.010],[X+.038,h0+.031,Z-.008],[X+.047,h0+.007,Z+.004],[X+.013,h0-.024,Z+.014]];
      forging(j%2?1:0,p,.009);stitches(p,3);}
    glyph(X,Y+.025,Z+.035,.022+sw*.14,f+v);
   }
  }
 }
 ({helm,armor,weapon,boots,gloves})[item.slot]();
 const root=new T.Group();root.name=item.id;root.userData.item=item;
 const P=[],C=[];
 for(let i=0;i<5;i++){const c=new T.Color(prof.d[i]);if(Number(T.REVISION)<=147&&(!T.ColorManagement||T.ColorManagement.legacyMode))c.convertSRGBToLinear();
  for(const [a,b,d,t] of bins[i]){P.push(...a,...b,...d);for(let j=0;j<3;j++){const z=t*(.90+.14*((j+1)%3)/2);C.push(c.r*z,c.g*z,c.b*z);}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();g.computeBoundingBox();
 root.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:item.slot==='armor'?.24:.40,roughness:div?.41:(item.slot==="armor"?.77:.61)})));
 root.userData.triangles=P.length/9;return root;
}
globalThis.AshWitchPrestige=Object.freeze({items,fabricate});
})();

/* Preview-only adapter. Uses the actual cadi.glb skeleton and native weight donors.
   No catalog stats nor game state; restore removes only atelier entries. */
(()=>{
const states=new WeakMap();
function mount(T,avatar,item,quality='high',kit=globalThis.AshWitch300){
 const {fabricate}=kit, object=fabricate(T,item,quality), produced=object.children[0];
 const body=avatar.getObjectByName('kg_base');
 if(!body?.isSkinnedMesh)throw new TypeError('Native Witch rig required');
 let state=states.get(avatar);
 if(!state){state=new Map();states.set(avatar,state)}
 state.get(item.slot)?.restore();
 const slot=item.slot,glov=slot==='gloves',boot=slot==='boots';
 if(slot==='weapon'){
  const bone=body.skeleton.bones.find(b=>b.name==='hand_r');
  if(!bone)throw new Error('native hand_r not found');
  produced.geometry.translate(.49,-.63,-.15);
  produced.rotation.set(-Math.PI*.42,0,Math.PI*.12);
  produced.position.set(.013,.029,.017);
  produced.name="ash-"+item.id;
  bone.add(produced);
  const ret={mesh:produced,restore(){bone.remove(produced);produced.geometry.dispose();produced.material.dispose();state.delete(slot)}};
  state.set(slot,ret);return ret;
 }
 const donor=avatar.getObjectByName('kg_'+slot);
 if(!donor?.isSkinnedMesh)throw new Error('native donor missing: '+slot);
 const sk=donor.skeleton, joints=Object.fromEntries(sk.bones.map((b,i)=>[b.name,i]));
 const pa=produced.geometry.attributes.position,pd=donor.geometry.attributes.position;
 const index=donor.geometry.attributes.skinIndex,W=donor.geometry.attributes.skinWeight;
 if(!index||!W)throw new Error('native skin weights missing: '+slot);
 const indices=[],weights=[];
 for(let i=0;i<pa.count;i++){
  const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i);
  if(slot==='helm'){indices.push(joints.head,0,0,0);weights.push(1,0,0,0);continue;}
  if(slot==='armor'&&y<1.047){indices.push(joints.pelvis,joints.spine_01,0,0);weights.push(.92,.08,0,0);continue;}
  let a=0,b=0,d1=Infinity,d2=Infinity;
  for(let j=0;j<pd.count;j++){
   const X=pd.getX(j);
   if((glov||boot)&&Math.sign(X)!==Math.sign(x))continue;
   const dx=x-X,dy=y-pd.getY(j),dz=z-pd.getZ(j),d=dx*dx+dy*dy+dz*dz;
   if(d<d1){d2=d1;b=a;d1=d;a=j;}else if(d<d2){d2=d;b=j;}
  }
  const merge=new Map();
  for(const [j,w] of [[a,d2/(d1+d2||1)],[b,d1/(d1+d2||1)]]){
   for(const [k,v] of [[index.getX(j),W.getX(j)],[index.getY(j),W.getY(j)],[index.getZ(j),W.getZ(j)],[index.getW(j),W.getW(j)]])merge.set(k,(merge.get(k)||0)+w*v);
  }
  const sorted=[...merge].sort((u,v)=>v[1]-u[1]).slice(0,4),sum=sorted.reduce((s,x)=>s+x[1],0);
  for(let k=0;k<4;k++){indices.push(sorted[k]?.[0]??0);weights.push(sum?(sorted[k]?.[1]??0)/sum:(k===0?1:0));}
 }
 produced.geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4));
 produced.geometry.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
 const mesh=new T.SkinnedMesh(produced.geometry,produced.material);
 mesh.name='ash-'+item.id;mesh.frustumCulled=false;
 mesh.position.copy(donor.position);mesh.quaternion.copy(donor.quaternion);mesh.scale.copy(donor.scale);
 donor.parent.add(mesh);mesh.bind(sk,donor.bindMatrix);
 const rest=donor.visible;donor.visible=false;
 const ret={mesh,restore(){mesh.parent?.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();donor.visible=rest;state.delete(slot)}};
 state.set(slot,ret);return ret;
}
globalThis.AshWitchNativeFit=Object.freeze({mount});
})();

/* Variants keep their own fabrication inputs; never pass a folio to a base generator. */
globalThis.AshLootCombinedKits=(()=>{
 const g=globalThis;
 function combine(kits){
  const source=new Map();
  for(const kit of kits){
   if(!kit?.items||typeof kit.fabricate!=='function')throw Error('Ash kit missing');
   for(const row of kit.items){if(source.has(row.id))throw Error('duplicate Ash kit id '+row.id);source.set(row.id,{kit,row});}
  }
  return Object.freeze({items:Object.freeze(Array.from(source.values(),x=>x.row)),axes:kits[0].axes,
   fabricate(T,it,quality){const found=source.get(it?.id);if(!found||found.row!==it)throw Error('Unknown Ash look '+it?.id);return found.kit.fabricate(T,found.row,quality);}});
 }
 return Object.freeze({
  sovalye:combine([g.AshKnight300,g.AshKnightFolios,g.AshKnightRelics,g.AshKnightPrestige]),
  cadi:combine([g.AshWitch300,g.AshWitchFolios,g.AshWitchRelics,g.AshWitchPrestige])
 });
})();

{
 const awSlots=['helm','weapon','armor','boots','gloves'];
 const awLabels={helm:'Miğfer',weapon:'Silah',armor:'Zırh',boots:'Ayakkabı',gloves:'Eldiven'};
 const awScope=globalThis.AshLootCombinedKits;
/* Cosmetic only. No save write, gameplay RNG, stats or drop changes. */
(function(g){
 const slots=new Set(['helm','armor','boots','gloves','weapon']);
 const clsAlias={sovalye:'knight',cadi:'witch'};
 const safeID=/^[a-z0-9][a-z0-9-]{0,89}$/;
 const asset=/^assets\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.(?:png|webp)$/i;
 function hash(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0;}
 function make(manifest){
  const rows=new Map(),counts=new Map(),pages=new Map();
  const source=manifest&&Array.isArray(manifest.items)?manifest.items:[];
  for(const r of source)if(r?.id)counts.set(r.id,(counts.get(r.id)||0)+1);
  for(const p of manifest?.pages||[])if(asset.test(p.src)&&Number.isInteger(p.width)&&Number.isInteger(p.height)&&p.width>0&&p.height>0)pages.set(p.src,p);
  for(const r of source){
   if(!r||typeof r.id!=='string'||!safeID.test(r.id)||counts.get(r.id)!==1||
      !Object.values(clsAlias).includes(r.cls)||!slots.has(r.slot)||!Number.isInteger(r.nativeRar)||r.nativeRar<0||r.nativeRar>6)continue;
   if(r.binding!=='verified'||(r.slot==='weapon'&&(!r.weaponType||!safeID.test(r.weaponType))))continue;
   const key=[r.cls,r.slot,r.nativeRar,r.slot==='weapon'?r.weaponType:'',r.nativeRar===4?r.legacyUid||'':''].join('|');
   if(r.nativeRar===4&&!r.legacyUid)continue;
   if(!rows.has(key))rows.set(key,[]);
   rows.get(key).push(r);
  }
  for(const group of rows.values())group.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
  const cache=new WeakMap();
  function resolve(it,cls){
   const c=clsAlias[cls];if(!c||!it||it.kind!=='gear'||it.unid||!slots.has(it.slot)||!Number.isInteger(it.rar)||it.rar<0||it.rar>6)return null;
   if(it.cls&&it.cls!==cls)return null;
   const id=it.rar===4?it.uid:it.id;
   if(typeof id!=='string'&&!Number.isSafeInteger(id)||id==='')return null;
   if(it.slot==='weapon'&&(!it.m||!safeID.test(it.m)))return null;
   const key=[c,it.slot,it.rar,it.slot==='weapon'?it.m:'',it.rar===4?id:''].join('|');
   const token=key+'|'+id+'|'+(it.base||'');
   const prev=cache.get(it);if(prev?.token===token)return prev.row;
   const pool=rows.get(key);const row=pool?.[hash(token)%pool.length]||null;
   cache.set(it,{token,row});return row;
  }
  function icon(r){
   if(!Array.isArray(r?.icon))return '';
   const [src,x,y,w,h]=r.icon,p=pages.get(src);
   if(!p||![x,y,w,h].every(Number.isSafeInteger)||x<0||y<0||w<1||h<1||x+w>p.width||y+h>p.height)return '';
   // Uses exact atlas cells; no JS image creation or per-frame work.
   return '<svg viewBox="'+x+' '+y+' '+w+' '+h+'" preserveAspectRatio="xMidYMid meet" style="overflow:hidden" aria-hidden="true"><image href="'+src+'" width="'+p.width+'" height="'+p.height+'"/></svg>';
  }
  return Object.freeze({resolve,icon});
 }
 g.AshLootLook1200=Object.freeze({make});
})(globalThis);

 const awLoot=globalThis.AshLootLook1200.make({"version":1,"pages":[{"src":"assets/ashcatalog/icons-knight-first.webp","width":1440,"height":960},{"src":"assets/ashcatalog/icons-knight-folios.webp","width":1440,"height":960},{"src":"assets/ashcatalog/icons-knight-prestige.webp","width":1440,"height":960},{"src":"assets/ashcatalog/icons-knight-relics.webp","width":1440,"height":960},{"src":"assets/ashcatalog/icons-witch-first.webp","width":1440,"height":960},{"src":"assets/ashcatalog/icons-witch-folios.webp","width":1440,"height":960},{"src":"assets/ashcatalog/icons-witch-prestige.webp","width":1440,"height":960},{"src":"assets/ashcatalog/icons-witch-relics.webp","width":1440,"height":960}],"items":[{"id":"knight-divine-armor-65","cls":"knight","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",864,768,96,96],"binding":"verified"},{"id":"knight-divine-armor-61","cls":"knight","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",480,768,96,96],"binding":"verified"},{"id":"witch-divine-armor-13-1","cls":"witch","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",384,768,96,96],"binding":"verified"},{"id":"witch-divine-armor-13-2","cls":"witch","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",480,768,96,96],"binding":"verified"},{"id":"knight-divine-armor-52","cls":"knight","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",96,768,96,96],"binding":"verified"},{"id":"knight-divine-armor-64","cls":"knight","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",768,768,96,96],"binding":"verified"},{"id":"knight-divine-armor-62","cls":"knight","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",576,768,96,96],"binding":"verified"},{"id":"witch-divine-armor-11-1","cls":"witch","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",0,768,96,96],"binding":"verified"},{"id":"witch-divine-armor-11-2","cls":"witch","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",96,768,96,96],"binding":"verified"},{"id":"knight-divine-armor-54","cls":"knight","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",288,768,96,96],"binding":"verified"},{"id":"knight-divine-armor-53","cls":"knight","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",192,768,96,96],"binding":"verified"},{"id":"knight-divine-armor-55","cls":"knight","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",384,768,96,96],"binding":"verified"},{"id":"witch-divine-armor-14-1","cls":"witch","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",576,768,96,96],"binding":"verified"},{"id":"witch-divine-armor-14-2","cls":"witch","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",672,768,96,96],"binding":"verified"},{"id":"witch-divine-armor-15-1","cls":"witch","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",768,768,96,96],"binding":"verified"},{"id":"witch-divine-armor-15-2","cls":"witch","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",864,768,96,96],"binding":"verified"},{"id":"knight-divine-armor-63","cls":"knight","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",672,768,96,96],"binding":"verified"},{"id":"knight-divine-armor-51","cls":"knight","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",0,768,96,96],"binding":"verified"},{"id":"witch-divine-armor-12-1","cls":"witch","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",192,768,96,96],"binding":"verified"},{"id":"witch-divine-armor-12-2","cls":"witch","slot":"armor","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",288,768,96,96],"binding":"verified"},{"id":"knight-divine-boots-65","cls":"knight","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",384,864,96,96],"binding":"verified"},{"id":"knight-divine-boots-61","cls":"knight","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",0,864,96,96],"binding":"verified"},{"id":"witch-divine-boots-13-1","cls":"witch","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1344,768,96,96],"binding":"verified"},{"id":"witch-divine-boots-13-2","cls":"witch","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",0,864,96,96],"binding":"verified"},{"id":"knight-divine-boots-52","cls":"knight","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1056,768,96,96],"binding":"verified"},{"id":"knight-divine-boots-64","cls":"knight","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",288,864,96,96],"binding":"verified"},{"id":"knight-divine-boots-62","cls":"knight","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",96,864,96,96],"binding":"verified"},{"id":"witch-divine-boots-11-1","cls":"witch","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",960,768,96,96],"binding":"verified"},{"id":"witch-divine-boots-11-2","cls":"witch","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1056,768,96,96],"binding":"verified"},{"id":"knight-divine-boots-54","cls":"knight","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1248,768,96,96],"binding":"verified"},{"id":"knight-divine-boots-53","cls":"knight","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1152,768,96,96],"binding":"verified"},{"id":"knight-divine-boots-55","cls":"knight","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1344,768,96,96],"binding":"verified"},{"id":"witch-divine-boots-14-1","cls":"witch","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",96,864,96,96],"binding":"verified"},{"id":"witch-divine-boots-14-2","cls":"witch","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",192,864,96,96],"binding":"verified"},{"id":"witch-divine-boots-15-1","cls":"witch","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",288,864,96,96],"binding":"verified"},{"id":"witch-divine-boots-15-2","cls":"witch","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",384,864,96,96],"binding":"verified"},{"id":"knight-divine-boots-63","cls":"knight","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",192,864,96,96],"binding":"verified"},{"id":"knight-divine-boots-51","cls":"knight","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",960,768,96,96],"binding":"verified"},{"id":"witch-divine-boots-12-1","cls":"witch","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1152,768,96,96],"binding":"verified"},{"id":"witch-divine-boots-12-2","cls":"witch","slot":"boots","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1248,768,96,96],"binding":"verified"},{"id":"knight-divine-gloves-65","cls":"knight","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1344,864,96,96],"binding":"verified"},{"id":"knight-divine-gloves-61","cls":"knight","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",960,864,96,96],"binding":"verified"},{"id":"witch-divine-gloves-13-1","cls":"witch","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",864,864,96,96],"binding":"verified"},{"id":"witch-divine-gloves-13-2","cls":"witch","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",960,864,96,96],"binding":"verified"},{"id":"knight-divine-gloves-52","cls":"knight","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",576,864,96,96],"binding":"verified"},{"id":"knight-divine-gloves-64","cls":"knight","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1248,864,96,96],"binding":"verified"},{"id":"knight-divine-gloves-62","cls":"knight","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1056,864,96,96],"binding":"verified"},{"id":"witch-divine-gloves-11-1","cls":"witch","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",480,864,96,96],"binding":"verified"},{"id":"witch-divine-gloves-11-2","cls":"witch","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",576,864,96,96],"binding":"verified"},{"id":"knight-divine-gloves-54","cls":"knight","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",768,864,96,96],"binding":"verified"},{"id":"knight-divine-gloves-53","cls":"knight","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",672,864,96,96],"binding":"verified"},{"id":"knight-divine-gloves-55","cls":"knight","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",864,864,96,96],"binding":"verified"},{"id":"witch-divine-gloves-14-1","cls":"witch","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1056,864,96,96],"binding":"verified"},{"id":"witch-divine-gloves-14-2","cls":"witch","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1152,864,96,96],"binding":"verified"},{"id":"witch-divine-gloves-15-1","cls":"witch","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1248,864,96,96],"binding":"verified"},{"id":"witch-divine-gloves-15-2","cls":"witch","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1344,864,96,96],"binding":"verified"},{"id":"knight-divine-gloves-63","cls":"knight","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1152,864,96,96],"binding":"verified"},{"id":"knight-divine-gloves-51","cls":"knight","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",480,864,96,96],"binding":"verified"},{"id":"witch-divine-gloves-12-1","cls":"witch","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",672,864,96,96],"binding":"verified"},{"id":"witch-divine-gloves-12-2","cls":"witch","slot":"gloves","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",768,864,96,96],"binding":"verified"},{"id":"knight-divine-helm-65","cls":"knight","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",384,672,96,96],"binding":"verified"},{"id":"knight-divine-helm-61","cls":"knight","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",0,672,96,96],"binding":"verified"},{"id":"witch-divine-helm-13-1","cls":"witch","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1344,576,96,96],"binding":"verified"},{"id":"witch-divine-helm-13-2","cls":"witch","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",0,672,96,96],"binding":"verified"},{"id":"knight-divine-helm-52","cls":"knight","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1056,576,96,96],"binding":"verified"},{"id":"knight-divine-helm-64","cls":"knight","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",288,672,96,96],"binding":"verified"},{"id":"knight-divine-helm-62","cls":"knight","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",96,672,96,96],"binding":"verified"},{"id":"witch-divine-helm-11-1","cls":"witch","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",960,576,96,96],"binding":"verified"},{"id":"witch-divine-helm-11-2","cls":"witch","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1056,576,96,96],"binding":"verified"},{"id":"knight-divine-helm-54","cls":"knight","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1248,576,96,96],"binding":"verified"},{"id":"knight-divine-helm-53","cls":"knight","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1152,576,96,96],"binding":"verified"},{"id":"knight-divine-helm-55","cls":"knight","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1344,576,96,96],"binding":"verified"},{"id":"witch-divine-helm-14-1","cls":"witch","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",96,672,96,96],"binding":"verified"},{"id":"witch-divine-helm-14-2","cls":"witch","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",192,672,96,96],"binding":"verified"},{"id":"witch-divine-helm-15-1","cls":"witch","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",288,672,96,96],"binding":"verified"},{"id":"witch-divine-helm-15-2","cls":"witch","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",384,672,96,96],"binding":"verified"},{"id":"knight-divine-helm-63","cls":"knight","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",192,672,96,96],"binding":"verified"},{"id":"knight-divine-helm-51","cls":"knight","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-knight-prestige.webp",960,576,96,96],"binding":"verified"},{"id":"witch-divine-helm-12-1","cls":"witch","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1152,576,96,96],"binding":"verified"},{"id":"witch-divine-helm-12-2","cls":"witch","slot":"helm","nativeRar":6,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1248,576,96,96],"binding":"verified"},{"id":"witch-mythic-armor-06-1","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",480,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-06-2","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",576,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-31","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",480,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-44","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1248,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-13","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1152,192,96,96],"binding":"verified"},{"id":"knight-mythic-armor-43","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1152,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-10-1","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1248,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-10-2","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1344,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-22","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",96,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-24","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",288,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-23","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",192,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-04-1","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",96,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-04-2","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",192,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-21","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",0,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-11","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",960,192,96,96],"binding":"verified"},{"id":"knight-mythic-armor-14","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1248,192,96,96],"binding":"verified"},{"id":"witch-mythic-armor-02-1","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1152,192,96,96],"binding":"verified"},{"id":"witch-mythic-armor-02-2","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1248,192,96,96],"binding":"verified"},{"id":"knight-mythic-armor-41","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",960,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-35","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",864,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-15","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1344,192,96,96],"binding":"verified"},{"id":"witch-mythic-armor-03-1","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1344,192,96,96],"binding":"verified"},{"id":"witch-mythic-armor-03-2","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",0,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-08-1","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",864,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-08-2","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",960,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-32","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",576,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-07-1","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",672,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-07-2","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",768,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-12","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1056,192,96,96],"binding":"verified"},{"id":"knight-mythic-armor-45","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1344,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-42","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1056,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-33","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",672,288,96,96],"binding":"verified"},{"id":"knight-mythic-armor-34","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",768,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-09-1","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1056,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-09-2","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1152,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-01-1","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",960,192,96,96],"binding":"verified"},{"id":"witch-mythic-armor-01-2","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1056,192,96,96],"binding":"verified"},{"id":"knight-mythic-armor-25","cls":"knight","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",384,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-05-1","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",288,288,96,96],"binding":"verified"},{"id":"witch-mythic-armor-05-2","cls":"witch","slot":"armor","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",384,288,96,96],"binding":"verified"},{"id":"witch-mythic-boots-06-1","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",960,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-06-2","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1056,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-31","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",960,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-44","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",288,480,96,96],"binding":"verified"},{"id":"knight-mythic-boots-13","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",192,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-43","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",192,480,96,96],"binding":"verified"},{"id":"witch-mythic-boots-10-1","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",288,480,96,96],"binding":"verified"},{"id":"witch-mythic-boots-10-2","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",384,480,96,96],"binding":"verified"},{"id":"knight-mythic-boots-22","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",576,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-24","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",768,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-23","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",672,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-04-1","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",576,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-04-2","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",672,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-21","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",480,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-11","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",0,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-14","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",288,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-02-1","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",192,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-02-2","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",288,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-41","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",0,480,96,96],"binding":"verified"},{"id":"knight-mythic-boots-35","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1344,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-15","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",384,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-03-1","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",384,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-03-2","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",480,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-08-1","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1344,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-08-2","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",0,480,96,96],"binding":"verified"},{"id":"knight-mythic-boots-32","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1056,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-07-1","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1152,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-07-2","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1248,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-12","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",96,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-45","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",384,480,96,96],"binding":"verified"},{"id":"knight-mythic-boots-42","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",96,480,96,96],"binding":"verified"},{"id":"knight-mythic-boots-33","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1152,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-34","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1248,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-09-1","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",96,480,96,96],"binding":"verified"},{"id":"witch-mythic-boots-09-2","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",192,480,96,96],"binding":"verified"},{"id":"witch-mythic-boots-01-1","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",0,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-01-2","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",96,384,96,96],"binding":"verified"},{"id":"knight-mythic-boots-25","cls":"knight","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",864,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-05-1","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",768,384,96,96],"binding":"verified"},{"id":"witch-mythic-boots-05-2","cls":"witch","slot":"boots","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",864,384,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-06-1","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",0,576,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-06-2","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",96,576,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-31","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",0,576,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-44","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",768,576,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-13","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",672,480,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-43","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",672,576,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-10-1","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",768,576,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-10-2","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",864,576,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-22","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1056,480,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-24","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1248,480,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-23","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1152,480,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-04-1","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1056,480,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-04-2","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1152,480,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-21","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",960,480,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-11","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",480,480,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-14","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",768,480,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-02-1","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",672,480,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-02-2","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",768,480,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-41","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",480,576,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-35","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",384,576,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-15","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",864,480,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-03-1","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",864,480,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-03-2","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",960,480,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-08-1","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",384,576,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-08-2","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",480,576,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-32","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",96,576,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-07-1","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",192,576,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-07-2","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",288,576,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-12","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",576,480,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-45","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",864,576,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-42","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",576,576,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-33","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",192,576,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-34","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",288,576,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-09-1","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",576,576,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-09-2","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",672,576,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-01-1","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",480,480,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-01-2","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",576,480,96,96],"binding":"verified"},{"id":"knight-mythic-gloves-25","cls":"knight","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1344,480,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-05-1","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1248,480,96,96],"binding":"verified"},{"id":"witch-mythic-gloves-05-2","cls":"witch","slot":"gloves","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1344,480,96,96],"binding":"verified"},{"id":"witch-mythic-helm-06-1","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",960,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-06-2","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1056,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-31","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",960,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-44","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",288,96,96,96],"binding":"verified"},{"id":"knight-mythic-helm-13","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",192,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-43","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",192,96,96,96],"binding":"verified"},{"id":"witch-mythic-helm-10-1","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",288,96,96,96],"binding":"verified"},{"id":"witch-mythic-helm-10-2","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",384,96,96,96],"binding":"verified"},{"id":"knight-mythic-helm-22","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",576,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-24","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",768,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-23","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",672,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-04-1","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",576,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-04-2","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",672,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-21","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",480,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-11","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",0,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-14","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",288,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-02-1","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",192,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-02-2","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",288,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-41","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",0,96,96,96],"binding":"verified"},{"id":"knight-mythic-helm-35","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1344,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-15","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",384,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-03-1","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",384,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-03-2","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",480,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-08-1","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1344,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-08-2","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",0,96,96,96],"binding":"verified"},{"id":"knight-mythic-helm-32","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1056,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-07-1","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1152,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-07-2","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",1248,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-12","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",96,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-45","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",384,96,96,96],"binding":"verified"},{"id":"knight-mythic-helm-42","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",96,96,96,96],"binding":"verified"},{"id":"knight-mythic-helm-33","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1152,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-34","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",1248,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-09-1","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",96,96,96,96],"binding":"verified"},{"id":"witch-mythic-helm-09-2","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",192,96,96,96],"binding":"verified"},{"id":"witch-mythic-helm-01-1","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",0,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-01-2","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",96,0,96,96],"binding":"verified"},{"id":"knight-mythic-helm-25","cls":"knight","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-knight-prestige.webp",864,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-05-1","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",768,0,96,96],"binding":"verified"},{"id":"witch-mythic-helm-05-2","cls":"witch","slot":"helm","nativeRar":5,"icon":["assets/ashcatalog/icons-witch-prestige.webp",864,0,96,96],"binding":"verified"},{"id":"witch-folio-armor-31","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",960,384,96,96],"binding":"verified"},{"id":"knight-folio-armor-22","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",576,384,96,96],"binding":"verified"},{"id":"witch-folio-armor-14","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",288,384,96,96],"binding":"verified"},{"id":"witch-folio-armor-55","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",864,480,96,96],"binding":"verified"},{"id":"witch-folio-armor-15","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",384,384,96,96],"binding":"verified"},{"id":"witch-folio-armor-33","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",1152,384,96,96],"binding":"verified"},{"id":"witch-folio-armor-13","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",192,384,96,96],"binding":"verified"},{"id":"witch-folio-armor-25","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",864,384,96,96],"binding":"verified"},{"id":"witch-folio-armor-32","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",1056,384,96,96],"binding":"verified"},{"id":"knight-folio-armor-23","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",672,384,96,96],"binding":"verified"},{"id":"witch-folio-armor-51","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",480,480,96,96],"binding":"verified"},{"id":"witch-folio-armor-62","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",1056,480,96,96],"binding":"verified"},{"id":"witch-folio-armor-53","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",672,480,96,96],"binding":"verified"},{"id":"witch-folio-boots-45","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",384,672,96,96],"binding":"verified"},{"id":"witch-folio-boots-61","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",960,672,96,96],"binding":"verified"},{"id":"witch-folio-boots-42","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",96,672,96,96],"binding":"verified"},{"id":"witch-folio-boots-25","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",864,576,96,96],"binding":"verified"},{"id":"witch-folio-boots-32","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",1056,576,96,96],"binding":"verified"},{"id":"witch-folio-boots-41","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",0,672,96,96],"binding":"verified"},{"id":"knight-folio-boots-65","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",1344,672,96,96],"binding":"verified"},{"id":"witch-folio-boots-34","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",1248,576,96,96],"binding":"verified"},{"id":"witch-folio-boots-44","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",288,672,96,96],"binding":"verified"},{"id":"witch-folio-boots-35","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",1344,576,96,96],"binding":"verified"},{"id":"witch-folio-boots-63","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",1152,672,96,96],"binding":"verified"},{"id":"witch-folio-gloves-55","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",864,864,96,96],"binding":"verified"},{"id":"witch-folio-gloves-52","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",576,864,96,96],"binding":"verified"},{"id":"knight-folio-gloves-33","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",1152,768,96,96],"binding":"verified"},{"id":"witch-folio-gloves-42","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",96,864,96,96],"binding":"verified"},{"id":"witch-folio-gloves-54","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",768,864,96,96],"binding":"verified"},{"id":"witch-folio-gloves-25","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",864,768,96,96],"binding":"verified"},{"id":"witch-folio-gloves-51","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",480,864,96,96],"binding":"verified"},{"id":"knight-folio-gloves-65","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",1344,864,96,96],"binding":"verified"},{"id":"knight-folio-gloves-64","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",1248,864,96,96],"binding":"verified"},{"id":"witch-folio-gloves-24","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",768,768,96,96],"binding":"verified"},{"id":"witch-folio-gloves-35","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",1344,768,96,96],"binding":"verified"},{"id":"witch-folio-gloves-53","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",672,864,96,96],"binding":"verified"},{"id":"knight-folio-gloves-55","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",864,864,96,96],"binding":"verified"},{"id":"witch-folio-helm-31","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",960,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-54","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",768,96,96,96],"binding":"verified"},{"id":"knight-folio-helm-35","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",1344,0,96,96],"binding":"verified"},{"id":"witch-folio-helm-55","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",864,96,96,96],"binding":"verified"},{"id":"witch-folio-helm-52","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",576,96,96,96],"binding":"verified"},{"id":"witch-folio-helm-45","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",384,96,96,96],"binding":"verified"},{"id":"knight-folio-helm-34","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",1248,0,96,96],"binding":"verified"},{"id":"witch-folio-helm-33","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",1152,0,96,96],"binding":"verified"},{"id":"witch-folio-helm-25","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",864,0,96,96],"binding":"verified"},{"id":"witch-folio-helm-32","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",1056,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-25","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",864,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-65","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",1344,96,96,96],"binding":"verified"},{"id":"witch-folio-helm-34","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",1248,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-64","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",1248,96,96,96],"binding":"verified"},{"id":"knight-folio-helm-63","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-folios.webp",1152,96,96,96],"binding":"verified"},{"id":"witch-folio-helm-24","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-folios.webp",768,0,96,96],"binding":"verified"},{"id":"knight-armor-45","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",384,480,96,96],"binding":"verified"},{"id":"knight-armor-65","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",1344,480,96,96],"binding":"verified"},{"id":"knight-armor-15","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",384,384,96,96],"binding":"verified"},{"id":"knight-armor-33","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",1152,384,96,96],"binding":"verified"},{"id":"knight-armor-23","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",672,384,96,96],"binding":"verified"},{"id":"witch-armor-13","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-first.webp",192,192,96,96],"binding":"verified"},{"id":"knight-armor-22","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",576,384,96,96],"binding":"verified"},{"id":"knight-armor-64","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",1248,480,96,96],"binding":"verified"},{"id":"knight-boots-33","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",1152,576,96,96],"binding":"verified"},{"id":"knight-boots-55","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",864,672,96,96],"binding":"verified"},{"id":"knight-boots-54","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",768,672,96,96],"binding":"verified"},{"id":"knight-boots-43","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",192,672,96,96],"binding":"verified"},{"id":"witch-gloves-13","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-first.webp",192,768,96,96],"binding":"verified"},{"id":"knight-gloves-54","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",768,864,96,96],"binding":"verified"},{"id":"knight-helm-33","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",1152,0,96,96],"binding":"verified"},{"id":"knight-helm-55","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",864,96,96,96],"binding":"verified"},{"id":"knight-helm-54","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",768,96,96,96],"binding":"verified"},{"id":"knight-helm-43","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",192,96,96,96],"binding":"verified"},{"id":"knight-helm-14","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",288,0,96,96],"binding":"verified"},{"id":"knight-helm-13","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",192,0,96,96],"binding":"verified"},{"id":"knight-weapon-45","cls":"knight","slot":"weapon","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",384,288,96,96],"binding":"verified","weaponType":"sword"},{"id":"knight-weapon-15","cls":"knight","slot":"weapon","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",384,192,96,96],"binding":"verified","weaponType":"great"},{"id":"witch-weapon-15","cls":"witch","slot":"weapon","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-first.webp",384,384,96,96],"binding":"verified","weaponType":"staff"},{"id":"knight-weapon-33","cls":"knight","slot":"weapon","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",1152,192,96,96],"binding":"verified","weaponType":"mace"},{"id":"knight-weapon-44","cls":"knight","slot":"weapon","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-first.webp",288,288,96,96],"binding":"verified","weaponType":"sword"},{"id":"knight-relic-armor-52","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",576,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-62","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",1056,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-09-2","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",960,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-09-3","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",1056,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-25","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",864,384,96,96],"binding":"verified"},{"id":"knight-relic-armor-33","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",1152,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-08-3","cls":"witch","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",768,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-23","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",672,384,96,96],"binding":"verified"},{"id":"knight-relic-armor-24","cls":"knight","slot":"armor","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",768,384,96,96],"binding":"verified"},{"id":"knight-relic-boots-34","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",1248,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-04-1","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",864,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-09-3","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",1056,672,96,96],"binding":"verified"},{"id":"witch-relic-boots-09-1","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",864,672,96,96],"binding":"verified"},{"id":"knight-relic-boots-61","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",960,672,96,96],"binding":"verified"},{"id":"knight-relic-boots-44","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",288,672,96,96],"binding":"verified"},{"id":"knight-relic-boots-33","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",1152,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-08-1","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",576,672,96,96],"binding":"verified"},{"id":"witch-relic-boots-10-2","cls":"witch","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",1248,672,96,96],"binding":"verified"},{"id":"knight-relic-boots-23","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",672,576,96,96],"binding":"verified"},{"id":"knight-relic-boots-64","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",1248,672,96,96],"binding":"verified"},{"id":"knight-relic-boots-53","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",672,672,96,96],"binding":"verified"},{"id":"knight-relic-boots-65","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",1344,672,96,96],"binding":"verified"},{"id":"knight-relic-boots-24","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",768,576,96,96],"binding":"verified"},{"id":"knight-relic-boots-45","cls":"knight","slot":"boots","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",384,672,96,96],"binding":"verified"},{"id":"knight-relic-gloves-31","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",960,768,96,96],"binding":"verified"},{"id":"knight-relic-gloves-32","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",1056,768,96,96],"binding":"verified"},{"id":"knight-relic-gloves-52","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",576,864,96,96],"binding":"verified"},{"id":"knight-relic-gloves-62","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",1056,864,96,96],"binding":"verified"},{"id":"witch-relic-gloves-09-2","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",960,864,96,96],"binding":"verified"},{"id":"knight-relic-gloves-63","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",1152,864,96,96],"binding":"verified"},{"id":"witch-relic-gloves-05-3","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",1344,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-08-2","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",672,864,96,96],"binding":"verified"},{"id":"witch-relic-gloves-08-3","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",768,864,96,96],"binding":"verified"},{"id":"knight-relic-gloves-35","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",1344,768,96,96],"binding":"verified"},{"id":"knight-relic-gloves-12","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",96,768,96,96],"binding":"verified"},{"id":"knight-relic-gloves-54","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",768,864,96,96],"binding":"verified"},{"id":"knight-relic-gloves-65","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",1344,864,96,96],"binding":"verified"},{"id":"knight-relic-gloves-45","cls":"knight","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",384,864,96,96],"binding":"verified"},{"id":"witch-relic-gloves-03-2","cls":"witch","slot":"gloves","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",672,768,96,96],"binding":"verified"},{"id":"witch-relic-helm-04-3","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",1056,0,96,96],"binding":"verified"},{"id":"witch-relic-helm-09-2","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",960,96,96,96],"binding":"verified"},{"id":"witch-relic-helm-09-1","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",864,96,96,96],"binding":"verified"},{"id":"knight-relic-helm-44","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",288,96,96,96],"binding":"verified"},{"id":"witch-relic-helm-01-3","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",192,0,96,96],"binding":"verified"},{"id":"witch-relic-helm-10-2","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",1248,96,96,96],"binding":"verified"},{"id":"witch-relic-helm-10-1","cls":"witch","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-witch-relics.webp",1152,96,96,96],"binding":"verified"},{"id":"knight-relic-helm-53","cls":"knight","slot":"helm","nativeRar":3,"icon":["assets/ashcatalog/icons-knight-relics.webp",672,96,96,96],"binding":"verified"},{"id":"witch-folio-armor-22","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",576,384,96,96],"binding":"verified"},{"id":"knight-folio-armor-35","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",1344,384,96,96],"binding":"verified"},{"id":"witch-folio-armor-12","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",96,384,96,96],"binding":"verified"},{"id":"witch-folio-armor-23","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",672,384,96,96],"binding":"verified"},{"id":"witch-folio-armor-52","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",576,480,96,96],"binding":"verified"},{"id":"knight-folio-armor-21","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",480,384,96,96],"binding":"verified"},{"id":"witch-folio-armor-54","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",768,480,96,96],"binding":"verified"},{"id":"knight-folio-armor-65","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",1344,480,96,96],"binding":"verified"},{"id":"knight-folio-armor-64","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",1248,480,96,96],"binding":"verified"},{"id":"witch-folio-armor-11","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",0,384,96,96],"binding":"verified"},{"id":"witch-folio-armor-24","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",768,384,96,96],"binding":"verified"},{"id":"knight-folio-armor-55","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",864,480,96,96],"binding":"verified"},{"id":"witch-folio-boots-22","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",576,576,96,96],"binding":"verified"},{"id":"witch-folio-boots-31","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",960,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-54","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",768,672,96,96],"binding":"verified"},{"id":"knight-folio-boots-35","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",1344,576,96,96],"binding":"verified"},{"id":"witch-folio-boots-55","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",864,672,96,96],"binding":"verified"},{"id":"witch-folio-boots-43","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",192,672,96,96],"binding":"verified"},{"id":"witch-folio-boots-12","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",96,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-15","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",384,576,96,96],"binding":"verified"},{"id":"witch-folio-boots-52","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",576,672,96,96],"binding":"verified"},{"id":"knight-folio-boots-44","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",288,672,96,96],"binding":"verified"},{"id":"witch-folio-boots-15","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",384,576,96,96],"binding":"verified"},{"id":"witch-folio-boots-54","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",768,672,96,96],"binding":"verified"},{"id":"witch-folio-boots-33","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",1152,576,96,96],"binding":"verified"},{"id":"witch-folio-boots-51","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",480,672,96,96],"binding":"verified"},{"id":"knight-folio-boots-25","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",864,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-64","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",1248,672,96,96],"binding":"verified"},{"id":"knight-folio-boots-45","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",384,672,96,96],"binding":"verified"},{"id":"witch-folio-boots-24","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",768,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-55","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",864,672,96,96],"binding":"verified"},{"id":"witch-folio-gloves-22","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",576,768,96,96],"binding":"verified"},{"id":"witch-folio-gloves-31","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",960,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-54","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",768,864,96,96],"binding":"verified"},{"id":"knight-folio-gloves-32","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",1056,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-15","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",384,768,96,96],"binding":"verified"},{"id":"witch-folio-gloves-23","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",672,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-44","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",288,864,96,96],"binding":"verified"},{"id":"witch-folio-gloves-21","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",480,768,96,96],"binding":"verified"},{"id":"witch-folio-gloves-33","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",1152,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-14","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",288,768,96,96],"binding":"verified"},{"id":"witch-folio-gloves-32","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",1056,768,96,96],"binding":"verified"},{"id":"witch-folio-gloves-34","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",1248,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-53","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",672,864,96,96],"binding":"verified"},{"id":"knight-folio-gloves-45","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",384,864,96,96],"binding":"verified"},{"id":"witch-folio-helm-22","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",576,0,96,96],"binding":"verified"},{"id":"witch-folio-helm-43","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",192,96,96,96],"binding":"verified"},{"id":"knight-folio-helm-15","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",384,0,96,96],"binding":"verified"},{"id":"witch-folio-helm-23","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",672,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-62","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",1056,96,96,96],"binding":"verified"},{"id":"knight-folio-helm-33","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",1152,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-44","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",288,96,96,96],"binding":"verified"},{"id":"witch-folio-helm-21","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",480,0,96,96],"binding":"verified"},{"id":"witch-folio-helm-42","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",96,96,96,96],"binding":"verified"},{"id":"witch-folio-helm-54","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",768,96,96,96],"binding":"verified"},{"id":"witch-folio-helm-41","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",0,96,96,96],"binding":"verified"},{"id":"knight-folio-helm-23","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",672,0,96,96],"binding":"verified"},{"id":"witch-folio-helm-51","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",480,96,96,96],"binding":"verified"},{"id":"knight-folio-helm-53","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",672,96,96,96],"binding":"verified"},{"id":"witch-folio-helm-44","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-folios.webp",288,96,96,96],"binding":"verified"},{"id":"knight-folio-helm-45","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",384,96,96,96],"binding":"verified"},{"id":"knight-folio-helm-24","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-folios.webp",768,0,96,96],"binding":"verified"},{"id":"witch-armor-44","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",288,288,96,96],"binding":"verified"},{"id":"witch-armor-45","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",384,288,96,96],"binding":"verified"},{"id":"witch-armor-33","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",1152,192,96,96],"binding":"verified"},{"id":"witch-armor-63","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",1152,288,96,96],"binding":"verified"},{"id":"witch-armor-23","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",672,192,96,96],"binding":"verified"},{"id":"witch-armor-15","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",384,192,96,96],"binding":"verified"},{"id":"knight-armor-54","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",768,480,96,96],"binding":"verified"},{"id":"witch-armor-42","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",96,288,96,96],"binding":"verified"},{"id":"knight-armor-21","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",480,384,96,96],"binding":"verified"},{"id":"knight-armor-32","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",1056,384,96,96],"binding":"verified"},{"id":"witch-armor-43","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",192,288,96,96],"binding":"verified"},{"id":"knight-armor-44","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",288,480,96,96],"binding":"verified"},{"id":"knight-armor-14","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",288,384,96,96],"binding":"verified"},{"id":"knight-boots-65","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",1344,672,96,96],"binding":"verified"},{"id":"knight-boots-25","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",864,576,96,96],"binding":"verified"},{"id":"knight-boots-42","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",96,672,96,96],"binding":"verified"},{"id":"knight-boots-53","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",672,672,96,96],"binding":"verified"},{"id":"knight-gloves-24","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",768,768,96,96],"binding":"verified"},{"id":"knight-gloves-45","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",384,864,96,96],"binding":"verified"},{"id":"witch-gloves-11","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",0,768,96,96],"binding":"verified"},{"id":"witch-gloves-15","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",384,768,96,96],"binding":"verified"},{"id":"witch-gloves-12","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",96,768,96,96],"binding":"verified"},{"id":"knight-gloves-55","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",864,864,96,96],"binding":"verified"},{"id":"knight-gloves-23","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",672,768,96,96],"binding":"verified"},{"id":"knight-gloves-35","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",1344,768,96,96],"binding":"verified"},{"id":"knight-gloves-25","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",864,768,96,96],"binding":"verified"},{"id":"knight-gloves-52","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",576,864,96,96],"binding":"verified"},{"id":"witch-gloves-14","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",288,768,96,96],"binding":"verified"},{"id":"knight-gloves-53","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",672,864,96,96],"binding":"verified"},{"id":"witch-helm-15","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",384,0,96,96],"binding":"verified"},{"id":"knight-helm-63","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",1152,96,96,96],"binding":"verified"},{"id":"knight-helm-53","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",672,96,96,96],"binding":"verified"},{"id":"witch-weapon-11","cls":"witch","slot":"weapon","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",0,384,96,96],"binding":"verified","weaponType":"staff"},{"id":"knight-weapon-31","cls":"knight","slot":"weapon","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",960,192,96,96],"binding":"verified","weaponType":"mace"},{"id":"witch-weapon-12","cls":"witch","slot":"weapon","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",96,384,96,96],"binding":"verified","weaponType":"staff"},{"id":"witch-weapon-13","cls":"witch","slot":"weapon","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",192,384,96,96],"binding":"verified","weaponType":"staff"},{"id":"knight-weapon-43","cls":"knight","slot":"weapon","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",192,288,96,96],"binding":"verified","weaponType":"sword"},{"id":"knight-weapon-32","cls":"knight","slot":"weapon","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",1056,192,96,96],"binding":"verified","weaponType":"mace"},{"id":"witch-weapon-14","cls":"witch","slot":"weapon","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-first.webp",288,384,96,96],"binding":"verified","weaponType":"staff"},{"id":"knight-weapon-42","cls":"knight","slot":"weapon","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",96,288,96,96],"binding":"verified","weaponType":"sword"},{"id":"knight-weapon-14","cls":"knight","slot":"weapon","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",288,192,96,96],"binding":"verified","weaponType":"great"},{"id":"knight-weapon-13","cls":"knight","slot":"weapon","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-first.webp",192,192,96,96],"binding":"verified","weaponType":"great"},{"id":"knight-relic-armor-21","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",480,384,96,96],"binding":"verified"},{"id":"knight-relic-armor-44","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",288,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-63","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",1152,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-01-2","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",96,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-01-3","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",192,384,96,96],"binding":"verified"},{"id":"knight-relic-armor-22","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",576,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-08-2","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",672,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-14","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",288,384,96,96],"binding":"verified"},{"id":"knight-relic-armor-64","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",1248,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-11","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",0,384,96,96],"binding":"verified"},{"id":"knight-relic-armor-65","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",1344,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-45","cls":"knight","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",384,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-03-3","cls":"witch","slot":"armor","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",768,384,96,96],"binding":"verified"},{"id":"knight-relic-boots-31","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",960,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-02-3","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",480,576,96,96],"binding":"verified"},{"id":"knight-relic-boots-41","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",0,672,96,96],"binding":"verified"},{"id":"witch-relic-boots-09-2","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",960,672,96,96],"binding":"verified"},{"id":"knight-relic-boots-63","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",1152,672,96,96],"binding":"verified"},{"id":"witch-relic-boots-01-2","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",96,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-01-3","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",192,576,96,96],"binding":"verified"},{"id":"knight-relic-boots-22","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",576,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-05-2","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",1248,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-05-3","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",1344,576,96,96],"binding":"verified"},{"id":"knight-relic-boots-15","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",384,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-10-1","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",1152,672,96,96],"binding":"verified"},{"id":"knight-relic-boots-54","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",768,672,96,96],"binding":"verified"},{"id":"knight-relic-boots-13","cls":"knight","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",192,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-06-3","cls":"witch","slot":"boots","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",192,672,96,96],"binding":"verified"},{"id":"witch-relic-gloves-02-2","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",384,768,96,96],"binding":"verified"},{"id":"knight-relic-gloves-41","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",0,864,96,96],"binding":"verified"},{"id":"knight-relic-gloves-55","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",864,864,96,96],"binding":"verified"},{"id":"witch-relic-gloves-04-2","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",960,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-04-3","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",1056,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-09-3","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",1056,864,96,96],"binding":"verified"},{"id":"knight-relic-gloves-61","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",960,864,96,96],"binding":"verified"},{"id":"witch-relic-gloves-01-2","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",96,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-01-1","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",0,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-08-1","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",576,864,96,96],"binding":"verified"},{"id":"witch-relic-gloves-10-2","cls":"witch","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",1248,864,96,96],"binding":"verified"},{"id":"knight-relic-gloves-13","cls":"knight","slot":"gloves","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",192,768,96,96],"binding":"verified"},{"id":"knight-relic-helm-21","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",480,0,96,96],"binding":"verified"},{"id":"knight-relic-helm-62","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",1056,96,96,96],"binding":"verified"},{"id":"witch-relic-helm-04-2","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",960,0,96,96],"binding":"verified"},{"id":"witch-relic-helm-04-1","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",864,0,96,96],"binding":"verified"},{"id":"knight-relic-helm-63","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",1152,96,96,96],"binding":"verified"},{"id":"knight-relic-helm-25","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",864,0,96,96],"binding":"verified"},{"id":"witch-relic-helm-01-2","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",96,0,96,96],"binding":"verified"},{"id":"witch-relic-helm-01-1","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",0,0,96,96],"binding":"verified"},{"id":"knight-relic-helm-15","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",384,0,96,96],"binding":"verified"},{"id":"knight-relic-helm-23","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",672,0,96,96],"binding":"verified"},{"id":"witch-relic-helm-07-2","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",384,96,96,96],"binding":"verified"},{"id":"witch-relic-helm-07-3","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",480,96,96,96],"binding":"verified"},{"id":"knight-relic-helm-11","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",0,0,96,96],"binding":"verified"},{"id":"knight-relic-helm-65","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",1344,96,96,96],"binding":"verified"},{"id":"knight-relic-helm-45","cls":"knight","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-knight-relics.webp",384,96,96,96],"binding":"verified"},{"id":"witch-relic-helm-03-2","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",672,0,96,96],"binding":"verified"},{"id":"witch-relic-helm-03-3","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",768,0,96,96],"binding":"verified"},{"id":"witch-relic-helm-03-1","cls":"witch","slot":"helm","nativeRar":2,"icon":["assets/ashcatalog/icons-witch-relics.webp",576,0,96,96],"binding":"verified"},{"id":"knight-folio-armor-54","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",768,480,96,96],"binding":"verified"},{"id":"knight-folio-armor-15","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",384,384,96,96],"binding":"verified"},{"id":"knight-folio-armor-33","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",1152,384,96,96],"binding":"verified"},{"id":"knight-folio-armor-44","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",288,480,96,96],"binding":"verified"},{"id":"knight-folio-armor-34","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",1248,384,96,96],"binding":"verified"},{"id":"witch-folio-armor-21","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",480,384,96,96],"binding":"verified"},{"id":"knight-folio-armor-14","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",288,384,96,96],"binding":"verified"},{"id":"knight-folio-armor-53","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",672,480,96,96],"binding":"verified"},{"id":"knight-folio-armor-45","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",384,480,96,96],"binding":"verified"},{"id":"knight-folio-armor-63","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",1152,480,96,96],"binding":"verified"},{"id":"witch-folio-boots-14","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",288,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-43","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",192,672,96,96],"binding":"verified"},{"id":"witch-folio-boots-23","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",672,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-13","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",192,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-62","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",1056,672,96,96],"binding":"verified"},{"id":"knight-folio-boots-33","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",1152,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-34","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",1248,576,96,96],"binding":"verified"},{"id":"witch-folio-boots-21","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",480,576,96,96],"binding":"verified"},{"id":"witch-folio-boots-13","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",192,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-14","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",288,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-23","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",672,576,96,96],"binding":"verified"},{"id":"witch-folio-boots-11","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",0,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-63","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",1152,672,96,96],"binding":"verified"},{"id":"witch-folio-boots-53","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",672,672,96,96],"binding":"verified"},{"id":"knight-folio-boots-24","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",768,576,96,96],"binding":"verified"},{"id":"knight-folio-gloves-12","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",96,768,96,96],"binding":"verified"},{"id":"witch-folio-gloves-14","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",288,768,96,96],"binding":"verified"},{"id":"witch-folio-gloves-12","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",96,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-43","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",192,864,96,96],"binding":"verified"},{"id":"knight-folio-gloves-13","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",192,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-62","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",1056,864,96,96],"binding":"verified"},{"id":"witch-folio-gloves-15","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",384,768,96,96],"binding":"verified"},{"id":"witch-folio-gloves-13","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",192,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-31","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",960,768,96,96],"binding":"verified"},{"id":"witch-folio-gloves-11","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",0,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-63","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",1152,864,96,96],"binding":"verified"},{"id":"knight-folio-gloves-52","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",576,864,96,96],"binding":"verified"},{"id":"knight-folio-helm-22","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",576,0,96,96],"binding":"verified"},{"id":"witch-folio-helm-14","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",288,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-61","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",960,96,96,96],"binding":"verified"},{"id":"knight-folio-helm-32","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",1056,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-43","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",192,96,96,96],"binding":"verified"},{"id":"witch-folio-helm-15","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",384,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-14","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",288,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-31","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",960,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-52","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-folios.webp",576,96,96,96],"binding":"verified"},{"id":"witch-folio-helm-53","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-folios.webp",672,96,96,96],"binding":"verified"},{"id":"knight-armor-31","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",960,384,96,96],"binding":"verified"},{"id":"witch-armor-41","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",0,288,96,96],"binding":"verified"},{"id":"witch-armor-65","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",1344,288,96,96],"binding":"verified"},{"id":"witch-armor-12","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",96,192,96,96],"binding":"verified"},{"id":"witch-armor-25","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",864,192,96,96],"binding":"verified"},{"id":"witch-armor-22","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",576,192,96,96],"binding":"verified"},{"id":"knight-armor-63","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",1152,480,96,96],"binding":"verified"},{"id":"witch-armor-55","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",864,288,96,96],"binding":"verified"},{"id":"knight-armor-43","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",192,480,96,96],"binding":"verified"},{"id":"witch-armor-53","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",672,288,96,96],"binding":"verified"},{"id":"witch-armor-35","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",1344,192,96,96],"binding":"verified"},{"id":"witch-armor-14","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",288,192,96,96],"binding":"verified"},{"id":"knight-armor-53","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",672,480,96,96],"binding":"verified"},{"id":"witch-boots-11","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",0,576,96,96],"binding":"verified"},{"id":"knight-boots-51","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",480,672,96,96],"binding":"verified"},{"id":"witch-boots-45","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",384,672,96,96],"binding":"verified"},{"id":"knight-boots-15","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",384,576,96,96],"binding":"verified"},{"id":"witch-boots-15","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",384,576,96,96],"binding":"verified"},{"id":"witch-boots-12","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",96,576,96,96],"binding":"verified"},{"id":"witch-boots-25","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",864,576,96,96],"binding":"verified"},{"id":"knight-boots-63","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",1152,672,96,96],"binding":"verified"},{"id":"witch-boots-13","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",192,576,96,96],"binding":"verified"},{"id":"witch-boots-34","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",1248,576,96,96],"binding":"verified"},{"id":"knight-boots-32","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",1056,576,96,96],"binding":"verified"},{"id":"knight-boots-64","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",1248,672,96,96],"binding":"verified"},{"id":"knight-boots-41","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",0,672,96,96],"binding":"verified"},{"id":"knight-boots-52","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",576,672,96,96],"binding":"verified"},{"id":"witch-boots-35","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",1344,576,96,96],"binding":"verified"},{"id":"witch-boots-14","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",288,576,96,96],"binding":"verified"},{"id":"knight-gloves-34","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",1248,768,96,96],"binding":"verified"},{"id":"witch-gloves-45","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",384,864,96,96],"binding":"verified"},{"id":"knight-gloves-33","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",1152,768,96,96],"binding":"verified"},{"id":"knight-gloves-22","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",576,768,96,96],"binding":"verified"},{"id":"witch-gloves-42","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",96,864,96,96],"binding":"verified"},{"id":"knight-gloves-43","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",192,864,96,96],"binding":"verified"},{"id":"knight-gloves-32","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",1056,768,96,96],"binding":"verified"},{"id":"witch-gloves-43","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",192,864,96,96],"binding":"verified"},{"id":"knight-gloves-42","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",96,864,96,96],"binding":"verified"},{"id":"knight-gloves-44","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",288,864,96,96],"binding":"verified"},{"id":"witch-helm-11","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",0,0,96,96],"binding":"verified"},{"id":"witch-helm-64","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",1248,96,96,96],"binding":"verified"},{"id":"witch-helm-45","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",384,96,96,96],"binding":"verified"},{"id":"witch-helm-63","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",1152,96,96,96],"binding":"verified"},{"id":"witch-helm-65","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",1344,96,96,96],"binding":"verified"},{"id":"witch-helm-12","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",96,0,96,96],"binding":"verified"},{"id":"witch-helm-62","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",1056,96,96,96],"binding":"verified"},{"id":"witch-helm-13","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",192,0,96,96],"binding":"verified"},{"id":"witch-helm-42","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",96,96,96,96],"binding":"verified"},{"id":"knight-helm-32","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",1056,0,96,96],"binding":"verified"},{"id":"knight-helm-52","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",576,96,96,96],"binding":"verified"},{"id":"witch-helm-14","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",288,0,96,96],"binding":"verified"},{"id":"knight-helm-42","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",96,96,96,96],"binding":"verified"},{"id":"knight-helm-12","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",96,0,96,96],"binding":"verified"},{"id":"witch-weapon-44","cls":"witch","slot":"weapon","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",288,480,96,96],"binding":"verified","weaponType":"staff"},{"id":"knight-weapon-51","cls":"knight","slot":"weapon","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",480,288,96,96],"binding":"verified","weaponType":"mace"},{"id":"witch-weapon-45","cls":"witch","slot":"weapon","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",384,480,96,96],"binding":"verified","weaponType":"staff"},{"id":"knight-weapon-55","cls":"knight","slot":"weapon","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",864,288,96,96],"binding":"verified","weaponType":"mace"},{"id":"knight-weapon-54","cls":"knight","slot":"weapon","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",768,288,96,96],"binding":"verified","weaponType":"mace"},{"id":"witch-weapon-42","cls":"witch","slot":"weapon","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",96,480,96,96],"binding":"verified","weaponType":"staff"},{"id":"knight-weapon-41","cls":"knight","slot":"weapon","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",0,288,96,96],"binding":"verified","weaponType":"sword"},{"id":"knight-weapon-52","cls":"knight","slot":"weapon","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",576,288,96,96],"binding":"verified","weaponType":"mace"},{"id":"witch-weapon-43","cls":"witch","slot":"weapon","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-first.webp",192,480,96,96],"binding":"verified","weaponType":"staff"},{"id":"knight-weapon-12","cls":"knight","slot":"weapon","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-first.webp",96,192,96,96],"binding":"verified","weaponType":"great"},{"id":"knight-relic-armor-51","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",480,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-02-2","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",384,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-02-3","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",480,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-02-1","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",288,384,96,96],"binding":"verified"},{"id":"knight-relic-armor-41","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",0,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-55","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",864,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-04-2","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",960,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-04-3","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",1056,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-04-1","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",864,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-09-1","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",864,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-61","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",960,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-01-1","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",0,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-08-1","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",576,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-15","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",384,384,96,96],"binding":"verified"},{"id":"knight-relic-armor-42","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",96,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-07-2","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",384,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-07-3","cls":"witch","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",480,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-53","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",672,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-13","cls":"knight","slot":"armor","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",192,384,96,96],"binding":"verified"},{"id":"witch-relic-boots-02-2","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",384,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-02-1","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",288,576,96,96],"binding":"verified"},{"id":"knight-relic-boots-25","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",864,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-01-1","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",0,576,96,96],"binding":"verified"},{"id":"knight-relic-boots-43","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",192,672,96,96],"binding":"verified"},{"id":"witch-relic-boots-05-1","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",1152,576,96,96],"binding":"verified"},{"id":"knight-relic-boots-35","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",1344,576,96,96],"binding":"verified"},{"id":"knight-relic-boots-12","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",96,576,96,96],"binding":"verified"},{"id":"knight-relic-boots-42","cls":"knight","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",96,672,96,96],"binding":"verified"},{"id":"witch-relic-boots-06-2","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",96,672,96,96],"binding":"verified"},{"id":"witch-relic-boots-06-1","cls":"witch","slot":"boots","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",0,672,96,96],"binding":"verified"},{"id":"knight-relic-gloves-21","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",480,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-02-3","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",480,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-04-1","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",864,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-09-1","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",864,864,96,96],"binding":"verified"},{"id":"knight-relic-gloves-25","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",864,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-01-3","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",192,768,96,96],"binding":"verified"},{"id":"knight-relic-gloves-33","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",1152,768,96,96],"binding":"verified"},{"id":"knight-relic-gloves-15","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",384,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-10-3","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",1344,864,96,96],"binding":"verified"},{"id":"witch-relic-gloves-10-1","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",1152,864,96,96],"binding":"verified"},{"id":"knight-relic-gloves-42","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",96,864,96,96],"binding":"verified"},{"id":"witch-relic-gloves-07-2","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",384,864,96,96],"binding":"verified"},{"id":"witch-relic-gloves-07-3","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",480,864,96,96],"binding":"verified"},{"id":"knight-relic-gloves-53","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",672,864,96,96],"binding":"verified"},{"id":"knight-relic-gloves-24","cls":"knight","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",768,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-03-3","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",768,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-03-1","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",576,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-06-2","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",96,864,96,96],"binding":"verified"},{"id":"witch-relic-gloves-06-3","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",192,864,96,96],"binding":"verified"},{"id":"witch-relic-gloves-06-1","cls":"witch","slot":"gloves","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",0,864,96,96],"binding":"verified"},{"id":"knight-relic-helm-31","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",960,0,96,96],"binding":"verified"},{"id":"knight-relic-helm-32","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",1056,0,96,96],"binding":"verified"},{"id":"knight-relic-helm-51","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",480,96,96,96],"binding":"verified"},{"id":"witch-relic-helm-02-2","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",384,0,96,96],"binding":"verified"},{"id":"witch-relic-helm-02-3","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",480,0,96,96],"binding":"verified"},{"id":"witch-relic-helm-02-1","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",288,0,96,96],"binding":"verified"},{"id":"knight-relic-helm-34","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",1248,0,96,96],"binding":"verified"},{"id":"knight-relic-helm-41","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",0,96,96,96],"binding":"verified"},{"id":"knight-relic-helm-33","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",1152,0,96,96],"binding":"verified"},{"id":"witch-relic-helm-08-3","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",768,96,96,96],"binding":"verified"},{"id":"knight-relic-helm-35","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",1344,0,96,96],"binding":"verified"},{"id":"knight-relic-helm-14","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",288,0,96,96],"binding":"verified"},{"id":"witch-relic-helm-07-1","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",288,96,96,96],"binding":"verified"},{"id":"knight-relic-helm-13","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",192,0,96,96],"binding":"verified"},{"id":"knight-relic-helm-24","cls":"knight","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-knight-relics.webp",768,0,96,96],"binding":"verified"},{"id":"witch-relic-helm-06-2","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",96,96,96,96],"binding":"verified"},{"id":"witch-relic-helm-06-3","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",192,96,96,96],"binding":"verified"},{"id":"witch-relic-helm-06-1","cls":"witch","slot":"helm","nativeRar":1,"icon":["assets/ashcatalog/icons-witch-relics.webp",0,96,96,96],"binding":"verified"},{"id":"knight-folio-armor-42","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",96,480,96,96],"binding":"verified"},{"id":"knight-folio-armor-12","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",96,384,96,96],"binding":"verified"},{"id":"knight-folio-armor-61","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",960,480,96,96],"binding":"verified"},{"id":"knight-folio-armor-32","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",1056,384,96,96],"binding":"verified"},{"id":"knight-folio-armor-43","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",192,480,96,96],"binding":"verified"},{"id":"knight-folio-armor-41","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",0,480,96,96],"binding":"verified"},{"id":"knight-folio-armor-51","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",480,480,96,96],"binding":"verified"},{"id":"knight-folio-armor-13","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",192,384,96,96],"binding":"verified"},{"id":"knight-folio-armor-62","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",1056,480,96,96],"binding":"verified"},{"id":"knight-folio-armor-31","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",960,384,96,96],"binding":"verified"},{"id":"knight-folio-armor-11","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",0,384,96,96],"binding":"verified"},{"id":"knight-folio-armor-52","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",576,480,96,96],"binding":"verified"},{"id":"knight-folio-boots-22","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",576,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-42","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",96,672,96,96],"binding":"verified"},{"id":"knight-folio-boots-12","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",96,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-61","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",960,672,96,96],"binding":"verified"},{"id":"knight-folio-boots-32","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",1056,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-41","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",0,672,96,96],"binding":"verified"},{"id":"knight-folio-boots-51","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",480,672,96,96],"binding":"verified"},{"id":"knight-folio-boots-21","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",480,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-31","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",960,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-11","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",0,576,96,96],"binding":"verified"},{"id":"knight-folio-boots-53","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",672,672,96,96],"binding":"verified"},{"id":"knight-folio-boots-52","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",576,672,96,96],"binding":"verified"},{"id":"knight-folio-gloves-22","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",576,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-42","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",96,864,96,96],"binding":"verified"},{"id":"knight-folio-gloves-61","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",960,864,96,96],"binding":"verified"},{"id":"knight-folio-gloves-41","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",0,864,96,96],"binding":"verified"},{"id":"knight-folio-gloves-51","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",480,864,96,96],"binding":"verified"},{"id":"knight-folio-gloves-21","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",480,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-23","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",672,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-25","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",864,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-11","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",0,768,96,96],"binding":"verified"},{"id":"knight-folio-gloves-24","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",768,768,96,96],"binding":"verified"},{"id":"knight-folio-helm-42","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",96,96,96,96],"binding":"verified"},{"id":"knight-folio-helm-12","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",96,0,96,96],"binding":"verified"},{"id":"witch-folio-helm-12","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-folios.webp",96,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-41","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",0,96,96,96],"binding":"verified"},{"id":"knight-folio-helm-51","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",480,96,96,96],"binding":"verified"},{"id":"knight-folio-helm-13","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",192,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-21","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",480,0,96,96],"binding":"verified"},{"id":"witch-folio-helm-13","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-folios.webp",192,0,96,96],"binding":"verified"},{"id":"knight-folio-helm-11","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-folios.webp",0,0,96,96],"binding":"verified"},{"id":"witch-folio-helm-11","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-folios.webp",0,0,96,96],"binding":"verified"},{"id":"knight-armor-62","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",1056,480,96,96],"binding":"verified"},{"id":"witch-armor-11","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",0,192,96,96],"binding":"verified"},{"id":"witch-armor-32","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1056,192,96,96],"binding":"verified"},{"id":"witch-armor-51","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",480,288,96,96],"binding":"verified"},{"id":"witch-armor-24","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",768,192,96,96],"binding":"verified"},{"id":"witch-armor-64","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1248,288,96,96],"binding":"verified"},{"id":"knight-armor-11","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",0,384,96,96],"binding":"verified"},{"id":"knight-armor-51","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",480,480,96,96],"binding":"verified"},{"id":"witch-armor-62","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1056,288,96,96],"binding":"verified"},{"id":"witch-armor-52","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",576,288,96,96],"binding":"verified"},{"id":"witch-armor-34","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1248,192,96,96],"binding":"verified"},{"id":"witch-armor-31","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",960,192,96,96],"binding":"verified"},{"id":"knight-armor-41","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",0,480,96,96],"binding":"verified"},{"id":"witch-armor-54","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",768,288,96,96],"binding":"verified"},{"id":"witch-armor-21","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",480,192,96,96],"binding":"verified"},{"id":"knight-armor-52","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",576,480,96,96],"binding":"verified"},{"id":"knight-armor-42","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",96,480,96,96],"binding":"verified"},{"id":"knight-armor-61","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",960,480,96,96],"binding":"verified"},{"id":"knight-armor-12","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",96,384,96,96],"binding":"verified"},{"id":"witch-armor-61","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",960,288,96,96],"binding":"verified"},{"id":"knight-armor-13","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",192,384,96,96],"binding":"verified"},{"id":"witch-boots-44","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",288,672,96,96],"binding":"verified"},{"id":"knight-boots-24","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",768,576,96,96],"binding":"verified"},{"id":"knight-boots-62","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",1056,672,96,96],"binding":"verified"},{"id":"knight-boots-31","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",960,576,96,96],"binding":"verified"},{"id":"witch-boots-32","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1056,576,96,96],"binding":"verified"},{"id":"witch-boots-51","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",480,672,96,96],"binding":"verified"},{"id":"witch-boots-24","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",768,576,96,96],"binding":"verified"},{"id":"witch-boots-64","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1248,672,96,96],"binding":"verified"},{"id":"knight-boots-11","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",0,576,96,96],"binding":"verified"},{"id":"witch-boots-41","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",0,672,96,96],"binding":"verified"},{"id":"witch-boots-33","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1152,576,96,96],"binding":"verified"},{"id":"witch-boots-63","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1152,672,96,96],"binding":"verified"},{"id":"witch-boots-23","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",672,576,96,96],"binding":"verified"},{"id":"witch-boots-65","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1344,672,96,96],"binding":"verified"},{"id":"witch-boots-62","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1056,672,96,96],"binding":"verified"},{"id":"knight-boots-23","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",672,576,96,96],"binding":"verified"},{"id":"witch-boots-22","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",576,576,96,96],"binding":"verified"},{"id":"witch-boots-55","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",864,672,96,96],"binding":"verified"},{"id":"witch-boots-52","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",576,672,96,96],"binding":"verified"},{"id":"knight-boots-22","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",576,576,96,96],"binding":"verified"},{"id":"witch-boots-42","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",96,672,96,96],"binding":"verified"},{"id":"knight-boots-21","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",480,576,96,96],"binding":"verified"},{"id":"witch-boots-31","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",960,576,96,96],"binding":"verified"},{"id":"witch-boots-53","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",672,672,96,96],"binding":"verified"},{"id":"witch-boots-54","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",768,672,96,96],"binding":"verified"},{"id":"witch-boots-21","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",480,576,96,96],"binding":"verified"},{"id":"witch-boots-43","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",192,672,96,96],"binding":"verified"},{"id":"knight-boots-61","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",960,672,96,96],"binding":"verified"},{"id":"knight-boots-14","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",288,576,96,96],"binding":"verified"},{"id":"knight-boots-12","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",96,576,96,96],"binding":"verified"},{"id":"witch-boots-61","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",960,672,96,96],"binding":"verified"},{"id":"knight-boots-13","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",192,576,96,96],"binding":"verified"},{"id":"witch-gloves-44","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",288,864,96,96],"binding":"verified"},{"id":"knight-gloves-62","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",1056,864,96,96],"binding":"verified"},{"id":"knight-gloves-31","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",960,768,96,96],"binding":"verified"},{"id":"witch-gloves-32","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1056,768,96,96],"binding":"verified"},{"id":"witch-gloves-51","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",480,864,96,96],"binding":"verified"},{"id":"witch-gloves-24","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",768,768,96,96],"binding":"verified"},{"id":"witch-gloves-64","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1248,864,96,96],"binding":"verified"},{"id":"knight-gloves-11","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",0,768,96,96],"binding":"verified"},{"id":"witch-gloves-41","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",0,864,96,96],"binding":"verified"},{"id":"knight-gloves-65","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",1344,864,96,96],"binding":"verified"},{"id":"knight-gloves-51","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",480,864,96,96],"binding":"verified"},{"id":"witch-gloves-33","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1152,768,96,96],"binding":"verified"},{"id":"witch-gloves-63","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1152,864,96,96],"binding":"verified"},{"id":"witch-gloves-23","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",672,768,96,96],"binding":"verified"},{"id":"knight-gloves-15","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",384,768,96,96],"binding":"verified"},{"id":"witch-gloves-65","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1344,864,96,96],"binding":"verified"},{"id":"witch-gloves-62","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1056,864,96,96],"binding":"verified"},{"id":"witch-gloves-25","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",864,768,96,96],"binding":"verified"},{"id":"witch-gloves-22","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",576,768,96,96],"binding":"verified"},{"id":"knight-gloves-63","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",1152,864,96,96],"binding":"verified"},{"id":"witch-gloves-55","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",864,864,96,96],"binding":"verified"},{"id":"witch-gloves-52","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",576,864,96,96],"binding":"verified"},{"id":"witch-gloves-34","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1248,768,96,96],"binding":"verified"},{"id":"knight-gloves-21","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",480,768,96,96],"binding":"verified"},{"id":"knight-gloves-64","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",1248,864,96,96],"binding":"verified"},{"id":"witch-gloves-31","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",960,768,96,96],"binding":"verified"},{"id":"witch-gloves-53","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",672,864,96,96],"binding":"verified"},{"id":"knight-gloves-41","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",0,864,96,96],"binding":"verified"},{"id":"witch-gloves-54","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",768,864,96,96],"binding":"verified"},{"id":"witch-gloves-21","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",480,768,96,96],"binding":"verified"},{"id":"witch-gloves-35","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1344,768,96,96],"binding":"verified"},{"id":"knight-gloves-61","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",960,864,96,96],"binding":"verified"},{"id":"knight-gloves-14","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",288,768,96,96],"binding":"verified"},{"id":"knight-gloves-12","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",96,768,96,96],"binding":"verified"},{"id":"witch-gloves-61","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",960,864,96,96],"binding":"verified"},{"id":"knight-gloves-13","cls":"knight","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",192,768,96,96],"binding":"verified"},{"id":"witch-helm-44","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",288,96,96,96],"binding":"verified"},{"id":"knight-helm-62","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",1056,96,96,96],"binding":"verified"},{"id":"knight-helm-31","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",960,0,96,96],"binding":"verified"},{"id":"witch-helm-32","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1056,0,96,96],"binding":"verified"},{"id":"witch-helm-51","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",480,96,96,96],"binding":"verified"},{"id":"witch-helm-24","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",768,0,96,96],"binding":"verified"},{"id":"knight-helm-11","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",0,0,96,96],"binding":"verified"},{"id":"witch-helm-41","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",0,96,96,96],"binding":"verified"},{"id":"knight-helm-51","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",480,96,96,96],"binding":"verified"},{"id":"witch-helm-33","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1152,0,96,96],"binding":"verified"},{"id":"witch-helm-23","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",672,0,96,96],"binding":"verified"},{"id":"witch-helm-25","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",864,0,96,96],"binding":"verified"},{"id":"knight-helm-23","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",672,0,96,96],"binding":"verified"},{"id":"witch-helm-22","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",576,0,96,96],"binding":"verified"},{"id":"witch-helm-55","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",864,96,96,96],"binding":"verified"},{"id":"witch-helm-52","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",576,96,96,96],"binding":"verified"},{"id":"knight-helm-22","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",576,0,96,96],"binding":"verified"},{"id":"witch-helm-34","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1248,0,96,96],"binding":"verified"},{"id":"knight-helm-21","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",480,0,96,96],"binding":"verified"},{"id":"witch-helm-31","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",960,0,96,96],"binding":"verified"},{"id":"witch-helm-53","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",672,96,96,96],"binding":"verified"},{"id":"witch-helm-54","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",768,96,96,96],"binding":"verified"},{"id":"knight-helm-41","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",0,96,96,96],"binding":"verified"},{"id":"witch-helm-21","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",480,0,96,96],"binding":"verified"},{"id":"witch-helm-35","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1344,0,96,96],"binding":"verified"},{"id":"witch-helm-43","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",192,96,96,96],"binding":"verified"},{"id":"knight-helm-61","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",960,96,96,96],"binding":"verified"},{"id":"witch-helm-61","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",960,96,96,96],"binding":"verified"},{"id":"knight-weapon-24","cls":"knight","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",768,192,96,96],"binding":"verified","weaponType":"axe"},{"id":"witch-weapon-51","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",480,480,96,96],"binding":"verified","weaponType":"wand"},{"id":"witch-weapon-24","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",768,384,96,96],"binding":"verified","weaponType":"wand"},{"id":"witch-weapon-64","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1248,480,96,96],"binding":"verified","weaponType":"staff"},{"id":"knight-weapon-11","cls":"knight","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",0,192,96,96],"binding":"verified","weaponType":"great"},{"id":"witch-weapon-41","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",0,480,96,96],"binding":"verified","weaponType":"staff"},{"id":"witch-weapon-63","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1152,480,96,96],"binding":"verified","weaponType":"staff"},{"id":"witch-weapon-23","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",672,384,96,96],"binding":"verified","weaponType":"wand"},{"id":"witch-weapon-65","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1344,480,96,96],"binding":"verified","weaponType":"staff"},{"id":"witch-weapon-62","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",1056,480,96,96],"binding":"verified","weaponType":"staff"},{"id":"witch-weapon-25","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",864,384,96,96],"binding":"verified","weaponType":"wand"},{"id":"knight-weapon-23","cls":"knight","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",672,192,96,96],"binding":"verified","weaponType":"axe"},{"id":"witch-weapon-22","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",576,384,96,96],"binding":"verified","weaponType":"wand"},{"id":"witch-weapon-55","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",864,480,96,96],"binding":"verified","weaponType":"wand"},{"id":"witch-weapon-52","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",576,480,96,96],"binding":"verified","weaponType":"wand"},{"id":"knight-weapon-22","cls":"knight","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",576,192,96,96],"binding":"verified","weaponType":"axe"},{"id":"knight-weapon-25","cls":"knight","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",864,192,96,96],"binding":"verified","weaponType":"axe"},{"id":"knight-weapon-21","cls":"knight","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",480,192,96,96],"binding":"verified","weaponType":"axe"},{"id":"witch-weapon-53","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",672,480,96,96],"binding":"verified","weaponType":"wand"},{"id":"witch-weapon-54","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",768,480,96,96],"binding":"verified","weaponType":"wand"},{"id":"witch-weapon-21","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",480,384,96,96],"binding":"verified","weaponType":"wand"},{"id":"knight-weapon-53","cls":"knight","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-first.webp",672,288,96,96],"binding":"verified","weaponType":"mace"},{"id":"witch-weapon-61","cls":"witch","slot":"weapon","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-first.webp",960,480,96,96],"binding":"verified","weaponType":"staff"},{"id":"knight-relic-armor-43","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-relics.webp",192,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-05-2","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",1248,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-05-3","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",1344,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-05-1","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",1152,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-10-2","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",1248,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-10-3","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",1344,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-10-1","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",1152,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-12","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-relics.webp",96,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-07-1","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",288,480,96,96],"binding":"verified"},{"id":"knight-relic-armor-54","cls":"knight","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-relics.webp",768,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-03-2","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",672,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-03-1","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",576,384,96,96],"binding":"verified"},{"id":"witch-relic-armor-06-2","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",96,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-06-3","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",192,480,96,96],"binding":"verified"},{"id":"witch-relic-armor-06-1","cls":"witch","slot":"armor","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",0,480,96,96],"binding":"verified"},{"id":"knight-relic-boots-21","cls":"knight","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-relics.webp",480,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-03-2","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",672,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-03-3","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",768,576,96,96],"binding":"verified"},{"id":"witch-relic-boots-03-1","cls":"witch","slot":"boots","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",576,576,96,96],"binding":"verified"},{"id":"witch-relic-gloves-02-1","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",288,768,96,96],"binding":"verified"},{"id":"witch-relic-gloves-07-1","cls":"witch","slot":"gloves","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",288,864,96,96],"binding":"verified"},{"id":"knight-relic-helm-55","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-relics.webp",864,96,96,96],"binding":"verified"},{"id":"knight-relic-helm-61","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-relics.webp",960,96,96,96],"binding":"verified"},{"id":"knight-relic-helm-22","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-relics.webp",576,0,96,96],"binding":"verified"},{"id":"knight-relic-helm-43","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-relics.webp",192,96,96,96],"binding":"verified"},{"id":"witch-relic-helm-08-2","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",672,96,96,96],"binding":"verified"},{"id":"witch-relic-helm-08-1","cls":"witch","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-witch-relics.webp",576,96,96,96],"binding":"verified"},{"id":"knight-relic-helm-12","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-relics.webp",96,0,96,96],"binding":"verified"},{"id":"knight-relic-helm-42","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-relics.webp",96,96,96,96],"binding":"verified"},{"id":"knight-relic-helm-64","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-relics.webp",1248,96,96,96],"binding":"verified"},{"id":"knight-relic-helm-54","cls":"knight","slot":"helm","nativeRar":0,"icon":["assets/ashcatalog/icons-knight-relics.webp",768,96,96,96],"binding":"verified"}]});
 const awKitIndex=new WeakMap(),awById=(kit,id)=>{let m=awKitIndex.get(kit);if(!m){m=new Map(kit.items.map(it=>[it.id,it]));awKitIndex.set(kit,m);}return m.get(id);};
 const awChosen=new Map(), awFitted=new Map(), awFailed=new Map();
 let awRig=null,awClass='',awSlot='armor',awError='';
 const awBase=eq170,awRender=renderPanel;
 function awFree(group){for(const el of group.children.slice()){el.parent?.remove(el);el.geometry?.dispose();el.material?.dispose();}}
 function awRemove(slot){
   const t=awFitted.get(slot);if(!t)return;
   try{t.undo();}catch(e){console.warn('Ash Atelier reset',e);}
   awFitted.delete(slot);
 }
 function awReset(){for(const slot of awSlots)awRemove(slot);awRig=null;awFailed.clear();}
 function awInvalidate(){
   const e=document.querySelector('#panel .ashEffigy');if(!e)return;
   for(const key of ['ArrowLeft','ArrowRight'])e.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true}));
 }
 function awKnight(T,kit,item,K){
   const base=K.parts?.kg_base;const sk=base?.skeleton;
   if(!sk||!base.bindMatrix)throw Error('Şövalye rig tabanı yok');
   const fresh=kit.fabricate(T,item,'low'),nodes=[];
   const at={foot_l:kit.axes.footL,foot_r:kit.axes.footR,hand_l:kit.axes.handL,hand_r:kit.axes.handR};
   try{
     // Resolve every parent in advance. Use inverse *bind* matrices, not current animation.
     for(const el of fresh.children){
       const n=el.userData.attachment,i=sk.bones.findIndex(b=>b.name===n);
       if(i<0||!sk.boneInverses[i])throw Error('Eksik kemik: '+n);
       const f=sk.boneInverses[i],m=f.clone().multiply(base.bindMatrix);
       if(at[n]){
         const rest=new T.Vector3().setFromMatrixPosition(m.clone().invert());
         rest.sub(new T.Vector3(...at[n]));
         if(item.slot==='weapon')rest.z-=.011;
         m.multiply(new T.Matrix4().makeTranslation(rest.x,rest.y,rest.z));
       }
       nodes.push({el,bone:sk.bones[i],m});
     }
     for(const {el,bone,m} of nodes){
       el.matrixAutoUpdate=false;el.matrix.copy(m);el.matrixWorldNeedsUpdate=true;el.frustumCulled=false;
       el.name='ash-'+item.id+'-'+el.userData.attachment;bone.add(el);
     }
   }catch(e){for(const {el} of nodes)if(el.parent!==fresh){el.parent?.remove(el);el.geometry?.dispose();el.material?.dispose();}awFree(fresh);throw e;}
   return ()=>{for(const {el} of nodes){el.parent?.remove(el);el.geometry?.dispose();el.material?.dispose();}};
 }
 function awHide(slot,r,K,automatic){
   if(slot==='weapon'){
     for(const o of automatic?[r.weapon]:[r.weapon,r.weaponL10,r.shield,r.book2])if(o)o.visible=false;
     return;
   }
   const p=K.parts;
   const a=slot==='armor'?['kg_armor','kg_start_armor']:slot==='boots'?['kg_boots','kg_start_boots','kg_shoes']:slot==='gloves'?['kg_gloves','kg_start_gloves']:['kg_helm'];
   for(const k of a)if(p[k]){if(typeof ashSetSlotVisible031==='function')ashSetSlotVisible031(p,k,false);else p[k].visible=false;}
   if(slot==='armor')for(const o of K.kafes||[])o.visible=false;
 }
 function awSync(r,K){
   if(!K?.s||!K?.parts||MODE==='create'||P?.rig!==r||!awScope[P.cls])return;
   if(awRig!==r){awReset();awRig=r;}
   const kit=awScope[P.cls];
   for(const slot of awSlots){
     const row=awLoot.resolve(P.eq?.[slot],P.cls);
     const automatic=row&&awById(kit,row.id)?.slot===slot?row.id:undefined;
     const id=awChosen.get(slot)||automatic,current=awFitted.get(slot);
     if(current?.id!==id){
       if(current)awRemove(slot);
       if(id&&awFailed.get(slot)!==id&&P.eq?.[slot]){
         const it=kit.items.find(x=>x.id===id&&x.slot===slot);
         if(it){
           try{
             const undo=P.cls==='cadi'?globalThis.AshWitchNativeFit.mount(THREE,K.s,it,'low',kit).restore:awKnight(THREE,kit,it,K);
             awFitted.set(slot,{id,undo});awError='';awInvalidate();
           }catch(e){awFailed.set(slot,id);awError=(e?.message||'Model açılamadı');}
         }
       }
     }
     if(awFitted.has(slot)){
       if(!P.eq?.[slot]){awRemove(slot);awInvalidate();}
       else awHide(slot,r,K,!awChosen.has(slot));
     }
   }
 }
 // Explicit trial mode only. Normal players use the original item/rig route unchanged.
 eq170=function(r,K){
   const out=awBase.apply(this,arguments);
   if(!P||!awScope[P.cls]||P.rig!==r)return out;
   if(awClass!==P.cls){awClass=P.cls;awChosen.clear();awReset();}
   awSync(r,K);return out;
 };
 function awUpdate(selectSlot,id){
   if(!P?.rig?.kg170)return;
   awError='';
   // Dispose outside the frame loop; the selection is session-only and stats untouched.
   if(id)awChosen.set(selectSlot,id);else awChosen.delete(selectSlot);
   awFailed.delete(selectSlot);eq170(P.rig,P.rig.kg170);awInvalidate();
   // Respect stock weapon and shield visibility on return to the original appearance.
   if(selectSlot==='weapon'&&!id){
     P.rig.wkey=null;
     if(P.eq?.weapon&&P.rig.weapon)P.rig.weapon.visible=true;
     updatePlayerVisual(0);
   }
   if(awError)document.querySelector('.ashAWStatus')?.replaceChildren(awError);
 }
 const awStockIcon=iconSVG, awStockTip=tipHTML;
 iconSVG=function(it){
   const kit=P&&awScope[P.cls],row=kit&&awLoot.resolve(it,P.cls);
   return row&&awById(kit,row.id)?.slot===row.slot&&awLoot.icon(row)||awStockIcon.apply(this,arguments);
 };
 tipHTML=function(it){
   const html=awStockTip.apply(this,arguments),kit=P&&awScope[P.cls],row=kit&&awLoot.resolve(it,P.cls),design=row&&awById(kit,row.id);
   return design&&html?html+'<div class="xnote">'+esc(T16('Görünüm: ','Appearance: ')+design.name)+'</div>':html;
 };
 function awDock(){
   if(typeof PANEL==='undefined'||PANEL!=='inv'||!P||!awScope[P.cls])return;
   const host=document.querySelector('#pBody .dollw')??document.querySelector('#pBody');
   if(!host||host.querySelector('.ashAWDock'))return;
   const mk=(tag,s)=>{const n=document.createElement(tag);if(s!=null)n.textContent=s;return n};
   const d=mk('details');d.className='ashAWDock';
   const sum=mk('summary',T16('Ekipman atölyesi · prova','Gear atelier · trial'));d.append(sum);
   const slot=mk('select');slot.setAttribute('aria-label',T16('Ekipman yuvası','Gear slot'));
   for(const k of awSlots){const n=mk('option',awLabels[k]);n.value=k;slot.append(n);}
   slot.value=awSlot;
   const model=mk('select');model.setAttribute('aria-label',T16('Ekipman görünümü','Gear appearance'));
   const note=mk('small');note.className='ashAWStatus';note.setAttribute('aria-live','polite');
   const fill=()=>{
     awSlot=slot.value;
     model.replaceChildren();const original=mk('option',T16('Eşyanın görünümü','Item appearance'));original.value='';model.append(original);
     for(const x of awScope[P.cls].items.filter(it=>it.slot===awSlot)){const o=mk('option',x.name);o.value=x.id;model.append(o);}
     model.value=awChosen.get(awSlot)||'';
     model.disabled=!P.eq?.[awSlot]||!P.rig?.kg170;
     note.textContent=awError||(model.disabled?T16('Önce bu yuvaya eşya kuşan.','Equip an item in this slot first.'):T16('Görünüm oturumluk; kayıt ve eşya gücü değişmez.','Session appearance; no save or item power changes.'));
   };
   const reset=mk('button',T16('Tümünü sıfırla','Reset all'));reset.type='button';reset.className='btn';
   slot.addEventListener('change',fill);d.addEventListener('toggle',fill);
   model.addEventListener('change',()=>awUpdate(awSlot,model.value));
   reset.addEventListener('click',()=>{awChosen.clear();for(const k of awSlots)awRemove(k);awUpdate('weapon','');fill();});
   d.append(slot,model,reset,note);host.prepend(d);fill();
 }
 renderPanel=function(){const out=awRender.apply(this,arguments);try{awDock();}catch(e){console.warn('Ash Atelier dock',e);}return out;};
}
