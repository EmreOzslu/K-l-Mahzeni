/* ================= VERİ 1: elementler, nadirlik, elit/aura/sunak, para birimleri, eşya tabanları (BASES), özellikler (AFF), benzersizler (UNI/BUNI) ================= */
const ELS=['phys','fire','cold','light'];
const ELN={phys:'fiziksel',fire:'ateş',cold:'soğuk',light:'yıldırım'};
const ELC={phys:'#f2ece0',fire:'#ff9a4a',cold:'#8fe0ff',light:'#f0e070'};
const RARN=['Normal','Büyülü','Nadir','Efsanevi','Eşsiz'];

/*ACTS_ENEMY_BOSS moved to 02b*/
const ELITE={vamp:{n:'Vampirik',c:'#ff5a5a'},hiz:{n:'Hızlı',c:'#9fff9f'},buz:{n:'Donmuş',c:'#8fe0ff'},ates:{n:'Alevli',c:'#ff9a4a'},kalkan:{n:'Kalkanlı',c:'#ffe080'},isin:{n:'Işınlanan',c:'#d090ff'},dirc:{n:'Dirençli',c:'#c0c0c0'}};
const RN1=['Kan','Kül','Gölge','Çürük','Kemik','Fırtına','Yas','Kuzgun','Mezar','Pas','Kor','Sis','Diken','Ölü'],RN2=['Pençesi','Yemini','Fısıltısı','Dişi','Mührü','Sancısı','Ağıdı','Kabuğu','Çanı','Gözü','Kalbi','Yarası','Teli','Ayini'];

