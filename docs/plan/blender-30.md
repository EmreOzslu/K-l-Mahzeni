# Blender 30 · sıradaki tasarımlar

2026-12-24'te hazırlandı. **Yalnız plan: Emre seçmeden üretim başlamaz.** Sıra, oyundaki güncel model çekimleri ve `tools/beden.py` ölçümüne göre: önce en çok görünen ve en zayıf duran.

## Neden bu sıra
- **Kasaba halkı** yüzsüz kukla gibi duruyor, oyuncu her inişte onları görüyor. At ve köpek de aynı durumda.
- **Beş patronun** yakın çekiminde beden okunmuyor, diken ve şerit yığını görünüyor.
- **Düşmanlar bütçeyi aşıyor:** ortalama 6.240 üçgen (bütçe 3.000), patronlar 22.890 (bütçe 12.000). Ayrıntısı dokuya pişmiş Blender modeli hem daha okunur hem daha hafif olabilir.
- Şövalye, cadı ve mitik/ilahi takımlar yeni yapıldı, listede yok. Gölge Avcısı ve Kan Rahibi "Çok yakında" olduğu için onlara da iş açılmadı.

## Liste
Boy: S küçük, M orta, L büyük. "Önce" sütunu bitmeden başlanmaz.

| Kod | Tasarım | Nasıl görünmeli | Oyunda neyin yerine | Boy | Önce |
|---|---|---|---|---|---|
| **A** | **Kasaba halkı** | | | | |
| BL-01 | Ortak halk bedeni | Erkek, kadın, çocuk; gerçek yüz, el, ayak; genç ve yaşlı yüz seçenekleri | `04_rig` halk parçaları | L | |
| BL-02 | Halk giysi dolabı | 12 değişebilir parça: önlük, şal, yün yelek, kukuleta, çizme, sepet. Aynı beden 20 ayrı kişi olur | Halk ve esnaf kıyafeti | M | 01 |
| BL-03 | Demirci Garrod | Yanık önlük, kalın önkol, kıvılcım izli yüz, belde çekiç ve maşa | Demirci | M | 01 |
| BL-04 | Simyacı Wenna ve Okültist Morwen | Wenna: şişe askılı kemer, lekeli eldiven. Morwen: tül peçe, kemik tılsım, uzun kol | İki dükkân sahibi | M | 01 |
| BL-05 | Kumarbaz Ziska ve Seyis Halvard | Ziska: yamalı kadife, zar kolye. Halvard: deri tozluk, omuzda gem | İki dükkân sahibi | M | 01 |
| BL-06 | Kale muhafızı | Zincir gömlek, kale armalı tabard, açık miğfer; genç, yaşlı ve emekli üç yüz | Muhafızlar, Emekli Muhafız Kel | M | 01 |
| **B** | **Hayvanlar** | | | | |
| BL-07 | At ve Kül Atı | Gerçek kas ve toynak, yele kartları, eyer; binekte kor gözlü zırhlı hâl | Kasaba atı, ilk binek | L | |
| BL-08 | Kemik Kurdu ve Gölge Aygırı | Kaburgası açık kurt; duman yeleli siyah aygır (duman ayrı efekt) | Öteki iki binek | M | 07 |
| BL-09 | Köpek, kuzgun, kül kedisi | Zayıf kale köpeği, tüyü okunan kuzgun, küle bulanmış kedi | Kasaba köpeği, iki yoldaş | M | |
| **C** | **Patronlar** (hepsi `715`in ikinci perdesi için hasarlı hâliyle) | | | | |
| BL-10 | Mezar Kralı Vorh | Çökmüş dev iskelet kral, tacı kafatasına kaynamış, yırtık taht pelerini. İkinci hâl: göğüs açılır, içi turkuaz | `king` | L | |
| BL-11 | Boğulmuş Rahibe Ilse | Islak örtü, yüzen saç, boynunda batık çan. İkinci hâl: örtü düşer, yüz görünür | `nun` | L | |
| BL-12 | Kök Ana Verdra | Kadın gövdesi ağaca dönmüş, geyik boynuzu taç, karnında kovuk. İkinci hâl: kovuk yanar | `kok` | L | |
| BL-13 | Demirci Ana Kethra | Örs omuzlu, sırtında ocak, erimiş önlük, dev çekiç. İkinci hâl: zırh kızarır, plakalar düşer | `smith` | L | |
| BL-14 | Kül Piskoposu Aurel | İnce, çok uzun; yanmış cüppe, hale yerine kırık vitray. İkinci hâl: vitray dağılıp çevresinde döner | `bishop` | L | |
| BL-15 | Üç gizli patron | Umbar: ağzı dikili dinleyici. Morwe: altın yutmuş şişkin tüccar. Gölgen: oyuncunun silueti | `714` | L | |
| **D** | **Düşmanlar** (aileler ortak beden kullanır, silueti parça ayırır) | | | | |
| BL-16 | Ceset ailesi | Çürümüş: çökük. Mezar Devi: tek omzu iri. Leş Yiyen: dört ayak üstünde, uzun kol | `zombie` `brute` `ghoul` | L | |
| BL-17 | İskelet ailesi | Okçu: sadaklı, ince. Düşmüş Şövalye: yarım plaka, kırık kalkan. Orman Avcısı: boynuzlu | `archer` `knight` `huntress` | M | |
| BL-18 | Cüppeli ailesi | Dört ayrı baş: çan külah, kemik maske, boynuzlu kukuleta, demir yüzlük. Uzaktan karışmaz | `caster` `necro` `cultist` `inquis` | M | |
| BL-19 | Dört ayaklı ailesi | Kül Tazısı: kor kaburga. Solgun Kurt: seyrek tüy. Mezar Köpeği: sırtında mezar taşı | `hound` `wolf` `gravedog` | M | |
| BL-20 | Taş ve cüruf ailesi | Golem: üst üste cüruf. Lav Ağzı: gövdesi fırın kapısı. Gargoyl: heykelken fark edilmez | `golem` `magmaw` `gargoyle` | M | |
| BL-21 | Üç soy | Kuluçka: yumurta keseli sırt. Ayna: önü çatlak ayna. Dikiş: ayrı bedenlerden dikilmiş | `716` | L | 16 |
| BL-22 | Kat Lordu nişanları | Sekiz mekaniğe sekiz büyük parça (çan, kafes, mum tacı, mühür…). 32 lord uzaktan tanınır | `46_lords`, `99_patron` | M | 16, 17, 18 |
| **E** | **Eşya** | | | | |
| BL-23 | Mitik ve ilahi silahlar | 36 takımla aynı dilde: şövalyeye kılıç, balta, gürz; cadıya asa, değnek, küre | `695` üst kademeler | L | |
| BL-24 | Kalkan ailesi | Uçurtma, kule, yuvarlak ve kırık kalkan; ön ve arka yüz ayrı işlenir | Lekeli duran tek kalkan | M | |
| BL-25 | Efsanevi zırhlar | Şövalyeye 4, cadıya 4 takım; mitiğin altında kalır: aurasız, tek vurgu renkli | `689` efsanevi kademe | L | |
| BL-26 | Takı ve tılsım | Yüzük, kolye ve tılsımın gerçek modeli; çanta simgesi bunlardan çekilir | Takı simgeleri | S | |
| **F** | **Mekân** | | | | |
| BL-27 | Kül Kuyusu ve kafes | Oyunun simgesi: aşınmış kuyu ağzı, çıkrık, dövme demir kafes, tek tek halkalı zincir | Kuyu ve iniş sahnesi | L | |
| BL-28 | Kalenin altı yapısı | Han, dükkânlar, sur, şifahane, taş atölyesi, kule; her birinin üç kademesi ayrı görünür | `720` | L | |
| BL-29 | Beş patron meydanı | Taht, batık sunak, kök kalbi, dev örs, kırık vitray. Meydan patronu haber verir | Patron odası süsleri | L | 10–14 |
| BL-30 | Sandık, sunak, kırılanlar | Nadirliğe göre dört sandık; avize, fıçı, sütun ve duvarın kırık hâli | Hazır sandık modeli, `718` | M | |

