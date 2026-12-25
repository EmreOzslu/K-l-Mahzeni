/* ================= Alfa 1.1 · Sınıflar: Kül Rahibesi → Kül Mızrakçısı (mızrak), Zincir Bekçisi'ne özgü zincirli gürz seti, yeni sınıf Ayna Dansçısı (çift hilal bıçak).
   Her birinin kendi becerileri (mevcut sağlam arketiplerle), kendi animasyon seti, silah modeli, duruşu ve nihai becerileri var ================= */
/* --- silah modelleri --- */
{const _wm=weaponMesh;weaponMesh=function(m,col){if(m!=='spear'&&m!=='flail'&&m!=='blades')return _wm.apply(this,arguments);const g=new THREE.Group();const metal=mkMat(col||0xb8b0a0,{m:.8,r:.3}),wood=mkMat(0x4a3020),dark=mkMat(0x2a2420,{m:.4}),glow=new THREE.MeshBasicMaterial({color:col||0xff8a3c});
 if(m==='spear'){mesh(RG.cyl,wood,g,0,0,.55,.028,1.9,.028).rotation.x=Math.PI/2;const b=mesh(RG.cone,metal,g,0,0,1.62,.075,.42,.03);b.rotation.x=Math.PI/2;mesh(RG.box,dark,g,0,0,1.38,.2,.04,.05);mesh(RG.box,mkMat(0x8a1a10),g,0,0,1.34,.05,.16,.04);}
 else if(m==='flail'){mesh(RG.box,wood,g,0,0,.18,.05,.05,.5);for(let i=0;i<5;i++)mesh(RG.tor||RG.sph,metal,g,0,-.02-i*.06,.45+i*.05,.035,.035,.035);const ball=mesh(RG.sph,metal,g,0,-.32,.72,.13);for(let i=0;i<6;i++){const a=i/6*6.28;const s=mesh(RG.cone,dark,g,Math.cos(a)*.13,-.32+Math.sin(a)*.13,.72,.03,.1,.03);s.rotation.z=a-Math.PI/2;}}
 else{if(!GEO_CACHE10.get('cres10'))GEO_CACHE10.set('cres10',new THREE.TorusGeometry(.2,.022,6,24,Math.PI*1.15));const bl=new THREE.Mesh(GEO_CACHE10.get('cres10'),metal);bl.position.set(0,.02,.3);bl.rotation.set(0,Math.PI/2,-.6);g.add(bl);mesh(RG.box,mkMat(0x1a2a3a),g,0,0,.06,.04,.04,.22);mesh(RG.sph,glow,g,0,0,.42,.035);}
 return g;};}
{const _sw=setWeapon;setWeapon=function(r,m,col){_sw.apply(this,arguments);try{if(r.weaponL10){r.weaponL10.parent&&r.weaponL10.parent.remove(r.weaponL10);r.weaponL10=null;}if(m==='blades'&&r.handL){const w2=weaponMesh('blades',col);w2.scale.x=-1;r.handL.add(w2);r.weaponL10=w2;}}catch(e){}};}
TWOH10.spear=1;
/* --- animasyon setleri (G kalıplarından sınıfa özgü ayarlar) --- */
const SA10=(k,v)=>{ANIMS[k]=v;};
SA10('sp_thrust',G.thrust(.8));SA10('sp_sweep',G.slash(1,1,.35,Math.PI*.9,1));SA10('sp_vault',G.leap());SA10('sp_spin',G.spin(1.5,.12));SA10('sp_charge',G.dash());SA10('sp_raise',G.raise(.18));SA10('sp_slam',G.chop(.25,.4,1));SA10('sp_plant',G.ground());
SA10('sp_throw',[[0,{}],[.28,{aR:.9,aRz:-.3,chY:.7,chX:-.15,fw:-.12,aL:-1.2,e:'out'}],[.4,{aR:-1.9,aRz:-.1,chY:-.6,chX:.35,fw:.3,aL:.3,lg:.18,e:'snap'}],[.75,{aR:-1.6,chY:-.5,chX:.25,fw:.25,aL:.25}],[1,{}]]);
SA10('sp_guard',[[0,{}],[.25,{aL:-1.6,aLz:.5,aR:-.4,chX:.15,lg:.3,e:'out'}],[.8,{aL:-1.6,aLz:.5,aR:-.4,chX:.15,lg:.3}],[1,{}]]);
SA10('ch_swing',G.slash(1,1.25,.3,0,0));SA10('ch_hook',G.thrust(.35));SA10('ch_whirl',G.spin(1.6,0));SA10('ch_slam',G.chop(.35,.35,1));SA10('ch_throw',G.push(1,.18));SA10('ch_raise',G.raise(.05));SA10('ch_guard',G.roar());
SA10('dn_cut',G.slash(-1,.9,.4,Math.PI*.35,1));SA10('dn_step',G.dash());SA10('dn_spin',G.spin(2,.22));SA10('dn_throw',G.both(.15));SA10('dn_raise',G.raise(.3));
/* --- beceriler: [anahtar, ad, sv, el, arketip, ikon, bedel, bekleme, çarpan, etiketler, p, anim, açıklama, ek] --- */
function addSk10(L){const out=[];for(const d of L){const[k,n,lvl,el,a,ic,cost,cd,mult,tags,p,anim,dsc,x]=d;SKILLS[k]=Object.assign({n,lvl,el,a,ic,cost,mult,tags,p,anim,d:dsc},cd?{cd}:{},x||{});out.push(k);}return out;}
const MZ10=addSk10([
 ['m_durtus','Delici Dürtüş',1,'phys','line','line',0,0,1.05,['attack','melee'],{len:4.2,w:1.2},'sp_thrust','Mızrağı ileri savurup hattaki her şeyi deler. Odak üretir.',{gen:7}],
 ['m_supurge','Kıyı Süpürgesi',1,'fire','arc','arc',12,0,1.4,['attack','melee','area'],{r:3.2,arc:3.6},'sp_sweep','Mızrağı geniş bir yayda süpürür, tutuşturur.',{ign:.25}],
 ['m_firlat','Mızrak Fırlatışı',2,'phys','proj','spear',10,0,1.6,['attack','projectile'],{kind:'arrowbig',spd:26,n:1,life:.8,pierce:3},'sp_throw','Mızrağını fırlatır; üç düşmanı deler.'],
 ['m_sicrama','Kartal Sıçrayışı',3,'phys','leap','leap',16,5,1.9,['attack','melee','area'],{range:8,r:2.8},'sp_vault','Mızrağa dayanıp sıçrar, ucu yere saplayarak iner.',{stun:1.2}],
 ['m_kasirga','Mızrak Kasırgası',4,'phys','whirl','whirl',20,6,.55,['attack','melee','area'],{dur:2,r:2.9},'sp_spin','Mızrağı başının üstünde çevirerek ilerler.'],
 ['m_hucum','Falanks Hücumu',6,'phys','dash','dash',14,6,1.5,['attack','melee'],{dist:7,w:1.8},'sp_charge','Mızrak önde hücum eder, yoldakileri savurur.'],
 ['m_yagmur','Mızrak Yağmuru',8,'phys','rain','rain',24,9,.7,['attack','area'],{n:10,r:3.5,sr:1.2,dur:2.2,vis:'bolt'},'sp_raise','Gökten hayalet mızraklar yağdırır.'],
 ['m_duvar','Kalkan Duvarı',10,'phys','buff','buff',10,14,0,['guard'],{key:'demir',dur:6},'sp_guard','6 sn kalkan duruşu: zırh ve engelleme.'],
 ['m_yer','Yer Yaran',12,'phys','ground','ground',22,7,2.1,['attack','area'],{r:3.4,delay:.5,self:1,after:1},'sp_slam','Mızrağı iki eliyle yere saplar; zemin yarılır.'],
 ['m_simsek','Şimşek Ucu',15,'light','chain','chain',14,0,1.1,['spell'],{chains:4},'sp_thrust','Mızrak ucundan sekerek atlayan şimşek.'],
 ['m_sancak','Sancak Dik',18,'fire','totem','totem',20,14,0,['totem'],{kind:'slam',dur:8,rate:1.1,r:2.6},'sp_plant','Savaş sancağını diker; yakındakileri döver.'],
 ['m_ejder','Ejder Halkası',20,'fire','circle','circle',26,8,1.6,['spell','area'],{r:3.6},'sp_spin','Mızrağı çevirerek ateşten bir halka yaratır.']]);
