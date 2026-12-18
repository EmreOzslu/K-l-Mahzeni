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
