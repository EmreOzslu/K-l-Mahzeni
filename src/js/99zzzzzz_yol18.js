/* ================= Yükseliş Yolları (48 yol): her sınıfa 6 yol · Sv 50'de 2 yoldan biri, Sv 100'de seçilen yola bağlı 2 ilahlıktan biri
   Kartlar: assets/ui/paths/<sınıf>_<1..6>.webp (tools/slice_paths.py). Yol 1 → İlah 3/4, Yol 2 → İlah 5/6.
   Her yol: kendi görev zinciri, kendi beceri/nihai becerisi (SA_ARCH kombosu), kendi eşyası (BUNI 'y18_…'), aura/taç, kombo bitirici, yol imzası (öldürmede tetik).
   Sv 1–49: efekt/sarsıntı daha sakin (vfxLv10 ≤ .85). Yol: ×1,1 · İlah: ×1,45. Kayıt: P.yol18 {a,g,q,qg,c} (PERSIST).
   60 FPS: aura = 1–2 düzlem + 1 taç ağı (karede yalnız konum/dönüş), parçacık PA havuzu, sprite FX13.max sınırlı, kare başına new yok. ================= */
PERSIST.push('yol18');
/* [ad, renk, element, beceri adı, kombo, açıklama, imza, [yuva, taban, eşya adı, modlar, söz], ana hasar anahtarı] */
const YOLD18={
 avci:[
  ['Kuşatma Avcısı',0xff8a3c,'phys','Kuşatma Salvosu',['lances','meteor','nova'],'Ağır yay, yanan oklar; kale surlarını delen bir avcı.','rain',['gloves','Demir Eldiven','Kuşatmacının Kirişi',{physP:40,extraProj:1,aspd:10,areaP:15},'Sur da bir hedeftir.'],'physP'],
  ['Gölge Gezgini',0x8a7ab0,'phys','Gölge Dansı',['blink','dash','blink'],'Görülmeden yaklaşır, sessizce biter.','shade',['boots','Yol Çizmesi','Sessiz Adım',{move:15,crit:4,critM:35,evaP:60},'Ayak izi bırakmayan ölümdür.'],'physP'],
  ['Rüzgâr İlahı',0xd8f0ff,'light','Kasırga Hükmü',['vortex','lances','rain','meteor'],'Fırtınanın kendisi yay çeker; oklar rüzgârla döner.','storm',['amulet','Diş Kolye','Rüzgârın Taç Tüyü',{move:20,aspd:18,lightP:60,extraProj:2},'Gökyüzü onun sadağıdır.'],'lightP'],
  ['Yırtıcı İlah',0xd05a3a,'phys','Kurt Sürüsü',['dash','spin','dash','leap'],'İçindeki hayvan tanrıya dönüştü; sürü onunla avlanır.','drain',['armor','Ayin Zırhı','Alfa Postu',{life:150,lifeP:20,leech:2,physP:60},'Ay doğunca av başlar.'],'physP'],
  ['Hayalet İlah',0x6ff0e0,'cold','Ruh Oku Yağmuru',['blink','lances','chain','rain'],'Bedenini bıraktı; artık okları da ruhtan.','pillar',['helm','Rahip Kukuletası','Solgun Hâle',{coldP:60,es:120,crit:6,extraProj:1},'Ölüm onu ıskaladı.'],'coldP'],
  ['Gölge İlah',0x9a4aff,'phys','Kara Güneş',['vortex','blink','nova','meteor'],'Kara güneşin altında her gölge onun okudur.','void',['ring','Safir Yüzük','Tutulma Mührü',{physP:50,critM:60,crit:5,cdr:10},'Işık da bir gün söner.'],'physP']],
 rahip:[
  ['Kan Rahibi',0xd0103a,'phys','Kan Ayini',['vortex','nova','chain'],'Kadehte kan, damarda büyü; her yara ona güç verir.','drain',['amulet','Diş Kolye','Kızıl Kadeh',{leech:2.5,life:90,spellP:40,physP:30},'Bir yudum daha.'],'spellP'],
  ['Ölüm Büyücüsü',0x6fe07a,'cold','Mezar Çağrısı',['rain','nova','vortex'],'Mezarlar onun sesine açılır; ölüler sıraya girer.','pillar',['helm','Rahip Kukuletası','Kurukafa Başlığı',{spellP:55,es:100,cdr:10,areaP:15},'Toprak borcunu öder.'],'spellP'],
  ['Vampir İlah',0xff2a4a,'phys','Kızıl Gece',['blink','chain','vortex','nova'],'Gece onun tahtı, kan onun tacı.','drain',['ring','Safir Yüzük','Ebedi Susuzluk',{leech:4,lifeP:20,crit:5,critM:45},'Susuzluk hiç bitmez.'],'physP'],
  ['Veba İlah',0xb8e030,'cold','Kara Veba',['rain','vortex','nova','rain'],'Vebanın kendisi yürür; nefesi bile öldürür.','burst',['armor','Ayin Zırhı','Vebalı Cüppe',{areaP:30,spellP:60,life:120,allRes:15},'Çanlar onun için çalar.'],'spellP'],
  ['İskelet İlah',0xe8d8b0,'phys','Kemik Taht',['leap','nova','lances','meteor'],'Kemikten tahtında oturan ölülerin kralı.','shard',['helm','Rahip Kukuletası','Kemik Taç',{armP:120,life:160,spellP:50,physP:40},'Her kemik bir yemin.'],'physP'],
  ['Gölge İlah',0x8a5aff,'cold','Sonsuz Karanlık',['vortex','blink','vortex','nova'],'Ölümün de ötesindeki karanlık onu dinler.','void',['amulet','Diş Kolye','Boşluk Kalbi',{spellP:80,cdr:15,es:150,move:10},'Boşluk da açtır.'],'spellP']],
 sovalye:[
  ['Muhafız',0xd8a040,'phys','Kalkan Duvarı',['dash','nova','leap'],'Kalkanı kale kapısıdır; arkasındakiler yaşar.','burst',['armor','Ayin Zırhı','Sarsılmaz Göğüslük',{armP:150,life:140,lifeP:15,stunP:40},'Geri adım yok.'],'physP'],
  ['Barbar',0xff5a20,'fire','Kan Öfkesi',['leap','spin','nova'],'Çift balta, savaş boyası ve bitmeyen öfke.','burst',['gloves','Demir Eldiven','Çift Balta Kayışı',{physP:60,aspd:18,leech:1.5,life:80},'Öfke de bir silahtır.'],'physP'],
  ['Demir İlah',0xffa040,'fire','Zincirli Yargı',['vortex','leap','nova','meteor'],'Zincirleri kırılmış demir dev; göğsünde ocak yanar.','pillar',['armor','Ayin Zırhı','Demir Tanrı Zırhı',{armP:250,life:220,physP:60,allRes:20},'Örs onun kalbidir.'],'physP'],
  ['Kudret İlah',0xffd060,'fire','Kudret Çekici',['leap','spin','leap','meteor'],'Altın boynuzlu kudret; her adımı deprem.','pillar',['helm','Rahip Kukuletası','Altın Boynuz Tacı',{physP:90,critM:60,life:150,stunP:60},'Dağlar eğilir.'],'physP'],
  ['Kan İlah',0xd0102a,'phys','Kızıl Katliam',['dash','spin','dash','nova'],'Kan gölünden doğan savaş tanrısı.','drain',['ring','Safir Yüzük','Kan Yemini',{leech:4,physP:70,aspd:20,lifeP:15},'Kan kanı çağırır.'],'physP'],
  ['Savrucu İlah',0xe0e0d0,'phys','Kasırga Tanrısı',['spin','vortex','spin','nova'],'Etrafında dönen kasırga her şeyi savurur.','storm',['boots','Yol Çizmesi','Fırtına Pabucu',{move:25,aspd:20,areaP:30,physP:50},'Rüzgâr onun kılıcıdır.'],'physP']],
 rahibe:[
  ['Mızrak Ustası',0xc0c8d8,'phys','Yedi Mızrak',['lances','dash','lances'],'Disiplinli ucun ustası; mesafe onun kalesidir.','shard',['gloves','Demir Eldiven','Ustanın Kavrayışı',{physP:45,crit:5,critM:40,aspd:10},'Uç asla titremez.'],'physP'],
  ['Hücumcu',0xff7a30,'fire','Yarma Hücumu',['dash','leap','nova'],'Saflara dalan, teberle yolu açan öncü.','burst',['boots','Yol Çizmesi','Hücum Mahmuzu',{move:18,physP:40,life:90,stunP:40},'İlk giren, son çıkar.'],'physP'],
  ['Rüzgâr İlah',0xd8f0ff,'light','Gök Mızrağı Kasırgası',['vortex','lances','dash','rain'],'Mızrağını rüzgâr taşır; kasırga onun kalkanı.','storm',['amulet','Diş Kolye','Rüzgâr Kalemi',{aspd:20,move:15,physP:70,areaP:20},'Gök onun yoludur.'],'physP'],
  ['Çelik İlah',0xb0b8c8,'phys','Çelik Orman',['lances','leap','lances','meteor'],'Çelikten tanrı; düştüğü yerde mızrak ormanı biter.','shard',['armor','Ayin Zırhı','Çelik Ayin Zırhı',{armP:220,life:200,physP:60,critM:40},'Çelik dua etmez.'],'physP'],
  ['Savaş İlah',0xffd060,'fire','Altın Mızrak Hükmü',['leap','dash','nova','meteor'],'Altın mızraklı savaş tanrısı; orduları tek başına bozar.','pillar',['helm','Rahip Kukuletası','Savaş Tacı',{physP:90,crit:6,life:160,cdr:10},'Zafer onun gölgesidir.'],'physP'],
  ['Yıldırım İlah',0x8ab8ff,'light','Yıldırım Mızrağı',['dash','chain','lances','chain'],'Mızrağı şimşektir; her saplama gök gürültüsü.','storm',['ring','Safir Yüzük','Şimşek Ucu',{lightP:80,physP:50,aspd:15,shock:20},'Gök iki kez vurur.'],'lightP']],
 dansci:[
  ['Suikastçı',0x9aa0b0,'phys','Ölüm Hilali',['blink','spin','blink'],'Hilal bıçaklar, gölgede tek nefes.','shade',['gloves','Demir Eldiven','Hilal Kabzası',{crit:7,critM:60,aspd:12,physP:35},'Ses yok, iz yok.'],'physP'],
  ['Klon Ustası',0xbfe8ff,'cold','Ayna Ordusu',['blink','lances','nova'],'Aynadan çıkan kopyaları ondan ayırt edilemez.','shade',['helm','Rahip Kukuletası','Yüzsüz Başlık',{evaP:60,move:12,crit:4,cdr:10},'Hangisi gerçek?'],'physP'],
  ['Cam İlah',0xcff4ff,'cold','Kırık Cam Fırtınası',['spin','lances','nova','meteor'],'Camdan beden, kırıldıkça keskinleşir.','shard',['armor','Ayin Zırhı','Cam Kabuk',{es:220,coldP:60,crit:6,evaP:80},'Kırık cam da keser.'],'coldP'],
  ['Yansıma İlah',0x7ff0e8,'cold','Sonsuz Yansıma',['blink','nova','blink','lances'],'Her yüzeyde o vardır; her yansıma bir darbe.','pillar',['amulet','Diş Kolye','Yansıma Kalbi',{es:150,spellP:50,physP:50,cdr:15},'Ayna yalan söylemez.'],'coldP'],
  ['Gölge İlah',0x6a5aff,'phys','Ayna Tutulması',['vortex','blink','spin','nova'],'Aynanın karanlık yüzü; ışığı yutar.','void',['ring','Safir Yüzük','Gece Kırığı',{crit:7,critM:70,physP:60,move:10},'Karanlık da yansır.'],'physP'],
  ['Kandırıcı İlah',0xd8c8ff,'phys','Son Şaka',['blink','spin','blink','meteor'],'Gülen maske, kırık aynalar ve en son kahkaha.','shade',['boots','Yol Çizmesi','Sahte Adım',{move:25,evaP:100,crit:5,luck:10},'Şaka sende.'],'physP']],
 cadi:[
  ['Elementalist',0xff8a30,'fire','Üç Element',['chain','rain','nova'],'Ateş bir elde, buz diğerinde; şimşek arada.','storm',['amulet','Diş Kolye','Üçlü Kristal',{fireP:40,coldP:40,lightP:40,cspd:10},'Doğa üç dil konuşur.'],'spellP'],
  ['Arkanist',0xb060ff,'light','Rün Çemberi',['nova','vortex','chain'],'Rün çemberleri ve yasak kitaplar.','pillar',['helm','Rahip Kukuletası','Arkan Rün Başlığı',{spellP:60,es:120,cspd:12,cdr:10},'Her harf bir kapı.'],'spellP'],
  ['Ateş İlah',0xff4a10,'fire','Cehennem Kapısı',['meteor','nova','rain','meteor'],'Lavdan doğan alev tanrısı.','rain',['armor','Ayin Zırhı','Kor Kabuk',{fireP:90,ignite:30,life:160,fireRes:30},'Kül de bir zaferdir.'],'fireP'],
  ['Buz İlah',0x9fe8ff,'cold','Mutlak Sıfır',['nova','vortex','rain','nova'],'Buz tacı ve donmuş zaman.','shard',['ring','Safir Yüzük','Kış Tacı Yüzüğü',{coldP:90,freezeP:25,es:150,cspd:12},'Kış hiç bitmez.'],'coldP'],
  ['Yıldırım İlah',0x8ab8ff,'light','Gök Hükmü',['chain','blink','chain','rain'],'Bulutların efendisi; gözlerinde şimşek.','storm',['amulet','Diş Kolye','Şimşek Kalbi',{lightP:90,shock:30,cspd:15,crit:5},'Gök gürler, o konuşur.'],'lightP'],
  ['Kozmos İlah',0xc080ff,'light','Galaksi Çöküşü',['vortex','rain','nova','meteor'],'Göğsünde galaksi döner; yıldızlar ona boyun eğer.','void',['helm','Rahip Kukuletası','Yıldız Tacı',{spellP:90,areaP:30,es:180,cdr:15},'Evren bir nefestir.'],'spellP']],
 arbalet:[
  ['Arbaletçi',0xe0b050,'phys','Delici Salvo',['lances','lances','chain'],'Ağır arbalet ve sarsılmaz nişan.','rain',['gloves','Demir Eldiven','Kiriş Germe Eldiveni',{physP:45,aspd:12,crit:4,extraProj:1},'Bir atış, bir ölü.'],'physP'],
  ['Tuzakçı',0x9fc070,'phys','Tuzak Tarlası',['nova','meteor','dash'],'Dişliler, teller ve bekleyen ölüm.','burst',['belt','Deri Kemer','Tuzakçı Kemeri',{areaP:25,physP:35,cdr:10,life:80},'Sabır da bir silahtır.'],'physP'],
  ['Mekanik İlah',0xc8a070,'fire','Dişli Kıyameti',['lances','meteor','lances','nova'],'Buhar ve dişliden tanrı; kalbi saat gibi atar.','shard',['armor','Ayin Zırhı','Saat İşi Zırh',{armP:200,life:200,aspd:15,physP:60},'Tik tak.'],'physP'],
  ['Mermi İlah',0x9fe8ff,'light','Kurşun Yağmuru',['lances','chain','lances','rain'],'Etrafında süzülen sonsuz mermiler.','storm',['ring','Safir Yüzük','Mermi Mührü',{extraProj:2,physP:70,crit:6,aspd:15},'Her mermi adını bilir.'],'physP'],
  ['Yağma İlah',0xffd060,'phys','Altın Yağma',['dash','lances','meteor','nova'],'Zincirli anahtarlar; her kapı onundur.','pillar',['amulet','Diş Kolye','Anahtarlar Kolyesi',{luck:15,physP:60,life:120,move:12},'Kilitli kapı yoktur.'],'physP'],
  ['Ateş İlah',0xff5a10,'fire','Barut Cehennemi',['meteor','nova','meteor','rain'],'Namlusu alev kusan barut tanrısı.','rain',['gloves','Demir Eldiven','Ateş Topu Eldiveni',{fireP:90,ignite:30,physP:50,areaP:25},'Barut asla susmaz.'],'fireP']],
 bekci:[
  ['Paladin',0xffd870,'light','Kutsal Çekiç',['leap','nova','spin'],'Altın zırh, kutsal çekiç; yemin onun kalkanı.','pillar',['armor','Ayin Zırhı','Paladin Göğüslüğü',{armP:150,life:150,allRes:15,physP:30},'Işık önden yürür.'],'physP'],
  ['Sürgün',0xb04a3a,'phys','Sürgün Yemini',['dash','spin','dash'],'Tarikattan kovulmuş, kılıcı kendi yasası.','shade',['boots','Yol Çizmesi','Sürgün Çizmesi',{move:15,physP:45,crit:5,leech:1.5},'Yolu yok, yönü var.'],'physP'],
  ['Işık İlah',0xfff0c0,'light','Gün Doğumu',['nova','rain','nova','meteor'],'Başında güneş tacı; karanlık ondan kaçar.','pillar',['helm','Rahip Kukuletası','Işık Hâlesi',{lightP:70,physP:60,life:180,allRes:20},'Şafak hep gelir.'],'lightP'],
  ['Bariyer İlah',0x7fc8ff,'light','Kırılmaz Duvar',['nova','leap','nova','vortex'],'Rünlü kalkanı dünyanın sınırıdır.','burst',['armor','Ayin Zırhı','Bariyer Zırhı',{armP:300,es:200,life:200,allRes:25},'Buradan geçilmez.'],'physP'],
  ['İnanç İlah',0xc8d8ff,'light','Yıldız İnancı',['rain','nova','chain','meteor'],'Yıldızlarla konuşan kör inanç.','pillar',['amulet','Diş Kolye','İnanç Yıldızı',{spirit:20,lifeP:20,cdr:15,physP:50},'Görmeden bilir.'],'lightP'],
  ['Adalet İlah',0xffd060,'phys','Son Hüküm',['leap','spin','nova','meteor'],'Gözü bağlı, kanatlı; terazisi asla şaşmaz.','burst',['ring','Safir Yüzük','Adalet Terazisi',{physP:80,critM:60,life:150,stunP:50},'Hüküm verildi.'],'physP']]};