const ZB10=addSk10([
 ['z_savur','Zincir Savuruşu',1,'phys','arc','arc',0,0,1.1,['attack','melee','area'],{r:3,arc:3},'ch_swing','Zincirli gürzü geniş savurur. Gerilim üretir.',{gen:8}],
 ['z_cek','Kanca Çekişi',1,'phys','chain','chain',10,0,1.1,['attack'],{chains:3},'ch_hook','Kancayı düşmandan düşmana sektirir.'],
 ['z_kanca','Kanca Fırlat',2,'phys','proj','spear',8,0,1.3,['attack','projectile'],{kind:'arrowbig',spd:22,n:1,life:.7,pierce:2},'ch_throw','Zincirli kancayı fırlatır.'],
 ['z_dolama','Dolama',3,'phys','whirl','whirl',18,6,.6,['attack','melee','area'],{dur:2.6,r:3.2},'ch_whirl','Zinciri bedeninin çevresinde döndürür.'],
 ['z_cakma','Yere Çakma',4,'phys','ground','ground',18,6,2,['attack','area'],{r:3.6,delay:.6,self:1,after:1},'ch_slam','Gürzü yere çakar; sarsıntı dalgası.',{stun:1.5}],
 ['z_ceken','Çeken Girdap',6,'phys','curse','curse',14,10,0,['curse'],{r:3.4,dur:8,slow:1},'ch_raise','Zincirler düşmanları yavaşlatıp bağlar.'],
 ['z_firtina','Demir Fırtınası',8,'phys','rain','rain',26,10,.75,['attack','area'],{n:12,r:3.6,sr:1.2,dur:2.5,vis:'ice'},'ch_raise','Gökten zincir parçaları yağar.'],
 ['z_zirh','Zincir Zırh',10,'phys','buff','buff',10,14,0,['guard'],{key:'demir',dur:6},'ch_guard','Zincirleri bedenine sarar: zırh.'],
 ['z_duvar','Zincir Duvarı',12,'phys','wall','wall',20,9,0,['area'],{n:7,t:4,line:1},'ch_slam','Önüne zincir duvarı örer.'],
 ['z_kafes','Kafes Totemi',15,'phys','totem','totem',20,14,0,['totem'],{kind:'slam',dur:8,rate:1,r:2.6},'ch_raise','Zincir kafes kurar; içindekileri ezer.'],
 ['z_pas','Pas Halkası',18,'cold','circle','circle',24,8,1.5,['spell','area'],{r:3.8},'ch_whirl','Paslı zincirlerden donduran halka.'],
 ['z_hamle','Zincir Hamlesi',20,'phys','dash','dash',16,6,1.6,['attack','melee'],{dist:6,w:1.6},'ch_swing','Zinciri fırlatıp kendini hedefe çeker.']]);