## Önerilen paketler
1. **Yaşayan kale:** 01, 02, 03, 06. En görünür kazanç; 01 bitince geri kalan halk ucuzlar.
2. **İlk patron ve yolu:** 10, 16, 17, 27. Yeni oyuncunun ilk bir saati.
3. **Kalan esnaf ve hayvanlar:** 04, 05, 07, 08, 09.
4. **Derinler:** 11–14, 18, 19, 20.
5. **Ganimet:** 23, 24, 25, 26.
6. **Büyük sahneler:** 15, 21, 22, 28, 29, 30.

## Her iş için kurallar
- Kaynak Python (`tools/blender/`), çıktı sıkıştırılmış GLB ve hafif dizin. `tools/blender/kutsal` hattı (üret, sıkıştır, simge, oyun içi çekim) yeniden kullanılır.
- Üçgen hedefi: halk 6.000, hayvan 1.500, düşman 3.000, patron 12.000. Düşman tek, patron en çok iki malzeme.
- Alev, duman, ışık modele gömülmez; ayrı efekttir ve kalite kademesine bağlıdır. Yeni dinamik ışık yok.
- Mevcut iskelet, vuruş alanı ve davranış değişmez; yalnız görünüş değişir. Eski model kapatma anahtarıyla geri gelir.
- Bitti sayılması için: duruş, yürüme, vuruş ve ölüm pozunda iç içe geçme yok; `perf.py` önceki sürümden kötü değil; varlıklar `ops/cloudflare/beta.assets` ve `assets/CREDITS.md` içinde.

## Emre'nin kararı gereken
- **BL-23:** mitik/ilahi rehberi "silah ekleme" diyordu. Buradaki öneri yeni silah değil, var olan yedi türün üst kademe görünüşü.
- **BL-07:** gerçekçi at 1.500 üçgene sığmayabilir; binek için bütçe ayrıca belirlenir.
