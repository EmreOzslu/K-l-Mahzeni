# P45-03 · Yükleme kartı ve yayın denetimi

Taban `5dcf095cf3125657491ef61df9f1f64c0f853bd6`. Önceki paketlerle aynı değişiklik sayılmaz. Beş ölçülmüş çalışma optimizasyonu + yedi gerçek dayanıklılık düzeltmesi. Oyunun FPS ölçümü değildir; yükleme, ağ ve DOM zamanlayıcısı iş yüküdür.

| Ölçüm | Eski → Yeni | Eşit kalan |
|---|---:|---|
| Korumalı paket için ikilenen eski HEAD sürüm denetimi | 1 → 0 | İlk 60 sn 2 SHA sürüm sorgusu; güncel sürüm kanıtı aynı |
| Gizli sekmede boş denetim zamanlayıcısı | 11 dk 12 → 0 callback | İki tarafta da 0 ağ isteği; görünür sürüm denetimi devam eder |
| Çevrimdışı sekmede gereksiz sürüm sorgusu | 11 dk 12 → 0 istek denemesi | Yeniden bağlantıda yeni SHA bildirimini gösterir |
| Gizli sürüm uyarısının DOM bakım timer'ı | 3 sn 6 → 0 callback | Görünür/bağlı olduğunda aynı güvenli yenileme durumu; görünür uyarıyı beklerken iki dakikada ayrıca boş polling callback'i 2 → 0 |
| Özel yükleme kartı, mevcut iki resmi dönüşümlü gösterme | 12 gerçek kart: HTTP istekleri ve `Image` nesneleri 12 → 2 | 12×1024 RGBA kanal, URL, doğal ölçü, lore ve kredi metni birebir; aynı sahne geçişi. Kaynak oyunda tek gerçek atlas resmi 12→1 `Image`, HTTP önbelleği zaten 1→1 (aynı kalem, tekrar sayılmadı). |

7 güvenilirlik düzeltmesi:
1. `AbortSignal.timeout` olmayan WebKit'te geçerli sürüm yanıtı artık gösterilir (0→1 fetch ve bildirim); `AbortController` ile 8 sn zaman aşımı korunur.
2. Ağ yanıtı sekme gizlendikten sonra geldiyse görünmeyen yeni bildirim/timer oluşturmaz; uyanınca yeniden denetler.
3. Çevrimdışıyken kullanıcıya yenileme onayı açılmaz; bağlantı dönünce aynı güvenli oyun/kayıt/menü kapıları tekrar etkin.
4. Eski HTTP fallback denetimi asılı HEAD isteğinde çakışmaz (iki çağrı→bir, 8 sn iptal 0→1); ETag değişirse bildirim iki tarafta da açılır.
5. Kaynak kart görseli 404 olduğunda yanlış resim kredisi görünmez; yeni ziyaret ağdan tekrar deneyebilir. Korumalı kartın mevcut 404 gradient davranışı aynı.
6. İptal edilen kaynak yükleme kartının bekleyen gerçek `Image` callback'i ve `src` tutulmaz; özel kart zaten iptal ediyordu. İki hazır resim ve resim başına 4 MiB nominal RGBA üst sınırı; üçüncü hazır resim eskiyi çıkarır, büyük resimler görüntülenir ama tutulmaz. Bu sınır ayrı kalem sayılmadı.
7. Hazırlık kapanış kancası hata verince girdiler yine bırakılır, kart kapanır; eskide `releaseGfx69` çağrısı olmazdı (0→1).

## Kanıt

`tools/tests/p45_03_load.cjs OLD_PATCHED_HTML NEW_PATCHED_HTML` gerçek üretim `124`/`km-version` kaynaklarını, gerçek Chromium151 DOM ve kontrollü timer/transport fixture'ını ve `patch-game.mjs` ile üretilen gerçek özel yükleme kancasını kullanır. Gerçek asset HTTP yanıtlarında `no-store` ile kodun tekrar istek üretimi sayıldı, Chromium normal cache davranışı sonucu diye sunulmadı. Yerel oyunun gerçek atlas WebP'si ve özel destedeki iki gerçek resim, 16×16 tuval RGBA kanalları, doğal boyutlar ve metin birebir. 404 tekrar denemesi başarılı; iptal ve 2-entry LRU/4MiB sınırı test edildi. `web-update-safe.cjs` (dirty-save, overlay, oyun hali, iptal, confirm sonrası yarış, sonra ve dil) ve `ops/cloudflare/smoke-version.cjs` sekiz fixture'ı geçer. Bu testler gizli tarayıcı oturumu, gerçek hesap veya gerçek ağ durumunu değiştirmez.

Gerçek tam oyun `tools/tests/inis297.py` Chromium151: her çalıştırmada hazır sahne ≥0,9sn, bekleyen doku daha uzun örtülür, kart açıkken hasar yok, kart kalkınca oyun sürer, sayfa hatası yok. İlk aday koşusu [3112, 3628] ms >500 ms ayrım kapısını geçti; son aday [3239, 3656] ms yalnız bu zaman farkı kapısını geçemedi. Ayrı eski kaynak koşusu [1261, 3583] ms geçti; son aday tekrar koşusu [2698, 3612] ms bütün kapıları geçti. Paralel Chrome/QA yükü ve doku bekleme durumunun değiştiği yazılım çizici zamanlaması; bu sonuçtan genel yükleme hız kazancı çıkarılmadı, bütünleşik seri tekrar gerekli. `build.py --check`, `--verify --check`: 869 modül, 409 ses bağlantısı. `patch-game.mjs` gerçek özel çıktı başarılı. Fiziksel Android/iPad FPS, ısınma ve gerçek internet bant genişliği ölçülmedi. Her iki WebP cache girişini saklamak nominal RGBA en çok 8 MiB; sürücü/tarayıcı gerçek bellek miktarı değildir. Giriş/erişim/izin, sunucu kayıtları, canlı yayın, shader veya oynanış değerleri değişmez.
