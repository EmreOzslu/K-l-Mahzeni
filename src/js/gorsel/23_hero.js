/* ================= DETAYLI KAHRAMAN GÖVDESİ =================
   prosedürel rig iskelet olarak kalır; üstüne katmanlı zırh, zincir, kayış, yırtık tabard, pelerin, saç/başlık, bot ve eldiven.
   parçalar kemik başına malzeme bazında birleştirilir (az draw call). dokular: Poly Haven PBR (CC0). */
function mergeParts(parts){let n=0;const arr=parts.map(p=>{let g=p.g.index?p.g.toNonIndexed():p.g.clone();g.applyMatrix4(p.m);n+=g.attributes.position.count;return g;});
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);let o=0;
 for(const g of arr){const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;pos.set(P.array,o*3);if(N)nor.set(N.array,o*3);if(U)uv.set(U.array,o*2);o+=P.count;g.dispose();}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('uv',new THREE.BufferAttribute(uv,2));G.computeBoundingSphere();return G;}
const _hm=new THREE.Matrix4(),_hq=new THREE.Quaternion(),_he=new THREE.Euler(),_hs=new THREE.Vector3(),_hp=new THREE.Vector3();
function PT(g,x,y,z,rx,ry,rz,sx,sy,sz){_he.set(rx||0,ry||0,rz||0);_hq.setFromEuler(_he);_hp.set(x||0,y||0,z||0);_hs.set(sx==null?1:sx,sy==null?(sx==null?1:sx):sy,sz==null?(sx==null?1:sx):sz);return{g,m:new THREE.Matrix4().compose(_hp,_hq,_hs)};}
/* geometriler (paylaşımlı) */
const HG={};
function hg(){if(HG.ok)return HG;HG.ok=1;const V=(a,b)=>new THREE.Vector2(a,b);
 HG.torso=new THREE.LatheGeometry([V(.0,-.04),V(.17,-.03),V(.2,.03),V(.205,.14),V(.225,.28),V(.252,.42),V(.262,.52),V(.235,.59),V(.15,.645),V(.075,.68),V(.0,.69)],44);
 HG.shellF=new THREE.SphereGeometry(1,40,22,Math.PI/2-1.25,2.5,.42,1.25);/* göğüs plakası (ön yarı) */
 HG.shellB=new THREE.SphereGeometry(1,40,22,-Math.PI/2-1.25,2.5,.42,1.2);
 HG.cap=new THREE.SphereGeometry(1,34,16,0,Math.PI*2,0,1.15);/* omuzluk kabuğu */
 HG.dome=new THREE.SphereGeometry(1,40,22,0,Math.PI*2,0,1.62);
 HG.ring=new THREE.CylinderGeometry(1,1,1,44,2,true);
 HG.cyl=new THREE.CylinderGeometry(1,1,1,32,3);HG.cylT=new THREE.CylinderGeometry(1,.86,1,32,4);HG.cylB=new THREE.CylinderGeometry(.86,1,1,32,4);
 HG.box=new THREE.BoxGeometry(1,1,1,3,3,3);HG.sph=new THREE.SphereGeometry(1,32,24);HG.sphL=new THREE.SphereGeometry(1,16,10);
 HG.tor=new THREE.TorusGeometry(1,.38,18,44);HG.torT=new THREE.TorusGeometry(1,.12,14,40);
 HG.cone=new THREE.ConeGeometry(1,1,20,3);HG.lock=new THREE.ConeGeometry(1,1,12,3);
 HG.hood=new THREE.SphereGeometry(1,44,28,Math.PI/2+.95,Math.PI*2-1.9,0,2.1);/* yüz açıklığı önde */
 HG.helm=new THREE.LatheGeometry([V(0,.3),V(.09,.29),V(.16,.25),V(.2,.17),V(.215,.06),V(.215,-.08),V(.205,-.2),V(.21,-.24),V(.0,-.24)].reverse(),44);
 HG.skirt=new THREE.LatheGeometry([V(.36,-.66),V(.3,-.4),V(.25,-.18),V(.22,0),V(.215,.04)],48);
 HG.plane=(w,h,sx,sy)=>new THREE.PlaneGeometry(w,h,sx,sy);
 const horn=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(.09,.07,0),new THREE.Vector3(.15,.2,-.03),new THREE.Vector3(.14,.33,-.09)]);HG.horn=new THREE.TubeGeometry(horn,24,.03,14,false);
 return HG;}
