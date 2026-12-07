/* IMZA37 · Sınıf imzaları: her sınıfa en az 8 fiziksel imza (renkten ve silahtan bağımsız siluet ayrımı)
 Sorun: sekiz sınıfın gövdesi aynı kutu siluetteydi; ayrım yalnız renk ve silahtan geliyordu.
 Çözüm: her sınıfa kemiklere bağlı 8 imza parçası (kafa, omuz, göğüs, sırt, bel, kol, bacak). Duruşu ve animasyonu kemikle birlikte izler.
 60 FPS: parçalar kemik başına TEK mesh'e birleşir (köşe rengi); parlayanlar ayrı tek mesh. Oyuncu başına ≈8–12 ek çizim.
 Geometri sınıf+kemik başına önbellekte (her kuşanmada yeniden kurulmaz). Yalnız oyuncu, karakter seçimi önizlemesi ve çevrimiçi oyuncular;
 kale halkı (NPC) eklenmez. SET.imza37===false kapatır. */
const IMZ37={geo:{},std:null,glow:null};
const IMZN37={
 sovalye:['Kızıl at kılı miğfer tepeliği','Sol omuzda üç katlı dev omuzluk','Göğüste yanan kül kalbi','Kalın demir boyunluk','Ön, arka ve yan bel plakaları','Dikenli kolluklar','Demir çizme kapakları ve diz siperi','Belde zincirle asılı kül kandili'],
 cadi:['Sivri, ucu kıvrık büyücü şapkası','Sağ omuz üstünde süzülen buz kristalleri','Yüksek açık yaka','Belde üç renkli iksir şişeleri','Kemerde zincirli büyü kitabı','Sırta inen beyaz örgü saç','Bileklerde bakır fırtına bobinleri','Etek ucunda buz sarkıtları'],
 avci:['Yüz peçesi','Kuzgun tüyü omuz mantosu','Başta kuzgun kafatası broşu','Sağ uylukta kınlı bıçak','Sol kolda okçu kolluğu ve eldiven','Kemerde av tuzağı','Sırtta rulo battaniye','Boyunda diş kolye'],
 rahip:['Kemik taç','Göğüs kafesi kemikleri','Kafatası omuzluklar','Belde kan şişesi','Sırtta çıkık omurga','Kemik bilezikler','Etekte asılı kemik muskalar','Kemerde kafatası fener'],
 arbalet:['Pirinç nişan gözlüğü','Sırtta barut fıçısı','Göğüste çapraz fişeklik','Belde barut boynuzu','Kalın deri önlük','Sağ omuzda dişli çark','Demir dizlikler','Miğferden sarkan tüten fitil'],
 rahibe:['Arkaya kavisli yüksek tepelik','Sırtta yuvarlak bronz kalkan','Pullu göğüs zırhı','Deri şerit etek','Bronz baldırlıklar','Uçuşan turuncu atkı','Sırtta cirit demeti','Püsküllü kol bantları'],
 bekci:['Gövdeye dolanmış zincir','Göğüste asma kilit','Dikenli kubbe omuzluklar','Belde anahtar halkası','Yüzde kafes vizör','Bileklerde kırık prangalar','Sol ayak bileğinde zincirli pranga','Sırtta bekçi feneri'],
 dansci:['Alında hilal','Belden uçuşan uzun kurdeleler','Bilezik demetleri','Zilli halhallar','Omuzlarda ayna diskler','Sırtta büyük hilal süsü','Sikkeli kuşak','Yüksek topuz ve saç çubukları']};
const BN37={H:['head'],C:['chest'],P:['hips','pelvis'],UL:['upperArmL','armL'],UR:['upperArmR','armR'],FL:['forearmL','elbowL'],FR:['forearmR','elbowR'],TL:['thighL','legL'],TR:['thighR','legR'],SL:['shinL','kneeL'],SR:['shinR','kneeR']};
/* ilkel geometriler (birleştirme öncesi; birleşince atılır) */
const G37={
 box:(w,h,d)=>new THREE.BoxGeometry(w,h,d),
 cyl:(rt,rb,h,s)=>new THREE.CylinderGeometry(rt,rb,h,s||8),
 cone:(r,h,s)=>new THREE.ConeGeometry(r,h,s||6),
 sph:(r,ws,hs)=>new THREE.SphereGeometry(r,ws||8,hs||6),
 tor:(R,t,rs,ts,arc)=>new THREE.TorusGeometry(R,t,rs||4,ts||12,arc||Math.PI*2)};
