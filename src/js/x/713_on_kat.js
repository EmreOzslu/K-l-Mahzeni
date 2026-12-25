/* 713 · V9-B04 · On kat elle: birinci bölümün 5, 10, 15 … 50. katları. Her katın planı elle yazıldı, her katta tek unutulmaz sahne var.
   Temel üretici yerine yalnız plan elle kazılır; süs, düşman, sandık ve kapı akışı ortak boruda kalır (Kat Lordu, Bölüm Muhafızı ve patron aynen çalışır).
   Diyar yasası (712) bu katlarda da geçerli: sahneler yasaya göre seçildi. Yeni dinamik ışık yok. Kapatma: ?c713=0 */
const KAT713=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(713);
 /* oda: [anahtar, ad, ad(en), x, y, w, h, daire] · yol: [nereden, nereye, en, önce yatay] · çukur: {k:tür w su, v boşluk, l lav; r:[x,y,w,h] | c:[cx,cy,dış,iç]} · köprü: [x1,y1,x2,y2,en] */
 const F={
 5:{n:['Batık Çan Kulesi','The Sunken Belfry'],W:74,H:88,
  rooms:[['a','Kıyı','The Shore',30,75,13,9],['b','Islak Galeri','Wet Gallery',8,60,19,10],['c','Ambar','Storehouse',46,60,19,10],['t','Çan Kulesi','The Belfry',22,29,29,29,1],['d','Zangoç Odası',"Ringer's Room",4,37,12,12],['e','Kuru Kilise','Dry Chapel',57,37,12,13],['k','Kule Dibi','Tower Foot',28,5,17,17,1]],
  yol:[['a','b',3],['a','c',3],['b',[27,52],3,1],['c',[45,52],3,1],['b','d',3],['d',[24,43],3,1],['c','e',3],['e',[48,43],3,1],[[36,31],'k',3]],
  cukur:[{k:'w',c:[36.5,43.5,11,5]}],kopru:[[35,53,35,48,3],[35,38,35,31,3]],sutun:[[28,37],[44,37],[28,50],[44,50],[12,64],[17,64],[22,64],[50,64],[55,64],[60,64]]},
 10:{n:['Asılı Köprü','The Hanging Bridge'],W:80,H:88,
  rooms:[['a','Kopuk İskele','Broken Pier',34,75,13,9],['b','Kök Mağarası','Root Hollow',10,62,16,12,1],['c','Bekçi Kulübesi','Watch Hut',56,62,14,11],['u','Uçurum','The Chasm',18,32,45,26],['d','Dolambaç','The Long Way',3,34,10,24],['e','Mantar Rafı','Fungus Shelf',68,34,9,22],['g','Karşı Yaka','Far Bank',28,24,25,9],['k','Köprü Başı','Bridgehead',31,4,18,17,1]],
  yol:[['a','b',3],['a','c',3],['b','d',3],['d',[30,28],3],['c','e',3],['e',[50,28],3],['a',[40,57],3],['g','k',4]],
  cukur:[{k:'v',r:[20,34,41,22]}],kopru:[[39,56,39,33,3]],sutun:[[32,28],[48,28]]},
 15:{n:['Donmuş Pazar','The Frozen Market'],W:78,H:86,
  rooms:[['a','Kervan Kapısı','Caravan Gate',33,73,13,9],['p','Pazar Yeri','Market Square',18,36,42,31],['b','Tuzcu Arastası',"Salters' Row",3,50,12,16],['c','Kürkçüler',"Furriers' Row",64,50,11,16],['d','Balık Hali','Fish Hall',4,24,18,14],['e','Buzhane','Ice House',56,24,18,14],['k','Vergi Avlusu','Tax Court',30,5,18,18,1]],
  yol:[['a','p',4],['b',[20,56],3,1],['c',[58,56],3,1],['d',[22,40],3,1],['e',[57,40],3,1],['p','k',4]],
  cukur:[{k:'w',c:[39,51,3.4,0]}],kopru:[],sutun:[[24,42],[53,42],[24,60],[53,60]]},
 20:{n:['Cüruf Dökümhanesi','The Slag Foundry'],W:78,H:88,
  rooms:[['a','Kömür Deposu','Coal Store',5,74,14,10],['b','Kalıp Odası','Mould Room',30,70,18,13],['f','Döküm Salonu','Casting Hall',14,34,50,27],['c','Zincir Odası','Chain Room',58,68,14,13],['d','Usta Odası',"Master's Room",4,18,15,13],['e','Külçe Rafı','Ingot Racks',59,18,15,13],['k','Büyük Örs','The Great Anvil',30,6,18,18,1]],
  yol:[['a','b',3,1],['b','c',3,1],['b','f',4],['c',[62,58],3],['a',[16,58],3],['f','d',3],['f','e',3],['f','k',4],['d','k',3,1],['e','k',3,1]],
  cukur:[{k:'l',r:[15,46,49,3]}],kopru:[[24,45,24,49,4],[38,45,38,49,4],[52,45,52,49,4]],sutun:[[20,38],[32,38],[45,38],[57,38],[20,56],[32,56],[45,56],[57,56]]},
 25:{n:['Sessiz Gözlemevi','The Silent Observatory'],W:80,H:86,
  rooms:[['a','Merdiven Ağzı','Stair Mouth',34,74,12,9],['b','Harita Odası','Chart Room',8,60,17,13],['c','Mercek Atölyesi',"Lens Maker's",55,60,17,13],['o','Kubbe','The Dome',21,26,38,38,1],['d','Uyku Koğuşu','Sleeping Ward',3,30,13,18],['e','Sayım Odası','Counting Room',64,30,13,18],['k','Kör Göz','The Blind Eye',30,4,20,20,1]],
  yol:[['a',[39,62],3],['a','b',3],['a','c',3],['b','d',3],['c','e',3],['d',[23,45],3,1],['e',[56,45],3,1],['o','k',4]],
  cukur:[{k:'v',c:[40,45,4.2,0]}],kopru:[],sutun:[[32,37],[47,37],[32,52],[47,52],[27,45],[52,45],[39,33],[39,56]]},
 30:{n:['Kemik Arşivi','The Bone Archive'],W:78,H:88,
  rooms:[['a','Kayıt Kapısı','Registry Gate',32,75,14,9],['b','Doğumlar','Births',5,56,20,14],['c','Ölümler','Deaths',53,56,20,14],['h','Raf Koridoru','The Stacks',28,38,22,32],['d','Borçlar','Debts',5,34,18,14],['e','Yeminler','Oaths',55,34,18,14],['v','Kilitli Bölme','Sealed Vault',4,8,18,14],['k','Okuma Salonu','Reading Hall',30,8,18,18,1]],
  yol:[['a','h',4],['b',[29,62],3,1],['c',[48,62],3,1],['b','d',3],['c','e',3],['d',[29,42],3,1],['e',[48,42],3,1],['h','k',4],['v',[32,16],3,1]],
  cukur:[],kopru:[],kapi:[25,14,1,3],sutun:[[31,42],[31,46],[31,50],[31,54],[31,58],[31,62],[46,42],[46,46],[46,50],[46,54],[46,58],[46,62]]},
 35:{n:['Cam Sera','The Glasshouse'],W:78,H:88,
  rooms:[['a','Bahçıvan Kapısı',"Gardener's Gate",32,75,14,9],['s','Büyük Sera','The Great House',20,34,38,33],['b','Fidelik','Nursery',3,56,13,15],['c','Alet Odası','Tool Shed',62,56,13,15],['d','Kompost Çukuru','Compost Pit',3,30,13,15],['e','Arı Kovanları','The Hives',62,30,13,15],['k','Kök Tahtı','The Root Seat',29,5,20,20,1]],
  yol:[['a','s',4],['b',[21,60],3,1],['c',[56,60],3,1],['b','d',3],['c','e',3],['d',[31,12],3],['e',[46,12],3],['s','k',4]],
  cukur:[{k:'w',r:[30,56,18,4]}],kopru:[[37,55,37,60,4]],diken:[36,27,6,3],sutun:[[26,40],[51,40],[26,62],[51,62]]},
 40:{n:['Buz Tutmuş Gemi','The Ice-Locked Ship'],W:80,H:88,
  rooms:[['a','Kıyı Kampı','Shore Camp',34,75,13,9],['g','Buz Ovası','The Ice Plain',12,32,56,34],['b','Fok Mağarası',"Seal Cave",3,66,15,13,1],['c','Kırık Filika','Broken Skiff',62,66,15,13],['d','Balina Kemiği','Whale Bones',3,14,18,14],['e','Kaptan Mezarı',"Captain's Grave",59,14,18,14],['k','Buz Kapısı','The Ice Gate',31,5,19,19,1]],
  yol:[['a','g',5],['b',[14,60],3],['c',[66,60],3],['d',[16,34],3],['e',[64,34],3],['g','k',5],['d','k',3,1],['e','k',3,1]],
  cukur:[{k:'w',c:[19,39,3,0]},{k:'w',c:[61,58,3.4,0]}],kopru:[],sutun:[]},
 45:{n:['Körük Tapınağı','Temple of the Bellows'],W:78,H:88,
  rooms:[['a','Kuyu Eşiği','Well Step',32,75,14,9],['b','Nefes Odası','Breath Room',5,58,17,14],['c','Is Odası','Soot Room',56,58,17,14],['f','Körük Salonu','Bellows Hall',22,32,34,34],['d','Rahip Hücreleri',"Priests' Cells",4,30,12,18],['e','Adak Odası','Offering Room',62,30,12,18],['k','Ocak Ağzı','The Furnace Mouth',29,5,20,20,1]],
  yol:[['a','f',4],['b',[23,62],3,1],['c',[54,62],3,1],['b','d',3],['c','e',3],['d',[31,14],3],['e',[46,14],3],['f','k',4]],
  cukur:[],kopru:[],sutun:[[24,40],[53,40],[24,57],[53,57]]},
 50:{n:['Sönmüş Taht','The Unlit Throne'],W:80,H:104,
  rooms:[['a','Son Eşik','The Last Step',34,91,12,9],['y','Mumlar Yolu','The Candle Walk',32,46,16,42],['b','Unutulanlar','The Forgotten',6,66,18,16],['c','Yeminliler','The Sworn',56,66,18,16],['d','Silahsızlar','The Disarmed',6,46,18,14],['e','Sonuncular','The Last Ones',56,46,18,14],['k','Taht Çanağı','The Throne Bowl',23,5,34,34,1]],
  yol:[['a','y',5],['b',[33,73],3,1],['c',[46,73],3,1],['d',[33,52],3,1],['e',[46,52],3,1],['y','k',5]],
  cukur:[],kopru:[],sutun:[[34,82],[45,82],[34,70],[45,70],[34,58],[45,58],[34,49],[45,49],[30,14],[49,14],[30,29],[49,29]]}};
 const el=z=>!!(D.ek&&D.ek.uygun(z))||!!(AK&&z&&z.kind==='dungeon'&&F[z.floor]&&!z.hand557&&!z.prolog10&&!z.train&&!z.kuyu&&!z.pvp&&!z.rift&&!z.world&&!z.sea&&!z.heart);
 const D={want:0};
 function gen(z){if(D.ek&&D.ek.uygun(z)){D.ek.gen(z);return;}const f=F[z.floor],W=f.W,H=f.H,g=new Uint8Array(W*H).fill(1);z.W=W;z.H=H;z.grid=g;z.pil=new Set();
  const set=(x,y,v)=>{if(x>1&&y>1&&x<W-2&&y<H-2)g[y*W+x]=v;};
  const rooms=f.rooms.map(([k,n,en,x,y,w,h,c])=>({k713:k,n:T(n,en),x,y,w,h,circ:!!c,cx:Math.floor(x+w/2),cy:Math.floor(y+h/2)}));
  const at=p=>{if(typeof p!=='string')return p;const r=rooms.find(q=>q.k713===p);return[r.cx,r.cy];};
  for(const r of rooms)for(let x=r.x;x<r.x+r.w;x++)for(let y=r.y;y<r.y+r.h;y++){if(r.circ){const a=(x+.5-(r.x+r.w/2))/(r.w/2),b=(y+.5-(r.y+r.h/2))/(r.h/2);if(a*a+b*b>1)continue;}set(x,y,0);}
  const line=(x1,y1,x2,y2,w,hv)=>{const h=w>>1,c=(x,y)=>{for(let a=-h;a<w-h;a++)for(let b=-h;b<w-h;b++)set(x+a,y+b,0);},sx=Math.sign(x2-x1)||1,sy=Math.sign(y2-y1)||1;
   if(hv){for(let x=x1;x!==x2+sx;x+=sx)c(x,y1);for(let y=y1;y!==y2+sy;y+=sy)c(x2,y);}else{for(let y=y1;y!==y2+sy;y+=sy)c(x1,y);for(let x=x1;x!==x2+sx;x+=sx)c(x,y2);}};
  for(const[a,b,w,hv]of f.yol){const p=at(a),q=at(b);line(p[0],p[1],q[0],q[1],w,hv);}
  for(const c of f.cukur){if(c.r)for(let x=c.r[0];x<c.r[0]+c.r[2];x++)for(let y=c.r[1];y<c.r[1]+c.r[3];y++)set(x,y,2);
   else for(let x=Math.floor(c.c[0]-c.c[2]);x<=c.c[0]+c.c[2];x++)for(let y=Math.floor(c.c[1]-c.c[2]);y<=c.c[1]+c.c[2];y++){const d=Math.hypot(x+.5-c.c[0],y+.5-c.c[1]);if(d<c.c[2]&&d>=c.c[3])set(x,y,2);}}
  for(const[a,b,c,d,w]of f.kopru)line(a,b,c,d,w,0);
  for(const[x,y]of f.sutun)if(g[y*W+x]===0){set(x,y,1);z.pil.add(y*W+x);}
  z.rooms=rooms;z.exitRoom=rooms.find(r=>r.k713==='k');z.start={x:rooms[0].cx+.5,z:rooms[0].cy+.5};z.seen=new Uint8Array(W*H);
  const k=z.exitRoom;if(z.boss)z.arena={x:k.x+k.w/2,z:k.y+k.h/2,r:k.w/2-1.5};
  Object.assign(z,{el713:z.floor,f713:f,noVar:1,noScale9:1,noW46:1,layout:'rooms',reg9:null,an713:[]});if(D.ek&&!z.boss)D.ek.biyom(z);}
 ON.add('preFloor',()=>{D.want=1;},999999,'el713-isaret');ON.add('floor',()=>{D.want=0;},999999,'el713-temiz');
 {const _gd=genDungeon;genDungeon=function(z){if(D.want&&el(z)){D.want=0;const keep=z.pil;try{gen(z);return;}catch(e){console.warn('713 plan',e);z.el713=0;z.pil=keep||new Set();z.rooms=[];z.noVar=z.noScale9=0;}}return _gd.apply(this,arguments);};}
 /* geniş salonlar tek oda sayıldığı için düşman payını iki-üç kez alır */
 {const _sz=spawnZone;spawnZone=function(z){if(!z||!z.el713)return _sz.apply(this,arguments);const L=z.rooms;z.rooms=L.filter(r=>r.k713!=='v');for(const r of L)if(r!==L[0]&&r.k713!=='v'&&r!==z.exitRoom){if(z.ds767){if(r.w*r.h>300)z.rooms.push(r);}else if(r.w*r.h>500)z.rooms.push(r,r,r);else if(r.w*r.h>170)z.rooms.push(r);}try{return _sz.apply(this,arguments);}finally{z.rooms=L;}};}
 if(typeof terGen10==='function'){const _t=terGen10;terGen10=function(z){if(z&&z.el713){z.h10=null;z.v65=null;return;}return _t.apply(this,arguments);};}
 if(typeof w3Ledge==='function'){const _w=w3Ledge;w3Ledge=function(z){if(z&&z.el713)return;return _w.apply(this,arguments);};}
 {const _dc=decorate;decorate=function(z){const r=_dc.apply(this,arguments);if(z&&z.el713){if(z.el713>50)z.w1=1;/* 2. bölümde rastgele özel oda (ziyafet, kütüphane…) sahnenin üstüne binmesin: 37_wave1 bu imle durur */try{dress(z);}catch(e){console.warn('713 süs',e);}}return r;};}

 /* ---------- ortak yardımcılar ---------- */
 let PM=null;const pm=()=>PM||(PM={w:new THREE.MeshBasicMaterial({color:0x020606}),v:new THREE.MeshBasicMaterial({color:0x020103}),l:new THREE.MeshBasicMaterial({map:TEX.lava||null,color:0xb8502a}),
  ice:new THREE.MeshStandardMaterial({color:0x4a7f98,roughness:.3,metalness:.1,transparent:true,opacity:.46,emissive:0x061822,depthWrite:false}),bed:new THREE.MeshStandardMaterial({color:0x2a2620,roughness:1}),leaf:new THREE.MeshStandardMaterial({color:0x6a9a3a,roughness:.95}),thorn:new THREE.MeshStandardMaterial({color:0x33251c,roughness:.95}),
  glass:new THREE.MeshStandardMaterial({color:0x8fb8a8,transparent:true,opacity:.22,roughness:.1,depthWrite:false}),heart:new THREE.MeshStandardMaterial({color:0x8a2030,roughness:.5,emissive:0x500a10}),beam:new THREE.MeshBasicMaterial({color:0xb8a0ff,transparent:true,opacity:.26,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide})});
 const flat=(z,mat,x,q,w,h,y,round)=>{const m=new THREE.Mesh(round?geo557().disc:FXG.plane,mat);m.rotation.x=-Math.PI/2;m.position.set(x,y,q);m.scale.set(w,h,1);z.group.add(m);return m;};
 const act=(z,x,q,label,fn,r)=>{const it={kind:'sahne713',x,z:q,r:r||1.7,label,g:null,act(){if(this.used||P.dead)return;fn(this);}};const g=new THREE.Group();g.position.set(x,0,q);z.group.add(g);it.g=g;z.inter.push(it);return it;};
 const host=()=>!guestNet();
 const sk=()=>Object.assign(skillInst(P.load[0]||CLASSES[P.cls].load[0]),{call:1});
 const wake=(z,x,q,n,t,rar)=>{if(!host())return;for(let i=0;i<n;i++){const p=freeSpot(z,x+R(-2.5,2.5),q+R(-2.5,2.5)),e=spawnEnemy(z,t||pick(ACTS[z.act].mobs),p.x,p.z,rar||0,{aggro:1});if(e){e.rise=1;if(e.rig)e.rig.root.position.y=-1.4;}}};
 const loot=(z,x,q,rar)=>{dropItem(makeGear(z.alvl+1,rar||2),x,q);dropGold(Math.round(60*(1+z.alvl*.4)),x,q);};
 /* sahnenin düşmana vurması: oyuncunun becerisi yerine canın payı, patron ve seçkine az */
 const crush=(e,f)=>{const c=e.boss?.03:e.rar>=2?.12:f;dealHit(e,sk(),.01,{flat713:1,kb:5});if(!e.dead){e.hp-=e.max*c;if(e.hp<=0)e.hp=.5,dealHit(e,sk(),1,{kb:6});}};
 const scald=f=>{if(P.dead||P.ifr>0)return;const v=ST.maxHp*f;P.hp=Math.max(1,P.hp-v);sfx('hurt');shake(.2);};
 const inR=(r,x,y,m)=>x>r.x+(m||0)&&x<r.x+r.w-(m||0)&&y>r.y+(m||0)&&y<r.y+r.h-(m||0);
 const Rm=(z,k)=>z.rooms.find(r=>r.k713===k);
 const cell0=(z,x,y)=>cellAt(z,Math.floor(x),Math.floor(y))===0;
 const line=(tr,en,col)=>msg(`<b style="color:${col||'#e8c890'}">${T(tr,en)}</b>`);

 /* ---------- on sahne: süs kurar, isterse tick döndürür ---------- */
 const SC={
 /* 5 · çanı çal: su çekilir, dipteki sandıklar ve boğulanlar açığa çıkar */
 5(z,k){const M=k.M,c=[36.5,43.5];z.wat713=[];const bell=bell557(k,z,36.5,43.5);
  for(let i=0;i<10;i++){const a=i/10*6.283,x=36.5+Math.cos(a)*13.2,q=43.5+Math.sin(a)*13.2;if(cell0(z,x,q)){k.box(M.stoneD,x,1.4,q,.7,2.8,.7,-a);k.box(M.stone,x,2.9,q,.95,.24,.95,-a);}}
  k.pile(30,70,5,1.2);k.candles(33,79,4);k.candles(62.5,40,5);k.bench(60,44,0,3);k.bench(64.5,44,0,3);k.bench(60,47,0,3);k.bench(64.5,47,0,3);
  for(let i=0;i<5;i++)k.chainV(8+i*1.8,1.6,39.2,3.4);
  lore557(z,9,43,T('Zangoç defteri',"Ringer's ledger"),T('“Çan suyun altında da çalar. Çaldığım gece su çekildi, altındakiler ayağa kalktı. Bir daha çalmadım.”','“The bell rings under water too. The night I rang it the water fell and those beneath stood up. I never rang it again.”'));
  let sw=0,down=0;const pl=z.pl713[0];
  act(z,36.5,45.4,T('Çanı çal','Ring the bell'),it=>{it.used=1;sw=1;sfx('bell');sfx('boom');shake(.6);line('Çan sustuğunda su da çekilecek.','When the bell falls silent, so will the water.');
   after(1.6,()=>{down=.001;sfx('ice');});after(4.2,()=>{const W=z.W;for(let y=30;y<58;y++)for(let x=22;x<52;x++)if(z.grid[y*W+x]===2)z.grid[y*W+x]=0;z.dry713=1;
    if(host()){wake(z,28.5,43.5,3,'zombie');wake(z,44.5,43.5,3,'zombie');const e=spawnEnemy(z,'zombie',36.5,34.5,2,{aggro:1,hpMul:1.4});if(e){e.name=e.champ=T('Boğulmuş Zangoç','The Drowned Ringer');}}
    addChest(z,27.6,40.5,false);addChest(z,45.4,46.5,false);line('Kulenin dibi açıldı: iki sandık, birkaç da uyanan.','The tower floor lies bare: two chests, and some who woke.');});});
  return dt=>{if(sw>0){sw=Math.max(0,sw-dt*.22);bell.rotation.z=Math.sin(z.t713*5)*.55*sw;}if(down>0&&down<1){down=Math.min(1,down+dt/2.6);if(pl){pl.position.y=-.14-down*.5;if(down>=1)pl.visible=false;}}};},
 /* 10 · asma köprü: bastığın tahta gıcırdar, sonra düşer; tahtalar bir süre sonra geri çekilir */
 10(z,k){const M=k.M,B=[];const im=new THREE.InstancedMesh(RG.box,M.wood,22);im.userData.keep12=1;const m4=new THREE.Matrix4();z.group.add(im);
  for(let i=0;i<22;i++){const y=34.5+i;B.push({y,t:0,s:0});m4.makeScale(3,.1,.82);m4.setPosition(39.5,.02,y);im.setMatrixAt(i,m4);}im.frustumCulled=false;
  for(const s of[37.9,41.1]){k.box(M.woodD,s,.8,33.6,.24,1.7,.24);k.box(M.woodD,s,.8,56.8,.24,1.7,.24);for(let i=0;i<6;i++){const q0=33.6+i*3.87,q1=q0+3.87,h=v=>1.5-.9*Math.sin((v-33.6)/23.2*Math.PI);k.rod(M.rope,s,h(q0),q0,s,h(q1),q1,.035);k.rod(M.rope,s,h(q1),q1,s,.05,q1,.02);}}
  for(let i=0;i<9;i++)k.rod(pm().thorn,R(20,60),3.2,R(34,55),R(20,60),1.2,R(34,55),R(.08,.18));
  lore557(z,36.8,59.6,T('Oyulmuş tabela','Carved sign'),T('“Koşan geçer. Duran düşer. Peşindekini durdur.”','“Those who run will cross. Those who stop will fall. Make them stop.”'));
  const put=(i,y,sc)=>{m4.makeScale(3*sc,.1,.82*sc);m4.setPosition(39.5,y,B[i].y);im.setMatrixAt(i,m4);im.instanceMatrix.needsUpdate=true;};
  const drop=i=>{const b=B[i],W=z.W;b.s=2;b.t=0;for(let x=38;x<41;x++)z.grid[Math.floor(b.y)*W+x]=2;sfx('break');
   if(P.z>b.y-.55&&P.z<b.y+.55&&Math.abs(P.x-39.5)<1.8&&!P.dead){const up=P.z<45;P.x=39.5;P.z=up?32:58.5;P.roll=0;scald(.16);line('Tahta koptu! Halata tutunup kıyıya çekildin.','The plank gave! You caught the rope and hauled back.','#ff9a6a');}
   if(host())for(const e of z.enemies)if(!e.dead&&!e.boss&&Math.abs(e.z-b.y)<.7&&Math.abs(e.x-39.5)<1.9){crush(e,1);if(!e.dead){const p=freeSpot(z,39.5,31);e.x=p.x;e.z=p.z;}}};
  return dt=>{const px=P.x,pq=P.z,nearB=Math.abs(px-39.5)<1.9&&pq>34&&pq<56.2;
   for(let i=0;i<22;i++){const b=B[i];
    if(b.s===0){let on=nearB&&Math.abs(pq-b.y)<.5;if(!on&&host())for(const e of z.enemies)if(!e.dead&&e.d&&Math.abs(e.z-b.y)<.5&&Math.abs(e.x-39.5)<1.7){on=1;break;}if(on){b.s=1;b.t=0;if(nearB&&i%2===0)sfx('step');}}
    else if(b.s===1){b.t+=dt;put(i,.02+Math.sin(b.t*46)*.03-b.t*.05,1);if(b.t>1.15)drop(i);}
    else if(b.s===2){b.t+=dt;if(b.t<1)put(i,-b.t*b.t*6,1);else if(b.t<1.1)put(i,-9,.01);if(b.t>14){b.s=0;b.t=0;for(let x=38;x<41;x++)z.grid[Math.floor(b.y)*z.W+x]=0;put(i,.02,1);}}}};},
 /* 15 · donmuş pazar: heykelleri kır; kiminin içinde tüccar, kiminin içinde bekleyen var */
 15(z,k){const M=k.M,I=pm().ice;z.ice713=0;
  const st=(x,q,c)=>{for(const[a,b]of[[-1.2,-.7],[1.2,-.7],[-1.2,.7],[1.2,.7]])k.box(M.woodD,x+a,1.1,q+b,.12,2.2,.12);k.box(M.cloth,x,2.25,q,2.9,.09,1.8,0,.12,0,c);k.box(M.wood,x,.5,q+.4,2.4,.95,.6);k.box(I,x,.99,q+.4,2.5,.08,.7);k.box(I,x,1.9,q+.85,2.8,.5,.05);};
  [[27,45],[27,51],[27,57],[50,45],[50,51],[50,57],[35,40],[43,40]].forEach(([x,q],i)=>st(x,q,[0xffffff,0x88aacc,0xccaa66,0x99cc99][i%4]));
  k.cyl(M.stoneD,39,.3,51,3.6,.5);flat(z,I,39,51,3.4,3.4,.56,1);k.cyl(M.stone,39,1.2,51,.4,1.8);for(let i=0;i<7;i++){const a=i*.9;k.cone(I,39+Math.cos(a)*.8,1.5-i*.04,51+Math.sin(a)*.8,.13,1.1,0,Math.PI);}
  const what=['tuccar','bos','av','tuccar','av','bos','av','tuccar'],pos=[[30.5,46],[30.5,56],[47,46],[47,56],[36,62],[42.5,62],[33.5,43.5],[44.5,43.5]];
  pos.forEach(([x,q],i)=>{const g=new THREE.Group();g.position.set(x,0,q);mesh(RG.cyl,M.clothB,g,0,.75,0,.3,1.3,.3);mesh(RG.sph,M.bone,g,0,1.6,0,.2,.24,.2);mesh(RG.box,M.clothB,g,.3,1.1,.12,.14,.6,.14).rotation.x=-.9;const c=mesh(RG.oct,I,g,0,1.05,0,.72,1.5,.72);c.rotation.y=i;z.group.add(g);z.brk.push({x,z:q,r:.55,g,kind:'heykel713',i:what[i]});});
  z.brk713=b=>{sfx('break');sfx('ice');smoke(b.x,.8,b.z,LOW?4:10,[.7,.85,1],1,1.2);z.ice713++;
   if(b.i==='av'){line('Buzun içindeki bekliyormuş.','The one inside was waiting.','#9fd8ff');wake(z,b.x,b.z,1,'knight',2);}
   else if(b.i==='tuccar'){loot(z,b.x,b.z,2);P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.15);say(T('Donmuş tüccar','Frozen merchant'),[pick([T('Kaç kış oldu? Neyse. Al, borcum olsun.','How many winters? No matter. Take it, I owe you.'),T('Pazarlık yapıyorduk… Kiminle, unuttum. Senindir.','We were haggling… with whom, I forget. It is yours.'),T('Önce ellerim çözüldü. Demek ki veren el haklıymış.','My hands thawed first. So the giving hand was right.')])],'#9fd8ff');}
   else line('İçinde yalnız bir palto varmış.','Only a coat inside.','#c8d8e0');
   if(z.ice713===8){line('Pazar çözüldü. Vergi sandığı açıkta.','The market thaws. The tax chest is yours.');addChest(z,39,47,false);loot(z,39,46.4,3);}};
  lore557(z,39.5,69,T('Donmuş tellal','Frozen crier'),T('Ağzı açık kalmış. Elindeki levhada: “Bugün pazar geç kapanacak.”','His mouth is still open. His board reads: “The market closes late today.”'));},
 /* 20 · döküm potası: eriyik iki oluktan sırayla akar; kolu çek, akışı düşmanın üstüne çevir */
 20(z,k){const M=k.M,lane=[27.5,48.5];
  for(const x of lane){k.box(M.iron,x-1.5,.06,41,.14,.12,9);k.box(M.iron,x+1.5,.06,41,.14,.12,9);k.box(M.iron,x-1.5,.06,54.4,.14,.12,9);k.box(M.iron,x+1.5,.06,54.4,.14,.12,9);}
  const pot=[];for(const x of lane){const g=new THREE.Group();g.position.set(x,3.6,35.4);g.userData.dyn=1;mesh(RG.cyl,M.iron,g,0,0,0,1.1,1.4,1.1);mesh(RG.cyl,pm().l,g,0,.68,0,.92,.08,.92);z.group.add(g);pot.push(g);k.chainV(x-1,4,35.4,6);k.chainV(x+1,4,35.4,6);k.box(M.woodD,x,.6,35,2.6,1.2,.5);}
  for(const[x,q]of[[34,75],[38,75],[42,75],[34,79],[38,79],[42,79]]){k.box(M.stoneD,x,.3,q,2.2,.6,1.2);k.box(M.rust,x,.61,q,1.5,.04,.6);}
  for(let i=0;i<8;i++){k.box(M.rust,60.5+(i%4)*1.5,.2+Math.floor(i/4)*.35,20.2,1.2,.3,.5);}k.pile(9,78,8,2);
  const S0={t:4,i:0,hold:0,run:0,x:0};const flow=[];for(const x of lane){const f=flat(z,pm().l,x,48,2.7,.01,.05);f.visible=false;flow.push(f);}
  const lev=act(z,38.5,52.4,T('Pota kolunu çek','Pull the crucible lever'),it=>{if(S0.hold>0)return;S0.hold=1;const L=lane.map(x=>z.enemies.filter(e=>!e.dead&&Math.abs(e.x-x)<2.2&&e.z>35&&e.z<60).length);S0.i=L[0]>=L[1]?0:1;S0.t=0;sfx('clang');line('Kol indi: pota kalabalık oluğa dönüyor.','The lever drops: the crucible swings to the crowded lane.');});
  k.box(M.iron,38.5,.5,52,.3,1,.3);k.rod(M.wood,38.5,.95,52,38.9,1.7,52.2,.05);
  lore557(z,11,24,T('Usta notu',"Master's note"),T('“Pota altı nefeste bir döker. Sol, sağ, sol. Çırak saymayı bilmezdi.”','“The crucible pours every six breaths. Left, right, left. The apprentice could not count.”'));
  return dt=>{const nr=Math.abs(P.x-39)<30&&P.z>30&&P.z<66;
   if(S0.run>0){S0.run-=dt;const f=flow[S0.x],a=Math.min(1,(1.5-S0.run)/.35);f.scale.y=24*a;f.position.z=36+12*a;if(S0.run<=0){f.visible=false;S0.hold=0;}}
   for(let i=0;i<2;i++){const w=(i===S0.i&&S0.t<1.5)||(S0.run>0&&i===S0.x)?.75:0;pot[i].rotation.x+=(w-pot[i].rotation.x)*Math.min(1,dt*3);}
   if(!nr)return;S0.t-=dt;if(S0.t<=0&&S0.run<=0){const x=lane[S0.i],i=S0.i;S0.i=1-S0.i;S0.t=6;
    tele({shape:'line',x,z:36,ang:0,w:2.7,len:23,delay:1.35,dmg:9*zoneMul(z).dmg,el:'fire',own:'e',src:null,col:0xff7020,onRes:()=>{if(Z!==z)return;S0.run=1.5;S0.x=i;flow[i].visible=true;flow[i].scale.y=.01;sfx('fire');shake(.25);
     if(host())for(const e of z.enemies)if(!e.dead&&Math.abs(e.x-x)<1.6+e.r&&e.z>35.5&&e.z<60)crush(e,.7);}});}};},
 /* 25 · gözlemevi: dönen ışık kimi görürse yakar. Sütunun arkası karanlıktır. Merceği muhafıza çevir. */
 25(z,k){const M=k.M,c=[40,45];const g=new THREE.Group();g.position.set(40,0,45);g.userData.dyn=1;mesh(RG.cyl,M.bronze,g,0,1.9,0,.5,3.4,.5);const tb=mesh(RG.cyl,M.bronze,g,0,3.3,1.1,.55,2.8,.55);tb.rotation.x=Math.PI/2;mesh(RG.sph,pm().beam,g,0,3.3,2.5,.6,.6,.2);
  const bm=new THREE.Mesh(FXG.plane,pm().beam);bm.rotation.x=-Math.PI/2;bm.position.set(0,.09,9.6);bm.scale.set(1.7,18.4,1);g.add(bm);z.group.add(g);
  for(let i=0;i<12;i++){const a=i/12*6.283;k.B.add(k.T.tor,M.bronze,40+Math.cos(a)*17.2,.06,45+Math.sin(a)*17.2,.4,.4,.4,0,Math.PI/2,0);}
  for(let i=0;i<4;i++){k.box(M.wood,12+i*3,.45,66,2,.9,1.2);k.box(M.clothB,12+i*3,.92,66,1.6,.03,.9,R(-.1,.1));}for(let i=0;i<5;i++)k.bedroll(6+(i%2)*6,33+i*3,0);
  const S0={a:0,lock:0,cd:0};const lever=act(z,40,50.6,T('Merceği Kör Göz’e çevir','Turn the lens on the Blind Eye'),it=>{if(S0.lock>0){line('Mercek zaten kilitli.','The lens is already locked.');return;}S0.lock=16;sfx('clang');line('Işık on altı nefes kuzeye bakacak.','For sixteen breaths the light will stare north.','#c8b0ff');});
  lore557(z,63,66,T('Mercekçi',"Lens-maker's scrap"),T('“Göz kapanmaz, yalnız döner. Taşın arkasında durursan sen yoksun.”','“The eye never shuts, it only turns. Behind stone, you do not exist.”'));
  return dt=>{if(S0.lock>0){S0.lock-=dt;const d=Math.atan2(Math.sin(Math.PI-S0.a),Math.cos(Math.PI-S0.a));S0.a+=Math.max(-dt*1.6,Math.min(dt*1.6,d));}else S0.a+=dt*.42;
   g.rotation.y=S0.a;if((S0.cd-=dt)>0)return;S0.cd=.25;const sx=Math.sin(S0.a),cz=Math.cos(S0.a),reach=S0.lock>0?36:18.8;
   const hit=(x,q,r)=>{const dx=x-c[0],dz=q-c[1],u=dx*sx+dz*cz;return u>1&&u<reach&&Math.abs(dx*cz-dz*sx)<.85+r&&(S0.lock>0||losClear(c[0]+sx*5,c[1]+cz*5,x,q));};
   if(!P.dead&&hit(P.x,P.z,.2)){scald(.045);if(!S0.said){S0.said=1;line('Göz seni gördü. Sütunun arkasına gir!','The eye has seen you. Get behind a pillar!','#c8b0ff');}}
   if(host())for(const e of z.enemies)if(!e.dead&&dist(e.x,e.z,40,45)<37&&hit(e.x,e.z,e.r)){if(e.boss||e.mid){e.hp=Math.max(1,e.hp-e.max*.0035);e.flash=.1;}else{e.hp=Math.max(.5,e.hp-e.max*.09);e.flash=.12;e.ail.stunned=Math.max(e.ail.stunned||0,.3);if(e.hp<=.5)dealHit(e,sk(),1,{kb:1});}}};},
 /* 30 · arşiv: üç adı doğru sırayla oku; yanlış sıra rafları uyandırır */
 30(z,k){const M=k.M;const shelf=(x,q,ry)=>{k.box(M.woodD,x,1.2,q,.5,2.4,2.8,ry);for(let i=0;i<3;i++)k.box(M.bone,x,.5+i*.75,q,.56,.42,2.5,ry,0,0,[0xcbb890,0xa89070,0xd8c8a0][i]);};
  for(const y of[44.5,48.5,52.5,56.5,60.5])for(const x of[33,45.6])if(cell0(z,x,y))shelf(x,y+.5,0);for(const[x,q]of[[7,59],[7,64],[70,59],[70,64],[7,38],[70,38]])shelf(x,q,0);
  const [gx,gy,gw,gh]=z.f713.kapi;const gate=new THREE.Group();gate.position.set(gx+.5,0,gy+gh/2);gate.userData.dyn=1;for(let i=0;i<=8;i++)mesh(RG.cyl,M.iron,gate,0,1.3,-gh/2+i*gh/8,.06,2.6,.06);for(const y of[.5,1.4,2.3])mesh(RG.box,M.iron,gate,0,y,0,.1,.1,gh);z.group.add(gate);
  z.shut713=()=>{for(let a=gx;a<gx+gw;a++)for(let b=gy;b<gy+gh;b++)if(z.grid[b*z.W+a]===0)z.grid[b*z.W+a]=3;z.gc713=1;for(let i=0;i<z.grid.length;i++)if(z.grid[i]===3)z.grid[i]=1;};
  const book=[[15,60,T('Doğumlar defteri','Book of Births')],[14,41,T('Borçlar defteri','Book of Debts')],[63,60,T('Ölümler defteri','Book of Deaths')]],read=[];let op=0;
  const txt=[T('“Adı kondu: Hask. Ağladı, sonra sustu.”','“Named: Hask. He cried, then fell silent.”'),T('“Hask borcunu kapıyla ödedi. Kapıyı tuttu.”','“Hask paid his debt with a door. He held it.”'),T('“Hask’ın ölümü yazılmadı. Sayfa boş. Yazan sen ol.”','“Hask’s death was never written. The page is blank. You write it.”')];
  addChest(z,8,12,false);addChest(z,17,12,false);const books=[];
  book.forEach(([x,q,n],i)=>{k.box(M.wood,x,.5,q,.8,1,.6);k.box(M.clothB,x,1.04,q,.6,.08,.45,.2);books.push(act(z,x,q+1,n+T(' · oku',' · read'),it=>{it.used=1;read.push(i);say(n,[txt[i]],'#e8d8a8');
    if(read[read.length-1]!==read.length-1){read.length=0;sfx('roar');shake(.4);line('Sıra yanlış. Raflardan sesler geliyor.','Wrong order. The shelves begin to stir.','#ff9a6a');wake(z,P.x,P.z,5,'zombie',1);after(3,()=>{for(const b of books)b.used=0;});}
    else if(read.length===3){op=.001;sfx('door');line('Üç defter de kapandı. Kilitli bölme açılıyor.','All three ledgers close. The sealed vault opens.');for(let a=gx;a<gx+gw;a++)for(let b=gy;b<gy+gh;b++)z.grid[b*z.W+a]=0;if(host())loot(z,13,14,3);}}));});
  lore557(z,39,72,T('Kapıdaki yazı','Over the gate'),T('“Önce doğar, sonra borçlanır, sonra ölür. Başka sıra yoktur.”','“First one is born, then owes, then dies. There is no other order.”'));
  return dt=>{if(op>0&&op<1){op=Math.min(1,op+dt/1.4);gate.position.y=op*2.6;}};},
 /* 35 · sera: dikenler kısa yolu tutuyor; üç kök yüreği kır, sera nefes alsın */
 35(z,k){const M=k.M,X=pm();for(let i=0;i<7;i++){const q=36+i*5;for(const x of[20.4,57.6])k.box(M.iron,x,1.6,q,.12,3.2,.12);k.rod(M.iron,20.4,3.2,q,25,4.4,q,.05);k.rod(M.iron,57.6,3.2,q,53,4.4,q,.05);}
  for(let i=0;i<6;i++){k.box(X.glass,20.4,1.7,38.5+i*5,.04,2.8,4.6);k.box(X.glass,57.6,1.7,38.5+i*5,.04,2.8,4.6);}
  for(const[x,q]of[[27,46],[27,52],[50,46],[50,52],[33,44],[44,44],[33,51],[44,51]]){k.box(M.woodD,x,.25,q,2.6,.5,1.3);k.box(M.ash,x,.5,q,2.4,.06,1.1);for(let j=0;j<5;j++)k.cone(X.leaf,x+R(-1,1),.85,q+R(-.4,.4),R(.12,.24),R(.5,.9),R(0,6),R(-.2,.2),R(-.2,.2));}
  for(let i=0;i<4;i++){k.cyl(M.woodD,65+(i%2)*5,.5,34+Math.floor(i/2)*6,.55,1);k.cyl(M.wood,65+(i%2)*5,1.02,34+Math.floor(i/2)*6,.62,.1);}
  const[dx,dy,dw,dh]=z.f713.diken,cells=[];for(let x=dx-2;x<dx+dw+2;x++)for(let y=dy;y<dy+dh;y++)if(cellAt(z,x,y)===0)cells.push([x,y]);
  const im=new THREE.InstancedMesh(RG.cone,X.thorn,Math.max(1,cells.length*2));const m4=new THREE.Matrix4(),e0=new THREE.Euler(),q0=new THREE.Quaternion(),v0=new THREE.Vector3(),s0=new THREE.Vector3();cells.forEach(([x,y],i)=>{for(let j=0;j<2;j++){e0.set(R(-.6,.6),R(0,6),R(-.6,.6));q0.setFromEuler(e0);v0.set(x+R(.2,.8),.9,y+R(.2,.8));s0.set(.2,R(1.6,2.6),.2);m4.compose(v0,q0,s0);im.setMatrixAt(i*2+j,m4);}});im.userData.dyn=1;im.frustumCulled=false;z.group.add(im);
  z.shut713=()=>{for(const[x,y]of cells)z.grid[y*z.W+x]=1;};let left=3,wi=0;const H=[];
  for(const[x,q]of[[39,50],[9,37],[68,63]]){const p=freeSpot(z,x,q),g=new THREE.Group();g.position.set(p.x,0,p.z);g.userData.dyn=1;mesh(RG.sph,X.heart,g,0,.75,0,.5,.62,.5);for(let i=0;i<5;i++){const c=mesh(RG.cone,X.thorn,g,Math.cos(i*1.26)*.5,.4,Math.sin(i*1.26)*.5,.12,1.1,.12);c.rotation.set(Math.sin(i*1.26)*.7,0,-Math.cos(i*1.26)*.7);}z.group.add(g);const b={x:p.x,z:p.z,r:.6,g,kind:'yurek713',hp:4};z.brk.push(b);H.push(b);}
  z.brk713=b=>{if(b.kind!=='yurek713')return;left--;sfx('flesh');smoke(b.x,.8,b.z,LOW?4:9,[.5,.1,.12],1,1.2);wake(z,b.x,b.z,3,null,1);
   if(left>0)line(`Kök yüreği söndü · ${left} kaldı`,`A root heart dies · ${left} left`,'#b8d870');else{wi=.001;for(const[x,y]of cells)z.grid[y*z.W+x]=0;line('Dikenler kuruyor: Kök Tahtı’na kısa yol açıldı.','The thorns wither: the short way to the Root Seat is open.','#b8d870');if(host())loot(z,39,33,3);}};
  lore557(z,68,60.5,T('Bahçıvan','The gardener'),T('“Üç yüreği var. Biri suda, biri çürükte, biri benim aletlerimin arasında.”','“It has three hearts. One by the water, one in the rot, one among my tools.”'));
  return dt=>{const s=1+Math.sin(z.t713*3)*.06;for(const b of H)if(!b.dead)b.g.scale.setScalar(s);if(wi>0&&wi<1){wi=Math.min(1,wi+dt/1.8);im.scale.y=1-wi;if(wi>=1)im.visible=false;}};},
 /* 40 · gemi topu: buz ovasında çalışan tek şey; nişan hattı bellidir, geri teper */
 40(z,k){const M=k.M,I=pm().ice;const cx=40,cz=50;
  k.box(M.woodD,cx,.9,cz,18,1.8,5.4,0,0,.05);k.box(M.wood,cx,1.85,cz,18.4,.14,5.6,0,0,.05);for(const s of[-1,1]){k.box(M.woodD,cx,2.3,cz+s*2.8,18.4,.7,.16,0,0,.05);for(let i=0;i<6;i++)k.box(M.iron,cx-7.5+i*3,1,cz+s*2.76,.7,.6,.1);}
  k.cone(M.woodD,cx+10.6,1.2,cz,2.4,4,0,0,-Math.PI/2);k.rod(M.woodD,cx-2,1.8,cz,cx-4,8,cz+.6,.22);k.rod(M.woodD,cx+4,1.8,cz,cx+4.6,5,cz,.2);k.rod(M.woodD,cx-5.6,5.6,cz-2.6,cx-1,5.9,cz+3.4,.12);
  for(let i=0;i<26;i++){const a=i/26*6.283;k.B.add(k.T.dod,I,cx+Math.cos(a)*11.2,.2,cz+Math.sin(a)*4.6,R(.5,1.1),R(.3,.9),R(.5,1),a,R(-.3,.3),0);}
  for(let x=cx-9;x<cx+10;x++)for(let y=cz-3;y<cz+3;y++){z.grid[Math.floor(y)*z.W+Math.floor(x)]=1;z.pil.add(Math.floor(y)*z.W+Math.floor(x));}
  for(let i=0;i<6;i++){k.B.add(k.T.tor,M.bone,7+i*2.2,.4,21,2.2,2.8,1.2,Math.PI/2,0,0);}k.sarc(68,20,.4);k.candles(66.4,21,3);
  const S0={cd:0,n:0};const cans=[[33,54.4,0],[47,54.4,0],[33,45.6,Math.PI],[47,45.6,Math.PI]];
  for(const[x,q,a]of cans){const g=new THREE.Group();g.position.set(x,0,q);g.rotation.y=a;g.userData.dyn=1;mesh(RG.box,M.woodD,g,0,.35,-.1,.7,.5,1.1);const b=mesh(RG.cyl,M.bronze,g,0,.78,.25,.24,1.7,.24);b.rotation.x=Math.PI/2;z.group.add(g);
   const it=act(z,x+1.1,q+Math.cos(a)*.5,T('Topu ateşle','Fire the cannon'),i=>{if(z.t713<(i.cd||0)){line('Namlu daha soğumadı.','The barrel is still hot.');return;}i.cd=z.t713+9;sfx('clang');line('Fitil yanıyor…','The fuse is lit…');
    const f=Math.cos(a);tele({shape:'line',x,z:q+f*1.2,ang:a,w:3.4,len:14,delay:1.1,dmg:12*zoneMul(z).dmg,el:'fire',own:'e',src:null,col:0xffb040,onRes:()=>{if(Z!==z)return;sfx('boom');shake(.9);hitstop(.08);g.position.z=q-f*.6;after(.5,()=>{g.position.z=q;});smoke(x,1,q+f*1.6,LOW?6:14,[.5,.5,.5],1.6,1.4);for(let j=1;j<5;j++)fireBurst(x,.4,q+f*(1+j*3),.8);
     if(host())for(const e of z.enemies)if(!e.dead&&Math.abs(e.x-x)<1.9+e.r&&(e.z-q)*f>0&&(e.z-q)*f<15.5)crush(e,1.01);if(S0.n++===3)loot(z,cx,cz+5,3);}});});}
  lore557(z,66,23.5,T('Kaptan mezarı',"Captain's grave"),T('“Son dört gülleyi saklayın, dedim. Buz için değil. Gelenler için.”','“Save the last four shots, I said. Not for the ice. For what is coming.”'));},
 /* 45 · körük: ızgaralar sırayla nefes verir; tek ve çift sıralar. Körüğü kırarsan susar. */
 45(z,k){const M=k.M,r=Rm(z,'f'),rows=[];for(let i=0;i<8;i++){const q=35.5+i*4;rows.push(q);for(let j=0;j<5;j++){const x=28+j*5.5;if(cell0(z,x,q)){k.box(M.iron,x,.05,q,5.2,.06,1.7);for(let u=0;u<4;u++)k.box(pm().v,x-1.8+u*1.2,.082,q,.7,.01,1.3);}}}
  const bl=[];for(const x of[24.4,53.6]){const g=new THREE.Group();g.position.set(x,0,49);g.userData.dyn=1;mesh(RG.box,M.wood,g,0,.3,0,1.6,.2,2.4);const t=mesh(RG.box,M.wood,g,0,1.5,0,1.6,.2,2.4),c=mesh(RG.cyl,M.cloth,g,0,.9,0,.75,1.1,1.05);z.group.add(g);const b={x,z:49,r:.95,g,kind:'koruk713',hp:6,t,c};z.brk.push(b);bl.push(b);}
  for(const[x,q]of[[7,33],[13,33],[7,38],[13,38],[7,43],[13,43]])k.bedroll(x,q,0);for(let i=0;i<6;i++)k.candles(64+i*1.6,31.5,2);
  const S0={t:3,odd:0,said:0};z.brk713=b=>{if(b.kind!=='koruk713')return;sfx('break');smoke(b.x,1,b.z,10,[.4,.35,.3],1.4,1.4);const n=bl.filter(q=>!q.dead).length;wake(z,b.x,b.z,2,null,1);line(n?'Bir körük sustu: nefes yavaşladı.':'Tapınak nefesini tuttu. Izgaralar söndü.',n?'One bellows falls silent: the breath slows.':'The temple holds its breath. The grates go dark.','#ffb060');if(!n&&host())loot(z,39,49,3);};
  lore557(z,68,34.5,T('Adak taşı','Offering stone'),T('“Tek nefes alır, çift nefes verir. İkisinin arasında dua edilir.”','“The odd breathe in, the even breathe out. Between the two, one prays.”'));
  return dt=>{const n=bl.reduce((a,b)=>a+(b.dead?0:1),0);for(const b of bl)if(!b.dead){const u=.5+.5*Math.sin(z.t713*2.2);b.t.position.y=1.05+u*.55;b.c.scale.y=.6+u*.6;}
   if(!n||!inR(r,P.x,P.z,-1)||P.dead)return;S0.t-=dt;if(S0.t>0)return;S0.t=n===2?3.1:4.6;S0.odd^=1;
   for(let i=S0.odd;i<8;i+=2){const q=rows[i];if(Math.abs(q-P.z)>13)continue;tele({shape:'line',x:25.4,z:q,ang:Math.PI/2,w:1.8,len:27.4,delay:1.15,dmg:8*zoneMul(z).dmg,el:'fire',own:'e',src:null,col:0xff7a30,onRes:()=>{if(Z!==z)return;for(let j=0;j<(LOW?2:5);j++)fireBurst(28+j*5.5,.3,q,.7);if(i<2+S0.odd)sfx('fire');if(host())for(const e of z.enemies)if(!e.dead&&!e.boss&&Math.abs(e.z-q)<1+e.r&&inR(r,e.x,e.z))crush(e,.35);}});}};},
 /* 50 · mumlar yolu: yendiğin her lord için bir mum yanar; sen geçtikçe arkanda söner */
 50(z,k){const M=k.M,C=[],L=typeof LD_LFL!=='undefined'?LD_LFL:[5,10,15,20,30,35,40,45],rec=(P&&P.lords)||{};
  k.box(M.cloth,40,.05,67,4,.06,40);const fm=new THREE.MeshBasicMaterial({color:0xffc070});
  L.forEach((f,i)=>{const q=84-i*4.6,s=i%2?1:-1,x=40+s*4.6,won=!!rec['0:'+f];k.cyl(M.stoneD,x,.5,q,.45,1);k.cyl(M.wax,x,1.3,q,.2,.7);const g=mesh(RG.cone,fm,z.group,x,1.85,q,.12,.36,.12);g.userData.dyn=1;g.visible=won;C.push({x,q,g,won,f,n:lordOf(0,f)?lordOf(0,f).n:'' });});
  k.box(M.stoneD,40,.5,10,5,1,3);k.box(M.stone,40,1.6,9.4,2.2,2.4,.7);k.box(M.stone,40,3.2,9.2,1.6,.9,.5);for(const s of[-1,1]){k.box(M.stone,40+s*1.3,1.3,10,.4,.8,1.6);k.cyl(M.stoneD,40+s*4,1.6,9.6,.35,3.2);k.skull(40+s*4,3.2,9.6,0);}
  for(const[x,q]of[[10,70],[14,70],[18,70],[10,75],[14,75],[18,75]])k.sarc(x,q,0);for(const[x,q]of[[60,70],[64,70],[68,70],[60,76],[64,76],[68,76]]){k.box(M.stoneD,x,.6,q,.7,1.2,.7);k.sph(M.stone,x,1.4,q,.28,.34,.28);}
  for(let i=0;i<14;i++)k.rod(M.rust,8+R(0,14),.05,48+R(0,10),8+R(0,14),.1,48+R(0,10),.03);
  let lit=C.filter(c=>c.won).length,said=0;
  return ()=>{if(!said&&P.z<90&&P.z>40&&Math.abs(P.x-40)<8){said=1;line(lit?`Yolda ${lit} mum yanıyor: yendiğin lordlar için.`:'Mumlar sönük. Hiçbir lord seni tanımıyor.',lit?`${lit} candles burn along the walk, one for each lord you felled.`:'The candles are dark. No lord knows your name.');}
   for(const c of C)if(c.won&&!c.out&&P.z<c.q-1.2&&Math.abs(P.x-40)<8){c.out=1;c.g.visible=false;sfx('ash');smoke(c.x,1.9,c.q,2,[.5,.5,.5],.4,.9);line(`${c.n} için.`,`For ${c.n}.`,'#c8b8a0');}};}
 };
 function dress(z){z.pl713=[];z.t713=0;if(z.ds767){D.ek.dress(z);return;}const k=kit557(z);k.fc=ACTS[z.act].flame;z.pl713=[];z.t713=0;
  /* 10, 20, 25: derin kenarlı uçurum (767); 10'da tahtaların altı gerçekten boş */
  const der=D.ek&&/^(10|20|25)$/.test(z.floor);if(der){if(z.floor===10){const L=[];for(let y=34;y<56;y++)for(let x=38;x<41;x++)if(z.grid[y*z.W+x]===0){z.grid[y*z.W+x]=2;L.push(y*z.W+x);}z.shut713=()=>{for(const i of L)z.grid[i]=0;};}D.ek.ucurum(z);}
  if(!der)for(const c of z.f713.cukur){const m=pm()[c.k],y=c.k==='v'?-.55:-.14;let p;if(c.r)p=flat(z,m,c.r[0]+c.r[2]/2,c.r[1]+c.r[3]/2,c.r[2],c.r[3],y);else p=flat(z,m,c.c[0],c.c[1],c.c[2],c.c[2],y,1);z.pl713.push(p);
   if(c.k==='w')c.r?flat(z,pm().bed,c.r[0]+c.r[2]/2,c.r[1]+c.r[3]/2,c.r[2],c.r[3],-.6):flat(z,pm().bed,c.c[0],c.c[1],c.c[2],c.c[2],z.floor===5?-.2:-.6,1);}
  /* 5. katta dip taşı suyun hemen altında: su çekilince yürünür zemin görünür */
  if(z.floor===5&&z.pl713[0])z.pl713[0].position.y=-.05;
  try{z.tk713=SC[z.floor](z,k)||null;}catch(e){console.warn('713 sahne',z.floor,e);}
  k.B.flush(z);}
 {const _bp=breakProp;breakProp=function(b){if(b&&b.kind&&/713$/.test(b.kind)){if(b.dead)return;
   if(b.hp>1){const n=performance.now();if(n-(b.ht||0)<120)return;b.ht=n;b.hp--;sfx('hit');shake(.12);b.g.rotation.y+=.2;return;}
   b.dead=1;Z.group.remove(b.g);try{Z.brk713&&Z.brk713(b);}catch(e){console.warn('713 kır',e);}return;}return _bp.apply(this,arguments);};}
 ON.add('floor',()=>{const z=Z;if(!z||!z.el713)return;if(z.shut713)z.shut713();if(!guestNet())for(const e of z.enemies)if(cellAt(z,Math.floor(e.x),Math.floor(e.z))!==0){const p=freeSpot(z,e.x,e.z);e.x=p.x;e.z=p.z;}
  after(1.2,()=>{if(Z===z&&!P.dead){const n=T(...z.f713.n);banner(n,z.ds767&&!z.ds767.C.el?T('Taş dili konuşuyor','The stone tongue speaks'):T('Elle kurulmuş kat','A hand-built floor'));}});},-30,'el713');
 function tick(dt){const z=Z;if(!z||!z.el713||MODE!=='play'||!(dt>0))return;z.t713+=dt;
  if(z.ds767)try{D.ek.tik(Math.min(dt,.1));}catch(e){if(!z.hata767){z.hata767=1;console.warn('767 tik',e);}}
  if(z.tk713)try{z.tk713(Math.min(dt,.1));}catch(e){console.warn('713 tik',e);z.tk713=null;}
  if((z.rt713=(z.rt713||0)-dt)>0)return;z.rt713=.4;const v=z.gor713||(z.gor713={});for(const r of z.rooms)if(!v[r.k713]&&inR(r,P.x,P.z)){v[r.k713]=1;if(r!==z.rooms[0])msg(`<b>${r.n}</b>`);break;}}
 XTICK.push(tick);
 return{F,SC,el,gen,D,act,Y:{pm,flat,act,host,wake,loot,crush,scald,inR,Rm,cell0,line}};
})();