/* İngilizce (LANG12==='en'): [ad, beceri, açıklama, eşya, söz] */
const YEN18={
 avci:[['Siege Hunter','Siege Volley','Heavy bow, burning arrows; a hunter who pierces castle walls.','Besieger\'s String','A wall is a target too.'],['Shadow Walker','Shadow Dance','Approaches unseen, ends in silence.','Silent Step','Death that leaves no footprints.'],['Wind God','Hurricane Verdict','The storm itself draws the bow; arrows turn with the wind.','Crown Feather of the Wind','The sky is his quiver.'],['Predator God','Wolf Pack','The beast within became a god; the pack hunts with him.','Alpha Pelt','When the moon rises, the hunt begins.'],['Ghost God','Spirit Arrow Rain','He left his body; now even his arrows are spirit.','Pale Halo','Death missed him.'],['Shadow God','Black Sun','Under the black sun every shadow is his arrow.','Eclipse Seal','Even light goes out one day.']],
 rahip:[['Blood Priest','Blood Rite','Blood in the chalice, magic in the veins; every wound feeds him.','Crimson Chalice','One more sip.'],['Death Mage','Grave Call','Graves open to his voice; the dead fall in line.','Skull Hood','The earth pays its debt.'],['Vampire God','Crimson Night','Night is his throne, blood his crown.','Eternal Thirst','The thirst never ends.'],['Plague God','Black Plague','Plague itself walks; even its breath kills.','Plagued Robe','The bells toll for him.'],['Skeleton God','Bone Throne','King of the dead on his throne of bone.','Bone Crown','Every bone an oath.'],['Shadow God','Endless Dark','The darkness beyond death obeys him.','Heart of the Void','The void hungers too.']],
 sovalye:[['Guardian','Shield Wall','His shield is a castle gate; those behind it live.','Unyielding Breastplate','No step back.'],['Barbarian','Blood Fury','Twin axes, war paint and endless rage.','Twin Axe Harness','Rage is a weapon too.'],['Iron God','Chained Judgement','An iron giant with broken chains; a forge burns in his chest.','Iron God Armor','The anvil is his heart.'],['Might God','Hammer of Might','Golden-horned might; every step an earthquake.','Golden Horn Crown','Mountains bow.'],['Blood God','Crimson Massacre','A war god born from a lake of blood.','Blood Oath','Blood calls blood.'],['Whirlwind God','Hurricane God','The hurricane around him hurls everything away.','Storm Boots','The wind is his sword.']],
 rahibe:[['Spear Master','Seven Spears','Master of the disciplined point; distance is his fortress.','Master\'s Grip','The point never trembles.'],['Charger','Cleaving Charge','A vanguard who dives into the ranks and clears the way.','Charge Spurs','First in, last out.'],['Wind God','Sky Spear Hurricane','The wind carries his spear; the hurricane is his shield.','Wind Quill','The sky is his road.'],['Steel God','Steel Forest','A god of steel; where he lands a forest of spears grows.','Steel Rite Armor','Steel does not pray.'],['War God','Golden Spear Verdict','War god of the golden spear; breaks armies alone.','War Crown','Victory is his shadow.'],['Lightning God','Lightning Spear','His spear is lightning; every thrust is thunder.','Thunder Tip','The sky strikes twice.']],
 dansci:[['Assassin','Death Crescent','Crescent blades, a single breath in the shadow.','Crescent Hilt','No sound, no trace.'],['Clone Master','Mirror Army','The copies from the mirror are indistinguishable from her.','Faceless Hood','Which one is real?'],['Glass God','Shattered Glass Storm','A body of glass that sharpens as it breaks.','Glass Shell','Broken glass cuts too.'],['Reflection God','Endless Reflection','She is on every surface; every reflection is a strike.','Heart of Reflection','The mirror never lies.'],['Shadow God','Mirror Eclipse','The dark side of the mirror; it swallows light.','Night Shard','Darkness reflects too.'],['Trickster God','Final Joke','A laughing mask, broken mirrors and the last laugh.','False Step','The joke\'s on you.']],
 cadi:[['Elementalist','Three Elements','Fire in one hand, ice in the other; lightning between.','Triple Crystal','Nature speaks three tongues.'],['Arcanist','Rune Circle','Rune circles and forbidden books.','Arcane Rune Hood','Every letter a door.'],['Fire God','Hell Gate','A god of flame born from lava.','Ember Shell','Ash is a victory too.'],['Ice God','Absolute Zero','A crown of ice and frozen time.','Winter Crown Ring','Winter never ends.'],['Lightning God','Sky Verdict','Master of the clouds; lightning in his eyes.','Heart of Thunder','The sky roars, he speaks.'],['Cosmos God','Galaxy Collapse','A galaxy turns in her chest; the stars bow to her.','Star Crown','The universe is a breath.']],
 arbalet:[['Arbalist','Piercing Volley','Heavy crossbow and an unshakable aim.','Bowstring Gloves','One shot, one kill.'],['Trapper','Trap Field','Gears, wires and waiting death.','Trapper\'s Belt','Patience is a weapon too.'],['Mechanical God','Gear Apocalypse','A god of steam and gears; his heart ticks like a clock.','Clockwork Armor','Tick tock.'],['Bullet God','Bullet Rain','Endless bullets hover around him.','Bullet Seal','Every bullet knows its name.'],['Plunder God','Golden Plunder','Chained keys; every door is his.','Necklace of Keys','There is no locked door.'],['Fire God','Gunpowder Inferno','A gunpowder god whose barrel spews flame.','Cannon Gloves','Gunpowder never sleeps.']],
 bekci:[['Paladin','Holy Hammer','Golden armor, a holy hammer; the oath is his shield.','Paladin Breastplate','Light walks ahead.'],['Exile','Exile\'s Oath','Cast out of the order; his sword is his own law.','Exile Boots','No road, but a direction.'],['Light God','Sunrise','A sun crown on her head; darkness flees from her.','Halo of Light','Dawn always comes.'],['Barrier God','Unbreakable Wall','His runed shield is the edge of the world.','Barrier Armor','None shall pass.'],['Faith God','Star Faith','A blind faith that speaks with the stars.','Star of Faith','She knows without seeing.'],['Justice God','Final Verdict','Blindfolded and winged; her scales never err.','Scales of Justice','The verdict is given.']]};
