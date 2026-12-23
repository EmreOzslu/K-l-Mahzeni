# AshEngine 675 · Kaynak denetimi eki 3
Sabit kaynak: EmreOzslu/K-l-Mahzeni b2f71e29fb4c8e8f06cdb8f61aa1852e4a6c1e7c. Yeni maddeler #75–93: 19, önceki belgelerde listelenen 65 benzersiz madde ile toplam 84/100 kaynak denetimi. Tam oyun, render, fiziksel telefon yok. 213/251/257/393/407/428/437 = src/js/x/ altındaki numaralı modüller; 03 = cekirdek/03_engine.js, 07 = oynanis/07_combat.js, 06 = dunya/06_world.js, 77 = paket/77_r2.js, 10 = cekirdek/10_main.js.

| No | Durum | Sabit kaynak ve açık kanıt |
|---|---|---|
|75|Kısmi|407:124–137 90 Hz alt adımlı, iki bağlı sönümlü yay; dalga 140–154. Sabit animasyon için duruş sonrası salınım sayısı garanti değil; post-stop tepe say.|
|76|Açık|251:93–124 kask/giysi morph, 407:146 kolları okur; saç-yaka mesh çifti için kaynakta ayrı çarpışma ölçümü bulunmadı. Kasklı/kasksız baş dönüşü örnekle.|
|77|Kısmi|407:140–167 gövde/kol koruması; u170 sonrası kalkan yerleşiminden sonra çözüm. Sıralama doğru olsa da kalkan mesh kesişimi metriği değil; koşu ve iki kalkan boyu test edilmeli.|
|78|Kısmi|407:153–162 kumaş kaldırma/guard, zemin yüksekliği örneklemesi bu döngüde yok. İnişte world-space etek-zemin boşluğu gerekli.|
|79|Koruma kaynakta|407:118–123 mesafe karesi >2.25, sahne modu/panel ve zaman sıçramalarında enerji sıfırlanır; eşiğin altındaki portal veya aynı modlu kısa geçiş doğrulanmadı.|
|80|Kısmi|10:170 ekipman imzası değişince rig yeniden kurulur; 407:121 yeni panelde yay durumu sıfırlanır. Yeni rig ilk render karesinde soket konumu henüz ölçülmedi.|
|81|Kısmi|257:23–34,41–46 yana/dik tepki saldırının kaynağından ve combo sweep yönünden üretilir; gerçek kılıç yayından ölçülmüş omuz açısı değil. Frame vektör korelasyonu açık.|
|82|Kaynak ayrımı var|257:28–30,46 ok veya line ayrı point eğrisi; arc sweep. Yanal/saplama pozlarının benzerliği görsel fixture ile ölçülmedi.|
|83|Kısmi|07:237 ve 428:62–64 impulse saldırı/kaynak sınıfına göre, 07:90 dt ile azalır. Hareket yönü boyla normalize değil; çap ve boss hariç koşullar ayrı; iri/küçük mesafesi kayıtlı değil.|
|84|Kısmi|07:90 fiziksel moveEnt, 06:18 eksen-altadımlı duvar kontrolü, 07:98 kök X/Z mantıksal koordinatları kopyalar. Kemik ve görsel ağ duvar içine girebilir; temas karesinde world-space karşılaştırması gerek.|
|85|Açık|257:36–46 ayrı rig başına WeakMap ve ayrı başlangıç T; tek alan vuruşu aynı T ve benzer pose üretebilir. Rig başına ayrı kayıt, eşzamanlı aynı poz oranı kanıtı değildir.|
|86|Kısmi|07:90,237 boss normal knockback dışı; 257:45 boss katkısı azaltılmış; 259:40 yerel durma boss'a yok; 428:47,56–59 efektin ayrı yolu var. Tüm bağışıklık/hasarsız durumlarda işaret garantisi yok; gerçek boss testi gerekli.|
|87|Açık|07:98 beden kökü hareketi eşlenir, 07:104 göstergenin parent rig'i izler; 07:395 kilit e.x/z okur. Özel hedef halkasının dünya-poz takibi bu yollarla kanıtlanmıyor.|
|88|Kısmi|03:311–318 kamera sallanır; toScreen zemin referanslarını projekte eder. Darbe öncesi/sonrası aynı iki sabit world noktası henüz kaydedilmedi.|
|89|Kısmi|03:295–310 lens, portre, telefon ve zoom yolları; 77:128–130 yoğunluk/boss kaynaklı hedef zoom. Kamera dışında hareket etmeyen iki noktadan ölçek oranı hesaplanmalı.|
|90|İzole kaynak testi|428:53–54 göreli (hedef − kaynak), 03:285 yön normalize. 3-4 örneği doğru; diğer yollar (435 oyuncu bakışı) aynı değildir. Nihai dünya/ekran vektörü ölçülmedi.|
|91|İzole kaynak testi|03:285 çekirdek aynı yönü toplar, ters yön iptal eder; 03:314 exp(-14dt) sönüm; 428:42–45 aynı beceri örneğinde <120 ms tekrar kısıtı. Sahne boyunca kalan piksel sapması açık.|
|92|Kısmi|03:296–299 yatay telefon profili, 03:317–319 görünürlük için toleransla projeksiyon kullanır; hedefe her kare kadraj garantisi yok. Gerçek yatay görsel hedef maskesi izle.|
|93|Kısmi, somut açık|428:19/51 ve 259:36 azaltılmış harekete bakar; 03:285–286 core camPunch/shake yalnız SET.shake false kontrol eder ve 07:228/269 temel çağrı yolları var. İzole test: prefers-reduced-motion tek başına çekirdek camPunch'ı engellemez; ayarın tüm oyunda etkisini ölçmeden sıfır sarsıntı denemez.|
