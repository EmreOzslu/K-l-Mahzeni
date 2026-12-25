# 754 — kalkanın ilk görünüşündeki derleme takılması

**Kapsam:** mevcut 690 ve 841 kalkan shader'ları. Geometri, renk, karışım, saydamlık, zırh, hasar, yetenek ve kalite ayarları değişmedi.

Güncel 754 yükleme kartı ile gerçek mahzen girişi + 24 takviye (67 düşman) ölçümünde ilk kalkanlar doğduğunda native WebGL programları savaşın ortasında bağlanıyordu. 690 ve 841 kaynakları ayrı ayrı tespit edildi. Kart altında yalnız bu iki programı gerçek malzeme fabrikalarından hazırla; geçici küreleri sahneden hemen çıkar. Oyun içindeki asıl kalkan malzemeleri ve 841'in gerçek gürültü dokusu hâlâ kendi eski yolunda oluşturulur. Prova 841'in yalnız sampler2D tipi için ayrı 1x1 doku kullanır; canlı efekt bunu asla kullanmaz. Mevcut program nesli kullanılır, önceden hazır program için tekrar prova yapılmaz. c754p=0 ve shieldwarm754=0 ile kapatılır; 841 kendi mevcut ayarlarına bağlıdır.

## Ölçüm

`tools/tests/fps_shield754_web.py BASE CANDIDATE [--mobile]`: yerel gerçek Three.js r147, SwiftShader, gerçek kart, sınıf rigleri, 67 düşmanlı mahzen ve gerçek 07/690/841 kalkan güncelleme zinciri. Aynı sahne tohumu (layout 70×88, hash 2610922282). Kontrol edilen enemy kalkanı açıp durdurur; iki aşama aynı kamera/128×128 hedefte çizilir.

- PC Şövalye: savaş sırasında iki native program bağlama → sıfır, ikisi de kart altında. İki efektte toplam 131072 RGBA baytı birebir eşit. 1 çizim/252 üçgen, renk, ölçek, kalkan zamanı, görünürlük, üst nesne, can ve toplam 36 RNG çağrısı birebir aynı. Kalkan kapanırken görünürlük false. GL/JS hata yok.
- PC örnek ilk native çizim: 690 4.7→0.3 ms; 841 7.3→1.0 ms. Tek örnek yazılım GPU; cihaz FPS sonucu değil.
- Doğal 96 tam döngü profili adaylarda geç kalkan bağlama sıfır. Bununla birlikte aynı kaynak A/A tam döngüleri gerçek zaman/asset koşullarında bile farklı RNG ve düşman konumları üretti. Dolayısıyla genel sahne FPS'si veya tam döngü parity iddiası yok; kontrollü kalkan A/B asıl kabul ölçütüdür. Önceden paylaşılan canlı maça ait veri kullanılmadı.
- Android benzetimi Cadı (740×360, DPR 2, touch): aynı iki bağlama kart altına geçti; 131072 RGBA baytı, 1/252 çizim, can, kalkan süresi, görünürlük ve 36 RNG çağrısı birebir eşit. İlk çizim örneği 6.2→0.3 ms ve 3.1→0.6 ms; GL/JS hata yok. Fiziksel telefon ölçümü değil.
- İlk aday gerçek 841 dokusunu erkenden kurduğu için deterministik aşamada 8 UUID RNG çağrısı kayıyordu; o aday reddedildi. Son sürüm ayrı prova dokusu ile gerçek doku oluşturma anını koruyor. Test, canlı sahne raster zamanlaması yerine gerçek kalkan nesnesini sabit render hedefinde native olarak çiziyor.
- Genel sabit 96 adım testi ilk denemelerde durum/RNG 3077 eşitken iki adet 264 üçgenlik nesne farklı çıktı (iki yönlü). Yükleyiciden bekleyen istek kalmamasına ve 4 sn yerleşmeye izin verince 67 düşmanda 96 kare boyunca durum, RNG, draw/triangle ve ilk karenin draw nesne sınıfları birebir eşit. Bu kontrol genel FPS sonucu değildir.
- Güncel main'e 1104 Han içeriği girdiğinde kaynak değişiklikleri onun üstüne yeniden uygulandı; mevcut 1104 dosyaları değiştirilmedi.
