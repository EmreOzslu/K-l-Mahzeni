# Ashbelow · 40 performans işi

Hedef: oyunun temposunu, kontrol örneklemesini, hasar kararlarını, düşman sayısını ve güvenli uyarıları koruyarak kare süresini düşürmek. 60 FPS için kare bütçesi yaklaşık 16,7 ms. Bir telefon veya tarayıcı bunun altında kalabilir; sentetik işlemler FPS kanıtı değildir. Yüzde 90, doğrulanmamış bir cihaz genellemesi değil, kullanıcı hedefidir.

## Bu kapalı web beta paketinde uygulandı

1. Normal çağırıcı sınırını geçici liste oluşturmadan kontrol et.
2. Boss çağırma sınırını sayı yeterli olunca erken bitir.
3. Alan vuruşunda uzak noktaları önce ucuz testten geçir, sınırda eski hesabı kullan.
4. Uzak düşmanı görünürlükten çıkarırken gereksiz kök hesabını atla; sınır ve boss davranışı aynı.
5. Sabit can, mana ve altını her kare yeniden biçimlendirme.
6. EXP yüzdesini ilgili değer değişmeden yeniden metne dönüştürme.
7. Tekrarlanan beceri ve dash soğuma gradyanlarını paylaş.
8. Aynı karede hazır olan beceri animasyonları için ölçüm zorlamalarını birleştir.
9. Uzak hedefleri boss barı ve minimap taramalarında önce ucuz koordinat sınırıyla ele.
10. Gerçekte değişmeyen 3B tampon boyutu ve piksel oranını tekrar kurma.
11. Parçacık alfa ve boyut tamponlarında yalnız güncellenen alanı gönder.
12. Kül/duman varsayılan rengini paylaş, her parçacıkta yeni dizi oluşturma.
13. Darbe parçacığı rengini aynı sayılarla yaz, atım başına geçici renk dizisini kaldır.

Karşılaştırma: 100.120 sentetik hasar geometrisi aynı sonuç; hypot 100.120→4.429. 2.000 çağırma kontrolü aynı; geçici filtre listesi 2.000→0 ve eleman ziyareti 120.000→69.997. 3.600×60 uzak aktörde hypot 216.000→0; 1.200×60 karışık sınır/boss provası eşdeğer. 48.000 sabit HUD biçimleme isteği için 3 biçimleme. Eşzamanlı 5 beceri bildirimi için 1 yerleşim okuması. Bunlar işlem sayılarıdır, toplam oyun FPS’i değildir.

900 karelik parçacık karşılaştırması (konum, alfa, boyut dizileri birebir aynı): alfa tamponunda 904.136→743.660 değer, boyutta 904.136→873.835 değer. Duman ve darbe renklerinin ayrı dizi sayısı 5.761→3; tüm yazılan renk değerleri aynı.

29. Kamera dışında veya görünürlük çemberi dışında kalan dünya etiketleri için DOM düğümünü ancak görünür olunca kur.
31. Aynı hücrede kalırken keşif maskesini tekrar yazma; hücre değişince tam aynı daireyi satır aralıklarıyla aç.

Sentetik karşılaştırma: 2.000 karede keşif maskesi her karede aynı (kenarlar, zon ve tampon değişimleri dahil); eski 578.000 hücre adayı yerine 8.348 satır dolgusu. 60 etiket ve 11 kamera konumunda görünen etiket ve konum eşdeğer, DOM düğümü 60→30. Bunlar gerçek cihaz veya 60 düşmanlı oyun FPS ölçümü değil.

34a. Düşman yol alanını her yenilemede baştan silme; seyrek zeminde yalnız önceki aramada yazılan hücreleri temizle.
34b. Sekmeli atışta uzak adayların kök hesabını atla; eşit uzaklıkta seçilen ilk hedef değişmez.
34c. İkincil darbe alanında önce koordinat eşiğini kontrol et, sınırda eski yarıçap hesabını koru.

720 tam yol alanı aynı çıktı; temizlenen hücre sayısı 4.123.920 → 264.814. 1.500 × 60 düşmanlı hedef ve sıçrama provasında sonuçlar aynı, kök hesabı 151.580 → 3.242. Yol yenileme sıklığı, hasar ve düşman miktarı değişmedi. Bunlar işlem sayaçları, gerçek cihaz FPS ölçümü değil.

