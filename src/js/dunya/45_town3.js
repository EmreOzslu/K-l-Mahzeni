/* ================= KÜL KALESİ ×3: Çarşı Mahallesi · Kül Bahçeleri & Mezarlık · Kanal Rıhtımı · Kâhin Sigrun'un 10 parçalık görev serisi ================= */
PERSIST.push('qs','qb');
/* --- 1) şehri büyüt: 60×52 → 104×92 (+%70 alan, eş oranlı; doğuya ve güneye yeni mahalleler; tüm dış evler +%50 büyük ve temeliyle kuyuya dönük) --- */
const HOUSES3=[[64,4,10,7],[77,3,9,8],[89,4,11,7],[64,15,9,8],[90,15,9,9],[65,36,10,7],[86,35,11,8],[5,59,10,7],[35,56,9,8],[5,76,11,8],[21,76,9,7],[56,56,10,7],[71,55,9,8],[88,56,10,8],[58,70,9,8],[84,70,12,8],[36,78,9,7]];
function w6Expand(z){const oW=z.W,oH=z.H,og=z.grid;const W=104,H=92;const g=new Uint8Array(W*H).fill(1);
 for(let y=0;y<oH;y++)for(let x=0;x<oW;x++)g[y*W+x]=og[y*oW+x];
 for(let x=2;x<W-2;x++)for(let y=2;y<H-2;y++){if(x<oW-2&&y<oH-2)continue;g[y*W+x]=0;}
 /* eski surlar: doğu ve güney duvarlarında geniş kapılar, geri kalan sur yerinde */
 for(let x=oW-2;x<oW;x++)for(let y=2;y<oH-2;y++)g[y*W+x]=(y>=18&&y<=34)?0:1;
 for(let y=oH-2;y<oH;y++)for(let x=2;x<oW;x++)g[y*W+x]=(x>=21&&x<=39)?0:1;
 const bld=new Set();z.bld.forEach(c=>{const x=c%oW,y=(c/oW)|0;bld.add(y*W+x);});z.bld=bld;const pil=new Set();z.pil.forEach(c=>{const x=c%oW,y=(c/oW)|0;pil.add(y*W+x);});z.pil=pil;
 /* döndürülmüş temel + bina çarpışma ayak izi: her ev meydandaki kuyuya (30,26) döner */
 HOUSES3.forEach(([x,y,w,h])=>{const cx=x+w/2,cz=y+h/2,ry=Math.atan2(30-cx,26-cz),ca=Math.cos(ry),sa=Math.sin(ry),hw=w/2+.45,hh=h/2+.45,rad=Math.ceil(Math.hypot(hw,hh));
  for(let i=Math.max(2,Math.floor(cx-rad));i<=Math.min(W-3,Math.ceil(cx+rad));i++)for(let j=Math.max(2,Math.floor(cz-rad));j<=Math.min(H-3,Math.ceil(cz+rad));j++){
   const dx=i+.5-cx,dz=j+.5-cz,lx=dx*ca-dz*sa,lz=dx*sa+dz*ca;if(Math.abs(lx)<=hw&&Math.abs(lz)<=hh){g[j*W+i]=1;z.bld.add(j*W+i);}}
  z.houses.push({x,y,w,h,cx,cz,ry,n3:1});});
 /* çarşı direkleri, mezarlık duvarcıkları, kanal kenarı */
 [[75,26],[83,26],[75,31],[83,31]].forEach(([x,y])=>{g[y*W+x]=1;z.pil.add(y*W+x);});
 for(let x=12;x<32;x+=4)for(let y=66;y<74;y+=3){g[y*W+x]=1;z.pil.add(y*W+x);}
 z.W=W;z.H=H;z.grid=g;z.seen=new Uint8Array(W*H).fill(1);z.rooms.push({x:60,y:2,w:42,h:48,cx:80,cy:27},{x:2,y:52,w:48,h:38,cx:24,cy:69},{x:52,y:52,w:50,h:38,cx:78,cy:71});}
/* --- 2) mahalleleri giydir --- */
const DIST3=[['Çarşı Mahallesi',80,27],['Duvar Bahçeleri & Mezarlık',24,69],['Kanal Rıhtımı',78,71]];
/* Sahne kümeleri: ön cephesi açık raflar, kıyıda yükler, ev yanında gündelik işler.
   x/z, hedef yükseklik, dönüş, taban çapı tavanı. Yeni ışık/doku/varlık dosyası yok. */
