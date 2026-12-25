/* KALE21 · Alfa 1.5 · Kül Kalesi yeni düzen: ortada Kül Kuyusu (taş ağız = mahzene iniş), çevresinde
 içine girilen 6 bina (Han, Demirhane, Simyahane, Mühürhane, Çarşı, Talimhane&Ahır). Ortalıkta duran taş sütunlar (xs_*) kalkar;
 her işlev kendi binasında ona uygun bir eşyaya (pano, tezgâh, ocak, ayna…) bağlanır. Renk kodu yalnız tente, kapı, sancak ve
 pencere kepenginde ve düşük doygunluklu taş dış cephededir; malzemeler ortak. Çatı kesme: içerideyken çatı ve ön (güney) duvar saydamlaşır.
 NPC'ler binada iş noktaları arasında dolaşır (örs, körük, kazan, raf…); oyuncu tezgâha yaklaşınca işini bırakıp gelir.
 Çizim: tüm statik dış/iç parçalar malzeme başına tek birleşik mesh (≈6 çağrı) + bina başına 2 saydamlaşan mesh (12) + kuyu (≈4).
 Eski 11 çekirdek ev ve 4 tezgâh kalktığı için toplam çağrı düşer. Kare başına ayırma yok. */
const K21={on:1,cx:30,cz:26,hole:3.5,done:0,B:[],keep:[],fade:[],sig:null,cage:null,wheel:null,desc:null,arr:null,pass:0,pt:0,lastZ:null,cinOn:1};
const KEN21=typeof LANG12!=='undefined'&&LANG12==='en';
const tk21=(a,b)=>KEN21?b:a;
/* ---------- binalar ---------- */
const KB21=[
 {id:'han',n:'Han',en:'Inn',ic:'♁',col:0xa88a48,r:[15,3,31,13],door:['s',22,24],sub:'Görevler · Sandık · Panolar',suben:'Quests · Stash · Boards',chim:[18,4.2],floor:0x6a4a30,
  keeper:{n:'Hancı Brann',col:0x5a3a28,skin:0xc09070,c:[23.5,5.0,23.5,9],st:[[21.4,4.8,'shelf',21.4,3.9],[20.9,5.2,'pour',20.4,4.6],[25.6,5.0,'wipe',25.6,6]]},
  take:[['xs_tav',23.5,6.9],['xs_board',18.2,6.0],['xs_seas',18.2,7.7],['stash',28.3,5.2,'chest',29.3,5.2],['xs_filt',28.3,7.7],['selvi',20.1,9.6,0,21,8.6],['npc3:^Dorn',27.6,9.0,0,27.8,10],
   ['npc3:^Sur Komutanı',22.2,8.0,0,21,8.6],['npc3:^Kör Ozan',18.8,9.9,0,17.6,9.4],['npc3:^Yaralı İzci',25.3,8.2,0,26.6,8.4]],
  furn:[['counter',23.5,6.0,6.6],['shelf',23.5,3.95,6],['barrel',20.4,4.6],['barrel',26.6,4.6],['hearth',17.25,9.4,0,'e'],['table',21,8.6],['table',26.6,8.4],['board',17.15,6.0,0,'e'],['board2',17.15,7.7,0,'e'],
   ['desk',29.2,7.7,0,'w'],['maptable',27.8,10.1],['rug',23.5,8.8,3,3.6,0xa88a48],['lantern',23.5,7.8],['table',19,11.9],['table',28.4,11.9],['stool',30.4,12.35],['barrel',30.4,10.9],['lantern',19,11.2],['lantern',28.4,11.2]],
  lights:[[17.9,1.2,9.4,0xff8a30,2.2,7,1],[23.5,2.6,7.4,0xffc070,1.6,8,0],[23.5,2.2,4.8,0xffb050,1,5,0]]},
 {id:'demir',n:'Demirhane',en:'Smithy',ic:'⚒',col:0x9a5a3a,r:[3,3,13,11],door:['s',10,11],sub:'Söküm · Üretim · Döküm · Efsun',suben:'Salvage · Crafting · Foundry · Enchant',chim:[5,4.2],floor:0x4a4440,
  keeper:{npc:'smith',c:[9.4,7.9,9,10],st:[[8.2,7.2,'hammer',7.5,7.2],[6.4,5.9,'bellows',5.3,5.2],[5.9,8.7,'quench',5.0,8.7],[11.4,6.4,'work',12.3,6.4]]},
  take:[['npc:smith',9.4,7.9],['xs_forge',6.4,6.5],['xs_ench',11.2,8.7]],
  furn:[['forge',5.2,5.1],['anvil',7.5,7.2],['trough',5.0,8.7],['rack',9.8,3.95,3],['bench',12.3,6.4,0,'w'],['ench',12.25,8.7,0,'w'],['barrel',12.2,10.2]],
  lights:[[5.6,1.0,5.9,0xff5010,2.6,7,1],[9.5,2.6,8,0xffb060,1.1,6,0]]},
 {id:'simya',n:'Simyahane',en:'Alchemist',ic:'⚗',col:0x5e7a5a,r:[33,3,43,11],door:['s',35,36],sub:'İksir · Küre takası',suben:'Potions · Orb trade',chim:[41,4.2],floor:0x3e4a40,
  keeper:{npc:'alch',c:[40.2,8.6,37,10],st:[[39.5,7.2,'stir',38.5,7.2],[38.2,4.7,'shelf',38.2,3.9],[41.6,6.4,'work',42.3,6.4]]},
  take:[['npc:alch',40.2,8.6],['npc3:^Simyacı Ysolt',35.8,6.9,0,38.5,7.2]],
  furn:[['cauldron',38.5,7.2],['potshelf',38.5,3.95,6],['alembic',42.25,6.4,0,'w'],['counter',40.6,9.6,2.6],['barrel',42.3,9.9],['herbs',34.6,4.4]],
  lights:[[38.5,1.0,7.2,0x70ff90,1.6,6,1],[36.2,2.6,9,0xffc070,1.1,6,0]]},
 {id:'muhur',n:'Mühürhane',en:'Sealhouse',ic:'ᚱ',col:0x6a5072,r:[2,15,10,25],door:['e',19,20],sub:'Kodeks · Rünler · Atlas · Ayna',suben:'Codex · Runes · Atlas · Mirror',floor:0x3a3036,
  keeper:{npc:'occ',c:[7.4,18.6,9,20],st:[[4.2,17.4,'read',3.2,17.4],[6.3,21.2,'cast',6.6,20.2],[6.1,16.3,'read',6.1,15.2]]},
  take:[['npc:occ',7.4,18.6],['xs_rune',5.6,20.2],['xs_uber12',8.2,17.0],['xs_atlas',8.0,22.8],['xs_tree',5.2,23.6],['xs_mirror',6.1,16.4]],
  furn:[['books',3.15,17.4,3,'e'],['books',3.15,22.0,2.4,'e'],['altar',4.4,20.2],['runefloor',6.6,20.2],['altar2',8.9,16.4],['maptable',8.6,23.7],['ashtree',4.0,24.1],['mirror',6.1,15.15],['candles',3.6,19.0],['candles',8.9,21.6]],
  lights:[[6.6,1.0,20.2,0xb070ff,1.6,6,1],[4,1.6,18.8,0xffb060,1.1,5,1],[8.6,1.4,16.4,0xff3030,.9,4,1]]},
 {id:'carsi',n:'Çarşı',en:'Bazaar',ic:'⚖',col:0x4a5a7a,r:[5,28,15,36],door:['e',31,32],sub:'Kumar · Çark · Gardırop · Kale Ustası',suben:'Gamble · Wheel · Wardrobe · Keep',floor:0x5a4636,
  keeper:{npc:'gam',c:[9,31.8,15,32],st:[[9,30.1,'count',9,30.9],[11.4,29.3,'spin',11.4,28.4],[13.2,34.6,'work',13.9,35.2]]},
  take:[['npc:gam',9,31.8],['xs_wheel',11.4,29.4],['xs_ward',7.3,33.2],['xs_town',9.6,34.3]],
  furn:[['gamble',9,30.9],['wheel',11.4,28.2],['wardrobe',6.15,33.2,0,'e'],['drafting',9.6,35.3],['sacks',13.8,35.2],['crate',14.1,29.6],['rug',10.5,32.6,3.4,2.6,0x4a5a7a],['cloth',7,28.3]],
  lights:[[10,2.6,32.2,0xffc070,1.4,8,0],[9,1.2,30.9,0xffb050,.8,4,1]]},
 {id:'talim',n:'Talimhane',en:'Barracks',ic:'⚔',col:0x8a3444,r:[31,28,41,36],door:['w',31,32],sub:'Antrenman · Talim · Binek · Kardeşlik',suben:'Training · Drill · Mounts · Brotherhood',floor:0x6a5a40,
  keeper:{npc:'stab',c:[36.6,32,32,32],st:[[39.8,30.6,'groom',40.4,30.2],[39.6,33.4,'groom',40.4,33.6],[38.8,35,'work',38.8,35.6]]},
  take:[['npc:stab',36.6,32],['xs_train',34.4,31.0],['xs_train10',35.4,33.8],['xs_clan',32.6,34.9]],
  furn:[['dummy',33.6,29.7],['dummy',35.4,29.7],['rack',37,28.95,2.4],['bannerstand',32.3,35.4],['fence',38.2,32.5,7],['hay',40.4,29.6],['hay',40.4,35.4],['trough',38.8,35.5],['straw',39.8,32.5,2.6,6.6,0xb09a60]],
  lights:[[35.5,2.6,32.5,0xffc070,1.3,8,0],[39.8,2.4,32.5,0xffb060,.9,6,0]],mounts:[[40.2,30.4],[40.2,32.6],[40.2,34.8],[39.2,31.5]]}];
/* ---------- düzen 4: +%70 genişletilmiş 60×52 kale çekirdeği, +%50 büyütülmüş 6 ana bina; tüm binalar temeliyle birlikte (30,26) Kül Kuyusu'na dönük ---------- */
const LAY21={
 han:{r0:[17,2,28,13],r:[22,2,37,15],door:['s',28,31],add:[['meal',21.33,8.11],['meal',25.07,7.89],['meal',20,11.78],['meal',26.27,11.78],['stool',20.3,8.55],['stool',23.9,8.45],['stool',19,12.3],['stool',21.1,12.3],['stool',25.2,12.3],['chand',21.4,10.1],['chand',24.7,10.1],['kegs',27.55,3.9],['sacks',19.1,3.75]]},
 demir:{r0:[2,2,12,9],r:[2,2,16,12],door:['se',4],add:[['grind',7.7,8.35],['coal',3.75,8.45],['wallsh',6.5,3.02],['tongs',11.95,3.9,0,'w']]},
 simya:{r0:[33,2,43,9],r:[43,2,57,12],door:['sw',4],add:[['jars',42.45,3.55],['worktab',36.4,7.75],['drying',36.3,4.4],['jars',34.5,3.5]]},
 muhur:{r0:[2,14,12,25],r:[2,18,15,33],door:['e',24,27],solid:[[16,23],[16,28]],add:[['tapestry',4.6,15.04],['tapestry',3.04,19.67,0,'e'],['scrolls',11.35,24.3],['chand',7.63,19.67]]},
 carsi:{r0:[2,30,12,37],r:[2,39,16,49],door:['ne',4],add:[['bolts',11.55,34.3,0,'w'],['pots',3.7,36.35],['scale',9.0,34.7],['lantern',4.6,32.6]]},
 talim:{r0:[33,30,43,37],r:[43,39,57,49],door:['nw',4],add:[['target',38.4,36.55],['armor',39.3,32.6],['saddles',42.95,33.4,0,'w'],['weapons',34.05,34.2,0,'e']]}};
/* iç alan → iç alan (duvar dibindeki raf duvara girmesin); dışarıdaki noktalar aynı ölçekle */
function lmap21(o,n){const ax=(n[2]-1-n[0])/(o[2]-1-o[0]),az=(n[3]-1-n[1])/(o[3]-1-o[1]);return(x,z)=>[n[0]+1+(x-o[0]-1)*ax,n[1]+1+(z-o[1]-1)*az];}
function inOld21(b,x,z){const r=b.r0||b.r;return x>=r[0]-.01&&x<=r[2]+1.01&&z>=r[1]-.01&&z<=r[3]+1.01;}
/* pah önündeki nokta: köşeden (dış kenar toplamı) en az m+2,4 içeride olsun */
function push21(b,x,z){const K=cor21(b);if(!K)return[x,z];const[x0,y0,x1,y1]=b.r;const lim=K.m+2.4,D=(K.sx>0?x1+1-x:x-x0)+(K.sz>0?y1+1-z:z-y0);if(D>=lim)return[x,z];const k=(lim-D)/Math.SQRT2;return[x-K.nx*k,z-K.nz*k];}
function relay21(){for(const b of KB21){const L=LAY21[b.id];if(!L||b.r0)continue;b.r0=b.r.slice();b.r=L.r.slice();if(L.door)b.door=L.door.slice();b.add21=L.add||null;if(L.solid)b.solid=L.solid;const f=lmap21(b.r0,b.r);b.lm21=f;
  b.map21=(x,z)=>{const p=f(x,z);return push21(b,p[0],p[1]);};
  const mp=(a,i,j,pu)=>{const p=pu?b.map21(a[i],a[j]):f(a[i],a[j]);a[i]=+p[0].toFixed(2);a[j]=+p[1].toFixed(2);};
  for(const t of b.furn)mp(t,1,2,1);for(const t of b.take){mp(t,1,2,1);if(t.length>5&&typeof t[4]==='number')mp(t,4,5);}
  if(b.keeper){if(b.keeper.c){mp(b.keeper.c,0,1,1);mp(b.keeper.c,2,3);}for(const st of b.keeper.st||[]){mp(st,0,1,1);mp(st,3,4);}}
  for(const l of b.lights)mp(l,0,2);if(b.mounts)for(const m of b.mounts)mp(m,0,1,1);if(b.chim)mp(b.chim,0,1);
  if(b.add21){const fa=L.r0?lmap21(L.r0,b.r):f;for(const a of b.add21){const q=a.slice(),p=push21(b,...fa(q[1],q[2]));q[1]=+p[0].toFixed(2);q[2]=+p[1].toFixed(2);b.furn.push(q);}}}}
/* kuyu çevresi: geçit (kafes), kademe sunağı, harita cihazı, derin kuyu, dönüş portalı, meydan ışınlanma taşı */
relay21();
const RIM21=[['wp',30,31.3],['tier',23.6,26],['device',36.4,26],['xs_kuyu',30,20.4],['portal',34.8,21.4],['npc3:^Işınlanma Taşı · Meydan',22,33.4]];
/* eski düzenden temizlenecek noktalar (tezgâhlar, örs, kazan, şenlik ateşi, ön izleme kaidesi) */
const CLR21=[[20,19,1.8],[40,19,1.8],[20,33,1.8],[40,33,1.8],[21.5,17.4,1],[19,17,.8],[41.5,17.6,1],[30,26,5.2],[30,20.5,1.2]];
function mix21(a,b,t){C21.setHex(a);const r=C21.r,g=C21.g,bb=C21.b;C21.setHex(b);C21.setRGB(r+(C21.r-r)*t,g+(C21.g-g)*t,bb+(C21.b-bb)*t);return C21.getHex();}
/* düzgün beşik çatı: mahya uzun kenar boyunca, iki eğim + iki alınlık + mahya kirişi. döner: çatı yüksekliği */
function roof21(B,X0,X1,Z0,Z1,y,col,gcol,ov,pitch){const w=X1-X0,d=Z1-Z0,cx=(X0+X1)/2,cz=(Z0+Z1)/2,alongX=w>=d,half=(alongX?d:w)/2+ov,rh=half*pitch,L=Math.hypot(half,rh)+.06,a=Math.atan2(rh,half);
 if(alongX){B.add(G21.box,cx,y+rh/2,cz-half/2,w+ov*2,.16,L,col,-a,0,0,.35);B.add(G21.box,cx,y+rh/2,cz+half/2,w+ov*2,.16,L,col,a,0,0,.35);
  B.box(cx,y+rh+.04,cz,w+ov*2+.1,.2,.24,dim21(col,.7));B.add(G21.tri,X0+.2,y-.02,cz,(half-ov)*2,rh*(half-ov)/half,.3,gcol,0,Math.PI/2,0);B.add(G21.tri,X1-.2,y-.02,cz,(half-ov)*2,rh*(half-ov)/half,.3,gcol,0,Math.PI/2,0);}
 else{B.add(G21.box,cx-half/2,y+rh/2,cz,L,.16,d+ov*2,col,0,0,a,.35);B.add(G21.box,cx+half/2,y+rh/2,cz,L,.16,d+ov*2,col,0,0,-a,.35);
  B.box(cx,y+rh+.04,cz,.24,.2,d+ov*2+.1,dim21(col,.7));B.add(G21.tri,cx,y-.02,Z0+.2,(half-ov)*2,rh*(half-ov)/half,.3,gcol);B.add(G21.tri,cx,y-.02,Z1-.2,(half-ov)*2,rh*(half-ov)/half,.3,gcol);}
 return rh;}