25a. Görünen düşman can çubuğu örnekleri kadar matris gönder; boş havuz kapasitesini gönderme.
25b. Karakter ve NPC temas gölgelerinin matrislerini havuz başına tek sefer işaretle, görünümü koru.
25c. Düşman grubu örneklerinde yalnız çizilen matris bölümünü gönder.

WebGL/Three r147 piksel provası: 13 kare birebir aynı; güncellenen GPU verisi 81.920 → 19.008 bayt (−%76,8). Bu işlem ölçümü, oyunun toplam kare hızı değil. Ayrı bir teşhis düzeltmesi: F3 paneli görünür oyundaki 500 ms üzeri takılmaları artık düşürmüyor, sekme arka planını ve yükleme kartını ölçüme katmıyor.

35a. Ganimet ve dünya etiketi adaylarını kontrol ederken kesin yakın alanda uzaklık kökünü atla. Daire sınırındaki açık/kapalı eşitsizlik, ikon filtresi ve etiket dizilimi değişmez.

26.322 sınır/aday kararı eşdeğer; uzaklık kökü 26.222 → 6.787. Ayrıca 120 ganimet ve 60 dünya etiketiyle, 240 karışık kasaba/mahzen karesinde görünen etiketler, piksel konumları ve DOM işlem sayıları aynı; uzaklık kökü 31.600 → 13.600. Bu, yerel eşdeğerlik/işlem ölçümüdür, fiziksel telefonda FPS ölçümü değildir.

30a. Can ve mana göstergesinde aynı kare içinde aynı ekran düğümlerini tekrar arama. Sonraki kare düğümleri yeniden bulur; uyarı eşiği, kritik can, iyileşme animasyonu, ses ve dil değişmez.

1.200 karşılaştırma karesinde görünen durum ve geri bildirimler aynı; üç HUD düğümü için tarayıcı seçicisi çağrısı 8.584 → 3.772. Fiziksel cihaz FPS ölçümü değildir.

9b. Mini haritada tamamen çizim alanının dışında kalan etkileşim işaretlerinin elmas çizimini atla. Kenara taşan işaretler, renkleri ve oyun etkileşimi değişmez.

120 gerçek Chromium Canvas2D deneme karesinde bütün pikseller aynı; elmas çizimi 15.183 → 6.098. 96 yoğun benzetim karesinde 12.576 → 3.830; dönüştürülmüş tuval, gölge ve filtre gibi yedi durumda eski yol korunuyor. Bunlar mini harita çizim sayıları, toplam oyun FPS’i değil.

30b. Beceri ve sıyrılma sayaçlarının değişmeyen sayılarını ve açı yazısını tekrar biçimlendirme. Aynı süre metni ve aynı gradyan korunur; beceri süresi, kontrol ve animasyon saati değişmez.

1.200 deneme karesinde 7.200 sayaç örneği birebir aynı; sayı biçimlendirme çağrısı 11.270 → 30. Sınırlar da dahil 9.385 sonuç eşdeğer. Bu, işlem sayısıdır; FPS ölçümü değildir.

## Sırada · önce ölç, sonra uygula

14. Aynı seed ile 60 düşmanlı cihaz profili ve kare-süresi p95/p99 tabanı.
15. Shader derleme sıçramalarını bölge yüklemesine yığmadan dağıt.
16. GLB çözümleme, doku hazırlama ve GPU yüklemelerini ayrı ölç.
17. Silah ve ekipman görünümünü değiştiren shader varyant taşmalarını sınırla.
18. Uzak tekrar dekorunun gölge çizimini mevcut ışıkla eşleştirerek azalt.
19. Statik gölgeleri uygun sahnelerde şartlı yeniden kullan.
20. Manuel kaliteyi bozmadan otomatik kalitede GPU/CPU darboğazını ayır.
21. Otomatik çözünürlüğün ileri geri salınımlarını termal stres altında ölç.
22. Ters kül ve yankı parçacıklarını boya alanı/overdraw açısından tart.
23. Ekipman ikon atlaslarını ve görünmez UI resim çözümlemelerini ölç.
24. Şehirde paylaşılabilen aynı doku/malzeme örneklerini birleştir.
25. Ufak statik mesh kümelerinde draw-call ve triangle maliyet dengesini ölç.
26. Mahzen geçişinde biriken doku/geometry kaynaklarını say ve sızıntıları ayır.
27. İskelet kopyalarında salt görsel hesapları gerçek oyun zamanından ayır.
28. Uzaktaki NPC çalışma sıklığını konum ve animasyon anlamı değişmeden ayarla.
30c. Durum ikonunun kalan efekt güncellemelerini ayır.
32. Karakter çarpışmasına dokunmadan görüş ve arama için paylaşılan mekânsal indeks.
33. Aynı yerden yapılan varsayımsız görüş sorgularını güvenli ömürle yeniden kullan.
35b. Yoğun ganimette etiket yerleşimindeki karşılaştırmaları, sıralama değişmeden azalt.
36. Ağ hareket paketlerinde eşleşen görünüm değişikliklerini tekrar göndermeme.
37. Sekmeden geri dönüşte ses ve GPU yeniden ısınmasını ayrı ayrı ölç.
38. Bellek baskısı ve sıcaklıkla 20+ dakikalık, gerçek telefon üzerinde seans ölç.
39. iOS Safari, Android tarayıcı ve Android APK sonuçlarını ayrı raporla.
40. En zor anların video/ölçüm eşliğinde gerileme kapısına alınması; sayısal ve görsel farkı ayrı doğrula.


