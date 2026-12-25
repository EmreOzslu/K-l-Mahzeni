/* ================= EL557 · Elle yapılmış ilk iki mahzen: 1. kat Kafes Ağzı, 2. kat Çıkrık Kuyusu =================
 Kül Mahzeni'nin 1. ve 2. katı artık rastgele üretilmez. Oda yerleri, geçitler, çukurlar, sütunlar, süs, ışık, düşman yerleşimi
 ve anahtarı düşüren Kat Bekçisi'nin dövüşü elle yazıldı.
 Akış: kafesle iniş → odalar → bekçi arenası (giriş kartı + mühür) → bekçi ölünce demir parmaklık kalkar → bekçi sandığı → Mühür Anahtarı → portal.
 Yalnız gerçek kat inişinde çalışır (ON 'preFloor' işareti + act 0, kat 1-2, patron değil); prolog, antrenman, yarık, kuyu, PvP zonları dokunulmaz.
 Online: harita ve düşmanlar tohumla herkeste aynı kurulur; bekçinin özel saldırıları yalnız host/tek kişide işler (uyarı alanları tele ile misafirlere yayılır),
 mühür yalnız çevrimdışı kapanır. Kapalıyken (EL557.on=0) eski rastgele üretim aynen çalışır. */
/* kir lekesi: TEX.grime kare ve opaktır, yere serilince beyaz kare görünüyordu; kenarı düzensiz solan sürümü */
let LEKE557=null;function leke557(){if(LEKE557)return LEKE557;const N=128,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');if(!x||!x.createRadialGradient)return TEX.dot;for(let i=0;i<46;i++){const a=i*2.399,r=Math.sqrt(i/46)*40,w=9+(i*7%13),X=64+Math.cos(a)*r,Y=64+Math.sin(a)*r,g=x.createRadialGradient(X,Y,0,X,Y,w);g.addColorStop(0,'rgba(120,112,96,.30)');g.addColorStop(1,'rgba(120,112,96,0)');x.fillStyle=g;x.fillRect(0,0,N,N);}return LEKE557=new THREE.CanvasTexture(c);}

const EL557={on:1,want:0,err:0};
function isHand557(z){return !!(EL557.on&&z&&z.kind==='dungeon'&&z.act===0&&!z.boss&&(z.floor===1||z.floor===2)&&!z.prolog10&&!z.train&&!z.kuyu&&!z.pvp&&!z.rift&&!z.world&&!z.sea);}
/* ---------- kat tarifleri (hücre koordinatı; dünya = hücre + .5) ---------- */
const FL557={
 1:{W:70,H:88,n:'Kafes Ağzı',
  rooms:[['a','Kafes İnişi',29,74,12,10,0,'Kafes burada durur. Yukarısı artık yalnız bir ışık.'],['b','Çentik Koridoru',33,58,4,16,0,'İlk inenler günlerini bu duvarlara kazırdı.'],
   ['c','İlk Kamp',8,56,16,13,0,'Ateş çoktan sönmüş. Uyuyanlar uyanmamış.'],['d','Kemik Nişleri',48,40,9,26,0,'Ölüler duvara dizilmiş. Bazıları yerinde değil.'],
   ['e','Çöken Kapı Evi',25,39,20,15,0,'Kapıyı tutanlar kapının altında kaldı.'],['f','Gemici Şapeli',6,28,14,13,0,'Sunak hâlâ sıcak. Birileri dua ediyor.'],
   ['g','Hazine Mahzeni',50,24,12,10,0,'Kale vergisinin yarısı buraya inmiş, hiç çıkmamış.'],['h','Kapı Avlusu',25,10,21,21,1,'Çan asılı. Bekçi bekliyor.'],['k','Kapı Ardı',31,2,9,6,0,'Aşağı inen basamaklar.']],
  cor:[[24,63,32,63,3],[33,54,33,57,4],[37,60,47,60,3],[45,46,47,46,3],[12,41,12,55,3],[20,36,23,42,3,1],[52,34,52,39,3],[33,31,33,38,4],[34,8,34,9,3]],
  niche:[[47,42],[47,51],[47,54],[47,57],[47,64],[57,42],[57,45],[57,48],[57,51],[57,54],[57,57],[57,60],[57,63]],
  wall:[[41,40],[42,40],[43,40],[41,41],[42,41],[43,41],[42,42],[43,42],[26,50],[26,51],[27,51]],
  pil:[[29,42],[40,42],[29,49],[40,49],[8,31],[17,31],[43,20],[39,26],[31,26],[28,20],[31,14],[39,14]],
  pit:[],pitC:[],gate:[34,8,3,2],start:[35.5,78.2],exit:[35.5,4.8],arena:[35.5,20.5,10.5],
  boss:{t:'brute',x:35.5,z:15.5,hp:2.1,n:'Kapı Bekçisi Hask',sub:'Kafes Ağzı · Mühür Anahtarı onda',col:0xff6a3a,
   say:'Ozan seni mi gönderdi? Kapıyı kapatmaya mı? Ha! Kapı içeriden açılır, evlat.'},
  mobs:[['crawler',34.5,66],['crawler',35.6,61.5],
   ['zombie',12.5,60],['zombie',18.5,60.5],['zombie',13,65.2],['zombie',19,65.6],['caster',10,67],['gravedog',21,63],['gravedog',21.6,61.4],
   ['archer',50.5,41.5],['archer',54.5,41.5],['archer',52.5,42.6],['crawler',57.5,45.5],['crawler',47.5,51.5],['crawler',57.5,54.5],['crawler',57.5,60.5],
   ['zombie',52.5,47.5],['zombie',50.5,53],['zombie',54.5,58],['bomber',52.5,62.2],
   ['knight',56,28.5,2],['archer',51.5,25.6],['archer',60.5,26],['zombie',53.5,31],['zombie',58.5,31],
   ['knight',35,46.5,1,['kalkan']],['gravedog',31,44,1,['hiz']],['gravedog',39,44,1,['hiz']],['gravedog',35,51.5],['zombie',28,47],['zombie',42,50.5],['zombie',32,52.5],['bomber',38,40.6],['archer',43.5,45.5],
   ['cultist',10.5,30.8],['cultist',14.5,30.8],['cultist',12.5,31.6],['caster',12.5,34],['zombie',9.5,36.5],['zombie',15.5,37.5],
   ['fiend',34,35],['fiend',36,33]]},
 2:{W:76,H:90,n:'Çıkrık Kuyusu',
  rooms:[['a','Kafes Durağı',6,76,13,10,0,'Kafes buraya kadar inmiş, ötesine düşmüş.'],['b','Zincir Galerisi',5,44,16,27,0,'Zincirler hâlâ sallanıyor. Rüzgâr yok.'],
   ['c','Günler Duvarı',26,54,14,11,0,'Bir duvar dolusu gün. Sonuncusu yarım.'],['g','Kazıcı İni',6,30,11,9,0,'Kazıcılar buradan çıkış aradı.'],
   ['d','Yarık Köprüsü',44,50,22,16,0,'Köprü tutar. Çoğunlukla.'],['e2','Doğu Mezarı',58,30,12,12,0,'Kuyu bekçilerinin taş yatakları.'],
   ['e1','Batı Mezarı',42,30,11,10,0,'Mumlar yeni. Kim yakıyor?'],['f','Çıkrık Kuyusu',14,13,23,23,1,'Çıkrık döner. Zincir aşağı iner.'],['k','Kuyu Ağzı',21,3,10,6,0,'Daha aşağısı.']],
  cor:[[10,71,10,75,4],[21,58,25,58,3],[10,39,10,43,3],[40,58,43,58,3],[62,42,62,49,3],[53,34,57,34,3],[37,24,44,30,3,1],[24,9,24,12,3]],
  niche:[],wall:[],
  pil:[[9,47],[16,47],[9,51],[16,51],[9,55],[16,55],[9,59],[16,59],[9,63],[16,63],[9,67],[16,67],[31,30],[19,30],[19,18],[31,18]],
  pit:[[48,51,14,7],[48,61,14,4]],pitC:[[25.5,24.5,3.6]],gate:[24,9,3,4],start:[12.5,78.6],exit:[26.5,5.5],arena:[25.5,24.5,11.5],
  boss:{t:'knight',x:25.5,z:16.2,hp:2.4,n:'Çıkrıkçı Gisli',sub:'Çıkrık Kuyusu · Mühür Anahtarı onda',col:0xd0a060,
   say:'Çıkrık hâlâ döner. Zincire bir halka daha lazım.'},
  mobs:[['zombie',8,66],['zombie',17.5,64],['zombie',12.5,57],['zombie',9.5,50],['crawler',13,62],['crawler',12,52.5],['crawler',14.5,47.5],
   ['archer',7,45.5],['archer',18.6,45.5],['gravedog',12.5,68.5],['gravedog',15,60],['cultist',18,54],
   ['brute',11.5,33.5,2],['zombie',8,36.5],['zombie',14.5,36.6],['crawler',8,31.6],['crawler',15,31.6],
   ['zombie',29,57],['zombie',33,62],['zombie',37,58],['caster',36.5,63],['archer',28,62.5],['archer',31,55.5],['bomber',34.5,59.5],
   ['zombie',52,59.5],['zombie',57,59.5],['bomber',55,59.2],['crawler',54,50.5],['crawler',55,65.5],['archer',63.6,56.6],['archer',64,62.6],['knight',63.8,59.5,1,['kalkan']],
   ['zombie',61,33],['zombie',67,38.5],['cultist',60,38.5],['cultist',66.5,32],['caster',63.5,35.5],['gravedog',64,40],
   ['archer',44,31.5],['archer',50.6,31.5],['zombie',45,37.5],['zombie',50,37.6],['fiend',47,34],['fiend',48.6,35.6],
   ['crawler',40,25.5],['crawler',43,25.2]]}};
/* ---------- ortak malzeme ve geometri ---------- */
let M557=null,G557=null;
function mats557(){if(M557)return M557;const P=propMats();
 M557={stone:P.stone,stoneD:P.stoneD,wood:P.wood,woodD:P.woodD,metal:P.metal,bone:P.bone,wax:P.wax,flame:P.flame,coal:P.coal,gold:P.gold,clay:P.clay,
  iron:mkMat(0x2b2926,{m:.8,r:.45}),rust:mkMat(0x5e3b26,{m:.5,r:.7}),ash:mkMat(0x2e2a28,{r:1,nomap:1}),cloth:mkMat(0x5a1c16,{r:1}),clothB:mkMat(0x5a4e3c,{r:1}),
  rope:mkMat(0x8a7350,{r:1}),bronze:mkMat(0x8a6a30,{m:.75,r:.35}),rubble:mkMat(0x5c5852,{r:1}),dirt:mkMat(0x3a3028,{r:1,nomap:1}),
  scratch:mkMat(0xc8bca4,{r:1,nomap:1}),ember:new THREE.MeshBasicMaterial({color:0xff4a10}),pit:new THREE.MeshBasicMaterial({color:0x020101}),
  shaft:new THREE.MeshBasicMaterial({color:0xffd8a8,transparent:true,opacity:.075,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide})};return M557;}
function geo557(){if(G557)return G557;G557={tor:new THREE.TorusGeometry(1,.26,5,10),dod:new THREE.DodecahedronGeometry(1,0),
 shaft:new THREE.CylinderGeometry(1.7,2.4,12,18,1,true),disc:new THREE.CircleGeometry(1,28)};return G557;}
/* ---------- örnekli çizim: aynı geometri+malzeme 16 hücrelik parçada tek InstancedMesh ---------- */
function bat557(){const L=new Map();return{
 add(geo,mat,x,y,z,sx,sy,sz,ry,rx,rz,col){const k=geo.uuid+'|'+mat.uuid+'|'+Math.floor(x/16)+','+Math.floor(z/16);let a=L.get(k);if(!a)L.set(k,a={geo,mat,l:[]});
  a.l.push([x,y,z,sx,sy==null?sx:sy,sz==null?sx:sz,ry||0,rx||0,rz||0,col]);},
 flush(zn){const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),p=new THREE.Vector3(),s=new THREE.Vector3(),c=new THREE.Color();let n=0;
  for(const a of L.values()){const im=new THREE.InstancedMesh(a.geo,a.mat,a.l.length);
   a.l.forEach((v,i)=>{e.set(v[7],v[6],v[8],'YXZ');q.setFromEuler(e);p.set(v[0],v[1],v[2]);s.set(v[3],v[4],v[5]);m.compose(p,q,s);im.setMatrixAt(i,m);c.setHex(v[9]==null?0xffffff:v[9]);im.setColorAt(i,c);});
   im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;im.userData.keep12=1;im.userData.d557=1;
   if(typeof sph12==='function')sph12(im);else im.frustumCulled=false;zn.group.add(im);n++;}L.clear();return n;}};}
