/* 209 · Dört sınıfın tılsımları. Yalnız kayıtlı tabanlar, 182'nin kimlik ve temas süzgeci.
   Gövde ve canlanan motif iki ayrı çizim; her görünüş ilk kuşanmada bir kez oyulur. */
{
 const ink=0x272336,slate=0x514e63,brass=0xb88752,gold=0xf4d499,bone=0xd9c8a9,
  amber=0xf89346,ember=0xac3c25,sky=0x87c5ed,blue=0x416488,ice=0xd2efff,
  plum=0x763049,rose=0xe05c66,moss=0x547059,mint=0xa6d7ac,bark=0x71483c;
 const hands={
  staff:['Kıyamet Asası','c_kivilcim'],wand:['Kan Değneği','r_mizrak','spear'],
  bow:['Gölge Yayı','a_hizli'],dagger:['Kıyamet Dişi','a_bicak'],
  xbow:['Kıyamet Arbaleti','b_atis','arrowbig']
 };
 function carve(art,rich,pivot){
  const bits=[[],[]],die=new THREE.OctahedronGeometry(),tile=new THREE.BoxGeometry();
  function add(i,c,g,x,y,z,w,h,l,a=0,r=0,b=0){
   const p=PT(g,x,y,z,r,a,b,w,h,l);p.c=c;bits[i].push(p);
  }
  const leaf=(c,...v)=>add(0,c,die,...v),mark=(c,...v)=>add(1,c,die,...v),
   box=(c,...v)=>add(0,c,tile,...v);
  function vein(c,r,...points){
   const curve=new THREE.CatmullRomCurve3(points.map(v=>new THREE.Vector3(...v)));
   add(0,c,new THREE.TubeGeometry(curve,points.length*2,r,5),0,0,0,1,1,1);
  }
  function stem(c,end){
   const low=end>.55?-.304:-.155;
   add(0,c,new THREE.CylinderGeometry(.025,.032,1,7),0,0,(end+low)/2,1,end-low,1,0,Math.PI/2);
   for(const z of [low,-.098,.101,end-.028])leaf(brass,0,0,z,.052,.052,.034);
   leaf(c,0,0,low-.025,.042,.042,.078);
  }
  art({rich,leaf,box,vein,stem,mark});
  return bits.map((list,i)=>{
   const g=mergeParts(list),rgb=new Float32Array(g.attributes.position.count*3),col=new THREE.Color();let n=0;
   for(const p of list){
    col.setHex(p.c).convertSRGBToLinear().multiplyScalar(i?.85:.71);
    const end=n+(p.g.index?p.g.index.count:p.g.attributes.position.count);
    for(;n<end;n++)col.toArray(rgb,n*3);
   }
   if(i)g.translate(-pivot[0],-pivot[1],-pivot[2]);
   g.setAttribute('color',new THREE.BufferAttribute(rgb,3));return g;
  });
 }
 function charm(base,cls,m,pivot,glow,life,spin,lift,art){
  const [source,skill,kind]=hands[cls==='rahip'?'wand':cls==='cadi'?'staff':m],
   cache=[],light=new THREE.Color(glow);
  function make(it){
   const i=+(it.rar>=2),geo=cache[i]||(cache[i]=carve(art,i,pivot)),w=new THREE.Group();
   w.name=base;w.userData.silah72=1;
   function part(g){
    const mat=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:21,specular:0x181416,emissive:0x030304});
    mat.userData.tx13=1;const obj=mesh(g,mat,w);obj.userData.ol=1;return obj;
   }
   part(geo[0]);const gem=part(geo[1]);gem.position.fromArray(pivot);
   w.kor182={gem,t:0,cast:null,shots:new WeakSet(),marks:kind?new WeakSet():null};return w;
  }
  KIT182.set(base,{base,cls,m,make,life,skill209:skill,kind,projectile:KIT182.get(source).projectile,shine(k){
   const u=k.t/life,f=4*u*(1-u),g=k.gem;
   g.rotation.y=spin*f;g.position.y=pivot[1]+lift*f;g.scale.setScalar(1+.1*f);
   g.material.emissive.setHex(0x030304).lerp(light,u*u);
  }});
 }
 // Külün içinde açık bir lale; üst halkada asılı üç kor.
 charm('Kül Asası','cadi','staff',[0,0,.906],0xd86328,.23,.39,.028,({rich,stem,vein,leaf,mark})=>{
  stem(bark,.72);
  for(const d of [-1,1]){
   vein(slate,.035,[0,0,.62],[.074*d,0,.767],[.133*d,0,.9],[.118*d,0,1.058]);
   leaf(ember,.108*d,0,.825,.056,.039,.162,.41*d);
   leaf(brass,.119*d,0,1.014,.032,.043,.124,-.13*d);
   leaf(gold,.115*d,0,.94,.016,.052,.051);
   mark(amber,.064*d,0,.919+.046*d,.019,.027,.052,.36*d);
   if(rich)for(let j=0;j<3;j++){
    leaf(ink,(.137+.024*j)*d,.013*j,.803+.056*j,.043,.041,.127,.68*d);
    leaf(amber,(.148+.024*j)*d,.013*j,.814+.056*j,.017,.054,.068,.68*d);
   }
  }
  leaf(brass,0,0,.7,.083,.054,.108);leaf(ink,0,0,.725,.069,.066,.065);
  mark(ember,0,0,.901,.062,.048,.144,-.23);mark(gold,0,0,.893,.034,.055,.091,-.23);
 });
 // Yıldız: birbirine dik iki pusula gülü ve kopuk yıldız tozu.
 charm('Yıldız Değneği','cadi','wand',[0,0,.518],0x84c7ff,.26,1.08,.008,({rich,leaf,stem,mark})=>{
  stem(blue,.37);leaf(brass,0,0,.297,.058,.059,.124);
  for(let i=0;i<8;i++){
   const a=Math.PI*i/4,s=Math.sin(a),c=Math.cos(a),r=i%2?.109:.139;
   leaf(i%2?blue:brass,s*r,0,.518+c*r,.047,.032,i%2?.067:.12,a);
   leaf(i%2?sky:ice,s*r,0,.518+c*r,.021,.039,i%2?.05:.091,a);
   if(rich&&i%2){
    leaf(gold,.224*s,0,.518+.224*c,.023,.023,.047,a);
    leaf(ice,.263*s,0,.518+.263*c,.011,.012,.021,a);
   }
   mark(i%2?sky:ice,s*.046,0,.518+c*.046,.021,.06,.065,a+.48);
  }
  mark(blue,0,0,.518,.061,.074,.061);mark(gold,0,0,.518,.025,.081,.025);
 });
 // Kemik Yay: fosil kaburgalar ve yalnız üstte sallanan adaçayı yaprakları.
 charm('Kemik Yay','avci','bow',[0,.44,.052],0xa0bf6f,.21,-.53,.017,({rich,leaf,vein,mark})=>{
  vein(bark,.034,[0,-.163,0],[0,0,0],[0,.163,0]);
  for(const d of [-1,1]){
   vein(bone,.033,[0,.103*d,0],[0,.267*d,.087],[0,.416*d,.076],[0,.604*d,-.055]);
   for(let j=0;j<4;j++){
    const y=(.167+.092*j)*d,z=[.035,.086,.091,.046][j];
    leaf(j%2?brass:bark,0,y,z,.049,.041,.056,0,.36*d);
    leaf(bone,0,y+.037*d,z+.02,.041,.072,.035,0,(.54-j*.19)*d);
    if(rich){
     leaf(bone,0,y+.047*d,z+.065,.031,.103,.025,0,.83*d);
     leaf(brass,0,y+.076*d,z+.098,.033,.032,.019,0,.83*d);
    }
   }
   leaf(bark,0,.58*d,-.039,.04,.082,.044,0,-.6*d);
   leaf(bone,0,.61*d,-.036,.031,.078,.021,0,.07*d);
   leaf(moss,0,.133*d,.006,.054,.068,.04,0,.49*d);
  }
  for(const d of [-1,1]){
   mark(moss,d*.038,.41,-.01,.025,.065,.04,0,.82);
   mark(mint,d*.049,.433,.011,.016,.049,.022,0,.82);
  }
 });
 // Fırtına Yayı: şimşek çizgisinin iki yakasında birbirinden kopuk gök taşları.
 charm('Fırtına Yayı','avci','bow',[0,0,.125],0x74b7ec,.17,.66,.009,({rich,leaf,vein,mark})=>{
  vein(ink,.033,[0,-.169,0],[0,0,0],[0,.169,0]);
  for(const d of [-1,1]){
   leaf(brass,0,.121*d,0,.051,.053,.049);
   leaf(blue,0,.224*d,.061,.055,.149,.056,0,.66*d);
   leaf(ice,0,.268*d,.106,.041,.11,.033,0,.66*d);
   leaf(slate,0,.381*d,.087,.053,.132,.059,0,-.67*d);
   leaf(blue,0,.535*d,.013,.039,.144,.047,0,-.27*d);
   leaf(gold,0,.648*d,-.018,.022,.06,.024,0,-.25*d);
   leaf(sky,0,.407*d,.045,.065,.042,.036);
   mark(ice,0,.313*d,.117,.071,.073,.041,0,.71*d);
   if(rich)for(let j=0;j<3;j++){
    const y=(.277+.096*j)*d,z=.217-.027*j;
    leaf(blue,0,y,z,.041,.098,.029,0,-.42*d);
    leaf(sky,0,y,z,.052,.058,.017,0,-.42*d);
    leaf(gold,0,y-.051*d,z+.064,.016,.026,.015,0,-.42*d);
   }
  }
 });
 // Zehir Dişi: açık orkide, iç içe iki yeşil dil, asimetrik çanak.
 charm('Zehir Dişi','avci','dagger',[.024,0,.263],0x85c746,.18,-.29,.008,({rich,stem,leaf,mark,vein})=>{
  stem(bark,.161);
  leaf(moss,-.044,0,.323,.088,.048,.21,-.32);
  leaf(mint,-.07,0,.474,.05,.031,.174,.23);
  leaf(ice,-.045,0,.573,.022,.019,.106,.38);
  leaf(slate,.041,0,.364,.039,.033,.13,.32);
  for(const d of [-1,1]){
   leaf(brass,.09*d,0,.162,.047,.035,.121,1.08*d);
   leaf(plum,.117*d,0,.21,.039,.049,.111,.39*d);
   mark(mint,.026,.043*d,.271,.039,.021,.071,.31);
   if(rich){
    vein(moss,.016,[0,.028*d,.14],[-.173,.042*d,.238],[-.182,.036*d,.381],[-.139,.016*d,.449]);
    leaf(gold,-.17,.04*d,.345,.021,.023,.053,.14);
    leaf(mint,.114,.019*d,.431,.025,.021,.08,-.09);
   }
  }
 });
 // Kuşatma: iki bazalt burç, muhafız pencereleri ve havada duran tunç çan.
 charm('Kuşatma Arbaleti','arbalet','xbow',[0,.085,.394],0xf5b15f,.21,.26,.036,({rich,leaf,box,mark})=>{
  box(bark,0,0,.087,.078,.073,.416);box(brass,0,.005,.165,.104,.083,.045);
  box(ink,0,.004,.356,.55,.093,.122);box(brass,0,.056,.33,.52,.021,.032);
  for(const d of [-1,1]){
   const x=.227*d;
   box(slate,x,.019,.361,.151,.127,.322);
   for(const z of [.234,.451])box(brass,x,.026,z,.166,.141,.031);
   box(ink,x,.083,.362,.099,.021,.14);
   leaf(gold,x,.099,.374,.033,.018,.066);
   for(const t of [-1,1])box(slate,x+.059*t,.041,.532,.049,.119,.083);
   box(brass,.09*d,.019,.439,.037,.087,.189,.26*d);
   if(rich){
    box(ink,.334*d,.019,.317,.074,.093,.221,.15*d);
    box(brass,.339*d,.02,.34,.086,.097,.037,.15*d);
    leaf(bone,.342*d,.079,.387,.034,.024,.1,.15*d);
    leaf(ember,.312*d,.016,.187,.047,.029,.111,.15*d);
   }
  }
  mark(brass,0,.085,.394,.095,.055,.133);
  mark(gold,0,.111,.39,.054,.047,.079);
  mark(amber,0,.096,.509,.032,.035,.047);
 });
 // Kül: ocağın çevresinde içe katlanmış güve kanatları.
 charm('Kül Arbaleti','arbalet','xbow',[0,.08,.35],0xfa6e21,.24,-.49,.019,({rich,vein,leaf,box,mark})=>{
  box(ink,0,0,.11,.074,.072,.436);
  for(const z of [-.073,.084,.196])leaf(brass,0,0,z,.067,.063,.047);
  leaf(slate,0,0,.348,.166,.084,.269);
  for(const d of [-1,1]){
   vein(brass,.022,[0,.019,.167],[.138*d,.02,.243],[.28*d,.015,.414],[.273*d,0,.55]);
   for(let i=0;i<3;i++){
    const x=(.131+.051*i)*d,z=.367+.034*i;
    leaf(i===1?ember:slate,x,.033,z,.073,.042,.191,(.27+.15*i)*d);
    leaf(i===1?amber:brass,x,.055,z,.029,.032,.121,(.27+.15*i)*d);
   }
   leaf(ink,.16*d,.009,.226,.082,.043,.144,-.79*d);
   leaf(ember,.179*d,.039,.206,.05,.023,.086,-.79*d);
   if(rich){
    leaf(brass,.296*d,.008,.302,.045,.031,.119,-.77*d);
    leaf(ember,.354*d,.002,.277,.044,.025,.099,-.59*d);
    leaf(gold,.323*d,.03,.297,.016,.017,.064,-.59*d);
   }
   mark(ember,.044*d,.081,.337,.031,.03,.089,.51*d);
  }
  mark(amber,0,.09,.366,.055,.049,.143);mark(gold,0,.122,.381,.021,.027,.089);
 });
 // Ejder: yeşim maskenin geriye uzanan boynuzları ve kat kat pullar.
 charm('Ejder Arbaleti','arbalet','xbow',[0,.107,.423],0x5dd2bd,.19,.19,.022,({rich,leaf,vein,box,mark})=>{
  box(bark,0,0,.095,.072,.073,.427);
  for(const z of [-.09,.104,.186])box(brass,0,0,z,.086,.084,.024);
  leaf(ink,0,0,.372,.17,.1,.275);leaf(moss,0,.039,.462,.129,.087,.199);
  leaf(brass,0,.058,.583,.083,.049,.087);
  for(const d of [-1,1]){
   vein(bone,.029,[.087*d,.033,.453],[.184*d,.022,.329],[.26*d,.018,.242],[.256*d,0,.103]);
   leaf(gold,.254*d,0,.129,.026,.026,.098,.18*d);
   for(let j=0;j<4;j++){
    const x=d*(.113+.058*j),z=.376-.017*j,r=.46+.14*j;
    leaf(ink,x,.004,z,.066,.065,.171,d*r);
    leaf(moss,x,.036,z,.057,.053,.147,d*r);
    leaf(j%2?brass:mint,x,.081,z,.024,.023,.108,d*r);
    if(rich){
     leaf(brass,x+.039*d,.008,z+.123,.042,.037,.097,.16*d);
     leaf(bone,x+.044*d,.012,z+.148,.022,.041,.069,.16*d);
    }
   }
   mark(mint,.073*d,.102,.445,.027,.029,.053,-.64*d);
  }
  mark(gold,0,.13,.375,.043,.03,.094);
 });
 // Kemik Değnek: dikişli çene maskesi ve yas boncukları.
 charm('Kemik Değnek','rahip','wand',[0,.063,.476],0xc64437,.21,.3,.025,({rich,stem,leaf,box,mark,vein})=>{
  stem(bark,.363);
  leaf(bone,0,0,.477,.143,.091,.171);leaf(slate,0,.028,.397,.102,.044,.081);
  for(const d of [-1,1]){
   leaf(bone,.077*d,.012,.468,.074,.055,.09,-.27*d);
   leaf(ink,.062*d,.056,.478,.045,.023,.046,.49*d);
   mark(rose,.062*d,.073,.478,.017,.013,.021,.49*d);
   leaf(brass,.072*d,.06,.52,.057,.017,.019,-.37*d);
   for(const t of [1,3])box(bone,.018*d*t,.062,.388,.028,.024,t===1?.059:.04);
   if(rich){
    vein(bone,.022,[.072*d,0,.444],[.173*d,.005,.503],[.162*d,0,.595],[.091*d,0,.683]);
    leaf(brass,.167*d,.004,.553,.034,.038,.026);
    leaf(plum,.118*d,.004,.657,.024,.027,.085,-.47*d);
   }
  }
  for(let j=0;j<3;j++)leaf(j===1?brass:plum,-.126,-.016,.42-.045*j,.026,.025,.032);
  mark(plum,0,.074,.457,.018,.012,.029);
 });
 // Mezar Lordu: çift payandalı, çan kuleli bir anıtın içinde salınan kefen.
 charm('Mezar Lordu Asası','rahip','staff',[0,0,.946],0xbb2546,.29,-.41,.006,({rich,stem,leaf,box,mark})=>{
  stem(ink,.763);
  for(const z of [.69,.762,1.083]){
   box(slate,0,0,z,.347,.108,.051);box(brass,0,0,z+.017,.36,.115,.013);
  }
  for(const d of [-1,1]){
   box(ink,.126*d,0,.929,.063,.084,.323);
   box(brass,.126*d,0,.922,.031,.094,.289);
   leaf(bone,.126*d,0,1.12,.054,.042,.139);
   leaf(slate,.093*d,0,1.131,.058,.068,.149,-.87*d);
   leaf(brass,.074*d,0,1.166,.022,.072,.122,-.87*d);
   if(rich){
    box(slate,.175*d,0,.821,.044,.063,.208,.45*d);
    box(ink,.225*d,0,.958,.046,.084,.228);
    leaf(brass,.225*d,0,1.074,.041,.043,.122);
    leaf(plum,.225*d,0,.914,.038,.056,.084);
    leaf(gold,.225*d,0,.914,.015,.064,.036);
   }
   mark(plum,.031*d,0,.919,.027,.028,.112,.24*d);
  }
  leaf(brass,0,0,.715,.128,.058,.126);
  mark(bone,0,0,1.003,.049,.04,.065);mark(rose,0,0,.944,.025,.048,.089);
 });
 // Kül Ölüm: solgun bir güneşin önünde devrilen kızıl tüyler.
 charm('Kül Ölüm Asası','rahip','staff',[0,0,.933],0xc04b31,.255,.86,.013,({rich,stem,leaf,mark,vein})=>{
  stem(slate,.757);
  for(const d of [-1,1]){
   vein(brass,.017,[0,0,.709],[.152*d,.018,.781],[.21*d,0,.927],[.162*d,-.018,1.069],[0,0,1.153]);
   for(let i=0;i<5;i++){
    const a=.46+i*.522,s=Math.sin(a)*d,c=Math.cos(a);
    leaf(i%2?ink:slate,.22*s,0,.933+.22*c,.049,.032,.108,d*(a+.64));
    leaf(i%2?bone:brass,.223*s,0,.933+.223*c,.018,.041,.092,d*(a+.64));
    if(rich){
     leaf(plum,.271*s,0,.933+.271*c,.036,.027,.117,d*(a+.38));
     leaf(rose,.292*s,0,.933+.292*c,.016,.035,.072,d*(a+.38));
    }
   }
  }
  leaf(gold,0,0,1.149,.042,.038,.088);
  for(let j=0;j<7;j++){
   const a=j*2*Math.PI/7;
   mark(j%2?plum:ember,.067*Math.sin(a),0,.933+.067*Math.cos(a),.034,.032,.091,a+.62);
  }
  mark(ink,0,0,.933,.082,.067,.082);mark(rose,0,0,.933,.023,.079,.049);
 });
 // 182'nin doğruladığı hasar anı dışında hareket yok. Aynı kullanımın alan/yankı
 // örnekleri ve başka eşyanın havadaki tılsımları işaretlenmez.
 const cast=uCast,project=ARCH.proj;
 uCast=function(s){
  const k=P?.rig?.weapon?.kor182,out=cast.apply(this,arguments);
  if(k?.kit?.skill209){
   const ok=s?.sk===SKILLS[k.kit.skill209];
   if(k.kit.m==='dagger'){k.cast=ok?s:null;k.stamp=P.actStamp;}
   else if(ok)k.shots.add(s);
  }
  return out;
 };
 ARCH.proj=function(s){
  const k=P?.rig?.weapon?.kor182,n=PROJ.length,out=project.apply(this,arguments);
  if(k?.kit?.skill209&&k.kit.kind&&k.shots.has(s))for(let i=n;i<PROJ.length;i++){
   const p=PROJ[i];if(p.s===s&&p.own==='p'&&p.kind===k.kit.kind)k.marks.add(p);
  }
  return out;
 };
}