/* sınıf tarifleri: a(kemik, geometri, renk, [x,y,z], [rx,ry,rz], parlak) */
/* V6-14 (105): asılı parçalar bağlantı noktasından sarkar ('K@açı~genlik' kemer, 'K!ad' sabit soket; üst uç y=0, aşağı −y) */
function lan37(a,k,y,fr,gl,r,h){const{cyl,cone,tor}=G37;r=r||.05;h=h||.11;a(k,cone(r*1.15,r*.9,6),fr,[0,y,0]);a(k,cyl(r*1.05,r*1.2,.022,8),fr,[0,y-r*.45-.01,0]);
 a(k,cyl(r*.82,r*.82,h*.86,6),gl,[0,y-r*.45-.022-h/2,0],0,1);for(let i=0;i<4;i++){const t=i/4*Math.PI*2+Math.PI/4;a(k,cyl(.006,.006,h,3),fr,[Math.cos(t)*r*.95,y-r*.45-.022-h/2,Math.sin(t)*r*.95]);}
 a(k,cyl(r*1.2,r*1.05,.02,8),fr,[0,y-r*.45-.032-h,0]);}
function swp37(pts,rad,sx,k){return typeof sweep105==='function'?sweep105(pts,rad,sx,k):G37.box(.05,.05,.05);}
function imzaDef37(cls,a){const PI=Math.PI,{box,cyl,cone,sph,tor}=G37;const LR=[['L',-1],['R',1]];
 switch(cls){
 case'sovalye':{const st=0x8a8a92,dk=0x3a3a40,em=0xff6a1a,rd=0xa01a10,br=0xb08a40;
  a('H',swp37([[0,.25,.13],[0,.33,.07],[0,.375,-.02],[0,.36,-.12],[0,.3,-.21],[0,.19,-.27],[0,.06,-.29],[0,-.04,-.28]],[.018,.042,.055,.058,.055,.045,.03,.01],.42,8),rd,[0,0,0]);a('H',swp37([[0,.225,.15],[0,.262,.06],[0,.27,-.04],[0,.25,-.14],[0,.21,-.21]],[.016,.024,.026,.024,.016],1,6),br,[0,0,0]);
  [[-.36,.71,.2],[-.41,.64,.23],[-.46,.57,.26]].forEach(([x,y,r],i)=>{a('C',cyl(r,r,.05,10),i===1?br:st,[x,y,0],[0,0,.55]);});
  a('C',cyl(.08,.08,.03,12),em,[0,.5,.25],[PI/2,0,0],1);a('C',tor(.1,.022,4,14),st,[0,.5,.24]);
  a('C',cyl(.17,.21,.09,10),dk,[0,.76,0]);
  a('P',box(.32,.22,.03),st,[0,-.2,.23],[-.1,0,0]);a('P',box(.32,.22,.03),st,[0,-.2,-.22],[.1,0,0]);for(const s of[-1,1])a('P',box(.03,.2,.2),st,[s*.25,-.18,0],[0,0,s*.1]);
  for(const[k,s]of LR){a('F'+k,cyl(.1,.11,.18,8),dk,[0,-.2,0]);for(const y of[-.15,-.25])a('F'+k,cone(.03,.11,5),st,[s*.12,y,0],[0,0,-s*PI/2]);}
  for(const[k]of LR){/* çizme kapağı ayak boyunu aşmaz (V6-09: 30 cm kutu diz bükülünce zemine giriyordu) */a('S'+k,box(.17,.07,.2),st,[0,-.3,.045]);a('S'+k,sph(.08,8,6),st,[0,.02,.12]);}
  a('K@1.25~.08',cyl(.008,.008,.12,4),dk,[0,-.06,0]);lan37(a,'K@1.25~.08',-.13,dk,em,.045,.1);break;}
 case'cadi':{const bl=0x24305a,sv=0xc8d0e0,ic=0x8ad8ff,cu=0xc07040,vi=0x9a7aff,hr=0xe0dcd4;
  a('H',cyl(.36,.36,.03,16),bl,[0,.2,0]);a('H',cone(.2,.55,10),bl,[0,.47,-.04],[-.25,0,0]);a('H',cone(.07,.2,6),bl,[0,.76,-.16],[-1,0,0]);a('H',tor(.2,.02,4,16),sv,[0,.23,0],[PI/2,0,0]);
  [[.4,.98,-.05],[.5,.86,.06],[.31,1.06,.1]].forEach(p=>a('C',sph(.055,4,2),ic,p,[0,.5,0],1));
  for(const s of[-1,1])a('C',box(.16,.24,.02),sv,[s*.13,.84,-.05],[-.25,s*.55,0]);a('C',box(.32,.26,.02),bl,[0,.86,-.15],[.3,0,0]);
  [[-.4,ic],[-.66,vi],[-.9,0xff7a2a]].forEach(([t,c])=>{const k='K@'+t+'~.06';a(k,tor(.022,.006,6,10),cu,[0,-.01,0],[PI/2,0,0]);a(k,cyl(.014,.016,.03,6),cu,[0,-.03,0]);a(k,cyl(.012,.018,.025,6),c,[0,-.055,0],0,1);a(k,sph(.036,8,6),c,[0,-.095,0],0,1);});
  {const k='K@1.35~.07';a(k,cyl(.008,.008,.08,4),sv,[0,-.04,0]);a(k,box(.065,.18,.14),0x4a2a1a,[.035,-.17,0],[0,0,.08]);a(k,box(.055,.165,.125),0xe0d6b8,[.035,-.17,0],[0,0,.08]);a(k,box(.075,.05,.03),cu,[.04,-.17,.06],[0,0,.08]);a(k,sph(.022,6,5),ic,[.072,-.17,0],0,1);}
  [[-.06,-.22],[-.18,-.24],[-.31,-.25],[-.44,-.25]].forEach(([y,z],i)=>a('H',sph(.055-i*.005,6,5),hr,[0,y,z]));a('H',cone(.04,.1,5),ic,[0,-.53,-.25],[PI,0,0],1);
  for(const[k,s]of LR){for(const y of[-.22,-.3])a('F'+k,tor(.095,.016,4,12),cu,[0,y,0],[PI/2,0,0]);a('F'+k,sph(.025,4,3),ic,[s*.1,-.26,0],0,1);}
  [-.26,-.13,0,.13,.26].forEach(x=>a('P',cone(.035,.15,5),ic,[x,-.66,-.2+Math.abs(x)*.3],[PI,0,0],1));break;}
 case'avci':{const lt=0x3a2a1a,fe=0x16161a,bo=0xd8ccb0,gr=0x1e221a,stl=0x8a8a92;
  a('H',box(.38,.14,.04),gr,[0,-.12,.2]);a('H',box(.04,.14,.02),gr,[.06,-.16,-.22],[0,0,.2]);a('H',box(.04,.12,.02),gr,[-.02,-.17,-.22],[0,0,-.2]);
  for(const s of[-1,1])for(let i=0;i<3;i++)a('C',box(.08,.02,.26),fe,[s*(.2+.07*i),.71-.035*i,-.02],[0,s*.2,s*(.4+.18*i)]);
  a('H',sph(.06,6,5),bo,[0,.2,.15]);a('H',cone(.025,.1,4),0x2a2a2a,[0,.17,.24],[PI/2,0,0]);
  a('TR',box(.05,.22,.04),lt,[.12,-.16,.02]);a('TR',cyl(.016,.016,.09,5),0x222222,[.12,-.01,.02]);a('TR',tor(.11,.012,4,10),lt,[0,-.12,0],[PI/2,0,0]);
  a('FL',cyl(.095,.105,.22,8),lt,[0,-.2,0]);a('FL',box(.13,.07,.13),0x2a1e12,[0,-.37,0]);for(const y of[-.14,-.2,-.26])a('FL',box(.2,.012,.012),bo,[0,y,.07]);
  {const k='K@-1.45~.07';a(k,cyl(.008,.008,.08,4),lt,[0,-.04,0]);a(k,tor(.08,.014,6,14),stl,[-.03,-.17,0],[0,PI/2,0]);a(k,tor(.08,.01,6,14,PI),stl,[-.035,-.17,0],[0,PI/2,PI/2]);a(k,cyl(.02,.02,.04,6),0x3a3a40,[-.03,-.255,0],[0,0,PI/2]);for(let i=0;i<7;i++){const t=i/6*PI;a(k,cone(.011,.045,4),stl,[-.03,-.17+Math.cos(t)*.068,Math.sin(t)*.068-.0],[-(PI/2-t),0,0]);}}
  a('C',cyl(.075,.075,.44,10),0x5a4a32,[0,.12,-.25],[0,0,PI/2]);for(const x of[-.14,.14])a('C',tor(.08,.012,4,10),lt,[x,.12,-.25],[0,PI/2,0]);
  for(let i=0;i<7;i++){const t=-.8+i*(1.6/6);a('C',cone(.016,.06,4),bo,[Math.sin(t)*.16,.64-(1-Math.cos(t))*.12,.2+Math.cos(t)*.03],[PI,0,0]);}break;}
 case'rahip':{const bo=0xd8ccb0,bl=0x8a0a14,rg=0xff2a3a,dk=0x2a0a10;
  for(let i=0;i<7;i++){const t=-1.5+i*.5;a('H',cone(.025,.14,4),bo,[Math.sin(t)*.2,.24,Math.cos(t)*.19],[Math.cos(t)*.3,0,-Math.sin(t)*.3]);}a('H',tor(.2,.015,4,16),bo,[0,.19,0],[PI/2,0,0]);
  [.3,.38,.46,.54].forEach(y=>a('C',tor(.2,.016,4,10,PI),bo,[0,y,.03],[PI/2,0,0]));a('C',box(.04,.32,.03),bo,[0,.42,.24]);
  for(const s of[-1,1]){a('C',sph(.09,8,6),bo,[s*.37,.74,0]);a('C',box(.1,.04,.07),bo,[s*.37,.66,.03]);for(const e of[-1,1])a('C',box(.025,.025,.02),dk,[s*.37+e*.03,.75,.085]);}
  {const k='K@.5~.07';a(k,tor(.022,.006,6,10),dk,[0,-.01,0],[PI/2,0,0]);a(k,cyl(.016,.016,.03,6),bo,[0,-.032,0]);a(k,cyl(.014,.022,.04,6),rg,[0,-.065,0],0,1);a(k,sph(.048,8,6),rg,[0,-.12,0],0,1);}
  for(let i=0;i<6;i++){a('C',box(.07,.05,.05),bo,[0,.14+.1*i,-.22]);a('C',cone(.02,.07,4),bo,[0,.14+.1*i,-.27],[-PI/2,0,0]);}
  for(const[k]of LR)for(const y of[-.25,-.31])a('F'+k,tor(.095,.018,4,12),bo,[0,y,0],[PI/2,0,0]);
  [-.78,-.52,.18,.78].forEach((t,i)=>{const k='K@'+t+'~.1',L=.13+(i%2)*.05;a(k,cyl(.005,.005,L,3),dk,[0,-L/2,0]);a(k,cyl(.012,.012,.07,5),bo,[0,-L-.045,0]);for(const y of[-L-.008,-L-.082])for(const s of[-1,1])a(k,sph(.014,5,4),bo,[s*.009,y,0]);});
  {const k='K@-1.2~.08';a(k,cyl(.008,.008,.12,4),dk,[0,-.06,0]);a(k,sph(.065,10,8),bo,[0,-.17,0]);a(k,box(.075,.035,.06),bo,[0,-.225,.02]);for(const s of[-1,1])a(k,sph(.018,6,4),rg,[s*.024,-.17,.052],0,1);a(k,cone(.012,.02,3),dk,[0,-.192,.06],[PI,0,0]);}break;}
 case'arbalet':{const br=0xb08a40,ir=0x5a5a60,lt=0x4a3420,wd=0x6a4a2a,gl=0x3a6a7a,fu=0xffa030;
  for(const s of[-1,1]){a('H',cyl(.055,.055,.05,10),br,[s*.08,.12,.21],[PI/2,0,0]);a('H',cyl(.042,.042,.052,10),gl,[s*.08,.12,.215],[PI/2,0,0]);}a('H',tor(.22,.012,4,16),lt,[0,.12,0],[PI/2,0,0]);
  a('C',cyl(.13,.13,.26,10),wd,[0,.45,-.32]);for(const y of[.37,.53])a('C',tor(.135,.012,4,12),ir,[0,y,-.32],[PI/2,0,0]);
  a('C',box(.06,.66,.03),lt,[0,.4,.24],[0,0,.7]);for(let i=0;i<6;i++){const t=-.24+i*.096;a('C',cyl(.018,.018,.07,5),br,[-Math.sin(.7)*t,.4+Math.cos(.7)*t,.265],[0,0,.7]);}
  {const k='K@-1.4~.06';a(k,cyl(.008,.008,.05,4),lt,[0,-.025,0]);a(k,cone(.048,.22,10),0xd8c8a0,[-.05,-.12,0],[0,0,2.55]);a(k,cyl(.034,.034,.03,8),br,[.012,-.033,0],[0,0,2.55]);a(k,cyl(.012,.012,.03,6),br,[-.11,-.205,0],[0,0,2.55]);for(const t of[.3,.6])a(k,tor(.048*(1-t)+.004,.005,6,10),br,[.012-.11*t*1.12,-.033-.17*t*1.05,0],[PI/2,0,2.55-PI/2]);}
  a('P',box(.34,.44,.03),lt,[0,-.27,.23]);a('P',box(.12,.08,.02),0x3a2a18,[.08,-.18,.25]);
  a('C',cyl(.1,.1,.05,12),ir,[.43,.66,0],[0,0,PI/2]);for(let i=0;i<8;i++){const t=i/8*PI*2;a('C',box(.04,.04,.04),ir,[.43,.66+Math.cos(t)*.115,Math.sin(t)*.115],[t,0,0]);}a('C',sph(.03,6,4),br,[.46,.66,0]);
  for(const[k]of LR){a('S'+k,box(.17,.13,.05),ir,[0,.02,.13]);a('S'+k,sph(.02,4,3),br,[0,.02,.16]);}
  a('K!hm',cyl(.009,.009,.3,4),0x222222,[0,-.15,0]);a('K!hm',sph(.028,6,5),fu,[0,-.31,0],0,1);break;}
 case'rahibe':{const bz=0xb07a3a,or=0xff9a40,rd=0xc0301a,lt=0x5a3a20,wd=0x7a5a3a,ir=0x8a8a92;
  a('H',box(.03,.09,.03),bz,[0,.27,0]);[[.12,.33,.3],[.02,.38,0],[-.1,.37,-.35],[-.21,.3,-.7]].forEach(([z,y,r])=>a('H',box(.06,.11,.13),rd,[0,y,z],[r,0,0]));
  a('C',cyl(.3,.3,.04,16),bz,[0,.42,-.3],[PI/2,0,0]);a('C',tor(.3,.022,4,20),0x7a4a20,[0,.42,-.3]);a('C',sph(.06,8,6),or,[0,.42,-.33]);
  for(let r=0;r<3;r++)for(let i=0;i<5;i++)a('C',box(.07,.06,.02),bz,[-.16+i*.08+(r%2)*.04,.35+r*.08,.245]);
  for(let i=0;i<11;i++){const t=-1.7+i*.34;a('P',box(.06,.24,.02),lt,[Math.sin(t)*.24,-.27,Math.cos(t)*.22],[0,t,0]);a('P',box(.06,.03,.022),bz,[Math.sin(t)*.24,-.38,Math.cos(t)*.22],[0,t,0]);}
  for(const[k]of LR)a('S'+k,cyl(.1,.115,.26,8),bz,[0,-.13,.02]);
  a('C',tor(.17,.035,4,14),or,[0,.74,0],[PI/2,0,0]);a('C',box(.09,.36,.02),or,[.1,.58,-.23],[.3,0,-.15]);
  for(const x of[-.06,0,.06]){a('C',cyl(.012,.012,1.05,5),wd,[x,.5,-.37],[0,0,.5]);a('C',cone(.025,.09,4),ir,[x-Math.sin(.5)*.55,.5+Math.cos(.5)*.55,-.37],[0,0,.5]);}
  for(const[k,s]of LR){a('U'+k,tor(.105,.02,4,12),bz,[0,-.12,0],[PI/2,0,0]);a('U'+k,cone(.02,.09,4),or,[s*.11,-.19,0],[PI,0,0]);}break;}
 case'bekci':{const ir=0x4a4a50,ru=0x6a4a2a,ch=0x8a8a90,lg=0xffd070;
  for(let i=0;i<10;i++){const t=i/9;a('C',tor(.035,.01,4,8),ch,[.27-.5*t,.68-.62*t,.23+Math.sin(t*PI)*.03],[0,i%2?PI/2:0,.85]);}
  a('C',box(.12,.11,.05),ru,[0,.42,.27]);a('C',tor(.04,.012,4,8,PI),ch,[0,.48,.27]);a('C',box(.02,.04,.01),0x222222,[0,.41,.3]);
  for(const s of[-1,1]){a('C',sph(.14,8,5,0,PI*2,0,PI/2),ir,[s*.37,.66,0]);for(const[dx,dz,rz]of[[0,0,0],[.06,.05,.4],[.06,-.05,.4]])a('C',cone(.03,.13,5),ch,[s*(.37+dx),.81,dz],[0,0,-s*rz]);}
  {const k='K@1.2~.08';a(k,tor(.05,.009,6,12),ch,[.02,-.055,0],[0,PI/2,0]);for(let i=0;i<3;i++){const z=(i-1)*.035,rx=(i-1)*.3;a(k,tor(.014,.005,6,8),ch,[.02,-.11,z],[0,PI/2,0]);a(k,cyl(.006,.006,.09,4),ch,[.02,-.165,z],[rx,0,0]);a(k,box(.008,.022,.026),ch,[.02,-.2,z+.012],[rx,0,0]);}}
  for(const x of[-.12,-.04,.04,.12])a('H',cyl(.012,.012,.3,4),ir,[x,-.01,.21]);a('H',box(.3,.02,.02),ir,[0,.06,.215]);a('H',box(.3,.02,.02),ir,[0,-.08,.215]);
  for(const[k,s]of LR){a('F'+k,cyl(.11,.11,.07,8),ir,[0,-.28,0]);for(let i=0;i<3;i++)a('F'+k,tor(.03,.009,4,8),ch,[s*.1,-.35-.05*i,0],[0,i%2?PI/2:0,0]);}
  a('SL',cyl(.12,.12,.06,8),ir,[0,-.25,0]);for(let i=0;i<4;i++)a('SL',tor(.035,.01,4,8),ch,[0,-.3-.03*i,-.09-.06*i],[PI/2,i%2?PI/2:0,0]);
  a('K!sr',tor(.025,.007,6,10),ir,[0,-.01,0]);a('K!sr',cyl(.008,.008,.06,4),ir,[0,-.05,0]);lan37(a,'K!sr',-.1,ir,lg,.065,.14);break;}
 case'dansci':{const sv=0xd8dce8,mo=0xbfe8ff,rb=0x7ab8e8,rv=0x9a7ad8,go=0xd8b860,hr=0x1a1a2a;
  {const arc=PI*1.2;a('H',tor(.09,.018,4,14,arc),mo,[0,.2,.2],[0,0,-PI/2-arc/2],1);}
  [[3.7,rb],[3.32,rv],[2.96,rb],[2.58,rv]].forEach(([t,c],i)=>{const P=[],W=[];for(let j=0;j<9;j++){P.push([0,-j*.1,-.015-j*.03+Math.sin(j*1.1+i*1.7)*.022]);W.push(j===0?.004:.006);}a('K@'+t+'~.2',swp37(P,W,4.5-(i%2),6),c,[0,0,0]);a('K@'+t+'~.2',tor(.016,.006,6,8),go,[0,-.004,-.01],[PI/2,0,0]);});
  for(const[k]of LR)for(const y of[-.22,-.26,-.3])a('F'+k,tor(.09,.012,4,12),sv,[0,y,0],[PI/2,0,0]);
  for(const[k]of LR){a('S'+k,tor(.11,.012,4,12),sv,[0,-.26,0],[PI/2,0,0]);for(let i=0;i<4;i++){const t=i/4*PI*2+.4;a('S'+k,sph(.026,5,4),go,[Math.cos(t)*.115,-.29,Math.sin(t)*.115]);}}
  for(const s of[-1,1]){a('C',cyl(.09,.09,.015,12),sv,[s*.37,.62,0],[0,0,PI/2]);a('C',cyl(.07,.07,.017,12),mo,[s*.378,.62,0],[0,0,PI/2],1);}
  {const arc=PI*1.3;a('C',tor(.22,.025,4,18,arc),sv,[0,.5,-.25],[0,0,-PI/2-arc/2]);}
  a('P',tor(.235,.012,4,18),go,[0,-.04,0],[PI/2,0,0]);for(let i=0;i<7;i++){const t=-.9+i*.3;a('P',cyl(.025,.025,.006,8),go,[Math.sin(t)*.24,-.1,Math.cos(t)*.22],[PI/2,0,0]);}
  a('H',sph(.09,8,6),hr,[0,.27,-.12]);for(const s of[-1,1]){a('H',cyl(.008,.008,.26,4),sv,[0,.3,-.12],[0,0,s*.75]);a('H',sph(.02,4,3),mo,[s*.1,.39,-.12],0,1);}break;}
 }}