/* tuval dokuları */
const HT={};
function tatterTex(seed){const k='tat'+seed;if(HT[k])return HT[k];const W=128,H=256,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const rnd=mulberry(seed*131+7);
 x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#000';x.beginPath();x.moveTo(0,H);let px=0;while(px<W){const w=4+rnd()*14;const d=10+rnd()*58;x.lineTo(px+w*.5,H-d);px+=w;x.lineTo(Math.min(W,px),H-rnd()*10);}x.lineTo(W,H);x.closePath();x.fill();
 for(let i=0;i<7;i++){x.beginPath();x.ellipse(rnd()*W,H*.45+rnd()*H*.45,2+rnd()*6,3+rnd()*9,rnd()*3,0,7);x.fill();}
 for(let i=0;i<40;i++){x.fillRect(rnd()<.5?0:W-1-rnd()*2,rnd()*H,2,4+rnd()*6);}
 const t=new THREE.CanvasTexture(c);return HT[k]=t;}
function emblemTex(col){const k='emb'+col;if(HT[k])return HT[k];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.clearRect(0,0,128,128);
 x.strokeStyle=col;x.fillStyle=col;x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(64,14);x.lineTo(64,114);x.moveTo(36,44);x.lineTo(92,44);x.stroke();x.lineWidth=4;x.beginPath();x.arc(64,44,16,0,7);x.stroke();
 for(const[a,b]of[[36,44],[92,44],[64,14],[64,114]]){x.beginPath();x.moveTo(a,b-8);x.lineTo(a+6,b);x.lineTo(a,b+8);x.lineTo(a-6,b);x.closePath();x.fill();}
 x.globalCompositeOperation='destination-in';const g=x.createRadialGradient(64,64,10,64,64,70);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=g;x.fillRect(0,0,128,128);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return HT[k]=t;}
function trimTex(){if(HT.trim)return HT.trim;const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,64,256);
 /* kenar şeridi: tabard kenarlarında koyu bant + dikiş */x.fillStyle='#3a3a3a';x.fillRect(0,0,9,256);x.fillRect(55,0,9,256);x.fillStyle='#c8b080';x.fillRect(10,0,3,256);x.fillRect(51,0,3,256);
 x.strokeStyle='rgba(0,0,0,.4)';x.setLineDash([3,4]);x.beginPath();x.moveTo(16,0);x.lineTo(16,256);x.moveTo(48,0);x.lineTo(48,256);x.stroke();const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return HT.trim=t;}