const EN18=typeof LANG12!=='undefined'&&LANG12==='en';const t18=(a,b)=>EN18?b:a;
if(EN18)for(const c in YEN18)YEN18[c].forEach((e,i)=>{const d=YOLD18[c][i];d[0]=e[0];d[3]=e[1];d[5]=e[2];d[7][2]=e[3];d[7][4]=e[4];});
const YOL18={cls:['avci','rahip','sovalye','rahibe','dansci','cadi','arbalet','bekci'],img:'assets/ui/paths/',view:null,
 cn:EN18?{avci:'Hunter',rahip:'Necromancer',sovalye:'Warrior',rahibe:'Lancer',dansci:'Mirror',cadi:'Sorcerer',arbalet:'Arbalist',bekci:'Warden'}:{avci:'Avcı',rahip:'Nekromant',sovalye:'Savaşçı',rahibe:'Mızrakçı',dansci:'Ayna',cadi:'Büyücü',arbalet:'Arbalet',bekci:'Bekçi'},
 q50:[{t:t18('İlk Sınav','First Trial'),k:'kill',n:120,d:t18('düşman yen','enemies slain')},{t:t18('Seçkinlerin Kanı','Blood of the Elite'),k:'elite',n:12,d:t18('seçkin/nadir düşman yen','elite/rare enemies slain')},{t:t18('Yolun Mührü','Seal of the Path'),k:'boss',n:2,d:t18('patron yen','bosses slain')}],
 q100:[{t:t18('İlahi Uyanış','Divine Awakening'),k:'kill',n:400,d:t18('düşman yen','enemies slain')},{t:t18('Ölümlülerin Efendisi','Lord of Mortals'),k:'elite',n:30,d:t18('seçkin/nadir düşman yen','elite/rare enemies slain')},{t:t18('Tanrı Avı','God Hunt'),k:'boss',n:4,d:t18('patron yen','bosses slain')}]};
