# P050 · Oynanış paketinin yayın ve devir kaydı

Kapsam: Ashbelow korumalı web betası. Web yayını, GitHub ana dalı, yerel
Chromium kanıtı, Android APK ve fiziksel cihaz doğrulaması ayrı durumlardır.
Ana dal yalnız beklenen üst commit eşleştiğinde, test kanıtlı ve tek amaçlı
commitlerle ilerletildi; zorlamalı güncelleme veya kullanıcı verisi yok.

| Paket | Doğrulama |
|---|---|
| P001–P026, P028, P030–P033, P035, P040–P041, P043–P046 | Yerel kapsam testleriyle paketlenen 38 iş; ayrı yayına kabul zinciri |
| P029 | 2/10 saat yalnız düşüşe en erken uygunluk; düşüş garantisi değil. Tarihsel aktif saatler doğrulandı, gerçek düşüş sıklığı açık |
| P036–P037 | Bulut listesi, oturum ve eski sekme korumaları tekrar test edildi. Yeni dağıtım değil |
| P038 | 2/15/60 sn çevrim dışı ve bir kez kayıt onayı. Partili savaşta aynı garanti henüz test edilmedi |
| P027 | Grafik profili karşılaştırmasında hasar/ganimet tam eşit çıkmadı. Aday yayımlanmadı |
| P034, P039, P042 | İki taraflı ödül, sıralama ve ortak boss işlemlerinin sunucu onayı bu kapsamda yapılmadı |
| P047 | Software Chromium ölçümü geçirilemedi; fiziksel FPS sayısı yok |
| P048 | İlk fark kontrolleri ve tarihsel alt testler var. Tüm sınıf×kat×seviye×parti matrisi açık |
| P049 | Yazılım walkthrough ve insan test protokolü ayrıldı. Güncel birleşik sürüm gerçek oyuncu/cihaz provası açık |
| P050 | Bu devir kaydı. Yeni oynanış özelliği olarak sayılmaz |

**Geri alma provası:** P043→P044→P045→P046 derlemeleri yerelde aynı
girdiden byte olarak aynı SHA-256 ile üretildi. P046 bağlantısı çıkarılarak
önceki P045 çıktısı tam eşleşti:
`e84dacfb29fc52c7382ed5f5983edb878de78512fbe8cfc1e7361d04f3178678`.
Kumanda yamaları korundu, öncelik işleyicisi yoktu. Provada ana dal
değiştirilmedi. Bir sorun doğrulanırsa yalnız ilgili yama ve derleme
bağlantısı tersine çevrilir; hesap, kayıt, APK ve diğer ajanların işleri
geri sarılmaz.

**Mevcut sıradaki doğrulama:** aynı sürüm ve tam varlıklarla düşük/orta
fiziksel Android ölçümü; her iki sınıfta baştan sona beş kat; Lv15 ve
parti rotası; ardından küçük kör oyuncu turu. Gerçek kullanıcı hesapları,
sıralama ve kayıtları test verisi olarak kullanılmaz.

Son oynanış commit'i `f2b3df2ded0165a6326a86625dc6ca3b1c08c05a`:
[GitHub Actions 273](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/49834944085),
korumalı Cloudflare dağıtım işi başarılı. [Kapalı web beta](https://ashbelow-beta.shy-hat-b0af.workers.dev/).
Sonraki rapor commit'i listeleme, ölçüm aracı ve devir dosyası dışında
oynanış veya yayın konfigürasyonu getirmez.