/* ---------- süs takımı ---------- */
function kit557(z){const M=mats557(),T=geo557(),B=bat557();const k={z,M,T,B,
 box:(m,x,y,q,sx,sy,sz,ry,rx,rz,c)=>B.add(RG.box,m,x,y,q,sx,sy,sz,ry,rx,rz,c),
 cyl:(m,x,y,q,r,h,ry,rx,rz,c)=>B.add(RG.cyl,m,x,y,q,r,h,r,ry,rx,rz,c),
 sph:(m,x,y,q,sx,sy,sz,c)=>B.add(RG.sph,m,x,y,q,sx,sy,sz,0,0,0,c),
 cone:(m,x,y,q,r,h,ry,rx,rz,c)=>B.add(RG.cone,m,x,y,q,r,h,r,ry,rx,rz,c),
 rock:(x,q,s,c)=>B.add(T.dod,M.rubble,x,s*.42,q,s*R(.8,1.25),s*R(.45,.8),s*R(.8,1.25),R(0,6.3),R(-.3,.3),R(-.3,.3),c),
 /* iki nokta arası çubuk (ip, zincir teli, kiriş) */
 rod(m,x0,y0,z0,x1,y1,z1,r){const dx=x1-x0,dy=y1-y0,dz=z1-z0,L=Math.hypot(dx,dy,dz)||.01;B.add(RG.cyl,m,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,r,L,r,Math.atan2(dx,dz),Math.acos(Math.max(-1,Math.min(1,dy/L))),0);},
 chainV(x,y0,q,y1){for(let y=y0,i=0;y<y1;y+=.15,i++)B.add(T.tor,M.iron,x,y,q,.055,.08,.055,i%2?Math.PI/2:0,0,0);},
 skull(x,y,q,ry){k.sph(M.bone,x,y+.1,q,.11,.1,.13);k.box(M.bone,x+Math.sin(ry||0)*.06,y+.03,q+Math.cos(ry||0)*.06,.1,.05,.08,ry||0);},
 bones(x,q,n){for(let i=0;i<n;i++)k.cyl(M.bone,x+R(-.4,.4),.035,q+R(-.4,.4),.028,R(.25,.5),R(0,6.3),Math.PI/2,0);if(chance(.7))k.skull(x+R(-.2,.2),0,q+R(-.2,.2),R(0,6));},
 candles(x,q,n,lit){for(let i=0;i<n;i++){const h=R(.1,.36),cx=x+R(-.22,.22),cz=q+R(-.22,.22);k.cyl(M.wax,cx,h/2,cz,.035,h);k.cone(M.flame,cx,h+.05,cz,.025,.08);}
  k.cyl(M.wax,x,.01,q,.3,.02,0,0,0,0xd8ccb0);if(lit)z.lights.push({x,y:.7,z:q,c:0xffb060,i:1,r:4.6,fl:1});},
 /* duvara kazınmış çentik grupları: yüz çizgisi boyunca, normal oda içine bakar */
 tally(x,q,nx,nz,len,n){const tx=-nz,tz=nx,ry=Math.atan2(nx,nz);for(let i=0;i<n;i++){const u=R(.1,len-.3),y=R(.32,.82),cx=x+tx*u+nx*.012,cz=q+tz*u+nz*.012;
  if(cellAt(z,Math.floor(cx-nx*.3),Math.floor(cz-nz*.3))!==1||cellAt(z,Math.floor(cx+nx*.3),Math.floor(cz+nz*.3))!==0)continue;
  for(let j=0;j<4;j++)B.add(RG.box,M.scratch,cx+tx*(j*.045-.07),y,cz+tz*(j*.045-.07),.014,.2,.01,ry,0,R(-.08,.08));
  if(chance(.85))B.add(RG.box,M.scratch,cx,y,cz,.014,.27,.01,ry,0,1.05);}},
 bedroll(x,q,ry,c){k.box(M.clothB,x,.04,q,.7,.07,1.7,ry,0,0,c);k.box(M.cloth,x+Math.sin(ry)*.65,.09,q+Math.cos(ry)*.65,.55,.12,.28,ry);},
 bench(x,q,ry,len){k.box(M.woodD,x,.42,q,len,.08,.42,ry);k.box(M.woodD,x,.62,q-Math.cos(ry)*.2,len,.38,.06,ry);for(const s of[-1,1])k.box(M.woodD,x+Math.cos(ry)*s*len*.42,.2,q-Math.sin(ry)*s*len*.42,.08,.4,.38,ry);},
 sarc(x,q,ry){k.box(M.stoneD,x,.35,q,1,.7,2.2,ry);k.box(M.stone,x,.74,q,1.1,.1,2.3,ry);k.box(M.stone,x,.82,q,.12,.06,1.1,ry);k.box(M.stone,x,.82,q-Math.cos(ry)*.3,.6,.06,.12,ry);},
 pile(x,q,n,s){for(let i=0;i<n;i++)k.rock(x+R(-s,s),q+R(-s,s),R(.18,.45));}};return k;}
/* kırılabilir eşya (taban decorate ile aynı kayıt) */
function brk557(z,kind,x,y){const g=propMesh(kind,z,x,y);z.brk.push({x:g.position.x,z:g.position.z,r:.35,g,kind});return g;}
/* gerçek 3B model + yüklenmezse görünen basit yedek */
function glb557(z,name,x,y,h,ry,o){o=o||{};const g=new THREE.Group();g.position.set(x,o.y||0,y);if(o.rx)g.rotation.x=o.rx;if(o.rz)g.rotation.z=o.rz;
 if(o.fb){const M=mats557();const f=mesh(RG.box,o.fbm||M.woodD,g,0,(o.fb[1]||h)/2,0,o.fb[0],o.fb[1]||h,o.fb[2]||o.fb[0]);f.rotation.y=ry||0;}
 z.group.add(g);if(!LOW&&typeof placeGLB==='function')placeGLB(g,name,{h,ry:ry||0});return g;}
function wallBan557(z,x,y,nx,nz){return propMesh('banner',z,x,y,nx,nz);}
function warn557(w,e){if(EL557.err++<6)console.warn('el557 '+w,e);}
/* ---------- planı kaz (rastgele genDungeon yerine) ---------- */
function gen557(z,F){const W=F.W,H=F.H,g=new Uint8Array(W*H).fill(1);z.W=W;z.H=H;z.grid=g;z.pil=new Set();
 const set=(x,y,v)=>{if(x>0&&y>0&&x<W-1&&y<H-1)g[y*W+x]=v;};
 const rooms=F.rooms.map(([k,n,x,y,w,h,c,l])=>({k557:k,n557:n,l557:l,x,y,w,h,circ:!!c,cx:Math.floor(x+w/2),cy:Math.floor(y+h/2)}));
 for(const r of rooms)for(let x=r.x;x<r.x+r.w;x++)for(let y=r.y;y<r.y+r.h;y++){if(r.circ){const dx=(x+.5-(r.x+r.w/2))/(r.w/2),dy=(y+.5-(r.y+r.h/2))/(r.h/2);if(dx*dx+dy*dy>1)continue;}set(x,y,0);}
 for(const[x1,y1,x2,y2,w,hv]of F.cor){const c=(x,y)=>{for(let a=0;a<w;a++)for(let b=0;b<w;b++)set(x+a,y+b,0);},sx=Math.sign(x2-x1)||1,sy=Math.sign(y2-y1)||1;
  if(hv){for(let x=x1;x!==x2+sx;x+=sx)c(x,y1);for(let y=y1;y!==y2+sy;y+=sy)c(x2,y);}else{for(let y=y1;y!==y2+sy;y+=sy)c(x1,y);for(let x=x1;x!==x2+sx;x+=sx)c(x,y2);}}
 for(const[x,y]of F.niche)set(x,y,0);for(const[x,y]of F.wall)set(x,y,1);
 for(const[x,y]of F.pil){set(x,y,1);z.pil.add(y*W+x);}
 for(const[x,y,w,h]of F.pit)for(let a=x;a<x+w;a++)for(let b=y;b<y+h;b++)set(a,b,2);
 for(const[cx,cy,r]of F.pitC)for(let a=Math.floor(cx-r);a<=cx+r;a++)for(let b=Math.floor(cy-r);b<=cy+r;b++)if(Math.hypot(a+.5-cx,b+.5-cy)<r)set(a,b,2);
 /* parmaklık hücreleri: kaplama kurulurken açık (taban taşı döşensin), düşmanlar kurulunca kapanır */
 const[gx,gy,gw,gh]=F.gate;z.gate557=[];for(let a=gx;a<gx+gw;a++)for(let b=gy;b<gy+gh;b++)z.gate557.push(b*W+a);
 z.rooms=rooms;z.exitRoom=rooms.find(r=>r.k557==='k');z.start={x:F.start[0],z:F.start[1]};z.seen=new Uint8Array(W*H);z.arena={x:F.arena[0],z:F.arena[1],r:F.arena[2]};
 /* rastgele süsleyiciler ve kat varyantları bu iki katı atlar */
 Object.assign(z,{hand557:z.floor,fl557:F,w1:1,ev7:1,k499:{on:0},noVar:1,noScale9:1,p2:1,w5:1,dc152:1,lt154:1,w2p:1,pop25:1,rm557:{},an557:[]});}
