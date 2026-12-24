/* 1033 · V10-B3 · İkinci bölümün on katı elle: 55, 60 … 100. Planı ve sahneyi 713'ün kalıbına ekler; her katta birinci bölümde olmayan tek bir oyun var.
     55 Bent         iki taş yol, biri batıkken öteki suyun üstünde; vanayı çevir, üstündekiler boğulur
     60 Batık Salon  nefesin biter; hava çanının altında ve her öldürüşte dolar
     65 Koro         dört heykelin ezgisini dinle, aynı sırayla dokun
     70 Gelgit       duvar gibi dalga salonu süpürür; sütunun ardında dur ya da içinden takla at
     75 Fenerler     sönük fenerleri ancak alevin yanıyorken (999) yakarsın; her biri muhafızı zayıflatır
     80 Buhurdan     dev buhurdan salonda gezinir, kime çarparsa ezer; zinciri kes, üstlerine düşsün
     85 Cam Mezarlar beş tutsak, içeri su doluyor; vaktinde kır
     90 Siren        şarkı herkesi kuyuya çeker; çan taşına tutun, düşmanı bırak düşsün
     95 Terazi       iki kefede eşit can ver, kilit açılsın
     100 Yarılan Su  sen yürüdükçe taşlar dipten yükselir
   Yeni ışık yok; sahne işi kare başına birkaç toplama. Kapatma: ?c1033=0 (o katlar yine rastgele kurulur) */
