 // 50 existing canon paintings. [asset stem, title TR/EN, note TR/EN]
 // See docs/wiki/index.html artbook and atlas59 figures (viki-*).
 const rows297=[
  ['g-01','Kül Kalesi','Ashen Keep','Ostrel’in batı kıyısındaki kaleye eski haritalar Brorest der.','Old maps call this keep on Ostrel’s west coast Brorest.'],
  ['g-02','Meydan ve Kül Kuyusu','Square and Ash Well','Büyük Kapak çatlayınca meydanda onun yerini zincirli kafes aldı.','When the Great Lid cracked, the chained cage took its place in the square.'],
  ['g-03','İki Kül','The Two Ashes','Sıcak kül kuyudan yükselir. Soğuk kül gökten iner.','Warm ash rises from the well. Cold ash falls from the sky.'],
  ['g-04','Taşkın Gecesi','Night of the Flood','1066’da su katakomblara doldu. Taşkın Gecesi’nin izleri hâlâ orada.','In 1066, water flooded the catacombs. Traces of that night remain.'],
  ['g-05','Kül Mahzeni','Ash Crypt','İlk elli kata Külün On Mührü derler.','The first fifty floors are called the Ten Seals of Ash.'],
  ['g-06','Boğuk Katakomblar','Muffled Catacombs','Su basmış manastır mezarlığında suyun altından bir çan duyulur.','A bell sounds below the water in the flooded monastery graveyard.'],
  ['g-07','Solgun Orman','Pale Forest','Bu renksiz yeraltı ormanında kökler tavandan sarkar.','Roots hang from the ceiling in this colorless underground forest.'],
  ['g-08','Kızıl Dökümhane','Crimson Foundry','Köz ışığı geçitlerdeki eski döküm izlerini ele verir.','Ember light reveals old cast marks along the passageways.'],
  ['g-09','Kemik Katedrali','Bone Cathedral','Buradaki sütunlar taştan değil, kemikten.','The pillars here are made of bone, not stone.'],
  ['g-10','Kapı Bekçisi Hask','Hask the Gatekeeper','Hask, kafesin indiği ilk kapıda nöbet tutar.','Hask guards the first gate below the cage.'],
  ['g-11','Mezar Kralı Vorh','Vorh the Tomb King','Kül Mahzeni’nin derinliğinde Vorh’un tahtı durur.','Vorh’s throne stands deep in the Ash Crypt.'],
  ['g-12','Rahibe Ilse','Sister Ilse','Taşkın Gecesi’nden kalan anlatılarda Ilse’nin adı geçer.','Sister Ilse is named in accounts of the Night of the Flood.'],
  ['g-13','Kök Ana Verdra','Verdra the Root Mother','Solgun Orman’ın kökleri arasında Kök Ana Verdra yaşar.','Verdra the Root Mother lives among the roots of the Pale Forest.'],
  ['g-14','Demirci Ana Kethra','Kethra the Smith Mother','Dökümhane kayıtlarında Kethra’nın adı eski ocaklarla birlikte anılır.','The foundry records name Kethra alongside the old furnaces.'],
  ['g-15','Kül Piskoposu Aurel','Aurel the Ash Bishop','Aurel’in adı Kemik Katedrali’nin kayıtlarında geçer.','Aurel is named in the records of the Bone Cathedral.'],
  ['g-16','Ostrel’in Savaşçıları','Fighters of Ostrel','Pas Şövalyesi yakın dövüşte, Fırtına Cadısı menzilde güçlüdür.','The Rust Knight excels up close; the Storm Witch at range.'],
  ['g-17','Ostrel’in Armaları','Crests of Ostrel','Konsey, loncalar ve kıyıdaki topluluklar kendi armalarını taşır.','The Council, guilds, and coastal factions carry their own crests.'],
  ['g-18','Rehber Thyra','Thyra the Guide','Rıhtımda yeni gelenleri Thyra karşılar.','Thyra greets newcomers at the harbor.'],
  ['g-19','Demirci Aldrek','Aldrek the Smith','Aldrek’in çekicinde eskiden kalma bir Ozan damgası vardır.','Aldrek’s hammer bears an old Bard’s mark.'],
  ['g-20','Hanın Köşesi','The Inn Corner','Mavi camlı lambaların altında köşedeki yer Sig’indir.','Sig sits in the corner beneath the blue glass lamps.'],
  ['g-21','Üç Çizgi ve Halka','Three Lines and a Ring','Sigvald’ın işareti taşın üstünde üç çizgi ve bir halka.','Sigvald’s mark on the stone is three lines and a ring.'],
  ['muhur-01','Kafes Ağzı','Mouth of the Cage','Kafesin indiği yerde ilk mührün eski taşları başlar.','The first seal’s old stones begin where the cage comes down.'],
  ['muhur-02','Zincirli Manastır','Chained Monastery','İkinci mührün manastırında duvarlara zincirler tutturulmuş.','Chains are fastened to the monastery walls at the second seal.'],
  ['muhur-03','Mum Galerisi','Candle Gallery','Üçüncü mührün taşlarında mum ışığı dolaşır.','Candlelight moves across the stones of the third seal.'],
  ['muhur-04','Kurak Sarnıç','Dry Cistern','Sarnıcın taşları yerinde durur, suyu çoktan çekilmiş.','The cistern stones remain, long after the water receded.'],
  ['muhur-05','Mühür Avlusu','Seal Courtyard','Büyük Kapak’ın ilk muhafızı bu avluda anılır.','The courtyard remembers the first guardian of the Great Lid.'],
  ['muhur-06','Akordu Bozuk Salonlar','Out-of-Tune Halls','Bu salonlarda Kör Kemancı’nın adı duvardan duvara dolaşır.','The Blind Fiddler’s name passes from wall to wall in these halls.'],
  ['muhur-07','Islak Taş','Wet Stone','Katakomb suyu burada ilk kez taşların arasından sızar.','Catacomb water first seeps through the stone here.'],
  ['muhur-08','Üç Çizgi Bir Halka','Three Lines and a Ring','Sigvald otuz yedinci katta kırk gün kaldı.','Sigvald spent forty days on the thirty-seventh floor.'],
  ['muhur-09','Kâtipler Mezarı','Scribes’ Tomb','Antlaşma’ya tanıklık edenlerin adları kemiğe yazılı.','The witnesses to the Covenant had their names written on bone.'],
  ['viki-kiyi-01','Kara Yağış’ta Rıhtım','Harbor in the Blackfall','Batı kıyısına gelen gemiler ilk olarak bu rıhtıma bağlanır.','Ships reaching the west coast first moor at this harbor.'],
  ['viki-kiyi-02','Yolcunun Ambarı','Passenger Hold','Ostrel’e gelen yolcular karaya burada, ambarın dar basamaklarından çıkar.','Passengers arriving at Ostrel come ashore from the hold up narrow stairs.'],
  ['viki-kiyi-03','Kaleye Çıkan Yol','Road to the Keep','Rıhtımdan meydana çıkan yol kalenin halkalarını birbirine bağlar.','The road from harbor to square joins the rings of the keep.'],
  ['viki-kiyi-04','Konsey Halkası','Council Ring','Konsey halkası Meydan’ı çevreler, Kazanç halkasının içinde kalır.','The Council Ring surrounds the Square and sits inside the Fortune Ring.'],
  ['viki-kiyi-05','Aldrek’in Ocağı','Aldrek’s Forge','Aldrek, meydana kurulan Büyük Kapak’ı kendi ocağında dövdü.','Aldrek forged the Great Lid that once sat in the square.'],
  ['viki-kiyi-06','Mavi Lambalı Han','Blue-Lamp Inn','Hancı Brann’ın ışıkları, Rıhtım’dan gelenlere yolu belli eder.','Innkeeper Brann’s lights show the way to those coming up from the harbor.'],
  ['viki-kiyi-07','Wenna’nın Tezgâhı','Wenna’s Stall','Wenna’yı çevrede tuz pastiliyle tanırlar.','Wenna is known around the keep for her salt pastilles.'],
  ['viki-kiyi-08','Irgat Kulübesi','Winch House','Kül Kuyusu’nun kafesi, meydandaki ırgat ve zincirle iner.','The Ash Well’s cage lowers on the square’s winch and chain.'],
  ['viki-kiyi-09','Kül Arenası','Ash Arena','Kül Arenası kuyu şaftının üstüne kurulmuş.','The Ash Arena was built over the well shaft.'],
  ['viki-inis-01','Kafesin İçinden','Inside the Cage','Tepede kalan meydana zincirin arasından son kez bakılır.','The square above can still be seen through the cage chains.'],
  ['viki-inis-02','Nefes Cebi','Breathing Pocket','İnenler nefes cebini kısa bir durak olarak kullanır.','Those descending use the breathing pocket as a brief stop.'],
  ['viki-inis-03','Dinlenme Taşı','Rest Stone','Kafesten inenler güvenli odanın taşlarında soluklanır.','Those coming down in the cage rest on the stones of the safe room.'],
  ['viki-inis-04','Sönmüş Talim Alanı','Dark Training Ground','İlk inişin izleri arasında eski talim alanı da vardır.','The old training ground is among the traces of the first descent.'],
  ['viki-inis-05','Kırık Zincir Gözü','Broken Chain Link','Aşağıdaki yolu gösteren zincirden eski bir halka kalmış.','An old link remains from the chain that marks the way below.'],
  ['viki-inis-06','Tebeşir İzleri','Chalk Marks','Aşağıda zincir yolu gösterir. Dönüşte tebeşir izlerine bakılır.','Below, the chain marks the way down. Chalk marks guide the return.'],
  ['viki-inis-07','Bekçi Sandığı','Guard’s Chest','Bekçinin sandığı iniş güzergâhında yolcuların anıp durduğu bir işaret.','Travelers often mention the guard’s chest as a landmark along the descent.'],
  ['viki-inis-08','Adsız Yoldaş','Nameless Companion','Eski iniş levhası bu yolcunun adını yazmaz.','The old plate of the descent does not record this traveler’s name.'],
  ['viki-inis-09','Kafese Dönüş','Return to the Cage','Duvara iz kazıyanlar dönüşte kendi izlerini görmeyi iyiye yorar.','Those who mark the walls consider it good luck to see their mark on the way back.'],
  ['viki-yuzler-03','Gözcü Aldis','Aldis the Watcher','Eski kıyı kayıtlarında Aldis’in adı gözcüler arasında geçer.','Old coastal records name Aldis among the watchers.'],
  ['viki-yuzler-04','Kâhin Sigrun','Sigrun the Seer','Sigrun yazdığı her şeyi iki kez yazar.','Sigrun writes everything twice.']
 ];
 const art297=new Map(rows297.map(r=>[r[0],{art:'assets/artbook/'+r[0]+'.webp',credit:r.slice(1,3),lore:r.slice(3,5)}]));
 const townPool297=['g-01','g-02','g-03','viki-kiyi-01','g-18','viki-kiyi-05','g-19','viki-kiyi-03','viki-kiyi-02','g-16','viki-kiyi-04','viki-kiyi-06','g-20','viki-kiyi-07','viki-kiyi-08','viki-kiyi-09','g-17','viki-yuzler-03','viki-yuzler-04'];
 const cryptPool297=['g-05','viki-inis-01','viki-inis-02','viki-inis-03','viki-inis-04','viki-inis-05','viki-inis-06','viki-inis-07','viki-inis-08','viki-inis-09'];
 const latePools297=[null,['g-06','g-04'],['g-07'],['g-08'],['g-09']];
 const actBoss297=[['g-11'],['g-12'],['g-13'],['g-14'],['g-15']];
 const artVisits297=new Map();
 let copyCount297=0;
 function chooseArt297(d,q){
  const low=LOW||SET.q==='low'||SET.bat;
  if(low||typeof KM2D!=='undefined')return null; // keep the known one-art fallback
  let pool,key;
  if(d.id==='town'){pool=townPool297;key='town';}
  else if(d.act===0){
   const f=Number(d.id.slice(6)),seal=Math.floor((f-1)/5)+1;
   key='act0-'+seal;
   const plate='muhur-0'+seal;
   pool=f===50?[...actBoss297[0],'g-05','g-21']:seal===10?['g-21','g-05']:
    seal===1?[...cryptPool297,'muhur-01','g-10']:seal===8?[plate,'g-21','g-05']:[plate,'g-05'];
  }else{
   key='act'+d.act+(d.boss?'boss':'');
   if(!latePools297[d.act])return null;
   pool=d.boss?[...actBoss297[d.act],...latePools297[d.act]]:latePools297[d.act];
  }
  const n=artVisits297.get(key)||0;artVisits297.set(key,(n+1)%pool.length);
  return art297.get(pool[n%pool.length])||null;
 }
 const townTips297=[
  ['Meydandaki Kül Kuyusu’ndan mahzene inebilirsin.','Use the Ash Well in the square to descend into the crypt.'],
  ['Demirci Aldrek, ekipman seçeneklerini meydanda gösterir.','Aldrek the smith can show your equipment options in the square.'],
  ['Can, mana ve iksirlerini alt HUD’dan takip et.','Track health, mana, and flasks on the lower HUD.'],
  ['Envanterinde seçtiğin eşyayı kuşanmadan önce üstündekiyle karşılaştır.','Compare an item in your inventory with your equipped gear before putting it on.']
 ];
 const cryptTips297=[
  ['Kat Bekçisi’nin sandığını açınca çıkış etkinleşir.','Open the Floor Guard’s chest to activate the exit.'],
  ['Güvenli odada Dinlenme Taşı’nın defterinden ipuçlarını açabilirsin.','Open the rest stone journal in a safe room to read tips.'],
  ['Düşman saldırısının yer çizgisini görürsen çizginin dışına adım at.','Step out of an enemy’s ground marker before the attack lands.'],
  ['Canın azaldığında alt HUD’daki can iksirini kullan.','Use the life flask on the lower HUD when your health runs low.'],
  ['Pas Şövalyesi yakın, Fırtına Cadısı uzak mesafede güçlü. Beceri menzilini gözet.','The Rust Knight excels nearby and the Storm Witch at range. Mind your skill’s reach.']
 ];
 function setCaption297(q,page){
  const p=node().lastElementChild.children[2];
  const line=text(q.copy297[page]);
  const tip=(q.copySeq297+page)%2===1||!q.copyLore297;
  p.textContent=line?(T16(tip?'İpucu · ':'Kronik · ',tip?'Tip · ':'Chronicle · ')+line):'';
  p.hidden=!p.textContent;
 }