/* ---------- tekrar kullanılan parçalar ---------- */
function lore557(z,x,q,label,text){const g=new THREE.Group();g.position.set(x,0,q);z.group.add(g);try{decal(TEX.rune,x,q,.9,0xd8b070,.3,1e9,false,z);}catch(e){}
 const it={kind:'lore557',x,z:q,r:1.5,label,g,act(){this.used=true;say(label,[text],'#d8c8a0');}};z.inter.push(it);return it;}
function shaft557(z,x,q,i){const T=geo557(),M=mats557(),m=new THREE.Mesh(T.shaft,M.shaft);m.position.set(x,6,q);m.renderOrder=3;m.userData.dyn=1;z.group.add(m);
 z.lights.push({x,y:4,z:q,c:0xffd8a8,i:2.2*i,r:10});(z.sh557=z.sh557||[]).push({x,z:q,i});}
function pit557(z,x,q,w,h,round){const M=mats557(),m=new THREE.Mesh(round?geo557().disc:FXG.plane,M.pit);m.rotation.x=-Math.PI/2;m.position.set(x,-.58,q);if(round)m.scale.setScalar(w);else m.scale.set(w,h,1);z.group.add(m);
 z.emit.push({x,y:-.2,z:q,k:'mist',w:round?w*.8:w/2,h:round?w*.8:h/2,a:0});}
function fire557(k,x,q){for(let i=0;i<9;i++){const a=i/9*6.283;k.rock(x+Math.cos(a)*.78,q+Math.sin(a)*.78,.27);}k.cyl(k.M.ash,x,.02,q,.64,.04);
 for(let i=0;i<4;i++)k.cyl(k.M.coal,x+R(-.2,.2),.1,q+R(-.2,.2),.07,.8,R(0,3),Math.PI/2,0);k.sph(k.M.ember,x,.05,q,.24,.04,.24);}
/* kafes: oyuncu yukarıdan bununla iner */
function cage557(z,x,q,o){o=o||{};const M=mats557(),g=new THREE.Group();g.position.set(x,o.y||0,q);g.rotation.set(o.rx||0,o.ry||0,o.rz||0);const s=o.s||3.2,h=o.h||2.8,hs=s/2,st=o.st||.36,br=o.br||.025;
 mesh(RG.box,M.iron,g,0,.04,0,s,.08,s);if(s>1.5)mesh(RG.box,M.woodD,g,0,.1,0,s-.2,.05,s-.2);
 for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])mesh(RG.box,M.iron,g,a*hs,h/2,b*hs,.1,h,.1);
 for(const y of[h,h*.5])for(const[a,b,rot]of[[0,-1,0],[0,1,0],[-1,0,1],[1,0,1]]){if(o.open&&b===-1&&y!==h)continue;const m=mesh(RG.box,M.iron,g,a*hs,y,b*hs,s,.07,.07);if(rot)m.rotation.y=Math.PI/2;}
 for(let u=-hs+st;u<hs-.05;u+=st){mesh(RG.cyl,M.iron,g,u,h/2,hs,br,h,br);mesh(RG.cyl,M.iron,g,-hs,h/2,u,br,h,br);if(!o.bent||u<0)mesh(RG.cyl,M.iron,g,hs,h/2,u,br,h,br);if(!o.open)mesh(RG.cyl,M.iron,g,u,h/2,-hs,br,h,br);}
 for(const r of[Math.PI/4,-Math.PI/4])mesh(RG.box,M.iron,g,0,h+.05,0,s*1.4,.06,.06).rotation.y=r;
 if(o.open&&o.door!==false){const d=new THREE.Group();d.position.set(-hs,0,-hs);d.rotation.y=o.door==null?1.1:o.door;g.add(d);for(let u=.18;u<s*.5;u+=st)mesh(RG.cyl,M.iron,d,u,h*.45,0,br,h*.9,br);
  mesh(RG.box,M.iron,d,s*.25,h*.88,0,s*.5,.06,.06);mesh(RG.box,M.iron,d,s*.25,.1,0,s*.5,.06,.06);}
 z.group.add(g);return g;}
/* demir parmaklık + taş kemer; parmaklık bekçi ölünce kalkar */
function pcull557(k,z,cx,cz,w){const M=k.M,g=new THREE.Group();g.position.set(cx,0,cz);g.userData.dyn=1;const n=Math.round(w/.42);
 for(let i=0;i<=n;i++){const x=-w/2+i*w/n;mesh(RG.cyl,M.iron,g,x,1.38,0,.05,2.6,.05);mesh(RG.cone,M.iron,g,x,.1,0,.07,.2,.07).rotation.x=Math.PI;}
 for(const y of[.5,1.4,2.3])mesh(RG.box,M.iron,g,0,y,0,w+.1,.08,.08);z.group.add(g);
 k.box(M.stoneD,cx-w/2-.42,1.6,cz-.4,.8,3.2,1.1);k.box(M.stoneD,cx+w/2+.42,1.6,cz-.4,.8,3.2,1.1);k.box(M.stone,cx,3.35,cz-.4,w+1.9,.5,1.25);k.box(M.stone,cx,3.35,cz+.24,.55,.75,.12);
 k.chainV(cx-w/2-.1,2.7,cz-.1,3.1);k.chainV(cx+w/2+.1,2.7,cz-.1,3.1);return g;}
function bell557(k,z,x,q){const M=k.M;for(const s of[-1,1]){k.box(M.woodD,x+s*1.9,1.65,q,.26,3.3,.26);k.box(M.stoneD,x+s*1.9,.12,q,.6,.24,.9);k.rod(M.woodD,x+s*1.9,0,q-.65,x+s*1.9,2.1,q,.06);k.rod(M.woodD,x+s*1.9,0,q+.65,x+s*1.9,2.1,q,.06);}
 k.box(M.woodD,x,3.32,q,4.3,.3,.3);const g=new THREE.Group();g.position.set(x,3.15,q);g.userData.dyn=1;mesh(RG.box,M.iron,g,0,-.05,0,.5,.12,.2);
 mesh(RG.cone,M.bronze,g,0,-.62,0,.62,1,.62);mesh(RG.cyl,M.bronze,g,0,-1.12,0,.66,.1,.66);mesh(RG.sph,M.bronze,g,0,-.2,0,.3,.22,.3);mesh(RG.sph,M.iron,g,0,-1.02,0,.12,.12,.12);z.group.add(g);return g;}
/* kapağı kayabilen taş lahit */
function sarc557(k,z,x,q,ry){const M=k.M;k.box(M.stoneD,x,.35,q,1,.7,2.2,ry);k.box(M.stone,x,.05,q,1.2,.1,2.4,ry);
 const g=new THREE.Group();g.position.set(x,.76,q);g.rotation.y=ry;g.userData.dyn=1;mesh(RG.box,M.stone,g,0,0,0,1.1,.12,2.3);mesh(RG.box,M.stoneD,g,0,.08,.1,.12,.06,1.2);mesh(RG.box,M.stoneD,g,0,.08,-.25,.62,.06,.12);z.group.add(g);return g;}
