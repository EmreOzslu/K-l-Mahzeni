/* 490 (slop #26): v490 = aynı bilgiler, rıhtımdan birinin yeni gelene anlatışı gibi; SET.slop490=false eski metni gösterir. */
/* 453 — Ostrel wiki canon. No hidden truths or story spoilers in the opening chapter. */
const OSTREL453=(()=>{
 const releaseWiki='https://emreozslu.github.io/K-l-Mahzeni/docs/wiki/';
 // Keep these pairs in sync with the public wiki headings, not older rumours.
 const places=[
  {id:'kale',slot:'g-01',art:'assets/artbook/g-01.webp',
   label:['Kül Kalesi','Ashen Keep'],time:['Kara Yağış’ın üçüncü günü','Day three of the Blackfall'],
   v490:['Kül Kalesi, Ostrel’in Batı Kıyısı’nda. Rıhtımdaki yaşlılar hâlâ Brorest der, eski haritalar da onlardan yana.','Ashen Keep sits on Ostrel’s West Coast. The old-timers at the harbor still say Brorest, and the old maps side with them.'],lore:['Kül Kalesi, Ostrel’in Batı Kıyısı’nda. Eski haritalarda adı hâlâ Brorest.','Ashen Keep stands on Ostrel’s West Coast. Old maps still call it Brorest.']},
  {id:'meydan-ve-kuyu',slot:'g-02',art:'assets/artbook/g-02.webp',
   label:['Meydan ve Kül Kuyusu','The Square and the Ash Well'],time:['Meydan halkası','The Square Ring'],
   v490:['Meydanın taşları kışın bile ılıktır, gece orada uyuyan çok olur. Büyük Kapak’tan kalan çatlak parçalar hâlâ kafesin dibinde duruyor.','The square’s stones stay warm even in winter, and plenty of people sleep there at night. The cracked pieces of the Great Lid still lie at the bottom of the cage.'],lore:['Meydanın taşları kışın bile ılıktır. Büyük Kapak’tan geriye, kafesin dibinde çatlak parçalar kaldı.','The square’s stones stay warm even in winter. Cracked fragments of the Great Lid remain below the cage.']},
  {id:'kul-mahzeni-katlar-1-50-kulun-on-muhru',slot:'g-05',art:'assets/artbook/g-05.webp',
   label:['Kül Mahzeni','Ash Crypt'],time:['İlk iniş','The first descent'],
   v490:['İlk elli kata Külün On Mührü derler. İnen herkes duvara bir iz kazır; dönerken kendi izini görmek iyiye yorulur.','They call the first fifty floors the Ten Seals of Ash. Everyone who goes down scratches a mark on the wall, and seeing your own mark on the way back is taken as a good sign.'],lore:['İlk elli kat, Külün On Mührü diye anılır. Derine inenler duvarlara iz bırakır.','The first fifty floors are known as the Ten Seals of Ash. Those who descend leave marks on the walls.']}
 ];
 const entries=[
  {title:['Dört halka','Four rings'],text:['Merkezde Meydan, ardından Konsey, Kazanç ve Rıhtım. Kafes, kale halkını birbirine bağlayan inişin kapısı.','The Square lies at the center, surrounded by the Council, Fortune, and Harbor rings. The cage is the town’s gateway below.'],v490:['Kaleyi soğan gibi düşün: ortada Meydan, sonra Konsey, Kazanç ve Rıhtım halkaları. Aşağı inen kafes de Meydan’da.','Think of the keep as an onion: the Square at its heart, then the Council, Fortune and Harbor rings. The cage that goes down is in the Square too.'],id:'dort-halka'},
  {title:['İki kül','Two kinds of ash'],text:['Kuyudan sıcak kül yükselir; dağlardan yayılan soğuk kül gökten iner. Şimdi ikisi birlikte yağıyor.','Warm ash rises from the well; cold ash from the mountains falls from above. Now both fall together.'],v490:['Burada iki türlü kül var. Kuyudan çıkan sıcaktır, dağlardan gelen soğuk. Bu aralar ikisi birden yağıyor; çamaşırı içeride kurut.','There are two kinds of ash here. What rises from the well is warm; what comes from the mountains is cold. Lately both fall at once, so dry your laundry indoors.'],id:'iki-kul'},
  {title:['Rıhtımdaki ilk adım','First steps at the harbor'],text:['Rehber Thyra gelenleri karşılar. Kaleye çıktığında ilk uğrağın demirci Aldrek olsun.','Thyra greets those who arrive. At the keep, make the smith Aldrek your first stop.'],v490:['Rıhtımda seni Thyra karşılar, ne sorarsan ona sor. Kaleye çıkınca ilk iş demirci Aldrek’e uğra; kılıcının ne durumda olduğunu o söyler.','Thyra meets you at the harbor; ask her anything. Once you are up at the keep, see the smith Aldrek first, who will tell you what shape your blade is in.'],id:'rehber-thyra'}
 ];
 const lang=a=>T16(a[0],a[1]);
 const link=id=>releaseWiki+'#'+id;
 const version=()=>'<section class="ostrel453"><h3>'+esc(T16('Batı Kıyı Kroniği','Chronicle of the West Coast'))+'</h3><p class="xnote">'+esc(T16('Kül Kalesi’ne yeni gelenler için. Derin mahzenlerin sırlarını açmaz.','For newcomers to Ashen Keep. No revelations about the deeper floors.'))+'</p>'+[...places.map(x=>({title:x.label,text:x.lore,v490:x.v490,id:x.id})),...entries].map(x=>SET.slop490!==false&&x.v490?{...x,text:x.v490}:x).map(x=>'<details><summary>'+esc(lang(x.title))+'</summary><p>'+esc(lang(x.text))+'</p><a href="'+link(x.id)+'" target="_blank" rel="noopener">'+esc(T16('Dünya vikisinde oku','Read in the world wiki'))+'</a></details>').join('')+'</section>';
 function install(loader){
  if(!loader?.register)return false;
  const [town,square,crypt]=places;
  loader.register('town',{art:town.art,lore:town.lore,credit:town.label});
  loader.register('dungeon',{art:square.art,lore:square.lore,credit:square.label});
  loader.register('act-0',{art:crypt.art,lore:crypt.lore,credit:crypt.label});
  loader.register('floor-1',{art:square.art,lore:square.lore,credit:square.label});
  const acts=[
   ['06',['Boğuk Katakomblar','Muffled Catacombs'],['Su basmış manastır mezarlığında suyun altından bir çan duyulur.','A bell can be heard beneath the water in the flooded monastery graveyard.']],
   ['07',['Solgun Orman','Pale Forest'],['Yeraltındaki renksiz ormanın kökleri tavandan sarkar.','The roots of a colorless underground forest hang from the ceiling.']],
   ['08',['Kızıl Dökümhane','Crimson Foundry'],['Köz ışığı karanlık geçitlerde eski döküm izlerini gösterir.','Ember light reveals old cast marks along the dark passages.']],
   ['09',['Kemik Katedrali','Bone Cathedral'],['Derindeki bu katedralde taşın yerini kemik sütunlar alır.','In this cathedral deep below, pillars of bone stand in place of stone.']]
  ];
  acts.forEach(([slot,credit,lore],i)=>loader.register('act-'+(i+1),{art:'assets/artbook/g-'+slot+'.webp',credit,lore}));
  return true;
 }
 return {version,install};
})();
{
 const original453=storyHTML;
 storyHTML=function(){return OSTREL453.version()+original453.apply(this,arguments);};
 if(typeof LOADCARD297!=='undefined')OSTREL453.install(LOADCARD297);
}
