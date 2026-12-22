/* Konsept işliği — yirmi kuşanılabilir damga. Orijinal taban ve animasyon
   bağları durur; yalnız 424'ün tek çizimlik sökülebilir finişi değişir. */
function finish495(d,rar,ref,row,weaponType){
 const knight=d.cls==='sovalye'&&d.slot==='armor'&&d.level===100&&d.f===4;
 const crown=d.cls==='cadi'&&d.slot==='helm'&&d.il===100&&d.f===4;
 const staff=d.cls==='cadi'&&d.slot==='weapon'&&d.il===100&&d.f===3&&d.m==='staff';
 const kiln=d.cls==='sovalye'&&d.slot==='weapon'&&d.level===50&&d.f===0;
 const coast=d.cls==='cadi'&&d.slot==='helm'&&d.il===10&&d.f===0;
 const keep=d.cls==='sovalye'&&d.slot==='helm'&&d.level===60&&d.f===0;
 const storm=d.cls==='cadi'&&d.slot==='armor'&&d.il===50&&d.f===4;
 const tide=d.cls==='sovalye'&&d.slot==='armor'&&d.level===40&&d.f===2;
 const rime=d.cls==='cadi'&&d.slot==='helm'&&d.il===70&&d.f===1;
 const cage=d.cls==='cadi'&&d.slot==='weapon'&&d.il===70&&d.f===2&&d.m==='staff';
 const halo=d.cls==='sovalye'&&d.slot==='helm'&&d.level===80&&d.f===4;
 const whirl=d.cls==='sovalye'&&d.slot==='weapon'&&d.level===60&&d.f===2;
 const wind=d.cls==='cadi'&&d.slot==='armor'&&d.il===80&&d.f===3;
 const march=d.cls==='sovalye'&&d.slot==='armor'&&d.level===80&&d.f===3;
 const votive=d.cls==='cadi'&&d.slot==='helm'&&d.il===60&&d.f===2;
 const watch=d.cls==='sovalye'&&d.slot==='armor'&&d.level===20&&d.f===0;
 const notch=d.cls==='sovalye'&&d.slot==='helm'&&d.level===30&&d.f===0;
 const siege=d.cls==='sovalye'&&d.slot==='weapon'&&d.level===70&&d.f===0&&(weaponType==='sword'||weaponType==='great');
 const clasp=d.cls==='cadi'&&d.slot==='helm'&&d.il===20&&d.f===0;
 const balance=d.cls==='cadi'&&d.slot==='armor'&&d.il===40&&d.f===4;
 const weapon=staff||kiln||cage||whirl||siege,iron=knight||kiln||keep||watch||notch||siege,armor=knight||storm||tide||wind||march||watch||balance;
 if(!knight&&!crown&&!staff&&!kiln&&!coast&&!keep&&!storm&&!tide&&!rime&&!cage&&!halo&&!whirl&&!wind&&!march&&!votive&&!watch&&!notch&&!siege&&!clasp&&!balance)return null;
 const T=THREE,bones=ref?.skeleton?.bones;
 const find=n=>bones?.findIndex(b=>b.name===n)??-1;
 const root=weapon?0:find(armor?'spine_03':'head');
 if(root<0||!row)return null;
 const pos=[],col=[],ix=[],si=[],sw=[],c=new T.Color();
 let arm=root,blend=0;
 const dark=iron?0x252329:0x252c44,steel=iron?0x5a5150:0x65758e,
  edge=iron?0xb98059:0xc6d4e8,core=iron?0xff7b32:0xbad8ff;
 const polish=.81+.067*rar;
 function v(q,t,g=1){
  const i=pos.length/3;pos.push(...q);
  c.setHex(t).convertSRGBToLinear();col.push(c.r*g,c.g*g,c.b*g);
  if(!weapon){si.push(root,arm,0,0);sw.push(1-blend,blend,0,0);}
  return i;
 }
 // Each sweep has a true four-sided section. Input normals are local
 // references rather than camera-dependent billboarding.
 function beam(points,width,depth,body,rim,normal=[0,0,1]){
  let last=-1;
  for(let k=0;k<points.length;k++){
   const p=points[k],a=points[Math.max(0,k-1)],b=points[Math.min(points.length-1,k+1)];
   const [tx,ty,tz]=b.map((e,i)=>e-a[i]),[nx,ny,nz]=normal;
   const side=[ty*nz-tz*ny,tz*nx-tx*nz,tx*ny-ty*nx],len=Math.hypot(...side);
   if(len<1e-8)return;
   const q=(dx,dz)=>p.map((x,i)=>x+side[i]*dx/len+normal[i]*dz);
   const i=v(q(-width,0),body,polish*.62);v(q(0,depth),rim,polish);v(q(width,0),body,polish);v(q(0,-depth*.65),dark,1);
   if(last<0)ix.push(i,i+2,i+1,i,i+3,i+2);
   else for(let j=0;j<4;j++){const n=(j+1)%4;ix.push(last+j,last+n,i+j,last+n,i+n,i+j);}
   if(k===points.length-1)ix.push(i,i+1,i+2,i,i+2,i+3);
   last=i;
  }
 }
 function gem(x,y,z,w,h,d,t=core){
  const i=v([x,y-h,z],steel,.74);
  for(let k=0;k<6;k++){const a=k*Math.PI/3;v([x+Math.cos(a)*w,y+.015,z+Math.sin(a)*d],k%2?t:edge,polish*(.76+k*.08));}
  const j=v([x,y+h,z],t,polish*1.35);
  for(let k=0;k<6;k++){const q=i+1+k,n=i+1+(k+1)%6;ix.push(i,q,n,j,n,q);}
 }
 if(watch){
  // Nöbet Koşumu: stitched chest harness, iron hinges and rivets.
  const y=row[1]-.185;
  for(const side of [-1,1]){
   beam([[side*.032,y-.108,.218],[side*.091,y-.068,.214],[side*.139,y+.012,.175],[side*.152,y+.089,.128]],.015,.011,steel,dark);
   beam([[side*.025,y+.029,.214],[side*.103,y+.025,.203],[side*.14,y+.042,.174]],.012,.01,dark,edge);
   for(let i=0;i<3;i++)gem(side*(.061+i*.022),y-.057+i*.036,.218-i*.012,.006,.007,.005,0xa88365);
  }
  beam([[-.105,y-.105,.184],[0,y-.133,.218],[.105,y-.105,.184]],.022,.013,dark,steel);
 }else if(notch){
  // Çentikli Tolga: separate brow chevrons leave a deliberate split.
  const h=row[2],y=h+.019;
  for(const side of [-1,1]){
   beam([[side*.013,y+.109,.138],[side*.066,y+.073,.129],[side*.13,y+.084,.091],[side*.143,y+.061,.013]],.017,.012,dark,steel);
   beam([[side*.015,y+.102,.147],[side*.069,y+.066,.138],[side*.102,y+.071,.121]],.0065,.006,steel,edge);
   beam([[side*.12,y+.069,.102],[side*.136,y+.02,.091],[side*.114,y-.031,.083]],.018,.011,dark,steel);
  }
 }else if(siege){
  // Muhasara: a rectangular open forge gate around the guard, recessed bolts.
  for(const side of [-1,1]){
   const v2=(x,z)=>[side*x,0,z];
   beam([v2(.031,.062),v2(.079,.064),v2(.114,.042),v2(.17,.048)],.022,.017,dark,steel,[0,1,0]);
   beam([v2(.08,.068),v2(.081,.127),v2(.157,.129),v2(.17,.055)],.011,.012,steel,edge,[0,1,0]);
   beam([v2(.119,.074),v2(.144,.087),v2(.161,.077)],.008,.01,dark,steel,[0,1,0]);
  }
  beam([[0,0,.04],[0,0,.104],[0,0,.186]],.027,.025,steel,dark,[0,1,0]);
 }else if(clasp){
  // Midye Toka: three folded nacre petals on a modest cloth band.
  const h=row[2],shell=0xb7c4a4,thread=0x476d73;
  beam([[-.138,h+.052,.024],[-.102,h+.058,.092],[-.036,h+.054,.127],[.039,h+.064,.132],[.106,h+.059,.093],[.142,h+.051,.017]],.01,.007,thread,shell,[0,1,0]);
  for(let i=0;i<3;i++){
   const y=h+.073+i*.018;
   beam([[.112,y,.095],[.09-i*.013,y+.021,.117],[.054-i*.014,y+.019,.133]],.011,.008,thread,i===2?0xd0d7b8:shell);
  }
  gem(.11,h+.085,.102,.012,.016,.008,0x9bd3c3);
 }else if(balance){
  // Eğri Terazi: two offset brass shoulder folds and a hanging lapis plumb.
  const y=row[1]-.137,brass=0xb49665,blue=0x315483;
  for(const side of [-1,1]){
   const i=find(side>0?'upperarm_l':'upperarm_r');arm=i<0?root:i;blend=i<0?0:.28;
   for(let j=0;j<2;j++){
    const d=j*.027+(side>0?.011:0);
    beam([[side*.054,y+.105-d,.143],[side*.115,y+.112-d,.128],[side*.185,y+.063-d,.105],
     [side*.207,y+.011-d,.034]],.016,.013,blue,j?0x6a7e98:brass);
   }
   arm=root;blend=0;
  }
  beam([[0,y+.083,.192],[.016,y+.042,.207],[.016,y-.015,.201]],.008,.007,brass,0xe2c78c);
  gem(.016,y-.047,.208,.012,.022,.011,0x648cce);
 }else if(knight){
  const y=row[1]-.145;
  // Breastplate: four rising ribs meeting the open centre and a dark
  // lower rim, rather than a solid central spike.
  for(const s of [-1,1]){
   for(let j=0;j<4;j++){
    const delta=j*.035;
    beam([[s*.013,y-.11+delta,.22],[s*.076,y-.074+delta,.215],
     [s*.124,y-.016+delta,.201],[s*.162,y+.025+delta*.76,.167]],.0125,.012,dark,j===3?edge:steel);
   }
   const i=find(s>0?'upperarm_l':'upperarm_r');arm=i<0?root:i;blend=i<0?0:.32;
   // The tall arched shoulder outline has three distinct overlaid arches,
   // set into the front shoulder rather than hovering above its balance.
   for(let j=0;j<3;j++){
    const y0=y+.087-j*.044,x0=.171+j*.033;
    beam([[s*(x0-.02),y0-.019,.111],[s*(x0+.035),y0+.100-j*.01,.118],
     [s*(x0+.070),y0+.115-j*.013,.082],[s*(x0+.128),y0+.058-j*.013,.028],
     [s*(x0+.136),y0-.007,-.013]],.034-j*.003,.031,dark,j===0?edge:steel);
   }
   arm=root;blend=0;
  }
  beam([[0,y-.18,.206],[0,y-.102,.235],[0,y-.008,.234],[0,y+.121,.197]],.018,.012,steel,edge);
  if(rar>=3)gem(0,y-.009,.242,.01,.024,.009,core);
 }else if(crown){
  const h=row[2],a=h+.092;
  // Two differently inclined silver latitude bands, open where they cross
  // forehead. Anchors go into the brow ring; the orbital gaps remain visible.
  for(const s of [-1,1]){
   beam([[s*.029,a-.022,.132],[s*.084,a-.004,.108],[s*.109,a+.012,.051],
    [s*.112,a+.038,-.014]],.019,.012,dark,steel);
   const track=[];
   for(let k=0;k<=11;k++){
    const t=(-1.11+k/11*3.24)*s;
    track.push([Math.sin(t)*(.157+.009*s),a+.070+Math.cos(t)*(.058*s)-Math.sin(t)*.024,Math.cos(t)*.128+.019]);
   }
   beam(track,.011,.009,steel,edge,[0,1,0]);
   beam([[s*.110,a+.025,.058],track[1],track[3]],.0085,.008,steel,edge,[0,0,1]);
  }
  gem(0,a+.137,.112,.029,.047,.023);
 }else if(kiln){
  // A forged crossguard from the gate latch: offset square quillons
  // enclosing two square apertures. No change beyond the existing blade tip.
  for(const sign of [-1,1]){
   const side=pts=>pts.map(([x,z])=>[sign*x,0,z]);
   beam(side([[0,.065],[.067,.064],[.121,.05],[.131,.024]]),.023,.016,dark,steel,[0,1,0]);
   beam(side([[.055,.055],[.064,.099],[.118,.098],[.132,.055]]),.009,.009,steel,edge,[0,1,0]);
   beam(side([[.111,.042],[.127,.031],[.149,.035]]),.016,.014,dark,edge,[0,1,0]);
  }
  beam([[0,0,.048],[0,0,.095],[0,0,.149]],.023,.014,steel,edge,[0,1,0]);
 }else if(keep){
  // A three-part wedge visor: stepped brow plus paired cheek plates.
  // The eye aperture between brow and cheeks stays completely open.
  const h=row[2],z=row[3],trim=0xb6a590;
  beam([[-.13,h+.107,z+.073],[-.087,h+.127,z+.118],[0,h+.144,z+.125],
   [.087,h+.127,z+.118],[.13,h+.107,z+.073]],.022,.016,dark,trim);
  for(const f of [-1,1]){
   beam([[f*.12,h+.13,z+.068],[f*.127,h+.07,z+.095],[f*.112,h-.029,z+.116],
    [f*.070,h-.061,z+.132]],.025,.017,steel,trim);
   beam([[f*.106,h+.135,z+.04],[f*.105,h+.174,z+.022],[f*.064,h+.217,z-.007]],.014,.013,steel,edge);
  }
 }else if(storm){
  // Slanted Orrery gorget and two individual belt condensers. The lower
  // instruments follow the lower spine, not the upper-body shoulder twist.
  const h=row[1]-.133,rod=0xa1814e,inset=0x597681;
  beam([[-.141,h+.071,.157],[-.125,h+.043,.201],[-.056,h+.022,.225],
   [.024,h+.035,.231],[.102,h+.081,.198],[.163,h+.144,.127]],.017,.016,dark,rod);
  beam([[-.131,h+.075,.172],[-.067,h+.058,.226],[.021,h+.070,.224],
   [.105,h+.112,.167]],.008,.008,inset,edge);
  const low=find('spine_01');if(low<0)return null;arm=low;blend=.77;
  for(const f of [-1,1]){
   const x=f*.087,y=h-.162+(f>0?.024:0),z=.19;
   beam([[x-.02,y+.038,z],[x+.019,y+.038,z],[x+.028,y+.017,z+.012],
    [x+.022,y-.046,z+.009],[x-.022,y-.046,z+.009],[x-.027,y+.01,z]],.009,.009,steel,rod);
   gem(x,y-.001,z+.019,.014,.022,.009,0xa0cfff);
  }
 }else if(tide){
  // Nested open shell plates, with a deep cut along the sternum.
  const h=row[1]-.151, blue=0x49666b, lip=0xa5beb5;
  for(const sign of [-1,1]){
   for(let j=0;j<3;j++){
    const t=j*.039;
    beam([[sign*.026,h-.121+t,.208],[sign*.065,h-.073+t,.231],
     [sign*.099,h-.012+t,.227],[sign*.147,h+.014+t,.203],
     [sign*.185,h+.025+t,.154]],.017,.015,blue,j===2?lip:0x728f92);
   }
  }
  gem(0,h-.135,.221,.021,.031,.011,0x87c4bb);
 }else if(rime){
  // Three interrupted glass fins on a nickel circlet; below the eye line stays open.
  const h=row[2],nickel=0x819eae,ice=0xb6e9ff;
  beam([[-.119,h+.104,.045],[-.096,h+.115,.113],[0,h+.113,.137],
   [.096,h+.115,.113],[.119,h+.104,.045]],.013,.012,nickel,0xd1ebef);
  for(const sign of [-1,1]){
   beam([[sign*.104,h+.147,.061],[sign*.111,h+.206,.046],
    [sign*.077,h+.258,.014]],.017,.012,nickel,ice);
   beam([[sign*.051,h+.136,.123],[sign*.046,h+.192,.092],
    [sign*.027,h+.303,.051]],.017,.015,0x6e9db7,ice);
  }
  gem(0,h+.166,.145,.017,.035,.012,ice);
 }else if(cage){
  // Copper cage above the grip. Three separated ribs cradle an ember on +Z.
  const patina=0x694139,copper=0xba764e;
  beam([[0,0,.46],[0,0,.58],[0,0,.67]],.028,.025,dark,patina,[0,1,0]);
  for(let i=0;i<3;i++){
   const a=i*Math.PI*2/3+.22, x=Math.cos(a),y=Math.sin(a);
   beam([[x*.025,y*.025,.625],[x*.091,y*.091,.705],[x*.113,y*.113,.793],
    [x*.095,y*.095,.874],[x*.038,y*.038,.953]],.017,.012,patina,copper,[-y,x,0]);
  }
  const before=pos.length;
  gem(0,.813,0,.048,.076,.045,0xff8742);
  for(let i=before;i<pos.length;i+=3){const y=pos[i+1];pos[i+1]=pos[i+2];pos[i+2]=y;}
 }else if(halo){
  // Two offset half-halos, leaving the visor and ear line completely open.
  const h=row[2],z=row[3],bronze=0x8f6646,gold=0xd5aa63;
  for(const f of [-1,1]){
   for(let j=0;j<2;j++){
    const rail=[];
    for(let k=0;k<6;k++){
     const t=(-.12+(k/5)*1.54)*f;
     rail.push([Math.sin(t)*(.113+j*.036),h+.106+Math.cos(t)*(.075+j*.044),
      z+.087-j*.031+Math.sin(Math.abs(t))*.023]);
    }
    beam(rail,.013-j*.003,.011,bronze,gold);
   }
  }
  gem(0,h+.177,z+.113,.018,.034,.013,0xffa053);
 }else if(whirl){
  // Split wave quillons curl back toward the hilt rather than widening the blade.
  const rim=0x91c2bc,blue=0x416970;
  for(const sign of [-1,1]){
   const side=pts=>pts.map(([x,z])=>[sign*x,0,z]);
   beam(side([[0,.062],[.047,.068],[.091,.111],[.132,.117],[.145,.087],[.118,.056]]),
    .016,.016,blue,rim,[0,1,0]);
   beam(side([[.023,.045],[.056,.052],[.088,.079],[.112,.079]]),
    .008,.010,steel,rim,[0,1,0]);
  }
  beam([[0,0,.044],[0,0,.10],[0,0,.142]],.018,.014,blue,rim,[0,1,0]);
 }else if(wind){
  // Asymmetric shoulder feathers and a diagonal shoulder-to-belt clasp.
  const h=row[1]-.138,plum=0x655771,silver=0xb2a4b9;
  for(let j=0;j<4;j++){
   const t=j*.035;
   beam([[.034+t*.51,h+.091-t*.51,.183],[.086+t*.51,h+.157-t,.146],
    [.144+t*.37,h+.142-t,.098],[.164+t*.21,h+.086-t,.143],
    [.104+t*.34,h+.016-t,.188]],.012,.013,plum,silver);
  }
  beam([[.066,h+.092,.201],[.016,h+.036,.224],[-.041,h-.019,.23],
   [-.094,h-.08,.215],[-.108,h-.122,.195]],.015,.014,plum,silver);
  gem(-.096,h-.084,.227,.016,.024,.009,0xbda6e9);
 }else if(march){
  // Cenaze Alayı: dark mourning sash, sealed at the breast. Layered
  // raven quills follow the left shoulder rather than the camera.
  const y=row[1],plume=0x362f44,pewter=0x978da1;
  beam([[-.161,y+.021,.143],[-.095,y-.052,.223],[.003,y-.113,.245],
   [.089,y-.199,.224],[.13,y-.256,.186]],.028,.012,plume,pewter);
  beam([[.008,y-.112,.247],[.091,y-.091,.231],[.143,y-.043,.189],
   [.182,y+.002,.137]],.016,.013,plume,0xb19a74);
  gem(.006,y-.113,.254,.028,.037,.014,0x9675ad);
  const left=find('upperarm_l');if(left<0)return null;
  arm=left;blend=.31;
  for(let j=0;j<3;j++){
   const x=.195+.029*j,t=y+.012-j*.044;
   beam([[x-.049,t-.033,.156],[x,t+.051,.134],[x+.054,t+.086,.072],
    [x+.119,t+.074,.003],[x+.145,t+.021,-.074]],.026-j*.003,.020,plume,j===0?pewter:0x69657b);
  }
 }else if(votive){
  // Kül Şamdanı: a low copper circlet carries two curled stems and
  // a taller central wick. All three amber inlays clear the eye line.
  const y=row[2]+.105,z=row[3],oxide=0x623931,copper=0xbd7950,fire=0xff9d42;
  for(const s of [-1,1]){
   beam([[0,y+.014,z+.13],[s*.064,y+.026,z+.115],
    [s*.116,y+.008,z+.064],[s*.121,y-.01,z-.012]],.013,.01,oxide,copper);
   beam([[s*.051,y+.024,z+.116],[s*.106,y+.053,z+.087],
    [s*.137,y+.095,z+.047],[s*.126,y+.117,z+.041]],.012,.011,oxide,copper);
   gem(s*.126,y+.137,z+.041,.014,.027,.011,fire);
  }
  beam([[0,y+.004,z+.137],[0,y+.071,z+.127],[0,y+.128,z+.094]],.014,.012,oxide,copper);
  gem(0,y+.148,z+.092,.022,.042,.015,0xffba62);
 }else if(coast){
  // Thin asymmetric fisher's brim well above the eyes. One ring and
  // a crooked peak produce a soft traveling silhouette, not a crown.
  const h=row[2],rim=0x688289,cloth=0x2d3945,fold=0x4e6570;
  const outer=[],inner=[],top=[];
  for(let k=0;k<16;k++){
   const a=k*Math.PI/8,x=Math.cos(a),z=Math.sin(a),droop=.024*z+.013*x;
   outer.push(v([x*.174,h+.128+droop,z*.155+.019],rim,.81));
   inner.push(v([x*.108+.008,h+.153+droop*.51,z*.107+.013],cloth,1));
   top.push(v([x*.068+.026,h+.199+droop*.2,z*.061-.012],fold,1));
  }
  const peak=v([.045,h+.228,-.027],fold,.96);
  for(let k=0;k<16;k++){
   const n=(k+1)%16;
   ix.push(outer[k],inner[k],outer[n],outer[n],inner[k],inner[n],
    inner[k],top[k],inner[n],inner[n],top[k],top[n],top[k],peak,top[n]);
  }
  beam([[-.025,h+.144,.124],[.011,h+.14,.129],[.039,h+.148,.121]],.008,.005,steel,rim);
 }else{
  // Original staff axis +Z. The faceted gem floats in the fork's negative
  // space; all geometry stays inside the production staff finish extent.
  
  beam([[0,0,.43],[0,0,.59],[.0,0,.70]],.032,.025,dark,steel,[0,1,0]);
  for(const s of [-1,1]){
   beam([[0,0,.62],[s*.102,-.014,.705],[s*.147,.013,.823],
    [s*.133,.026,.931],[s*.082,.021,.977]],.019,.018,steel,edge,[0,1,0]);
   beam([[s*.022,.020,.56],[s*.061,.031,.676],[s*.119,.030,.752]],.007,.007,dark,edge,[0,1,0]);
  }
  const before=pos.length;
  gem(0,.840,.022,.064,.113,.038,core);
  // Gem helper's vertical axis is converted to the weapon's +Z.
  for(let i=before;i<pos.length;i+=3){const y=pos[i+1];pos[i+1]=pos[i+2];pos[i+2]=y;}
 }
 const g=new T.BufferGeometry();
 g.name=d.id;g.userData.konsept495=true;
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));
 if(!weapon){g.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(sw,4));}
 g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();
 return g;
}