const YARDS3={
 demirhane:[[6.3,15.8,'wooden_crate_02',.64,.15,.98],[7.3,15.6,'wine_barrel_01',.82,-.1,.9],[6.6,16.8,'wooden_bucket_01',.37,.35,.52],[5.46,15.7,'wooden_stool_01',.44,.25,.6]],
 konut:[[65.3,13.35,'painted_wooden_bench',.48,0,1.65],[66.25,13.3,'wooden_bucket_01',.36,.3,.53],[64.4,13.7,'planter_pot_clay',.48,0,.72],[90.9,27.8,'wooden_stool_01',.45,.15,.69],[92.1,27.9,'wicker_basket_02',.34,-.1,.65]],
 carsi:[[71.4,25.15,'wooden_display_shelves_01',1.51,0,1.5],[72.75,24.3,'wooden_crate_02',.63,.15,1.03],[73.7,24.35,'wicker_basket_02',.34,.45,.64],[84.9,33.3,'wooden_display_shelves_01',1.51,Math.PI,1.5],[83.65,33.4,'planter_pot_clay',.50,.1,.7],[86.12,33.2,'wine_barrel_01',.78,.15,.87]],
 mezarlik:[[15,67.62,'gothic_statue',1.52,.2,1.17],[16.2,65.1,'planter_pot_clay',.39,.15,.55],[14.05,68.15,'fern_02',.51,-.5,.71],[27.1,74.8,'dead_tree_trunk_02',1.18,-.3,1.53],[28.26,74.75,'fern_02',.53,.7,.75],[29.7,74.7,'fern_02',.45,-.35,.62]],
 rihtim:[[63.9,80.1,'wooden_crate_02',.66,.08,1.07],[65.15,80.1,'wooden_crate_02',.62,-.05,1.05],[66.4,80.15,'wine_barrel_01',.83,.1,.91],[64.15,81.37,'wooden_bucket_01',.39,.28,.56],[85.9,81,'wine_barrel_01',.82,0,.93],[87,81,'wooden_crate_02',.66,-.12,1.1],[87.85,82.34,'wooden_crate_02',.59,.11,1.02],[89.4,83.35,'wooden_lantern_01',.43,0,.55]]
};
function yardProps3(z){
 if(z.yards3||!z.k21)return;z.yards3=1;
 for(const [yard,rows] of Object.entries(YARDS3))for(const [x,zz,name,h,ry,width] of rows)loadGLB(name).then(A=>{
  const {min,max}=A.box,dx=max.x-min.x,dz=max.z-min.z,k=Math.min(h/Math.max(.001,max.y-min.y),width/Math.max(.001,Math.hypot(dx,dz)));
  const c=Math.abs(Math.cos(ry)),s=Math.abs(Math.sin(ry)),rx=(dx*c+dz*s)*k*.5,rz=(dx*s+dz*c)*k*.5,r=Math.max(rx,rz);
  // Son kale ızgarasına göre gerçek model ayak izi; giriş/etkileşim payına taşma yok.
  for(let i=Math.floor(x-rx-.15);i<=Math.floor(x+rx+.15);i++)for(let j=Math.floor(zz-rz-.15);j<=Math.floor(zz+rz+.15);j++)if(cellAt(z,i,j)!==0)return;
  if(!colOk10(z,x,zz,r)||z.inter.some(it=>!it.hidden&&Math.hypot(it.x-x,it.z-zz)<Math.max(1.3,it.r||0)+r+.25))return;
  const g=new THREE.Group();g.position.set(x,0,zz);g.userData={yard3:yard,asset3:name,k21:1,noCol149:1};z.group.add(g);
  placeGLB(g,name,{k,ry});
  // Katı parçayı model hazırken kaydet; x149'un tek seferlik erken taramasına bağlı kalma.
  if((max.y-min.y)*k>=.33&&r>=.22){
   colAdd11(z,x,zz,r*.9);const col=z.col10[z.col10.length-1];col.b11=0;col.owner149=g;
  }
 }).catch(()=>{});
}
XTICK.push(()=>{if(Z===TOWN&&Z&&!Z.yards3)yardProps3(Z);});
function w6Town(z){if(!z||z.w6||z.kind!=='town')return;z.w6=1;
 for(const [t,x,y] of DIST3)z.labels.push({x,y:3.6,z:y,t,sub:''});
 /* mezar taşları */
 const M=propMats();for(let x=13;x<32;x+=4)for(let y=67;y<74;y+=3){if(chance(.25))continue;const m=mesh(RG.box,M.stoneD,z.group,x+.5+R(-.2,.2),.45,y+.5+R(-.1,.1),.55,.9,.18);m.rotation.z=R(-.12,.12);}
 /* kanal: koyu ıslak şerit + rıhtım ışıkları */
 const cw=new THREE.Mesh(new THREE.PlaneGeometry(40,3.8),new THREE.MeshStandardMaterial({color:0x0b1a1e,roughness:.04,metalness:.7,transparent:true,opacity:.88}));cw.rotation.x=-Math.PI/2;cw.position.set(78,.02,84.5);z.group.add(cw);
 for(let x=60;x<98;x+=8)z.lights.push({x,y:1.4,z:82.8,c:0xffa860,i:.8,r:4});
}
/* --- 3) ortam NPC'leri: her mahallede yaşam --- */
const NPC3={
 nesrin:{n:'Kumaşçı Ilka',col:0x6a2a3a,skin:0xc89a78,x:73,y:28,lines:['Bu ipek Katakomblardan geldi. Islak ama hâlâ parlak. Senin gibi.','Fiyat sorma, hikâye sor. Hikâyesi olan kumaş daha pahalı.','Rahibe Ilse\'nin cübbesini ben dokudum. Bir daha kimseye dokumayacağım.']},
 bekir:{n:'Baharatçı Rurik',col:0x5a4a1a,skin:0xb08060,x:86,y:28,lines:['Kül tuzu! Yemeğe değil, yaraya. Yanar ama kapatır.','Dökümhaneden gelen kervanlar artık boş dönüyor. Ocak sönüyor diyorlar.','Sigrun Hanım\'a uğra. Kör ama benden iyi görür.']},
 hayri:{n:'Mezarcı Holt',col:0x2a2a2a,skin:0xa08070,x:19,y:63,lines:['Bu hafta yedi mezar kazdım. Altısı boş kaldı. Ölüler aşağıda kalmayı seçiyor.','Mezar taşına isim yazmıyoruz artık. Kül siliyor.','Gece burada bir çan sesi duyarsan sayma. Sayarsan seni de sayarlar.']},
 gulbeyaz:{n:'Bahçıvan Svala',col:0x3a5a2a,skin:0xd0a080,x:31,y:61,lines:['Külde yalnız ısırgan büyüyor. Ben de ısırgan yetiştiriyorum, ne yapayım.','Kökler aşağı doğru büyüyor burada, yukarı değil. Bir şey onları çekiyor.','Bir gün gerçek bir gül açtıracağım. Yağmur yağdığı gün.']},
 reis:{n:'Kayıkçı Bjorvek',col:0x1a3a4a,skin:0xa87858,x:73,y:79,lines:['Kanal Katakomblara bağlanır. Suyun dibinde bir çan var, ben duydum.','Kayık mı? Aşağı giden kayığa bilet kesmem. Dönüş bileti yok çünkü.','Aldis\'in kervanları buradan geçerdi. Hepsi boş, hepsi ağır.']},
 meltem:{n:'Kaçakçı Vesla',col:0x3a1a2a,skin:0xc89a78,x:91,y:67,lines:['Bana bakma. Ben buradaymış gibi yapıyorum, sen de yapma.','Mühür Taşı mı arıyorsun? Riskli işler bana göre. Ödülü bölüşürüz.','Ozan\'ın çekicini bana satmaya çalıştılar. Damgasını görünce geri verdim.']},
 bilge:{n:'Hafız Signe',col:0x4a3a5a,skin:0xb89070,x:45,y:68,lines:['Kitaplar yandı ama ben ezberledim. Sor, anlatayım.','Morwen\'in kodeksi yarım. Diğer yarısı Kemik Katedrali\'nde.','Aurel bir zamanlar iyi bir rahipti. Unutmak istemedi. Hatırlamak da istemedi.']}};