/* yol nesnesi: i 0..5 (0,1 = Sv 50 · 2,3 ← 0 · 4,5 ← 1) */
function yolP18(cls,i){const d=(YOLD18[cls]||[])[i];if(!d)return null;return{cls,i,id:cls+'_'+(i+1),n:d[0],c:d[1],el:d[2],sk:d[3],cb:d[4],d:d[5],sig:d[6],it:d[7],dk:d[8],god:i>=2,par:i<2?-1:(i<4?0:1),img:YOL18.img+cls+'_'+(i+1)+'.webp'};}
function yolS18(){if(!P)return null;if(!P.yol18||typeof P.yol18!=='object')P.yol18={a:-1,g:-1,q:0,qg:0,c:{}};const Y=P.yol18;if(Y.a==null)Y.a=-1;if(Y.g==null)Y.g=-1;Y.c=Y.c||{};return Y;}
function yolA18(){const Y=yolS18();return Y&&Y.a>=0?yolP18(P.cls,Y.a):null;}
function yolG18(){const Y=yolS18();return Y&&Y.g>=0?yolP18(P.cls,Y.g):null;}
const yolLite18=()=>LOW||(typeof FGOV!=='undefined'&&FGOV.lv>=2);
const hexC18=c=>'#'+c.toString(16).padStart(6,'0');
/* --- beceriler + eşyalar: 48 × (Sv 50 beceri / Sv 100 nihai) --- */
for(const cls of YOL18.cls)for(let i=0;i<6;i++){const p=yolP18(cls,i);if(!p)continue;const key='y18_'+p.id;
 ICON['yol18_'+p.id]=`<image href="${p.img}" x="0" y="0" width="24" height="24" preserveAspectRatio="xMidYMin slice"/>`;
 SKILLS[key]={n:p.sk,lvl:p.god?100:50,el:p.el,a:'yol18',ic:'yol18_'+p.id,cost:p.god?60:40,cd:p.god?24:11,mult:1,tags:['attack','area'],p:{},anim:null,yol18:p.id,
  d:(p.god?t18('İLAHİ NİHAİ · ','DIVINE ULTIMATE · '):t18('YOL BECERİSİ · ','PATH SKILL · '))+p.n+' — '+p.cb.length+t18(' aşamalı kombo. ','-stage combo. ')+p.d};
 const[sl,base,nm,mods,fl]=p.it;BUNI.push({id:'y18_'+p.id,slot:sl,base,name:nm,boss:-1,mods:Object.assign({},mods),fl:fl+' · '+p.n+t18(' yolu',' path')});}
/* sınıf listesinde yalnız seçili yolun becerileri durur */
function yolSync18(){if(!P||!CLASSES[P.cls])return;const C=CLASSES[P.cls];const Y=yolS18();const want=[];
 if(Y.a>=0)want.push('y18_'+P.cls+'_'+(Y.a+1));if(Y.g>=0)want.push('y18_'+P.cls+'_'+(Y.g+1));
 C.sk=C.sk.filter(k=>!(SKILLS[k]&&SKILLS[k].a==='yol18')||want.includes(k));want.forEach(k=>{if(!C.sk.includes(k))C.sk.push(k);SKILLS[k].ic='yol18_'+SKILLS[k].yol18;});
 if(P.load)P.load=P.load.map(k=>k&&SKILLS[k]&&SKILLS[k].a==='yol18'&&!want.includes(k)?null:k);}
/* --- kombo çalıştırıcı (SA_ARCH aşamaları) + ilahi katman --- */
function yolCombo18(p,god){const s=uS();if(!s)return;const n=p.cb.length,gap=god?.42:.48;const lv=1+Math.min(2,(P.lvl||1)/60);const base=(god?3.4:2.4)*lv;
 bigMsg(p.sk,hexC18(p.c));sfx(god?'mythdrop':'myth');if(god){cine(1.6);yolFlash18(p.c,.5);}
 for(let i=0;i<n;i++)after(i*gap,()=>{if(!P||P.dead||!Z)return;const m={arch:p.cb[i],n:p.sk,ic:'✦',c:p.c,k:base*(i===n-1?1.5:1),cd:0,s};
  let b=null,bd=11;for(const e of Z.enemies){if(e.dead)continue;const d=dist(e.x,e.z,P.x,P.z);if(d<bd){bd=d;b=e;}}if(b&&m.arch!=='dash')P.face=Math.atan2(b.x-P.x,b.z-P.z);
  CAP10.ok=1;try{SA_ARCH[m.arch](m);}catch(e){console.warn('yol18',e);}finally{CAP10.ok=0;}
  if(i===n-1){after(.25,()=>yolFinale18(p,god,s));}});}
function yolFinale18(p,god,s){if(!P||!Z)return;const x=P.x,z=P.z,c=p.c,k=vfxLv10();
 flashFx(x,1,z,c,god?6:3.5,.35);vRune(x,z,'magic_05',c,god?10:6,god?1.6:1,2);if(god)vRune(x,z,'magic_02',0xffffff,7,1.4,-3);
 vSprite(x,god?5:3,z,'light_03',c,god?9:5,god?.9:.5);hitArea(x,z,god?6:3.8,s,god?5:2.6,{kb:god?9:5});shake(god?1:.5);hitstop(god?.18:.08);sfx(god?'boom':'slam');
 if(god){const lite=yolLite18(),np=lite?2:Math.min(4,qn(4));for(let i=0;i<np;i++){const a=i/np*6.283,r=3.5;after(.05*i,()=>vSprite(x+Math.sin(a)*r,4,z+Math.cos(a)*r,'light_03',c,4,.5));}
  for(let i=0;i<Math.round((lite?2:4)*Math.min(1,k));i++)spr13(pick(['ember','bolt','rune']),x+R(-3,3),R(.5,3),z+R(-3,3),R(1,2.2),R(.5,.9),{col:c,up:1.5});}}
let YFL18=null;function yolFlash18(c,t){if(!YFL18){YFL18=document.createElement('div');YFL18.id='y18fl';document.body.appendChild(YFL18);}YFL18.style.setProperty('--c',hexC18(c));YFL18.classList.remove('on');void YFL18.offsetWidth;YFL18.classList.add('on');}
{const _us=useSkill;useSkill=function(idx){const key=P&&P.load?P.load[idx]:null;const sk=key&&SKILLS[key];if(!sk||sk.a!=='yol18')return _us.apply(this,arguments);
 if(P.dead||P.roll>0||!Z||Z.kind==='town'||P.busy>0||P.whirl||P.leap||P.dashS||(P.ail&&P.ail.frozen>0))return false;if((P.cds[key]||0)>0)return false;
 const pa=yolA18(),pg=yolG18();const p=pg&&pg.id===sk.yol18?pg:pa&&pa.id===sk.yol18?pa:null;if(!p)return false;
 if(!payCost(sk.cost)){if(P.noMana<=0){msg((ST.bloodMagic?'Can':CLASSES[P.cls].res)+t18(' yetmiyor',' too low'));P.noMana=1.5;}return false;}
 P.cds[key]=sk.cd*(1-Math.min(.4,(ST.cdr||0)/100));P.cdMax[key]=P.cds[key];P.busy=.4;yolCombo18(p,p.god);return true;};}