/* ---------- 1. kat süsü: Kafes Ağzı ---------- */
function d1_557(k,z){const M=k.M,Rm=c=>z.rooms.find(r=>r.k557===c),fc=k.fc,bl=TEX.blood||[];
 const brz=(x,q,c)=>{if(cellAt(z,Math.floor(x),Math.floor(q))===0)brazier(z,x,q,c||fc);};
 const dc=(t,x,q,s,c,o)=>{if(t)try{decal(t,x,q,s,c==null?0xffffff:c,o==null?.6:o,1e9,false,z);}catch(e){}};
 const tal=(r,s,n)=>{for(const c of s){if(c==='w')k.tally(r.x,r.y,1,0,r.h,n);else if(c==='e')k.tally(r.x+r.w,r.y+r.h,-1,0,r.h,n);else if(c==='n')k.tally(r.x+r.w,r.y,0,1,r.w,n);else k.tally(r.x,r.y+r.h,0,-1,r.w,n);}};
 /* a · Kafes İnişi: inen kafes, yukarıdan ışık sütunu, yığılmış erzak, ilk çentikler */
 const a=Rm('a');cage557(z,35.5,79.6,{open:1});for(const[cx,cz]of[[34,78.1],[37,78.1],[34,81.1],[37,81.1]])k.chainV(cx,2.85,cz,6.4);shaft557(z,35.5,79.6,1);
 tal(a,'wes',14);brk557(z,'barrel',30.2,75);brk557(z,'barrel',30.9,75.6);brk557(z,'crate',39.7,75);brk557(z,'crate',39.5,75.9);brk557(z,'crate',39.8,82.9);
 glb557(z,'wooden_ladder',29.4,80.2,2.6,Math.PI/2,{fb:[.5,2.6,.1]});k.bones(31.6,82.6,5);k.box(M.cloth,31.4,.04,82.3,.7,.06,.5,.4);
 for(const[x,q]of[[38.8,82.6],[30.4,77.8]])k.B.add(k.T.tor,M.rope,x,.07,q,.28,.28,.55,0,Math.PI/2,0);
 brz(30.5,81.5);brz(39.5,81.5);dc(leke557(),35.5,79.6,4.4,0x6a6050,.5);dc(TEX.crack,32,76,1.8);
 /* b · Çentik Koridoru: iki duvar boyu gün çentiği, mum dipleri, yarım kalan son çentik */
 const b=Rm('b');tal(b,'we',26);k.candles(34,70.5,3,1);k.candles(36.2,64,2,0);k.candles(34.2,59.6,2,1);k.bones(35.8,68.2,4);k.bones(33.7,60.6,3);dc(bl[0],35,66,1.4,0xffffff,.7);
 lore557(z,34.9,59.4,'Yarım çentik','Son çentik yarım kalmış. Yanına küçük harflerle bir ad kazınmış, okunmuyor.');
 /* c · İlk Kamp: sönmüş ocak, yataklar, erzak, ölü maceracı */
 fire557(k,15.5,62.3);z.lights.push({x:15.5,y:.5,z:62.3,c:0xff5020,i:1.1,r:5,fl:1});
 k.bedroll(12,60.3,.7);k.bedroll(19,60.4,-.6);k.bedroll(11.8,64.6,2.4);k.bedroll(19.4,64.4,-2.4);
 brk557(z,'barrel',11,57);brk557(z,'barrel',11.8,57.3);brk557(z,'crate',20,57);brk557(z,'crate',20.9,57.1);brk557(z,'crate',20.4,57.8);
 glb557(z,'WoodenTable_01',20.4,66.4,.8,.1,{fb:[1.4,.8,.8]});glb557(z,'wooden_stool_01',19.3,67.4,.45,0,{fb:[.4,.45,.4]});glb557(z,'wooden_stool_01',21.6,65.5,.45,1,{fb:[.4,.45,.4]});
 addChest(z,22.4,67.6,false);glb557(z,'wooden_bucket_01',9.5,66.2,.4,0,{fb:[.35,.4,.35]});
 k.bones(10.4,59.1,4);k.box(M.clothB,10.6,.05,59.4,.6,.08,1.1,.5);k.box(M.rust,11.2,.04,58.6,.08,.05,.9,1.1);
 lore557(z,10.6,59.6,'Ölü maceracı','Elinde buruşuk bir not: "Bekçi çanı çalarsa taş kapaklar kalkar. Çan çalmadan bitir."');
 brz(9.3,57.8);glb557(z,'Lantern_01',21.6,58.6,.45,0,{fb:[.25,.45,.25],fbm:M.metal});z.lights.push({x:21.6,y:.6,z:58.6,c:0xffb060,i:1,r:5,fl:1});
 wallBan557(z,15.5,56.5,0,-1);dc(TEX.scorch,15.5,62.3,2.6,0xffffff,.6);
 /* d · Kemik Nişleri: her nişte kafatası yığını ve mum, ortada üç taş lahit */
 for(const[x,y]of z.fl557.niche){const cx=x+.5,cq=y+.5;for(let i=0;i<4;i++)k.skull(cx+R(-.25,.25),i>1?.2:0,cq+R(-.25,.25),x<52?Math.PI/2:-Math.PI/2);k.bones(cx,cq,3);if(chance(.6))k.candles(cx+(x<52?.35:-.35),cq,2,chance(.4));}
 for(const q of[44,50,56])sarc557(k,z,52.5,q,0);brz(49,41);brz(55.5,64.5);
 propMesh('web',z,48.5,40.5,0,-1);propMesh('web',z,56.5,65.5,0,1);dc(TEX.crack,52.5,47,2);dc(bl[1]||bl[0],50.5,53,1.2);
 /* e · Çöken Kapı Evi: yıkık kapı, yatan parmaklık, düşmüş askerler, moloz */
 for(const[x,y]of z.fl557.wall)k.pile(x+.5,y+.5,4,.6);glb557(z,'namaqualand_boulder_03',42.5,43.6,.8,1,{fb:[.9,.7,.9],fbm:M.rubble});glb557(z,'namaqualand_boulder_04',28,52,.7,2,{fb:[.8,.6,.8],fbm:M.rubble});
 glb557(z,'large_castle_door',33.2,48.6,3,.3,{rx:-Math.PI/2,y:.14,fb:[1.8,3,.2]});glb557(z,'large_iron_gate',38.4,52.2,2.6,1.4,{rx:-Math.PI/2,y:.08,fb:[1.8,2.6,.1],fbm:M.iron});
 for(const[x,q]of[[30.5,45],[39,47.5],[36.5,51],[27.5,41.5]]){k.bones(x,q,4);k.sph(M.iron,x+.25,.12,q-.1,.17,.14,.17);k.box(M.rust,x-.3,.03,q+.2,.07,.04,.85,R(0,3));}
 glb557(z,'worn_metal_rack',26.2,39.6,1.8,0,{fb:[1.4,1.8,.4],fbm:M.iron});wallBan557(z,35,39.5,0,-1);wallBan557(z,44.5,46,1,0);brz(43.3,52.3);brz(30.5,40.5);
 dc(TEX.crack,35,45,3);dc(TEX.crack,40,44,1.6);dc(bl[0],31,44,1.4);dc(bl[2]||bl[0],39.5,50,1.2);
 /* f · Kül Şapeli: sunak, sıralar, iki heykel, düşmüş avize */
 k.box(M.stoneD,12.5,.45,29.5,2.4,.9,.9);k.box(M.stone,12.5,.95,29.5,2.6,.1,1.05);k.box(M.cloth,12.5,1.01,29.6,.6,.02,1.06);k.box(M.cloth,12.5,.6,30.07,.6,.8,.02);
 k.candles(11.6,29.35,3,1);k.candles(13.4,29.35,3,1);k.skull(12.5,1,29.4,0);glb557(z,'brass_candleholders',10.9,29.4,.5,0,{y:1,fb:[.2,.5,.2],fbm:M.gold});
 for(const x of[9.5,15.5])for(const q of[32.6,34.6,36.6,38.6])k.bench(x,q,Math.PI,2.6);
 glb557(z,'gothic_statue',7.3,29.3,2,.6,{fb:[.6,2,.6],fbm:M.stone});glb557(z,'gothic_statue',18.3,29.3,2,-.6,{fb:[.6,2,.6],fbm:M.stone});
 wallBan557(z,9.5,28.5,0,-1);wallBan557(z,15.5,28.5,0,-1);glb557(z,'Chandelier_01',12.5,35,.6,.4,{rz:.5,y:.1,fb:[1.2,.4,1.2],fbm:M.iron});k.candles(12.9,35.7,2,0);
 addShrine(z,12.5,31.6);dc(TEX.rune,12.5,34.5,4,0x8a2a14,.25);brz(7.5,39.2);brz(17.5,39.2);
 lore557(z,13.6,30.6,'Sunak','Sunakta kül ve kurumuş kan. Taşa kazınmış: "Kapı içeriden açılır."');
 /* g · Hazine Mahzeni: iki sandık, altın yığınları, vergi küpleri */
 addChest(z,52.5,25.4,false);addChest(z,59.5,25.4,false);glb557(z,'treasure_chest',56,25,.7,0,{fb:[.9,.6,.6],fbm:M.wood});
 for(const[x,q]of[[54.3,25.3],[57.8,25.5],[55.9,26.2]]){k.cone(M.gold,x,.12,q,.32,.24);for(let i=0;i<5;i++)k.cyl(M.gold,x+R(-.5,.5),.012,q+R(-.4,.5),.06,.02);}
 brk557(z,'urn',50.6,30);brk557(z,'urn',50.7,31);brk557(z,'urn',61.3,29.5);brk557(z,'crate',61.2,32.5);brz(51,32.6);brz(60.6,32.6);wallBan557(z,56,23.5,0,-1);
 /* h · Kapı Avlusu: bekçinin arenası. Çan, iki lahit, dört mangal, zincirli sütunlar */
 dc(TEX.rune,35.5,20.5,15,0x7a2a14,.22);z.bell557=bell557(k,z,35.5,12.4);z.lid557=[{g:sarc557(k,z,26.6,20.5,0),d:-1,x:26.6},{g:sarc557(k,z,44.4,20.5,0),d:1,x:44.4}];
 for(const a2 of[.785,2.356,3.927,5.498])brz(35.5+Math.cos(a2)*8.8,20.5+Math.sin(a2)*8.8);
 for(const[x,y]of[[31,14],[39,14],[28,20],[43,20]])for(let i=0;i<4;i++)k.B.add(k.T.tor,M.iron,x+.5,.6+i*.38,y+.5,.5,.5,.5,R(0,3),Math.PI/2,0);
 for(const[x,q]of[[30,17],[41,24],[33,27],[38.5,16]]){k.bones(x,q,3);dc(bl[0],x+.4,q,1.3,0xffffff,.6);}dc(TEX.crack,35.5,15.5,2.6);
 /* parmaklık ve kapı ardı */
 z.pc557=pcull557(k,z,35.5,9.95,3);brz(31.9,2.9);brz(39.1,2.9);propMesh('statue',z,32,6.5);propMesh('statue',z,39,6.5);k.pile(32.5,3,3,.4);k.bones(38.5,6,3);
 /* koridor mumları */
 for(const[x,q]of[[25.2,64.5],[45.5,61.6],[13.6,48],[34.4,36],[52.8,37]])k.candles(x,q,2,1);}
