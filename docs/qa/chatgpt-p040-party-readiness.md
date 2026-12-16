# P040 — Parti değişiminde sefer onayı

Brorest'in ortak görünürlüğü, mahzen eşleşmesi, harita ve kayıt değiştirilmedi.
Oylama, açıldığı anki bağlantılara bağlı. Oyuncu ayrılır, katılır veya
bağlantısı değişirse kalan oyuncuların oyları yeni partiye aktarılmaz.
Gruptan ayrılan konumunu kaybetmez. Yeni sefer yeni onay gerektirir.

Referans: [Dragon Age: Inquisition](https://www.ea.com/games/dragon-age/dragon-age-inquisition)
briefte grup deneyimi için verilmiş. Bu uygulama EA'nın ağ mimarisi hakkında
varsayım yapmaz; Ashbelow'un mevcut sefer kurallarını korur.

Taban: 5bf2d7df (P035). Aday: party-readiness.mjs. Yerel doğrulama:
`node ops/cloudflare/account/party-readiness-checks.mjs /yol/korumali-aday.html`.
Gerçek oyun oylama fonksiyonları ve belirlenimli sahte taşıma: kabul edilen sefer
bir kez, mükerrer yanıt, üye/lider ayrılması, yeni katılım, aynı numarayla farklı
bağlantı ve kendi isteğiyle ayrılma geçti. İki yerel Chromium istemcisinde
Şövalye/Cadı, bekleyen oylama ekranının bağlantı kesilince kapandığı ve iki
oyuncunun da kasaba konumunu koruduğu görüldü. Gerçek internet, gerçek cihaz,
gizli mahzenlerin sosyal listesi veya fiziksel FPS bu değişiklikte ölçülmedi.

Geri alma: yalnız patch-game bağlantısı ve party-readiness.mjs geri alınır.
Kayıt şeması, hesaplar ve varlıklar değişmedi.