### Shader hazırlığındaki doku taraması

- Aynı sahne turunda paylaşılan malzemenin doku alanları yalnız bir kez okunur. Gizli mesh ve çoklu malzemeler hâlâ taranır. İlk görülme ve yükleme sırası, shader derleme ve doku yükleme çağrıları korunur. Sonraki tur yeni ekipmanı ve yüklenmiş dokuları yeniden okur.
- Depodaki Three r147 ile kurulan 2.701 nesnelik yerel sahnede paylaşımlı malzeme alanı okumaları 4.050 → 24; aynı 37 doku nesnesi aynı sırada. Ekipman değişimi, geç gelen doku, malzeme dizisi ve gizli mesh sınandı. Bu, yalıtılmış CPU taramasıdır; oyunun FPS’i veya shader derleme süresi iddiası değildir.


### GLB modelinin yerleşim kutusu

- Three r147'nin standart model yolunda kutu hesaplanırken aynı dünya dönüşümü iki kez yazılmıyor. SkinnedMesh, kamera ve özel dönüşüm kodu eski hesap yolunda kalır.
- 180 model ağacında kutular, dönüşümler ve merkez/ölçek birebir aynı; gerçek GLTFLoader ile iki yerel GLB çeşidi ve model önbelleği de doğrulandı. 2.401 nesneli sentetik ölçümde matris çarpımları 4.800 → 2.400. Bu, toplam yükleme süresi veya fiziksel cihaz FPS ölçümü değildir.


### Mahzen geçişinde kaynak taraması

Aynı temizlik turunda aynı malzeme için doku alanları bir kez taranır. Kasaba, yeni mahzen, karakter ve ortak geometrileri koruma kuralları değişmez. Üç 1.600 nesneli gruptan oluşan laboratuvar provasında 9.604 → 7 alan okuması; aynı sekiz kaynak aynı sırayla bırakıldı. Bu, toplam bellek veya FPS ölçümü değildir.


### Kalabalıkta düşmanların birbirini itmesi

Temas sınırının açıkça dışındaki düşman çiftleri için uzunluk hesabı atlanır. Temas ve sınırda eski hesap ve sıra korunur. 100 aktörlü, iki arama yolunu kapsayan 1.152 sentetik karede 25.828 itme adımı ve son konumlar birebir aynı. Uzunluk hesapları 193.536 → 64.706. Bu, cihaz FPS ölçümü değildir.

### Boss ve elit can göstergesinin sayı biçimlemesi

Kapalı web betada can, gecikmeli can ve sendeleme çubuğu, değeri değişmedikçe aynı yazıyı yeniden kullanır. Can yuvarlama, gecikmeli çubuğun akışı, hedef değişimi, görünüm ve savaş kuralları aynıdır. Chromium’da 1.800 senaryolu ve 120 sınır karesinde çubuk yazıları, DOM genişlikleri ve gecikmeli çubuk değerleri birebir aynı. 1.800 senaryolu karede sayı biçimleme 5.400 → 300; ondalık ayrıştırma 1.817 → 15. Bunlar HUD işlem sayılarıdır, FPS ölçümü değildir.

### 30c. Durum simgelerinin yeniden kullanımı