/* malzemeler */
function chS(k,rx,ry){const key='s'+k+rx;if(HT[key])return HT[key];const t=chTex(k).clone();t.encoding=THREE.sRGBEncoding;t.repeat.set(rx||1.5,ry||rx||1.5);t.needsUpdate=true;return HT[key]=t;}
function hMat(kind,col,o){o=o||{};const SM=HIGH?THREE.MeshStandardMaterial:THREE.MeshPhongMaterial;const p={color:new THREE.Color(col)};let tex=null,nor=null,rough=.8,met=0,shin=10,spec=0x111111,rep=1;
 switch(kind){case'plate':tex='metal_plate';rough=.38;met=.75;shin=60;spec=0x6a6a6a;break;case'rust':tex='metal_plate_02';rough=.6;met=.6;shin=30;spec=0x3a3a3a;break;
  case'leather':tex='brown_leather';rough=.62;shin=18;spec=0x222222;break;case'leather2':tex='fabric_leather_01';rough=.7;shin=14;spec=0x1a1a1a;break;
  case'cloth':tex='rough_linen';rough=.95;break;case'velvet':tex='velour_velvet';rough=.9;break;case'wool':tex='rough_linen';rough=1;break;case'pants':tex='fabric_leather_02';rough=.85;break;case'burlap':tex='hessian_230';rough=1;break;}
 if(tex&&!LOW){p.map=pbr(tex,'diff');p.normalMap=pbr(tex,'nor');if(HIGH&&kind!=='plate'&&kind!=='rust')p.roughnessMap=pbr(tex,'rough');}
 if(kind==='chain'){if(!HT.chain){HT.chain=chS('chain',6,3.5);}p.map=HT.chain;if(HIGH){p.bumpMap=HT.chain;p.bumpScale=.02;}rough=.45;met=.7;shin=50;spec=0x5a5a5a;}
 if(kind==='skin'){p.map=chS('skin');rough=.75;shin=6;p.color.multiplyScalar(.5);spec=0x080808;shin=3;}
 if(kind==='hair'){p.map=chS('fur',1,3);p.color.multiplyScalar(.75);rough=.55;shin=40;spec=0x2a2018;}
 if(o.alpha){p.alphaMap=o.alpha;p.alphaTest=.5;p.side=THREE.DoubleSide;p.transparent=false;}
 if(o.ds)p.side=THREE.DoubleSide;if(o.e!=null){p.emissive=new THREE.Color(o.e);p.emissiveIntensity=o.ei||1;}
 const m=HIGH?new SM(Object.assign(p,{roughness:rough,metalness:met})):new SM(Object.assign(p,{shininess:shin,specular:spec}));
 if(kind==='plate'||kind==='rust'){if(!HIGH){m.color.multiplyScalar(.95);m.specular.setHex(0x3a3a3a);}}else if(HIGH)m.envMapIntensity=.3;if(HIGH&&(kind==='plate'||kind==='rust'))m.envMapIntensity=.55;
 return m;}
/* sınıf stilleri */
const HSTY={sovalye:{armor:'plate',torso:'chain',tabard:'velvet',tabC:0x5a1418,emb:'#c8a868',pauld:3,cowl:0x5a5048,belt:2,straps:1,knee:1,hair:0x3a2416,fr:1},
 bekci:{armor:'rust',torso:'chain',tabard:'burlap',tabC:0x3a3a40,emb:'#9a9aa8',pauld:2,cowl:0x3a3a3a,belt:2,straps:2,knee:1,hair:0x1a1410,chains:1},
 arbalet:{armor:'rust',torso:'leather2',tabard:'cloth',tabC:0x5a4628,pauld:1,cowl:0x6a5a40,belt:2,straps:1,knee:1,hair:0x4a3018,quiver:1},
 avci:{armor:'leather',torso:'leather2',tabard:'cloth',tabC:0x34402a,pauld:1,cowl:0x3a3a2a,belt:1,straps:1,hair:0x2a1a10,quiver:1},
 cadi:{robe:1,torso:'velvet',tabC:0x24305a,cowl:0x2a3050,belt:1,hair:0x1a1a2a,sash:0x8a6a2a},
 rahip:{robe:1,torso:'velvet',tabC:0x4a0a12,cowl:0x2a0a10,belt:1,hair:0x1a0a08,pauld:1,armor:'plate',bone:1,sash:0xd8ccb0},
 rahibe:{robe:1,torso:'velvet',tabC:0x3a2a4a,cowl:0x2a1a3a,belt:1,hair:0x6a4a30,sash:0xc0a060},
 merc:{armor:'rust',torso:'leather2',tabard:'cloth',tabC:0x4a3a2a,pauld:1,cowl:0x4a4038,belt:1,straps:1,knee:1,hair:0x3a2a1a}};