const DN10=addSk10([
 ['y_kesik','Hilal Kesiği',1,'phys','arc','arc',0,0,1.05,['attack','melee','area'],{r:2.6,arc:2.8},'dn_cut','İki hilal bıçakla çapraz kesik. Ritim üretir.',{gen:8}],
 ['y_ayna','Ayna Adımı',1,'cold','dash','dash',10,0,1.3,['attack','movement'],{dist:7,blink:1,nova:2.2},'dn_step','Gümüş bir yansıma bırakarak ışınlanır; çıkışta buz patlaması.'],
 ['y_bicak','Yansıma Bıçakları',2,'cold','orbit','orbit',14,8,.6,['spell'],{n:4,dur:7,r:1.7,kind:'blade'},'dn_spin','Çevresinde dönen dört ayna bıçağı.'],
 ['y_yay','Ay Yayı',3,'cold','proj','arrow',10,0,1.1,['attack','projectile'],{kind:'sword',spd:16,n:3,pierce:2,life:.7},'dn_throw','Üç hilal bıçağı yelpaze hâlinde fırlatır.'],
 ['y_dans','Kılıç Dansı',4,'phys','whirl','whirl',18,6,.6,['attack','melee','area'],{dur:2.4,r:2.7},'dn_spin','Döne döne ilerleyen bıçak dansı.'],
 ['y_damga','Ay Damgası',6,'cold','curse','curse',12,9,0,['curse'],{r:3.2,dur:8},'dn_cut','Hedefleri ay ışığıyla damgalar.'],
 ['y_tutulma','Tutulma',8,'cold','circle','circle',22,8,1.6,['spell','area'],{r:3.8},'dn_raise','Gümüş bir halka donar ve kırılır.'],
 ['y_yildiz','Yıldız Yağmuru',10,'light','rain','rain',24,10,.7,['spell','area'],{n:12,r:3.6,sr:1.2,dur:2.4,vis:'bolt'},'dn_raise','Gökten kırık yıldızlar yağar.'],
 ['y_perde','Gümüş Perde',12,'cold','buff','buff',10,14,0,['guard'],{key:'demir',dur:6},'dn_spin','Yansıma perdesi: zırh.'],
 ['y_isin','Ay Işını Zinciri',15,'light','chain','chain',14,0,1.15,['spell'],{chains:5},'dn_throw','Işık ayna ayna sekerek ilerler.'],
 ['y_kule','Ayna Kulesi',18,'cold','totem','totem',20,14,0,['totem'],{kind:'chain',dur:9,rate:.8},'dn_raise','Işığı yansıtan ayna kulesi diker.'],
 ['y_yarik','Hilal Yarığı',20,'cold','line','line',20,5,2,['attack','melee'],{len:5,w:1.6},'dn_cut','Uzun bir hilal yarığı açar.']]);