/* --- yol imzası: öldürme sayısıyla tetiklenen tema efekti (Sv 50: 14 öldürme, İlah: 8) --- */
function yolSig18(p,big){if(!P||!Z)return;const s=uS();if(!s)return;const c=p.c,m=big?2.6:1.4;let near=[];for(const e of Z.enemies)if(!e.dead&&dist(e.x,e.z,P.x,P.z)<10)near.push(e);near.sort((a,b)=>b.hp-a.hp);near=near.slice(0,big?5:3);
 const T0=p.sig;if(T0==='storm'){near.forEach((e,i)=>after(i*.08,()=>{boltFx([[e.x,9,e.z],[e.x+R(-.4,.4),4,e.z],[e.x,.5,e.z]],c,.12);hitArea(e.x,e.z,1.8,s,m,{kb:3});spr13('bolt',e.x,1,e.z,1.4,.3,{col:c});}));sfx('zap');}
 else if(T0==='rain'){near.forEach((e,i)=>after(i*.12,()=>{vSprite(e.x,5,e.z,'flare_01',c,2,.3);after(.2,()=>{flashFx(e.x,.6,e.z,c,2,.25);hitArea(e.x,e.z,2,s,m,{kb:4});spr13('ember',e.x,.8,e.z,1.6,.5,{col:c,up:1});});}));}
 else if(T0==='pillar'){const e=near[0];if(e){vSprite(e.x,4,e.z,'light_03',c,5,.6);after(.25,()=>{vRune(e.x,e.z,'magic_02',c,4,.7,3);hitArea(e.x,e.z,2.8,s,m*1.6,{kb:6});shake(.3);sfx('slam');});}}
 else if(T0==='drain'){near.forEach((e,i)=>after(i*.06,()=>{boltFx([[P.x,1.2,P.z],[e.x,1,e.z]],c,.06);dealHit(e,s,m,{kb:1});}));P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*(big?.08:.04));PA.emit(P.x,1,P.z,0,1,0,.6,.3,[hexArr(c)],0,0,0);}
 else if(T0==='shard'){for(let i=0;i<(big?8:5);i++){const a=i/(big?8:5)*6.283;spr13('shatter',P.x+Math.sin(a)*2,1,P.z+Math.cos(a)*2,1.2,.45,{col:c});}hitArea(P.x,P.z,3.4,s,m,{kb:5});sfx('zap');}
 else if(T0==='shade'){const e=near[0];if(e){slashFx(e.x,e.z,R(0,6.28),c,3,false);slashFx(e.x,e.z,R(0,6.28),c,2.6,true);dealHit(e,s,m*2,{kb:2});spr13('dsmoke',e.x,1,e.z,1.6,.5,{col:c});}}
 else if(T0==='void'){const cx=near[0]?near[0].x:P.x,cz=near[0]?near[0].z:P.z;vRune(cx,cz,'magic_05',c,5,.9,-4);for(const e of near)moveEnt(e,(cx-e.x)*.3,(cz-e.z)*.3,.3);after(.45,()=>{flashFx(cx,1,cz,c,3,.3);hitArea(cx,cz,3,s,m*1.4,{kb:6});sfx('boom');});}
 else{ringFx(P.x,P.z,c,.4,4.5,.45);hitArea(P.x,P.z,4,s,m,{kb:6});shake(.25);sfx('slam');}}
/* --- kombo bitirici: temel saldırının son vuruşunda yol rengiyle ek kesik (0,6 sn sınır) --- */
{const _mc=mOnCombo;mOnCombo=function(s,combo){const r=_mc.apply(this,arguments);try{const p=yolG18()||yolA18();if(p&&combo>=2&&Z&&Z.kind!=='town'){const t=performance.now();if(t-(YOL18.cbT||0)>600){YOL18.cbT=t;const g=!!yolG18();
  slashFx(P.x+Math.sin(P.face)*1.2,P.z+Math.cos(P.face)*1.2,P.face,p.c,g?4.2:3.2,false);if(g)slashFx(P.x,P.z,P.face+.6,0xffffff,3.4,true);
  hitArea(P.x+Math.sin(P.face)*1.4,P.z+Math.cos(P.face)*1.4,g?2.8:2.1,s,g?1.6:.9,{kb:g?5:3});if(g)spr13(pick(['ember','bolt','rune']),P.x+Math.sin(P.face)*1.6,1,P.z+Math.cos(P.face)*1.6,1.8,.35,{col:p.c});}}}catch(e){}return r;};}
/* --- Sv 1–49 sakin, yol ile görkem --- */
{const _vl=vfxLv10;vfxLv10=function(){const k=_vl.apply(this,arguments);if(!P||SET.vfx10==='full')return k;const Y=P.yol18;if(Y&&Y.g>=0)return Math.max(k,1.45);if(Y&&Y.a>=0)return Math.max(k,1.1);return(P.lvl||1)<50?Math.min(k,.85):k;};}
{const _sh=shake;shake=function(a){if(P&&(P.lvl||1)<50&&!(P.yol18&&P.yol18.a>=0))a*=.75;return _sh.call(this,a);};}
/* --- istatistik --- */
XSTAT.push(add=>{const pa=yolA18(),pg=yolG18(),Y=P&&P.yol18;if(pa){add(pa.dk,25+((Y.q||0)>=3?15:0));add('lifeP',8);}if(pg){add(pg.dk,60+((Y.qg||0)>=3?30:0));add('lifeP',20);add('cdr',10);add('move',5);}});
/* --- görev zinciri ve özel düşüş --- */
function yolQ18(god){const Y=yolS18();return god?{L:YOL18.q100,i:Y.qg||0,c:Y.c.g||0}:{L:YOL18.q50,i:Y.q||0,c:Y.c.a||0};}
function yolQTick18(god,kind){const Y=yolS18();const Q=yolQ18(god);if(Q.i>=Q.L.length)return;const st=Q.L[Q.i];if(st.k!==kind)return;
 const ck=god?'g':'a';Y.c[ck]=(Y.c[ck]||0)+1;if(Y.c[ck]<st.n)return;Y.c[ck]=0;const p=god?yolG18():yolA18();if(god)Y.qg=Q.i+1;else Y.q=Q.i+1;
 const done=(god?Y.qg:Y.q)>=Q.L.length;banner((god?t18('İlahi Görev','Divine Quest'):t18('Yol Görevi','Path Quest'))+t18(' tamam: ',' complete: ')+st.t,p.n+(done?t18(' · zincir tamamlandı!',' · chain complete!'):t18(' · sıradaki: ',' · next: ')+Q.L[Q.i+1].t));sfx('myth');
 if(Q.i===1||done){const it=makeUnique(Math.max(P.lvl,god?100:50),null,'y18_'+p.id);if(it){it.unid=false;dropItem(it,P.x+R(-1,1),P.z+R(-1,1));msg('<span style="color:'+hexC18(p.c)+'">'+t18('Yol eşyası düştü: ','Path item dropped: ')+esc(it.name)+'</span>');}}
 else{P.gold+=Math.round((god?4000:900)*(1+P.lvl/40));}
 if(done){calcStats();vRune(P.x,P.z,'magic_05',p.c,8,1.4,2);yolAura18(1);if(!god&&P.lvl>=100)after(2.5,()=>yolOpen18(1));}save();}
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);try{if(was&&P&&!e.summon&&!e.ally&&P.yol18){const Y=P.yol18;const kind=e.boss?'boss':e.rar>=2?'elite':'kill';
  for(const g of [0,1]){if(g?Y.g<0:Y.a<0)continue;yolQTick18(g,'kill');if(kind!=='kill')yolQTick18(g,kind);}
  const p=yolG18()||yolA18();if(p){YOL18.kc=(YOL18.kc||0)+1;if(YOL18.kc>=(Y.g>=0?8:14)){YOL18.kc=0;yolSig18(p,Y.g>=0);}
   if(e.boss&&chance(Y.g>=0?.14:.1)||e.rar>=2&&chance(.008)){const it=makeUnique(Math.max(P.lvl,50),null,'y18_'+p.id);if(it)dropItem(it,e.x,e.z);}}}}catch(x){console.warn('yol18',x);}return r;};}
/* --- aura / taç (kalıcı tek ağlar) --- */
const YA18={ring:null,ring2:null,crown:null,halo:null,sig:'',t:0};
function yolCrownGeo18(){const g=new THREE.CylinderGeometry(.2,.17,.12,12,1,true);const p=g.attributes.position;for(let i=0;i<p.count;i++){if(p.getY(i)>0){const a=Math.atan2(p.getZ(i),p.getX(i));const k=Math.round((a+Math.PI)/(Math.PI*2)*12)%2;p.setY(i,.06+(k?.14:0));}}p.needsUpdate=true;const h=new THREE.TorusGeometry(.3,.022,4,24);h.rotateX(Math.PI/2);h.translate(0,.34,0);const A=g.toNonIndexed(),B=h.toNonIndexed();const pa=A.attributes.position.array,pb=B.attributes.position.array;const all=new Float32Array(pa.length+pb.length);all.set(pa,0);all.set(pb,pa.length);const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.BufferAttribute(all,3));m.computeBoundingSphere();return m;}
function yolAura18(force){if(!P||typeof scene==='undefined')return;const pa=yolA18(),pg=yolG18();const p=pg||pa;const sig=p?p.id+(pg?'g':'a'):'';if(!force&&sig===YA18.sig)return;YA18.sig=sig;
 for(const k of ['ring','ring2']){const m=YA18[k];if(m){m.visible=false;}}if(YA18.crown)YA18.crown.visible=false;if(!p)return;
 if(!YA18.ring){YA18.ring=new THREE.Mesh(VPL,vMat('magic_05',0xffffff,.4));YA18.ring.rotation.x=-Math.PI/2;YA18.ring.renderOrder=4;}
 YA18.ring.material.color.setHex(p.c);YA18.ring.material.opacity=pg?.55:.32;YA18.ring.scale.setScalar(pg?1.15:.75);YA18.ring.visible=true;
 if(pg){if(!yolLite18()){if(!YA18.ring2){YA18.ring2=new THREE.Mesh(VPL,vMat('magic_02',0xffffff,.35));YA18.ring2.rotation.x=-Math.PI/2;YA18.ring2.renderOrder=4;}YA18.ring2.material.color.setHex(p.c);YA18.ring2.scale.setScalar(.8);YA18.ring2.visible=true;}
  if(!YA18.crown){const mt=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});YA18.crown=new THREE.Mesh(yolCrownGeo18(),mt);}
  YA18.crown.material.color.setHex(p.c);YA18.crown.visible=true;}}