/* ---------- 2. kat süsü: Çıkrık Kuyusu ---------- */
function d2_557(k,z){const M=k.M,Rm=c=>z.rooms.find(r=>r.k557===c),fc=k.fc,bl=TEX.blood||[];
 const brz=(x,q,c)=>{if(cellAt(z,Math.floor(x),Math.floor(q))===0)brazier(z,x,q,c||fc);};
 const dc=(t,x,q,s,c,o)=>{if(t)try{decal(t,x,q,s,c==null?0xffffff:c,o==null?.6:o,1e9,false,z);}catch(e){}};
 const tal=(r,s,n)=>{for(const c of s){if(c==='w')k.tally(r.x,r.y,1,0,r.h,n);else if(c==='e')k.tally(r.x+r.w,r.y+r.h,-1,0,r.h,n);else if(c==='n')k.tally(r.x+r.w,r.y,0,1,r.w,n);else k.tally(r.x,r.y+r.h,0,-1,r.w,n);}};
 /* a · Kafes Durağı: zinciri kopup düşmüş, yamulmuş kafes */
 const a=Rm('a');cage557(z,12.5,82,{open:1,door:false,bent:1,rz:.28,rx:.12,y:.35});shaft557(z,12.5,82,.6);
 for(let i=0;i<16;i++)k.B.add(k.T.tor,M.iron,9.6+i*.16+R(-.05,.05),.05,79.6+Math.sin(i*.7)*.35,.06,.09,.06,R(0,3),Math.PI/2*(i%2),0);
 for(let i=0;i<5;i++)k.box(M.wood,R(7.5,17.5),.04,R(77,85),.25,.06,R(1,1.8),R(0,3));brk557(z,'crate',7,84.6);brk557(z,'crate',7.8,84.8);brk557(z,'barrel',17.8,84.5);
 k.bones(15.6,79.3,5);k.box(M.clothB,15.4,.05,79.6,.6,.08,1,.9);tal(a,'we',10);brz(6.8,76.8);brz(18.2,76.8);dc(TEX.crack,12.5,82,3.2);
 /* b · Zincir Galerisi: sütun çiftleri arasında kirişler, sarkan zincirler ve kancalar, iki darağacı kafesi */
 for(let y=47;y<=67;y+=4){k.box(M.woodD,13,2.52,y+.5,7.6,.24,.26);if((y-47)%8===4)continue;for(const x of[11,12.5,14]){if(chance(.35))continue;const lo=R(1,1.9);k.chainV(x,lo,y+.5,2.4);k.cone(M.iron,x,lo-.1,y+.5,.05,.2,0,Math.PI);}}
 for(const q of[51.5,59.5]){cage557(z,12.5,q,{s:.8,h:1.3,y:.85,st:.16,br:.018});k.chainV(12.5,2.15,q,2.42);k.skull(12.5,.95,q,0);k.cyl(M.bone,12.45,1.3,q+.05,.04,.5);k.cyl(M.bone,12.6,1.1,q,.025,.4,0,.3,0);}
 for(const[x,q]of[[5.8,50],[5.8,58],[19.3,66.5],[5.8,64]]){for(let i=0;i<6;i++)k.rock(x+R(-.4,.4),q+R(-.7,.7),R(.15,.32),0x8a7050);}
 brk557(z,'barrel',19.6,57.6);brk557(z,'barrel',19.5,58.5);brk557(z,'crate',5.8,69.6);brz(5.8,45);brz(19.2,45);brz(5.8,69.5);brz(19.2,69.5);
 dc(bl[0],12.5,58,1.4);dc(TEX.crack,13,54,2);wallBan557(z,12.5,44.5,0,-1);
 /* c · Günler Duvarı: duvar dolusu çentik, keskisiyle ölmüş kazıyıcı */
 const c=Rm('c');tal(c,'en',44);tal(c,'w',10);k.bones(38.5,55.2,4);k.box(M.clothB,38.3,.05,55.5,.6,.08,1,1.2);k.box(M.rust,38.9,.05,56.3,.05,.04,.35,.6);
 lore557(z,38.2,56.4,'Keski','Bir duvar dolusu gün. Sonuncusu yarım. Keski hâlâ elinde.');
 addChest(z,27.3,63.4,false);k.candles(37.9,56.9,3,1);k.candles(27,55,2,1);brz(38.6,63.4);dc(leke557(),38,59,3,0x6a6050,.4);
 /* g · Kazıcı İni: kazma, kürek, balyoz, cevher yığınları, iksa kirişleri */
 glb557(z,'picke_dirty_01',8,37.3,.9,.4,{fb:[.1,.9,.1],fbm:M.wood});glb557(z,'rusted_spade_01',9,37.5,1,-.3,{fb:[.1,1,.1],fbm:M.wood});glb557(z,'sledgehammer_01',13.8,37.4,.8,1.2,{fb:[.1,.8,.1],fbm:M.wood});
 glb557(z,'wooden_bucket_02',14.6,31,.4,0,{fb:[.35,.4,.35]});k.pile(7.2,31.2,7,.5);k.pile(15.3,33.4,6,.4);
 for(const x of[6.6,16])k.box(M.woodD,x,.8,30.4,.22,1.6,.22);k.box(M.woodD,11.3,1.62,30.4,9.8,.2,.22);
 glb557(z,'Lantern_01',11.5,30.7,.45,0,{fb:[.25,.45,.25],fbm:M.metal});z.lights.push({x:11.5,y:.6,z:30.7,c:0xffb060,i:1,r:5,fl:1});
 addChest(z,15.2,37.3,true);lore557(z,11.4,37.4,'Kazıcı defteri','Kömürle yazılmış: "Zincir koparsa kuyu ağzındaki ağırlık düşer. Altında durma."');
 /* d · Yarık Köprüsü: iki yarık arasında taş köprü, tahta yamalar, ip korkuluk */
 pit557(z,55,54.5,14,7);pit557(z,55,63,14,4);for(let x=48.2;x<62;x+=.55)if(chance(.75))k.box(M.wood,x,.035,59.5,.26,.05,2.6,R(-.05,.05));
 const px=[48.2,51,53.8,56.6,59.4,61.8];for(const zz of[58.15,60.85]){for(const x of px)k.box(M.woodD,x,.5,zz,.14,1,.14);
  for(let i=0;i<px.length-1;i++){const x0=px[i],x1=px[i+1],xm=(x0+x1)/2;if(zz>60&&i===2){k.rod(M.rope,x0,.85,zz,x0+.7,-.7,zz+.5,.025);continue;}k.rod(M.rope,x0,.85,zz,xm,.7,zz,.025);k.rod(M.rope,xm,.7,zz,x1,.85,zz,.025);}}
 for(let x=48.5;x<62;x+=1.4){k.rock(x+R(-.3,.3),50.6,R(.15,.3));k.rock(x+R(-.3,.3),65.4,R(.15,.3));}
 brz(45,50.8);brz(45,64.4);brz(64.8,64.4);dc(TEX.crack,46,58,2);
 /* e2 · Doğu Mezarı: üç bekçi lahdi, iki heykel */
 for(const q of[32.2,35.6,39])sarc557(k,z,66.5,q,Math.PI/2);propMesh('statue',z,59,31);propMesh('statue',z,59,40.5);brk557(z,'urn',68.6,30.6);brk557(z,'urn',68.6,41);
 brz(59.2,36);brz(63.5,40.6);propMesh('web',z,58.5,30.5,0,-1);wallBan557(z,63,30.5,0,-1);dc(TEX.rune,63,35.5,3,0x7a6a40,.25);
 /* e1 · Batı Mezarı: sunak taşı, tabutlar, taze mumlar */
 addShrine(z,47.5,31.3);propMesh('coffin',z,43,37.6);propMesh('coffin',z,51.4,37.6);propMesh('coffin',z,43,33.5);propMesh('web',z,42.5,30.5,0,-1);propMesh('web',z,51.5,30.5,0,-1);
 k.candles(50.5,31,3,1);k.candles(44.4,38.4,2,1);brz(47.5,38.4);wallBan557(z,45,30.5,0,-1);
 /* f · Çıkrık Kuyusu: ortada kuyu, üstünde kiriş ve makara, sarkan karşı ağırlık, kuzeyde çıkrık */
 const C=[25.5,24.5];pit557(z,C[0],C[1],3.7,0,1);for(let i=0;i<18;i++){const a2=i/18*6.283;k.rock(C[0]+Math.cos(a2)*4,C[1]+Math.sin(a2)*4,R(.22,.36));}
 for(const x of[21.5,29.5]){k.box(M.woodD,x,1.72,C[1],.3,3.44,.3);k.rod(M.woodD,x,0,C[1]-.8,x,2.2,C[1],.07);k.rod(M.woodD,x,0,C[1]+.8,x,2.2,C[1],.07);}
 k.box(M.woodD,C[0],3.46,C[1],8.6,.3,.3);k.B.add(k.T.tor,M.iron,C[0],3.12,C[1],.3,.3,.7,Math.PI/2,0,0);
 const cw=new THREE.Group();cw.position.set(C[0],0,C[1]);cw.userData.dyn=1;for(let y=1.95,i=0;y<3.05;y+=.15,i++)mesh(k.T.tor,M.iron,cw,0,y,0,.06,.09,.06).rotation.y=i%2?Math.PI/2:0;
 mesh(RG.box,M.stoneD,cw,0,1.45,0,.9,.9,.9);mesh(RG.box,M.iron,cw,0,1.45,0,.95,.12,.95);z.group.add(cw);z.cw557=cw;
 const W2=[C[0],19.4];for(const s of[-1,1]){const x=W2[0]+s*1.3;k.rod(M.woodD,x,0,W2[1]-.5,x,1.2,W2[1],.07);k.rod(M.woodD,x,0,W2[1]+.5,x,1.2,W2[1],.07);}
 k.cyl(M.iron,W2[0],1.15,W2[1],.06,2.9,0,0,Math.PI/2);const wl=new THREE.Group();wl.position.set(W2[0],1.15,W2[1]);wl.userData.dyn=1;
 mesh(RG.cyl,M.woodD,wl,0,0,0,.42,2,.42).rotation.z=Math.PI/2;for(const s of[-1.15,1.15])for(let i=0;i<4;i++){const sp=mesh(RG.box,M.woodD,wl,s,0,0,.08,1.4,.08);sp.rotation.x=i*Math.PI/4;}z.group.add(wl);z.wl557=wl;
 k.rod(M.iron,W2[0],1.1,W2[1]+.4,C[0],-1,C[1]-2.2,.04);
 for(let i=0;i<4;i++){const a2=[.349,2.793,3.491,5.934][i];brz(C[0]+Math.cos(a2)*9.5,C[1]+Math.sin(a2)*9.5);}
 for(const[x,y]of[[19,18],[31,18],[19,30],[31,30]])for(let i=0;i<3;i++)k.B.add(k.T.tor,M.iron,x+.5,.7+i*.4,y+.5,.5,.5,.5,R(0,3),Math.PI/2,0);
 dc(TEX.rune,C[0],C[1],17,0x6a4a20,.2);for(const[x,q]of[[20,27],[31,22],[23.5,31],[29,17.5]]){k.bones(x,q,3);dc(bl[1]||bl[0],x,q+.3,1.2,0xffffff,.55);}
 z.pc557=pcull557(k,z,25.5,12.95,3);brz(21.8,3.8);brz(29.2,3.8);glb557(z,'wooden_ladder_02',29.6,7.6,2.2,-Math.PI/2,{fb:[.5,2.2,.1]});propMesh('statue',z,22,7.5);k.pile(23,4,3,.4);
 for(const[x,q]of[[22.5,59.5],[41.5,59.5],[63.5,45.5],[55,35.5],[11,41]])k.candles(x,q,2,1);}