/* birleştir: tek tampon, köşe rengi (sRGB → doğrusal), normaller korunur */
function merge37(list){let n=0;const gs=[];for(const it of list){const g=(it.g.index?it.g.toNonIndexed():it.g.clone());it.g.dispose();g.applyMatrix4(it.m);gs.push(g);n+=g.attributes.position.count;}
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3);let o=0;
 gs.forEach((g,i)=>{const c=list[i].c,k=g.attributes.position.count;pos.set(g.attributes.position.array,o*3);nor.set(g.attributes.normal.array,o*3);for(let j=0;j<k;j++){col[(o+j)*3]=c.r;col[(o+j)*3+1]=c.g;col[(o+j)*3+2]=c.b;}o+=k;g.dispose();});
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('color',new THREE.BufferAttribute(col,3));G.computeBoundingSphere();G.userData.imza37=1;return G;}
function imzaGeo37(cls){if(IMZ37.geo[cls])return IMZ37.geo[cls];const B={};const e=new THREE.Euler(),q=new THREE.Quaternion(),one=new THREE.Vector3(1,1,1);
 imzaDef37(cls,(bk,g,col,p,r,glow)=>{const m=new THREE.Matrix4();e.set(r?r[0]:0,r?r[1]:0,r?r[2]:0);q.setFromEuler(e);m.compose(new THREE.Vector3(p[0],p[1],p[2]),q,one);
  const c=new THREE.Color(col).convertSRGBToLinear();const key=bk+(glow?'*':'');(B[key]=B[key]||[]).push({g,m,c});});
 const out={};for(const k in B)out[k]=merge37(B[k]);return IMZ37.geo[cls]=out;}