XTICK.push(dt=>{if(!P||!P.yol18||(P.yol18.a<0&&P.yol18.g<0))return;const r=YA18.ring;if(!r||!r.visible){yolAura18();return;}
 if(r.parent!==scene)scene.add(r);r.position.set(P.x,.05,P.z);r.rotation.z+=dt*.4;const r2=YA18.ring2;if(r2&&r2.visible){if(r2.parent!==scene)scene.add(r2);r2.position.set(P.x,.07,P.z);r2.rotation.z-=dt*.7;}
 const cr=YA18.crown;if(cr&&cr.visible&&P.rig&&P.rig.root){const root=P.rig.root;if(cr.parent!==root)root.add(cr);cr.position.set(0,2.18,0);cr.rotation.y+=dt*.6;
  const k=.85+Math.sin(T*3)*.15;cr.material.opacity=k;}
 if(LOW)return;YA18.t-=dt;if(YA18.t<=0){const g=P.yol18.g>=0;YA18.t=g?.12:.3;const p=yolG18()||yolA18();if(!p)return;const a=T*2.3;
  PA.emit(P.x+Math.sin(a)*(g?1:.7),g?.3:.15,P.z+Math.cos(a)*(g?1:.7),0,g?1.6:.6,0,g?.9:.6,g?.2:.14,[hexArr(p.c)],-.2,1,0);}});
/* --- seçim olayı --- */
function yolCard18(p,o){o=o||{};return`<div class="y18c${o.cls?' '+o.cls:''}" style="--c:${hexC18(p.c)}" ${o.attr||''}><img src="${p.img}" alt="" loading="lazy" decoding="async"><div class="y18t"><b>${esc(p.n)}</b><small>${p.god?t18('İlahlık · Sv 100','Godhood · Lv 100'):t18('İlk Yol · Sv 50','First Path · Lv 50')}</small></div>${o.body||''}</div>`;}
function yolOpen18(god){if(!P)return;const Y=yolS18();if(god?(Y.g>=0||Y.a<0):Y.a>=0)return;const C=YOL18.cn[P.cls]||'';
 const ids=god?(Y.a===0?[2,3]:[4,5]):[0,1];const ps=ids.map(i=>yolP18(P.cls,i));
 modal(`<div class="y18m${god?' god':''}"><div class="y18h"><span>${god?t18('İLAHLIK EŞİĞİ','THRESHOLD OF GODHOOD'):t18('YOL AYRIMI','THE PARTING OF WAYS')}</span><b>${god?t18('Hangi tanrı olacaksın?','Which god will you become?'):C+t18(' · ilk yolunu seç',' · choose your first path')}</b><small>${god?t18('Seçtiğin '+esc(yolA18().n)+' yolunun iki ilahlığından biri. Büyük bir karar: sonradan yalnız yüklü altınla sıfırlanır.','One of the two godhoods of your '+esc(yolA18().n)+' path. A grave choice: it can only be reset later for a heavy price in gold.'):t18('Seviye 50: iki yoldan birini seç. Kendi görev zinciri, becerisi, eşyası ve aurası açılır. 100. seviyede bu yolun iki ilahlığı seni bekler.','Level 50: choose one of two paths. It unlocks its own quest chain, skill, item and aura. At level 100 its two godhoods await you.')}</small></div>
  <div class="y18pick">${ps.map(p=>yolCard18(p,{attr:`data-y18p="${p.i}"`,body:`<p>${esc(p.d)}</p><ul><li>✦ ${esc(p.sk)} <i>(${p.cb.length}${t18(' aşamalı ','-stage ')}${p.god?t18('nihai','ultimate'):t18('kombo','combo')})</i></li><li>◈ ${esc(p.it[2])}</li><li>✧ ${p.god?t18('Taç, hâle ve ilahi aura','Crown, halo and divine aura'):t18('Yol aurası ve kombo bitirici','Path aura and combo finisher')}</li></ul><button class="btn pri" data-y18ok="${p.i}">${t18('Bu yolu seç','Choose this path')}</button>`})).join('')}</div>
  <div class="y18f"><button class="btn sm" data-y18x>${t18('Sonra karar ver','Decide later')}</button></div></div>`,o=>{o.querySelectorAll('[data-y18ok]').forEach(b=>b.onclick=()=>yolPick18(+b.dataset.y18ok));const x=o.querySelector('[data-y18x]');if(x)x.onclick=()=>{modalClose();msg(t18('Yol seçimi Gelişim → Yükseliş sekmesinde seni bekliyor','Your path choice awaits in Progress → Ascension'));};});sfx('myth');}