/*skills moved to 02b*/
const AURAS={
 ates:{n:'Ateş Bilgesi',sp:30,lvl:3,d:'%30 daha fazla ateş hasarı, +%10 tutuşturma',st:{fireMore:30,ignite:10}},
 buz:{n:'Buz Kalesi',sp:30,lvl:7,d:'%30 daha fazla soğuk hasar, %30 donma birikimi',st:{coldMore:30,freezeP:30}},
 ritim:{n:'Savaş Ritmi',sp:30,lvl:10,d:'%12 daha hızlı saldırı ve büyü',st:{aspd:12,cspd:12}},
 vahset:{n:'Kan Vahşeti',sp:30,lvl:13,d:'%30 daha fazla fiziksel hasar, %30 sersemletme',st:{physMore:30,stunP:30}},
 firtina:{n:'Fırtına Örtüsü',sp:30,lvl:16,d:'%30 daha fazla yıldırım, +%10 şok',st:{lightMore:30,shock:10}}
};
const SHRINES={
 olum:{n:'Ölümcül Mabet',c:0xff4040,d:'Tüm vuruşlar kritik'},
 topcu:{n:'Topçu Mabedi',c:0xff9a30,d:'Otomatik ateş topları'},
 koruma:{n:'Koruma Mabedi',c:0xffe080,d:'Hasar almazsın'},
 hirs:{n:'Hırs Mabedi',c:0xf1c15a,d:'Vuruşlar altın saçar'},
 kanal:{n:'Kanal Mabedi',c:0x60a0ff,d:'Beceriler bedava, beklemeler yarı'},
 hiz:{n:'Hız Mabedi',c:0x60ffa0,d:'%50 daha hızlı hareket ve saldırı'}
};
const TIERS=[
 {n:'I · Hikâye',hp:.75,dmg:.7,xp:1,drop:1,res:0},
 {n:'II · Zorlu',hp:1.15,dmg:1.05,xp:1.25,drop:1.15,res:-10},
 {n:'III · Kâbus',hp:2,dmg:1.55,xp:1.6,drop:1.4,res:-25,req:2,rq:'2. bölgenin patronunu yen'},
 {n:'IV · İşkence',hp:3.2,dmg:2.1,xp:2,drop:1.8,res:-40,req:5,rq:'Son bölgenin patronunu yen'}
];
const CURR={
 wis:{n:'Teşhis Parşömeni',s:'Teşhis',d:'Eşyayı tanımlar',w:40},
 trans:{n:'Bakır Kor',s:'Bakır',d:'Normal eşyayı büyülüye çevirir',w:22},
 aug:{n:'Harlama Koru',s:'Harlama',d:'Büyülü eşyaya özellik ekler',w:18},
 alch:{n:'Ocak Küresi',s:'Ocak',d:'Normal eşyayı nadire çevirir',w:7},
 regal:{n:'Hüküm Küresi',s:'Hüküm',d:'Büyülü eşyayı nadire yükseltir',w:6},
 chaos:{n:'Girdap Küresi',s:'Girdap',d:'Nadir eşyada bir özelliği silip yenisini ekler',w:5},
 exalt:{n:'Yüceltme Mührü',s:'Yüceltme',d:'Nadir eşyaya yeni özellik ekler',w:2.5},
 divine:{n:'Kusursuz Kor',s:'Kusursuz',d:'Özellik değerlerini yeniden atar',w:.8},
 vaal:{n:'Lanet Mührü',s:'Lanet',d:'Eşyayı bozar. Sonuç öngörülemez.',w:2},
 whet:{n:'Bileme Taşı',s:'Bileme',d:'Silah kalitesini %5 artırır',w:10},
 scrap:{n:'Zırhçı Hurdası',s:'Hurda',d:'Zırh kalitesini %5 artırır',w:10},
 splinter:{n:'Yarık Kıymığı',s:'Kıymık',d:'Simyacıda takas edilir',w:0}
};
const CHARMS={
 buz:{n:'Buz Tılsımı',d:'Donunca ya da ağır soğuyunca tetiklenir: temizler, 4 sn soğuk bağışıklığı',trig:'chill'},
 kor:{n:'Kor Tılsımı',d:'Tutuşunca tetiklenir: söndürür, 4 sn +%40 ateş direnci',trig:'ign'},
 top:{n:'Topraklama Tılsımı',d:'Şoklanınca tetiklenir: temizler, 4 sn şok bağışıklığı',trig:'shock'},
 kan:{n:'Kan Tılsımı',d:'Can %35\'in altına inince: 2 sn içinde %30 can',trig:'low'},
 kac:{n:'Kaçış Tılsımı',d:'Nadir ya da patron vurunca: 4 sn %30 hareket hızı',trig:'elite'}
};
const WMODS=[
 {k:'mlife',t:'Canavarlar %{v} daha fazla cana sahip',a:30,b:60,q:8},
 {k:'mdmg',t:'Canavarlar %{v} daha fazla hasar verir',a:15,b:35,q:8},
 {k:'mspd',t:'Canavarlar %{v} daha hızlı',a:10,b:25,q:6},
 {k:'rares',t:'+{v} nadir canavar',a:1,b:3,q:10},
 {k:'packs',t:'%{v} daha fazla canavar',a:20,b:50,q:10},
 {k:'breach',t:'Bölgede bir Yarık bulunur',a:1,b:1,q:6},
 {k:'shrines',t:'+{v} mabet',a:1,b:2,q:4},
 {k:'eleRes',t:'Oyuncu dirençleri -%{v}',a:10,b:25,q:6},
 {k:'lessRegen',t:'Oyuncu %{v} daha az can yeniler',a:30,b:60,q:5},
 {k:'fireAdd',t:'Canavarlar %{v} ek ateş hasarı verir',a:20,b:40,q:6}
];