function heroBuild(r,o){const H=hg(),S=HSTY[o.cls]||HSTY.merc,mats=[];
 const add=(par,list,m,tag)=>{if(!list.length)return null;const me=new THREE.Mesh(mergeParts(list),m);me.userData.ol=1;me.userData.hero=tag||1;par.add(me);mats.push(m);return me;};
 /* gizle: eski ilkel parçalar */
 for(const g of[r.chest,r.head,r.armL,r.armR,r.legL,r.legR,r.hips])if(g)for(const c of g.children)if(c.isMesh)c.visible=false;
 const rar=o.rar||0,trimE=rar>=5?0x3dffd0:rar>=4?0xd4a35a:rar>=3?0xff7a20:null;
 const cArm=o.pads!=null?o.pads:0x8a8a92,cBody=o.col,cCloak=o.cloak,cLea=o.beltC!=null?o.beltC:0x4a3020,cBoot=o.boots!=null?o.boots:0x3a2416,cGlove=o.gloves!=null?o.gloves:0x3a2618;
 const M={arm:hMat(S.armor||'plate',S.armor==='leather'?0x6a4a30:cArm,trimE?{e:trimE,ei:.06}:null),torso:hMat(S.torso,S.torso==='chain'?0xb0b0b8:S.robe?(S.tabC):mixCol(cBody,0x6a5038,.4)),lea:hMat('leather',cLea),boot:hMat('leather',cBoot),glove:hMat(o.gloves!=null&&o.gloves!==cLea?'plate':'leather2',cGlove),
  pants:hMat('pants',S.robe?0x2a2026:0x3a3028),skin:hMat('skin',o.skin),wool:hMat('wool',S.cowl||0x5a5048),hair:hMat('hair',S.hair||0x3a2416),buck:hMat('plate',0xc8a050,{e:0x2a1800,ei:.4}),dark:hMat('rust',0x3a3430)};
 if(trimE)M.trim=new THREE.MeshBasicMaterial({color:trimE});
 /* ===== GÖĞÜS ===== */
 const C=[],CA=[],CL=[],CB=[],CW=[],CD=[],CT=[];
 C.push(PT(H.torso,0,0,0,0,0,0,1,1,.8));
 if(!S.robe||S.armor){if(S.armor&&!S.robe){CA.push(PT(H.shellF,0,.36,.012,0,0,0,.275,.33,.235));CA.push(PT(H.shellF,0,.12,.01,0,0,0,.235,.17,.2));CA.push(PT(H.shellB,0,.38,-.01,0,0,0,.27,.3,.22));
   if(trimE)CT.push(PT(H.torT,0,.45,.0,Math.PI/2,0,0,.27,.22,.5));}}
 /* boyun atkısı / kukuleta yuvarlağı */
 CW.push(PT(H.tor,0,.635,0,Math.PI/2,0,0,.13,.12,.11));CW.push(PT(H.tor,0,.6,-.01,Math.PI/2+.12,0,0,.17,.15,.1));CW.push(PT(H.cone,.02,.5,.17,-.25,0,.05,.13,.22,.05));
 /* çapraz kayışlar */
 if(S.straps){[[1,.6],[-1,-.6]].slice(0,S.straps===2?2:1).forEach(([sd,a])=>{CL.push(PT(H.box,0,.32,.205,0,0,a,.055,.72,.018));CL.push(PT(H.box,0,.32,-.2,0,0,-a,.055,.72,.018));});CB.push(PT(H.cyl,0,.32,.225,Math.PI/2,0,0,.04,.02,.04));}
 /* kemerler, tokalar, keseler */
 CL.push(PT(H.ring,0,.03,0,0,0,0,.215,.06,.18));CB.push(PT(H.box,0,.03,.185,0,0,0,.07,.07,.02));
 if(S.belt>=2){CL.push(PT(H.ring,0,-.05,0,.12,0,.08,.228,.05,.19));CB.push(PT(H.box,.08,-.06,.19,0,0,0,.05,.05,.02));}
 CL.push(PT(H.box,.2,-.04,.06,0,.4,0,.07,.1,.06));CL.push(PT(H.box,-.19,-.03,-.1,0,-.5,0,.08,.09,.06));CL.push(PT(H.box,.02,-.03,-.19,0,0,0,.12,.08,.05));
 if(S.sash){/* kuşak */}
 if(S.quiver){CL.push(PT(H.cylT,-.12,.36,-.2,0,0,.45,.07,.5,.07));for(let i=0;i<5;i++)CD.push(PT(H.cyl,-.2+i*.02,.66,-.23+(i%2)*.02,0,0,.45,.006,.2,.006));}
 if(S.chains){for(let i=0;i<9;i++)CA.push(PT(H.torT,-.18+i*.045,.18-Math.sin(i/8*Math.PI)*.1,.2,0,0,i%2?Math.PI/2:0,.022,.03,.022));}
 if(S.bone){for(let i=0;i<5;i++)CD.push(PT(H.sph,(i-2)*.05,.55-Math.abs(i-2)*.02,.2,0,0,0,.025,.03,.02));}
 const dChest=[add(r.chest,C,M.torso),add(r.chest,CA,M.arm),add(r.chest,CL,M.lea),add(r.chest,CB,M.buck),add(r.chest,CW,M.wool),add(r.chest,CD,M.dark)];if(M.trim)add(r.chest,CT,M.trim);
 /* ===== OMUZLUKLAR (kollara bağlı: kolla birlikte döner) ===== */
 const pl=S.pauld||0;
 [[r.armL,-1],[r.armR,1]].forEach(([a,sd])=>{if(!a)return;const A=[],L=[],G=[],K=[],T=[],B=[];
  /* üst kol kolluk + dirsek */
  K.push(PT(H.cylT,0,-.14,0,0,0,0,.078,.3,.074));
  if(pl){for(let i=0;i<pl;i++){const s=1-i*.13;A.push(PT(H.cap,sd*(.01+i*.025),.05-i*.07,0,0,0,sd*(.35+i*.18),.16*s,.15*s,.145*s));}
   for(let i=0;i<4;i++){const an=(i/4)*Math.PI*2;B.push(PT(H.sphL,sd*.02+Math.cos(an)*.1,.08,Math.sin(an)*.09,0,0,0,.012));}
   if(trimE)T.push(PT(H.torT,sd*.02,.0,0,Math.PI/2,0,sd*.35,.16,.145,.6));
   if(S.armor&&!S.robe)A.push(PT(H.cap,0,-.3,.03,Math.PI/2.6,0,0,.065,.05,.06));}
  /* önkol: bileklik + plaka şeritleri + kayış halkaları */
  L.push(PT(H.cylB,0,-.44,0,0,0,0,.07,.24,.066));L.push(PT(H.ring,0,-.37,0,0,0,0,.074,.025,.07));L.push(PT(H.ring,0,-.51,0,0,0,0,.071,.025,.067));
  if(S.armor&&S.armor!=='leather')A.push(PT(H.box,0,-.44,.06,0,0,0,.07,.2,.02));
  /* el / eldiven: avuç + başparmak + kıvrık parmaklar */
  G.push(PT(H.box,0,-.6,.005,0,0,0,.085,.1,.065));G.push(PT(H.box,sd*-.04,-.585,.04,0,0,sd*.5,.03,.06,.03));G.push(PT(H.box,0,-.655,.03,.6,0,0,.08,.04,.05));
  add(a,K,S.robe?M.torso:(S.torso==='chain'?M.torso:hMat('cloth',mixCol(cBody,0x5a4a3a,.5))));add(a,A,M.arm);add(a,L,M.lea);add(a,G,M.glove);add(a,B,M.buck);if(M.trim)add(a,T,M.trim);});
 /* ===== BACAKLAR ===== */
 [[r.legL,-1],[r.legR,1]].forEach(([l,sd])=>{if(!l)return;const Pn=[],Bo=[],A=[],L=[];
  Pn.push(PT(H.cylB,0,-.17,0,0,0,0,.094,.36,.088));
  Bo.push(PT(H.cylT,0,-.47,.005,0,0,0,.082,.28,.08));Bo.push(PT(H.tor,0,-.335,.005,Math.PI/2,0,0,.088,.088,.07));/* bot ağzı kıvrımı */
  Bo.push(PT(H.box,0,-.595,.045,0,0,0,.115,.075,.22));Bo.push(PT(H.sph,0,-.585,.14,0,0,0,.058,.042,.05));
  L.push(PT(H.box,0,-.632,.045,0,0,0,.12,.022,.225));L.push(PT(H.ring,0,-.52,0,0,0,0,.084,.02,.082));
  if(S.knee)A.push(PT(H.cap,0,-.33,.055,Math.PI/2.2,0,0,.07,.055,.065));
  if(S.armor&&!S.robe&&S.armor!=='leather')A.push(PT(H.box,0,-.46,.07,0,0,0,.08,.18,.02));
  add(l,Pn,M.pants);add(l,Bo,M.boot);add(l,A,M.arm);add(l,L,M.dark);});
 /* ===== KAFA ===== */
 const hd=r.head,F=[],HR=[],HL=[],EY=[];
 F.push(PT(H.sph,0,0,0,0,0,0,.155,.175,.165));F.push(PT(H.sph,0,-.085,.045,0,0,0,.11,.08,.1));/* çene */F.push(PT(H.box,0,-.005,.162,-.2,0,0,.028,.06,.035));/* burun */
 F.push(PT(H.sph,-.152,-.005,0,0,0,0,.022,.04,.03));F.push(PT(H.sph,.152,-.005,0,0,0,0,.022,.04,.03));/* kulak */
 add(hd,F,M.skin);
 const eyeM=new THREE.MeshBasicMaterial({color:o.eye&&o.eye!==0x202020?o.eye:0x141010});[-1,1].forEach(sd=>{EY.push(PT(H.sph,sd*.055,.02,.148,0,0,0,.022,.014,.012));HR.push(PT(H.box,sd*.055,.055,.15,0,0,sd*-.18,.065,.014,.02));});
 const eyes=add(hd,EY,eyeM);
 const helm=o.helm!=null&&!(o.cls==='sovalye'&&!o.eqHelm);
 if(helm){const HM=hMat(S.armor==='rust'?'rust':'plate',o.helm,o.helmE?{e:o.helmE,ei:.15}:null),HA=[],HD=[],HE=[];
  HA.push(PT(H.helm,0,.0,0,0,0,0,1,.82,1));HA.push(PT(H.box,0,0,.205,0,0,0,.03,.24,.03));/* burun siperi */HA.push(PT(H.torT,0,-.2,0,Math.PI/2,0,0,.21,.21,.8));
  HD.push(PT(H.box,0,.025,.2,0,0,0,.27,.028,.03));/* göz yarığı */
  if(o.helmS==='horn')[-1,1].forEach(sd=>{HA.push(PT(H.horn,sd*.17,.12,0,0,sd>0?0:Math.PI,0,1.15,1.15,1.15));});
  if(o.helmS==='crest'){const cm=hMat('velvet',0x8a1a10);add(hd,[PT(H.box,0,.29,-.02,0,0,0,.035,.12,.32),PT(H.cone,0,.24,-.25,-1.2,0,0,.05,.3,.05)],cm);}
  add(hd,HA,HM);if(o.helmE)HE.push(PT(H.box,0,.025,.205,0,0,0,.25,.016,.02));add(hd,HD,new THREE.MeshBasicMaterial({color:0x050404}));if(HE.length)add(hd,HE,new THREE.MeshBasicMaterial({color:o.helmE}));if(eyes)eyes.visible=false;}
 else if(o.hood!=null){const HM2=hMat('wool',o.hood,{ds:1});add(hd,[PT(H.hood,0,.025,-.015,0,0,0,.215,.225,.225),PT(H.cone,0,.12,-.17,-.9,0,0,.08,.22,.07)],HM2);
  /* yüzü gölgeleyen perçem */HL.push(PT(H.lock,0,.1,.13,.5,0,0,.06,.1,.03));HL.push(PT(H.lock,-.06,.09,.135,.5,0,.2,.04,.09,.025));}
 else{/* dağınık saç: kafa üstü + aşağı/yana dökülen tutamlar + perçem */
  HL.push(PT(H.cap,0,.035,-.012,0,0,0,.178,.185,.185));HL.push(PT(H.sph,0,-.02,-.06,0,0,0,.165,.15,.14));const rnd=mulberry(77);
  for(let i=0;i<22;i++){const a=(i/22)*Math.PI*2;const back=Math.cos(a)<-.2;if(Math.cos(a)>.25)continue;const rr=.15;const x=Math.sin(a)*rr,z=Math.cos(a)*rr;const len=.11+rnd()*.12+(back?.06:0);
   HL.push(PT(H.lock,x*1.02,-.02-len*.3,z*1.02-.01,Math.cos(a)*-.35+(rnd()-.5)*.3,0,Math.sin(a)*.35+(rnd()-.5)*.3+Math.PI,.04+rnd()*.015,len,.025));}
  for(let i=0;i<5;i++){const x=-.08+i*.04;HL.push(PT(H.lock,x,.1-(i%2)*.015,.14,Math.PI-1.05,0,x*2.5,.04,.08+(i%3)*.02,.022));}
}
 add(hd,HR,M.hair);const hairM=add(hd,HL,M.hair);
 /* ===== KALÇA: tabard (yırtık, nakışlı) ya da cüppe eteği ===== */
 const tat=tatterTex(o.cls?o.cls.length:3);r.cloth=[];
 if(S.robe){const RM=hMat(S.torso,S.tabC,{alpha:tat});const sk=new THREE.Mesh(H.skirt,RM);sk.userData.ol=1;sk.scale.set(1,1,.85);r.hips.add(sk);r.skirt=sk;mats.push(RM);
  if(S.sash){const sm=hMat('cloth',S.sash);add(r.hips,[PT(H.ring,0,-.02,0,0,0,0,.225,.07,.195),PT(H.box,.07,-.2,.2,0,0,.1,.06,.36,.01)],sm);}
  /* cüppede bacak parçası gereksiz: sadece botlar görünsün */for(const l of[r.legL,r.legR])if(l)for(const c of l.children)if(c.userData.hero&&c.material===M.pants)c.visible=false;}
 else{const TM=hMat(S.tabard||'cloth',S.tabC,{alpha:tat});const mk=(w,h,z,ry,sx,sy)=>{const g=new THREE.PlaneGeometry(w,h,6,22);g.translate(0,-h/2,0);const m=new THREE.Mesh(g,TM);m.userData.ol=1;m.position.set(sx||0,sy||-.03,z);m.rotation.y=ry;r.hips.add(m);m.userData.base=Float32Array.from(g.attributes.position.array);r.cloth.push(m);return m;};
  const fr=mk(.3,.6,.215,0);mk(.32,.62,-.2,Math.PI);mk(.16,.42,0,Math.PI/2,.225,-.05);mk(.16,.42,0,-Math.PI/2,-.225,-.05);mats.push(TM);
  if(S.emb){const em=new THREE.Mesh(new THREE.PlaneGeometry(.2,.2),new (HIGH?THREE.MeshStandardMaterial:THREE.MeshLambertMaterial)({map:emblemTex(S.emb),transparent:true,depthWrite:false}));em.position.set(0,-.17,.003);fr.add(em);em.userData.ol=1;}}
 /* ===== PELERİN ===== */
 if(cCloak!=null){const CM=hMat(S.robe?'velvet':'wool',cCloak,{alpha:tatterTex(9)});const g=new THREE.PlaneGeometry(.58,1.06,16,36);g.translate(0,-.53,0);const cp=new THREE.Mesh(g,CM);cp.userData.ol=1;cp.position.set(0,.6,-.205);cp.rotation.x=.05;r.chest.add(cp);
  cp.userData.base=Float32Array.from(g.attributes.position.array);r.cape=cp;mats.push(CM);
  /* omuz bağlantısı / yaka */add(r.chest,[PT(H.tor,0,.6,-.08,Math.PI/2+.25,0,0,.2,.12,.08)],CM);}
 r.hero=1;r.hairM=hairM;r.mats.push(...mats.filter(m=>m&&m.emissive&&!m.alphaMap));r.heroT=0;r.capeV=0;
 return r;}
{const _br2=buildRig;buildRig=function(o){const r=_br2(o);if(!o||!o.hero||o.rig!=='hum')return r;/* düşük kalitede de kahraman gövdesi: eski basit karakter görünmesin */try{heroBuild(r,o);if(o.cls)heroShield(r,o.cls);}catch(e){console.warn('hero',e);}return r;};}
/* Yalnız takılı GLB'nin arkasında gizlenen eski pelerin ağı. */
function hiddenCape23(r){const s=r.kg170?.s;return s&&s.parent===r.body&&s.visible&&r.cape.visible===false&&MODE==='play'&&P&&r===P.rig;}
/* ikincil hareket: pelerin rüzgârı, tabard salınımı, saç */
{const _ar=animRig;animRig=function(r,dt,s){_ar(r,dt,s);if(!r.hero)return;r.heroT+=dt;const sp=clamp(s.spd/2.4,0,1),T=r.heroT;r.capeV=lerp(r.capeV,sp,Math.min(1,dt*3));const lL=r.legL?r.legL.rotation.x:0,lR=r.legR?r.legR.rotation.x:0;
 if(r.cape&&!hiddenCape23(r)){const g=r.cape.geometry,P=g.attributes.position,B=r.cape.userData.base;for(let i=0;i<P.count;i++){const y=B[i*3+1],x=B[i*3],t=-y/1.06;const lift=r.capeV*.55*t*t+(.04+r.capeV*.06)*t*Math.sin(T*(3+r.capeV*5)+x*6+t*4);P.array[i*3+2]=B[i*3+2]-lift-t*.06;P.array[i*3+1]=y+lift*.25*t;P.array[i*3]=x+Math.sin(T*2.3+t*3)*.02*t;}P.needsUpdate=true;g.computeVertexNormals();}
 if(r.cloth)r.cloth.forEach((m,k)=>{const g=m.geometry,P=g.attributes.position,B=m.userData.base;const sw=k===0?-lR*.55:k===1?lL*.45:k===2?(lR-lL)*.25:(lL-lR)*.25;for(let i=0;i<P.count;i++){const y=B[i*3+1],t=-y/.62;P.array[i*3+2]=B[i*3+2]+(sw*t*.42+Math.sin(T*4+B[i*3]*9+t*3)*.012*t)*(k<2?1:.6)+(k===1?-sp*.12*t*t:0);}P.needsUpdate=true;});
 if(r.skirt){r.skirt.rotation.x=(lR-lL)*.06-sp*.08;r.skirt.rotation.z=Math.sin(T*2)*.02;}
 if(r.hairM){r.hairM.rotation.x=-sp*.08+Math.sin(T*9)*.012*sp;}};}
/* oyuncu, parti ve paralı askerlerde aç */
{const _eq=eqLook;eqLook=function(){const o=_eq();o.hero=1;o.cls=P.cls;o.eqHelm=!!P.eq.helm;o.rar=P.eq.armor?P.eq.armor.rar:0;return o;};}
window.__hero={heroBuild,HSTY};