function yolPick18(i){const Y=yolS18();const p=yolP18(P.cls,i);if(!p)return;const god=p.god;if(god){if(Y.a<0||Y.g>=0||P.lvl<100||(Y.q||0)<3||p.par!==Y.a)return;Y.g=i;Y.c.g=0;Y.qg=0;}else{if(Y.a>=0||P.lvl<50)return;Y.a=i;Y.c.a=0;Y.q=0;}
 modalClose();if(PANEL)try{renderPanel();}catch(e){}yolSync18();calcStats();save();
 const c=p.c;cine(god?4:3);hitstop(god?.5:.3);shake(god?1.2:.8);sfx('mythdrop');yolFlash18(c,1);
 for(let k=0;k<(god?14:9);k++)after(k*.1,()=>{ringFx(P.x,P.z,c,.4,2+k*(god?1.6:1.1),.7);vSprite(P.x,1+k*.4,P.z,'flare_01',c,2+k*.4,.6);});
 vSprite(P.x,god?7:5,P.z,'light_03',c,god?12:7,1.6);vRune(P.x,P.z,'magic_05',c,god?14:9,2.2,1.5);if(god)vRune(P.x,P.z,'magic_02',0xffffff,9,2.2,-2);
 const el=$('#mythfx');if(el){el.innerHTML=`<img class="y18rv" src="${p.img}" alt=""><b style="color:#fff;text-shadow:0 0 20px ${hexC18(c)},0 0 60px ${hexC18(c)}">${esc(p.n.toLocaleUpperCase('tr'))}</b><span>${god?t18('İLAHLIĞA YÜKSELDİN','YOU HAVE ASCENDED'):t18('YOLUN AÇILDI','YOUR PATH IS OPEN')}</span>`;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');}
 after(2.4,()=>banner((god?t18('İlahlık: ','Godhood: '):t18('Yol: ','Path: '))+p.n,p.sk+t18(' becerisi açıldı · görev zinciri başladı',' skill unlocked · quest chain started')));yolAura18(1);
 after(3,()=>msg('<span style="color:'+hexC18(c)+'">'+esc(p.sk)+'</span>'+t18(' Beceriler panelinde · ',' in the Skills panel · ')+(god?YOL18.q100:YOL18.q50)[0].t+t18(' görevi başladı',' quest started')));}
/* eşikte bir kez sor (güvenli anda: kasaba ya da yakında düşman yok) */
setInterval(()=>{try{if(MODE!=='play'||!P||PANEL||!Z)return;const o=$('#rcO');if(o&&!o.classList.contains('hide'))return;const Y=yolS18();if(YOL18.sync!==P.cls+Y.a+Y.g){YOL18.sync=P.cls+Y.a+Y.g;yolSync18();yolAura18(1);}
 const g=Y.a>=0&&Y.g<0&&P.lvl>=100&&(Y.q||0)>=3;const a=Y.a<0&&P.lvl>=50;if(!a&&!g)return;const key=P.name+(g?'g':'a');if(YOL18.asked===key)return;
 if(Z.kind!=='town'){for(const e of Z.enemies)if(!e.dead&&dist(e.x,e.z,P.x,P.z)<12)return;}YOL18.asked=key;yolOpen18(g?1:0);}catch(e){}},1500);
/* --- Gelişim → Yükseliş: 48 yol ağacı --- */
function yolTree18(cls){const Y=P&&P.cls===cls?yolS18():null;const own=!!Y;const L=[0,1,2,3,4,5].map(i=>yolP18(cls,i));const lvl=P.lvl||1;
 const st=i=>{if(!own)return'';const p=L[i];if(!p.god)return Y.a===i?'on':Y.a>=0?'lk':lvl>=50?'av':'';if(Y.g===i)return'on';if(Y.g>=0||Y.a<0||p.par!==Y.a)return'lk';return lvl>=100&&(Y.q||0)>=3?'av':'';};
 const ln=(x1,x2,on)=>`<line x1="${x1}" y1="0" x2="${x2}" y2="10" class="${on?'on':''}"/>`;
 const a0=own&&Y.a===0,a1=own&&Y.a===1;
 const card=i=>{const p=L[i],s=st(i);return yolCard18(p,{cls:s,attr:`data-y18i="${i}"`,body:s==='av'?`<button class="btn pri sm" data-y18ok="${i}">${t18('Seç','Choose')}</button>`:s==='on'?'<em>✓ '+t18('seçildi','chosen')+'</em>':''});};
 return`<div class="y18tree" style="--c0:${hexC18(L[0].c)}"><div class="y18root"><b>${esc(YOL18.cn[cls])}</b><small>${t18('Sv 1–49 · temel sınıf','Lv 1–49 · base class')}</small></div>
 <svg class="y18ln" viewBox="0 0 100 10" preserveAspectRatio="none">${ln(50,25,a0)}${ln(50,75,a1)}</svg>
 <div class="y18r2">${card(0)}${card(1)}</div><div class="y18lv">${t18('Sv 50 · İlk Yol','Lv 50 · First Path')}</div>
 <svg class="y18ln" viewBox="0 0 100 10" preserveAspectRatio="none">${ln(25,12.5,a0&&Y.g===2)}${ln(25,37.5,a0&&Y.g===3)}${ln(75,62.5,a1&&Y.g===4)}${ln(75,87.5,a1&&Y.g===5)}</svg>
 <div class="y18r4">${card(2)}${card(3)}${card(4)}${card(5)}</div><div class="y18lv god">${t18('Sv 100 · İlahlık','Lv 100 · Godhood')}</div></div>`;}
function yolInfo18(){const Y=yolS18();const out=[];for(const god of [0,1]){const p=god?yolG18():yolA18();if(!p)continue;const Q=yolQ18(god);
 out.push(`<div class="card y18inf" style="--c:${hexC18(p.c)}"><b>${god?t18('İlahi görev zinciri','Divine quest chain'):t18('Yol görev zinciri','Path quest chain')} · ${esc(p.n)}</b>${Q.L.map((s,i)=>`<small class="${i<Q.i?'ok':i===Q.i?'cur':''}">${i<Q.i?'✓':i===Q.i?'▸':'·'} <b>${s.t}</b>: ${s.n} ${s.d}${i===Q.i?` (${Q.c}/${s.n})`:''}${i===1?t18(' · ödül: yol eşyası',' · reward: path item'):i===2?t18(' · ödül: mühür + eşya',' · reward: seal + item'):t18(' · ödül: altın',' · reward: gold')}</small>`).join('')}
  <small>${t18('Beceri','Skill')}: <b>${esc(p.sk)}</b> (${p.cb.join(' → ')}) · ${t18('Eşya','Item')}: <b>${esc(p.it[2])}</b> · ${t18('Bonus: %'+(god?60:25)+' '+(({physP:'fiziksel',spellP:'büyü',fireP:'ateş',coldP:'soğuk',lightP:'yıldırım'})[p.dk]||'')+' hasar','Bonus: '+(god?60:25)+'% '+(({physP:'physical',spellP:'spell',fireP:'fire',coldP:'cold',lightP:'lightning'})[p.dk]||'')+' damage')}</small>${yolRsBtn18(god)}</div>`);}
 if(Y.a>=0&&Y.g<0)out.push(`<div class="card"><small>${P.lvl<100?t18('İlahlık 100. seviyede açılır.','Godhood unlocks at level 100.'):(Y.q||0)<3?t18('İlahlık için önce yol görev zincirini bitir.','Finish the path quest chain to unlock godhood.'):t18('İlahlık hazır: yukarıdan seç.','Godhood is ready: choose above.')}</small></div>`);
 if(Y.a<0)out.push(`<div class="card"><small>${P.lvl<50?t18('İlk yol 50. seviyede açılır. O zamana dek vuruşlar ve efektler sade, kontrollü.','Your first path unlocks at level 50. Until then strikes and effects stay calm and controlled.'):t18('İlk yolun hazır: yukarıdan seç.','Your first path is ready: choose above.')}</small></div>`);return out.join('');}
function yolHTML18(){const v=YOL18.view&&YOLD18[YOL18.view]?YOL18.view:P.cls;
 return`<div class="y18cls">${YOL18.cls.map(c=>`<button class="tab${c===v?' on':''}" data-y18v="${c}">${YOL18.cn[c]}${c===P.cls?' ★':''}</button>`).join('')}</div>${yolTree18(v)}${v===P.cls?yolInfo18():'<div class="sub">'+t18('Başka bir sınıfın yolları (önizleme)','Another class\'s paths (preview)')+'</div>'}`;}
{const _ph=pasHTML;pasHTML=function(){if(PTAB!=='asc')return _ph.apply(this,arguments);let old='';try{old=_ph.apply(this,arguments);}catch(e){}
 return yolHTML18()+`<details class="y18old"><summary>${t18('Bölge yükselişi (patron puanları)','Zone ascension (boss points)')}</summary>${old}</details>`;};}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL==='pas'&&PTAB==='asc'){const B=$('#pBody');if(B&&!B.dataset.y18){B.dataset.y18=1;B.addEventListener('click',e=>{if(!(PANEL==='pas'&&PTAB==='asc'))return;
  const v=e.target.closest('[data-y18v]');if(v){YOL18.view=v.dataset.y18v;sfx('ui_tab');renderPanel();return;}
  const ok=e.target.closest('[data-y18ok]');if(ok&&(!YOL18.view||YOL18.view===P.cls)){const i=+ok.dataset.y18ok;const Y=yolS18();if(i<2?Y.a<0:Y.g<0){closePanel();yolOpen18(i>=2?1:0);}}});}}}catch(e){}return r;};}
/* --- online: yol rengi bakış verisinde (lk.yc, lk.yg) → uzak oyuncuda aynı halka + taç (yalnız rig kurulurken, malzeme renge göre önbellekli) --- */
{const _nl=netLook;netLook=function(){const o=_nl.apply(this,arguments);try{const p=yolG18()||yolA18();if(o&&p){o.yc=p.c;o.yg=yolG18()?1:0;}}catch(e){}return o;};}
{const _es=eqSig;eqSig=function(){const s=_es.apply(this,arguments);const Y=P&&P.yol18;return Y?s+'|y'+Y.a+'.'+Y.g:s;};}
const YR18={m:{},cg:null,hg:null};
function yolRM18(k,c,f){const key=k+c;return YR18.m[key]||(YR18.m[key]=f());}
{const _nb=netBuildRemote;netBuildRemote=function(r,m){const out=_nb.apply(this,arguments);try{const lk=r.lk;if(r.rig&&lk&&lk.yc!=null){const c=+lk.yc,g=!!lk.yg,root=r.rig.root;
  const ring=new THREE.Mesh(VPL,yolRM18('r',c,()=>{const mt=vMat('magic_05',c,g?.5:.3);return mt;}));ring.rotation.x=-Math.PI/2;ring.position.y=.05;ring.scale.setScalar(g?1.15:.75);ring.renderOrder=4;ring.userData.y18=1;root.add(ring);r.y18r=ring;
  if(g){if(!YR18.cg)YR18.cg=yolCrownGeo18();const mt=yolRM18('c',c,()=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
   const cr=new THREE.Mesh(YR18.cg,mt);cr.position.set(0,2.18,0);cr.userData.y18=1;root.add(cr);r.y18c=cr;}else r.y18c=null;}}catch(e){console.warn('yol18 net',e);}return out;};}
XTICK.push(dt=>{if(!NET.on)return;for(const k in NET.remote){const r=NET.remote[k];if(r.y18r&&r.rig&&r.rig.root.visible){r.y18r.rotation.z+=dt*.4;if(r.y18c)r.y18c.rotation.y+=dt*.6;}}});
/* --- yol sıfırlama (altınla; yol sıfırlanırsa ilahlık da gider) --- */
function yolRsCost18(god){return Math.round((god?60000:20000)*(1+(P.lvl||1)/25));}
function yolRsBtn18(god){const c=yolRsCost18(god);return`<button class="btn sm y18rs" data-y18rs="${god?1:0}" ${P.gold>=c?'':'disabled'}>${god?t18('İlahlığı sıfırla','Reset godhood'):t18('Yolu sıfırla','Reset path')} · ${c} ${t18('altın','gold')}</button>`;}
function yolReset18(god){const Y=yolS18();const c=yolRsCost18(god);if(P.gold<c)return;
 modal(`<div class="y18m"><div class="y18h"><span>${t18('YOLDAN DÖNÜŞ','TURNING BACK')}</span><b>${god?t18('İlahlığı bırak?','Renounce godhood?'):t18('Yolu bırak?','Abandon your path?')}</b><small>${god?t18('İlahlık seçimi ve ilahi görev ilerlemesi silinir.','Your godhood and divine quest progress are erased.'):t18('Yol, ilahlık ve tüm görev ilerlemesi silinir. Eşyaların sende kalır.','Your path, godhood and all quest progress are erased. You keep your items.')} · ${c} ${t18('altın','gold')}</small></div>
 <div class="y18f"><button class="btn pri" data-y18rsok>${t18('Onayla','Confirm')}</button> <button class="btn" data-y18x>${t18('Vazgeç','Cancel')}</button></div></div>`,o=>{o.querySelector('[data-y18x]').onclick=modalClose;o.querySelector('[data-y18rsok]').onclick=()=>{if(P.gold<c)return;P.gold-=c;
  Y.g=-1;Y.qg=0;Y.c.g=0;if(!god){Y.a=-1;Y.q=0;Y.c.a=0;}YOL18.asked=null;modalClose();yolSync18();yolAura18(1);calcStats();save();sfx('ui_err');banner(t18('Yol sıfırlandı','Path reset'),god?t18('İlahlık yeniden seçilebilir','Godhood can be chosen again'):t18('Yol yeniden seçilebilir','Your path can be chosen again'));try{renderPanel();}catch(e){}};});}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-y18rs]');if(b&&!b.disabled)yolReset18(b.dataset.y18rs==='1');});