function w6Npcs(z){for(const k in NPC3){const N=NPC3[k];const fp=freeSpot(z,N.x,N.y);const rig=buildRig({rig:'hum',col:N.col,skin:N.skin,eye:0x222222,hood:k==='meltem'||k==='hayri'?N.col:null,cloak:k==='reis'?0x1a2a3a:null});
 rig.root.position.set(fp.x,0,fp.z);rig.yaw.rotation.y=Math.atan2(30-fp.x,26-fp.z);z.group.add(rig.root);z.anim.push({t:'npc',r:rig});z.labels.push({x:fp.x,y:2.2,z:fp.z,t:N.n,sub:''});let li=0;
 z.inter.push({kind:'npc3',x:fp.x,z:fp.z,r:1.8,label:N.n+' · konuş',g:rig.root,act(){say(N.n,[N.lines[li%N.lines.length]],'#e8c890');li++;npcFace144(rig,P.x-fp.x,P.z-fp.z);sfx('ui_tab');K3qEvent('talk',k);}});}}
/* --- 4) KÂHİN SELVİ ve 10 parçalık görev serisi: "Külün On Mührü" --- */
const K3QS=[
 {n:'I · Renklerin Dili',tut:1,giver:['Ben Sigrun. Gözlerim kül tuttu ama renkleri hâlâ duyarım. Al şu ikisini.','Beyaz sıradandır. Mavi büyülüdür: bir iki küçük güç taşır. Sarı nadirdir: dört-altı güç. Turuncu eşsizdir: adı, hikâyesi ve kuralı bozan bir gücü vardır.','Ve iki renk daha var, anlatması zor: Mitik ve İlahi. Mitik eşya tanrıların kullandığı bir silahtır; İlahi ise tanrının kendisinden bir parça. Ben ömrümde bir kez gördüm.','Şimdi in. İkinci kata ulaş ve on beş canavar öldür. Düşen eşyaların rengine bak.'],
  gift(){dropItem(makeGear(Math.max(2,P.lvl),1),P.x+1,P.z);dropItem(makeGear(Math.max(2,P.lvl),2),P.x-1,P.z);},goal:'2. kata in ve 15 düşman öldür',t:{floor:2,kill:15},done:'Gördün mü? Bir mavi kılıç ile bir sarı kılıç aynı demirden ama başka şarkılar söyler.'},
 {n:'II · Altın Yazılar',tut:1,giver:['Sarı bir eşya al ve kuşan. Üzerine dikkatle bak: her satır bir güç.','Öndeki güçlere "önek" deriz: ateş hasarı, can gibi. Arkadakilere "sonek": hız, direnç. Örneğin "Yakıcı Kılıç, Kurtların" — önek ateş, sonek saldırı hızı.','Satırları karşılaştır: yeşil ok kazanç, kırmızı ok kayıp. Akıllı kuşanma tuşu bunu senin için yapar ama sen de bil.'],
  gift(){const it=makeGear(Math.max(3,P.lvl),2);dropItem(it,P.x+1,P.z);},goal:'Bir nadir (sarı) eşya kuşan',t:{eqRare:1},done:'Güzel. Artık yazıyı okuyorsun, sadece rengi değil.'},
 {n:'III · Örsün Dili',tut:1,giver:['İşine yaramayan eşyayı çöpe atma. Demirci Garrod\'a götür, sök.','Söküm demir verir; nadir eşyalar ruh, eşsizler kor bırakır. Bunlarla eşyalarını güçlendirirsin, yeni eşya dökersin.','Örnek: üç beyaz eşya üç demir eder. Bir sarı eşya demir ve ruh. Üç eşya sök, gel.'],
  gift(){for(let i=0;i<3;i++)dropItem(makeGear(Math.max(2,P.lvl-1),0),P.x+R(-1,1),P.z+1);},goal:'3 eşya sök (Demirci Garrod / envanter)',t:{salvage:3},done:'Örs konuştu, sen dinledin. Bu dili unutma.'},
 {n:'IV · Kürelerin Fısıltısı',tut:1,giver:['Şu küreleri gör: her biri eşyaya başka bir şey fısıldar.','Kaos Küresi nadir bir eşyanın güçlerini yeniden atar. Yüceltme Küresi bir güç ekler. İptal Küresi bir güç siler. Riskli ama tanrılar da böyle doğdu.','Bir küreyi bir eşyaya uygula. Ne çıkacağını bilmeden. Cesaret de bir güçtür.'],
  gift(){for(let i=0;i<2;i++)dropCur(rollCurrency(),P.x+R(-1,1),P.z+1);},goal:'Bir küreyi bir eşyaya uygula',t:{cur:1},done:'Fısıltıyı duydun. Bazen iyi söyler, bazen kötü. Ama hep bir şey söyler.'},
 {n:'V · Bağlı Taşlar',tut:1,giver:['Beceriler tek başına yarım şarkıdır. Destek taşı onlara nakarat ekler.','Örneğin Çoklu Mermi taşı oklarını çoğaltır ama her birini zayıflatır. Alan taşı patlamaları genişletir.','Bu taşı becerilerinden birine bağla. Beceri ekranında, becerinin yanındaki boş yuvaya.'],
  gift(){dropItem(makeSupport(),P.x+1,P.z);},goal:'Bir becerine destek taşı bağla',t:{sup:1},done:'Artık bir şarkı söylüyorsun, sadece bir nota değil. Öğretebileceklerim bu kadar. Gerisini aşağı öğretecek.'},
 {n:'VI · Doruk Avcısı',giver:['Aşağıda seçkinler var: adı olan, aurası olan, şamanıyla gelen. Sürüyü değil, başı kes.','Beşinci kattan aşağıda on iki seçkin ya da nadir düşman öldür. Kolay olmayacak.'],goal:'5. kattan aşağıda 12 seçkin/nadir düşman öldür',t:{elite:12,minF:5},done:'Başlar düştü. Sürüler dağıldı. Kül seni tanımaya başladı.'},
 {n:'VII · Çatlak Duvarların Sırrı',giver:['Duvarlar konuşur, çatlaklar fısıldar. Turkuaz parlayan bir çatlak gördüğünde kır.','Onuncu kata ulaş ve üç sır bul. Sırlar sabırlıyı sever.'],goal:'10. kata ulaş ve 3 sır bul',t:{floor:10,secret:3},done:'Üç sır… ve hiçbiri sana yalan söylemedi. Bu nadirdir.'},
 {n:'VIII · Mühür Kanı',giver:['Mühür Taşı\'nı biliyor musun? Katı zorlaştırır, ödülü büyütür. Kaçakçılar sever, akıllılar korkar.','Bir katı mühürle ve o katı geçip aşağı in. Bu görev seni öldürmeye çalışacak.'],goal:'Mühürlenmiş bir katı geç',t:{seal:1},done:'Kanın mühre işledi. Artık bir parçan o taşta.'},
 {n:'IX · Muhafızın Gölgesi',giver:['Yirmi beşinci katta bir gölge bekliyor: patronun yarısı, kinin tamamı.','Bölüm Muhafızı\'nı yen. Arenada kalmaya çalış; zincir seni geri çeker.'],goal:'25. kattaki Bölüm Muhafızı\'nı yen',t:{mid:1},done:'Gölgeyi yendin. Şimdi asıl beden seni bekliyor.'},
 {n:'X · Kapıyı Tutan',giver:['Son mühür: Mezar Kralı Vorh. Kapıyı bin yıl tuttu. Onu yenersen kapı kimsesiz kalır.','Bunu bilerek in. Ve dönersen, sana ömrümde bir kez gördüğüm şeyi anlatacağım.'],goal:'Mezar Kralı Vorh\'u yen',t:{boss:1},done:'Kapı kimsesiz kaldı. Ve sen… dönüp geldin. İşte söz verdiğim şey: ilahi ışığın küçük bir kıvılcımı. Sakla onu.'}];
