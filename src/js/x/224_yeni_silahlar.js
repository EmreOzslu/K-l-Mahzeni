/* 224 · Yeni ocak silahları: sekiz silüet ailesi, 64 ayrı profil. Temas ve donanım 182'yi kullanır. */
{
 const metals=[
  [0x413b36,0x78726a,0xaaa59b,0x9c805c],[0x36363b,0x64707a,0xc5c6be,0x937151],
  [0x302e32,0x5c6f74,0xb2c4be,0x9a8058],[0x37353a,0x686d85,0xc6c8df,0x806089],
  [0x332f2c,0x6f6b60,0xc5bba2,0xa4834f],[0x2e3034,0x586d75,0xc5d0d3,0x759188],
  [0x34303a,0x66637d,0xc2c4e1,0x9681b2],[0x3c3033,0x73504d,0xe1d7c5,0x9e5158]
 ];
 function forge(t,p,cls){
  const xyz=[],rgb=[],c=new THREE.Color(),[dark,mid,pale,gilt]=p,strong=t>=4,high=t>=6;
  const accent=t<2?mid:t<4?pale:gilt;
  function tri(a,b,d,h){
   xyz.push(...a,...b,...d);
   for(let i=0;i<3;i++)rgb.push(c.r*h,c.g*h,c.b*h);
  }
  function tube(track,tint,sides=6,rat=.68){
   c.setHex(tint);let prev;
   for(let k=0;k<track.length;k++){
    const [x,y,z,w]=track[k],a=track[Math.max(0,k-1)],b=track[Math.min(track.length-1,k+1)],
     delta=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),
     u=new THREE.Vector3().crossVectors(Math.abs(delta.y)>.97?new THREE.Vector3(0,0,1):new THREE.Vector3(0,1,0),delta).normalize(),
     v=new THREE.Vector3().crossVectors(delta,u).normalize(),row=[];
    for(let i=0;i<sides;i++){
     const q=2*Math.PI*i/sides,C=Math.cos(q)*w,S=Math.sin(q)*w*rat;
     row.push([x+u.x*C+v.x*S,y+u.y*C+v.y*S,z+u.z*C+v.z*S]);
    }
    if(prev)for(let j=0;j<sides;j++){
     const n=(j+1)%sides,h=.60+.37*(.5+.5*Math.cos(2*Math.PI*j/sides));
     if(track[k-1][3])tri(prev[j],prev[n],row[n],h);
     if(w)tri(prev[j],row[n],row[j],h);
    }
    prev=row;
   }
  }
  const face=(r,col=mid)=>tube(r.map(([z,x=0,w=0,y=0])=>[x,y,z,w]),col,4,.38);
  const stem=(lo,hi,r=.034)=>tube([[0,0,lo,0],[0,0,lo+.047,r*1.14],[0,0,lo+.09,r],[0,0,hi-.021,r],[0,0,hi,0]],dark,8,.88);
  const clasp=(z,r=.042)=>tube([[0,0,z-.012,0],[0,0,z,r],[0,0,z+.012,0]],pale,8,.9);
  const band=(x,y,z,rx,rz,r,col=gilt,n=10)=>{
   const a=[];for(let i=0;i<=n;i++){const k=i/n*Math.PI*2;a.push([x+rx*Math.cos(k),y,z+rz*Math.sin(k),r]);}
   tube(a,col,5,.7);
  };
  const inset=(x,z,r,y=.029)=>face([[z-r*1.85,x,0,y],[z,x,r,y],[z+r*1.85,x,0,y]],accent);
  const ribs=(path,col=mid,n=5,rat=.75)=>tube(path,col,n,rat);
  let roll=0,bowy=0,pivot=[0,.032,.5],bowString=null;
  if(t>=8&&EXTRA247[cls]){
   const f=t-8,bronze=0xa78456,iron=0x4f5963,oil=0x323742,white=0x93a2aa;
   if(cls==='sovalye'){
    stem(-.18,.14,.034);clasp(-.131);clasp(.09);
    if(f===0){
     face([[.133,0,.04],[.34,.019,.064],[.93,.03,.054],[1.05,.06,0]],iron);
     ribs([[-.1,0,.13,0],[-.055,0,.16,.018],[.075,0,.155,.018],[.13,0,.115,0]],white,5);
    }else if(f===1){
     face([[.12,0,.055],[.35,-.025,.09],[.55,-.065,.061],[.83,-.084,.124],[1.01,-.055,0]],white);
     ribs([[-.14,0,.25,0],[-.16,0,.19,.024],[.025,0,.135,.026],[.11,0,.2,.021],[.143,0,.31,0]],bronze,5);
    }else{
     face([[.11,0,.073],[.31,0,.127],[.50,0,.047],[.69,0,.092],[.94,0,.067],[1.18,0,0]],iron);
     for(const s of [-1,1]){
      ribs([[s*.031,.004,.112,.025],[s*.14,.012,.271,.035],[s*.171,.016,.403,.027],[s*.105,.018,.53,0]],bronze,6);
      ribs([[s*.025,.031,.426,.017],[s*.053,.035,.679,.029],[s*.039,.027,.882,.014],[0,.018,1.13,0]],white,4);
     }
     band(0,.04,.276,.065,.071,.009,bronze,9);
    }
    roll=.29;pivot=[0,.039,.56];
   }else if(cls==='bekci'){
    stem(-.176,.42,.035);clasp(-.11);clasp(.08);
    if(f===0)face([[.27,0,.029],[.38,0,.103],[.49,0,.072],[.62,0,0]],iron);
    else if(f===1){
     band(0,.02,.456,.14,.112,.030,iron,7);
     for(const s of [-1,1])face([[.32,0,.042],[.40,s*.124,.039],[.485,s*.195,.065],[.56,s*.177,.02],[.61,s*.127,0]],bronze);
    }else{
     band(0,.027,.476,.169,.133,.025,bronze,6);
     band(0,-.049,.476,.135,.112,.018,iron,6);
     for(let k=0;k<6;k++){const a=k*Math.PI/3,x=Math.cos(a),y=Math.sin(a);
      ribs([[0,0,.37,.031],[x*.139,y*.121,.419,.027],[x*.192,y*.162,.476,.025],[x*.161,y*.119,.611,0]],k%2?white:bronze,5);
     }
     face([[.31,0,.043],[.433,0,.070],[.57,0,0]],oil);
    }
    pivot=[0,.05,.464];
   }else if(cls==='arbalet'){
    const q=[.412,.476,.535][f],span=[.257,.335,.397][f];
    ribs([[0,0,-.218,0],[0,0,-.15,.042],[0,0,.076,.039],[0,.02,q,.058],[0,.024,q+.1,0]],oil,7,1.02);
    for(const s of [-1,1]){
     const rim=[[0,.025,q,.047],[s*span*.42,.037,q+.02,.041],[s*span*.8,.041,q-(f===0?.024:.1),.038],[s*span,.053,q-.10,0]];
     ribs(rim,iron,5);
     if(f>=1)ribs([[s*.052,.05,q-.06,.019],[s*span*.49,.093,q-.046,.036],[s*span*.83,.068,q-.12,.029],[s*span,.053,q-.1,0]],bronze,5);
     if(f===2)ribs([[s*.061,.013,q-.199,.025],[s*span*.51,-.011,q-.196,.031],[s*span*.745,.024,q-.146,.019],[s*span,.053,q-.10,0]],white,5);
    }
    ribs([[-span,.053,q-.1,.004],[0,.053,q-.1,.004],[span,.053,q-.1,.004]],white,3);
    if(f>=1)band(0,.049,q-.165,f===2?.084:.051,.037,.012,bronze,8);
    pivot=[0,.083,q-.072];
   }else{
    const z=[.69,.74,.8][f],span=[.59,.66,.76][f];
    stem(-.32,z,.034);clasp(-.26);clasp(.1);
    face([[z-.09,0,.033],[z-.005,-span*.23,.075],[z+.14,-span*.53,.097],[z+.18,-span*.78,.081],[z+.1,-span,0]],iron);
    if(f>=1){
     ribs([[0,.013,z-.04,.034],[-span*.25,.035,z-.06,.026],[-span*.57,.042,z+.007,.025],[-span*.881,.031,z+.11,.016],[-span,0,z+.1,0]],bronze,5);
     face([[z-.108,0,.018],[z+.002,.11,.055],[z+.057,.20,0]],white);
    }
    if(f===2){
     face([[z+.067,0,.037],[z+.23,-span*.24,.059],[z+.314,-span*.52,.055],[z+.277,-span*.755,0]],white);
     band(-.10,.035,z+.063,.068,.073,.013,bronze,9);
     ribs([[-.014,.022,z-.091,.021],[-span*.38,.029,z-.012,.022],[-span*.725,.02,z+.039,.012],[-span*.854,.015,z+.084,0]],white,5);
    }
    pivot=[-.1,.049,z+.04];
   }
  }else if(cls==='dansci'&&t>=8){
   const d=t-8,ink=0x454653,tin=0x8e9cbb,mirror=0xb9c5d2,gilt=0xa18a60;
   stem(-.16,.13,.033);clasp(-.129,.041);clasp(.09,.043);
   if(d===0){
    face([[.118,0,.036],[.27,.039,.063],[.43,.090,.052],[.62,.128,0]],tin);
    face([[.23,.046,0],[.34,.073,.021,.025],[.51,.114,.013,.011],[.60,.127,0]],ink);
   }else if(d===1){
    face([[.108,.008,.042],[.245,.075,.071],[.365,.128,.082],[.47,.177,.069],[.57,.176,.04],[.65,.199,0]],mirror);
    face([[.19,-.073,0],[.28,-.057,.044],[.42,.005,.032],[.55,.113,0]],tin);
    ribs([[0,0,.106,.029],[-.068,.02,.18,.024],[-.09,.031,.239,.014]],gilt,5);
   }else{
    for(const s of [-1,1]){
     face([[.112,s*.012,.024],[.264,s*.090,.048],[.391,s*.154,.051],[.516,s*.168,.034],[.663,s*.067,0]],s>0?mirror:tin);
     ribs([[s*.023,.012,.14,.018],[s*.111,.029,.273,.019],[s*.158,.027,.385,.012],[s*.138,.018,.492,0]],gilt,5);
    }
    face([[.18,0,0],[.258,0,.047,.024],[.342,0,.031,.025],[.414,0,0]],ink);
    band(0,.015,.191,.064,.051,.009,gilt,8);
   }
   roll=.54;pivot=[0,.041,.29];
  }else if(cls==='sovalye'||cls==='dansci'){
   const twin=cls==='dansci',sz=twin?.65:1,cut=twin?.21:.155;
   const recipes=twin?[
    [[.11,0,.034],[.33,.052,.053],[.55,.117,.039],[.69,.154,0]],
    [[.12,0,.044],[.23,-.041,.055],[.44,.074,.048],[.64,.069,0]],
    [[.12,0,.053],[.24,.115,.096],[.41,.146,.049],[.6,.093,0]],
    [[.12,0,.044],[.26,-.12,.043],[.48,-.09,.063],[.69,.013,0]],
    [[.12,0,.052],[.22,.095,.10],[.42,.165,.077],[.56,.211,.035],[.64,.199,0]],
    [[.12,0,.046],[.31,.122,.055],[.44,.197,.071],[.63,.24,0]],
    [[.12,0,.055],[.25,.039,.092],[.33,.051,.057],[.41,.145,.11],[.64,.23,0]],
    [[.12,0,.044],[.25,.174,.09],[.40,.234,.065],[.53,.233,.047],[.66,.184,0]]
   ]:[
    [[.13,0,.061],[.35,0,.054],[.84,0,.049],[.94,0,0]],
    [[.13,0,.067],[.44,.019,.073],[.76,.043,.083],[.95,.079,0]],
    [[.12,0,.094],[.32,-.021,.099],[.49,-.027,.06],[.92,0,.046],[1.03,0,0]],
    [[.13,0,.061],[.36,.035,.072],[.59,.062,.115],[.92,.072,.056],[1.02,.013,0]],
    [[.13,0,.084],[.29,.039,.099],[.40,.023,.051],[.68,.05,.091],[1.08,.082,0]],
    [[.13,0,.065],[.37,.063,.056],[.60,.141,.089],[.86,.107,.082],[1.10,.033,0]],
    [[.13,0,.106],[.33,0,.13],[.49,0,.071],[.79,0,.076],[.91,.03,.104],[1.09,0,0]],
    [[.13,0,.104],[.32,.060,.124],[.43,.005,.076],[.60,.014,.10],[.72,.073,.070],[.89,.014,.083],[1.14,.008,0]]
   ];
   const pr=recipes[t];stem(twin?-.155:-.19,cut,.034);clasp(-.143);clasp(.087);
   face(pr,pale);
   if(t>=2)face(pr.map(([z,x,w],i)=>[z,x*.88,w*(i===0?.55:.42),w*.30]),mid);
   for(const s of [-1,1]){
    const g=!strong?.093:.115+t*.014;
    ribs([[s*g,0,.07+(t%3)*.025,0],[s*g*.67,0,.114,.027],[s*.031,0,.132,.035],[0,0,.135,.030]],t<2?mid:accent,5);
    if(strong)face([[.09,s*.066,0],[.176,s*(twin?.12:.124),.048],[.29+.014*(t%3),s*(.117+.006*t),0]],dark);
    if(high)face([[.185,s*.08,0],[.28,s*.135,.026],[.39+.015*(t-6),s*.145,0]],accent);
   }
   if(t===5||t===7){
    const q=twin?.56:.79;
    for(const s of [-1,1])ribs([[0,0,.185,.017],[s*.115,0,.33,.021],[s*.143,0,q*.81,.015],[.02,0,q,0]],accent,4);
   }
   if(high)for(let i=0;i<t-3;i++)inset(.009*(i%2),.25+i*.115*sz,.018+i*.001,.05-i*.002);
   roll=twin?.54:.29;pivot=[0,.052,twin?.25:.48];
  }else if(cls==='bekci'){
   stem(-.175,.465,.035);clasp(-.115);clasp(.091);
   const forms=[
    [.35,.11,.09,4,0],[.38,.15,.105,5,.18],[.36,.16,.121,3,.47],[.44,.145,.126,6,.12],
    [.405,.19,.107,4,.37],[.44,.173,.14,5,.34],[.43,.19,.155,6,.20],[.46,.202,.153,7,.43]
   ];
   const [z,w,h,n,turn]=forms[t];
   // Küt martel / yıldız / özel kafes: gerçek siluet ve açık aralıklar.
   if(t<4)face([[z-.17,0,0],[z-.078,0,w*.68],[z+.027,0,w],[z+.10,0,0]],mid);
   else{
    for(const s of [-1,1])band(0,s*.051,z,w*.82,h,.019+((t%2)*.006),accent,n+3);
    face([[z-.13,0,0],[z,0,w*.34],[z+.115,0,0]],pale);
   }
   for(let i=0;i<n;i++){
    const a=2*Math.PI*i/n+turn,x=Math.cos(a),y=Math.sin(a);
    ribs([[x*w*.33,y*w*.33,z-.055,.035],[x*w*.76,y*w*.76,z,.049],[x*w,y*w,z+.054,.036],[x*w*1.20,y*w*1.20,z+(i%2?.086:.028),0]],i%2?pale:mid,strong?5:4);
   }
   if(high){band(0,0,z+.085,w*.55,.097,.016,pale,8);clasp(.255);}
   pivot=[0,.051,z];
  }else if(cls==='avci'&&t>=8){
   // Üç ayrı fantastik silüet; dikiş ve kemerler tek ağda.
   const f=t-8,p=[.59,.64,.70][f],q=[.56,.57,.65][f],rest=[-.025,-.097,-.116][f];
   const hide=0x28241c,wood=0x594a36,cold=0x7a8e84,edge=0xa39870;
   ribs([[0,-.128,0,0],[0,-.091,0,.038],[0,.091,0,.038],[0,.128,0,0]],hide,7);
   for(const side of [-1,1]){
    const h=side>0?p:q;
    const outline=f===0?[[.102,.014,.034],[.34,.073,.032],[.67,.123,.023],[.89,.066,.017],[1,rest,.012]]:
     f===1?[[.105,0,.04],[.31,.115,.043],[.55,.139,.048],[.74,.091,.032],[.98,-.064,.028],[1,rest,.013]]:
     [[.106,-.006,.052],[.26,.104,.043],[.42,.181,.042],[.60,.174,.039],[.75,.111,.037],[.92,-.071,.028],[1,rest,.013]];
    ribs(outline.map(([y,z,w])=>[0,side*h*y,z,w]),f===0?wood:f===1?cold:edge,7);
    const join=(y,z,w,x=.013)=>[x,side*h*y,z,w];
    if(f===0){
     ribs([join(.100,.011,.033),join(.243,.053,.030),join(.314,.066,0)],wood,5);
    }else if(f===1){
     ribs([join(.29,.111,0),join(.47,.212,.037),join(.59,.237,.027),join(.70,.179,0)],edge,5);
     ribs([join(.69,.110,.025),join(.84,.033,.019),join(.91,-.017,0)],cold,4);
    }else{
     ribs([join(.26,.104,.033),join(.43,-.056,.025),join(.62,-.059,.023),join(.79,.071,.028),join(.93,-.075,.017)],cold,6);
     ribs([join(.44,.181,.022),join(.56,.232,.032),join(.69,.182,.013),join(.73,.124,0)],edge,5);
    }
   }
   bowy=.58;bowString=[Math.sin(bowy)*rest,-q,p,Math.cos(bowy)*rest];pivot=[0,p*.23,.08];
  }else if(cls==='avci'){
   // Mevcut yay eli Y boyunca, çekiç burnu Z yönünde; grip orijini sabit.
   const profiles=[
    [.552,.055,-.024,.024],[.61,.114,.006,.029],[.539,.139,-.109,.022],[.656,.092,-.087,.031],
    [.602,.163,-.058,.030],[.626,.12,-.141,.029],[.687,.161,-.13,.036],[.682,.188,-.159,.034]
   ];
   const [h,b,z,w]=profiles[t];
   ribs([[0,-.128,0,0],[0,-.089,0,.041],[0,.088,0,.041],[0,.128,0,0]],dark,8);
   for(const s of [-1,1]){
    const q=s>0?h:h*(t%2?.89:.96);
    const limb=[[0,.07*s,0,.042],[0,q*.34*s,b*.83,w*1.44],[0,q*.62*s,b,w],[0,q*.84*s,b*.46,w*.67],[0,q*.96*s,z,w*.60],[0,q*s,z-.032,0]];
    ribs(limb,mid,strong?6:5);
    if(t>=2)ribs(limb.slice(1).map(([x,y,Z,W],i)=>[x+(t%2?.025:-.025),y,Z,(i===4?0:W*.51)]),pale,4);
    if(strong){
     const x=.035+t*.006;
     ribs([[0,q*.39*s,b*.66,.026],[x,q*.48*s,b+.034,.024],[x*.75,q*.73*s,b*.66,.019],[0,q*.84*s,b*.46,0]],accent,5);
    }
    if(high)for(let j=0;j<t-4;j++){const u=.29+j*.10;ribs([[0,q*u*s,b*.75,.016],[.072+j*.012,q*(u+.09)*s,b*.66,.029],[.08+j*.013,q*(u+.215)*s,b*.42,0]],j%2?mid:pale,4);}
   }
   bowy=.58;
   // Uçlar modelin gerçek limb profiline bağlı. Orta nokta x214'te atış elini izler.
   const rest=z-.032;
   bowString=[Math.sin(bowy)*rest,-h*(t%2?.89:.96),h,Math.cos(bowy)*rest];
   pivot=[0,h*.23,b*.72];
  }else if(cls==='arbalet'){
   const shape=[
    [.402,.23,.029,.00],[.445,.30,.046,.02],[.414,.27,.074,.07],[.51,.35,.046,-.033],
    [.489,.33,.089,.038],[.535,.355,.080,.086],[.558,.381,.10,.051],[.55,.393,.122,.094]
   ];
   const [q,span,arm,arch]=shape[t];
   // Merkez ve temas eline dokunmadan, çapraz gövdeye ayrı kuşatma çevreleri.
   ribs([[0,0,-.21,0],[0,0,-.157,.048],[0,0,.06,.039],[0,.017,.23,.066],[0,.029,q,.061],[0,.03,q+.10,0]],dark,6,1.05);
   for(const s of [-1,1]){
    ribs([[0,.022,q-.09,arm*.61],[s*span*.42,arch,q,arm],[s*span*.82,arch*.64,q+.03,arm*.63],[s*span,0,q-(t%2?.095:.045),0]],mid,t<2?4:6);
    ribs([[s*.027,.08,.205,0],[s*.048,.07,.31,.022],[s*.048,.069,q+.092,.016],[s*.021,.042,q+.119,0]],pale,4);
    if(t>=2)ribs([[s*.054,0,q-.21,.024],[s*span*.37,-.026,q-.091,.024],[s*span*.65,arch*.65,q+.02,.02],[s*span*.88,arch*.63,q+.057,0]],accent,5);
    if(strong){
     ribs([[s*.063,.057,q+.031,.025],[s*span*.64,arch+.047,q+.089,.036],[s*span*.96,arch*.56,q+.016,0]],pale,4);
     if(t>=6)band(s*span*.60,arch+.032,q-.025,.061,.081,.012,accent,8);
    }
   }
   ribs([[-span,0,q-(t%2?.095:.045),0],[-span*.43,.021,q-.059,.007],[0,.037,q-.101,.007],[span*.43,.021,q-.059,.007],[span,0,q-(t%2?.095:.045),0]],pale,4);
   pivot=[0,.098,q-.06];
  }else if(cls==='rahibe'&&t>=8){
   // Oyun modeli: yalın yaprak → yana kırık dövme diş → açık güneş çerçevesi.
   const form=t-8,copper=0xb18a58,iman=0x87aab0,steel=0x556166,black=0x313239;
   stem(-.41,form===0?.99:.88,.033);clasp(-.32);clasp(.12);
   if(form===0){
    face([[.87,0,0],[1.0,0,.031],[1.12,.006,.059],[1.24,.013,.043],[1.39,.025,0]],steel);
    face([[1.042,.002,0],[1.147,.012,.022,.027],[1.30,.018,.014,.017],[1.39,.025,0]],pale);
   }else if(form===1){
    face([[.77,0,0],[.91,.021,.045],[1.08,.077,.107],[1.19,.18,.112],[1.24,.253,.055],[1.18,.29,0]],mid);
    face([[.94,.005,0],[1.03,-.058,.062],[1.23,-.119,.066],[1.40,-.089,.041],[1.53,-.057,0]],pale);
    ribs([[-.01,.022,.817,.019],[.09,.031,.989,.021],[.16,.03,1.13,.013],[.29,0,1.18,0]],copper,5);
    clasp(.718,.043);clasp(.752,.039);
   }else{
    face([[.68,0,0],[.86,0,.065],[.99,0,.035],[1.27,0,.014],[1.53,0,0]],black);
    for(const s of [-1,1]){
     ribs([[0,0,.824,.037],[s*.164,.018,.98,.055],[s*.227,.015,1.164,.043],[s*.132,.008,1.365,.027],[0,0,1.56,.007]],copper,5);
     face([[.99,s*.156,0],[1.102,s*.215,.054],[1.205,s*.247,.034],[1.303,s*.178,0]],steel);
     ribs([[s*.074,.037,1.378,.011],[s*.133,.044,1.295,.012],[s*.186,.041,1.195,.010]],pale,4);
    }
    face([[1.018,0,0],[1.135,0,.062,.035],[1.279,0,.043,.025],[1.389,0,0]],iman);
    clasp(.743,.051);
   }
   roll=.81;pivot=[0,.039,form===0?1.10:1.14];
  }else if(cls==='rahibe'){
   const spec=[
    [1.245,.062,.22,.018],[1.350,.075,.28,.056],[1.426,.103,.34,-.03],[1.49,.110,.32,.065],
    [1.475,.127,.41,.022],[1.505,.130,.37,-.028],[1.552,.142,.44,.082],[1.56,.159,.425,.034]
   ];
   const [top,w,len,off]=spec[t],base=top-len;
   stem(-.41,base+.09,.033);clasp(-.335);clasp(-.13);clasp(.11);clasp(.75);
   face([[base-.11,0,0],[base,.013,w*.62],[base+len*.21,off*.56,w],[base+len*.58,off,w*.70],[top,off*.75,0]],pale);
   if(t>=2)face([[base-.14,0,0],[base+.06,off*.2,w*.52,w*.32],[base+len*.53,off*.7,w*.38,w*.31],[top-.03,off*.78,0]],mid);
   for(const s of [-1,1]){
    if(t>=3)face([[base-.12,s*.02,0],[base+.015,s*w*.97,.039],[base+.111,s*w*1.36,.049],[base+.242,s*w*1.17,0]],accent);
    if(strong)ribs([[s*.021,0,base-.28,.022],[s*w*.81,.014,base-.172,.029],[s*w*1.2,.033,base-.042,.027],[s*w*1.23,.025,base+.09,0]],mid,5);
    if(high)face([[base+.027,s*w*.83,0],[base+.18,s*w*1.25,.041],[top+.043,s*w*.96,0]],pale);
   }
   if(t===5||t===7)band(0,.035,base-.13,w*.75,.082,.013,gilt,10);
   roll=.81;pivot=[off*.2,.046,base+.047];
  }else if(cls==='cadi'&&t>=8){
   const d=t-8,coal=0x362c38,iron=0x56586c,ice=0x8faabf,brass=0x8a6c58;
   stem(-.20,d===2?.41:.35,.030);clasp(-.139,.040);clasp(.093,.037);
   if(d===0){
    ribs([[0,0,.26,.032],[.023,.017,.37,.032],[.050,.018,.48,.023],[.080,.020,.60,0]],coal,5);
    face([[.42,.04,0],[.478,.055,.026],[.559,.068,.012],[.60,.08,0]],ice);
   }else if(d===1){
    ribs([[0,0,.27,.038],[-.043,.012,.39,.047],[-.102,.022,.49,.023],[-.103,.031,.61,0]],iron,6);
    ribs([[.004,0,.30,.030],[.052,.010,.406,.036],[.116,.030,.494,.027],[.158,.046,.57,0]],brass,5);
    face([[.420,0,0],[.478,.012,.048,.028],[.595,.028,.030,.039],[.727,.021,0]],ice);
   }else{
    for(const r of [-1,1]){
     ribs([[r*.024,0,.309,.034],[r*.115,.013,.465,.040],[r*.163,.016,.596,.035],
       [r*.129,.019,.716,.028],[r*.037,.015,.797,.014],[r*.004,0,.825,0]],iron,6);
     ribs([[r*.068,.022,.379,.015],[r*.125,.029,.488,.015],[r*.151,.032,.589,.013],[r*.094,.035,.699,0]],brass,5);
     face([[.493,r*.126,0],[.59,r*.179,.035,.016],[.657,r*.168,.024,.03],[.707,r*.131,0]],ice);
    }
    face([[.42,0,0],[.542,0,.048,.027],[.659,0,.027,.02],[.729,0,0]],ice);
    band(0,.008,.348,.060,.030,.010,brass,8);
   }
   roll=.36;pivot=[0,.028,d===2?.56:.47];
  }else if(cls==='cadi'){
   const h=[.46,.52,.50,.57,.56,.62,.65,.69][t],w=[.037,.054,.064,.079,.098,.104,.12,.134][t];
   stem(-.19,h-.072,.029);clasp(-.132);clasp(.12);
   if(t<2){face([[h-.18,0,0],[h-.096,0,w],[h-.027,t*.019,w*.76],[h,t*.04,0]],pale);}
   else{
    const k=[1,2,2,3,3,4,4,5][t],a=t===5?.73:.16;
    for(let i=0;i<k;i++){
     const r=i/k*Math.PI*2+a,x=Math.cos(r),y=Math.sin(r);
     ribs([[0,0,h-.24,.025],[x*w*.55,y*w*.55,h-.18,.027],[x*w,y*w,h-.071,.021],[x*w*.83,y*w*.83,h+.025+(i%2?.029:0),0]],i%2?pale:mid,5);
    }
    face([[h-.162,0,0],[h-.085,0,w*.53],[h-.014,0,w*.31],[h+.013,0,0]],accent);
    if(t===3||t===5||t===7)band(0,0,h-.072,w*.96,.069,.011,pale,9);
    if(high){band(0,.036,h-.135,w*.83,.102,.013,gilt,11);for(let j=0;j<t-3;j++)inset(.009,h-.325+j*.031,.012,.031);}
   }
   roll=.77;pivot=[0,.038,h-.073];
  }else if(cls==='rahip'){
   const a=[
    [1.025,.36,.133,.075],[1.103,.39,.16,.083],[1.12,.455,.155,.092],[1.14,.468,.196,.076],
    [1.13,.505,.228,.083],[1.18,.50,.195,.12],[1.17,.547,.233,.108],[1.213,.56,.252,.103]
   ];
   const [h,s,arc,w]=a[t];
   stem(-.338,h+.002,.034);for(const z of [-.254,-.18,.105,.24,.62])clasp(z,.044);
   const blade=[[.036,0,h-.125,0],[0,0,h,w*.93],[-s*.31,0,h+arc*.21,w],[-s*.63,0,h+arc*.06,w*.86],[-s*.86,0,h-arc*.52,w*.64],[-s,0,h-arc*(t%2?1.2:.93),0]];
   ribs(blade,pale,5,.31);
   if(t>=2)ribs(blade.map(([x,y,z,r])=>[x*.98,y+.019,z-.025,r*.6]),mid,4,.38);
   if(t>=3)ribs([[.005,0,h-.17,.025],[.073,0,h+.016,.041],[.10,0,h+arc*.39,.029],[.026,0,h+arc*.56,0]],accent,5,.47);
   if(strong)ribs([[0,0,h-.18,.023],[-s*.24,.025,h-.24,.038],[-s*.45,.021,h-.26,.042],[-s*.61,0,h-.29,0]],mid,5,.6);
   if(high){
    band(-s*.23,.019,h-.084,s*.19,.10,.013,accent,9);
    ribs([[0,-.027,h-.073,.021],[-s*.33,-.033,h+arc*.38,.028],[-s*.71,-.029,h+arc*.28,.017],[-s*.86,0,h+arc*.08,0]],pale,4);
   }
   pivot=[-.008,.045,h-.136];
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
  if(roll)g.rotateZ(roll);if(bowy)g.rotateY(bowy);
  if(roll||bowy)new THREE.Vector3(...pivot).applyEuler(new THREE.Euler(0,bowy,roll)).toArray(pivot);
  return {g,pivot,bowString};
 }
 const classes=['sovalye','bekci','avci','arbalet','rahibe','dansci','cadi','rahip'];
 const combat={
  bekci:{arc:'z_savur'},rahip:{arc:'r_kesik'},
  avci:{source:'Gölge Yayı',skill209:'a_hizli'},
  arbalet:{source:'Kıyamet Arbaleti',skill209:'b_atis',kind:'arrowbig'},
  rahibe:{source:'Kızıl Gönder',skill209:'m_firlat',kind:'arrowbig'},
  dansci:{source:'Ay Kanatları',skill209:'y_yay',kind:'sword'},
  cadi:{source:'Kıyamet Asası',skill209:'c_kivilcim'}
 };
 for(let i=0;i<classes.length;i++){
  const cls=classes[i],d=GEAR222[cls],p=metals[i],rules=combat[cls]||{};
  const names=d.weapon.concat(KALIP247[cls]);
  for(let t=0;t<names.length;t++){
   const base=names[t],stage=t<8?t:[0,4,7][t-8],life=.145+stage*.009;let art;
   const kit={base,cls,m:d.m,life,...rules,km224:true,shine(k){
    const u=k.t/life,v=u*u,a=k.hit224,a2=k.twin224;
    a.visible=u>0;if(a2)a2.visible=a.visible;
    if(a.visible){
     const s=.65+(1-u)*.65,m=a.material;
     a.scale.set(s, s*.58, s*(1+((stage%3)*.21)));a.rotation.z=(stage-3)*.19*(1-u);
     if(a2){a2.scale.copy(a.scale);a2.rotation.z=a.rotation.z;}
     m.opacity=Math.min(.64,u*(.29+stage*.042));
     m.color.copy(k.flash224).lerp(k.light224,(1-v)*.45);
    }
   },make(it){
    if(!art)art=forge(t,p,cls);
    const w=new THREE.Group();w.name=base;w.userData.silah72=1;
    const mat=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:11+stage*2,specular:0x21252a,emissive:0x040405,side:THREE.DoubleSide});
    mat.userData.tx13=1;mesh(art.g,mat,w).userData.ol=1;
    const e=new THREE.Mesh(stage>=5?new THREE.TorusGeometry(.038+stage*.004,.005,4,6+stage):new THREE.OctahedronGeometry(.030+stage*.004),new THREE.MeshBasicMaterial({
     color:p[3],transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide
    }));
    e.position.fromArray(art.pivot);e.visible=false;w.add(e);
    if(art.bowString){
     const [x,lo,hi,z]=art.bowString;
     const g=new THREE.BufferGeometry(),a=new THREE.Float32BufferAttribute([x,lo,z,x,0,z,x,hi,z],3);
     g.setAttribute('position',a.setUsage(THREE.DynamicDrawUsage));
     const m=new THREE.LineBasicMaterial({color:t<3?0x969078:0xb6aa89});
     m.addEventListener('dispose',()=>g.dispose());
     const line=new THREE.Line(g,m);line.frustumCulled=false;line.name='kiris224';w.add(line);
     w.string214={a,x,z,drawn:false};
    }
    w.kor182={hit224:e,flash224:new THREE.Color(stage<2?p[2]:p[3]),light224:new THREE.Color(p[2]),t:0,cast:null,shots:new WeakSet(),marks:new WeakSet()};
    return w;
   }};
   if(rules.source)kit.projectile=KIT182.get(rules.source)?.projectile;
   if(rules.source&&!kit.projectile)throw new Error('224 temas rotası yok: '+rules.source);
   KIT182.set(base,kit);
  }
 }
 const equip=setWeapon;setWeapon=function(r,m){
  const out=equip.apply(this,arguments),k=r?.weapon?.kor182;
  if(r===P?.rig&&m==='blades'&&k?.kit?.km224&&r.weaponL10){
   const left=r.weaponL10;
   left.clear();left.name=k.kit.base;
   for(const o of r.weapon.children){const twin=o.clone(false);left.add(twin);if(o===k.hit224)k.twin224=twin;}
  }
  return out;
 };
}
/* Silüet çantada da okunur; nadirlik rengi bu ikonun şekli değildir. */
{
 const marks=[
  '<path d="M0 1L-3 6L0 13L3 6Z" fill="currentColor"/>',
  '<path d="M-2 13L-4 7L-2 1L1 6L5 3L4 8L1 13Z" fill="currentColor"/>',
  '<path d="M0 1L-5 7L0 14L5 7Z M0 4L3 7L0 11L-3 7Z" fill="currentColor" fill-rule="evenodd"/><path d="M0 6L1 7L0 9L-1 7Z" fill="currentColor"/>'
 ];
 const prev=iconSVG;
 iconSVG=function(it){
  const i=SPEAR241.indexOf(it?.base);
  return i<0?prev.apply(this,arguments):'<svg viewBox="0 0 24 24" data-spear241="'+i+'"><g transform="translate(18 3) rotate(40)">'+marks[i]+'<path d="M0 12V23" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></g></svg>';
 };
}
{
 const marks=[
  '<path d="M5 4Q19 12 5 20L9 12Z" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  '<path d="M5 3L13 6L19 10L17 12L19 14L13 18L5 21L9 12Z M7 6L14 9L16 12L14 15L7 18L10 12Z" fill="currentColor" fill-rule="evenodd"/>',
  '<path d="M5 2L16 5L20 11L18 13L20 16L15 21L5 22L9 12Z M7 5L14 7L16 10L12 12L17 14L14 18L7 20L11 12Z" fill="currentColor" fill-rule="evenodd"/>'
 ];
 const prev=iconSVG;
 iconSVG=function(it){
  const j=BOW242.indexOf(it?.base);
  return j<0?prev.apply(this,arguments):'<svg viewBox="0 0 24 24" data-bow242="'+j+'">'+marks[j]+'</svg>';
 };
}
{
 const marks=[
  '<path d="M6 19l2-6 6-8 4-3-1 6-6 8-5 3zm-3 2 4-4 2 2-4 4z" fill="currentColor"/>',
  '<path d="M7 18 4 11 3 6l3 3 4 2 6-7 5-2-2 6-5 4-3 5-4 1zm-4 4 3-5 3 2-4 4z" fill="currentColor"/>',
  '<path d="M5 18 4 12 6 5 10 2 9 7l3 3 5-5 5-2-2 6-7 8-5 2-3-1zm3-3 3-1 3-4-2 1-3-1-1 5zm-5 7 3-5 3 2-4 4z" fill="currentColor" fill-rule="evenodd"/>'
 ];
 const prev=iconSVG;
 iconSVG=function(it){
  const j=DANCE245.indexOf(it?.base);
  return j<0?prev.apply(this,arguments):'<svg viewBox="0 0 24 24" data-dance245="'+j+'">'+marks[j]+'</svg>';
 };
}
{
 const marks=[
  '<path d="M17 3 18 6 15 11 5 22 3 20l9-12z" fill="currentColor"/>',
  '<path d="M14 1l1 4 2 2 5-2-2 4-5 3L5 22l-2-2 10-10-1-4z" fill="currentColor"/>',
  '<path d="M16 1l5 2 1 5-4 5-5 1-8 8-2-2 8-9 1-6 4-4zm0 3-2 4 1 3 3-2 1-4z" fill="currentColor" fill-rule="evenodd"/>'
 ];
 const before=iconSVG;
 iconSVG=function(it){
  const j=STORM246.indexOf(it?.base);
  return j<0?before.apply(this,arguments):'<svg viewBox="0 0 24 24" data-storm246="'+j+'">'+marks[j]+'</svg>';
 };
}