/* ---------- items ---------- */
const EQS=['weapon','helm','armor','gloves','boots','belt','amulet','ring1','ring2'];
const SLN={weapon:'Silah',helm:'Miğfer',armor:'Zırh',gloves:'Eldiven',boots:'Çizme',belt:'Kemer',amulet:'Kolye',ring:'Yüzük',ring1:'Yüzük',ring2:'Yüzük'};
const GSLOTS=['weapon','helm','armor','gloves','boots','belt','amulet','ring'];
const DEFM={armor:1,helm:.5,gloves:.35,boots:.35};
const BASES={
 weapon:[{n:'Paslı Kılıç',m:'sword',imp:{physFlat:[3,6]}},{n:'Kemik Balta',m:'axe',imp:{physFlat:[4,8],aspd:[-5,-5]}},{n:'Kıvrık Hançer',m:'dagger',imp:{physFlat:[2,5],crit:[3,3]}},
  {n:'Mezar Gürzü',m:'mace',imp:{physFlat:[4,9],stunP:[25,25]}},{n:'Kül Asası',m:'staff',imp:{physFlat:[2,4],spellP:[15,25]}},{n:'Kemik Değnek',m:'wand',imp:{spellP:[20,30],cspd:[5,5]}}],
 helm:[{n:'Deri Başlık',d:'eva'},{n:'Demir Miğfer',d:'arm'},{n:'Rahip Kukuletası',d:'es'}],
 armor:[{n:'Deri Yelek',d:'eva'},{n:'Zincir Zırh',d:'arm'},{n:'Yırtık Cübbe',d:'es'},{n:'Ayin Zırhı',d:'armes'}],
 gloves:[{n:'Sargı Eldiven',d:'eva'},{n:'Demir Eldiven',d:'arm'},{n:'İpek Eldiven',d:'es'}],
 boots:[{n:'Yol Çizmesi',d:'eva'},{n:'Demir Çizme',d:'arm'},{n:'Keçe Pabuç',d:'es'}],
 belt:[{n:'Deri Kemer',imp:{charm:[1,1]}},{n:'Ağır Kemer',imp:{charm:[1,1],life:[10,20]}},{n:'Ayin Kuşağı',imp:{charm:[2,2]}}],
 amulet:[{n:'Kehribar Kolye',imp:{life:[10,20]}},{n:'Diş Kolye',imp:{physP:[8,12]}},{n:'Ay Taşı Kolye',imp:{mana:[10,18]}},{n:'Yeşim Kolye',imp:{eva:[15,25]}}],
 ring:[{n:'Demir Yüzük',imp:{physFlat:[1,3]}},{n:'Yakut Yüzük',imp:{fireRes:[12,18]}},{n:'Safir Yüzük',imp:{coldRes:[12,18]}},{n:'Topaz Yüzük',imp:{lightRes:[12,18]}},{n:'Mercan Yüzük',imp:{life:[10,18]}},{n:'Kemik Yüzük',imp:{crit:[1,2]}}]
};
const AFF=[
 {k:'life',t:'+{v} maksimum can',a:8,b:20,w:10,adj:'Dayanıklı'},
 {k:'mana',t:'+{v} maksimum mana',a:6,b:14,w:7,adj:'Derin'},
 {k:'es',t:'+{v} maksimum enerji kalkanı',a:6,b:16,w:6,sl:['helm','armor','gloves','boots','amulet','ring','belt'],adj:'Mühürlü'},
 {k:'armor',t:'+{v} zırh',a:8,b:22,w:7,sl:['helm','armor','gloves','boots','belt'],adj:'Sağlam'},
 {k:'eva',t:'+{v} kaçınma',a:8,b:22,w:7,sl:['helm','armor','gloves','boots','amulet'],adj:'Çevik'},
 {k:'physFlat',t:'Saldırılara +{v} fiziksel hasar',a:2,b:5,w:7,sl:['weapon','gloves','ring','amulet'],adj:'Keskin'},
 {k:'fireFlat',t:'+{v} ateş hasarı ekler',a:2,b:5,w:5,sl:['weapon','gloves','ring','amulet'],adj:'Kızgın'},
 {k:'coldFlat',t:'+{v} soğuk hasar ekler',a:2,b:5,w:5,sl:['weapon','gloves','ring','amulet'],adj:'Buzlu'},
 {k:'lightFlat',t:'+{v} yıldırım hasarı ekler',a:1,b:7,w:5,sl:['weapon','gloves','ring','amulet'],adj:'Çakan'},
 {k:'physP',t:'%{v} artırılmış fiziksel hasar',a:8,b:20,p:1,w:6,sl:['weapon','amulet','gloves'],adj:'Acımasız'},
 {k:'fireP',t:'%{v} artırılmış ateş hasarı',a:8,b:20,p:1,w:5,sl:['weapon','amulet','ring','helm'],adj:'Yakıcı'},
 {k:'coldP',t:'%{v} artırılmış soğuk hasar',a:8,b:20,p:1,w:5,sl:['weapon','amulet','ring','helm'],adj:'Dondurucu'},
 {k:'lightP',t:'%{v} artırılmış yıldırım hasarı',a:8,b:20,p:1,w:5,sl:['weapon','amulet','ring','helm'],adj:'Gürleyen'},
 {k:'spellP',t:'%{v} artırılmış büyü hasarı',a:8,b:22,p:1,w:6,sl:['weapon','amulet','helm','ring'],adj:'Kadim'},
 {k:'aspd',t:'%{v} artırılmış saldırı hızı',a:4,b:10,p:1,w:5,sl:['weapon','gloves','ring','amulet'],adj:'Atik'},
 {k:'cspd',t:'%{v} artırılmış büyü hızı',a:4,b:10,p:1,w:5,sl:['weapon','amulet','ring','helm'],adj:'Akıcı'},
 {k:'crit',t:'+%{v} kritik vuruş şansı',a:1,b:3,f:1,p:1,w:5,sl:['weapon','amulet','ring','gloves','helm'],adj:'Biçici'},
 {k:'critM',t:'+%{v} kritik hasar çarpanı',a:8,b:22,p:1,w:5,sl:['weapon','amulet','gloves','ring'],adj:'Ölümcül'},
 {k:'move',t:'%{v} artırılmış hareket hızı',a:4,b:9,p:1,w:8,sl:['boots'],adj:'Hafif'},
 {k:'regen',t:'Saniyede {v} can yenilenmesi',a:.6,b:2.4,f:1,w:6,adj:'Onaran'},
 {k:'manaRegen',t:'%{v} artırılmış mana yenilenmesi',a:10,b:30,p:1,w:5,sl:['ring','amulet','helm','weapon'],adj:'Dingin'},
 {k:'leech',t:'Fiziksel hasarın %{v}\'i can olarak emilir',a:.4,b:1.2,f:1,p:1,w:4,sl:['weapon','ring','amulet','gloves'],adj:'Sömüren'},
 {k:'fireRes',t:'+%{v} ateş direnci',a:8,b:18,p:1,w:7,adj:'Tavlı'},
 {k:'coldRes',t:'+%{v} soğuk direnci',a:8,b:18,p:1,w:7,adj:'Ayazkıran'},
 {k:'lightRes',t:'+%{v} yıldırım direnci',a:8,b:18,p:1,w:7,adj:'Yalıtımlı'},
 {k:'allRes',t:'+%{v} tüm elemental dirençler',a:4,b:9,p:1,w:3,sl:['ring','amulet','belt'],adj:'Kutsanmış'},
 {k:'stunP',t:'%{v} artırılmış sersemletme birikimi',a:15,b:35,p:1,w:4,sl:['weapon','gloves','belt'],adj:'Ezici'},
 {k:'freezeP',t:'%{v} artırılmış donma birikimi',a:15,b:35,p:1,w:4,sl:['weapon','ring','amulet','helm'],adj:'Ayazlı'},
 {k:'ignite',t:'+%{v} tutuşturma şansı',a:5,b:12,p:1,w:4,sl:['weapon','ring','amulet','gloves'],adj:'Harlı'},
 {k:'shock',t:'+%{v} şok şansı',a:5,b:12,p:1,w:4,sl:['weapon','ring','amulet','gloves'],adj:'Kıvılcımlı'},
 {k:'luck',t:'%{v} artırılmış şanslı vuruş şansı',a:6,b:15,p:1,w:3,adj:'Talihli'},
 {k:'luckMana',t:'Şanslı Vuruş: %{v} ihtimalle 6 mana kazan',a:8,b:20,p:1,w:3,sl:['weapon','gloves','ring','amulet'],adj:'Uğurlu'},
 {k:'luckVuln',t:'Şanslı Vuruş: %{v} ihtimalle savunmasız bırak',a:8,b:20,p:1,w:3,sl:['weapon','gloves','ring','amulet'],adj:'Yaralayıcı'},
 {k:'spirit',t:'+{v} ruh',a:6,b:12,w:2,sl:['amulet','helm','armor'],adj:'Ruhani'},
 {k:'flaskP',t:'%{v} artırılmış iksir etkisi',a:10,b:25,p:1,w:6,sl:['belt'],adj:'Damıtılmış'},
 {k:'cdr',t:'%{v} bekleme süresi azalması',a:4,b:9,p:1,w:3,sl:['helm','amulet','ring','gloves'],adj:'Sabırlı'},
 {k:'areaP',t:'%{v} artırılmış etki alanı',a:5,b:12,p:1,w:3,sl:['amulet','helm','gloves'],adj:'Geniş'},
 {k:'esP',t:'%{v} artırılmış enerji kalkanı',a:10,b:25,p:1,w:4,sl:['helm','armor','gloves','boots'],adj:'Örülmüş'},
 {k:'armP',t:'%{v} artırılmış zırh',a:10,b:25,p:1,w:4,sl:['helm','armor','gloves','boots'],adj:'Kaplama'},
 {k:'evaP',t:'%{v} artırılmış kaçınma',a:10,b:25,p:1,w:4,sl:['helm','armor','gloves','boots'],adj:'Süzülen'},
 {k:'lifeP',t:'%{v} artırılmış maksimum can',a:3,b:7,p:1,w:3,sl:['armor','belt','amulet'],adj:'Kuvvetli'}
];
const AFFK={};AFF.forEach(a=>AFFK[a.k]=a);
const SPT={extraProj:'Ateş Topu ve Kemik Mızrağı +{v} mermi atar',killNova:'Öldürünce %{v} ihtimalle buz patlaması',manaCost:'Beceriler %{v} daha az mana harcar',
 chillAura:'Yakındaki düşmanlar soğur',igniteSpread:'Tutuşan düşmanlar ölünce tutuşma yayılır',igniteDur:'%{v} daha uzun tutuşturma',rollDmg:'Takladan sonra 2 sn %{v} daha fazla hasar',
 rollDist:'%{v} daha uzun takla',luckyChain:'Şanslı Vuruş: %{v} ihtimalle Zincir Şimşek',charmPlus:'+{v} tılsım yuvası',manaOrb:'Ölen düşmanlar %{v} ihtimalle mana küresi bırakır',
 stunExplode:'Ağır sersemlemiş düşmanlar ölünce patlar',charm:'+{v} tılsım yuvası',physRed:'%{v} fiziksel hasar azaltma',vsIgnited:'Tutuşan düşmanlara %{v} daha fazla hasar',
 vsFrozen:'Donmuş düşmanlara %{v} daha fazla hasar',vsStun:'Sersemlemiş düşmanlara %{v} daha fazla hasar',chainsPlus:'Zincir Şimşek +{v} sıçrar'};