function K3qS(){X3();P.qs=P.qs||{i:0,on:0,c:{}};P.qb=P.qb||{my:0,dv:0};return P.qs;}
function K3qCur(){const s=K3qS();return s.on&&K3QS[s.i]?K3QS[s.i]:null;}
function K3qEvent(k,v){const s=K3qS(),q=K3qCur();if(!q)return;const c=s.c;
 if(k==='kill'){c.kill=(c.kill||0)+1;if(v&&v.rar>=2&&(!q.t.minF||(Z&&Z.ff>=q.t.minF)))c.elite=(c.elite||0)+1;}
 if(k==='salvage')c.salvage=(c.salvage||0)+1;if(k==='cur')c.cur=1;if(k==='mid')c.mid=1;if(k==='boss')c.boss=1;if(k==='seal')c.seal=1;if(k==='secret')c.secret=(c.secret||0)+1;
 K3qCheck();}
function K3qProg(q,c){const t=q.t,L=[];const fl=Z&&Z.kind==='dungeon'?Z.floor:0;c.floor=Math.max(c.floor||0,fl);
 if(t.floor)L.push([Math.min(c.floor,t.floor),t.floor]);if(t.kill)L.push([Math.min(c.kill||0,t.kill),t.kill]);if(t.elite)L.push([Math.min(c.elite||0,t.elite),t.elite]);if(t.salvage)L.push([Math.min(c.salvage||0,t.salvage),t.salvage]);
 if(t.secret)L.push([Math.min(c.secret||0,t.secret),t.secret]);if(t.eqRare)L.push([Object.values(P.eq||{}).some(it=>it&&it.rar>=2)?1:0,1]);if(t.sup)L.push([Object.values(P.sup||{}).some(a=>a&&a.some&&a.some(Boolean))?1:0,1]);
 for(const k of['cur','mid','boss','seal'])if(t[k])L.push([c[k]?1:0,1]);return L;}