/* --- yol görünümü: pelerin/omuzluk/kemer yol rengine çalar, ilahta miğfer boynuzlu ve yol renginde parlar (rig kurulurken bir kez; kare maliyeti yok, online'da da görünür) --- */
{const _el=eqLook;eqLook=function(){const o=_el.apply(this,arguments);try{const pg=yolG18(),p=pg||yolA18();if(o&&p){const k=pg?.7:.45;
  if(o.cloak!=null)o.cloak=mixCol(o.cloak,p.c,k*.8);if(o.pads!=null)o.pads=mixCol(o.pads,p.c,k*.35);o.beltC=mixCol(o.beltC!=null?o.beltC:0x3a2410,p.c,k*.5);o.col=mixCol(o.col,p.c,pg?.18:.08);
  if(pg){if(o.helm!=null){o.helmS='horn';o.helmE=p.c;}o.amulet=p.c;}}}catch(e){}return o;};}
/* --- imza hareketleri: kombonun son aşamasında yola özgü beden hareketi (zamanlayıcıyla; ilahta tam, yolda kısaltılmış) --- */
function yolMove18(p,god,s){if(!P||!P.rig||!Z)return;const c=p.c,root=P.rig.root,sc=god?1:.6;P.ifr=Math.max(P.ifr||0,god?1.1:.6);
 const near=()=>{const L=[];for(const e of Z.enemies)if(!e.dead&&dist(e.x,e.z,P.x,P.z)<11)L.push(e);L.sort((a,b)=>dist(a.x,a.z,P.x,P.z)-dist(b.x,b.z,P.x,P.z));return L;};
 const T0=p.sig;
 if(T0==='storm'||T0==='rain'||T0==='pillar'){/* yüksel, havada süzül, çakıl */const H=2.4*sc;for(let i=1;i<=10;i++)after(i*.03,()=>{if(P.rig)P.rig.root.position.y=H*Math.sin(i/10*Math.PI/2);});
  for(let i=0;i<(god?4:2);i++)after(.32+i*.12,()=>{const e=near()[i];if(!e)return;if(T0==='storm')boltFx([[P.x,H+1,P.z],[e.x,.6,e.z]],c,.1);else vSprite(e.x,3,e.z,T0==='pillar'?'light_03':'flare_01',c,3,.35);hitArea(e.x,e.z,1.6,s,god?1.6:1,{kb:3});});
  const tE=.32+(god?4:2)*.12;for(let i=1;i<=6;i++)after(tE+i*.025,()=>{if(P.rig)P.rig.root.position.y=H*(1-i/6);});
  after(tE+.17,()=>{if(P.rig)P.rig.root.position.y=0;ringFx(P.x,P.z,c,.3,5*sc+1,.45);hitArea(P.x,P.z,3.5*sc+1,s,god?2.2:1.2,{kb:7});shake(god?.8:.4);sfx('slam');});}
 else if(T0==='shade'){/* düşmandan düşmana gölge sıçrayışı */near().slice(0,god?5:3).forEach((e,i)=>after(i*.13,()=>{if(e.dead||!P)return;const a=Math.atan2(P.x-e.x,P.z-e.z);moveEnt(P,e.x+Math.sin(a+Math.PI)*1.1-P.x,e.z+Math.cos(a+Math.PI)*1.1-P.z,.3);P.face=Math.atan2(e.x-P.x,e.z-P.z);
  slashFx(e.x,e.z,P.face,c,2.8,i%2===1);spr13('dsmoke',P.x,1,P.z,1.3,.35,{col:c});dealHit(e,s,god?2:1.2,{kb:2});}));}
 else if(T0==='void'){/* havada döner, çevreyi çeker, çökertir */for(let i=1;i<=16;i++)after(i*.03,()=>{if(!P.rig)return;P.rig.root.position.y=Math.sin(i/16*Math.PI)*1.2*sc;P.face+=.5;if(i%4===0)for(const e of near())moveEnt(e,(P.x-e.x)*.12,(P.z-e.z)*.12,.3);});
  after(.52,()=>{if(P.rig)P.rig.root.position.y=0;vRune(P.x,P.z,'magic_05',c,6*sc+2,.7,-5);flashFx(P.x,1,P.z,c,3*sc+1,.3);hitArea(P.x,P.z,3.2*sc+1,s,god?2.4:1.3,{kb:8});sfx('boom');});}
 else if(T0==='drain'){/* kan girdabı: döner, bağlar çeker, iyileşir */for(let i=1;i<=12;i++)after(i*.035,()=>{P.face+=.55;});
  near().slice(0,god?6:3).forEach((e,i)=>after(.1+i*.05,()=>{boltFx([[P.x,1.2,P.z],[e.x,1,e.z]],c,.07);dealHit(e,s,god?1.4:.8,{kb:-2});}));after(.45,()=>{P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*(god?.12:.05));ringFx(P.x,P.z,c,.3,3,.4);});}
 else{/* shard/burst: üç dalga halinde yere vuruş */for(let w=0;w<(god?3:2);w++)after(w*.16,()=>{const r=1.8+w*1.6;ringFx(P.x,P.z,c,r*.5,r+.6,.35);hitArea(P.x,P.z,r+.4,s,god?1.3:.8,{kb:4+w*2});
  if(T0==='shard')for(let i=0;i<4;i++){const a=i/4*6.283+w;spr13('shatter',P.x+Math.sin(a)*r,.8,P.z+Math.cos(a)*r,1,.35,{col:c});}shake(.25);});
  sfx('slam');}}
{const _fin=yolFinale18;yolFinale18=function(p,god,s){try{yolMove18(p,god,s);}catch(e){console.warn('yol18 move',e);}return _fin.apply(this,arguments);};}
/* --- İngilizce Yenilikler (1.3 bölümü) --- */
if(EN18){const _kn=kmNews;kmNews=function(){const r=_kn.apply(this,arguments);try{const d=document.getElementById('kmnew');if(d){const s=d.querySelector('.s'),u=d.querySelector('ul');
 if(s&&/1\.3/.test(s.textContent)){s.textContent='Alpha 1.3 · Ascension Paths';if(u)u.innerHTML='<li><b>Crowds and shake (1.3.1)</b> · Enemies no longer stack on one spot; they spread out and surround you. Camera shake is a smooth impact instead of random jitter, same strength.</li><li><b>48 ascension paths</b> · 6 paths per class: at level 50 choose one of two paths, at level 100 one of its two godhoods awaits. Each choice arrives as a cinematic moment.</li><li><b>Path skills</b> · A 3-stage combo skill per path and a 4-stage divine ultimate per godhood, each with its own body movement; a path-colored finisher on your last basic hit and a path signature triggered by kills (storm, blood drain, void, shattered glass…).</li><li><b>Path quests and items</b> · A 3-step quest chain for every path and godhood; a unique path item as reward, also dropped by bosses.</li><li><b>Divine look</b> · Path-colored cloak and trim, horned glowing helm, a spinning crown and halo, twin aura rings; friends see it online.</li><li><b>Calm start</b> · Levels 1–49 have calmer hit effects and shake; grandeur comes with your path.</li><li><b>Progress → Ascension</b> · 48-card path tree (base → 2 paths → 4 gods), previews of all 8 classes, quest progress; paths can be reset for gold.</li><li><b>Performance</b> · Fewer draw calls and less first-frame stutter (FPS17).</li>';}}}catch(e){}return r;};}