function imzaMat37(glow){if(glow)return IMZ37.glow||(IMZ37.glow=new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false}));
 return IMZ37.std||(IMZ37.std=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:.35}));}
function imza37(r,cls){if(!r||!cls||SET.imza37===false||r.imza37||!IMZN37[cls])return;r.imza37=1;const G=imzaGeo37(cls);
 for(const k in G){const glow=k.endsWith('*'),bk=glow?k.slice(0,-1):k;const names=BN37[bk]||BN37[bk[0]+bk.slice(1)];let bone=null;for(const nm of names||[])if(r[nm]&&r[nm].isObject3D){bone=r[nm];break;}if(!bone)continue;
  const m=new THREE.Mesh(G[k],imzaMat37(glow));m.userData.imza37=1;m.castShadow=!!HIGH&&!glow;bone.add(m);}}
/* materyaller paylaşılır: disposeRig bunları atmasın (yeniden derleme takılması olmasın) */
{const _dr=disposeRig;disposeRig=function(r){const keep=[];try{r.root.traverse(o=>{if(o.material&&(o.material===IMZ37.std||o.material===IMZ37.glow)){keep.push([o,o.material]);o.material=null;}});}catch(_){}
 const out=_dr.apply(this,arguments);for(const[o,m]of keep)o.material=m;return out;};}