function K3qCheck(){const s=K3qS(),q=K3qCur();if(!q)return;const L=K3qProg(q,s.c);if(L.every(([a,b])=>a>=b)&&!s.ready){s.ready=1;bigMsg('GÖREV TAMAM · '+q.n,'#ffc050');banner(q.n,'Kâhin Sigrun\'a dön · ödülün seni bekliyor');sfx('vo_win');save();}}
function K3qReward(q){const b=P.qb;b.my=+(b.my+1).toFixed(2);b.dv=+(b.dv+.1).toFixed(2);dropGold(Math.round(120*(1+P.lvl*.4)),P.x+1,P.z);
 const idx=K3QS.indexOf(q);if(idx>=5)CAD418.fixed(makeGear(Math.max(2,P.lvl+1),chance(.4)?4:3),P.x-1,P.z);if(idx===7&&chance(.5))CAD418.fixed(makeMythic(Math.max(3,P.lvl)),P.x,P.z+1);if(idx===9){CAD418.fixed(makeMythic(Math.max(3,P.lvl+2)),P.x,P.z+1);if(chance(.25))CAD418.fixed(makeDivine(Math.max(3,P.lvl+2)),P.x+1,P.z+1);}
 banner('Mühür kırıldı: '+q.n,`Kalıcı: Mitik şansı +%1 (toplam %${b.my}) · İlahi şansı +%0,1 (toplam %${b.dv.toFixed(1)})`);sfx('myth');ringFx(P.x,P.z,0xffc050,.3,5,.8);}
