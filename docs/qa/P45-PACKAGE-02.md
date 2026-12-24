# DOT · P45 paket 02

23 Aralık 2026. Taban: paket 01 `599174ffc434f3cf2d2e5abbb9e458c9422e48b7`. Önceki 48 madde tekrar sayılmadı. 45/15 hedefini aştık: **78 ayrı madde (25 normal çalışma yükü optimizasyonu, 3 yalnız isteğe bağlı tanı optimizasyonu, 50 gerçek kalite/güvenilirlik düzeltmesi)**. Bunlar işlem yükü, GPU aktarımı, saklama/istek sayısı veya hatanın gerçek tekrarına dayanır; fiziksel cihazda 60 FPS ya da sıfır drop garantisi değildir.

| Alan | Normal/tanı optimizasyonu | Kalite | Ayrıntılı A/B ve testler |
|---|---:|---:|---|
| Zamanlayıcı ve görünürlük | 3/0 | 6 | [Timer](p45-02-timer.md) |
| GPU ve kaynak ömrü | 5/0 | 5 | [Cache](p45-02-cache.md) |
| Yerel kayıt ve yedek | 4/0 | 10 | [Save](p45-02-save.md) |
| Harita ve görev yolu | 5/0 | 8 | [Nav](p45-02-nav.md) |
| Ağ ve parti | 8/0 | 10 | [Network](p45-02-network.md) |
| Eski opt-in profil | 0/3 | 10 | [Profiler](p45-profiler02.md) |
| Düşman portre atlası | 0/0 | 1 | [Portrait](p45-02-portrait.md) |

Seçili ölçümler: ışık GPU yükü 369.600→20.592 bayt, gölge 44.800→13.920 bayt (5.701.632 RGBA kanal birebir); hareket eden su dokusu 40→5 (83 eski harita kaynağı bırakıldı); boş kare mesajları native 108→3 (aynı 109 RAF); 60 yedek turu JSON ayrıştırmaları 300→181, senkron yazma 126→66; harita frontier tahsis 80→2, komşu dizi değerlendirmesi 737.040→40, geçersiz hedef grid okumaları 32.901→12.948; parti classList 720→1, eşzamanlı oda listesi istekleri 10→1. Tanı profili 600 karede saat okumaları 1.199→600, 4 sıralama→1, 3 filter→1; normal oyun FPS hesabına katılmadı. Düşman atlasının 4→1024 px geç yükleme hatası GL1281→0, doğru atlasla 16.384 RGBA kanalı birebir; bu kasıtlı görsel hata düzeltmesidir, performans sayılmadı.

## Birleşik kapılar

- 869 modül, 409 ses bağlantısı, `build.py --check` ve `--verify --check` geçti. Tüm alt dalların A/B ve fixture testleri birleşik kaynakta yeniden çalıştı; gerçek Chromium 151 DOM/WebGL, zamanlayıcı, Canvas, Storage, ağ ve yedek fixture testleri geçti. C1 cihaz raporu, perf632, MQTT 11 ve dünya 9 grup regresyonu yeşil.
- Korumalı `patch-game` derlemesi çıktı üretti; parti oylaması 7 durum, online-sync 18/18, canonical status (katalog, taslak/ACK, iki istemci, silme, sayfa kapanması, yükleyici) geçti. Canlı kullanıcı hesabı, sunucu kuralı, D1/Firestore, gerçek kayıt, pazar veya hasar dengesine müdahale edilmedi.
- Gerçek birleşik oyun portre atlası A/B'de 12.129 yanlış kanal→0 ve GL1281→0. Su 1. kat/kale/geri dönüş normal UV ve renk birebir; kapatılan bölge su dokusu 1 kez bırakıldı, artık yürütülmüyor. C7 iki ayrı native context 2/5/12 kat eşleşmesi, kapı/küp/su/çıkış, yeniden bağlantı, 3 gerçek havuz ve 7 olay uygulaması, başarısız eşleşme 0.

## Sınırlar

Üç opt-in tanı optimizasyonu gerçek çalışma süresindeki FPS iyileştirmesi değildir. Korumalı derleme yerel fixture; canlıya gönderilmedi. Oda ağ testleri gerçek tarayıcı ve kontrollü taşıma, canlı broker ve iki fiziksel telefon değildir. Uzun süreli Android ısınma, PC/iPad ve telefon FPS ölçümü eksiktir. Paket 01 ile birlikte koordineli yayın bekler.

## Birleşik sahne ve yayın denemesi

Kale haritası üç profil (1000×640 Şövalye, 851×393 mobil emüle Cadı, 390×844 Şövalye) gerçek oyun girişinde 357 hareket adımı, 0,264589 m hedef mesafesi, etkileşim yok, eski hızlı yürüme ve manuel iptal korunmuş, sayfa hatası 0. Korumalı paket yerel üretimi: 10.022.040 → 8.986.945 karakter sıkıştırılmış oyun script'i, 1.469 özel varlık. Gerçek emitted remote skill iki yön/kayıp/sıra, input-intent 9, GLB decode ve scope 10, C4 35 geçti.

Chromium 151 + SwiftShader, 67 düşman, aynı 70×88 layout hash 2610922282, 8 ısınma + 96 oyun tick'i, oyun state ve çizim sayıları birebir. Paket01→02 kare CPU+çizim+gl.finish p50/p95 6,6/9,7→7,0/12,2 ms; ters 02→01 6,8/11,2→6,8/10,7 ms. Bu karşılaştırmada eski atlas hatalı (ısınma GL1281, yeni GL0) ve doğru görsellik aynı değil. Aynı doğru atlaslı karşılaştırma için yalnız 760 düzeltmesi eski HTML'ye uygulandı (diğer optimizasyonlar kapalı): 6,7/16,3→7,3/13,9 ms; ters 6,8/8,5→7,1/11,4 ms. Bu son iki eşleşmede p95 adayda daha düşük, median sonuç karışık, tüm runtime GL0, aynı oyun/draw. Çalıştırma arası gürültü olduğundan genel FPS veya fiziksel cihaz drop performansı iddia edilmez. Ölçüm kontrollü yazılım çizici, gerçek oyun döngüsünün yalnız bu fixture'ındaki tick'lerdir.
Aynı doğru atlaslı fixture'da 16,67 ms üstü tick 4→2 (ters sıra 1→2), en uzun tick 496,3→338,4 ms (ters sıra 294,2→441,5 ms). Her iki sırada adayın >33,33 ms tick sayısı bir; drop sıfır değildir, GPU/kare eşzamanlamalı yazılım çizimi ve zamanlama gürültüsü cihaz FPS sonucuna dönüştürülmez.