/* ---------- süs: çıkış önce kurulur, sonra kat süsü ---------- */
function exit557(z){if(z.exitIt)return;const[x,q]=z.fl557.exit;const ex=addExit(z,x,q,'exit');ex.hidden=true;ex.g.visible=false;z.exitIt=ex;
 const sl=new THREE.Mesh(FXG.plane,propMats().rune.clone());sl.material.color.setHex(0xff3a20);sl.material.opacity=.55;sl.rotation.x=-Math.PI/2;sl.position.set(x,.035,q);sl.scale.setScalar(2.6);z.group.add(sl);z.anim.push({t:'rot',o:sl});z.seal=sl;}
function dec557(z){try{exit557(z);}catch(e){warn557('exit',e);}
 const k=kit557(z);k.fc=ACTS[0].flame;try{(z.floor===1?d1_557:d2_557)(k,z);}catch(e){warn557('dec',e);}
 try{k.B.flush(z);}catch(e){warn557('flush',e);}}
/* ---------- düşman yerleşimi ve Kat Bekçisi ---------- */
function spawn557(z){const F=z.fl557;
 for(const[t,x,y,rar,aff]of F.mobs){const p=cellAt(z,Math.floor(x),Math.floor(y))===0?{x,z:y}:freeSpot(z,x,y);spawnEnemy(z,t,p.x,p.z,rar||0,aff?{aff}:{});}
 const e=guard557(z,F.boss);if(!e)return 0;for(const i of z.gate557)z.grid[i]=1;z.gateShut557=1;return 1;}
function guard557(z,B){const e=spawnEnemy(z,B.t,B.x,B.z,2,{hpMul:B.hp});if(!e)return null;
 const pace=paceLife07(z,2,{},'handGuard');
 if(pace!==1){e.paceLife07=pace;e.max*=pace;e.hp=e.max;}
 /* rastgele seçkin ekleri yok: dövüş elle yazıldı */
 if(e.aff.includes('hiz'))e.spd/=1.45;if(e.aff.includes('dirc'))for(const k in e.res)e.res[k]-=35;e.aff=[];
 e.guard=1;e.k557=z.floor;e.name=B.n;e.champ=B.n;if(e.rig)e.rig.root.scale.setScalar(1.35);e.r*=1.3;e.dmg*=1.15;e.xpm=(e.xpm||1)*3;e.face=0;
 if(haskSolo557(z))e.tm.w=Infinity;
 z.g557={e,B,ph:0,cd:2.5,st:0,x0:e.x,z0:e.z,spd0:e.spd,t:0,alt:0,cw:0,rg:0,rain:0,bellA:0,spin:0};
 z.labels.push({x:B.x,y:3.4,z:B.z,t:'☠ '+B.n,sub:B.sub});return e;}
/* Hask's first-floor solo encounter: one fixed warning, a readable release, then a punish.
   Keep the established party patterns and guard identity, stat/XP table and chest contract. */
const HASK557={
 rift:{act:'haskRift557',wind:1.12,open:1.56,m:1.17,col:0xff5d37},
 sweep:{act:'haskSweep557',wind:1.02,open:1.44,m:1.04,col:0xff7648},
 bell:{act:'haskBell557',wind:1.28,open:2.16,m:1.10,col:0xff8550},
 ash:{act:'haskAsh557',wind:1.16,open:1.52,m:.87,col:0xff6944}
};
ANIMS.haskRift557=[
 [0,{}],[.24,{aL:-1.22,aR:-1.6,chX:-.09,lg:.07,hd:-.10,e:'out'}],
 [.61,{aL:-2.62,aR:-2.86,chX:-.15,chY:.12,lg:.13,hd:-.13}],
 [.68,{aL:.52,aR:.62,chX:.57,chY:-.09,lg:.29,hd:.20,e:'snap'}],
 [1,{aL:.35,aR:.46,chX:.39,lg:.23,hd:.17}]
];
ANIMS.haskSweep557=[
 [0,{}],[.23,{aR:-1.75,aRz:-.63,aL:-.84,aLz:.42,chY:.54,sp:.20,lg:.13,e:'out'}],
 [.61,{aR:-2.18,aRz:-.88,aL:-.62,chX:.10,chY:.68,sp:.23,lg:.15}],
 [.68,{aR:.62,aRz:.56,aL:-1.21,chX:.27,chY:-.60,sp:-.20,lg:.23,e:'snap'}],
 [1,{aR:.38,aRz:.26,aL:-.72,chX:.25,chY:-.30,lg:.19}]
];
ANIMS.haskBell557=[
 [0,{}],[.30,{aL:-1.68,aR:-.80,aLz:.72,chY:.21,lg:.12,e:'out'}],
 [.61,{aL:-2.48,aR:-.62,aLz:.75,chX:-.12,chY:.38,lg:.14,hd:-.20}],
 [.68,{aL:.52,aR:.18,aLz:.50,chX:.46,chY:-.22,lg:.26,hd:.18,e:'snap'}],
 [1,{aL:.30,aR:.18,chX:.34,lg:.20}]
];
ANIMS.haskAsh557=[
 [0,{}],[.28,{aL:-1.58,aR:-1.44,aLz:.49,aRz:-.46,chX:-.10,e:'out'}],
 [.61,{aL:-1.92,aR:-2.02,aLz:.64,aRz:-.60,chX:-.11,hd:-.15}],
 [.68,{aL:-.74,aR:-.56,aLz:.39,aRz:-.33,chX:.30,lg:.18,e:'snap'}],
 [1,{aL:-.44,aR:-.37,chX:.31,lg:.17}]
];
ANIMS.haskOpen557=[
 [0,{aL:.31,aR:.40,chX:.42,lg:.22,hd:.18}],
 [.24,{aL:-.56,aR:.37,chX:.40,chY:.11,lg:.25,hd:.22,e:'out'}],
 [.72,{aL:-.49,aR:.33,chX:.36,chY:.10,lg:.22,hd:.16}],
 [1,{aL:.08,aR:.10,chX:.06,lg:.05,e:'in'}]
];
function haskSolo557(z){return !!(z?.hand557&&z.floor===1&&!NET.on&&SET.hask557!==false);}
function haskOwns557(z,e){return !!e&&haskSolo557(z)&&z.g557?.e===e&&!z.g557.legacy557;}
function clearHaskWarn557(z,H){
 const o=H.warn;if(!o)return;H.warn=null;
 const i=z.tele.indexOf(o);if(i<0)return;
 z.tele.splice(i,1);o.g?.parent?.remove(o.g);
 o.g?.traverse(m=>{if(m.material)m.material.dispose();if(m.userData.own&&m.geometry)m.geometry.dispose();});
}
function clearHask557(z,G){
 const H=G.hask557;if(!H)return;
 clearHaskWarn557(z,H);
 if(H.mark){H.mark.parent?.remove(H.mark);H.mark.children[0]?.material?.dispose();}
 G.hask557=null;G.e.act=null;G.e.onAct=null;G.e.hitAt=null;
}
function haskMarker557(e){
 // A broken brass latch close to Hask, never a screen overlay or a floor hazard.
 const mark=new THREE.Group();
 mark.name='Hask · açık muhafaza';mark.position.set(0,2.23,.26);
 const metal=new THREE.MeshBasicMaterial({color:0xffe1a5,transparent:true,opacity:.86});
 for(const side of[-1,1]){
  const p=new THREE.Mesh(RG.box,metal);p.position.set(side*.16,-side*.045,0);
  p.rotation.z=side*.46;p.scale.set(.21,.062,.10);mark.add(p);
 }
 e.rig.root.add(mark);return mark;
}
function haskReady557(){return{mode:'ready',left:1.48,seen:0,warn:null,mark:null,countered:false,stamp:0};}
function haskOpen557(G,interrupted){
 const H=G.hask557,e=G.e;if(!H||e.dead||P.dead)return;
 H.mode='open';H.left=interrupted ? .92 : HASK557[H.kind].open;H.countered=false;
 enemyAct(e,'haskOpen557',H.left);e.hitAt=2;e.onAct=null;
 if(!H.mark)H.mark=haskMarker557(e);
 H.mark.visible=true;
}
function haskLane557(z,x,y,a){
 const dx=Math.sin(a),dz=Math.cos(a),max=9.2;
 for(let d=.55;d<max;d+=.44){
  if(cellAt(z,Math.floor(x+dx*d),Math.floor(y+dz*d))!==0)return Math.max(0,d-.28);
 }
 return max;
}
function haskChoose557(G,d){
 const f=G.e.hp/G.e.max,H=G.hask557;
 if(G.ph===0&&f<=.65)return'bell';
 if(G.ph===1&&f<=.35)return'ash';
 if(H.seen===0)return'rift';
 if(G.ph===2&&H.seen%3===2)return'ash';
 return d<=4.15&&H.seen%2===1?'sweep':'rift';
}
function haskCast557(z,G,kind){
 const H=G.hask557,e=G.e,D=HASK557[kind],A=z.arena;
 const x=e.x,y=e.z,a=Math.atan2(P.x-x,P.z-y),sx=Math.sin(a),sz=Math.cos(a);
 let w;
 if(kind==='rift'){
  const len=haskLane557(z,x,y,a);if(len<1.25)return false;
  w={shape:'line',x,z:y,ang:a,len,w:1.42};
 }else if(kind==='sweep'){
  w={shape:'cone',x,z:y,ang:a,arc:1.96,r:4.2};
 }else if(kind==='bell'){
  w={shape:'ring',x,z:y,r:5.55,r2:1.88};
 }else{
  // A real ground mark: stationary from the first frame, with space to step off it.
  const dx=P.x-A.x,dz=P.z-A.z,d=Math.hypot(dx,dz),max=A.r-1.4,k=d>max?max/d:1;
  w={shape:'circle',x:A.x+dx*k,z:A.z+dz*k,r:1.45};
 }
 H.mode='wind';H.kind=kind;H.seen++;
 e.face=a;enemyAct(e,D.act,D.wind/.67);e.onAct=null;e.hitAt=2;
 H.stamp=e.actStamp;
 if(kind==='bell'){G.bellA=.24;sfx('chain');}
 H.warn=tele({...w,delay:D.wind,dmg:e.dmg*D.m,el:kind==='ash'?'fire':'phys',own:'e',src:e,col:D.col,
  cancelOnDeath:true,los545:true,sx545:x,sz545:y,stamp545:H.stamp,onRes:()=>{
   H.warn=null;
   if(Z!==z||G.hask557!==H||e.dead||P.dead)return;
   if(e.actStamp!==H.stamp||!e.act||e.ail.frozen>0||e.ail.stunned>0){haskOpen557(G,true);return;}
   if(kind==='bell'){
    G.ph=1;toll557(z,G,true);
   }else if(kind==='ash'){
    G.ph=2;fireBurst(w.x,.14,w.z,.62);sfx('fire');
   }else{
    sfx('slam');shake(kind==='rift'?.24:.15);
    const reach=kind==='rift'?Math.min(w.len,4.5):2.35;
    for(let i=1;i<=3;i++){
     const k=i*reach/3,px=x+sx*k,pz=y+sz*k;
     if(!blocked(px,pz,.18))smoke(px,.10,pz,LOW?2:3,null,.26,.55,.28);
    }
   }
   haskOpen557(G,false);
  }});
 return true;
}
{
 const old=basicAI;
 basicAI=function(e,dt,d,dx,dz,slow){
  const z=Z,G=z?.g557;if(!haskOwns557(z,e))return old.apply(this,arguments);
  const H=G.hask557;if(!G.st||!H)return 0;
  if(H.mode==='wind'){
   // Keep torso/weapon over the announced footprint; hard control still interrupts.
   e.kb[0]=0;e.kb[1]=0;
  }
  if(e.act&&H.mode!=='ready')e.actT=Math.min(e.actDur,e.actT+dt);
  if(H.mode!=='ready')return 0;
  e.face=Math.atan2(dx,dz);const vis=d<12&&losClear(e.x,e.z,P.x,P.z);
  if(d>2.75&&d>0.001){
   const speed=e.spd*slow*(G.ph===2?1.10:1);
   chase(e,dx,dz,d,Math.min(d-2.7,speed*dt),vis);return speed;
  }
  return 0;
 };
}
function playHask557(z,G,dt){
 const e=G.e,H=G.hask557||(G.hask557=haskReady557());
 if(H.mode==='wind'){
  if(!H.warn||e.actStamp!==H.stamp||!e.act||e.ail.frozen>0||e.ail.stunned>0){
   clearHaskWarn557(z,H);haskOpen557(G,true);
  }return;
 }
 H.left-=dt;
 if(H.mode==='open'){
  if(H.left>0)return;
  H.mode='ready';H.left=G.ph===2?.55:.69;if(H.mark)H.mark.visible=false;e.act=null;e.hitAt=null;return;
 }
 if(H.left>0||e.ail.frozen>0||e.ail.stunned>0)return;
 const d=dist(e.x,e.z,P.x,P.z);if(d>9.0||!losClear(e.x,e.z,P.x,P.z))return;
 if(!haskCast557(z,G,haskChoose557(G,d)))H.left=.28;
}
{
 const old=dealHit;
 dealHit=function(e,s,m,o){
  const z=Z,G=z?.g557,H=G?.hask557;
  if(!e||G?.e!==e||!haskSolo557(z)||H?.mode!=='open'||H.left<=0||!s?.key||s.cosm||s.call||e.dead||P.dead)
   return old.apply(this,arguments);
  const r=old.call(this,e,s,(m||1)*1.22,o);
  if(r>0&&!H.countered){
   H.countered=true;sfx('clang');
   sparks(e.x,1.34,e.z,[[1,.82,.48]],LOW?5:9,2.85,.27,.075);
  }
  return r;
 };
}