function K3selviTalk(){const s=K3qS();const q=K3QS[s.i];if(!q){say('Kâhin Sigrun',['Bütün mühürleri kırdın. Artık ben senden öğreneceğim.'],'#d0a0ff');return;}
 if(!s.on){s.on=1;s.c={};s.ready=0;for(const l of q.giver)say('Kâhin Sigrun',[l],'#d0a0ff');if(q.gift)after(.5,()=>q.gift());msg('<b style="color:#ffc050">Yeni görev · '+q.n+'</b>: '+q.goal);save();return;}
 K3qCheck();if(s.ready){say('Kâhin Sigrun',[q.done],'#d0a0ff');K3qReward(q);s.i++;s.on=0;s.ready=0;s.c={};save();if(K3QS[s.i])after(2,()=>msg('<b style="color:#d0a0ff">Sigrun</b> seni yeniden çağırıyor: '+K3QS[s.i].n));return;}
 const L=K3qProg(q,s.c);say('Kâhin Sigrun',['Henüz değil. '+q.goal+' — '+L.map(([a,b])=>a+'/'+b).join(' · ')],'#d0a0ff');}
function w6Sigrun(z){const x=43,y=38;const fp=freeSpot(z,x,y);const rig=buildRig({rig:'hum',col:0x3a1e4e,skin:0xc8a898,eye:0xe8e0ff,hood:0x2a1240,cloak:0x2a1240,wpn:'staff'});rig.holdStaff=1;
 rig.root.position.set(fp.x,0,fp.z);rig.yaw.rotation.y=Math.atan2(30-fp.x,26-fp.z);z.group.add(rig.root);z.anim.push({t:'npc',r:rig});z.lights.push({x:fp.x,y:2.2,z:fp.z,c:0xb070ff,i:1.6,r:6});
 const lab={x:fp.x,y:2.6,z:fp.z,t:'Kâhin Sigrun',sub:'Külün On Mührü'};z.labels.push(lab);z.selvi={lab};
 z.inter.push({kind:'selvi',x:fp.x,z:fp.z,r:2,get label(){const s=K3qS();return s.ready?'Kâhin Sigrun · ödülü al':s.on?'Kâhin Sigrun · görev':'Kâhin Sigrun · yeni görev';},g:rig.root,act(){npcFace144(rig,P.x-fp.x,P.z-fp.z);K3selviTalk();}});}

