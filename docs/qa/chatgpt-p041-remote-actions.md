# P041 — Rakip istemcide tek beceri efekti

Aynı aktif beceri bildirimi gecikmiş veya tekrar gelmişse aynı uzaktaki karakter
için tekrar oynatılmaz. Mahzen ve kasaba paketleri birbirine karışmaz. Mevcut
temel saldırı damgası, Dash/takla animasyonu ve eski istemcinin imzasız kozmetik
bildirimi değişmez. Çözüm yalnızca izleyen oyuncunun efektini düzenler; hasar,
beceri kullanımı, konum, eşya veya kayıt üretilmez.

Tasarım referansı: [Wild Rift 2.4](https://wildrift.leagueoflegends.com/en-gb/news/game-updates/wild-rift-patch-notes-2-4/).
Akshan'ın kimliğinde atılım ve kaçınma ayrı okunabilen eylemler; burada bu
ayrım iki sınıfın kendi efektlerinde tutuluyor, Riot'un taşıma mimarisi hakkında
çıkarım yapılmıyor.

Test: `node ops/cloudflare/account/remote-skill-checks.mjs /yol/P040-aday.html`.
P040 tabanından orijinal gönderici/alıcı ve poz kodu gerçek işlevler olarak
koşuldu. Kontrollü sanal saatle 120 ms, düşen/hatalı sırada gelen/tekrarlanan
bildirim, yanlış bölge, Şövalye→Cadı ve Cadı→Şövalye. Normal Dash eğimi 0.23
radyan altında; takla ayrı. Başka istemcinin oyuncu konumu değişmiyor.
Gerçek internet, fiziksel mobil FPS veya model yükleme gecikmesi ölçülmedi.

Geri alma: yalnız P041 modülü ve patch-game bağlantısı.