const KAT1033=(()=>{
 const AK=acik710(1033);if(!AK||typeof KAT713==='undefined'||!KAT713.Y)return{AK:0};
 const T=(a,b)=>T16(a,b),{pm,flat,act,host,wake,loot,crush,scald,inR,Rm,cell0,line}=KAT713.Y,F=KAT713.F,SC=KAT713.SC,SU='#8fe0d8',KOT='#ff9a6a';
 /* 713 ile aynı dil: oda [anahtar, ad, en, x, y, w, h, daire] · yol [nereden, nereye, en, önce yatay] */
 Object.assign(F,{
 55:{n:['Bent Kapakları','The Sluice Gates'],W:76,H:88,
  rooms:[['a','Kıyı Basamağı','Shore Steps',32,75,13,9],['b','Çark Odası','Wheel Room',4,58,14,13],['c','Kanalcılar',"Ditchers' Hall",58,58,14,13],['m','Bent Meydanı','Sluice Court',18,30,40,32],['d','Çamur Cebi','Silt Pocket',4,31,10,14],['e','Süzgeç','The Strainer',62,31,10,14],['k','Taşkın Ağzı','Flood Mouth',29,5,18,18,1]],
  yol:[['a','m',4],['b',[22,57],3,1],['c',[54,57],3,1],['d',[22,36],3,1],['e',[54,36],3,1],['m','k',4]],
  cukur:[{k:'w',r:[19,41,38,9]}],kopru:[[27,40,27,50,4],[48,40,48,50,4]],sutun:[[22,34],[53,34],[22,56],[53,56],[32,36],[43,36]]},
 60:{n:['Batık Salon','The Sunken Hall'],W:78,H:88,
  rooms:[['a','Son Hava','Last Air',32,75,14,9],['s','Batık Salon','The Sunken Hall',18,30,42,34],['b','Dalgıç Odası',"Divers' Room",3,50,12,14],['c','Tortu','The Dregs',63,50,12,14],['d','İnci Deposu','Pearl Store',3,28,12,13],['e','Kırık Sarnıç','Broken Cistern',63,28,12,13],['k','Kuru Kubbe','The Dry Dome',29,5,20,20,1]],
  yol:[['a','s',4],['b',[21,56],3,1],['c',[57,56],3,1],['d',[21,34],3,1],['e',[57,34],3,1],['b','d',3],['c','e',3],['s','k',4]],
  cukur:[],kopru:[],sutun:[[26,37],[51,37],[26,57],[51,57],[33,47],[44,47]]},
 65:{n:['Boğulmuş Koro','The Drowned Choir'],W:78,H:88,
  rooms:[['a','Giyinme Odası','The Vestry',32,75,14,9],['b','Erkek Sesler','Low Voices',5,55,16,14],['c','Kadın Sesler','High Voices',57,55,16,14],['h','Koro Yeri','The Choir',24,32,30,36],['v','Nota Dolabı','Score Vault',5,30,14,12],['e','Org Odası','Organ Loft',59,30,14,13],['k','Sessizlik','The Silence',29,5,20,20,1]],
  yol:[['a','h',4],['b',[27,61],3,1],['c',[50,61],3,1],['v',[27,36],3,1],['e',[50,36],3,1],['c','e',3],['h','k',4]],
  cukur:[],kopru:[],kapi:[20,35,1,3],sutun:[[28,37],[49,37],[28,44],[49,44],[28,58],[49,58]]},
 70:{n:['Gelgit Salonu','The Tide Hall'],W:80,H:88,
  rooms:[['a','Islak Merdiven','Wet Stair',33,75,14,9],['s','Gelgit Salonu','The Tide Hall',14,30,52,34],['b','Halatçılar','Ropewalk',4,67,18,12],['c','Yosun Kileri','Weed Cellar',58,67,18,12],['d','Liman Kaydı','Harbour Rolls',6,10,17,13],['e','Tuz Mezarı','Salt Grave',57,10,17,13],['k','Dalgakıran','The Breakwater',30,5,20,20,1]],
  yol:[['a','s',4],['b',[18,60],3],['c',[62,60],3],['d',[16,34],3],['e',[63,34],3],['d','k',3,1],['e','k',3,1],['s','k',4]],
  cukur:[],kopru:[],sutun:[[22,35],[22,43],[22,51],[22,59],[32,38],[32,47],[32,56],[42,35],[42,43],[42,51],[42,59],[52,38],[52,47],[52,56]]},
 75:{n:['Sönmüş Fenerler','The Dead Lanterns'],W:80,H:86,
  rooms:[['a','Fenerci Eşiği',"Lamplighter's Step",34,74,12,9],['b','Fitil Odası','Wick Room',5,56,17,14],['c','Yağ Mahzeni','Oil Cellar',58,56,17,14],['o','Karanlık Orta','The Dark Middle',22,32,36,34],['d','Körler Koğuşu','Ward of the Blind',5,30,13,17],['e','İs Defteri','The Soot Ledger',62,30,13,17],['k','Fener Kulesi','The Lamp Tower',30,4,20,20,1]],
  yol:[['a','o',4],['b',[25,62],3,1],['c',[55,62],3,1],['b','d',3],['c','e',3],['d',[25,38],3,1],['e',[55,38],3,1],['o','k',4]],
  cukur:[{k:'w',c:[40,49,4.2,0]}],kopru:[],sutun:[[28,38],[51,38],[28,59],[51,59],[34,44],[45,44],[34,54],[45,54]]},
 80:{n:['Buhurdan Nefi','The Censer Nave'],W:78,H:92,
  rooms:[['a','Kapı Altı','Under the Door',32,79,14,9],['n','Buhurdan Nefi','The Censer Nave',22,28,34,46],['b','Günah Hücreleri','Confession Cells',4,56,14,16],['c','Mum Dökümü','Candle Works',60,56,14,16],['d','Kül Kapları','Ash Urns',4,30,14,14],['e','Çan İpi','The Bell Rope',60,30,14,14],['k','Mihrap','The Apse',29,4,20,20,1]],
  yol:[['a','n',4],['b',[25,63],3,1],['c',[53,63],3,1],['d',[25,36],3,1],['e',[53,36],3,1],['b','d',3],['c','e',3],['n','k',4]],
  cukur:[],kopru:[],sutun:[[25,34],[52,34],[25,43],[52,43],[25,52],[52,52],[25,60],[52,60],[25,68],[52,68]]},
 85:{n:['Cam Mezarlar','The Glass Coffins'],W:78,H:88,
  rooms:[['a','Nöbetçi Yeri','Watch Post',32,75,14,9],['s','Cam Mezarlar','The Glass Coffins',20,32,38,32],['b','Pompa Odası','Pump Room',4,56,13,14],['c','Tutsak Eşyası',"Captives' Effects",61,56,13,14],['d','Kanca Deposu','Hook Store',4,30,13,13],['e','Suskunlar','The Hushed',61,30,13,13],['k','Boğma Taşı','The Drowning Stone',29,5,20,20,1]],
  yol:[['a','s',4],['b',[23,60],3,1],['c',[55,60],3,1],['d',[23,36],3,1],['e',[55,36],3,1],['b','d',3],['c','e',3],['s','k',4]],
  cukur:[],kopru:[],sutun:[[24,38],[53,38],[24,58],[53,58],[39,40]]},
 90:{n:['Sirenin Kuyusu',"The Siren's Well"],W:80,H:88,
  rooms:[['a','Balmumu Eşiği','Wax Threshold',34,75,13,9],['o','Sirenin Kuyusu',"The Siren's Well",18,27,44,40,1],['b','Sağırlar','The Deafened',3,60,14,14],['c','Halat Odası','Rope Room',63,60,14,14],['d','Kayıp Ayakkabılar','Lost Shoes',3,22,14,13],['e','Küpe Kutusu','Box of Earrings',63,22,14,13],['k','Yankı Yeri','The Echoing Place',31,3,18,18,1]],
  yol:[['a',[40,62],4],['b',[25,58],3,1],['c',[55,58],3,1],['d',[25,37],3,1],['e',[55,37],3,1],[[40,30],'k',4]],
  cukur:[{k:'v',c:[40,47,5.4,0]}],kopru:[],sutun:[[30,36],[49,36],[30,57],[49,57]]},
 95:{n:['Boğulanların Terazisi','The Scales of the Drowned'],W:78,H:88,
  rooms:[['a','Tartı Kapısı','Weighing Gate',32,75,14,9],['s','Terazi Salonu','Hall of Scales',14,32,50,30],['b','Kurşun Odası','Lead Room',4,66,16,12],['c','Tüy Odası','Feather Room',58,66,16,12],['v','Hesap Kasası','The Reckoning',5,12,16,13],['e','Ağırlıklar','The Weights',58,12,15,13],['k','Son Tartı','The Last Weighing',29,5,20,20,1]],
  yol:[['a','s',4],['b',[18,58],3],['c',[60,58],3],['v',[14,34],3],['e',[62,34],3],['s','k',4]],
  cukur:[],kopru:[],kapi:[12,27,3,1],sutun:[[33,38],[44,38],[33,55],[44,55]]},
 100:{n:['Yarılan Su','The Parting Water'],W:80,H:104,
  rooms:[['a','Dip Kapısı','The Bottom Gate',34,91,12,9],['y','Yarılan Yol','The Parting Way',31,46,18,42],['b','Kral İçin','For the King',6,66,18,15],['c','Muhafızlar İçin','For the Wardens',56,66,18,15],['d','Boğulanlar İçin','For the Drowned',6,46,18,14],['e','Senin İçin','For You',56,46,18,14],['k','Rahibenin Havuzu',"The Abbess's Pool",23,5,34,34,1]],
  yol:[['a','y',5],['b',[32,73],3,1],['c',[47,73],3,1],['d',[32,52],3,1],['e',[47,52],3,1],['y','k',5]],
  cukur:[],kopru:[],sutun:[[33,84],[46,84],[33,72],[46,72],[33,60],[46,60],[33,49],[46,49],[30,14],[49,14],[30,29],[49,29]]}});

 let XM=null;const xm=()=>XM||(XM={su:new THREE.MeshBasicMaterial({color:0x2f7f80,transparent:true,opacity:.2,depthWrite:false}),suK:new THREE.MeshBasicMaterial({color:0x0c3436,transparent:true,opacity:.9}),dalga:new THREE.MeshBasicMaterial({color:0x5fc8c0,transparent:true,opacity:.42,depthWrite:false,side:THREE.DoubleSide}),
  kopuk:new THREE.MeshBasicMaterial({color:0xd8fff8,transparent:true,opacity:.6,depthWrite:false}),bal:new THREE.MeshBasicMaterial({color:0xa8f0ec,transparent:true,opacity:.34,depthWrite:false}),isik:new THREE.MeshBasicMaterial({color:0x9ffff0,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false})});
 /* canlı parça: her sahnenin hareket eden kümesi */
 const grup=(z,x,y,q)=>{const g=new THREE.Group();g.position.set(x,y,q);g.userData.dyn=1;z.group.add(g);return g;};
 const kapali=(z,x0,y0,w,h,v)=>{for(let a=x0;a<x0+w;a++)for(let b=y0;b<y0+h;b++)z.grid[b*z.W+a]=v;};
 /* oyuncuyu taşımak: yalnız kendi ekranında */
 const it=(x,q)=>{const p=freeSpot(Z,x,q);P.x=p.x;P.z=p.z;P.roll=0;};
 const nota=(i,s)=>{try{if(SET.sound&&AU.ctx&&AU.ctx.state==='running')tone([196,247,294,392][i],s||.9,'sine',.13,[196,247,294,392][i]);}catch(e){}};
 /* parmaklık + kilitli bölme: 30. katın düzeni */
 function kilit(z,k){const[gx,gy,gw,gh]=z.f713.kapi,dik=gh>gw,n=Math.max(gw,gh),g=grup(z,gx+gw/2,0,gy+gh/2);for(let i=0;i<=n*3;i++)mesh(RG.cyl,k.M.iron,g,dik?0:-gw/2+i/3,1.3,dik?-gh/2+i/3:0,.06,2.6,.06);for(const y of[.5,1.4,2.3])mesh(RG.box,k.M.iron,g,0,y,0,dik?.1:gw,.1,dik?gh:.1);
  z.shut713=()=>kapali(z,gx,gy,gw,gh,1);let op=0,bt=1;return{ac(){if(op)return;op=.001;sfx('door');kapali(z,gx,gy,gw,gh,0);},tik(dt){if(!op&&(bt-=dt)<0){bt=1.5;bosalt(z);}if(op>0&&op<1){op=Math.min(1,op+dt/1.4);g.position.y=op*2.6;}}};}

 Object.assign(SC,{
 /* 55 · bent: vana iki taş yolu yer değiştirir */
 55(z,k){const M=k.M,X=[27,48],Y0=40,Y1=51,pl=[],ust=0;const st={u:ust,n:0,cd:0,h:[0,1]};
  for(let i=0;i<2;i++){const g=grup(z,X[i],0,(Y0+Y1)/2);for(let j=0;j<6;j++)mesh(RG.box,j%2?M.stone:M.stoneD,g,0,-.1,-4.6+j*1.84,4,.3,1.8);const w=flat(z,xm().suK,X[i],45.5,4.1,9.2,.055);pl.push({g,w});}
  const kur=()=>{for(let i=0;i<2;i++)for(let x=X[i]-2;x<X[i]+2;x++)for(let y=41;y<50;y++)z.grid[y*z.W+x]=i===st.u?0:2;};z.shut713=kur;
  for(const x of[22,53])for(const q of[39.4,51.6]){k.box(M.stoneD,x,1.1,q,1.6,2.2,.8);k.box(M.rust,x,1.5,q,1.2,.3,.9);}for(let i=0;i<9;i++)k.rock(R(20,56),R(38.6,40.2),R(.2,.5));
  for(let i=0;i<8;i++){const a=i/8*Math.PI;k.rod(M.woodD,11,2.2,64,11+Math.cos(a)*2.4,2.2+Math.sin(a)*2.4,64,.09);k.rod(M.woodD,11,2.2,64,11-Math.cos(a)*2.4,2.2-Math.sin(a)*2.1,64,.09);}k.B.add(k.T.tor,M.wood,11,2.2,64,2.3,2.3,1.2,0,0,0);
  for(let i=0;i<6;i++)k.box(M.rust,64.5+i*1.1,1.2,31.6,.12,2.4,.12);k.pile(66,42,5,2);
  const cevir=()=>{if(st.cd>0)return;st.cd=2.2;const e=st.u;st.u=1-e;st.n++;sfx('clang');sfx('ice');shake(.35);const x=X[e];
   if(host())for(const q of z.enemies)if(!q.dead&&Math.abs(q.x-x)<2.3&&q.z>40.6&&q.z<50.4){crush(q,1.01);if(!q.dead){const p=freeSpot(z,x,q.z<45.5?38.5:52.5);q.x=p.x;q.z=p.z;}}
   if(!P.dead&&Math.abs(P.x-x)<2.2&&P.z>40.8&&P.z<50.2){it(x,P.z<45.5?38.5:52.5);scald(.12);line('Taş altından çekildi. Su seni kıyıya vurdu.','The stone sank under you. The water threw you ashore.',KOT);}
   kur();if(st.n===1)line('Biri battı, öteki yükseldi. Batan yolda duran boğulur.','One sinks, the other rises. Whatever stands on the sinking one drowns.',SU);
   if(st.n===3){line('Bent gevşedi. Dipten iki sandık çıktı.','The sluice loosens. Two chests come up from the bottom.',SU);addChest(z,37.5,38.2,false);addChest(z,37.5,53.2,false);}};
  for(const q of[38.8,52.2]){k.cyl(M.iron,37.5,.5,q,.16,1);k.B.add(k.T.tor,M.rust,37.5,1.1,q,.55,.55,.4,0,0,0);act(z,37.5,q+(q<45?-.7:.7),T('Vanayı çevir','Turn the valve'),cevir);}
  lore557(z,66,63,T('Kanalcı çizelgesi',"Ditcher's chart"),T('“İki yol var, biri hep batık. Kalabalığı batacak olana çağır.”','“Two ways, one always under. Call the crowd onto the one about to go.”'));
  return dt=>{if(st.cd>0)st.cd-=dt;for(let i=0;i<2;i++){const h=st.h[i]+=((i===st.u?0:1)-st.h[i])*Math.min(1,dt*3.4);pl[i].g.position.y=-.75*h;pl[i].w.visible=h>.25;}};},
 /* 60 · nefes: başının üstündeki kabarcık küçüldükçe hava azalır */
 60(z,k){const M=k.M,r=Rm(z,'s'),C=[[39,59],[25,47],[53,47],[33,37],[46,37]],st={n:1,sy:0,ac:0,k0:0};
  const s1=flat(z,xm().su,39,47,42,34,1.55),s2=flat(z,xm().su,39,47,42,34,.75);
  for(const[x,q]of C){for(let i=0;i<3;i++)k.chainV(x+Math.cos(i*2.09)*.9,2.5,q+Math.sin(i*2.09)*.9,5);k.cyl(M.bronze,x,2.2,q,1.5,.7);k.cyl(M.rust,x,2.62,q,1,.3);k.B.add(k.T.tor,M.bronze,x,1.9,q,1.5,1.5,.5,0,Math.PI/2,0);flat(z,xm().isik,x,q,.28,.28,.06,1);const h=flat(z,xm().bal,x,q,2.5,2.5,.05,1);h.renderOrder=2;}
  for(let i=0;i<18;i++){const x=R(20,58),q=R(32,62);if(cell0(z,x,q))for(let j=0;j<3;j++)k.cone(pm().leaf,x+R(-.4,.4),.7,q+R(-.4,.4),R(.06,.12),R(1,1.7),R(0,6),R(-.2,.2),R(-.2,.2),0x3a7a68);}
  for(const[x,q]of[[36,42],[42,42],[36,52],[42,52]])k.bench(x,q,0,3);k.pile(39,47,4,1);const kab=grup(z,0,0,0);mesh(RG.sph,xm().bal,kab,0,0,0,.42,.42,.42);kab.visible=false;addChest(z,39,49.4,false);
  for(let i=0;i<6;i++)k.box(M.clothB,5+i*1.5,1.2,51.2,.7,1.5,.12,0,.1);k.bones(8,33,8);
  lore557(z,39,79.5,T('Dalgıç uyarısı',"Diver's warning"),T('“Çandan çana. Kabarcığın büyükken yürü, küçükken dön. Boğduğun her şeyin son nefesi senindir.”','“Bell to bell. Walk while your bubble is large, turn when it is small. The last breath of all you kill is yours.”'));
  z.kill1033=()=>{st.n=Math.min(1,st.n+.16);};
  return dt=>{const ic=!P.dead&&inR(r,P.x,P.z,0);s1.position.y=1.55+Math.sin(z.t713*.9)*.05;s2.position.y=.75+Math.sin(z.t713*1.3+1)*.04;let can=0;if(ic)for(const[x,q]of C)if(Math.hypot(P.x-x,P.z-q)<2.6){can=1;break;}
   if(!ic||can)st.n=Math.min(1,st.n+dt*(can?.8:.5));else st.n=Math.max(0,st.n-dt/14);kab.visible=ic&&!can;if(kab.visible){const b=.3+st.n*1.1;kab.scale.set(b,b*(1+Math.sin(z.t713*6)*.05),b);kab.position.set(P.x,2.5+Math.sin(z.t713*2)*.05,P.z);}
   if(ic&&!st.k0){st.k0=1;line('Su altındasın: kabarcığın nefesindir. Hava çanlarının altında dolar.','You are under water: the bubble is your breath. It fills beneath the air bells.',SU);}
   if(ic&&!can&&st.n<.3&&!st.sy){st.sy=1;line('Nefesin azaldı. En yakın çana!','Your breath runs low. To the nearest bell!',KOT);}else if(st.n>.6)st.sy=0;
   if(st.n<=0&&ic&&(st.ac-=dt)<=0){st.ac=.7;scald(.06);}};},
 /* 65 · koro: dinle, sonra aynı sırayla dokun */
 65(z,k){const M=k.M,D=[[33,40],[44,40],[33,53],[44,53]],K=kilit(z,k),h=[],st={s:[],i:0,cal:0,ok:0};
  D.forEach(([x,q],i)=>{k.cyl(M.stoneD,x,.3,q,1,.6);k.cone(M.stone,x,1.6,q,.62,2.2);k.sph(M.stone,x,2.75,q,.3,.36,.3);k.box(M.stone,x,2,q+.4,.9,.3,.4);k.B.add(k.T.tor,M.bronze,x,3.2,q,.42,.42,.2,0,Math.PI/2,0);const g=grup(z,x,3.2,q);mesh(RG.sph,xm().isik,g,0,0,0,.34,.34,.34);mesh(RG.cone,xm().isik,g,0,-1.6,0,1.1,3.2,1.1);g.visible=false;h.push({g,t:0});
   act(z,x,q+1.5,T('Heykele dokun','Touch the singer'),()=>{if(st.cal>0||st.ok)return;h[i].t=.7;nota(i);if(!st.s.length){line('Önce kürsüdeki ezgiyi dinle.','Listen at the lectern first.');return;}
    if(st.s[st.i]===i){if(++st.i===4){st.ok=1;K.ac();line('Koro sustu. Nota dolabı açıldı.','The choir falls silent. The score vault opens.',SU);for(const q2 of h)q2.t=2.4;if(host()){loot(z,12,36,3);for(const e of z.enemies)if(!e.dead&&!e.boss&&dist(e.x,e.z,39,48)<20)e.ail.stunned=Math.max(e.ail.stunned||0,4);}}}
    else{st.i=0;sfx('roar');shake(.4);line('Yanlış ses. Koro ayağa kalkıyor.','A wrong note. The choir rises.',KOT);wake(z,39,46.5,4,null,1);}});});
  k.box(M.woodD,38.5,.6,63.5,1,1.2,.7);k.box(M.bone,38.5,1.26,63.5,.8,.06,.6,0,.3);act(z,38.5,64.8,T('Ezgiyi dinle','Hear the tune'),()=>{if(st.ok||st.cal>0)return;if(!st.s.length)for(let i=0;i<4;i++){let n;do n=RI(0,3);while(i&&n===st.s[i-1]);st.s.push(n);}st.i=0;st.cal=4*.85+.3;st.c0=-1;line('Dört ses. Sırasını aklında tut.','Four voices. Keep their order.',SU);});
  for(let i=0;i<5;i++)for(const x of[36.6,41])k.bench(x,42+i*3.4,0,2.6);for(let i=0;i<7;i++)k.cyl(M.bronze,61+i*1.6,1+i*.18,31.6,.3,2+i*.36);addChest(z,9,34,false);addChest(z,15,34,false);
  lore557(z,66,38,T('Orgcunun notu',"Organist's note"),T('“Boğulurken bile sırayı bozmadılar. Ben bozdum. O yüzden ben hâlâ buradayım.”','“Even drowning they kept their order. I broke mine. That is why I am still here.”'));
  return dt=>{K.tik(dt);if(st.cal>0){st.cal-=dt;const c=Math.floor((3.7-st.cal)/.85);if(c>=0&&c<4&&c!==st.c0){st.c0=c;h[st.s[c]].t=.7;nota(st.s[c]);}}for(const a of h){if(a.t>0)a.t-=dt;a.g.visible=a.t>0;}};},
 /* 70 · gelgit: dalga batıdan doğuya; sütunun doğu yanı kuru */
 70(z,k){const M=k.M,r=Rm(z,'s'),g=grup(z,0,0,47),st={x:-1,t:6,v:0,k0:0,n0:1};const du=mesh(RG.box,xm().dalga,g,0,.95,0,1.5,1.9,33.6);mesh(RG.box,xm().kopuk,g,.1,1.9,0,.9,.16,33.6);mesh(RG.box,xm().kopuk,g,1.1,.08,0,1,.06,33.6);g.visible=false;du.renderOrder=3;
  for(let i=0;i<8;i++)k.box(M.rust,14.4,.5,32+i*4.2,.3,1,2.6);for(let i=0;i<14;i++)k.box(pm().bed,R(18,62),.03,R(32,62),R(1,3),.03,R(.3,.7),R(-.3,.3));for(const[x,q]of f70)k.B.add(k.T.tor,M.rope,x+.5,.9,q+.5,.8,.8,.5,0,Math.PI/2,0);
  k.bones(63,14,8);for(let i=0;i<5;i++)k.sarc(60+i*2.6,18,0);for(let i=0;i<6;i++)k.box(M.wood,8+i*2.4,.8,12,1.8,1.6,.6);for(let i=0;i<5;i++)k.rod(M.rope,6+i*3,.1,70,8+i*3,.1,76,.08);
  z.dalga1033=st;
  /* batısındaki 2,4 birimde sütun varsa korunur */
  const siper=(x,q)=>{const y=Math.floor(q);for(let a=1;a<=3;a++)for(let b=-1;b<=1;b++){const c=(y+b)*z.W+Math.floor(x-a);if(z.pil.has(c)&&Math.abs(q-(y+b+.5))<1.15)return true;}return false;};
  lore557(z,13,15,T('Liman kaydı','Harbour roll'),T('“Su batıdan gelir, on nefeste bir. Taşın doğusunda duran, defterde kalır.”','“It comes from the west, every ten breaths. Those who stand east of the stone stay in the ledger.”'));
  return dt=>{const ic=inR(r,P.x,P.z,-2);if(st.x<0){if(!ic)return;st.t-=dt;if(st.t<1.5&&!st.v){st.v=1;sfx('boom');shake(.2);if(st.k0<2){st.k0++;line('Su geliyor: sütunun doğusuna geç!','The water comes: get east of a pillar!',KOT);}}if(st.t<=0){st.x=14;st.v=0;st.vur=0;g.visible=true;sfx('ice');}return;}
   const x0=st.x;st.x+=dt*15;g.position.x=st.x;g.position.y=Math.min(0,(st.x-14)*.4-.8);if(!LOW&&chance(.5))PA.emit(st.x+.6,1.4,R(31,63),4,1.5,0,.5,.1,[.7,1,.95],.5,.6,.2);
   if(!P.dead&&!st.vur&&P.x>x0-.9&&P.x<st.x+.9&&inR(r,P.x,P.z,0)&&!siper(P.x,P.z)){st.vur=1;if(!(P.ifr>0)&&!(P.roll>0)){scald(.1);for(let i=0;i<12;i++)after(i*.025,()=>{if(Z===z&&!P.dead)moveEnt(P,.5,0,.35);});}}
   if(host())for(const e of z.enemies){if(e.dead||e.g70===st.n0||e.x<x0-.9||e.x>st.x+.9||!inR(r,e.x,e.z,0)||siper(e.x,e.z))continue;e.g70=st.n0;crush(e,.3);if(!e.dead&&!e.boss)moveEnt(e,4,0,e.r||.35);}
   if(st.x>66){st.x=-1;st.n0=(st.n0||0)+1;st.t=8.5;g.visible=false;}};},
 /* 75 · fenerler: alevini ver */
 75(z,k){const M=k.M,L=[],st={n:0,uy:0};const ates=()=>typeof MES999==='undefined'||!MES999.AK||!/^(cadi|sovalye)$/.test(P.cls)||MES999.yanan();
  for(const[x,q]of[[13.5,63],[66.5,63],[40,41.5]]){k.cyl(M.stoneD,x,.25,q,.9,.5);k.cyl(M.iron,x,1.6,q,.12,2.6);for(const s of[-1,1])k.rod(M.iron,x,2.9,q,x+s*.8,3.4,q,.05);k.box(M.iron,x,3.5,q,1.1,.1,1.1);k.box(M.iron,x,2.7,q,.9,.08,.9);const g=grup(z,x,3.1,q);mesh(RG.cone,M.flame,g,0,0,0,.3,.7,.3);mesh(RG.sph,xm().isik,g,0,0,0,.5,.5,.5);g.visible=false;const l={x,y:3,z:q,c:0xffb060,i:0,r:9,fl:1};z.lights.push(l);L.push(g);
   act(z,x,q+1.3,T('Feneri yak','Light the lantern'),i=>{if(!ates()){sfx('click');if(!st.uy){st.uy=1;line(P.cls==='cadi'?'Alevin yok. Ateş Topu’na bir kez dokun, asan tutuşsun.':'Alevin yok. Önce kılıcını tutuştur.',P.cls==='cadi'?'You carry no flame. Tap Fireball once to light your staff.':'You carry no flame. Set your blade alight first.',KOT);after(3,()=>{st.uy=0;});}return;}
    i.used=true;st.n++;g.visible=true;l.i=1;sfx('fire');fireBurst(x,3,q,.8);P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.12);wake(z,x,q+3,3,'wraith',st.n===3?1:0);line(st.n===3?'Üç fener de yandı. Kuledeki gölge küçüldü.':`Fener yandı · ${3-st.n} kaldı`,st.n===3?'All three lanterns burn. The shadow in the tower shrinks.':`A lantern burns · ${3-st.n} left`,'#ffd090');if(st.n===3)loot(z,40,43.5,3);});}
  for(let i=0;i<6;i++)k.cyl(M.clay,60+(i%3)*2.4,.6,58+Math.floor(i/3)*3,.5,1.2);for(let i=0;i<5;i++)k.bedroll(7+(i%2)*6,32+i*3,0);k.bench(66,34,0,3);for(let i=0;i<7;i++)k.rod(M.rope,7+i*2,3,57.4,7+i*2,1.4+R(0,.6),57.4,.03);k.candles(38,77,5);
  lore557(z,68,43,T('İs defteri','The soot ledger'),T('“Fenerci gelmedi. İkinci gece de gelmedi. Üçüncü gece kuledeki aşağı indi.”','“The lamplighter did not come. Nor the second night. On the third, the one in the tower came down.”'));
  return()=>{for(let i=0;i<3;i++)if(L[i].visible)L[i].scale.setScalar(1+Math.sin(z.t713*9+i*2)*.08);const m=z.mid&&z.mid.e;if(m&&!m.dead&&!m.f1033&&host()){m.f1033=1;if(st.n){const o=1-.1*st.n;m.max*=o;m.hp=Math.min(m.hp*o,m.max);m.dmg*=1-.06*st.n;line(`${st.n} fener ona karşı yanıyor.`,`${st.n} lanterns burn against it.`,'#ffd090');}}};},
 /* 80 · buhurdan: salonun iki ucu arasında gezinen sarkaç */
 80(z,k){const M=k.M,g=grup(z,39,7,51),b=grup(z,39,1,51),st={t:0,d:0,y:0,vp:0};mesh(RG.sph,M.bronze,b,0,0,0,1.5,1.1,1.5);mesh(RG.cone,M.bronze,b,0,1.3,0,1.1,1.1,1.1);mesh(RG.cyl,M.iron,b,0,-.1,0,1.62,.2,1.62);mesh(RG.sph,M.ember,b,0,-.55,0,.9,.6,.9);const zc=mesh(RG.cyl,M.iron,g,0,-3,0,.08,6,.08);
  k.rod(M.woodD,39,7.2,30,39,7.2,72,.3);for(let i=0;i<5;i++)k.rod(M.woodD,24,7,32+i*9.5,54,7,32+i*9.5,.2);for(let i=0;i<6;i++)for(const x of[31,46])k.bench(x,36+i*5.6,0,5);k.box(M.cloth,39,.05,51,3,.05,42);
  for(let i=0;i<8;i++)k.cyl(M.clay,6+(i%4)*2.8,.4,32+Math.floor(i/4)*4,.45,.8);for(let i=0;i<4;i++){k.box(M.woodD,6+i*3,1.3,57,.16,2.6,2);k.box(M.cloth,7.4+i*3,1.4,57.9,2.4,2.2,.06);}k.candles(66,60,6);k.candles(68,66,6);
  const kes=i=>{if(st.d)return;st.d=1;st.y=0;for(const a of ip)a.used=true;sfx('clang');line('Zincir koptu!','The chain gives way!',KOT);const x=b.position.x,q=b.position.z;tele({shape:'circle',x,z:q,r:4.6,delay:.75,dmg:11*zoneMul(z).dmg,el:'fire',own:'e',src:null,col:0xffa040,onRes:()=>{if(Z!==z)return;st.d=2;b.position.y=.5;g.visible=false;sfx('boom');shake(1);hitstop(.1);for(let j=0;j<(LOW?3:7);j++)fireBurst(x+R(-3,3),.4,q+R(-3,3),.9);if(host()){for(const e of z.enemies)if(!e.dead&&dist(e.x,e.z,x,q)<4.6+e.r)crush(e,1.01);loot(z,x,q+2.6,3);}}});};
  const ip=[[29.5,31],[48.5,71]].map(([x,q])=>{k.box(M.stoneD,x,.5,q,.9,1,.9);k.rod(M.rope,x,1,q,x,7,q,.05);return act(z,x,q+1.2,T('Zinciri kes','Cut the chain'),kes);});
  lore557(z,10,64,T('Hücre duvarı','Cell wall'),T('“Tütsü bizi arıtsın diye salladılar. Durduran olmadı. Şimdi önüne kim çıkarsa onu arıtıyor.”','“They set it swinging to cleanse us. No one stopped it. Now it cleanses whatever stands before it.”'));
  return dt=>{if(st.d===2)return;st.t+=dt;if(!st.d){const a=Math.sin(st.t*1.35)*1.02,x=39+Math.sin(a)*13,q=51+Math.sin(st.t*.21)*17,y=1.25+(1-Math.cos(a))*7;b.position.set(x,y,q);g.position.z=q;g.rotation.z=Math.atan2(x-39,7-y);zc.scale.y=Math.hypot(x-39,7-y);zc.position.y=-zc.scale.y/2;}else b.position.y=Math.max(.6,b.position.y-dt*3);
   if(!LOW&&chance(.35))PA.emit(b.position.x,b.position.y+1.6,b.position.z,0,.8,0,1.4,.3,[.35,.3,.28],-.1,1.4,.3);if((st.vp-=dt)>0||b.position.y>2.6)return;const x=b.position.x,q=b.position.z;
   if(!P.dead&&dist(P.x,P.z,x,q)<1.95&&!(P.ifr>0)&&!(P.roll>0)){st.vp=.9;scald(.14);sfx('clang');const s=Math.sign(P.x-x)||1;for(let i=0;i<8;i++)after(i*.025,()=>{if(Z===z&&!P.dead)moveEnt(P,s*.4,0,.35);});if(!st.k0){st.k0=1;line('Buhurdanın yolundan çekil ya da içinden takla at.','Step out of the censer’s path, or roll through it.',KOT);}}
   if(host())for(const e of z.enemies)if(!e.dead&&!(e.b80>st.t)&&dist(e.x,e.z,x,q)<1.7+e.r){e.b80=st.t+.8;crush(e,.55);}};},
 /* 85 · cam mezarlar: su yükseliyor */
 85(z,k){const M=k.M,X=pm(),r=Rm(z,'s'),L=[],st={on:0,ok:0,kac:0};
  [[29,44],[49,44],[29,54],[49,54],[39,48]].forEach(([x,q],i)=>{const p=freeSpot(z,x,q),g=new THREE.Group();g.position.set(p.x,0,p.z);g.userData.dyn=1;mesh(RG.box,M.stoneD,g,0,.15,0,1.5,.3,1.5);mesh(RG.box,M.iron,g,0,2.75,0,1.4,.16,1.4);for(const a of[-1,1])for(const c of[-1,1])mesh(RG.box,M.iron,g,a*.64,1.45,c*.64,.09,2.5,.09);
   mesh(RG.cyl,M.clothB,g,0,1,0,.26,1.2,.26);mesh(RG.sph,M.bone,g,0,1.78,0,.19,.23,.19);const w=mesh(RG.box,xm().bal,g,0,.3,0,1.2,.01,1.2);const c=mesh(RG.box,X.glass,g,0,1.5,0,1.28,2.4,1.28);c.renderOrder=3;z.group.add(g);const b={x:p.x,z:p.z,r:.8,g,kind:'tutsak713',hp:5,w,d:0,s:16+i*5};z.brk.push(b);L.push(b);});
  z.brk713=b=>{if(b.kind!=='tutsak713'||b.bit)return;b.bit=1;st.ok++;sfx('break');sfx('ice');smoke(b.x,1,b.z,LOW?4:9,[.6,.9,.9],1,1.2);P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.1);say(T('Tutsak','Captive'),[pick([T('Hava… Ne kadar ağırmış.','Air… I had forgotten its weight.'),T('Adımı hatırlayan var mı? Yok mu? Olsun, ben hatırlıyorum.','Does anyone know my name? No? No matter. I do.'),T('Öndekine koş. Onun suyu benden önce açıldı.','Run to the next. Their water was opened before mine.')])],SU);if(host())loot(z,b.x,b.z+1,1);son();};
  const son=()=>{if(st.ok+st.kac<5)return;if(st.ok===5){line('Beşi de nefes alıyor.','All five are breathing.',SU);if(host())loot(z,39,51,3);addChest(z,39,51.5,false);}else line(`${st.ok} kişiyi kurtardın, ${st.kac} kişiye yetişemedin.`,`You saved ${st.ok}. You were too late for ${st.kac}.`,SU);};
  for(let i=0;i<4;i++){k.cyl(M.rust,7+i*2.6,1,58,.5,2);k.rod(M.rust,7+i*2.6,2,58,7+i*2.6,3.4,56.4,.12);}for(let i=0;i<8;i++)k.chainV(5.5+i*1.4,1.6,31.4,3.6);for(let i=0;i<7;i++)k.box(M.clothB,63+R(0,9),.08,58+R(0,10),.6,.12,.4,R(0,6));
  lore557(z,67,36,T('Suskunların duvarı','Wall of the hushed'),T('“Camın içinden de duyulur. Yalnız biz bağırmayı bıraktık.”','“It carries through the glass. We simply stopped shouting.”'));
  return dt=>{if(!st.on){if(!inR(r,P.x,P.z,0))return;st.on=1;sfx('clang');line('Camlara su doluyor. Suyu en yüksek olandan başla.','Water is filling the glass. Start with the fullest.',KOT);}
   for(const b of L){if(b.dead||b.bit||b.kay)continue;b.d=Math.min(1,b.d+dt/b.s/1.35);b.w.scale.y=.05+b.d*2.2;b.w.position.y=.3+b.d*1.1;if(b.d>=1){b.kay=1;b.dead=true;st.kac++;sfx('roar');z.group.remove(b.g);smoke(b.x,.8,b.z,LOW?4:8,[.2,.5,.5],1,1.2);if(host()){const e=spawnEnemy(z,'drowned',b.x,b.z,2,{aggro:1});if(e)e.name=e.champ=T('Yetişilemeyen','The One Too Late');}line('Biri sustu, sonra camı içeriden kırdı.','One fell silent, then broke the glass from inside.',KOT);son();}}};},
 /* 90 · siren: çekim */
 90(z,k){const M=k.M,c=[40,47],TAS=[[40,58.5],[28.5,47],[51.5,47],[40,35.5]],st={t:9,s:0,k0:0,ac:0},h=[];
  for(const[x,q]of TAS){k.cyl(M.stoneD,x,.2,q,1.1,.4);k.box(M.stone,x-.8,1.2,q,.3,2.4,.5);k.box(M.stone,x+.8,1.2,q,.3,2.4,.5);k.box(M.stone,x,2.5,q,2.1,.3,.6);k.cone(M.bronze,x,1.85,q,.42,.7);const f=flat(z,xm().bal,x,q,2.5,2.5,.05,1);f.visible=false;h.push(f);}
  const hal=[];for(let i=0;i<3;i++){const f=flat(z,xm().isik,40,47,6,6,.07,1);f.material=xm().isik.clone();f.visible=false;hal.push(f);}
  for(let i=0;i<16;i++){const a=i/16*6.283;k.rock(40+Math.cos(a)*6.1,47+Math.sin(a)*6.1,R(.35,.7));}for(let i=0;i<14;i++)k.box(M.clothB,4+R(0,12),.08,24+R(0,9),.24,.14,.5,R(0,6));k.box(M.wood,70,.4,28,1.4,.8,1);for(let i=0;i<5;i++)k.rod(M.rope,64+i*2.4,.1,62,66+i*2.4,.1,72,.09);for(let i=0;i<9;i++)k.sph(M.wax,35+R(0,11),.12,76+R(0,6),.2,.14,.2);
  lore557(z,9,66,T('Sağırların yazısı','Written by the deafened'),T('“Kulağını tıkama, elini tut. Çan taşı titrerken şarkı seni bulamaz.”','“Do not stop your ears, hold on with your hands. While the bell stone hums, the song cannot find you.”'));
  return dt=>{const du=dist(P.x,P.z,40,47);if(du>24&&st.s<=0)return;if(st.s<=0){st.t-=dt;if(st.t<1.6&&!st.uy){st.uy=1;sfx('bell');for(const f of h)f.visible=true;if(st.k0<2){st.k0++;line('Şarkı başlıyor: bir çan taşına tutun!','The song begins: hold to a bell stone!',KOT);}}if(st.t<=0){st.s=4.2;st.uy=0;nota(3,3.6);nota(1,3.6);}return;}
   st.s-=dt;hal.forEach((f,i)=>{const u=(z.t713*.7+i/3)%1,b=20*(1-u)+4;f.visible=true;f.scale.set(b,b,1);f.material.opacity=.1*u;});
   if(st.s<=0){st.t=10;for(const f of hal)f.visible=false;for(const f of h)f.visible=false;return;}
   const cek=(o,v,rr)=>{const dx=40-o.x,dq=47-o.z,L=Math.hypot(dx,dq)||1;if(L>20)return 99;moveEnt(o,dx/L*v*dt,dq/L*v*dt,rr);return Math.hypot(40-o.x,47-o.z);};
   if(!P.dead&&!TAS.some(([x,q])=>dist(P.x,P.z,x,q)<2.5)){const d=cek(P,3.5,.35);if(d<6.3&&(st.ac-=dt)<=0){st.ac=1.4;scald(.16);it(40,59);sfx('ice');line('Kenardan döndün. Bu kez.','You came back from the edge. This time.',KOT);}}
   if(host())for(const e of z.enemies){if(e.dead||e.boss||e.lord)continue;const d=cek(e,e.rar>=2?2.4:4.4,e.r||.35);if(d<6.2+(e.r||.4)&&!(e.s90>z.t713)){e.s90=z.t713+1;crush(e,1.01);}}};},
 /* 95 · terazi: iki kefe */
 95(z,k){const M=k.M,K=kilit(z,k),A=[[26,47],[52,47]],st={n:[0,0],ok:0,dn:0},g=[],HED=5;
  A.forEach(([x,q],i)=>{const a=grup(z,x,.06,q);const d=mesh(geo557().disc,i?M.bronze:M.metal,a,0,.06,0,4.6,4.6,1);d.rotation.x=-Math.PI/2;const t=mesh(geo557().tor,i?M.bronze:M.iron,a,0,.1,0,4.6,4.6,.9);t.rotation.x=Math.PI/2;const dl=mesh(geo557().disc,xm().isik.clone(),a,0,.09,0,.01,.01,1);dl.rotation.x=-Math.PI/2;dl.material.opacity=.28;g.push({a,dl});for(let j=0;j<4;j++){const u=j*1.571+.78;k.rod(M.iron,x+Math.cos(u)*4.4,.2,q+Math.sin(u)*4.4,x,7,q,.045);}});
  const kol=grup(z,39,7,47);mesh(RG.box,M.woodD,kol,0,0,0,27,.4,.5);k.cyl(M.stoneD,39,3.4,47,.5,6.8);k.cyl(M.stone,39,.4,47,1.4,.8);k.B.add(k.T.tor,M.bronze,39,7,47,1,1,.7,0,0,0);
  for(let i=0;i<8;i++)k.box(M.metal,6+(i%4)*3.2,.4,68+Math.floor(i/4)*4,1.4,.8,1);for(let i=0;i<10;i++)k.cone(M.bone,60+R(0,12),.2,68+R(0,8),.08,.6,R(0,6),1.4,0);for(let i=0;i<6;i++)k.cyl(M.iron,60+i*2,.3+i*.06,15,.4+i*.06,.6+i*.12);addChest(z,9,16,false);addChest(z,16,16,false);k.pile(12,14,5,2);
  z.kill1033=e=>{if(st.ok)return;for(let i=0;i<2;i++)if(dist(e.x,e.z,A[i][0],A[i][1])<4.9){if(st.n[i]>=HED+3)return;st.n[i]++;sfx('clang');const s=`${st.n[0]} / ${st.n[1]}`;if(st.n[0]>=HED&&st.n[1]>=HED){st.ok=1;K.ac();line('Kefeler denk. Hesap Kasası açıldı.','The pans are level. The Reckoning opens.',SU);if(host())loot(z,13,18,3);}
     else{line(`Terazi ${s} · her kefeye ${HED} can`,`Scales ${s} · ${HED} lives each side`,SU);const f=st.n[i]-st.n[1-i];if(f>=4&&!st.uy){st.uy=1;const o=A[1-i];line('Terazi yattı. Hafif kefe kendi ağırlığını çağırıyor.','The beam tips. The lighter pan calls its own weight.',KOT);wake(z,o[0],o[1],5,null,0);after(12,()=>{st.uy=0;});}}return;}};
  lore557(z,39,71.5,T('Tartı kuralı','Rule of the scale'),T(`“Bir yana kurşun, bir yana tüy koyma. Her yana ${HED} can koy.”`,`“Not lead on one side and feathers on the other. Lay ${HED} lives on each.”`));
  return dt=>{K.tik(dt);const h=Math.max(-1,Math.min(1,(st.n[1]-st.n[0])/4));st.dn+=(h-st.dn)*Math.min(1,dt*2);kol.rotation.z=-st.dn*.12;for(let i=0;i<2;i++){const w=4.4*Math.min(1,st.n[i]/HED)+.01,d=g[i].dl.scale;d.x+=(w-d.x)*Math.min(1,dt*3);d.y=d.x;}};},
 /* 100 · yarılan su: taşlar sen yaklaştıkça dipten çıkar */
 100(z,k){const M=k.M,r=Rm(z,'y'),B=[];flat(z,xm().suK,40,67,17.6,42,.03);for(let q=47;q<88;q+=2)for(let x=32;x<49;x+=2)if(cell0(z,x+.5,q+.5))B.push({x:x+.0,z:q+.5,h:-1,r:R(-.05,.05)});
  const im=new THREE.InstancedMesh(RG.box,M.stone,Math.max(1,B.length)),m4=new THREE.Matrix4(),q0=new THREE.Quaternion(),v=new THREE.Vector3(),s=new THREE.Vector3(1.86,.34,1.86);im.userData.keep12=1;im.userData.dyn=1;im.frustumCulled=false;const koy=(b,i)=>{v.set(b.x,-.1+b.h*.62,b.z);m4.compose(v,q0,s);im.setMatrixAt(i,m4);};B.forEach(koy);z.group.add(im);
  const D=[[14.5,73,'Kral'],[65,73,'Muhafız'],[14.5,52.5,'Boğulan'],[65,52.5,'Sen']];for(const[x,q]of D){k.box(M.stoneD,x,.4,q,3.4,.8,1.8);k.candles(x-1,q+1.6,3);k.candles(x+1,q+1.6,3);}for(let i=0;i<6;i++)k.sarc(8+i*2.8,57,0);for(let i=0;i<4;i++){k.box(M.metal,60+i*3,1,78,.5,1.9,.3);k.sph(M.metal,60+i*3,2.1,78,.24,.28,.24);}
  k.box(M.gold,14.5,.95,73,.7,.3,.7);k.cone(M.gold,14.5,1.2,73,.3,.4);
  lore557(z,65,55.4,T('Boş kaide','Empty plinth'),T('“Senin için ayrıldı. Adın henüz yazılmadı. Rahibe yazmayı seviyor.”','“Kept for you. Your name is not yet carved. The Abbess enjoys carving.”'));
  lore557(z,14.5,75.9,T('Kralın kaidesi',"The king's plinth"),T('“Tac suya bıraktılar. Batmadı. Üç gün kapının önünde döndü durdu.”','“They gave his crown to the water. It would not sink. For three days it turned before the door.”'));
  let t=0,said=0;return dt=>{if(!said&&P.z<88&&P.z>44&&Math.abs(P.x-40)<9){said=1;sfx('ice');line('Su yarılıyor. Geriye bakma.','The water parts. Do not look back.',SU);}if((t+=dt)<.033)return;const d=t;t=0;if(P.z<40||P.z>98)return;let dg=0;for(let i=0;i<B.length;i++){const b=B[i],u=Math.hypot(b.x-P.x,b.z-P.z),h=u<5.2?0:u>8.5?-1:-(u-5.2)/3.3,f=h-b.h;if(Math.abs(f)<.004)continue;b.h+=f*Math.min(1,d*7);koy(b,i);dg=1;}if(dg)im.instanceMatrix.needsUpdate=true;};}
 });
 const f70=F[70].sutun;
 /* sonradan kurulan sürüler kilitli bölmeye düşebiliyor: komşu salona al */
 const bosalt=z=>{if(Z!==z||!host())return;const v=Rm(z,'v'),h=Rm(z,'h')||Rm(z,'s');if(!v||!h)return;/* kapıyla oda arasındaki koridor da kapalı bölmedir */const[gx,gy,gw,gh]=z.f713.kapi||[0,0,0,0],ara=e=>gw>=gh?e.x>=gx&&e.x<gx+gw&&e.z>=Math.min(gy,v.y+v.h)&&e.z<Math.max(gy+gh,v.y):e.z>=gy&&e.z<gy+gh&&e.x>=Math.min(gx,v.x+v.w)&&e.x<Math.max(gx+gw,v.x);for(const e of z.enemies)if(!e.dead&&(inR(v,e.x,e.z,-1)||ara(e))){const p=freeSpot(z,h.x+R(3,h.w-3),h.y+R(3,h.h-3));e.x=p.x;e.z=p.z;}};
 ON.add('floor',()=>{const z=Z;if(!z||!(z.el713>50))return;if(z.f713.kapi)bosalt(z);},-900,'kat1033b');
 ON.add('kill',e=>{if(Z&&Z.kill1033&&e&&!e.summon&&!e.ally)try{Z.kill1033(e);}catch(x){}},-20,'kat1033');
 return{AK};
})();
