# P45-02-PROF · İsteğe bağlı eski profil/ölçüm rotası

Taban: `599174ffc434f3cf2d2e5abbb9e458c9422e48b7`. Aktif oyun döngüsü, varlıklar, kaydetme, hasar ve görsellik değiştirilmedi. Bunlar yalnız açılan eski tanı profilinin maliyet ve güvenilirlik düzeltmeleridir; fiziksel cihaz FPS artışı veya normal oyun FPS artışı değildir.

## Üç ayrık ölçüm optimizasyonu

1. Ölçümün kare süresi kaydı, çekirdeğin aldığı tek zamanı kullanır (aynı zamanlamayı ikinci kez çağırmaz). 600 yapay aralıklı gerçek modül A/B: 1199 → 600 `performance.now()` çağrısı. Ek 338 modülünün bağımsız saati değişmedi; tüm oyun çağrı sayısı değildir.
2. Üç eski yüzdelik ve mobil dağılım için ortak örnek sıralaması. 599 aralık: 4 → 1 örnek dizisi sıralaması. Eski taban sıralama ve mobil nearest-rank sonuçları birebir.
3. Gecikme ve iki kat bütçe sayısı tek döngüde; 3 → 1 örnek dizisi `filter` çağrısı/çıktı dizisi. Sayımlar birebir.

## Güvenilirlik düzeltmeleri

1. Süresi biten yoğun çizim yalnız tek sonlandırma zamanlayıcısı kurar (3 eşzamanlı çizimde 3 → 1).
2. Önceki profilin sıraya girmiş callback'i yeni profili durduramaz; sayaçlı sahiplik ve açık timer temizliği.
3. Son MutationObserver kayıtları `takeRecords()` ile rapora alınır; gözlemci temizlenir. Gerçek DOM testinde son `#profPendingTest` kaydı çıktı ve renderer geri yüklendi.
4. Rota online oturuma geçildiğinde hasar koruması artık uygulanmaz; sonraki timer rotayı kapatır.
5. Sekme gizlenince rota ve kendi ölçümü iptal olur; rapor açılırken yaşanan kesintiye yanlış sonuç/koruma kalmaz.
6. Rota sahibinin karakteri veya sahnesi değişirse koruma geçersizdir; bekleyen geçiş iptal olur. Ölü karakterle başlamaz.
7. Rota timer'ı önceki rotadan sonraki rotaya geçiş yaptıramaz ve sonraki timer'ın sahipliğini silmez; normal 3 aşama ve 40 düşman akışı korunur.
8. Bekleme sırasında elle başlatılan profil kendi raporunu gösterir; rota onun yerine yanlış aşama raporu oluşturmaz.
9. 4096 örnek depolanan uzun ölçümlerde toplam ve örneklenen kare ayrı raporlanır (4099 toplam/4096 örnek), kısa ölçümler aynı yüzdelik.
10. Sıfır, negatif veya sonlu olmayan süre ve eşzamanlı durdurma sıfıra bölme ya da taşan süre üretmez (varsayılan süre, pozitif süre alt sınırı).

## Kapılar ve sınırlar

- `ASH_ROOT=<aday> ASH_BASE=<taban> node tools/tests/p45_profiler02.cjs` – gerçek 3 kaynak modül, sentetik saat/DOM/timer, A/B örnek istatistikleri ve eski hatanın tekrarları. Rota üç aşaması burada kontrol edilir.
- `ASH_ROOT=<aday> ASH_BASE=<taban> KM_CHROMIUM=<chrome151> python tools/tests/p45_profiler02_web.py` – gerçek birleşik oyun giriş kodu/DOM/WebGL üzerinde A/B ve yalıtılmış sentetik aralıklar. Mobil Chromium emülasyonu: eski p50/95/99 20/41/41, mobil 20/50/50, 4 geç, 2 >2x, WebGL genişliği 1702, aynı rapor/renderer. Son DOM kaydı, online koruma, iptal ve oyuncu durumu birebir, 0 sayfa hatası.
- Bu lane'de tam gerçek 45 saniyelik mahzen rotası ve fiziksel cihaz testi yapılmadı; rota timer/3 aşama testinde saat ve düşmanlar kontrollü fixture. Ana paket entegrasyonu ve performans kapısı koordinatörde; dal yayımlanmaz.