/* bağla: oyuncu (ve karakter seçimi önizlemesi) + çevrimiçi oyuncular */
{const _bp=buildPlayerRig;buildPlayerRig=function(){const r=_bp.apply(this,arguments);try{if(P&&P.rig)imza37(P.rig,P.cls);}catch(e){console.warn('imza37',e);}return r;};}
{const _nb=netBuildRemote;netBuildRemote=function(r,m){const out=_nb.apply(this,arguments);try{if(r&&r.rig&&m&&m.c)imza37(r.rig,m.c);}catch(e){console.warn('imza37 net',e);}return out;};}
/* sınıf kartında imzalar (karakter oluşturma) */
function imzaList37(cls){const L=IMZN37[cls];return L?L.map(x=>'· '+x).join('<br>'):'';}
/* BEDEN37 · Sınıf beden profili: boy, kalça/omuz genişliği, kol-bacak kalınlığı ve uzunluğu, baş oranı + kişisel ±%4 sapma.
 Kurulumda bir kez yazılır, her kare maliyeti yok. Kök (öfke, iniş) ve göğüs y (nefes) ölçeğine dokunulmaz, onlar her kare başka kodca yazılıyor.
 Ağaç: root→yaw→body→hips(bacaklar)→chest(kollar, baş). Ayak yerde kalsın diye base.hipY = eski × boy × bacak boyu.
 h boy · w kalça eni · sh omuz eni (kalçaya göre) · ly bacak boyu · lt bacak kalınlığı · ay kol boyu · at kol kalınlığı · hd baş */