Kapalı web betada süresi dolan durum simgesi anında ekrandan çıkar; aynı satır en fazla 12 ayrılmış simgeyi tekrar kullanır. Simge sırası, renkler, kalan süre, doluluk ve süre eşiği değişmez. 2.400 başlama/bitme, renk değişimi, dakika eşiği ve yoğun efekt karesinde Chromium DOM çıktısı birebir aynı; yeni düğüm kuruluşu 448 → 103. Bunlar arayüz işlem sayılarıdır, telefon FPS ölçümü değildir.

### 28a. Şehir aktörlerinde görünürlük ve yol verme hesabı

Görüş mesafesinin açıkça içinde/dışında kalanlarda uzaklık kökü atlanır; 25/28 eşikleri arasındaki mevcut davranış, güncelleme aralığı ve görünürlük aynıdır. Hayvanların gerçek uzaklık ve yön hesabı korunur. Yol verme sınırında eski hesap yapılır. İki sınıfta gerçek şehir işlevi, 1.800 karelik kontrollü yürüyüş örneği ve yaklaşma/uzaklaşma sınırlarıyla karşılaştırıldı: her sınıfın provasında uzaklık hesabı yaklaşık 134 bin → 55 bin, hiçbir karar farklı çıkmadı. Bu, 3B çizim kapalı yerel çalışma sayacıdır; cihaz FPS’i değildir.

### 35b. Yoğun mobil ganimet etiketi yerleşimi

24 ve üstü görünür etiket olduğunda çakışma kontrolü yalnız yakın ekran satırlarını tarar. Öncelik, sıralama, yerleşim, dokunma boyutu, korunan eşya, filtre ve NPC etiketi örtüşmesi aynıdır. 100 deterministik karşılaştırma ve gerçek Chromium DOM yolunda 115 deneme ganimeti + 8 NPC etiketiyle doğrulandı: Tümü / Sınıfıma uygun / Değerli filtrelerinde iki sürüm de 104 / 94 / 90 etiketi gösterdi. Yoğun 851×393 Node provasında mutlak fark kontrolleri 536.525 → 222.431; bu toplam FPS ölçümü değildir. Az etikette mevcut yerleşim taraması kullanılır.

### 35c. Yerdeki ganimette kesin uzaklık sınırları

Düşen nesne her zamanki gibi önce hareket eder. Nesne toplanma alanının açıkça dışındaysa veya hâlâ havada olan bir eşyaysa uzaklık kökü hesaplanmaz. Çember sınırlarında özgün hesap, toplama sırası, filtre, çanta kontrolü, kaynakların çekilmesi ve sesler korunur. İki sınıfta Mahzen 1'in doğal yüklemesinde aynı ganimet kopyalarıyla yapılandırılan 720’şer karelik üç kontrollü karşılaştırma geçti: otomatik eşya toplama kapalıyken uzaklık hesabı 1.115 → 387; iki açık yapılandırmada 410 → 362. Toplanan eşyalar ve kaynaklar, birim konumları ve görünür hareket aynı. 12.320 sayısal eşik provası yanı sıra yürütüldü. Bunlar oyun FPS’i veya telefon ölçümü değildir.

### Işık seçiminde aynı uzaklığın yeniden kullanılmaması

Her sıralamada statik ışığın uzaklığı yalnız bir kez hesaplanır. Eşit uzaklık önceliği, canlı ışık sırası, konumlar, RGB, titreşim, şiddet, mesafe ve geçici ışıkların süresi korunur. Aynı Chromium sahnesinde 114'er karelik ölçüm: şehirde 1.896 → 1.646, Mahzen 1’de 2.068 → 1.822 koordinat okuması. 6.000 tohumlu işlev denemesi 2/3/5 ışık yuvalarıyla eşdeğer. Bunlar CPU işlem sayılarıdır; gölge, GPU, fiziksel cihaz veya FPS iddiası değildir.

### Pencere ve piksel oranı birlikte değiştiğinde tek WebGL tampon kurulumu

Grafik yöneticisi hem boyutu hem DPR’yi aynı uygulamada değiştirirken r147 artık ana çizim tamponunu iki yerine bir kez boyutlandırır. Tek değişkenli, değişmeyen, XR, ara hedef ve WebGL bağlamı kurtarma yolları mevcut davranışı korur. Masaüstü ve dokunmatik Chromium’da pencere boyutu, DPI, CSS, kamera, viewport, bloom tampon boyutları ve örnek çizim pikselleri eşleşti; aynı geçişte ana tampon/viewport yazımı 2 → 1. Bu yalnız geçiş maliyetidir; FPS veya fiziksel cihaz ölçümü değildir.

