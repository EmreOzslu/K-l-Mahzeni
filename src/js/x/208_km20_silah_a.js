/* 208 · Mahzen alametleri. Yedi eski tabanın yalnız eldeki görünüşü;
   bir sabit kabartma ve bir hareketli mühür. Nadir kalıp da aynı eşya. */
{
 const ink=0x383043,iron=0x616270,ash=0x93989e,pearl=0xe0dcd6,bronze=0xb67e4e,gold=0xe6be78,
  teal=0x73c5bb,sea=0x326873,rust=0x9c4834,vermilion=0xef7149,plum=0x795987,mist=0xaebde0;
 const sides=[-1,1];
 // Z boyunca merkez, yarı genişlik ve bombe. İki yüzü de ayrı ışık alır.
 function relief(){
  const xyz=[],rgb=[],tint=new THREE.Color();
  function triangle(a,b,c,l){
   xyz.push(...a,...b,...c);
   for(let i=0;i<3;i++)rgb.push(tint.r*l,tint.g*l,tint.b*l);
  }
  function leaf(color,rows){
   tint.setHex(color).convertSRGBToLinear();
   let prev,wide;
   for(const [z,x,w=0,h=w,y=0] of rows){
    const ring=[[x+w,y,z],[x+w*.52,y+h*.84,z],[x-w*.42,y+h,z],[x-w,y,z],[x-w*.42,y-h,z],[x+w*.52,y-h*.84,z]];
    if(prev)for(let i=0;i<6;i++){
     const j=(i+1)%6,l=i===0||i===5?.93:i===1||i===4?.65:.39;
     if(wide)triangle(prev[i],prev[j],ring[j],l);
     if(w)triangle(prev[i],ring[j],ring[i],l);
    }
    prev=ring;wide=w;
   }
  }
  function jewel(c,x,z,w,h,d=w,y=0){leaf(c,[[z-h,x,0,0,y],[z,x,w,d,y],[z+h,x,0,0,y]]);}
  // Nefes alan boşluklar: aynı yüzeyin önüne saydam bir disk bindirme.
  function halo(c,x,z,rx,rz,w,t=8){
   tint.setHex(c).convertSRGBToLinear();
   let prev;
   for(let i=0;i<=t;i++){
    const a=i*Math.PI*2/t,u=Math.cos(a),v=Math.sin(a);
    const ring=[[1,0],[0,1],[-1,0],[0,-1]].map(([r,h])=>[x+u*(rx+w*r),h*w*1.2,z+v*(rz+w*r)]);
    if(prev)for(let j=0;j<4;j++){
     const k=(j+1)%4,l=(j===0||j===3)?.85:.48;
     triangle(prev[j],prev[k],ring[k],l);triangle(prev[j],ring[k],ring[j],l);
    }
    prev=ring;
   }
  }
  function finish(roll){
   const g=new THREE.BufferGeometry();
   g.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
   g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
   return g.rotateZ(roll);
  }
  return {leaf,jewel,halo,finish};
 }
 function register(base,cls,m,z,roll,life,carve,move,extra){
  const cache=[];
  function make(it){
   const rare=+(it.rar>=2),w=new THREE.Group();
   if(!cache[rare]){
    const a=relief(),b=relief();
    const long=m==='spear',low=long?-.4:-.15,end=long?1.04:m==='flail'?.43:.16;
    a.leaf(ink,[[low,0],[low+.047,0,.044],[-.08,0,.033],[.081,0,.036],[end,0,.031],[end+.036,0]]);
    for(const h of [low+.045,-.081,.084,end])a.jewel(bronze,0,h,.046,.025);
    if(long)for(const h of [-.23,.58,.87,.92])a.jewel(ash,0,h,.043,.043);
    carve(a,b,rare);
    cache[rare]=[a.finish(roll),b.finish(roll)];
   }
   w.name=base;w.userData.silah72=1;
   const part=(i,h)=>{
    const mat=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:23,specular:0x191721,emissive:0x030305});
    mat.userData.tx13=1;
    const o=mesh(cache[rare][i],mat,w,0,0,h);o.userData.ol=1;return o;
   };
   part(0,0);w.kor182={mark:part(1,z),t:0,cast:null};return w;
  }
  const kit={base,cls,m,life,make,...extra,shine(k){
   const u=k.t/life,p=4*u*(1-u);
   move(k.mark,p,u,1);if(k.twin)move(k.twin,p,u,-1);
   k.mark.material.specular.setHex(0x191721).addScalar(.26*u*u);
  }};
  KIT182.set(base,kit);return kit;
 }
 // Şövalye · İçi boş katedral penceresi. Üç yüzer taş tek çan gibi yükselir.
 register('Çelik Kılıç','sovalye','sword',.59,.32,.21,(a,b,rare)=>{
  a.jewel(iron,0,.157,.134,.122,.058);
  a.jewel(gold,0,.155,.056,.084,.071);
  for(const d of sides){
   a.leaf(ash,[[.094,0],[.233,d*.079,.058,.044],[.32,d*.097,.041,.039],[.77,d*.078,.031,.029],[.89,d*.065,.042,.028],[1.027,0]]);
   a.leaf(pearl,[[.219,d*.119],[.302,d*.136,.014,.019],[.77,d*.108,.011,.015],[.89,d*.103,.012,.017],[1.026,0]]);
   a.leaf(bronze,[[.063,d*.18],[.121,d*.105,.059,.048],[.173,d*.061,.073,.031],[.224,0]]);
   if(rare){
    a.leaf(iron,[[.054,d*.221],[.16,d*.177,.044,.03],[.258,d*.172,.023,.022],[.42,d*.199]]);
    a.jewel(gold,d*.177,.167,.031,.081,.043);
    a.leaf(gold,[[.735,d*.08],[.806,d*.128,.025,.017],[.944,d*.143]]);
   }
  }
  for(const i of [-1,0,1])b.jewel(i?gold:teal,0,.172*i,i?.029:.052,i?.07:.093,.04);
 },(o,p)=>{o.position.z=.59+.071*p;o.scale.x=1+.29*p;});
 // Bekçi · Paslı gün çarkı, yosun tutan kıvrım ve nöbet feneri.
 const swing={arc:'z_savur'};
 register('Pas Topuzu','bekci','flail',.591,.42,.25,(a,b,rare)=>{
  a.jewel(rust,0,.371,.12,.127,.062);a.jewel(gold,0,.369,.046,.091,.076);
  a.halo(iron,0,.591,.19,.193,.047,10);
  a.halo(rust,0,.591,.148,.151,.025,10);
  for(let i=0;i<10;i++){
   const r=i*.628319,x=Math.cos(r),y=Math.sin(r);
   a.jewel(i%2?bronze:ash,x*.189,.591+y*.193,.035,.045,.079);
   if(rare&&i%2===0)a.halo(bronze,x*.242,.591+y*.242,.056,.061,.019,6);
  }
  b.jewel(vermilion,0,0,.065,.118,.075);
  for(const d of sides)b.jewel(gold,d*.088,0,.024,.044,.028);
 },(o,p,u)=>{o.rotation.y=.87*p*(2*u-1);o.scale.y=1+.37*p;},swing);
 register('Kanca Gürzü','bekci','flail',.626,.43,.23,(a,b,rare)=>{
  a.leaf(sea,[[.23,0],[.397,.025,.109,.079],[.531,.13,.09,.063],[.648,.172,.06,.059],[.75,.125,.043,.047],[.814,.035]]);
  a.leaf(pearl,[[.336,.108],[.502,.189,.046,.029],[.649,.226,.034,.021],[.76,.16,.032,.025],[.821,.042]]);
  a.leaf(bronze,[[.54,-.149],[.656,-.141,.052,.051],[.756,-.088,.096,.063],[.819,.027,.073,.042],[.831,.101]]);
  a.jewel(teal,-.141,.643,.024,.057,.064);
  for(let i=0;i<(rare?5:2);i++){
   const z=.304+i*.051,x=-.077-.034*i;
   a.leaf(i%2?ash:sea,[[z-.056,0],[z,x,.048,.034],[z+.108,x-.068]]);
  }
  b.jewel(teal,0,0,.064,.103,.057);b.jewel(gold,0,.003,.026,.062,.073);
 },(o,p)=>{o.position.x=-.042*p;o.rotation.z=-.72*p;},swing);
 register('Bekçi Topuzu','bekci','flail',.585,.63,.2,(a,b,rare)=>{
  a.jewel(iron,0,.402,.165,.087,.096);
  a.jewel(ash,0,.754,.186,.079,.114);
  a.jewel(bronze,0,.795,.133,.049,.112);
  a.halo(gold,0,.863,.051,.062,.015);
  for(const d of sides){
   a.leaf(bronze,[[.372,0],[.444,.134*d,.035,.036],[.67,.161*d,.041,.059],[.74,.104*d,.052,.051],[.784,0]]);
   a.jewel(ink,d*.153,.62,.038,.089,.084);
   if(rare){
    a.leaf(ash,[[.398,d*.067],[.486,d*.214,.053,.032],[.682,d*.269,.026,.03],[.719,d*.238]]);
    a.jewel(gold,d*.232,.541,.026,.071,.05);
    a.jewel(rust,d*.218,.402,.023,.072,.027);
   }
  }
  b.jewel(rust,0,.013,.102,.153,.083);
  b.jewel(gold,0,-.017,.069,.101,.103);
  b.jewel(pearl,0,-.016,.029,.069,.121);
 },(o,p,u)=>{o.rotation.y=.34*p*Math.sin(2*Math.PI*u);o.position.z=.585-.039*p;},swing);
 // Mızrakçı · Birinde ayın altında rüzgârda asılı sırma, diğerinde kıyı mercanı.
 const line={projectile:KIT182.get('Falanks Kargısı').projectile};
 const moon=register('Uzun Kargı','rahibe','spear',1.27,.72,.22,(a,b,rare)=>{
  a.jewel(bronze,0,1.05,.067,.121,.052);
  for(const d of sides){
   a.leaf(d===1?pearl:ash,[[1.015,0],[1.117,d*.087,.052,.049],[1.277,d*.119,.036,.038],[1.41,d*.083,.027,.031],[1.552,0]]);
   a.leaf(gold,[[1.015,0],[1.112,d*.086,.018,.062],[1.28,d*.119,.009,.046],[1.46,d*.055]]);
   if(rare){
    a.leaf(sea,[[.647,d*.184],[.793,d*.127,.038,.019],[.929,d*.166,.028,.017],[1.086,d*.093,.027,.014],[1.16,d*.084]]);
    a.leaf(gold,[[.69,d*.185],[.79,d*.16,.013,.012],[.928,d*.188,.013,.011],[1.064,d*.129]]);
    a.jewel(teal,d*.129,.96,.031,.081,.029);
   }
  }
  b.halo(bronze,0,0,.057,.114,.017);
  b.jewel(teal,0,.007,.034,.087,.047);
  b.jewel(pearl,0,.028,.014,.023,.063);
 },(o,p)=>{o.rotation.z=p*1.27;o.position.z=1.27+.033*p;},line);
 const reef=register('Yaban Zıpkını','rahibe','spear',1.225,.71,.24,(a,b,rare)=>{
  a.leaf(sea,[[.848,0],[1.034,0,.086,.048],[1.127,0,.104,.052],[1.186,0]]);
  a.jewel(gold,0,1.077,.044,.084,.066);
  for(const d of sides){
   const h=d===1?.073:0;
   a.leaf(rust,[[.998,0],[1.096,d*.089,.067,.039],[1.22,d*.117,.038,.039],[1.293+h,d*.16,.036,.023],[1.433+h,d*.145]]);
   a.leaf(vermilion,[[1.144,d*.1],[1.233,d*.178,.032,.023],[1.316,d*.224,.029,.027],[1.348,d*.209]]);
   a.jewel(pearl,d*.154,1.354+h,.024,.065,.031);
   a.jewel(bronze,d*.123,1.195,.025,.051,.053);
   if(rare)for(let i=0;i<3;i++){
    const x=d*(.109+i*.061),z=1.123+i*.022;
    a.leaf(i===1?bronze:sea,[[z-.172,x],[z-.048,x,.04,.021],[z+.048,x,.025,.019],[1.24,d*.131]]);
    a.jewel(teal,x,z-.094,.021,.047,.032);
   }
  }
  b.jewel(pearl,0,.012,.068,.123,.056);
  b.jewel(sea,0,.012,.039,.084,.073);
  b.jewel(gold,0,.012,.021,.054,.089);
 },(o,p)=>{o.scale.set(1-.23*p,1+.13*p,1+.31*p);o.rotation.y=.22*p;},line);
 // Yalnız bu iki armanın özgün kullanımına Falanks'ın doğrudan temas filtresi.
 const cast=uCast;uCast=function(s){
  const k=P?.rig?.weapon?.kor182,out=cast.apply(this,arguments);
  if(k?.kit===moon||k?.kit===reef){k.cast=s?.sk===SKILLS.m_durtus?s:null;k.stamp=P.actStamp;}
  return out;
 };
 // Dansçı · Eğik gümüş aynalar. İki elde zıt yönlerde kapanıp açılırlar.
 const mirror=register('Gümüş Yansımalar','dansci','blades',.325,1.01,.19,(a,b,rare)=>{
  a.jewel(plum,0,.146,.091,.116,.056);
  a.halo(mist,0,.323,.145,.173,.034,6);
  a.halo(ink,0,.323,.112,.144,.017,6);
  for(const d of sides){
   a.jewel(pearl,.144*d,.325,.03,.089,.047);
   a.jewel(gold,.144*d,.325,.019,.041,.061);
   if(rare){
    a.leaf(plum,[[.131,0],[.192,d*.126,.066,.037],[.338,d*.212,.025,.033],[.452,d*.187]]);
    a.leaf(mist,[[.192,d*.169],[.274,d*.205,.021,.031],[.355,d*.226]]);
    a.jewel(pearl,d*.18,.236,.022,.044,.051);
   }
  }
  b.jewel(pearl,0,0,.073,.117,.046);
  b.jewel(plum,0,0,.054,.095,.063);
  b.jewel(mist,0,0,.039,.072,.074);
 },(o,p,u,d)=>{o.rotation.z=d*1.45*p;},{arc:'y_kesik'});
 const equip=setWeapon;setWeapon=function(r,m){
  const out=equip.apply(this,arguments),k=r?.weapon?.kor182;
  if(m==='blades'&&r===P?.rig&&k?.kit===mirror&&r.weaponL10){
   const left=r.weaponL10;
   left.clear();left.name=mirror.base;
   for(const o of r.weapon.children){
    const twin=o.clone(false);left.add(twin);if(o===k.mark)k.twin=twin;
   }
  }
  return out;
 };
}