const BDN37={
 sovalye:{h:1.05,w:1.07,sh:1.10,ly:1.00,lt:1.12,ay:1.00,at:1.16,hd:.95},
 cadi:   {h:1.02,w:.92, sh:.92, ly:1.06,lt:.88, ay:1.02,at:.86, hd:1.02},
 avci:   {h:.99, w:.96, sh:.98, ly:1.04,lt:.94, ay:1.04,at:.94, hd:.98},
 rahip:  {h:1.07,w:.90, sh:.90, ly:1.04,lt:.84, ay:1.10,at:.82, hd:.97},
 arbalet:{h:.91, w:1.12,sh:1.06,ly:.90, lt:1.20,ay:.94, at:1.18,hd:1.05},
 rahibe: {h:1.03,w:1.00,sh:1.06,ly:1.04,lt:1.05,ay:1.02,at:1.08,hd:.96},
 bekci:  {h:1.06,w:1.15,sh:1.12,ly:.95, lt:1.22,ay:1.04,at:1.26,hd:.90},
 dansci: {h:1.03,w:.88, sh:.90, ly:1.10,lt:.84, ay:1.04,at:.84, hd:.95}};
function hsh37(s){let h=2166136261;s=String(s||'');for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return((h>>>0)%10000)/10000;}
function beden37(r,cls,seed){const B=BDN37[cls];if(!r||!B||r.bdn37||SET.beden37===false||!r.hips||!r.chest||!r.base)return;r.bdn37=1;
 const u=hsh37(seed),v=hsh37(seed+'#');const h=B.h*(1+(u-.5)*.08),w=B.w*(1+(v-.5)*.08);
 r.hips.scale.set(r.hips.scale.x*h*w,r.hips.scale.y*h,r.hips.scale.z*h*(.5+w*.5));
 r.chest.scale.x*=B.sh/w*(1+(v-.5)*.04);
 for(const k of['legL','legR'])if(r[k]){r[k].scale.y*=B.ly;r[k].scale.x*=B.lt;r[k].scale.z*=B.lt;}
 for(const k of['armL','armR'])if(r[k]){r[k].scale.y*=B.ay;r[k].scale.x*=B.at;r[k].scale.z*=B.at;}
 if(r.head)r.head.scale.multiplyScalar(B.hd/Math.sqrt(h));
 r.base.hipY*=h*B.ly;r.hips.position.y=r.base.hipY;r.bdn37h=h*B.ly;}
{const _bp=buildPlayerRig;buildPlayerRig=function(){const out=_bp.apply(this,arguments);try{if(P&&P.rig)beden37(P.rig,P.cls,P.name);}catch(e){console.warn('beden37',e);}return out;};}
{const _nb=netBuildRemote;netBuildRemote=function(r,m){const out=_nb.apply(this,arguments);try{if(r&&r.rig&&m&&m.c)beden37(r.rig,m.c,m.n);}catch(e){console.warn('beden37 net',e);}return out;};}