const free557=e=>(!e.act||e.actT>=e.actDur)&&!(e.ail&&(e.ail.frozen>0||e.ail.stunned>0));
function start557(z,G){const e=G.e,B=G.B;G.st=1;G.t=0;G.cd=2.2;e.aggro=true;try{aggro(e);}catch(_){}z.bossE=e;
 if(!NET.on&&!z.sealed&&dist(P.x,P.z,z.arena.x,z.arena.z)<z.arena.r-1)try{bossSeal(z);}catch(_){}
 if(haskSolo557(z)){G.hask557=haskReady557();sfx('chain');}
 else try{bossCard(B.n,B.sub,B.col);}catch(_){}
 say(B.n,[B.say],'#'+B.col.toString(16).padStart(6,'0'));}
function reset557(z,G){const e=G.e;clearHask557(z,G);G.st=0;G.ph=0;G.cd=2.5;G.cw=0;G.rg=0;G.rain=0;
 if(z.sealed)clearBossSeal57(z);z.sealRecover57=0;z.sealRetry57=0;
 if(z.bossE===e)z.bossE=null;e.hp=e.max;e.aggro=false;e.x=G.x0;e.z=G.z0;e.spd=G.spd0;}
/* Hask: yer yarığı ve şok halkası; %65'te çan çalar, lahitler açılır; %35'te kül yağar */
function toll557(z,G,staged=false){const e=G.e;sfx('bell');G.bellA=1;
 if(!staged){try{ringFx(35.5,12.4,0xffc070,.5,9,1.2);}catch(_){}shake(.5);bigMsg('ÇAN ÇALDI','#ffc070');say(G.B.n,['Kalkın! Kapıyı tutun!'],'#ff6a4a');}
 for(const L of z.lid557||[]){if(L.open)continue;L.open=1;let t=0;const g=L.g,x0=g.position.x;z.an557.push(dt=>{t=Math.min(1,t+dt/.8);g.position.x=x0+L.d*.85*t;g.rotation.y=L.d*.35*t;g.position.y=.76-.1*t;if(t>=1)return false;});smoke(L.x,.6,20.5,8,0x8a8070,.8,1,.5);}
 const H=G.hask557;
 function rise(wave){
  if(Z!==z||e.dead||(staged&&(G.hask557!==H||P.dead||(G.bellWave557&(1<<wave)))))return;
  if(staged)G.bellWave557=(G.bellWave557||0)|(1<<wave);
  let raised=0;
  for(const L of z.lid557||[]){
   const rows=[['zombie',-.8],[L.d<0?'zombie':'gravedog',.8]];
   for(const[t,dz]of wave<0?rows:[rows[wave]]){
    const p=freeSpot(z,L.x-L.d*1.3,20.5+dz);const m=spawnEnemy(z,t,p.x,p.z,0,{summon:1,aggro:1});
    if(m){raised++;sparks(p.x,.4,p.z,[[.8,.7,.5]],staged?5:10,2,.5,.08);}
   }
  }
  if(raised)sfx('summon');
 }
 if(staged){after(.72,()=>rise(0));after(1.7,()=>rise(1));}
 else after(.8,()=>rise(-1));}
function hask557(z,G,e,f,dt){const A=z.arena;
 if(G.ph<1&&f<.65){G.ph=1;toll557(z,G);}
 if(G.ph<2&&f<.35){G.ph=2;e.spd=G.spd0*1.2;bigMsg('KÜL YAĞIYOR','#ff8040');say(G.B.n,['Çan sustu. Şimdi kül konuşsun.'],'#ff6a4a');G.rain=1;}
 if(G.ph>=2){G.rain-=dt;if(G.rain<=0){G.rain=2.2;for(let i=0;i<2;i++){let x=P.x+R(-2.2,2.2),q=P.z+R(-2.2,2.2);const d=dist(x,q,A.x,A.z);if(d>A.r-1.2){x=A.x+(x-A.x)*(A.r-1.2)/d;q=A.z+(q-A.z)*(A.r-1.2)/d;}
  tele({shape:'circle',x,z:q,r:1.3,delay:1.25,dmg:e.dmg*.75,el:'fire',own:'e',src:e,col:0xff7030,onRes:()=>{try{fireBurst(x,.2,q,1);impactDecal(TEX.scorch,x,q,1.6,0xffffff,.6,10);}catch(_){}}});
  if(!LOW)for(let j=0;j<6;j++)PA.emit(x+R(-.8,.8),R(4,6),q+R(-.8,.8),0,-4,0,1.2,.12,hexArr(0xff7a30),0,0,0);}}}
 G.cd-=dt;if(G.cd>0||!free557(e))return;const d=dist(e.x,e.z,P.x,P.z),ang=Math.atan2(P.x-e.x,P.z-e.z);
 if(d<4.2&&G.alt%2===1){enemyAct(e,'slam',1.2);const x0=e.x,z0=e.z;
  tele({shape:'ring',x:x0,z:z0,r:5.2,r2:1.6,delay:1.1,dmg:e.dmg*1.3,el:'phys',own:'e',src:e,col:0xff7a3a,onRes:()=>{try{ringFx(x0,z0,0xff8a4a,1.6,5.2,.5);}catch(_){}shake(.4);sfx('boom');}});}
 else if(d<11){e.face=ang;enemyAct(e,'slam',1.1);const x0=e.x,z0=e.z;
  tele({x:x0+Math.sin(ang)*.6,z:z0+Math.cos(ang)*.6,ang,w:1.6,len:9,delay:.9,dmg:e.dmg*1.6,el:'phys',own:'e',src:e,col:0xff5a2a,onRes:()=>{shake(.35);sfx('slam');
   for(let i=1;i<9;i+=1.4){const px=x0+Math.sin(ang)*i,pz=z0+Math.cos(ang)*i;try{impactDecal(TEX.crack,px,pz,1.4,0xffffff,.7,9);}catch(_){}if(i<6)smoke(px,.1,pz,3,null,.4,.7,.5);}}});}
 else return;G.alt++;G.cd=G.ph>=2?3.6:5.2;}
/* Gisli: zincir savuruşu ve kanca; %60'ta karşı ağırlığın zinciri kopar, taş bloklar düşer; %30'da kuyu dalga dalga vurur */
function pull557(z,e){sfx('chain');let t=0;z.an557.push(dt=>{t+=dt;const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz);if(d>1.7&&!P.dead){const s=Math.min(d-1.6,14*dt);moveEnt(P,dx/d*s,dz/d*s,.3);}if(t>=.3)return false;});}
function snap557(z,G){const cw=z.cw557;sfx('chain');shake(.4);bigMsg('ZİNCİR KOPTU','#d0a060');say(G.B.n,['Halka koptu. Ağırlık sende.'],'#d0a060');
 if(cw&&cw.visible&&!G.snap){G.snap=1;let v=0;z.an557.push(dt=>{v+=dt*14;cw.position.y-=v*dt;if(cw.position.y<-9){cw.visible=false;sfx('boom');shake(.3);return false;}});}
 after(1.1,()=>{if(Z!==z||G.e.dead)return;for(let i=0;i<3;i++){const a=i*2.094+.5,p=freeSpot(z,25.5+Math.cos(a)*4.4,24.5+Math.sin(a)*4.4);const m=spawnEnemy(z,'crawler',p.x,p.z,0,{summon:1,aggro:1});if(m)smoke(p.x,.2,p.z,5,0x6a5a4a,.5,.8,.5);}sfx('summon');});}