const FLATK=new Set(['life','mana','es','armor','eva','physFlat','fireFlat','coldFlat','lightFlat','regen']);
const BUNI=[
 {id:'b_vorh',slot:'amulet',base:'Diş Kolye',name:'Vorh\'un Taç Dişi',boss:0,mods:{physP:45,crit:4,critM:40,life:45,killNova:20},fl:'Mezar Kralı tacını yalnız ölüme bırakır.'},
 {id:'b_ilse',slot:'ring',base:'Safir Yüzük',name:'Ilse\'nin Boğulmuş Yemini',boss:1,mods:{coldP:55,chillAura:1,es:60,coldRes:35,cspd:12},fl:'Suyun altında da dua edilir.'},
 {id:'b_seyyale',slot:'armor',base:'Ayin Zırhı',name:'Kök Ananın Kabuğu',boss:2,mods:{life:120,lifeP:18,regen:8,armP:90,stunP:60},fl:'Toprağın kalbi ağır atar.'},
 {id:'b_kezban',slot:'gloves',base:'Demir Eldiven',name:'Kethra\'nın Örs Elleri',boss:3,mods:{fireP:60,ignite:25,igniteSpread:1,aspd:16,physFlat:10},fl:'Her darbe bir kılıç doğurur.'},
 {id:'b_aurel',slot:'helm',base:'Rahip Kukuletası',name:'Aurel\'in Kül Hâlesi',boss:4,mods:{spellP:70,lightP:40,extraProj:2,spirit:20,es:90,move:10},fl:'Kül, son duadır.'}
];
const UNI=[
 {id:'hasat',slot:'weapon',base:'Kemik Balta',name:'Kanlı Hasat',mods:{physFlat:7,physP:40,leech:2.5,aspd:10},fl:'Toprak hiç bu kadar doymamıştı.'},
 {id:'rahip',slot:'helm',base:'Rahip Kukuletası',name:'Taş Rahibin Başlığı',mods:{extraProj:2,spellP:30,mana:20,es:20},fl:'Duası bitmeden yanarlar.'},
 {id:'kralice',slot:'ring',base:'Mercan Yüzük',name:'Kraliçenin Yarası',mods:{crit:3,critM:30,killNova:30,coldRes:20},fl:'Soğuk, sevgiden uzun sürer.'},
 {id:'ayin',slot:'amulet',base:'Ay Taşı Kolye',name:'Sessiz Ayin',mods:{manaCost:40,spellP:25,mana:30,spirit:10},fl:'Kelimeler gereksizdi.'},
 {id:'vaat',slot:'armor',base:'Zincir Zırh',name:'Paslı Vaat',mods:{life:80,lifeP:10,regen:4,move:-8,armP:60},fl:'Kimse onu tutmadı; o hep tuttu.'},
 {id:'can',slot:'helm',base:'Demir Miğfer',name:'Boğulmuş Çan',mods:{chillAura:1,coldP:35,coldRes:25,life:30},fl:'Su çekilince bile çalar.'},
 {id:'kor',slot:'amulet',base:'Kehribar Kolye',name:'Sonsuz Kor',mods:{igniteSpread:1,igniteDur:100,fireP:30,ignite:15},fl:'Sönen her şey bir şeyi tutuşturur.'},
 {id:'kuzgun',slot:'boots',base:'Yol Çizmesi',name:'Kuzgun Adımı',mods:{rollDist:50,rollDmg:40,move:15,eva:60},fl:'Görünmeden önce oradaydı.'},
 {id:'simsek',slot:'gloves',base:'İpek Eldiven',name:'Şimşek Parmakları',mods:{luckyChain:25,lightFlat:8,lightP:30,cspd:8},fl:'Dokunduğu yerde hava kokar.'},
 {id:'dokum',slot:'belt',base:'Ayin Kuşağı',name:'Dökümcü Kemeri',mods:{charmPlus:1,flaskP:50,fireRes:25,life:25},fl:'Ağırlığı, taşıdığı yükten gelir.'},
 {id:'agiz',slot:'weapon',base:'Kül Asası',name:'Ölü Adamın Ağzı',mods:{spellP:50,cspd:12,manaOrb:25,es:30},fl:'Hâlâ konuşuyor. Kimse dinlemiyor.'},
 {id:'tas',slot:'gloves',base:'Demir Eldiven',name:'Yaşayan Taş',mods:{stunP:100,stunExplode:1,armor:60,physFlat:5},fl:'Kalbi atmaz; vurur.'}
];
const ASP={
 kivilcim:{n:'Kıvılcım Yağmuru',t:'Ateş Topu patlayınca {v} kıvılcım saçar',a:2,b:4,i:1},
 buzul:{n:'Buzul Kalp',t:'Donmuş düşmanlara %{v} daha fazla hasar',a:20,b:45,i:1},
 vampir:{n:'Vampir Özü',t:'Fiziksel hasarın %{v}\'i can olarak emilir',a:1,b:2.5},
 firtina:{n:'Fırtına Sesi',t:'Şanslı Vuruş: %{v} ihtimalle Zincir Şimşek',a:10,b:25,i:1},
 ezici:{n:'Ezici Yumruk',t:'%{v} artırılmış ağır sersemletme birikimi',a:30,b:70,i:1},
 golge:{n:'Gölge Takla',t:'Takladan sonra 2 sn %{v} daha fazla hasar',a:20,b:45,i:1},
 kemik:{n:'Kemik Kabuk',t:'Enerji kalkanın doluyken %{v} artırılmış zırh',a:40,b:90,i:1},
 kanayin:{n:'Kan Ayini',t:'Sağlık küresi alınca 6 sn %{v} daha fazla hasar',a:15,b:35,i:1},
 alevizi:{n:'Alev İzi',t:'Takla, saldırı hasarının %{v}\'i kadar yakan iz bırakır',a:30,b:70,i:1},
 avci:{n:'Avcı',t:'Savunmasız düşmanlara %{v} daha fazla hasar',a:15,b:35,i:1},
 yildirim:{n:'Yıldırım Kafesi',t:'Zincir Şimşek +{v} sıçrar',a:1,b:3,i:1},
 cig:{n:'Çığ',t:'Buz Halkası %{v} daha geniş',a:20,b:50,i:1}
};
const TEMPER={
 saldiri:{n:'Saldırı',o:[['aspd',5,10],['physP',10,25],['critM',10,25]]},
 buyu:{n:'Büyü',o:[['spellP',10,25],['cspd',5,10],['areaP',6,14]]},
 yasam:{n:'Yaşam',o:[['life',20,45],['regen',2,5],['lifeP',4,8]]},
 savunma:{n:'Savunma',o:[['armor',30,70],['eva',30,70],['es',15,35]]},
 element:{n:'Element',o:[['allRes',6,12],['fireRes',12,24],['coldRes',12,24],['lightRes',12,24]]},
 sans:{n:'Şans',o:[['luck',10,20],['luckMana',10,25],['crit',1,3]]}
};