/* --- sınıflar --- */
SAM.dansci=[['blink','Ay Tutulması','☾',0xbfe8ff,4,8],['spin','Hilal Fırtınası','✺',0x9fd8ff,5,11],['lances','Ayna Mızrakları','➹',0xe0f4ff,4.6,9],['nova','Gümüş Patlama','✹',0xffffff,4.2,10],['dash','Yansıma Koşusu','➶',0xc0e0ff,3,6]];
SAM.rahibe=[['dash','Falanks Delişi','➶',0xffa050,3.4,7],['leap','Gök Mızrağı','⤒',0xff8a30,4.6,10],['lances','Mızrak Duvarı','➹',0xffc070,4.8,9],['spin','Ejder Çarkı','✺',0xff6a20,5,12],['nova','Sancak Patlaması','✹',0xff5a10,4.2,11]];
const rbase=BASES.weapon.filter(b=>b.cls==='rahibe'),bbase=BASES.weapon.filter(b=>b.cls==='bekci');
const SPN=['Kül Mızrağı','Uzun Kargı','Ejder Mızrağı','Yaban Zıpkını','Falanks Kargısı','Kızıl Gönder'];rbase.forEach((b,i)=>{b.m='spear';b.n=SPN[i%SPN.length]+(i>=SPN.length?' '+(i+1):'');});
const FLN=['Zincirli Gürz','Pas Topuzu','Kanca Gürzü','Demir Salkım','Bekçi Topuzu','Kafes Gürzü'];bbase.forEach((b,i)=>{b.m='flail';b.n=FLN[i%FLN.length]+(i>=FLN.length?' '+(i+1):'');});
BASES.weapon.push({n:'Hilal Bıçakları',m:'blades',cls:'dansci',imp:{physFlat:[3,6],aspd:[6,6]}},{n:'Ay Kanatları',m:'blades',cls:'dansci',imp:{physFlat:[4,8],crit:[5,5]}},{n:'Gümüş Yansımalar',m:'blades',cls:'dansci',imp:{physFlat:[5,9],aspd:[8,8]}},{n:'Tutulma Çiftesi',m:'blades',cls:'dansci',imp:{physFlat:[7,12],crit:[8,8]}});
Object.assign(CLASSES.rahibe,{n:'Kıyı Mızrakçısı',res:'Odak',rc:'#ff9a40',d:'Uzun mızraklı savaş ustası. Deler, süpürür, sıçrar; uzaktan fırlatır, falanks gibi hücum eder.',
 look:{col:0x5a3a22,skin:0xc89a78,cloak:0x8a2a14,pads:0xa08a5a,helm:0x8a7a5a},wpn:['spear'],start:rbase[0]&&rbase[0].n,base:{life:20,armor:15,eva:10},rage:0,tree:0,sk:MZ10.slice(),load:[MZ10[0],MZ10[1],null,null,null],stars:{dmg:4,def:3,spd:4,diff:2}});