function drop557(z,G,x,q){const e=G.e;tele({shape:'circle',x,z:q,r:2.4,delay:1.6,dmg:e.dmg*2,el:'phys',own:'e',src:e,col:0xffa040,onRes:()=>{shake(.6);sfx('boom');try{impactDecal(TEX.crack,x,q,3,0xffffff,.8,12);}catch(_){}smoke(x,.3,q,10,0x8a7a6a,1,1.2,.6);}});
 const b=new THREE.Mesh(RG.box,mats557().stoneD);b.scale.set(1.1,.9,1.1);b.position.set(x,10,q);b.userData.dyn=1;z.group.add(b);let t=0;
 z.an557.push(dt=>{t+=dt;if(t<1.6){const k=Math.max(0,(t-.9)/.7);b.position.y=10-9.55*k*k;}else b.position.y=.45;if(t>7.6){z.group.remove(b);return false;}});}
function gisli557(z,G,e,f,dt){const C=[z.arena.x,z.arena.z];
 if(G.ph<1&&f<.6){G.ph=1;snap557(z,G);G.cw=2.5;}
 if(G.ph<2&&f<.3){G.ph=2;e.spd=G.spd0*1.15;bigMsg('KUYU UYANDI','#d0a060');say(G.B.n,['Kuyu aç. Doyur onu.'],'#d0a060');G.rg=1;}
 if(G.ph>=1){G.cw-=dt;if(G.cw<=0){G.cw=G.ph>=2?6.5:8;drop557(z,G,P.x,P.z);}}
 if(G.ph>=2){G.rg-=dt;if(G.rg<=0){G.rg=7;sfx('chain');G.spin=1.5;for(const[r2,r,dl]of[[3.8,6,1],[6,8,1.5],[8,10.4,2]])tele({shape:'ring',x:C[0],z:C[1],r,r2,delay:dl,dmg:e.dmg*.9,el:'phys',own:'e',src:e,col:0xd0a060});}}
 G.cd-=dt;if(G.cd>0||!free557(e))return;const d=dist(e.x,e.z,P.x,P.z),ang=Math.atan2(P.x-e.x,P.z-e.z);
 if(d<5.5){e.face=ang;enemyAct(e,'slam',1);const x0=e.x,z0=e.z;tele({shape:'cone',x:x0,z:z0,ang,arc:2.2,r:5.5,delay:.8,dmg:e.dmg*1.2,el:'phys',own:'e',src:e,col:0xd0a060,onRes:()=>{sfx('chain');sparks(x0+Math.sin(ang)*3,.6,z0+Math.cos(ang)*3,[[1,.8,.5]],14,4,.4,.06);}});G.cd=G.ph>=2?3.2:4.4;}
 else if(d<10){e.face=ang;enemyAct(e,'slam',.9);G.spin=1;const x0=e.x,z0=e.z;const T=tele({x:x0,z:z0,ang,w:1.2,len:10,delay:.7,dmg:e.dmg*.9,el:'phys',own:'e',src:e,col:0xd0a060,onRes:()=>{if(!P.dead&&!e.dead&&T&&teleHits(T,P.x,P.z))pull557(z,e);}});G.cd=G.ph>=2?3.4:4.8;}}
function fight557(z,G,dt){const e=G.e,A=z.arena;
 if(P.dead){if(G.st)reset557(z,G);return;}
 if(z.floor===1&&!dt&&haskSolo557(z))return;
 if(G.hask557&&!haskSolo557(z)){clearHask557(z,G);G.legacy557=1;}
 if(!G.st){const dp=dist(P.x,P.z,A.x,A.z);if(dp<A.r-2||e.hp<e.max||(e.aggro&&dp<A.r+3))start557(z,G);return;}
 // A ranged pull can start the fight before the player steps inside.
 if(!NET.on&&!z.sealed&&!z.sealRecover57&&dist(P.x,P.z,A.x,A.z)<A.r-1)bossSeal(z);
 G.t+=dt;const f=e.hp/e.max;
 if(z.floor===1){if(haskSolo557(z)&&!G.legacy557)playHask557(z,G,dt);else hask557(z,G,e,f,dt);}
 else gisli557(z,G,e,f,dt);}
/* ---------- kare kare: odaya giriş, ortam, parmaklık, bekçi ---------- */
function openGate557(z){z.gateShut557=0;for(const i of z.gate557||[])z.grid[i]=0;const g=z.pc557;sfx('door');sfx('chain');shake(.35);
 if(g){let k=0;const y0=g.position.y;z.an557.push(dt=>{k=Math.min(1,k+dt/1.6);g.position.y=y0+k*k*(3-2*k)*2.5;if(k>=1)return false;});smoke(g.position.x,.3,g.position.z,10,0x8a7a6a,1,1.2,.5);}
 if(z===Z)msg('<b>Demir parmaklık kalktı.</b> Mühürlü kapı açıkta.');}
function room557(z){const x=Math.floor(P.x),y=Math.floor(P.z);for(const r of z.rooms){if(z.rm557[r.k557])continue;if(x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h){z.rm557[r.k557]=1;
 msg((r.k557==='a'?`<b>${z.fl557.n}</b> · `:'')+`<b>${r.n557}</b> · ${r.l557}`);}}}
function amb557(z,dt){if(LOW)return;z.ac557=(z.ac557||0)+dt;if(z.ac557<.12)return;z.ac557=0;
 for(const s of z.sh557||[]){if(Math.abs(s.x-P.x)>14||Math.abs(s.z-P.z)>12)continue;PA.emit(s.x+R(-1.4,1.4),R(4,6.5),s.z+R(-1.4,1.4),R(-.08,.08),-R(.35,.6),R(-.08,.08),5,.05,hexArr(0xd8ccb8),0,0,0);}}
function tick557(dt){const z=Z;if(!z||!z.hand557||!P)return;const activeTime=dt||0;dt=Math.min(dt||.016,.1);z.t557=(z.t557||0)+dt;const t=z.t557,L=z.an557||(z.an557=[]);
 for(let i=L.length-1;i>=0;i--){let r;try{r=L[i](dt,t);}catch(e){r=false;warn557('anim',e);}if(r===false)L.splice(i,1);}
 const G=z.g557;try{room557(z);amb557(z,dt);}catch(e){warn557('amb',e);}
 if(G){if(z.bell557&&G.bellA>0){G.bellA=Math.max(0,G.bellA-dt*.3);z.bell557.rotation.z=Math.sin(t*5)*.5*G.bellA;}
  if(z.wl557&&G.spin>0){G.spin-=dt;z.wl557.rotation.x-=dt*5;}if(z.cw557&&z.cw557.visible&&!G.snap)z.cw557.rotation.z=Math.sin(t*.8)*.04;}
 if(z.gateShut557){if(!G||G.e.dead){z.gw557=(z.gw557||0)+dt;if(z.gw557>1.1||!G)openGate557(z);}else if(z.exitIt&&!z.exitIt.hidden)openGate557(z);}
 if(!G)return;
 if(G.e.dead){clearHask557(z,G);return;}
 if(guestNet())return;
 fight557(z,G,haskSolo557(z)?Math.max(0,Math.min(activeTime,.1)):dt);}
XTICK.push(dt=>{try{tick557(dt);}catch(e){warn557('tick',e);}});
/* ---------- bağlantılar: yalnız gerçek kat inişi (ON preFloor işareti) elle kurulur ---------- */
ON.add('preFloor',()=>{EL557.want=1;},1e6,'el557-isaret');
ON.add('floor',()=>{EL557.want=0;},1e6,'el557-temiz');
{const _gd=genDungeon;genDungeon=function(z){if(z&&z.kind==='dungeon'&&EL557.want){EL557.want=0;const F=isHand557(z)&&FL557[z.floor];
 if(F){try{gen557(z,F);return;}catch(e){warn557('gen',e);z.hand557=0;z.pil=new Set();z.rooms=[];}}}return _gd.apply(this,arguments);};}
{const _dc=decorate;decorate=function(z){if(z&&z.hand557){dec557(z);try{if(typeof spawnRats==='function')spawnRats(z);}catch(_){}return;}return _dc.apply(this,arguments);};}
{const _sz=spawnZone;spawnZone=function(z){if(z&&z.hand557){let ok=0;try{ok=spawn557(z);}catch(e){warn557('spawn',e);}
 if(!ok){/* yedek: bekçi kurulamadıysa parmaklık açık, kapı da açılır */z.gateShut557=0;for(const i of z.gate557||[])z.grid[i]=0;if(z.exitIt){z.exitIt.hidden=false;z.exitIt.g.visible=true;}if(z.seal)z.seal.visible=false;}return;}
 return _sz.apply(this,arguments);};}
if(typeof terGen10==='function'){const _t=terGen10;terGen10=function(z){if(z&&z.hand557){z.h10=null;z.v65=null;return;}return _t.apply(this,arguments);};}
if(typeof w4FirstFloor==='function'){const _w=w4FirstFloor;w4FirstFloor=function(z){if(z&&z.hand557){if(z.g557)z.g557.e.w4gate=1;return;}return _w.apply(this,arguments);};}
if(typeof w3Ledge==='function'){const _f=w3Ledge;w3Ledge=function(z){if(z&&z.hand557){return;}return _f.apply(this,arguments);};}
if(typeof w3Crack==='function'){const _f=w3Crack;w3Crack=function(z){if(z&&z.hand557){return;}return _f.apply(this,arguments);};}
if(typeof w3Secrets==='function'){const _f=w3Secrets;w3Secrets=function(z){if(z&&z.hand557){z.w3s={n:0,f:0};return;}return _f.apply(this,arguments);};}
if(typeof w3Seal==='function'){const _f=w3Seal;w3Seal=function(z){if(z&&z.hand557){return;}return _f.apply(this,arguments);};}