function dim21(c,k){C21.setHex(c);C21.multiplyScalar(k);return C21.getHex();}
function relabel21(z,x,y,t,sub){for(const L of z.labels){if(Math.hypot(L.x-x,L.z-y)<.2){L.t=t;L.sub=sub;if(L.el)L.el.innerHTML=esc(t)+`<br><span style="font-size:10px;color:#a19380">${esc(sub)}</span>`;return;}}}
function inRect21(x,z,b,m){m=m||0;const r=b.r;return x>=r[0]-m&&x<=r[2]+1+m&&z>=r[1]-m&&z<=r[3]+1+m;}
function inAny21(x,z,m){for(const b of KB21)if(inRect21(x,z,b,m))return b;return null;}
function inHole21(x,z,m){return Math.hypot(x-K21.cx,z-K21.cz)<K21.hole+(m||0);}
/* ---------- ızgara: genTown'dan önce eski çekirdek evleri kaldır, sonra binaları ve kuyuyu oy ---------- */
{const _gt=genTown;genTown=function(z){HOUSES.splice(0);const r=_gt.apply(this,arguments);try{carve21(z);}catch(e){console.warn('kale21 carve',e);}return r;};}
function carve21(z){const W=z.W,g=z.grid;const set=(x,y,v,b)=>{if(x<0||y<0||x>=W||y>=z.H)return;const i=y*W+x;g[i]=v;if(b)z.bld.add(i);else z.bld.delete(i);if(z.pil)z.pil.delete(i);};
 for(const b of KB21){const[x0,y0,x1,y1]=b.r;for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){const edge=x===x0||x===x1||y===y0||y===y1;set(x,y,edge?1:0,edge);}
  const K=cor21(b);if(K){/* pah: köşe üçgeni dışarı (sundurma), köşe hücresi direk, pah çizgisi duvar; ortadaki m-1 hücre kapı */
   for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){const j=Math.abs(K.ix-x),dd=j+Math.abs(K.iy-y);if(dd<K.m)set(x,y,dd===0?1:0,dd===0);else if(dd===K.m){const op=j>0&&j<K.m;set(x,y,op?0:1,!op);}}}
  else{const[s,a,c]=b.door;for(let k=a;k<=c;k++){if(s==='s')set(k,y1,0,0);if(s==='n')set(k,y0,0,0);if(s==='e')set(x1,k,0,0);if(s==='w')set(x0,k,0,0);}}
  if(b.solid)for(const[x,y] of b.solid)set(x,y,1,1);}
 for(let x=24;x<=36;x++)for(let y=20;y<=32;y++){if(Math.hypot(x+.5-K21.cx,y+.5-K21.cz)<K21.hole+.55)set(x,y,1,1);}
 /* eski ahır çiti hücreleri boş kalır; yeni giriş noktası kuyunun güney kenarı */
 if(z.W>=100)for(let x=98;x<z.W;x++)for(let y=83;y<=86;y++)set(x,y,1,1);
 z.start={x:30,z:32.8};}
/* ---------- geometri yardımcıları (birleştirme + dünya-uzayı kutu UV) ---------- */
const G21={tri:(()=>{const sh=new THREE.Shape();sh.moveTo(-.5,0);sh.lineTo(.5,0);sh.lineTo(0,1);sh.lineTo(-.5,0);const g=new THREE.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false});g.translate(0,0,-.5);return g;})(),box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(.5,.5,1,10),cyl6:new THREE.CylinderGeometry(.5,.5,1,6),cone4:new THREE.ConeGeometry(1,1,4),sph:new THREE.SphereGeometry(.5,8,6),tor:new THREE.TorusGeometry(1,.06,6,20),pl:new THREE.PlaneGeometry(1,1)};
G21.cone10=new THREE.ConeGeometry(.5,1,10);
const M21=new THREE.Matrix4(),Q21=new THREE.Quaternion(),E21=new THREE.Euler(),V21=new THREE.Vector3(),S21=new THREE.Vector3(),C21=new THREE.Color();
function Bag21(){this.L=[];}
Bag21.prototype.add=function(geo,x,y,z,sx,sy,sz,col,rx,ry,rz,uvs){E21.set(rx||0,ry||0,rz||0);Q21.setFromEuler(E21);M21.compose(V21.set(x,y,z),Q21,S21.set(sx,sy,sz));let g=geo.index?geo.toNonIndexed():geo.clone();g.applyMatrix4(M21);g.computeVertexNormals();this.L.push({g,col:col==null?0xffffff:col,uvs:uvs||.5});return this;};
Bag21.prototype.box=function(x,y,z,sx,sy,sz,col,ry){return this.add(G21.box,x,y,z,sx,sy,sz,col,0,ry||0,0);};
Bag21.prototype.cyl=function(x,y,z,r,h,col,seg){return this.add(seg===6?G21.cyl6:G21.cyl,x,y,z,r*2,h,r*2,col);};
Bag21.prototype.build=function(mat,parent,ud){if(!this.L.length)return null;let n=0;for(const p of this.L)n+=p.g.attributes.position.count;
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2),col=new Float32Array(n*3);let o=0;
 for(const p of this.L){const P0=p.g.attributes.position,N0=p.g.attributes.normal,U1=p.g.userData.uv1091&&p.g.attributes.uv,c=p.g.attributes.position.count;C21.setHex(p.col);
  for(let i=0;i<c;i++){const x=P0.getX(i),y=P0.getY(i),zz=P0.getZ(i),nx=N0.getX(i),ny=N0.getY(i),nz=N0.getZ(i),k=(o+i);pos[k*3]=x;pos[k*3+1]=y;pos[k*3+2]=zz;nor[k*3]=nx;nor[k*3+1]=ny;nor[k*3+2]=nz;
   const s=p.uvs;if(U1){uv[k*2]=U1.getX(i);uv[k*2+1]=U1.getY(i);}else if(Math.abs(ny)>.6){uv[k*2]=x*s;uv[k*2+1]=zz*s;}else if(Math.abs(nx)>Math.abs(nz)){uv[k*2]=zz*s;uv[k*2+1]=y*s;}else{uv[k*2]=x*s;uv[k*2+1]=y*s;}
   col[k*3]=C21.r;col[k*3+1]=C21.g;col[k*3+2]=C21.b;}o+=c;p.g.dispose();}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('uv',new THREE.BufferAttribute(uv,2));G.setAttribute('color',new THREE.BufferAttribute(col,3));G.computeBoundingSphere();
 const m=new THREE.Mesh(G,mat);m.userData.k21=1;m.userData.dyn17=1;if(ud)Object.assign(m.userData,ud);m.receiveShadow=true;if(parent)parent.add(m);this.L.length=0;return m;};
let MAT21=null;
function mats21(){if(MAT21)return MAT21;const SM=HIGH?THREE.MeshStandardMaterial:THREE.MeshLambertMaterial;const wt=(actMats('town').wall||{}).map||TEX.grime;
 const rep=t=>{if(t&&t.wrapS!==THREE.RepeatWrapping){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.needsUpdate=true;}return t;};rep(wt);rep(TEX.wood);
 const o=x=>HIGH?Object.assign({roughness:.9,metalness:0},x):x;
 MAT21={stone:new SM(o({map:wt,vertexColors:true})),wood:new SM(o({map:TEX.wood,vertexColors:true})),cloth:new SM(o({map:TEX.grime,color:0xc4baac,vertexColors:true,side:THREE.DoubleSide})),
  metal:new SM(HIGH?{map:TEX.grime,vertexColors:true,roughness:.45,metalness:.75}:{map:TEX.grime,vertexColors:true}),glow:new THREE.MeshBasicMaterial({vertexColors:true}),
  dark:new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide}),ember:new THREE.MeshBasicMaterial({color:0xff6a20,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}),SM};try{if(typeof txSet12==='function')txSet12(MAT21.cloth,'rough_linen');}catch(e){}return MAT21;}