Object.assign(CLASSES.bekci,{d:'Dev zincirli gürzüyle düşmanları çeker, savurur, yere çakar; zincirden duvar ve kafes örer.',wpn:['flail'],start:bbase[0]&&bbase[0].n,sk:ZB10.slice(),load:[ZB10[0],ZB10[1],null,null,null]});
CLASSES.dansci={n:'Ayna Dansçısı',res:'Ritim',rc:'#bfe8ff',d:'Çift hilal bıçaklı, gümüş maskeli bir dansçı. Yansımalar bırakarak ışınlanır, bıçak dansıyla akar, ay ışığını bükerek savaşır.',
 look:{col:0xd8dce4,skin:0xe0c0a8,cloak:0x2a4a6a,hood:0xe8ecf4,pads:0x9fd8ff},wpn:['blades'],start:'Hilal Bıçakları',base:{eva:30,move:6,es:10},tree:2,sk:DN10.slice(),load:[DN10[0],DN10[1],null,null,null],stars:{dmg:4,def:2,spd:5,diff:3}};
try{EMBLEM.dansci='<path d="M16 8a10 10 0 1 0 0 20a8 8 0 1 1 0-20zm16 4a10 10 0 1 1 0 20a8 8 0 1 0 0-20z" fill="currentColor"/>';EMBLEM.rahibe='<path d="M24 4l4 10h-3v26h-2V14h-3z" fill="currentColor"/>';}catch(e){}
STANCE10.rahibe={aR:-.5,eR:.7,aL:-.45,eL:.6,kn:.24,ch:.08};STANCE10.dansci={aR:-.3,eR:.6,aL:-.3,eL:.6,kn:.3,ch:.06};
/* nihai beceriler (99b ile aynı kural) */
Object.assign(CAP10.pre,{rahibe:'m_',bekci:'z_',dansci:'y_'});
for(const cls of['rahibe','bekci','dansci']){const L=SAM[cls]||[];const C=CLASSES[cls];L.forEach((a,i)=>{const[arch,n,,,k,cd]=a;const key=CAP10.pre[cls]+'cap'+i+'10';if(SKILLS[key])return;
 SKILLS[key]={n,lvl:CAP10.lv[i]||40,el:'phys',a:'cap10',ic:CAP10.ic[arch]||'buff',cost:45+i*5,cd:Math.max(10,Math.min(16,cd+4)),mult:k*.6,tags:['attack','area'],p:{},anim:null,cap10:{cls,i},d:'Nihai beceri · '+(CAP10.d[arch]||'')};if(!C.sk.includes(key))C.sk.push(key);});}
/* eski Rahibe/Bekçi kayıtları: kopya beceriler yeni setle değişir */
{const _ls=loadSave;loadSave=function(){const p=_ls.apply(this,arguments);try{if(p&&(p.cls==='rahibe'||p.cls==='bekci')&&p.load&&p.load.some(k=>k&&!CLASSES[p.cls].sk.includes(k))){p.load=CLASSES[p.cls].load.slice();}
  if(p&&p.cls==='rahibe'&&p.eq&&p.eq.weapon&&p.eq.weapon.cls==='rahibe')p.eq.weapon.m='spear';if(p&&p.cls==='bekci'&&p.eq&&p.eq.weapon&&p.eq.weapon.cls==='bekci')p.eq.weapon.m='flail';}catch(e){}return p;};}
