# DOT P45-04 · main ile yeniden uzlaştırma

24 Aralık 2026. Bu dal yayın adayıdır; main, web ve APK değiştirilmemiştir.
Önceki dört paketin 251 kabul edilmiş müdahalesi `29e11a0e7307778c747217311056cfbf50d454a1` üzerinden korunmuştur.
Referans main: `068e46de7be1443548e5880cb26cc41bcd3d183e` (kutsal takım ve V10-HATA).
Daha yeni main geldiğinde yayın öncesi tekrar karşılaştırılmalıdır.

- Önceki main farkları: bütün bağımsız dosyalar korunmuş, canonical save içindeki kahraman oluşturma ve bulut işlem kancaları birleştirilmiştir.
- x754: görünmez nesne süzgeci, ana kahraman hazırlığı ve derleme imzaları korunmuş; DOT'un bit maskeli tarama ve tekrar kullanma optimizasyonu birlikte çalışır.
- x760: Opus'un kenar628 kancaları ile DOT'un GPU kaynak yaşam döngüsü aynı kaynakta bulunur.
- 69_fps: Opus'un savaş sonrası hızlı kalite dönüşü ve DOT'un görünürlük/resize/context kaybı işlerinin birleştirilmesi birlikte korunur.
- C3: son main'deki tehlike listesi hemen boşaltılmak yerine sonlanmaya işaretleniyor. Test artık işareti ve gerçek `updateHaz` temizliğini, hasar vermeden kapanmayı ve tehlike döngüsü içinden lord ölümünü doğrular. Oyun hasarı değiştirilmedi.
- 62/62 kritik host regresyon paketi geçti. Eski bağlamda sıralama, hata kurtarma, korumalı P003 ve sınıf kayıtları korunur.
- Üretim derlemesi: 882 modül, 407 dış ses. Korunan paket (10.198.290 → 9.141.272 karakter compact JS) derlenmiş ve 1507 varlık listesi doğrulanmıştır. iPhone ve masaüstü emülasyonunda 16 kayıt GET, sıfır yazma, doğru kullanıcı kapsamı ve karakter oluşturma paneli geçti.
- Gerçek Chromium/SwiftShader: 67 düşmanlı aynı tohumda render imzası; 96 adım sonunda hasar/kayıtla ilgili alanlar, rastgelelik, çizim çağrıları ve üçgen sayıları birebir. Ana referansın 1281 GL atlas hatası adayda yoktur (ayrıca bağımsız portre testi: 12129 yanlış RGBA kanalı → 0/16384).
- Kaynak sahipliği: park edilmiş/aktif/emekli nesne hatalı silinmeleri 1/1/1 → 0/0/1, aynı oyun durumu ve RNG.
- Mobil DOM yaşam döngüsü: 8100 kalite kararı karşılaştırıldı; C7 iki ayrı yerel tarayıcı bağlamı, 12 yeniden bağlanma, eşleşme hatası yok. Fiziksel telefon değildir.
- V10-HATA sağlık botu adayı: 148 oyun adımı, 30/30 düşman, uzayan üçgen yok, kalite en alt seviyeden 4424 ms içinde dönüyor. Panel arkası kare testi başarısız; aynı sorun 068e main PC CI'da mevcut. Bu ayrı Opus kapsamı; panel kodu değiştirilmedi.
- ad1030 ilk kat ganimet dengesi üç kontrolü hem önceki main hem adayda kırmızı; dengeye müdahale yok. ad1033 mock testinde 55. katın yerel model dosyasına yapılan 839 fetch, ağ kapalı test ortamında reddediliyor; gerçek orta kalite Chromium/SwiftShader (tohum 7) doğrulamasında iki sürüm de iki yerel model dosyasını HTTP 200 ile yükledi; 7553 verteks, 45000 indeks, 7 oda, sıfır uyarı ve sayfa hatası. Mock ağ hatası gerçek dosya hatası değildir.
- Fiziksel Android/iPad/PC FPS ölçümü yok. Yazılım render benchmarkı FPS garantisi değildir. İlk 96 adımda medyan/p95 7.7/13.9 → 8.2/14.9 ms; bu birleşimde genel hız artışı kanıtlanmış sayılmıyor. Ters sırada aday/main 7.8/10.7 → 7.8/13.4 ms; iki karşılaştırmanın ters yönleri nedeniyle genel hız iddiası yok, gerçek cihaz ölçümü gerekli.
- Main web CI 51479222639 kritik C3 eski test beklentisinden kırılmıştır; adaydaki gerçek tehlike testi ve 62/62 host paketi geçer. Main APK CI 51479222690 başarılıdır; fiziksel cihaz testi değildir. Yayın kararı öncesi açık regresyonlar ve güncel main tekrar kontrol edilmelidir.

Tekrar üretim: `tools/tests/p45_reconcile_paired96_web.py BASE CANDIDATE`, ters sıra CANDIDATE BASE; `tools/tests/p45_reconcile_floor55_web.py BASE CANDIDATE`; `ops/cloudflare/account/beta-game-browser-check.py`. KM_CHROMIUM yerel Chromium yoludur. Ana dalın C3 kapısı için bağımsız, yalnız test içeren dal: `dot/v10-c3-hazard-regression` (`d2e4c4f4bfcd2e31f882e6b9487d3d2edad8be5c`).
