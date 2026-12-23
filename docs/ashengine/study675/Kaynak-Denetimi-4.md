# AshEngine 675 · kalan 16 kaynak maddesi
Pin b2f71e29fb4c8e8f06cdb8f61aa1852e4a6c1e7c. Bu ekte 16 benzersiz ID; ilk ekte fiilen 40, ikinci 25, üçüncü 19, dördüncü 16. Birlikte 100/100 kaynak satırı. Oynanış kanıtı olmayanlar kapatılmış sayılmaz. Dosya kısaltmaları: 07 = src/js/oynanis/07_combat.js; 07b = oynanis/07b_skills.js; 08 = oynanis/08_events.js; 62 = oynanis/62_impact.js; 257,393,437,459,517,589 = src/js/x altındaki aynı numaralı modüller.

| No | Durum | Kaynak izi ve açık kanıt |
|---|---|---|
|51|Kısmi|589:195–218 görsel mermi çıkışını asaya bağlıyor; 517 ilk gerçek Fireball temasını ayrı hedef efektine dönüştürüyor. Hedef patlamasının atıcı silüetini kaç kare/ yüzde örttüğü ölçülmedi.|
|52|Kısmi|07b:26 alanı sqrt(area) ile ölçekliyor; 07b:91–107 aynı r çizime ve hitArea'ya geçiyor. Nihai efekt geometrisi ve hedef hitbox'ı kenar karşılaştırması ayrı; tek parametre piksel çakışması garantisi değil.|
|53|İzole kaynak testi|07:495–498 ana çizgi seçilmiş hedef merkezlerinde biter; 03_engine.js:199 fork görselleştirme parametresi, 459:38–47 gerçek segmentleri kabul eder. Ayrı no-target dalı 07b:30 görünüşe serbest ışın verir. Ana yol kanıtı var; render'daki dekoratif dal sayısı yok.|
|55|Kısmi|07b:28 n mermiyi aynı fire döngüsünde üretir; 589:195–218 yalnız görsel ilk konumu/ölçeği ve cast damgasını işler. Takipli çoklu atışta her mermi için bilek quaternion sıçraması ölçülmedi.|
|56|Kısmi|257:23–34 dünya etkisini rig yaw'a çevirip başa x/z rotasyonu; 257:41–46 kaynak vektörü yön işaretini verir. Ön/arka gerçek ilk dünya baş hareketi ölçülmedi.|
|57|Kısmi|257:49–55 eski pozu geri alır, yeni enemy animasyonu sonrası tepki bindirir; göğüs/baş etkilenir (28–34). Aynı anda oynayan saldırıda hangi kemiklerin fazla döndüğü ölçülmedi.|
|58|Açık|257:28–46 üst gövde bükülmesi, 62:11–13 hop/tilt ve 07:90 savrulma var; ağırlık merkezi / destek poligonu modeli bulunmadı. Mahal görüntülerinde COM kestirimi açık.|
|59|Kısmi|07:226 hurt +.5, en çok 1; 257:43–46 ağır tepki sonrasında hafif tepkiyi .14 sn veto ve tek rig kaydı; 62:13 tilt .55'e kadar toplanıyor. Ayrı kanalların birlikte frame büyüklüğü ölçülmedi.|
|60|Somut ayrım|07:303–306 zırh indirimi, kalkan/ES emişi, sonra HP düşüşü left; görsel hurt=.6 ve shake a üzerinden, salt HP kaybı üzerinden değil. Tam emişte de tepki olabilir. Oyun içi HP/efekt oranı ölçülmedi.|
|61|Kısmi|257:37–39 hasar sonucu ölümde yeni tepki atanmıyor; 62:8–24 öldürmeyi ayrı işler; 07:251–252 ölüm/killFX sırası. Önceden aktif sendeleme klibinin son ölüm karesine etkisi ölçülmedi.|
|62|Kısmi|07:246 katil vektörü e−kaynak; 62:8–23 hafif ölümde dp yönü, 07b:164–182 element/ağırlık dallarında farklı düşüş. İlk düşüş dünya yönü gerçek karelerde her tür için açık.|
|63|Açık|62:27–28 düşüş y sıfıra kenetlenir; yerel zeminin eğimini bu kol okumuyor. Gerçek yokuş varsa ceset mesh/zemin boşluğu ayrı.|
|64|Kısmi|62:28 ilk sekmede düşey hız .28 ile ters, dvx/vz .5 ile çarpılır; 07:72 yatay hareket dt*5 sönüm ve moveEnt. Duvar, eğim ve fizik FPS'e bağlı mesafe ölçülmedi.|
|65|Kısmi|393:109–120 koparılacak gerçek uzvun world konumunda grup kurar, göreli mesh matrisini taşır; 07b:182 vd. farklı kopma yolu var. İlk karede ekipmanla birlikte maksimum ofset ölçülmedi.|
|66|Kaynak sırası doğrulandı|07b:164–167 donmuş/cold dalında shatter sesi, root gizleme/gone, buz parçaları, frost burst ve return; 437:112 buz yoluna girmiyor. Bu yapı ayrı çözülme animasyonu vaat etmiyor; frame sırası ve kalıcı efektler açık.|
|67|Kısmi|07:251–264 ceset ve loot ayrı kayıt; 08:132–136 görünürlük/uzaklık/projeksiyon/örtüşen etiket düzeltmesi, mobil ayrı MOB612; ceset kalkışına özel etiket gizleme zamanlayıcısı burada görünmüyor. Kalabalık/düşük FPS görünürlük kaydı açık.|

## Öncelikli sonraki gerçek testler
1. #93 erişilebilirlik: 62:16,37 ve 07:228,269 dahil temel kamera yollarında prefers-reduced-motion ve explicit shake izole karşılaştırması; kamera ayarı ile haptikleri birbirine bağlama. Eki-3 yalnız çekirdek boşluğu doğruladı.
2. #60 tam/yarım emiş: aynı darbe ve zırh, HP/ES/kalkan ile görsel ses-sarsıntı eşlemesi. Kaynak tepki ve gerçek HP kaybını farklı değerlerle sürüyor.
3. #52 buz halkası ve #26 kılıç izi: oyuncuya yanlış menzil izlenimi yaratmayacak iki kamera, kenar hedefleri; mekanik hasar/dengede değişiklik yok.
4. #77–80 pelerin ve soket, #84 duvar: düşük/orta profil, iki ekipman ve kısa/uzun teleport/reset; görünür model ile mantık koordinatının ayrımı.
5. #55 çoklu mermi ve #59 üst üste tepki: kontrollü ilerleyen pose/temas kaydı, etkinlik ve profil raporu. Mağaza, ganimet, kayıt ve mevcut dengeyle karıştırılmamalı.