/* tabela atlası: 6 simge tek doku */
let SIGN21=null;
function signTex21(){if(SIGN21)return SIGN21;const c=document.createElement('canvas');c.width=768;c.height=128;const x=c.getContext('2d');
 KB21.forEach((b,i)=>{const X=i*128;C21.setHex(b.col);x.fillStyle='#1c1410';x.fillRect(X,0,128,128);x.fillStyle=`rgb(${C21.r*255|0},${C21.g*255|0},${C21.b*255|0})`;x.fillRect(X+8,8,112,112);
  x.strokeStyle='#d8c090';x.lineWidth=4;x.strokeRect(X+12,12,104,104);x.fillStyle='#f0e2c0';x.font='64px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(b.ic,X+64,68);});
 const t=new THREE.CanvasTexture(c);t.anisotropy=2;SIGN21=new THREE.MeshLambertMaterial({map:t});return SIGN21;}
/* ---------- dış kabuk ---------- */
const WALLH21=4.2,STONE21=0xb8ada0,PLINTH21=0x7a7068,BEAM21=0x5a3e2a,ROOF21=0x4a3a34;
/* bina kimliği (Kapalı Beta 1+): duvar taşı renk koduna belli belirsiz tonlanır, çatı paleti ve eğimi işleve göre, kiriş tonu ayrı */
/* çatılar doğal: kiremit/arduvaz/ahşap pul; renk kodu çatıda değil flama-sancak-tülde */
const RC21={han:[0xdc8a68,.62],demir:[0x4e4a48,.5],simya:[0xd2bc84,.8],muhur:[0x4e4c50,1.05],carsi:[0x76624e,.58],talim:[0x6e5a46,0]};
const BC21={han:BEAM21,demir:0x3e2c20,simya:0x4a3a2a,muhur:0x4a4246,carsi:0x5a3e2a,talim:0x4a3020};
/* doku paketi: duvar ve çatı dokusu işleve göre; köşe renkleri dokuyu ince tonlar (koyu dokuya açık taban) */
const BT21={han:['nw_brick_0','nr_slate_0',0xd8c8b0],demir:['tw_brick','nr_slate_0',0xf0e6dc],simya:['nw_stone_1','nf_straw_0',0xccd0c4],muhur:['castle_wall_varriation','nr_slate_0',0xc4bcc6],carsi:['medieval_blocks_05','nr_wood_0',0xc4b8a8],talim:['nw_dbrick_0','old_planks_02',0xd0c8c0]};
const BM21={};
function bmat21(b){if(BM21[b.id])return BM21[b.id];const M=mats21(),t=BT21[b.id];const mk=(base,n)=>{const m=base.clone();try{if(typeof txSet12==='function')txSet12(m,n);else m.map=pbr(n,'diff');}catch(e){}return m;};
 return BM21[b.id]=t?{wall:mk(M.stone,t[0]),roof:mk(M.wood,b.id==='han'&&typeof tekne1091==='function'&&acik1091()?'old_planks_02':t[1])}:{wall:M.stone,roof:M.wood};}
function wallC21(b){const t=BT21[b.id];return mix21(t?t[2]:STONE21,b.col,b.id==='han'||b.id==='carsi'?.34:.29);}
/* köşe kapısı ('se','sw','ne','nw', m): köşe 45° pahlanır, kapı kuyuya bakar; m: pah boyu (hücre), ortadaki m-1 hücre açık */
function cor21(b){const[ds,m]=b.door;if(ds.length!==2)return null;const[x0,y0,x1,y1]=b.r;const sz=ds[0]==='s'?1:-1,sx=ds[1]==='e'?1:-1;
 const cx=sx>0?x1+.5:x0+.5,cz=sz>0?y1+.5:y0+.5,ax=cx-sx*m,az=cz,L=m*Math.SQRT2,ux=(sx*m)/L,uz=(-sz*m)/L,nx=sx/Math.SQRT2,nz=sz/Math.SQRT2;
 return{sx,sz,m,cx,cz,ax,az,L,ux,uz,nx,nz,phi:Math.atan2(sx,sz),ix:sx>0?x1:x0,iy:sz>0?y1:y0,mx:ax+ux*L/2,mz:az+uz*L/2};}
/* yön + eğim (YXZ): tente gibi dışa eğik parçalar için */
function addYX21(B,geo,x,y,z,sx,sy,sz,col,tilt,ry){E21.order='YXZ';B.add(geo,x,y,z,sx,sy,sz,col,tilt,ry,0);E21.order='XYZ';return B;}
function shell21(b,S,W,Cl,Gl,Mt,fadeS,fadeR,WB){WB=WB||S;const[x0,y0,x1,y1]=b.r;const X0=x0,X1=x1+1,Z0=y0,Z1=y1+1,cx=(X0+X1)/2,cz=(Z0+Z1)/2,w=X1-X0,d=Z1-Z0,H=WALLH21;const[ds,da,dc]=b.door;
 const K=cor21(b),SC=wallC21(b),PC=mix21(PLINTH21,b.col,.1),PT=mix21(mix21(PLINTH21,b.col,.1),0xb4a894,.62),BC=BC21[b.id]||BEAM21;const AW=(K?K.sz>0:ds==='s')&&b._fD?b._fD:Cl;
 /* köşe pahı: o köşeye değen iki duvar pahın başladığı yerde biter */
 const trim=s=>{if(!K)return null;if((s==='s'&&K.sz>0)||(s==='n'&&K.sz<0))return K.sx>0?[X0,K.ax]:[K.ax,X1];if((s==='e'&&K.sx>0)||(s==='w'&&K.sx<0))return K.sz>0?[Z0,K.cz-K.sz*K.m]:[K.cz-K.sz*K.m,Z1];return null;};
 /* duvarlar + geniş kademeli taş temel: her kenar, kapı boşluğu bırakarak; güney duvarı ayrı (saydamlaşır) */
 const side=(s,bag)=>{const horiz=s==='n'||s==='s';const fixed=s==='n'?Z0+.5:s==='s'?Z1-.5:s==='w'?X0+.5:X1-.5;const tr=trim(s);const st=tr?tr[0]:horiz?X0:Z0,en=tr?tr[1]:horiz?X1:Z1;
  let gaps=[];if(ds===s)gaps.push([da,dc+1]);let cur=st;const seg=(a,c)=>{if(c-a<.01)return;const m=(a+c)/2,l=c-a;if(horiz){bag.box(m,H/2,fixed,l,H,1,SC);bag.box(m,.32,fixed,l+.06,.64,1.22,PC);S.box(m,.11,fixed,l+.22,.22,1.48,dim21(PC,.85));}else{bag.box(fixed,H/2,m,1,H,l,SC);bag.box(fixed,.32,m,1.22,.64,l+.06,PC);S.box(fixed,.11,m,1.48,.22,l+.22,dim21(PC,.85));}};
  for(const[a,c] of gaps){seg(cur,a);/* lento + kapı önü taş temel eşiği */const m=(a+c)/2,l=c-a;if(horiz){bag.box(m,H-.45,fixed,l,.9,1,SC);S.box(m,.05,fixed+(s==='s'?.75:-.75),l+.6,.1,1.3,PT);}else{bag.box(fixed,H-.45,m,1,.9,l,SC);S.box(fixed+(s==='e'?.75:-.75),.05,m,1.3,.1,l+.6,PT);}cur=c;}seg(cur,en);};
 side('n',WB);side('w',WB);side('e',WB);side('s',fadeS);
 /* pah duvarı: iki ayak + lento + kuyuya dönük taş temel basamağı */
 let dEnd=null;if(K){const bag=K.sz>0?fadeS:WB,t0=.85,t1=K.L-.85,at=t=>[K.ax+K.ux*t,K.az+K.uz*t];
  const pier=(a,c)=>{const[px,pz]=at((a+c)/2);bag.add(G21.box,px,H/2,pz,c-a,H,1,SC,0,K.phi,0);bag.add(G21.box,px,.32,pz,c-a+.06,.64,1.22,PC,0,K.phi,0);S.add(G21.box,px,.11,pz,c-a+.22,.22,1.48,dim21(PC,.85),0,K.phi,0);};
  pier(-.55,t0);pier(t1,K.L+.55);{const[px,pz]=at(K.L/2);bag.add(G21.box,px,H-.45,pz,t1-t0,.9,1,SC,0,K.phi,0);S.add(G21.box,px+K.nx*.85,.05,pz+K.nz*.85,t1-t0+.9,.1,1.5,PT,0,K.phi,0);}
  /* kapı çerçevesi, tente (renk kodu), saçak şeridi */
  /* güney (solan) kapı: lento + dikmeler duvarla birlikte solar; yoksa içeriden bakınca duvarsız havada koyu levha kalır */const FW=K.sz>0&&b._fD?b._fD:W;
  for(const t of [t0,t1]){const[px,pz]=at(t);FW.box(px+K.nx*.05,1.65,pz+K.nz*.05,.3,3.3,.3,BC);}
  {const[px,pz]=at(K.L/2);FW.add(G21.box,px+K.nx*.05,3.35,pz+K.nz*.05,t1-t0+.5,.26,1.18,BC,0,K.phi,0);
   addYX21(AW,G21.box,px+K.nx*.82,3.55,pz+K.nz*.82,t1-t0+1.2,.07,1.45,dim21(b.col,.55),.32,K.phi);
   AW.add(G21.box,px+K.nx*1.5,3.18,pz+K.nz*1.5,t1-t0+1.2,.38,.05,dim21(b.col,.5),0,K.phi,0);}
  /* sundurma direği: köşe yerinde kalır, çatı girişin üstünü örter */
  const ox=K.sx>0?X1-.18:X0+.18,oz=K.sz>0?Z1-.18:Z0+.18;FW.box(ox,H/2,oz,.4,H+.1,.4,BC);S.box(ox,.2,oz,.78,.4,.78,PC);
  /* tabela kolu + tabela (atlas), fener */
  const[sx2,sz2]=at(K.L+.15);W.add(G21.box,sx2+K.nx*.45,3.05,sz2+K.nz*.45,.95,.09,.09,BC,0,K.phi+Math.PI/2,0);
  b.sign={x:sx2+K.nx*.95,z:sz2+K.nz*.95,ry:K.phi};
  const[lx,lz]=at(.2);Mt.box(lx+K.nx*.65,2.45,lz+K.nz*.65,.24,.36,.24,0x2a2622);Gl.box(lx+K.nx*.65,2.45,lz+K.nz*.65,.15,.24,.15,0xffc070);b.lamp=[lx+K.nx*.65,2.45,lz+K.nz*.65];
  dEnd=K;}
 /* ahşap kirişler: tepe kuşağı + köşe dikmeleri (Mühürhane'de koyu taş) */
 /* tepe kuşağı pah köşesinde duvarla biter (yoksa pahlı köşede havada koyu levha kalır) */
 const tb=(s,L0,L1)=>{const t=trim(s);return t?[t[0]-.15,t[1]+.15]:[L0-.15,L1+.15];};{const hx=tb('n',X0,X1),hw=tb('w',Z0,Z1),he=tb('e',Z0,Z1),hs=tb('s',X0,X1);
 W.box((hx[0]+hx[1])/2,H+.08,Z0+.5,hx[1]-hx[0],.24,1.2,BC);W.box(X0+.5,H+.08,(hw[0]+hw[1])/2,1.2,.24,hw[1]-hw[0],BC);W.box(X1-.5,H+.08,(he[0]+he[1])/2,1.2,.24,he[1]-he[0],BC);fadeR.box((hs[0]+hs[1])/2,H+.08,Z1-.5,hs[1]-hs[0],.24,1.2,BC);}
 for(const[px,pz] of [[X0,Z0],[X1,Z0],[X0,Z1],[X1,Z1]]){if(K&&((px===X1)===(K.sx>0))&&((pz===Z1)===(K.sz>0)))continue;W.box(px+(px===X0?.08:-.08),H/2,pz+(pz===Z0?.08:-.08),.36,H+.1,.36,BC);}
 /* çatı: işleve göre renk/eğim; Talimhane düz dam + mazgal */
 const rc=RC21[b.id]||[mix21(ROOF21,b.col,.42),.62];const rcol=mix21(rc[0],b.col,.07);let rh=0;
 const an=typeof tekne1091==='function'&&acik1091();
 if(an&&b.id==='han')rh=tekne1091(fadeR,X0,X1,Z0,Z1,H+.2,((Z1-Z0)/2+.34)*.62);
 else if(rc[1]>0)rh=roof21(fadeR,X0,X1,Z0,Z1,H+.2,rcol,dim21(SC,.72),.34,rc[1]);
 else{fadeR.box(cx,H+.26,cz,w+.5,.3,d+.5,dim21(rcol,.9));const ph=.55,PB=fadeS;PB.box(cx,H+.41+ph/2,Z0+.05,w+.5,ph,.4,SC);PB.box(cx,H+.41+ph/2,Z1-.05,w+.5,ph,.4,SC);PB.box(X0+.05,H+.41+ph/2,cz,.4,ph,d+.5,SC);PB.box(X1-.05,H+.41+ph/2,cz,.4,ph,d+.5,SC);
  for(let x=X0+.4;x<=X1-.3;x+=1.3){PB.box(x,H+.41+ph+.25,Z0+.05,.6,.5,.42,SC);PB.box(x,H+.41+ph+.25,Z1-.05,.6,.5,.42,SC);}
  for(let z2=Z0+1.6;z2<=Z1-1.2;z2+=1.3){PB.box(X0+.05,H+.41+ph+.25,z2,.42,.5,.6,SC);PB.box(X1-.05,H+.41+ph+.25,z2,.42,.5,.6,SC);}rh=1.2;}
 b.rh=rh;
 if(b.chim)S.box(b.chim[0],H+rh*.62,b.chim[1],.9,rh*1.25,.9,0x8a8078);
 if(!K){/* düz kapı: çerçeve, tente (renk kodu), tabela, fener */
 const dx0=da,dx1=dc+1,dm=(dx0+dx1)/2,dl=dx1-dx0;const out=ds==='s'?1:ds==='n'?-1:ds==='e'?1:-1;const horiz=ds==='s'||ds==='n';
 const fx=horiz?dm:(ds==='e'?X1:X0),fz=horiz?(ds==='s'?Z1:Z0):dm;
 if(horiz){W.box(dx0-.12,1.35,fz,.24,2.7,1.15,BC);W.box(dx1+.12,1.35,fz,.24,2.7,1.15,BC);W.box(dm,2.72,fz,dl+.5,.22,1.15,BC);
  AW.add(G21.box,dm,2.95,fz+out*.75,dl+1.1,.06,1.3,dim21(b.col,.55),out*.32,0,0);AW.box(dm,2.62,fz+out*1.38,dl+1.1,.34,.04,dim21(b.col,.5));}
 else{W.box(fx,1.35,dx0-.12,1.15,2.7,.24,BC);W.box(fx,1.35,dx1+.12,1.15,2.7,.24,BC);W.box(fx,2.72,dm,1.15,.22,dl+.5,BC);
  Cl.add(G21.box,fx+out*.75,2.95,dm,1.3,.06,dl+1.1,dim21(b.col,.55),0,0,-out*.32);Cl.box(fx+out*1.38,2.62,dm,.04,.34,dl+1.1,dim21(b.col,.5));}
 const sx=horiz?dx1+.9:fx+out*.7,sz=horiz?fz+out*.7:dx1+.9;W.box(sx,2.55,sz,horiz?.08:.9,.08,horiz?.9:.08,BC);
 b.sign={x:horiz?sx:fx+out*1.05,z:horiz?fz+out*1.05:sz,ry:horiz?0:Math.PI/2};
 Mt.box(horiz?dx0-.55:fx+out*.62,2.05,horiz?fz+out*.62:dx0-.55,.22,.32,.22,0x2a2622);Gl.box(horiz?dx0-.55:fx+out*.62,2.05,horiz?fz+out*.62:dx0-.55,.14,.22,.14,0xffc070);
 b.lamp=[horiz?dx0-.55:fx+out*.62,2.05,horiz?fz+out*.62:dx0-.55];}
 /* pencereler: kuzey/doğu/batı yüzlerde sıcak ışık + renkli kepenk; pah ve kapı yanları boş */
 const win=(px,pz,nx,nz)=>{if(typeof WN154==='undefined'||!WN154)WN154=[];WN154.push([px+nx*.75,1.75,pz+nz*.75,nx,nz]);Gl.box(px+nx*.52,1.75,pz+nz*.52,nx?.04:.8,1,nz?.04:.8,b.id==='simya'?0xa8ff90:b.id==='muhur'?0xd8a0ff:0xffb860);const k=nx?[[0,-.62],[0,.62]]:[[-.62,0],[.62,0]];for(const[a,c] of k)Cl.box(px+a+nx*.56,1.75,pz+c+nz*.56,nx?.05:.42,1.05,nz?.05:.42,b.col);const tl=mix21(b.col,0xf0e6d4,.45),tq=nx?[[0,-.3],[0,.3]]:[[-.3,0],[.3,0]];for(const[a,c] of tq)Cl.box(px+a+nx*.545,1.72,pz+c+nz*.545,nx?.02:.2,.92,nz?.02:.2,tl);Cl.box(px+nx*.545,2.16,pz+nz*.545,nx?.02:.8,.16,nz?.02:.8,dim21(b.col,.8));
  W.box(px+nx*.58,1.2,pz+nz*.58,nx?.25:1,.1,nz?.25:1,BC);};
 const nearK=(x,z)=>K&&Math.abs(x-(K.sx>0?X1:X0))<K.m+1.6&&Math.abs(z-(K.sz>0?Z1:Z0))<K.m+1.6;
 for(let x=X0+2.5;x<X1-2;x+=3.5){if(!(ds==='n'&&x>da-1&&x<dc+2)&&!nearK(x,Z0))win(x,Z0+.5,0,-1);}
 for(let z2=Z0+2.5;z2<Z1-2;z2+=3.5){if(!(ds==='w'&&z2>da-1&&z2<dc+2)&&!nearK(X0,z2))win(X0+.5,z2,-1,0);if(!(ds==='e'&&z2>da-1&&z2<dc+2)&&!nearK(X1,z2))win(X1-.5,z2,1,0);}
 ext21(b,S,W,Cl,Gl,Mt,fadeS,fadeR,{X0,X1,Z0,Z1,cx,cz,w,d,H,SC,BC,rcol,rh});}

/* ---------- yaşayan iç mekân: işe göre ek eşyalar (sarmalayıcı; birleşik torbalar) ---------- */
function furnX21(b,f,S,W,Cl,Gl,Mt){const[t,x,z,a,c]=f;const sideX=c==='e'||c==='w',sg=c==='w'?-1:1;
 switch(t){
  case'meal':Mt.cyl(x-.32,.79,z+.05,.17,.02,0xb8b0a0);Mt.cyl(x+.34,.79,z-.12,.15,.02,0xa8a090);W.cyl(x+.3,.87,z+.22,.07,.16,0x6a4a2e,6);W.cyl(x-.5,.87,z-.25,.07,.16,0x5a3a26,6);
   Cl.add(G21.sph,x-.3,.83,z+.05,.24,.12,.16,0xb07a40);Cl.cyl(x+.05,.86,z-.3,.035,.16,0xe8dcc0,6);Gl.box(x+.05,.97,z-.3,.03,.06,.03,0xffd080);return 1;
  case'chand':Mt.box(x,2.95,z,.03,.5,.03,0x2a2622);Mt.add(G21.tor,x,2.68,z,.55,.55,1,0x3a3632,Math.PI/2,0,0);
   for(let i=0;i<6;i++){const q=i/6*Math.PI*2,px=x+Math.cos(q)*.55,pz=z+Math.sin(q)*.55;Cl.cyl(px,2.76,pz,.035,.14,0xe8dcc0,6);Gl.box(px,2.86,pz,.035,.07,.035,0xffd080);}return 1;
  case'kegs':W.box(x,.1,z,1.0,.2,1.9,0x4a3222);for(const[dx,dy] of [[-.24,.55],[.24,.55],[0,1.25]]){W.add(G21.cyl,x+dx,dy,z,.68,1.6,.68,0x6a4a2e,Math.PI/2,0,0);Mt.add(G21.cyl,x+dx,dy,z-.6,.7,.05,.7,0x3a3632,Math.PI/2,0,0);Mt.add(G21.cyl,x+dx,dy,z+.6,.7,.05,.7,0x3a3632,Math.PI/2,0,0);}
   Mt.box(x-.24,.55,z+.86,.05,.05,.14,0x8a7a50);Mt.box(x+.24,.55,z+.86,.05,.05,.14,0x8a7a50);return 1;
  case'grind':W.box(x,.35,z,1.0,.7,.45,0x5a3a26);S.add(G21.cyl,x,.95,z,.9,.18,.9,0x8a8680,0,0,Math.PI/2);Mt.box(x+.6,.95,z,.3,.05,.05,0x4a4642);Mt.box(x+.75,.85,z,.05,.25,.05,0x5a3a26);return 1;
  case'coal':S.add(G21.sph,x,.1,z,1.3,.4,1.0,0x1e1c1a);S.add(G21.sph,x+.3,.2,z-.15,.7,.35,.55,0x2a2624);S.add(G21.sph,x-.35,.16,z+.2,.5,.25,.4,0x242120);
   Mt.add(G21.box,x+.7,.65,z+.1,.05,1.2,.05,0x5a3a26,0,0,.35);Mt.add(G21.box,x+.92,.1,z+.1,.25,.04,.3,0x4a4642,0,0,.35);return 1;
  case'wallsh':for(const[i,dx] of [[0,-.6],[1,.6]])Mt.add(G21.cyl,x+dx,1.95,z+.06,.7,.06,.7,[0x6a6660,b.col][i],Math.PI/2,0,0);for(const r of [.55,-.55])Mt.add(G21.box,x,1.95,z+.1,.06,1.4,.03,0x9a968e,0,0,r);return 1;
  case'tongs':for(let i=0;i<3;i++)Mt.add(G21.box,x-sg*.06,1.7,z-.4+i*.4,.03,1.1,.05,[0x8a8680,0x6a6660,0x7a7670][i],(i-1)*.12,0,0);W.box(x-sg*.04,2.3,z,.08,.06,1.3,0x5a3a26);return 1;
  case'jars':{const C=[0x6a8a5a,0x9a7a3a,0x6a5a7a,0x8a5a4a,0x5a7a7a];for(let i=0;i<6;i++){const dx=(i%3-1)*.24,dz=(i<3?-.12:.14),h=.22+(i%2)*.1;Cl.cyl(x+dx,h/2,z+dz,.09,h,C[i%5],6);Mt.cyl(x+dx,h+.02,z+dz,.06,.04,0x5a4a3a,6);}
   Gl.box(x+.24,.17,z+.14,.12,.18,.12,0x90ff80);return 1;}
  case'worktab':W.box(x,.74,z,1.6,.08,.9,0x6a4630);for(const[i,j] of [[-.7,-.35],[.7,-.35],[-.7,.35],[.7,.35]])W.box(x+i,.37,z+j,.08,.74,.08,0x4a3222);
   S.cyl(x-.45,.86,z,.14,.16,0x8a8278);Mt.box(x-.4,.98,z,.04,.2,.04,0x6a5a40);Cl.box(x+.1,.8,z+.1,.5,.03,.36,0xe0d4b0);Cl.box(x+.1,.81,z+.1,.02,.035,.36,0x6a4a3a);
   Gl.box(x+.55,.88,z-.2,.1,.22,.1,0x80ff90);Gl.box(x+.7,.86,z+.15,.08,.18,.08,0xffb050);Gl.box(x+.42,.85,z+.28,.07,.14,.07,0xb080ff);return 1;
  case'drying':Mt.box(x,2.78,z,2.6,.02,.02,0x3a3028);for(let i=0;i<7;i++){const px=x-1.15+i*.38;Mt.box(px,2.7,z,.01,.14,.01,0x3a3028);Cl.add(G21.cone4,px,2.45,z,.13,-.38,.13,[0x5a7a3a,0x7a6a3a,0x4a6a4a,0x8a7a4a][i%4],0,i*.4,0);}return 1;
  case'tapestry':{const lt=mix21(b.col,0xe8d8b0,.55),dk=dim21(b.col,.6);if(sideX){Mt.box(x+sg*.06,2.78,z,.05,.05,1.4,0x2a2622);Cl.box(x+sg*.06,1.85,z,.03,1.75,1.15,b.col);Cl.box(x+sg*.065,2.62,z,.03,.14,1.17,dk);Cl.box(x+sg*.065,1.05,z,.03,.1,1.17,dk);Cl.add(G21.box,x+sg*.08,1.95,z,.02,.42,.42,lt,Math.PI/4,0,0);}
   else{Mt.box(x,2.78,z+.06,1.4,.05,.05,0x2a2622);Cl.box(x,1.85,z+.06,1.15,1.75,.03,b.col);Cl.box(x,2.62,z+.065,1.17,.14,.03,dk);Cl.box(x,1.05,z+.065,1.17,.1,.03,dk);Cl.add(G21.box,x,1.95,z+.08,.42,.42,.02,lt,0,0,Math.PI/4);}return 1;}
  case'scrolls':W.box(x,.45,z,.9,.9,.6,0x4a3222);for(let i=0;i<7;i++)Cl.add(G21.cyl,x-.3+(i%4)*.2,.98+(i>3?.13:0),z,.12,.6,.12,i%3?0xe0d4b0:0xc8b890,Math.PI/2,0,0);Cl.box(x,.92,z+.31,.3,.4,.02,b.col);return 1;
  case'bolts':{const C=[b.col,0x8a3a2a,0xa88a48,0x5e7a5a,0x6a5072,0xc8b8a0];W.box(x,.9,z,sideX?.55:1.7,1.8,sideX?1.7:.55,0x4a3222);
   for(let i=0;i<6;i++){const y=.35+(i>>1)*.55,o=(i%2?.22:-.22);if(sideX)Cl.add(G21.cyl,x-sg*.35,y,z+o*.0,.42,1.5,.42,C[i],Math.PI/2,0,0);else Cl.add(G21.cyl,x,y,z+.35,.42,1.5,.42,C[i],0,0,Math.PI/2);}return 1;}
  case'pots':for(const[dx,dz,k] of [[0,0,1],[.55,.1,.8],[.2,-.5,.9]]){S.add(G21.sph,x+dx,.36*k,z+dz,.5*k,.72*k,.5*k,0x9a6a48);S.cyl(x+dx,.74*k,z+dz,.08*k,.16,0x8a5a3a);}return 1;
  case'scale':W.box(x,.45,z,.7,.9,.5,0x5a3a26);Mt.box(x,1.2,z,.04,.6,.04,0x8a7a50);Mt.box(x,1.48,z,.8,.03,.03,0x8a7a50);for(const d of [-.38,.38]){Mt.box(x+d,1.32,z,.01,.3,.01,0x8a7a50);Mt.cyl(x+d,1.17,z,.14,.02,0x9a8a60);}return 1;
  case'target':for(const d of [-.4,.4])W.add(G21.box,x+d,.6,z+.15,.08,1.25,.08,0x5a3a26,-.25,0,0);Cl.add(G21.cyl,x,1.05,z,1.2,.22,1.2,0xc8aa60,Math.PI/2,0,0);
   Cl.add(G21.cyl,x,1.05,z-.12,.8,.02,.8,0xe0d4b0,Math.PI/2,0,0);Cl.add(G21.cyl,x,1.05,z-.13,.5,.02,.5,b.col,Math.PI/2,0,0);Cl.add(G21.cyl,x,1.05,z-.14,.18,.02,.18,0xe0d4b0,Math.PI/2,0,0);
   for(const[dx,dy] of [[.12,.1],[-.2,-.05]])W.add(G21.box,x+dx,1.05+dy,z-.35,.02,.02,.5,0x6a5a40,Math.PI/2*0,0,0);return 1;
  case'armor':W.box(x,.05,z,.6,.1,.6,0x4a3222);W.box(x,.75,z,.08,1.4,.08,0x5a3a26);Mt.box(x,1.25,z,.55,.62,.32,0x8a8680);Mt.box(x,1.55,z,.75,.12,.36,0x7a7670);Mt.add(G21.sph,x,1.8,z,.34,.36,.34,0x7a7670);
   Cl.box(x,1.08,z+.17,.36,.72,.02,b.col);Cl.box(x,1.08,z-.17,.36,.72,.02,b.col);return 1;
  case'saddles':W.box(x,1.1,z,.12,.08,1.8,0x5a3a26);for(const d of [-.5,.5]){Cl.box(x-sg*.2,1.24,z+d,.55,.22,.6,0x6a3a22);Cl.box(x-sg*.2,.95,z+d,.5,.5,.03,0x8a6a40);Mt.box(x-sg*.2,.55,z+d,.04,.2,.12,0x8a8680);}return 1;
  case'weapons':Mt.add(G21.cyl,x+sg*.08,1.9,z,.75,.07,.75,b.col,0,0,Math.PI/2);Mt.add(G21.sph,x+sg*.13,1.9,z,.12,.2,.2,0x9a968e);for(const r of [.6,-.6])Mt.add(G21.box,x+sg*.1,1.9,z,.03,1.4,.07,0x9a968e,r,0,0);
   for(const d of [-.75,.75])Mt.add(G21.box,x+sg*.08,1.6,z+d,.03,1.7,.04,0x6a5a40,0,0,0);return 1;}
 return 0;}
{const _f21=furn21;furn21=function(b,f,S,W,Cl,Gl,Mt){if(furnX21(b,f,S,W,Cl,Gl,Mt))return;return _f21.apply(this,arguments);};}
/* ---------- renk kodu: kumaşta (sancak, mahya flaması, sokak flamaları, tül) ---------- */
/* yüz üstünde asılı sancak: demir çubuk + keten + koyu üst şerit + açık eşkenar dörtgen arma + çatal uç */
function banner21(Cl,Mt,x,z,nx,nz,col,FD){if(FD&&nz>0){Cl=FD;Mt=FD;}const ax=nx?0:1,az=nx?1:0,ry=nx?Math.PI/2:0,o=(k)=>[x+nx*k,z+nz*k];
 let[px,pz]=o(.15);Mt.box(px,2.97,pz,nx?.05:.95,.05,nx?.95:.05,0x2a2622);for(const s of [-.4,.4])Mt.box(x+nx*.08+ax*s,2.97,z+nz*.08+az*s,nx?.16:.04,.04,nx?.04:.16,0x2a2622);
 Cl.box(px,2.1,pz,nx?.03:.72,1.7,nx?.72:.03,col);Cl.box(px,2.86,pz,nx?.035:.74,.12,nx?.74:.035,dim21(col,.6));Cl.box(px,1.36,pz,nx?.035:.74,.06,nx?.74:.035,dim21(col,.6));
 [px,pz]=o(.175);Cl.add(G21.box,px,2.28,pz,nx?.03:.3,.3,nx?.3:.03,mix21(col,0xe8d8b0,.6),nx?Math.PI/4:0,0,nx?0:Math.PI/4);
 for(const s of [-.18,.18])Cl.add(G21.tri,x+nx*.15+ax*s,1.26,z+nz*.15+az*s,.36,-.34,.03,col,0,ry,0);}
function flags21(b,Cl,Mt,W,fR,o){const{X0,X1,Z0,Z1,cx,cz,H,rh}=o;const K=cor21(b),c=b.col;
 if(K){const fz=K.sz>0?Z1:Z0,fx=K.sx>0?X1:X0;banner21(Cl,Mt,fx-K.sx*(K.m+1.1),fz,0,K.sz,c,b._fD);banner21(Cl,Mt,fx,fz-K.sz*(K.m+1.1),K.sx,0,c);}
 else if(b.id==='han')for(const x of [X0+1.8,X1-1.8])banner21(Cl,Mt,x,Z1,0,1,c,b._fD);
 /* mahyada flama direği (düz damlı talimhanenin kendi sancağı var) */
 if(rh>0&&b.id!=='talim'){const px=b.id==='simya'?X0+2.6:cx,pz=cz,yr=H+.2+rh+.1,ph=2.6;fR.box(px,yr+ph/2,pz,.08,ph,.08,0x2a2622);fR.add(G21.sph,px,yr+ph+.05,pz,.16,.16,.16,0xa08850);
  Cl.box(px+.8,yr+ph-.5,pz,1.5,.84,.03,c);Cl.box(px+.8,yr+ph-.12,pz,1.5,.1,.035,dim21(c,.6));Cl.add(G21.box,px+.8,yr+ph-.5,pz,.3,.3,.04,mix21(c,0xe8d8b0,.6),0,0,Math.PI/4);Cl.add(G21.tri,px+1.55,yr+ph-.5,pz,.84,.46,.03,c,0,0,-Math.PI/2);}}
/* sokak flamaları: komşu iki binanın rengi + keten, sarkık ipte dönüşümlü */
function bunt21(Cl,Mt){const B=id=>KB21.find(b=>b.id===id),LN=0xd8ccb4;
 for(const[a,c,ax] of [['demir','han','x'],['han','simya','x'],['demir','muhur','z'],['muhur','carsi','z']]){const A=B(a),C=B(c);if(!A||!C)continue;
  const p0=ax==='x'?A.r[2]+1:A.r[3]+1,p1=ax==='x'?C.r[0]:C.r[1],L=p1-p0;if(L<1)continue;
  const lo=ax==='x'?Math.max(A.r[1],C.r[1]):Math.max(A.r[0],C.r[0]),hi=ax==='x'?Math.min(A.r[3],C.r[3])+1:Math.min(A.r[2],C.r[2])+1,mid=(lo+hi)/2,cols=[A.col,LN,C.col];
  for(const off of [-1.7,1.7]){const f=mid+off,n=Math.max(4,Math.round(L/.5)),Y=t=>3.02-.42*Math.sin(Math.PI*t),P=t=>ax==='x'?[p0+L*t,Y(t),f]:[f,Y(t),p0+L*t];
   for(let k=0;k<4;k++){const q0=P(k/4),q1=P((k+1)/4),dx=q1[0]-q0[0],dy=q1[1]-q0[1],dz=q1[2]-q0[2],l=Math.hypot(dx,dy,dz);
    if(ax==='x')Mt.add(G21.box,(q0[0]+q1[0])/2,(q0[1]+q1[1])/2,f,l,.025,.025,0x3a3028,0,0,Math.atan2(dy,dx));else Mt.add(G21.box,f,(q0[1]+q1[1])/2,(q0[2]+q1[2])/2,.025,.025,l,0x3a3028,Math.atan2(-dy,dz),0,0);}
   for(let i=1;i<n;i++){const q=P(i/n);Cl.add(G21.tri,q[0],q[1],q[2],.3,-.34,.02,cols[i%3],0,ax==='x'?0:Math.PI/2,0);}}}}
/* işleve göre dış görünüm: hepsi birleşik torbalara (ek çizim çağrısı yok) */
function ext21(b,S,W,Cl,Gl,Mt,fS,fR,o){const{X0,X1,Z0,Z1,cx,cz,w,d,H,SC,BC,rcol,rh}=o;
 switch(b.id){
  case'han':{/* ahşap çatkılı cephe + çatı pencereleri + kapı önü fıçılar */
   const tim=(bag,horizF,fixed,a0,a1,out)=>{for(let t=a0+1.2;t<a1-.6;t+=2.4){if(horizF)bag.box(t,H/2,fixed+out*.52,.18,H-.2,.06,BC);else bag.box(fixed+out*.52,H/2,t,.06,H-.2,.18,BC);}
    if(horizF)bag.box((a0+a1)/2,2.55,fixed+out*.52,a1-a0-.4,.14,.06,BC);else bag.box(fixed+out*.52,2.55,(a0+a1)/2,.06,.14,a1-a0-.4,BC);};
   tim(W,true,Z0+.5,X0,X1,-1);tim(W,false,X0+.5,Z0,Z1,-1);tim(W,false,X1-.5,Z0,Z1,1);
   {const[,hda,hdc]=b.door;for(const t of [X0+1.0,X0+2.6,X1-2.6,X1-1.0])fS.box(t,H/2,Z1-.5+.52,.18,H-.2,.06,BC);fS.box((X0+hda-.4)/2,2.55,Z1+.02,hda-.4-X0,.14,.06,BC);fS.box((hdc+1.4+X1)/2,2.55,Z1+.02,X1-hdc-1.4,.14,.06,BC);}
   const half=d/2+.55,rr=half*.62;if(!(typeof tekne1091==='function'&&acik1091()))for(const dx of [X0+3.5,X1-3.5]){const dz=cz+2.4,y=H+.2+rr*(1-2.4/half);
    fR.box(dx,y,dz,1.7,1.5,1.8,SC);fR.add(G21.tri,dx,y+.72,dz,2.1,.9,2.0,rcol);fR.box(dx,y-.05,dz+.92,.75,.65,.05,0xffc070);fR.box(dx,y-.05,dz+.95,.95,.08,.08,BC);}
   for(const[x,z] of [[X0+.7,Z1+.45],[X0+1.5,Z1+.42],[X1-.8,Z1+.45]]){W.cyl(x,.45,z,.38,.9,0x6a4a2e);Mt.cyl(x,.2,z,.395,.06,0x3a3632);Mt.cyl(x,.7,z,.395,.06,0x3a3632);}
   W.box(X0+1.1,.94,Z1+.42,1.5,.08,.5,0x8a6040);break;}
  case'demir':{/* büyük ocak bacası + kor ağzı, isli üst kuşak, duvarda kalkan ve maşa */
   const[chx,chz]=b.chim;if(!(typeof ocak1091==='function'&&acik1091()))S.box(chx,(H+rh*1.9)/2,chz,1.6,H+rh*1.9,1.6,0x6a625c);S.box(chx,H+rh*1.9+.1,chz,1.9,.2,1.9,0x4a4440);Gl.box(chx,H+rh*1.9+.22,chz,1.1,.06,1.1,0xff6a20);
   b.emit.push([chx,H+rh*1.9+.3,chz,'flame']);
   S.box(cx,H-.32,Z0+.5-.52,w,.5,.06,0x3a3430);S.box(X0+.5-.52,H-.32,cz,.06,.5,d,0x3a3430);fS.box((X0+o.X1)/2-1.5,H-.32,Z1-.5+.52,w-4,.5,.06,0x3a3430);
   const FD=b._fD||Mt;for(const[i,x] of [[0,X0+1.6],[1,X0+3.2],[2,X0+4.8]]){FD.add(G21.cyl,x,1.95,Z1+.06,.85,.08,.85,[0x6a6660,b.col,0x5a5650][i],Math.PI/2,0,0);FD.add(G21.sph,x,1.95,Z1+.1,.22,.22,.12,0x9a968e);}
   for(const x of [X0+5.6,X0+6.0])FD.add(G21.box,x,1.6,Z1+.06,.07,1.4,.04,0x8a8680,0,0,x===X0+5.6?.35:-.35);break;}
  case'simya':{/* köşede yuvarlak kule, yeşil bakır külah, yeşil ışıklı pencereler, saçakta kuru otlar */
   const tx=X1-2.6,tz=cz,y0=H+rh*.62,th=rh*.38+1.7;fR.add(G21.cyl,tx,y0+th/2,tz,1.8,th,1.8,SC);fR.add(G21.cyl,tx,y0+th+.08,tz,2.1,.16,2.1,BC);
   fR.add(G21.cone10,tx,y0+th+1.2,tz,2.3,2.2,2.3,0x5e7e6c);fR.add(G21.sph,tx,y0+th+2.35,tz,.24,.24,.24,0x9ac0a0);
   for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){fR.add(G21.box,tx+Math.sin(a)*.9,y0+th-.55,tz+Math.cos(a)*.9,.45,.6,.06,0x8aff7a,0,a,0);}
   {const FD=b._fD||Cl;for(let i=0;i<6;i++)FD.box(X1-4.4+i*.55,2.55,Z1+.12,.12,.45,.12,[0x5a7a3a,0x7a6a3a,0x4a6a4a][i%3]);FD.box(X1-3.0,2.82,Z1+.12,3.6,.05,.05,BC);}break;}
  case'muhur':{/* sivri çatı (yüksek eğim), kapıyı çevreleyen iki rün dikilitaşı, cephede mor sancaklar */
   const[ds,da,dc]=b.door;for(const z of [da-1+.5,dc+1+.5]){const x=X1+.5;S.box(x,1.8,z,.6,3.6,.6,0x4a4448);S.add(G21.cone4,x,3.85,z,.5,.5,.5,0x3a3438,0,Math.PI/4,0);
    for(let k=0;k<3;k++)Gl.box(x+.31,1.0+k*.9,z,.03,.45,.18,0xb070ff);}
   for(const z of [Z0+1.8,Z1-1.8]){Cl.box(X1+.06,2.0,z,.04,1.8,.75,b.col);Mt.box(X1+.12,2.95,z,.06,.06,.95,0x2a2622);Cl.box(X1+.06,1.0,z,.04,.25,.45,b.col);}break;}
  case'carsi':{/* kuzey ve doğu cephede çizgili tenteler, duvarda kilim, saçakta flama */
   const stripes=(bag,horizF,fixed,a0,a1,out)=>{let i=0;for(let t=a0;t<a1-.01;t+=.55,i++){const l=Math.min(.55,a1-t),m=t+l/2,c=i%2?0xd8c8a0:b.col;
     if(horizF)bag.add(G21.box,m,2.45,fixed+out*.55,l,.05,1.1,c,out*.35,0,0);else bag.add(G21.box,fixed+out*.55,2.45,m,1.1,.05,l,c,0,0,-out*.35);}};
   stripes(Cl,true,Z0,X0+.6,X1-4.6,-1);stripes(Cl,false,X1,Z0+5.2,Z1-.6,1);
   for(const[x,c] of [[X0+2.0,0x8a3a2a],[X0+5.0,0x3a5a6a]]){Cl.box(x,1.5,Z0-.04,1.2,1.5,.04,c);Cl.box(x,1.5,Z0-.06,.9,1.2,.04,0xc0a060);}
   for(let i=0;i<8;i++)Cl.add(G21.tri,X0+.8+i*.75,2.95,Z0-.2,.45,-.4,.02,[0xa04838,0xd8c8a0,b.col][i%3]);W.box(X0+3.4,3.18,Z0-.2,5.6,.03,.03,0x3a2a1a);break;}
  case'talim':{/* düz damın köşesinde sancak direği, kuzey cephede kalkanlar ve çapraz mızraklar */
   const px=X1-1,pz=Z0+1;fR.box(px,H+2.8,pz,.12,4.8,.12,0x2a2622);fR.box(px-.85,H+4.4,pz,1.6,1.1,.04,b.col);fR.box(px-1.75,H+4.4,pz,.3,.7,.04,dim21(b.col,.8));
   for(const[i,x] of [[0,X0+5.5],[1,X0+7.5],[2,X0+9.5]]){Mt.add(G21.cyl,x,2.0,Z0-.06,.9,.08,.9,i===1?b.col:0x6a6660,Math.PI/2,0,0);Mt.add(G21.sph,x,2.0,Z0-.1,.22,.22,.12,0x9a968e);}
   for(const r of [.5,-.5])Mt.add(G21.box,X0+6.5,1.8,Z0-.07,.05,2.6,.04,0x8a8680,0,0,r);break;}}
 flags21(b,Cl,Mt,W,fR,o);}
/* ---------- iç mekân eşyaları ---------- */
function furn21(b,f,S,W,Cl,Gl,Mt){const[t,x,z,a,c,col]=f;const rot=c==='e'?Math.PI/2:c==='w'?-Math.PI/2:0;const sideX=c==='e'||c==='w';
 switch(t){
  case'counter':{const l=a||4;W.box(x,.55,z,l,1.1,.7,0x6a4630);W.box(x,1.13,z,l+.2,.08,.86,0x8a6040);break;}
  case'shelf':case'potshelf':{const l=a||4;W.box(x,1.3,z,l,2.6,.4,0x4a3222);for(let i=0;i<3;i++)W.box(x,.5+i*.75,z-.02,l-.1,.06,.44,0x6a4a30);
   for(let i=0;i<Math.floor(l*2.2);i++){const px=x-l/2+.25+i*(l-.5)/(l*2.2),py=.62+(i%3)*.75;const pc=t==='potshelf'?[0x60c080,0xc04060,0x6080e0,0xe0c060][i%4]:[0x6a3a20,0x3a5a2a,0x8a7a50][i%3];
    if(t==='potshelf')Gl.cyl(px,py+.12,z+.05,.06,.22,pc,6);else Cl.cyl(px,py+.14,z+.05,.07,.28,pc,6);}break;}
  case'stool':W.cyl(x,.25,z,.22,.5,0x5a3a26,6);break;
  case'barrel':W.cyl(x,.45,z,.38,.9,0x6a4a2e);Mt.cyl(x,.2,z,.395,.06,0x3a3632);Mt.cyl(x,.7,z,.395,.06,0x3a3632);break;
  case'hearth':{S.box(x,.9,z,sideX?.8:2.2,1.8,sideX?2.2:.8,0x8a8078);S.box(x+(sideX?.1:0),2.6,z,sideX?.6:1.2,1.8,sideX?1.2:.6,0x8a8078);Gl.box(x+(sideX?.42:0),.45,z+(sideX?0:.42),sideX?.05:1.2,.6,sideX?1.2:.05,0xff7a20);
   b.emit.push([x+(sideX?.5:0),.4,z+(sideX?0:.5),'flame']);break;}
  case'table':W.box(x,.74,z,1.5,.08,1,0x7a5236);for(const[i,j] of [[-.6,-.38],[.6,-.38],[-.6,.38],[.6,.38]])W.box(x+i,.37,z+j,.08,.74,.08,0x5a3a26);
   for(const[i,j] of [[-1.05,0],[1.05,0],[0,.8]])W.cyl(x+i,.25,z+j,.2,.5,0x5a3a26,6);Gl.cyl(x+.2,.86,z,.05,.16,0xffd080,6);Cl.cyl(x-.3,.84,z+.1,.08,.14,0x8a6a40,6);break;
  case'board':case'board2':{W.box(x,1.65,z,sideX?.12:1.6,1.2,sideX?1.6:.12,0x5a3a26);for(let i=0;i<5;i++){const o=(i-2)*.28;Cl.box(x+(sideX?.08:o),1.6+(i%2)*.2,z+(sideX?o:.08),sideX?.02:.22,.3,sideX?.22:.02,t==='board'?0xe8dcc0:0xd0b070);}break;}
  case'desk':W.box(x,.42,z,sideX?.8:1.4,.84,sideX?1.4:.8,0x6a4630);Cl.box(x,.86,z,.5,.03,.6,0xd8c8a0);Cl.box(x+.1,.9,z-.2,.3,.06,.2,0x8a5a30);break;
  case'maptable':W.box(x,.45,z,1.6,.9,1.1,0x6a4630);Cl.box(x,.91,z,1.4,.02,.9,0xc8b080);Gl.box(x+.3,.93,z+.1,.12,.02,.12,0xff5030);break;
  case'rug':Cl.box(x,.035,z,a,.02,c,col);Cl.box(x,.04,z,a-.4,.02,c-.4,0x2a2018);Cl.box(x,.045,z,a-.6,.02,c-.6,col);break;
  case'lantern':Mt.box(x,2.95,z,.04,.6,.04,0x2a2622);Mt.box(x,2.55,z,.3,.36,.3,0x2a2622);Gl.box(x,2.55,z,.2,.26,.2,0xffc070);break;
  case'forge':{S.box(x,.6,z,2,1.2,1.6,0x6a625a);S.box(x,1.9,z-.2,1.3,1.4,1,0x6a625a);S.box(x,3.2,z-.3,.8,1.4,.8,0x6a625a);Gl.box(x,1.22,z+.15,1.5,.06,1,0xff5010);Gl.box(x,.75,z+.81,1.2,.5,.04,0xff7020);
   W.box(x+1.6,.5,z-.3,.9,.35,.6,0x5a3a26);b.emit.push([x,1.3,z+.2,'flame']);break;}
  case'anvil':Mt.box(x,.35,z,.45,.7,.45,0x3a3632);Mt.box(x,.78,z,.9,.18,.38,0x4a4642);Mt.box(x+.52,.8,z,.25,.1,.2,0x4a4642);W.box(x,.18,z,.7,.36,.7,0x5a3a26);break;
  case'trough':W.box(x,.32,z,1.4,.64,.7,0x5a3a26);Gl.box(x,.62,z,1.25,.02,.55,0x2a4a5a);break;
  case'rack':{const l=a||2;W.box(x,1.4,z,l,.1,.25,0x5a3a26);W.box(x,.6,z,l,.1,.25,0x5a3a26);for(let i=0;i<5;i++){const px=x-l/2+.3+i*(l-.6)/4;Mt.box(px,1.15,z+.06,.06,1.5,.04,0x9a968e);Mt.box(px,1.75,z+.06,.25,.05,.05,0x6a5a40);}break;}
  case'bench':W.box(x,.45,z,sideX?.9:1.8,.9,sideX?1.8:.9,0x6a4630);Mt.box(x,.95,z-.3,.3,.08,.08,0x4a4642);Mt.box(x+.1,.95,z+.3,.2,.1,.2,0x4a4642);break;
  case'ench':S.box(x,.45,z,sideX?.9:1.4,.9,sideX?1.4:.9,0x5a5058);Gl.box(x,.92,z,.5,.03,.5,0xa070ff);Gl.cyl(x,1.15,z,.1,.3,0xc0a0ff,6);break;
  case'cauldron':Mt.cyl(x,.45,z,.7,.9,0x2a2826);Gl.cyl(x,.91,z,.62,.03,0x60ff90);S.box(x,.12,z,1.7,.24,1.7,0x5a524a);b.emit.push([x,.95,z,'mist']);break;
  case'alembic':W.box(x,.45,z,sideX?.8:1.6,.9,sideX?1.6:.8,0x6a4630);Gl.add(G21.sph,x,1.15,z-.3,.4,.4,.4,0x80e0a0);Gl.cyl(x,1.1,z+.3,.12,.4,0xe08060,6);Mt.box(x,1.45,z,.04,.04,.8,0x9a968e);break;
  case'herbs':for(let i=0;i<5;i++)Cl.box(x+i*.4,2.5,z,.12,.5,.12,[0x5a7a3a,0x7a6a3a,0x4a6a4a][i%3]);W.box(x+.8,2.8,z,2.2,.05,.05,0x5a3a26);break;
  case'books':{const l=a||3;W.box(x,1.25,z,sideX?.45:l,2.5,sideX?l:.45,0x3a2a22);for(let i=0;i<4;i++)W.box(x,.35+i*.6,z,sideX?.5:l-.1,.05,sideX?l-.1:.5,0x5a3a26);
   for(let i=0;i<4;i++)for(let k=0;k<Math.floor(l*3);k++){const o=-l/2+.2+k*(l-.4)/(l*3);const bc=[0x6a2a2a,0x2a3a5a,0x3a5a3a,0x6a5a2a,0x4a2a4a][(i+k)%5];Cl.box(x+(sideX?.05:o),.55+i*.6,z+(sideX?o:.05),sideX?.32:.09,.32+(k%3)*.04,sideX?.09:.32,bc);}break;}
  case'altar':S.box(x,.45,z,1.2,.9,.9,0x5a5058);Gl.box(x,.92,z,.9,.03,.6,0x9a70ff);Gl.cyl(x-.4,1.05,z-.25,.05,.22,0xffd080,6);Gl.cyl(x+.4,1.05,z-.25,.05,.22,0xffd080,6);break;
  case'altar2':S.box(x,.45,z,1.1,.9,.9,0x3a2a2a);Gl.box(x,.92,z,.8,.03,.6,0xc02020);S.add(G21.cone4,x,1.25,z,.25,.6,.25,0x2a2020);break;
  case'runefloor':Gl.add(G21.tor,x,.04,z,1.25,1.25,1.25,0x7a50b0,Math.PI/2,0,0);Gl.add(G21.tor,x,.045,z,.8,.8,.8,0x5a3a8a,Math.PI/2,0,0);break;
  case'ashtree':S.cyl(x,.35,z,.55,.7,0x5a524a);W.cyl(x,1.2,z,.12,1.4,0x3a2e26,6);for(let i=0;i<4;i++){const an=i*1.57;Cl.add(G21.sph,x+Math.sin(an)*.35,2+(i%2)*.25,z+Math.cos(an)*.35,.7,.5,.7,0x8a7a6a);}Gl.add(G21.sph,x,2.35,z,.25,.25,.25,0xffa060);break;
  case'mirror':W.box(x,1.5,z,1.3,2.4,.16,0x3a2a22);Gl.box(x,1.5,z+.09,1.05,2.1,.02,0x6a7a9a);break;
  case'candles':for(let i=0;i<3;i++){Cl.cyl(x+i*.18-.18,.2+(i%2)*.08,z,.05,.4+(i%2)*.16,0xe8dcc0,6);Gl.box(x+i*.18-.18,.45+(i%2)*.16,z,.04,.08,.04,0xffd080);}break;
  case'gamble':W.box(x,.42,z,1.8,.84,1,0x2a4a3a);Cl.box(x,.85,z,1.6,.02,.8,0x2a5a3a);for(let i=0;i<4;i++)Cl.box(x-.5+i*.3,.87,z,.14,.01,.2,0xe8dcc0);Mt.cyl(x+.5,.9,z+.2,.06,.06,0xe0b040);break;
  case'wheel':W.add(G21.cyl,x,1.8,z+.12,1.6,.12,1.6,0x6a4630,Math.PI/2,0,0);for(let i=0;i<8;i++)Cl.add(G21.box,x,1.8,z+.2,.12,1.45,.03,i%2?b.col:0xd8c090,0,0,i*Math.PI/8);Mt.cyl(x,1.8,z+.25,.12,.1,0xc09040);Gl.box(x,2.7,z+.2,.12,.18,.06,0xffd080);break;
  case'wardrobe':W.box(x,1.25,z,sideX?.7:1.6,2.5,sideX?1.6:.7,0x4a3222);Mt.box(x+(sideX?.36:0),1.3,z+(sideX?0:.36),sideX?.04:.08,.2,sideX?.08:.04,0xc09040);Cl.box(x+(sideX?.36:0),1.25,z,sideX?.02:.02,2.2,sideX?.02:.02,0x2a1a10);break;
  case'drafting':W.box(x,.45,z,1.6,.9,.9,0x6a4630);Cl.add(G21.box,x,1.0,z,1.3,.02,.75,0xd8c8a0,-.3,0,0);Mt.box(x+.4,1.05,z,.4,.03,.03,0x9a968e);break;
  case'sacks':for(let i=0;i<4;i++)Cl.add(G21.sph,x-(i%2)*.55,.3+(i>1?.42:0),z-(i>1?.2:0),.6,.6,.55,[0xb09a70,0x9a8460][i%2]);break;
  case'crate':W.box(x,.4,z,.8,.8,.8,0x7a5a3a);W.box(x,1.1,z+.05,.6,.6,.6,0x6a4a30);break;
  case'cloth':for(let i=0;i<4;i++)Cl.box(x+i*.9,2.2,z+.1,.7,1.2,.03,[b.col,0x8a4a3a,0xa88a48,0x5e7a5a][i]);W.box(x+1.35,2.85,z+.1,3.8,.06,.06,0x5a3a26);break;
  case'dummy':W.cyl(x,.9,z,.08,1.8,0x5a3a26,6);Cl.add(G21.sph,x,1.35,z,.55,.8,.45,0xb09a70);Cl.add(G21.sph,x,1.95,z,.35,.35,.35,0xb09a70);W.box(x,1.45,z,1.1,.1,.1,0x5a3a26);break;
  case'bannerstand':W.cyl(x,1.4,z,.06,2.8,0x5a3a26,6);W.box(x,2.75,z,1.1,.06,.06,0x5a3a26);Cl.box(x,2.05,z,.95,1.35,.03,0x8a4a3a);Cl.box(x,1.9,z+.02,.35,.35,.02,0xd8c090);break;
  case'fence':{const l=a||6;for(let i=0;i<=l;i+=1.2)if(Math.abs(z-l/2+i-z+.0)>-1){const pz=z-l/2+i;if(Math.abs(pz-32.5)<.9)continue;W.box(x,.6,pz,.12,1.2,.12,0x5a3a26);}W.box(x,.95,z-l/4-.6,.06,.08,l/2-1.2,0x6a4a30);W.box(x,.95,z+l/4+.6,.06,.08,l/2-1.2,0x6a4a30);break;}
  case'hay':Cl.box(x,.4,z,1.1,.8,.8,0xc8aa60);Cl.box(x,1.05,z,.9,.5,.7,0xb8984e);break;
  case'straw':Cl.box(x,.03,z,a,.02,c,col);break;}}
/* ---------- kuyu: kademeli taş kürsü, 8 payanda, 4 mangal ve derin kor boğazı ---------- */
function well21(z,S,W,Mt,Gl){const cx=K21.cx,cz=K21.cz,M=mats21();
 const anit=typeof anit1091==='function'&&acik1091();if(anit)anit1091(z,S,W,Mt,Gl);
 /* 1) iki kademeli dairesel taş amfi kürsüsü + 28 bloklu ağır taş bilezik (1091 kapalıyken) */
 if(!anit)for(let i=0;i<28;i++){const a=i/28*Math.PI*2,sn=Math.sin(a),cs=Math.cos(a);
  S.add(G21.box,cx+sn*5.5,.09,cz+cs*5.5,1.28,.18,.9,i%2?0x6e665e:0x787068,0,a,0);
  S.add(G21.box,cx+sn*4.8,.2,cz+cs*4.8,1.12,.22,.85,i%2?0x7e766e:0x888078,0,a,0);
  S.add(G21.box,cx+sn*4.05,.52,cz+cs*4.05,1.04,.88,.82,i%2?0x8a8078:0x9a9088,0,a,0);
  S.add(G21.box,cx+sn*4.05,1.02,cz+cs*4.05,1.1,.16,.96,0x5e564e,0,a,0);
  if(i%2===0)Mt.add(G21.box,cx+sn*4.48,.58,cz+cs*4.48,.96,.08,.06,0x4a4038,0,a,0);}
 /* 2) 8 bazalt payanda sütun + 4 ana yönde demir kor mangalı (ek dinamik ışık yok, emissif kor) */
 if(!anit)for(let i=0;i<8;i++){const a=i*Math.PI/4,sn=Math.sin(a),cs=Math.cos(a),px=cx+sn*4.68,pz=cz+cs*4.68;
  S.add(G21.box,px,.72,pz,.78,1.44,.82,0x5c544e,0,a,0);
  S.add(G21.box,px,1.52,pz,.9,.18,.94,0x48423c,0,a,0);
  Mt.add(G21.box,px+sn*.42,.82,pz+cs*.42,.36,.52,.06,0x9a8252,0,a,0);
  if(i%2===0){/* 4 köşe/ana yön kor mangalı */
   Mt.cyl(px,1.82,pz,.34,.34,0x2e2a26,6);Mt.add(G21.tor,px,1.98,pz,.36,.36,1,0x5a4c3a,Math.PI/2,0,0);
   Gl.cyl(px,1.98,pz,.27,.1,0xff7426,6);Gl.add(G21.cone4,px,2.24,pz,.24,.46,.24,0xffb448,0,a,0);
   z.emit.push({x:px,y:2.1,z:pz,k:'flame',c:[1,.48,.14],a:0,k21:1});}}
 /* Kuyu ağzı açık: kafes, zincir, kule tertibatı veya giriş portali üretilmez. */
 const thr=new THREE.Mesh(new THREE.CylinderGeometry(3.55,3.55,12.5,24,1,true),M.dark);const cc=new Float32Array(thr.geometry.attributes.position.count*3);const pa=thr.geometry.attributes.position;
 for(let i=0;i<pa.count;i++){const y=pa.getY(i);const k=(y+6.25)/12.5;cc[i*3]=.18*k+.45*(1-k);cc[i*3+1]=.14*k+.1*(1-k);cc[i*3+2]=.12*k+.03*(1-k);}thr.geometry.setAttribute('color',new THREE.BufferAttribute(cc,3));
 thr.position.set(cx,-6.2,cz);thr.userData.k21=1;thr.userData.dyn17=1;z.group.add(thr);
 const em=new THREE.Mesh(new THREE.CircleGeometry(3.48,24),M.ember);em.rotation.x=-Math.PI/2;em.position.set(cx,-9.8,cz);em.userData.k21=1;z.group.add(em);K21.ember=em;
 const em2=new THREE.Mesh(new THREE.RingGeometry(2.2,3.4,24),M.ember);em2.rotation.x=-Math.PI/2;em2.position.set(cx,-5.4,cz);em2.userData.k21=1;z.group.add(em2);
 const lid=new THREE.Mesh(new THREE.CircleGeometry(3.6,24),new THREE.MeshBasicMaterial({color:0x060403}));lid.rotation.x=-Math.PI/2;lid.position.set(cx,-11.8,cz);lid.userData.k21=1;z.group.add(lid);
 z.lights.push({x:cx,y:-.2,z:cz,c:0xff6a20,i:2.8,r:10,fl:1,k21:1});z.emit.push({x:cx,y:-.1,z:cz,k:'smoke',a:0,k21:1});
 /* 6) kuyudan kapılara giden yollar ayrı geometri değil: kasaba148 zemin ağırlık haritasında yıpranmış taş bandı olarak çizilir */

 }
/* ---------- yerleştirme ---------- */
/* tarif bir kez çözülür: her 2,5 sn'de ~40 tarif × ~90 etkileşim için yeniden bölünüp düzenli ifade kuruluyordu */
const SP21=new Map();function spec21(s){let q=SP21.get(s);if(!q){const[k,re]=s.split(':^');q={k,npc:s.startsWith('npc:')?s.slice(4):null,re:re!=null?new RegExp('^'+re):null};SP21.set(s,q);}return q;}
function matchIt21(it,spec){const q=spec21(spec);
 if(q.npc!=null)return it.kind==='npc'&&it.npc===q.npc;
 if(q.re)return it.kind===q.k&&q.re.test(it.label||'');
 if(spec==='portal')return it.kind==='portal'&&it.pk==='back';return it.kind===spec;}
function findIt21(z,spec){for(const it of z.inter)if(!it.k21t&&matchIt21(it,spec))return it;return null;}
function rigAt21(z,x,zz,r){let best=null,bd=r||.35;for(const a of z.anim){if(a.t!=='npc'||!a.r||!a.r.root)continue;const p=a.r.root.position;const d=Math.hypot(p.x-x,p.z-zz);if(d<bd){bd=d;best=a.r;}}return best;}
function labelAt21(z,it){let best=null,bd=1.3;for(const L of z.labels){if(L.k21)continue;const d=Math.hypot(L.x-it.x,L.z-it.z);if(d<bd&&(!it.label||String(it.label).indexOf(L.t)>=0||String(L.t).indexOf(String(it.label).split(' ·')[0])>=0||d<.3)){bd=d;best=L;}}return best;}
function dropObj21(z,o){if(!o||o.userData.k21)return;if(o.parent)o.parent.remove(o);o.userData.k21x=1;}
function dropNear21(z,x,zz,r,keep){const L=z.group.children;for(let i=L.length-1;i>=0;i--){const o=L[i];if(o.userData.k21||keep.has(o))continue;const p=o.position;if(Math.abs(p.x-x)>r||Math.abs(p.z-zz)>r)continue;if(Math.hypot(p.x-x,p.z-zz)<r)dropObj21(z,o);}
 for(let i=z.lights.length-1;i>=0;i--){const l=z.lights[i];if(!l.k21&&Math.hypot(l.x-x,l.z-zz)<r)z.lights.splice(i,1);}
 for(let i=z.emit.length-1;i>=0;i--){const e=z.emit[i];if(!e.k21&&Math.hypot(e.x-x,e.z-zz)<r)z.emit.splice(i,1);}}
function keepSet21(z){const s=new Set();if(P&&P.rig)s.add(P.rig.root);try{for(const k in NET.remote){const r=NET.remote[k];if(r&&r.rig)s.add(r.rig.root);}}catch(_){}for(const k of ['allies','pets','minions'])if(Array.isArray(z[k]))for(const a of z[k])if(a&&a.rig)s.add(a.rig.root);for(const a of z.anim)if(a.t==='npc'&&a.r&&a.r.root)s.add(a.r.root);try{if(typeof TL10!=='undefined')for(const o of TL10.act)if(o.root)s.add(o.root);}catch(_){}return s;}
function outSpot21(z,x,zz){for(let r=1;r<18;r+=.5)for(let a=0;a<6.28;a+=.5){const px=x+Math.cos(a)*r,pz=zz+Math.sin(a)*r;if(inAny21(px,pz,.6)||inHole21(px,pz,2.2))continue;if(cellAt(z,Math.floor(px),Math.floor(pz))===0&&cellAt(z,Math.floor(px+.4),Math.floor(pz))===0&&cellAt(z,Math.floor(px-.4),Math.floor(pz))===0)return{x:px,z:pz};}return{x:30,z:34};}
function place21(z,it,nx,nz,o){const keep=keepSet21(z);const ox=it.x,oz=it.z;const rig=it.kind==='npc'||it.kind==='npc3'||it.kind==='npc2'||it.kind==='selvi'?rigAt21(z,ox,oz,.6):null;
 const L=labelAt21(z,it);
 if(o&&o.dropOld){/* taş sütun: eski görseli at */dropNear21(z,ox,oz,1.15,keep);}
 else if(o&&o.carry){/* nesneyi (sandık, sunak, cihaz) taşı */const C=z.group.children;for(const c of C){if(c.userData.k21||keep.has(c))continue;if(Math.hypot(c.position.x-ox,c.position.z-oz)<(o.carry)){c.position.x+=nx-ox;c.position.z+=nz-oz;if(!c.matrixAutoUpdate)c.updateMatrix();}}
  for(const l of z.lights)if(!l.k21&&Math.hypot(l.x-ox,l.z-oz)<o.carry){l.x+=nx-ox;l.z+=nz-oz;}for(const e of z.emit)if(!e.k21&&Math.hypot(e.x-ox,e.z-oz)<o.carry){e.x+=nx-ox;e.z+=nz-oz;}}
 if(rig){rig.root.position.x=nx;rig.root.position.z=nz;if(o&&o.face)rig.yaw.rotation.y=Math.atan2(o.face[0]-nx,o.face[1]-nz);rig.y010=rig.yaw.rotation.y;}
 it.x=nx;it.z=nz;it.k21t=1;if(it.g&&it.g.position&&!(o&&o.carry)){it.g.position.x=nx;it.g.position.z=nz;}
 if(L){L.x=nx;L.z=nz;L.k21=1;if(rig)L.y=2.3;}return rig;}
function relocate21(z,full){if(!z||z!==TOWN)return;const keep=keepSet21(z);
 /* 1) eski meydan dekorunu temizle (yalnız kurulumdan hemen sonra) */
 if(full){for(const[x,y,r] of CLR21)dropNear21(z,x,y,r,keep);
 for(let i=z.group.children.length-1;i>=0;i--){const o=z.group.children[i];const p=o.position;if(!o.userData.k21&&!keep.has(o)&&p.x>45.5&&p.x<56.6&&p.z>27.6&&p.z<28.8)dropObj21(z,o);}}
 /* 2) binalara taşı */
 for(const b of KB21)for(const t of b.take){const it=findIt21(z,t[0]);if(!it)continue;const isNpc=/^npc|^selvi/.test(t[0]);const isStone=/^xs_/.test(t[0]);
  const o={dropOld:isStone,face:t[4]!=null?[t[4],t[5]]:null};if(t[3]==='chest'){o.carry=1.2;o.dropOld=false;}
  if(t[3]==='chest'){const C=z.group.children;for(const c of C){if(!c.userData.k21&&!keep.has(c)&&Math.hypot(c.position.x-it.x,c.position.z-it.z)<1.2){c.position.x=t[4];c.position.z=t[5];c.rotation.y=-Math.PI/2;if(!c.matrixAutoUpdate)c.updateMatrix();}}o.carry=0;}
  const rig=place21(z,it,t[1],t[2],o);if(isNpc&&rig&&!o.face){const k=b.keeper;if(k&&k.c)rig.yaw.rotation.y=Math.atan2(k.c[2]-t[1],k.c[3]-t[2]);}
  if(isStone)it.r=Math.max(it.r||1.6,1.6);}
 /* 3) kuyu çevresi */
 for(const[s,x,y] of RIM21){const it=findIt21(z,s);if(!it)continue;const carry=s==='tier'||s==='device'?1.6:0;place21(z,it,x,y,{carry:carry||0,dropOld:/^xs_|^wp$|Işınlanma/.test(s)||s.startsWith('npc3'),face:null});if(s==='wp'){it.label=tk21('Kül Kuyusu · Mahzene in','Ash Well · Descend');it.r=1.4;it.well21=1;z.wellEntry21=it;relabel21(z,x,y,tk21('Kül Kuyusu','Ash Well'),tk21('Mahzene in · kontrol noktaları','Descend · checkpoints'));}if(s==='xs_kuyu'){it.label=tk21('Derin Kuyu','Deep Well');relabel21(z,x,y,tk21('⛬ Derin Kuyu','⛬ Deep Well'),tk21('Sonsuz iniş','Endless descent'));}
  if(s==='portal'&&it.g){it.g.position.set(x,0,y);}}
 /* 4) binaların içinde/kuyunun üstünde kalan diğer etkileşimler dışarı */
 for(const it of z.inter){if(it.k21t)continue;if(inAny21(it.x,it.z,.3)||inHole21(it.x,it.z,1.8)){const p=outSpot21(z,it.x,it.z);place21(z,it,p.x,p.z,{dropOld:/^xs_/.test(it.kind)});it.k21t=0;it.k21o=1;}}
 /* 5) bina içindeki (bizim olmayan) statik nesneleri at; iskeletleri dışarı al (binekler ahıra) */
 const tb=KB21.find(b=>b.id==='talim');let mi=0;
 for(const a of z.anim){if(a.t!=='npc'||!a.r||!a.r.root||a.r.k21)continue;const p=a.r.root.position;if(p.x>45.5&&p.x<58&&p.z>33.2&&p.z<35.8&&a.r.kind==='beast'&&!a.r.k21m){const m=tb.mounts[mi++%tb.mounts.length];p.x=m[0];p.z=m[1];a.r.yaw.rotation.y=-Math.PI/2;a.r.k21m=1;continue;}
  if(a.r.k21m||a.r.k21keep)continue;const own=z.inter.some(it=>it.k21t&&Math.hypot(it.x-p.x,it.z-p.z)<.7);if(own)continue;if(inAny21(p.x,p.z,.2)||inHole21(p.x,p.z,1.8)){const q=outSpot21(z,p.x,p.z);p.x=q.x;p.z=q.z;}}
 if(full)for(let i=z.group.children.length-1;i>=0;i--){const o=z.group.children[i];if(o.userData.k21||keep.has(o))continue;const p=o.position;if(p.y<-1)continue;if(inAny21(p.x,p.z,-.05)||inHole21(p.x,p.z,1.8))dropObj21(z,o);}
 for(let i=z.lights.length-1;i>=0;i--){const l=z.lights[i];if(!l.k21&&(inAny21(l.x,l.z,0)||inHole21(l.x,l.z,1.5))&&!z.inter.some(it=>it.k21t&&Math.hypot(it.x-l.x,it.z-l.z)<1.7))z.lights.splice(i,1);}
 for(let i=z.emit.length-1;i>=0;i--){const e=z.emit[i];if(!e.k21&&(inAny21(e.x,e.z,0)||inHole21(e.x,e.z,1.5)))z.emit.splice(i,1);}
 for(let i=z.labels.length-1;i>=0;i--){const L=z.labels[i];if(L.k21)continue;if(inAny21(L.x,L.z,-.05)||inHole21(L.x,L.z,1.5)){if(L.el)L.el.remove();z.labels.splice(i,1);}}
 if(typeof NPCROLE10!=='undefined'){const db=KB21.find(b=>b.id==='demir'),sb=KB21.find(b=>b.id==='simya'),tt=KB21.find(b=>b.id==='talim');if(db)NPCROLE10.smith.face=db.keeper.st[0].slice(3,5);if(sb)NPCROLE10.alch.face=sb.keeper.st[0].slice(3,5);if(tt)NPCROLE10.stab.face=tt.keeper.st[0].slice(3,5);}}
/* Sabit yürüyüş hedefi güney sahanlığı; etkileşim tüm taş ağız boyunca. */
function wellNear21(x,z){const d=Math.hypot(x-K21.cx,z-K21.cz);return d>=K21.hole&&d<6.35;}
{const near=nearestInter;nearestInter=function(){const it=near.apply(this,arguments),w=Z===TOWN&&TOWN?.wellEntry21;
 if(!w||!P||P.dead||!wellNear21(P.x,P.z))return it===w?null:it;
 if(!it||it===w||Math.abs(Math.hypot(P.x-K21.cx,P.z-K21.cz)-4.75)<Math.hypot(P.x-it.x,P.z-it.z))return w;
 return it;};}
/* ---------- kur ---------- */
function build21(z){if(!z||z.k21)return;z.k21=1;z.start={x:30,z:32.8};const M=mats21();const S=new Bag21(),W=new Bag21(),Cl=new Bag21(),Gl=new Bag21(),Mt=new Bag21();K21.fade.length=0;
 for(const b of KB21){b.emit=[];const fS=new Bag21(),fR=new Bag21(),WB=new Bag21();b._fD=new Bag21();shell21(b,S,W,Cl,Gl,Mt,fS,fR,WB);const bm=bmat21(b);WB.build(bm.wall,z.group);
  /* zemin */const[x0,y0,x1,y1]=b.r;floor148(b,W);
  for(const f of b.furn)furn21(b,f,S,W,Cl,Gl,Mt);
  const mS=bm.wall.clone();mS.transparent=true;mS.opacity=1;const mR=bm.roof.clone();mR.transparent=true;mR.opacity=1;
  const ws=fS.build(mS,z.group),rf=fR.build(mR,z.group);const mD=M.cloth.clone();mD.transparent=true;mD.opacity=1;const dd=b._fD.build(mD,z.group);b._fD=null;K21.fade.push({b,ws,rf,mS,mR,dd,mD,o:1,ow:1});
  for(const l of b.lights)z.lights.push({x:l[0],y:l[1],z:l[2],c:l[3],i:l[4],r:l[5],fl:l[6],k21:1});z.lights.push({x:b.lamp[0],y:b.lamp[1],z:b.lamp[2],c:0xffb060,i:1,r:5,fl:1,k21:1});
  for(const e of b.emit)z.emit.push({x:e[0],y:e[1],z:e[2],k:e[3],a:0,c:e[3]==='flame'?[1,.45,.12]:undefined,k21:1});
  if(b.chim)z.emit.push({x:b.chim[0],y:WALLH21+(b.rh||3)*(b.id==='demir'?1.9:1.25)+.7,z:b.chim[1],k:'smoke',a:0,k21:1});
  const[ds,da,dc]=b.door;const dm=(da+dc+1)/2,KD=cor21(b);const lx=KD?KD.mx+KD.nx*1.8:ds==='s'||ds==='n'?dm:(ds==='e'?x1+1.6:x0-.6),lz=KD?KD.mz+KD.nz*1.8:ds==='s'?y1+1.8:ds==='n'?y0-.8:dm;
  z.labels.push({x:lx,y:4.8,z:lz,t:b.ic+' '+tk21(b.n,b.en),sub:tk21(b.sub,b.suben),k21:1});}
 well21(z,S,W,Mt,Gl);bunt21(Cl,Mt);
 /* meydan fenerleri: kuyu çevresinde simetrik geniş halka (devriye yolunun dışında) */
 for(let i=0;i<8;i++){const t=(i*45+22.5)*Math.PI/180,x=K21.cx+Math.cos(t)*9.6,y=K21.cz+Math.sin(t)*9.6;Mt.box(x,1.45,y,.12,2.9,.12,0x2a2622);/* açık kafes: eskiden dolu kutuydu, ışık içinde kapalı kalıyordu */Mt.box(x,2.73,y,.36,.06,.36,0x2a2622);Mt.box(x,3.17,y,.40,.07,.40,0x2a2622);for(const a of[-.16,.16])for(const b of[-.16,.16])Mt.box(x+a,2.95,y+b,.045,.42,.045,0x2a2622);Gl.box(x,2.94,y,.22,.32,.22,0xffc070);if(i%2===0)z.lights.push({x,y:2.9,z:y,c:0xffb060,i:1.4,r:8,fl:1,k21:1});}
 K21.st=S.build(M.stone,z.group);K21.wd=W.build(M.wood,z.group);K21.cl=Cl.build(M.cloth,z.group);K21.gl=Gl.build(M.glow,z.group);K21.mt=Mt.build(M.metal,z.group);
 /* tabelalar: tek mesh, atlas UV */
 {const sm=signTex21();const n=KB21.length,pos=[],uv=[],nor=[];KB21.forEach((b,i)=>{const s=b.sign;const hw=.48,hh=.48,y=2.55;const c=Math.cos(s.ry),sn=Math.sin(s.ry);
   const pts=[[-hw,-hh],[hw,-hh],[hw,hh],[-hw,hh]].map(([a,bb])=>[s.x+a*c,y+bb,s.z-a*sn]);const u0=i/n,u1=(i+1)/n;const U=[[u0,0],[u1,0],[u1,1],[u0,1]];
   for(const face of [1,-1]){const idx=face>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(const k of idx){pos.push(...pts[k]);uv.push(...U[k]);nor.push(sn*face,0,c*face);}}});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
  const m=new THREE.Mesh(G,sm);m.userData.k21=1;m.userData.dyn17=1;z.group.add(m);}
 /* hancı: yeni NPC */
 const hb=KB21[0].keeper;try{const r=buildRig({rig:'hum',col:hb.col,skin:hb.skin,eye:0x222222,pads:null,cloak:null,hood:null,wpn:null});r.root.position.set(hb.c[0],0,hb.c[1]);r.yaw.rotation.y=Math.atan2(hb.c[2]-hb.c[0],hb.c[3]-hb.c[1]);r.k21keep=1;z.group.add(r.root);z.anim.push({t:'npc',r});r.root.userData.k21=1;
  K21.inn=r;z.labels.push({x:hb.c[0],y:2.3,z:hb.c[1],t:tk21(hb.n,'Innkeeper Brann'),sub:tk21('Han','Inn'),k21:1,inn:1});}catch(e){console.warn('kale21 hancı',e);}}
/* ---------- NPC iş istasyonları ---------- */
const KS21={spd:0,act:null,hurt:0,T:0};
function keepers21(z){K21.keep.length=0;for(const b of KB21){const k=b.keeper;if(!k)continue;let r=null;if(k.npc){const it=z.inter.find(i=>i.kind==='npc'&&i.npc===k.npc);if(it)r=rigAt21(z,it.x,it.z,.8);}else r=K21.inn;
  if(!r)continue;r.k21keep=1;K21.keep.push({r,b,k,st:k.st,ci:0,mode:'work',t:R(1,3),tx:r.root.position.x,tz:r.root.position.z,ph:Math.random()*6,greet:0,act:null,ax:null,az:null});}}
function inside21(b,x,z){return inRect21(x,z,b,-.6);}
function keeperTick21(dt){if(Z!==TOWN||!K21.keep.length)return;for(const K of K21.keep){const r=K.r,p=r.root.position;if(r.role10)r.role10=null;K.ph+=dt;
 const pin=inside21(K.b,P.x,P.z),near=pin&&Math.hypot(P.x-K.k.c[0],P.z-K.k.c[1])<4.6;
 if(near&&K.mode!=='serve'&&K.mode!=='go'){K.mode='go';K.tx=K.k.c[0];K.tz=K.k.c[1];K.act=null;}
 else if(!near&&(K.mode==='serve'||K.mode==='go')){K.mode='walk';K.t=0;K.ax=null;const s=K.st[K.ci];K.tx=s[0];K.tz=s[1];K.act=null;}
 if(K.mode==='work'){K.t-=dt;if(K.t<=0){K.ci=(K.ci+1+(Math.random()<.35?1:0))%K.st.length;const s=K.st[K.ci];K.tx=s[0];K.tz=s[1];K.mode='walk';K.act=null;}}
 if(K.mode==='walk'||K.mode==='go'){const dx=K.tx-p.x,dz=K.tz-p.z,d=Math.hypot(dx,dz);if(d<.08){if(K.mode==='go'){K.mode='serve';if(K.greet<=0&&Math.hypot(P.x-p.x,P.z-p.z)<5){greet21(K);K.greet=25;}}else{K.mode='work';const s=K.st[K.ci];K.act=s[2];K.t=R(4,7);K.ax=s[3];K.az=s[4];}r.w21=0;}
  else{const st=Math.min(d,1.25*dt);p.x+=dx/d*st;p.z+=dz/d*st;r.w21=1.25;const ty=Math.atan2(dx,dz);r.yaw.rotation.y=lerpAng21(r.yaw.rotation.y,ty,Math.min(1,dt*8));}}
 else r.w21=0;
 if(K.mode==='serve'){const ty=Math.atan2(P.x-p.x,P.z-p.z);r.yaw.rotation.y=lerpAng21(r.yaw.rotation.y,ty,Math.min(1,dt*5));}
 else if(K.mode==='work'&&K.ax!=null){const ty=Math.atan2(K.ax-p.x,K.az-p.z);r.yaw.rotation.y=lerpAng21(r.yaw.rotation.y,ty,Math.min(1,dt*5));}
 if(K.greet>0)K.greet-=dt;
 /* etkileşim noktası NPC'nin tezgâhında kalır; etiketi NPC'yi izler */
 }}
function lerpAng21(a,b,k){let d=b-a;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return a+d*k;}
/* 1084 · her esnafın tek konuşma huyu: hancı her şeyi tencereden anlatır, demirci ölçü verir, simyacı sayarken kesilir,
   mühürcü tutanak tutar, çarşıcı her cümleyi bahse çevirir, seyis sana değil ata konuşur. Yeni satır eklerken huyu koru. */
const GREET21={han:['Mercimek var, dibi tutmadı. Bugün işler iyi demektir.','Panodaki işler dünkü çorba gibi: ısıtıp ısıtıp koyuyorlar.','Otur. Aç karna inen, tencereyi de beni de üzer.','Rengin suyunu çekmiş pilava dönmüş, otur biraz.'],
 demir:['Ağzı iki parmak körelmiş. Ver.','Üç vuruş, bir su. Fazlasını isteyen şehre gitsin.','Kömür yarım çuval, lafım ondan da az.','Bir tırnak eğri. Sen görmezsin, ben görürüm.'],
 simya:['Dokuz, on, on bi… Neyse, buyur. Baştan sayarım.','Dört damla, beş… sen mi geldin? Altı.','Elini çek, kırka kadar… kaçta kalmıştım?','İki ölçü yosun, üç… Kokuya bakma, üç.'],
 muhur:['Kayda geçsin: ayakta geldi.','Yazıyorum. Saat belirsiz, yüzü solgun.','Adın defterde duruyor. Üstü çizilmemiş, iyi.','Ayna hakkında soru soruldu, cevap verilmedi. İmza.'],
 carsi:['İki altınına bahse girerim, eli boş çıkmazsın.','Üçe bir veriyorum, yarın yine yağar.','Kale Ustası seni sordu. Yazı gelirse söylerim ne dediğini.','Kaybeden çay ısmarlar. Ben hiç ısmarlamadım.'],
 talim:['Dur kızım, dur. Yabancı değil bu. Galiba.','Bak, sana elma getirmemiş. Unutma bunu.','Kuklaya vursun da görelim, değil mi oğlum?','Kulağını dikti. Seni sevmiş, ben karışmam.']};
const GREEN21={han:['Lentils today, not even burnt. So business is good.','Those jobs on the board are like yesterday\'s soup: reheated, again.','Sit. Going down hungry insults the pot and me.','You look like rice that boiled dry. Sit a while.'],
 demir:['Edge is two fingers dull. Hand it over.','Three strikes, one quench. Want more, go to the city.','Half a sack of coal, and fewer words than that.','It is a nail\'s width off. You won\'t see it. I do.'],
 simya:['Nine, ten, elev… Never mind, come in. I\'ll start over.','Four drops, five… oh, you. Six.','Hands off, up to forty… where was I?','Two parts moss, three… Ignore the smell. Three.'],
 muhur:['Let it be recorded: arrived standing.','Noted. Hour unclear, face pale.','Your name is in the book. Not struck out. Good.','A question was asked about the mirror. No answer given. Signed.'],
 carsi:['Two gold says you won\'t leave empty-handed.','Three to one it rains again tomorrow.','The Keepmaster asked for you. Heads, I tell you what he said.','Loser buys the tea. I have never bought the tea.'],
 talim:['Easy, girl, easy. Not a stranger, this one. I think.','Look, no apple for you. Remember that.','Let\'s watch them hit the dummy, eh, boy?','Ears are up. She likes you. Not my doing.']};
function greet21(K){try{const L=(KEN21?GREEN21:GREET21)[K.b.id];if(!L)return;if(typeof TL10==='undefined')return;if(!TL10.bark){const d=document.createElement('div');d.id='bark10';document.body.appendChild(d);TL10.bark=d;}
 TL10.bark.textContent=L[Math.floor(Math.random()*L.length)];TL10.bark.style.display='block';TL10.barkO={x:K.r.root.position.x,z:K.r.root.position.z,root:K.r.root};TL10.barkT=3.4;TL10.barkCd=8;
 if(typeof tlSfx10==='function')tlSfx10(320,.08,'triangle',.05,K.r.root.position.x,K.r.root.position.z);}catch(_){}}
/* kol hareketleri: animRig'in en dışında, yalnız bekçi NPC'ler */
{const _ar=animRig;animRig=function(r,dt,s){if(r&&r.w21&&s){KS21.spd=r.w21;KS21.T=s.T;KS21.act=null;KS21.hurt=0;s=KS21;return _ar.call(this,r,dt,s);}const out=_ar.apply(this,arguments);
 if(!r||!r.k21keep||Z!==TOWN||!dt)return out;const K=K21.keep.find(k=>k.r===r);if(!K||!r.armR)return out;const t=K.ph,a=K.mode==='work'?K.act:null;
 try{switch(a){
  case'hammer':{const c=(t*1.6)%1;const sw=c<.55?-2.5+c/.55*.4:(c<.68?-2.1+(c-.55)/.13*1.9:-.2-(c-.68)/.32*2.3);r.armR.rotation.x=sw;r.armL.rotation.x=-.6;if(c>=.66&&K.lc<.66)strike21(K);K.lc=c;break;}
  case'bellows':r.armL.rotation.x=r.armR.rotation.x=-1.0+Math.sin(t*3)*.35;break;
  case'quench':r.armR.rotation.x=-.9+Math.sin(t*1.2)*.1;r.armL.rotation.x=-.5;break;
  case'stir':r.armR.rotation.x=-1.1;r.armR.rotation.z=Math.sin(t*2.4)*.35;r.armL.rotation.x=-.5;break;
  case'shelf':case'read':r.armL.rotation.x=r.armR.rotation.x=-.95+Math.sin(t*.8)*.06;if(r.head)r.head.rotation.x=.22;break;
  case'cast':r.armL.rotation.x=r.armR.rotation.x=-2.5+Math.sin(t*2)*.12;r.armL.rotation.z=.3;r.armR.rotation.z=-.3;break;
  case'count':r.armR.rotation.x=-1.15+Math.abs(Math.sin(t*4))*.35;r.armL.rotation.x=-.8;break;
  case'spin':r.armR.rotation.x=-2.0;r.armR.rotation.z=Math.sin(t*3)*.55;break;
  case'groom':r.armR.rotation.x=-1.25;r.armR.rotation.z=Math.sin(t*2.2)*.45;r.armL.rotation.x=-.4;break;
  case'wipe':r.armR.rotation.x=-1.0;r.armR.rotation.z=Math.sin(t*3.4)*.35;break;
  case'pour':r.armR.rotation.x=-1.4+Math.sin(t*.6)*.1;r.armL.rotation.x=-1.0;break;
  case'work':r.armR.rotation.x=-1.0+Math.sin(t*5)*.25;r.armL.rotation.x=-.8+Math.sin(t*5+1)*.15;break;
  default:if(K.mode==='serve'&&r.head){r.head.rotation.x=Math.sin(t*2)*.04;}}}catch(_){}return out;};}
function strike21(K){const s=K.st[K.ci];if(!s)return;const x=s[3],z=s[4];if(Math.hypot(P.x-x,P.z-z)>14)return;try{sparks(x,.95,z,[[1,.75,.35],[1,.5,.2]],LOW?4:8,3,.35,.06);if(typeof tlSfx10==='function')tlSfx10(1250,.06,'square',.05,x,z);}catch(_){}}
/* ---------- çatı kesme ---------- */
function fadeTick21(dt){if(Z!==TOWN)return;twFade21(dt);for(const F of K21.fade){const b=F.b,[x0,y0,x1,y1]=b.r;const ins=inRect21(P.x,P.z,b,-.3)||K21.cinIn===b.id;const behind=!ins&&P.x>x0-1&&P.x<x1+2&&P.z<y0+.5&&P.z>y0-3.5;
 const tR=ins?0:behind?.3:1,tW=ins?.14:1;const k=Math.min(1,dt*6);F.o+=(tR-F.o)*k;F.ow+=(tW-F.ow)*k;
 if(F.rf){F.mR.opacity=F.o;F.rf.visible=F.o>.03;F.mR.depthWrite=F.o>.95;}if(F.ws){F.mS.opacity=F.ow;F.mS.depthWrite=F.ow>.95;}if(F.dd){F.mD.opacity=F.ow;F.mD.depthWrite=F.ow>.95;F.dd.visible=F.ow>.2;}}}
/* kuyu kulesi: kamera ile oyuncu arasına girince .3 opaklığa solar */
function twFade21(dt){const T=K21.tw;if(!T||!T.mat)return;let t=1;if(!K21.desc&&!K21.arr)try{
 /* ekran uzayı: oyuncunun ekrandaki noktası kulenin ekran izdüşümünün içindeyse ve kule kameraya oyuncudan yakınsa sol */
 const c=camera.position,dw=Math.hypot(K21.cx-c.x,K21.cz-c.z),dp=Math.hypot(P.x-c.x,P.z-c.z);
 if(dw<dp-1.5){const p=toScreen(P.x,1,P.z),b=toScreen(K21.cx,0,K21.cz),h=toScreen(K21.cx,12,K21.cz),e=toScreen(K21.cx+4.6,5,K21.cz);
  const rx=Math.abs(e[0]-b[0])+18,top=Math.min(h[1],b[1])-10,bot=Math.max(h[1],b[1])+rx*.35;
  if(p[0]>Math.min(b[0],h[0])-rx&&p[0]<Math.max(b[0],h[0])+rx&&p[1]>top&&p[1]<bot)t=0;}}catch(e){}
 T.o+=(t-T.o)*Math.min(1,dt*7);const o=T.o,dw2=o>.95;T.mat.opacity=o;T.mat.depthWrite=dw2;T.mat.visible=o>.2;if(T.wh)T.wh.visible=o>.2;
 if(T.wm){T.wm.opacity=o;T.wm.depthWrite=dw2;}if(T.cm){const oc=Math.max(o,.55);T.cm.opacity=oc;T.cm.depthWrite=oc>.95;}}
/* ---------- kafes asansör: iniş ve çıkış ---------- */
function fadeEl21(){let d=document.getElementById('k21fade');if(!d){d=document.createElement('div');d.id='k21fade';document.body.appendChild(d);}return d;}
{const _ef=enterFloor;enterFloor=function(f,seed){if(K21.go||!K21.cinOn||SET.k21cin===false||Z!==TOWN||!K21.cage||MODE!=='play'||Math.hypot(P.x-K21.cx,P.z-K21.cz)>11||P.dead)return _ef.apply(this,arguments);
 const args=arguments,self=this;K21.desc={t:0,dur:.75,run:()=>{K21.go=1;try{_ef.apply(self,args);}finally{K21.go=0;}}};try{closePanel&&closePanel();}catch(_){}
 P.x=K21.cx;P.z=K21.cz+.1;try{sfx('door');}catch(_){}try{shake(.12);}catch(_){}const d=fadeEl21();d.className='on';d.style.opacity='0';};}
{const _bt=buildTown;buildTown=function(){const r=_bt.apply(this,arguments);try{if(TOWN&&K21.on){build21(TOWN);relocate21(TOWN,true);K21.full=4;K21.pass=6;K21.pt=0;}}catch(e){console.warn('kale21 bt',e);}return r;};}
{const _sz=switchZone;switchZone=function(z,pos){const prev=Z;const r=_sz.apply(this,arguments);try{if(z===TOWN){relocPass21(z);if(prev&&prev!==TOWN&&K21.cage&&!NET.on){K21.arr={t:0,dur:.7};P.x=K21.cx;P.z=K21.cz+.1;}else{K21.arr=null;}}}catch(e){console.warn('kale21 sz',e);}return r;};}
function relocPass21(z){if(!K21.on)return;try{const fresh=!z.k21;build21(z);relocate21(z,fresh);if(fresh)K21.full=4;if(!K21.keep.length||K21.kz!==z.id){keepers21(z);K21.kz=z.id;}}catch(e){console.warn('kale21',e);}K21.pass=3;K21.pt=0;}
function cageTick21(dt){if(Z!==TOWN){if(K21.desc){K21.desc=null;}return;}const cg=K21.cage;if(!cg)return;
 if(K21.desc){const D=K21.desc;D.t+=dt;const k=Math.min(1,D.t/D.dur),e=k*k*(3-2*k);cg.position.y=-e*9.5;K21.wheel.rotation.x-=dt*(2.5+e*7);P.x=K21.cx;P.z=K21.cz+.1;
  if(Math.floor(D.t*5)!==Math.floor((D.t-dt)*5)){try{if(typeof tlSfx10==='function')tlSfx10(140+Math.random()*40,.09,'sawtooth',.06,K21.cx,K21.cz);}catch(_){}}
  const d=fadeEl21();d.style.opacity=String(Math.max(0,(k-.45)/.55));if(D.t>=D.dur){K21.desc=null;cg.position.y=0;if(P.rig)P.rig.root.position.y=0;const fn=D.run;try{fn();}catch(e){console.warn(e);}d.style.transition='opacity .45s';d.style.opacity='0';setTimeout(()=>{d.style.transition='';d.className='';},500);}}
 else if(K21.arr){const A=K21.arr;A.t+=dt;const k=Math.min(1,A.t/A.dur),e=1-(1-k)*(1-k);cg.position.y=-(1-e)*6;K21.wheel.rotation.x+=dt*4*(1-k);if(A.t<dt*2){P.x=K21.cx;P.z=K21.cz+.1;}
  if(k>=1){K21.arr=null;cg.position.y=0;P.x=30;P.z=32.8;if(P.rig)P.rig.root.position.y=0;}}
 else{cg.position.y=Math.sin(performance.now()/1400)*.04;}
 if(K21.chain){const h=11.4-(cg.position.y+6.1);K21.chain.scale.y=Math.max(.1,h);K21.chain.position.y=cg.position.y+6.1+h/2;}}
/* oyuncunun iskeletini kafesle birlikte indir/çıkar: çizimden hemen önce */
{const _rn=render;render=function(){if(Z===TOWN&&K21.cage&&(K21.desc||K21.arr)&&P.rig)P.rig.root.position.y=K21.cage.position.y+.12;return _rn.apply(this,arguments);};}
/* atlatma: iniş sırasında dokun/tuş → hızlandır */
addEventListener('pointerdown',()=>{if(K21.desc&&K21.desc.t>.15)K21.desc.t=Math.max(K21.desc.t,K21.desc.dur-.1);},{passive:true});
addEventListener('keydown',()=>{if(K21.desc&&K21.desc.t>.15)K21.desc.t=Math.max(K21.desc.t,K21.desc.dur-.1);});
XTICK.push(dt=>{if(!K21.on||MODE!=='play')return;if(Z===TOWN){if(!Z.k21)relocPass21(Z);K21.pt+=dt;if(K21.pt>(K21.pass>0?1:2.5)&&nobet1084()){K21.pt=0;if(K21.pass>0)K21.pass--;const full=K21.full>0;if(full)K21.full--;try{relocate21(Z,full);}catch(_){}}
 fadeTick21(dt);keeperTick21(dt);cageTick21(dt);if(K21.ember)K21.ember.material.opacity=.7+Math.sin(performance.now()/300)*.15;}
 else if(K21.desc)K21.desc=null;});
/* ---------- açılışta kurulmuş kaleyi yerinde dönüştür (kale 10_main açılışında, bu modülden önce kurulur; town3'ün w6Rebuild kalıbı) ---------- */
function k21Rebuild(){const z=TOWN;if(!z||z.k21rb||!K21.on)return;z.k21rb=1;const W=z.W,g=z.grid;
 /* eski çekirdek evler: ızgarayı boşalt, görseli ve ışığını kaldır */
 for(const hs of z.houses.filter(h=>!h.n3)){for(let i=hs.x;i<hs.x+hs.w;i++)for(let j=hs.y;j<hs.y+hs.h;j++){const c=j*W+i;g[c]=0;z.bld.delete(c);}
  const cx=hs.x+hs.w/2,cz=hs.y+hs.h/2;for(const o of z.group.children.slice())if(o.isGroup&&Math.abs(o.position.x-cx)<.01&&Math.abs(o.position.z-cz)<.01&&o.position.y===0)z.group.remove(o);
  z.lights=z.lights.filter(l=>!(Math.abs(l.x-cx)<.01&&Math.abs(l.z-(hs.y+hs.h+.6))<.01));}
 z.houses=z.houses.filter(h=>h.n3);HOUSES.splice(0);
 carve21(z);
 const A=actMats('town');const mats=new Set([].concat(A.floor||[],A.wall,A.cap).filter(Boolean));
 for(const o of z.group.children.slice())if(o.isInstancedMesh&&mats.has(o.material))z.group.remove(o);
 buildTiles(z);build21(z);relocate21(z,true);K21.full=4;K21.pass=6;K21.pt=0;}
try{k21Rebuild();}catch(e){console.warn('kale21 rebuild',e);}
/* ---------- deniz: kanal doğu surundan açık denize çıkar (giriş gemisi buradan gelir). 2 çizim çağrısı, ışık yok ---------- */
function sea21(z){if(!z||z.sea21||z.W<100)return;z.sea21=1;const m=new THREE.MeshStandardMaterial({color:0x0b1a1e,roughness:.06,metalness:.65,transparent:true,opacity:.9});
 const ch=new THREE.Mesh(new THREE.PlaneGeometry(8,3.8),m);ch.rotation.x=-Math.PI/2;ch.position.set(101,.02,84.5);ch.userData.k21=1;z.group.add(ch);
 const sea=new THREE.Mesh(new THREE.PlaneGeometry(110,150),m);sea.rotation.x=-Math.PI/2;sea.position.set(158,-.04,70);sea.userData.k21=1;z.group.add(sea);
 /* sur kesiğine iki taş ayak (rıhtım ağzı) */const B=new Bag21();for(const y of[82.4,86.6])B.box(101.8,.6,y,3.4,1.2,.55,0x7a7068);B.build(mats21().stone,z.group);}
/* ---------- dış mahalle evleri: tüm 17 ev (+%50 büyük, kademeli taş temelli, kuyuya (30,26) dönük) tek 3 birleşik Bag21 mesh'e toplanır (~125 çizim çağrısı kazancı) ---------- */
const HROOF21=[0x5a3e34,0x4a4a50,0x5a4c36,0x4e3a40];
function houseRoofs21(z){if(!z||z.hr21)return;z.hr21=1;const M=mats21(),S=new Bag21(),W=new Bag21(),G=new Bag21();let i=0;
 for(const o of z.group.children.slice())if(o.userData&&o.userData.n3h)z.group.remove(o);
 for(const hs of z.houses){if(!hs.n3)continue;const cx=hs.cx!=null?hs.cx:hs.x+hs.w/2,cz=hs.cz!=null?hs.cz:hs.y+hs.h/2,ry=hs.ry!=null?hs.ry:Math.atan2(K21.cx-cx,K21.cz-cz);
  const sn=Math.sin(ry),cs=Math.cos(ry),w=hs.w,d=hs.h,hh=3.5+(i%3)*.45,rc=HROOF21[i%HROOF21.length],sc=0xa89e92;
  const wp=(lx,ly,lz)=>[cx+lx*cs+lz*sn,ly,cz-lx*sn+lz*cs];
  /* kademeli taş temel + giriş basamağı (binayla birlikte kuyuya dönük) */
  let p=wp(0,.14,0);S.add(G21.box,p[0],p[1],p[2],w+1.1,.28,d+1.1,0x645c54,0,ry,0);
  p=wp(0,.42,0);S.add(G21.box,p[0],p[1],p[2],w+.6,.32,d+.6,0x787068,0,ry,0);
  p=wp(0,.18,d/2+.65);S.add(G21.box,p[0],p[1],p[2],2.4,.36,.95,0x7a7068,0,ry,0);
  /* ana duvar kütlesi + köşe ahşap dikmeleri + saçak kuşağı */
  p=wp(0,.56+hh/2,0);S.add(G21.box,p[0],p[1],p[2],w-.15,hh,d-.15,sc,0,ry,0);
  p=wp(0,.56+hh+.08,0);W.add(G21.box,p[0],p[1],p[2],w+.35,.22,d+.35,0x4a3424,0,ry,0);
  for(const sx of[-w/2+.05,w/2-.05])for(const sz of[-d/2+.05,d/2-.05]){p=wp(sx,.56+hh/2,sz);W.add(G21.box,p[0],p[1],p[2],.32,hh+.08,.32,0x4a3424,0,ry,0);}
  /* ön yüz kapı (kuyuya bakar) + iki sıcak pencere */
  p=wp(0,.56+1.1,d/2-.02);W.add(G21.box,p[0],p[1],p[2],1.25,2.2,.14,0x3a2414,0,ry,0);
  for(const kx of[-1,1]){p=wp(kx*Math.min(w/2-1.15,2.5),.56+2.25,d/2-.02);G.add(G21.box,p[0],p[1],p[2],.7,.85,.08,0xffb860,0,ry,0);
   p=wp(kx*Math.min(w/2-1.15,2.5),.56+1.78,d/2+.06);W.add(G21.box,p[0],p[1],p[2],.9,.1,.18,0x4a3424,0,ry,0);}
  /* düzgün beşik çatı (mahya X boyunca, kuyuya dönük yamaç) */
  const ov=.45,half=d/2+ov,rh=half*.56,L=Math.hypot(half,rh)+.08,a=Math.atan2(rh,half),y0=.56+hh+.18;
  p=wp(0,y0+rh/2,-half/2);addYX21(W,G21.box,p[0],p[1],p[2],w+ov*2,.18,L,rc,-a,ry);
  p=wp(0,y0+rh/2,half/2);addYX21(W,G21.box,p[0],p[1],p[2],w+ov*2,.18,L,rc,a,ry);
  p=wp(0,y0+rh+.05,0);W.add(G21.box,p[0],p[1],p[2],w+ov*2+.12,.22,.26,dim21(rc,.7),0,ry,0);
  for(const gx of[-w/2+.22,w/2-.22]){p=wp(gx,y0-.02,0);S.add(G21.tri,p[0],p[1],p[2],(half-ov)*2,rh*(half-ov)/half,.32,dim21(sc,.78),0,ry+Math.PI/2,0);}
  if(i%2===0){p=wp(w*.24,y0+rh*.7,-d*.15);S.add(G21.box,p[0],p[1],p[2],.7,rh*1.3,.7,0x6a625c,0,ry,0);}
  i++;}
 S.build(M.stone,z.group);W.build(M.wood,z.group);G.build(M.glow,z.group);}
/* ---------- minimap: bina içleri renk koduyla hafif boyanır ---------- */
/* Emre 2026-12-10: minimapte bina tabanı, binanın kendisi gibi kuyuya bakan köşesi pahlı çizilir */
function poly21(b,ins,ox,oy,s){const[x0,y0,x1,y1]=b.r,X0=x0+ins,Z0=y0+ins,X1=x1+1-ins,Z1=y1+1-ins,K=cor21(b);const pt=[[X0,Z0],[X1,Z0],[X1,Z1],[X0,Z1]];
 mmc.beginPath();if(!K){pt.forEach((p,i)=>i?mmc.lineTo(ox+p[0]*s,oy+p[1]*s):mmc.moveTo(ox+p[0]*s,oy+p[1]*s));mmc.closePath();return;}
 const CX=K.sx>0?X1:X0,CZ=K.sz>0?Z1:Z0,c=K.m+.5-ins*.4;let f=1;for(const p of pt){if(p[0]===CX&&p[1]===CZ){const a=[CX,CZ-K.sz*c],q=[CX-K.sx*c,CZ];
   for(const r of(p[0]===X1&&p[1]===Z0)||(p[0]===X0&&p[1]===Z1)?[q,a]:[a,q]){f?mmc.moveTo(ox+r[0]*s,oy+r[1]*s):mmc.lineTo(ox+r[0]*s,oy+r[1]*s);f=0;}}
  else{f?mmc.moveTo(ox+p[0]*s,oy+p[1]*s):mmc.lineTo(ox+p[0]*s,oy+p[1]*s);f=0;}}mmc.closePath();}
{const _dm=drawMap;drawMap=function(){const r=_dm.apply(this,arguments);try{if(!K21.on||Z!==TOWN||!Z.k21||typeof mmc==='undefined')return r;
  const s=Math.min(200/30,4.2)*(cam.zoom>1.1?.8:1),ox=100-P.x*s,oy=100-P.z*s;mmc.save();
  /* renk kodu %60 opaklıkla (dolgu dizgesi bina başına bir kez kurulur) */
  for(const b of KB21){const[x0,y0,x1,y1]=b.r;if(b.mm60==null){C21.setHex(b.col);b.mm60=`rgba(${C21.r*255|0},${C21.g*255|0},${C21.b*255|0},.6)`;}mmc.fillStyle=b.mm60;
   poly21(b,1,ox,oy,s);mmc.fill();}
  for(const b of KB21){const[x0,y0,x1,y1]=b.r;C21.setHex(b.col);mmc.strokeStyle=`rgba(${C21.r*255|0},${C21.g*255|0},${C21.b*255|0},.85)`;mmc.lineWidth=1.2;poly21(b,0,ox,oy,s);mmc.stroke();}
  mmc.restore();}catch(_){}return r;};}
try{if(TOWN&&TOWN.k21rb){sea21(TOWN);houseRoofs21(TOWN);}}catch(e){console.warn('kale21 sea/roof',e);}