### Uzak sıradan düşmanlar: görünürlük çevresinin dışında kök hesabı yok
Görüş sınırının açıkça dışında kalan sıradan düşmanların uzaklık kökü hesaplanmıyor. Eşik çevresi, mevcut eksen reddi ve boss yolu aynen korunur. Mahzen 1’in yerel Chromium yük testinde 139 düşmanla 192 kare boyunca, iki sınıfta gözlenen uzaklık kökü çağrısı 18.720 → 8.807 oldu; görünürlük, konumlar, can, etkileşim ve yapay zekâ örnek izi eşleşti. 45.056 sayısal sınır ve boss denemesinde karar farkı yok. 3B çizim kapalı kontrollü testtir; gerçek FPS ölçümü değildir.

### Bölge yüklemede iki hazırlık taraması birleşti
Yükleme kartına ait shader hazırlığı, gizlilik ve kamera sınırı bayraklarını aynı sahne geçişinde geçici olarak değiştirir. Doku taraması, derleme ve ilk çizim sırası aynıdır; hata olursa bayraklar geri gelir. Yerel Chromium’da aynı sahne üzerinde, iki sınıf × Kale/Mahzen 1 × normal/derleme hatası olmak üzere 8 karşılaştırma geçti. Mahzen 1’de normal hazırlık ve doku taramasındaki nesne ziyaretleri 8.637 → 5.758, Şövalye’nin Kale’sinde 5.007 → 3.338. Sayaçlar kontrollü derleyici/çizici ile alındı; yükleme saniyesi, GPU veya FPS ölçümü değildir.

### Totem ve yoldaşlar: açıkça menzil dışı hedeflerde kök yok
İki hedef seçicisinde yalnız eksenlerden biri mevcut menzili aşıyorsa pahalı uzaklık kökü atlanır. Yakın adayda özgün uzaklık, eşitlik sırası, görünürlük, oyuncu hedefi, boss ve takım dizilimi ağırlıkları değişmez. Yerel Mahzen 1’de 139 düşmanlı, çoğu menzil dışında olan stres sahnesinde iki sınıfta 150’şer gerçek totem/yoldaş güncellemesi: hedef aramalarındaki kökler toplam 8.256 → 72, seçilen düşman nesneleri birebir aynı. Ayrıca 1.332 doğrudan seçim ve 36.000 sayısal sınır senaryosunda eşdeğerlik doğrulandı. Bu seçiciye özel CPU işlem sayısı; fiziksel FPS ölçümü değil.

### Mahzen 1: düşmanın müttefik hedefi araması
Düşman, müttefik listesi boşsa hemen eski oyuncu hedefini döndürür. Adayın tek ekseni bile eski 6 birimlik veya mevcut hedefi geçme eşiğinin dışındaysa karekök alınmaz. Tuzakların atlanması, seçilen hedef, eşitlik sırası ve kabul edilen tam uzaklık korunur. Sekiz yerli yardımcı/tuzak ve 43 sıradan düşmanla, beş konumdan 215 yerel Chromium karşılaştırmasında aynı hedef ve uzaklık çıktı; bu yoğun örnekte 1.505→120 `hypot` çağrısı. Ek 9.000 sınır/eşitlik senaryosu geçti. Bu, fiziksel cihaz ya da kare hızı ölçümü değildir.

### Dövüş yazıları: yalnız değişen stil yazılır
Mahzen 1’de Kül Şövalyesi ve Fırtına Cadısı, sekiz gerçek hasar yazısı ve 80 kontrollü kareyle yeni kare ritmi paketi üzerinde karşılaştırıldı. Görünürlük, konum, saydamlık, ekranda çözülmüş yazı, sıralama, renk, ömür ve 3B yazı konumu aynı; dışarıdan değiştirilen stil gerektiğinde aynen düzeltilir. Açık DOM yazısı modunda gereksiz stil yazımı 1.491→481; azaltılmış hareketle 1.491→254. Varsayılan WebGL yolunda yalnız ilgili aralık hesabı 526→496; bu ölçüm bütün oyunun ya da cihazın FPS’i değildir.