/* olay kancaları */
{const _k=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_k(e,s,i);if(!e||w||e.summon||!inDungeon())return;K3qEvent('kill',e);if(e.mid)K3qEvent('mid');else if(e.boss&&Z.boss)K3qEvent('boss');};}
{const _sv=salvage;salvage=function(it){const n=P.inv.length;const r=_sv.apply(this,arguments);if(P.inv.length<n)K3qEvent('salvage');return r;};}
{const _ac=applyCurrency;applyCurrency=function(){const r=_ac.apply(this,arguments);K3qEvent('cur');return r;};}
{const _ds=descend;descend=function(){const sealed=Z&&Z.w3seal;const f0=Z&&Z.floor;_ds.apply(this,arguments);if(sealed&&Z&&Z.floor!==f0)K3qEvent('seal');};}
{XTICK.push(()=>{const s=P&&P.qs;if(!s||!s.on)return;const n=P.rec&&P.rec.sec||0;if(s.c.sec0==null)s.c.sec0=n;s.c.secret=n-s.c.sec0;});}
let K3QT=0;XTICK.push(dt=>{K3QT+=dt;if(K3QT<1)return;K3QT=0;if(P&&P.qs&&P.qs.on)K3qCheck();});
/* ödül: kalıcı mitik/ilahi şansı (seçkin, patron ve sandık düşüşlerinde) */
{const _dl=dropLoot;dropLoot=function(x,z,rar,boss){_dl.apply(this,arguments);const b=P&&P.qb;if(!b||(!boss&&rar<2))return;const il=(Z&&Z.alvl)||P.lvl;if(b.my>0&&chance(b.my/100))dropItem(makeMythic(il),x+R(-1,1),z+R(-1,1));if(b.dv>0&&chance(b.dv/100))dropItem(makeDivine(il,pick(['weapon','armor','helm','ring'])),x+R(-1,1),z+R(-1,1));};}
/* takipçi */
{const _xh6=xhud;xhud=function(dt){_xh6(dt);const el=$('#xhud');if(!el)return;const s=P&&P.qs,q=s&&s.on&&K3QS[s.i];let ex=el.querySelector('.xq');if(!q){if(ex)ex.remove();return;}const L=K3qProg(q,s.c);const t=(s.ready?'✓ ':'◆ ')+q.n+(s.ready?' · Sigrun\'a dön':' · '+L.map(([a,b])=>a+'/'+b).join(' '));if(!ex){el.insertAdjacentHTML('beforeend',`<span class="xc x2 xq" style="color:#d0a0ff"></span>`);ex=el.querySelector('.xq');}if(ex.textContent!==t)ex.textContent=t;};}
/* görev defteri: L / komuta menüsü */
function K3qBook(){const s=K3qS(),b=P.qb;modal(`<div class="rcbox" style="max-width:560px;max-height:80vh;overflow:auto"><h3 style="font-family:Cinzel,serif;color:#d0a0ff">Külün On Mührü</h3><p style="color:#a19380">Kâhin Sigrun · Kül Kalesi, eski meydanın güneyi. Kalıcı ödüller: Mitik +%${b.my} · İlahi +%${(b.dv||0).toFixed(1)}</p>${K3QS.map((q,i)=>`<div style="padding:7px 0;border-top:1px solid #3a2a1a;opacity:${i>s.i?.4:1}"><b style="color:${i<s.i?'#9fe07a':i===s.i?'#ffc050':'#a19380'}">${i<s.i?'✓':i===s.i?'◆':'·'} ${q.n}${q.tut?' <small style="color:#d9b27a">rehber</small>':''}</b><br><small>${i<=s.i?q.goal:'mühürlü'}</small></div>`).join('')}<button data-qb style="margin-top:10px;padding:8px 16px;background:#222;border:1px solid #555;border-radius:8px;color:#ccc">Kapat</button></div>`,o=>{o.querySelector('[data-qb]').onclick=modalClose;});}
addEventListener('keydown',e=>{if(MODE==='play'&&!e.repeat&&e.code==='KeyL')K3qBook();});
setTimeout(()=>{try{if(typeof CMDS!=='undefined'&&!CMDS.some(c=>c[1]==='Görev Defteri'))CMDS.push(['❡','Görev Defteri','L',()=>K3qBook()]);}catch(e){}},600);
/* ilk kez kasabaya girene Sigrun'u işaret et */
{let told=0;XTICK.push(()=>{if(told||!Z||Z.kind!=='town'||MODE!=='play'||!P)return;const s=K3qS();if(s.i===0&&!s.on){told=1;after(6,()=>msg('<b style="color:#d0a0ff">Kâhin Sigrun</b> meydanın güneyinde seni bekliyor · mor ışık'));}else told=1;});}
SYSL.push(['❡','Külün On Mührü','Kâhin Sigrun\'un 10 parçalık görev serisi (ilk 5\'i eşya rehberi). Her görev kalıcı olarak mitik şansını +%1, ilahi şansını +%0,1 artırır (seçkin, patron ve sandık düşüşlerinde). Defter: L. Şehir 3 katına çıktı: Çarşı Mahallesi, Duvar Bahçeleri & Mezarlık, Kanal Rıhtımı.',null]);
/* yerinde genişlet: eski zemin/duvar örneklerini kaldır, ızgarayı büyüt, karoları yeniden diz, yeni evleri kur (temeliyle birlikte kuyuya dönük, +%50 büyük) */
function w6Houses(z){const roofM=[mkMat(0x5a2418),mkMat(0x3a2a22),mkMat(0x2a3440)],wallM=actMats('town').wall,winM=new THREE.MeshBasicMaterial({color:0xffc060}),doorM=mkMat(0x3a2414),M=propMats();
 z.houses.filter(h=>h.n3).forEach((hs,i)=>{const g=new THREE.Group(),hh=R(3.3,4.6),cx=hs.cx!=null?hs.cx:hs.x+hs.w/2,cz=hs.cz!=null?hs.cz:hs.y+hs.h/2,ry=hs.ry!=null?hs.ry:Math.atan2(30-cx,26-cz);
  g.position.set(cx,0,cz);g.rotation.y=ry;g.userData.n3h=1;
  /* taş temel + kapı eşiği (binayla birlikte kuyuya döner) */
  mesh(RG.box,M.stoneD,g,0,.28,0,hs.w+.8,.56,hs.h+.8);
  mesh(RG.box,wallM,g,0,.5+hh/2,0,hs.w-.15,hh,hs.h-.15);
  const rf=mesh(new THREE.ConeGeometry(1,1,4),roofM[i%3],g,0,.5+hh+1.25,0,Math.max(hs.w,hs.h)*.8,2.5,Math.max(hs.w,hs.h)*.8);rf.rotation.y=Math.PI/4;rf.scale.z=rf.scale.x*hs.h/hs.w;
  const fz=hs.h/2+.02;mesh(RG.box,M.stone,g,0,.18,fz+.45,2.2,.36,.75);mesh(RG.box,doorM,g,0,.5+1.05,fz,1.15,2.1,.08);
  for(let k=-1;k<=1;k+=2)mesh(FXG.plane,winM,g,k*Math.min(hs.w/2-1.1,2.4),.5+2.15,fz+.02,.65,.8);
  mesh(RG.box,M.woodD,g,0,.5+hh+.06,0,hs.w+.3,.2,hs.h+.3);if(chance(.6))mesh(RG.box,M.stoneD,g,hs.w*.25,.5+hh+1.8,-hs.h*.15,.55,1.6,.55);z.group.add(g);});}
function w6Rebuild(){const z=TOWN;if(!z||z.w6x)return;z.w6x=1;const A=actMats('town');const mats=new Set([].concat(A.floor||[],A.wall,A.cap).filter(Boolean));
 for(const o of z.group.children.slice())if(o.isInstancedMesh&&mats.has(o.material))z.group.remove(o);
 w6Expand(z);buildTiles(z);w6Houses(z);w6Town(z);w6Npcs(z);w6Sigrun(z);}
try{w6Rebuild();}catch(e){console.warn('town3',e);}