/*tree moved to 02b*/
const ASC={
 topcu:{n:'Barut Ustası',d:'Patlayıcı cephanenin ve ağır mekanizmanın efendisi.',nodes:[
  {n:'Kısa Fitil',d:'Barut Bombası ve Havan %30 daha geniş, %25 daha hızlı patlar',st:{areaP:20,cdr:8}},
  {n:'Kurgu Ustası',d:'%15 saldırı hızı; cıvatalar +1 düşman deler',st:{aspd:15,pierceAll:1}},
  {n:'Kuşatma Zırhı',d:'%40 artırılmış zırh, %10 artırılmış can',st:{armP:40,lifeP:10}},
  {n:'Cehennem Barutu',d:'%35 artırılmış ateş hasarı, +%20 tutuşturma',st:{fireP:35,ignite:20}}]},
 kul:{n:'Kül Rahibi',d:'Ateşe ve tutuşmaya adanmış.',nodes:[
  {n:'Yanan Kan',d:'Tutuşturma %50 uzun sürer; tutuşan düşmanlara %20 daha fazla hasar',st:{igniteDur:50,vsIgnited:20}},
  {n:'Kor Yayılımı',d:'Tutuşan düşmanlar ölünce tutuşma yakındakilere yayılır',st:{igniteSpread:1}},
  {n:'Alev Kanı',d:'%30 artırılmış ateş hasarı, +%20 ateş direnci, +%15 tutuşturma',st:{fireP:30,fireRes:20,ignite:15}},
  {n:'Cehennem Ağzı',d:'Ateş Topu +1 mermi atar, %20 artırılmış alan',st:{extraProj:1,areaP:20}}]},
 firtina:{n:'Fırtına Çağıran',d:'Buzun ve şimşeğin efendisi.',nodes:[
  {n:'Donuk Nefes',d:'%60 donma birikimi; donmuş düşmanlara %20 daha fazla hasar',st:{freezeP:60,vsFrozen:20}},
  {n:'Yıldırım Kafesi',d:'Zincir Şimşek +2 sıçrar, +%20 şok şansı',st:{chainsPlus:2,shock:20}},
  {n:'Kristal Zihin',d:'%30 artırılmış enerji kalkanı, %10 büyü hızı',st:{esP:30,cspd:10}},
  {n:'Göğün Gazabı',d:'Şanslı Vuruş: %15 ihtimalle Zincir Şimşek',st:{luckyChain:15}}]},
 kasap:{n:'Kemik Kasabı',d:'Kırar, ezer, içer.',nodes:[
  {n:'Ezilmiş Kemik',d:'%80 sersemletme birikimi; sersemlemiş düşmanlara %20 daha fazla hasar',st:{stunP:80,vsStun:20}},
  {n:'Kan Hasadı',d:'%2 can emme, %15 artırılmış maksimum can',st:{leech:2,lifeP:15}},
  {n:'Demir Deri',d:'%50 artırılmış zırh, %10 fiziksel hasar azaltma',st:{armP:50,physRed:10}},
  {n:'Parçalayıcı',d:'Ağır sersemlemiş düşmanlar ölünce patlar',st:{stunExplode:1}}]}
};
const NPCS={
 smith:{n:'Demirci Garrod',col:0x5a3a24,skin:0xb08060,d:'Söküm, üretim, tavlama'},
 alch:{n:'Simyacı Wenna',col:0x2a4a3a,skin:0xc89a78,d:'Küre takası, iksirler'},
 occ:{n:'Okültist Morwen',col:0x3a1e4e,skin:0xa88aa0,d:'Güç Kodeksi'},
 gam:{n:'Kumarbaz Ziska',col:0x4a3a12,skin:0xc8a080,d:'Kumar'},
 stab:{n:'Seyis Halvard',col:0x4a3a2a,skin:0xb08060,d:'Binek ahırı'}
};
