# V10 · DOT C1–C10 birleşik teslim (23 Aralık 2026)

Yalnız DOT kapsamıdır. Taban `4fc0d141c99727ed2543d0dd367cccfb3c99487f`. Opus 1 tek yayıncı; **DOT main'e almaz, web/APK/canlı veritabanı veya Firebase kuralı yayımlamaz.** Üretim kaynakları ve doğrulama araçları ayrı iş dallarında, bu dal ise yayıncıya çakışmasız tek kaynak paketi olarak verilir. Diğer ekiplere ait V10 A/B/D dosyaları değiştirilmedi. C8 yükseltme deneyini üretim paketine dahil etme.

| Görev | Ayrı dal | Durum / kabul sınırı |
|---|---|---|
| C1 | `dot/v10-c1-device-report` | 1050 opt-in, kimliksiz JSON; PC/Android/iPad emülasyon native geçti. Gerçek cihaz raporu 0/3, 60 FPS kanıtı yok. |
| C2 | `dot/v10-c2-replay` | Şövalye sabit offline QA 120 kare/123 checkpoint birebir, değişen ilk kare tespit, 60. kare QA hatası tekrar. Cadı RNG sapması açık; gerçek canlı oyuncu oturum kaydı yok. |
| C3 | `dot/v10-c3-projectile` | 47. kat mermi indeksi ve yanlış silme düzeldi; gerçek Chromium Morwe testi ve normal 7 hasar/71 RNG/100 olay exact. Korumalı anchor geçti. Tam bot/fiziksel cihaz koşusu değil. |
| C4 | `dot/v10-c4-save` | 35/35 yeni gerçek Worker+SQLite sentetik iki cihaz/legacy kontrolü geçti; mevcut kayıt otoritesi değişmedi. Eksik tarihli eski kayıt otomatik unload replay'de fail-closed, normal CAS açık. |
| C5 | `dot/v10-c5-integration` | Haftalık ve pazar sözleşmeleri ve bağlı kapalı HTTP uçları; Firestore gerçek lokal emulator 13/13 ve 15/15 contract. Güvenilir karakter/kazanım kaynağı, gerçek D1 staging, kullanıcı istemcisi ve gerçek koşu kanıtı yok; etkinleştirme ve kural deploy yok. |
| C6 | `dot/v10-c6-economy` | Yetkili bakiye, escrow, tek atomik işlem; sahte save altını reddedildi ve 8 eşzamanlı alıcıdan 1 başarı. Gerçek earned grant provenance yok, canlı işlem yok. |
| C7 | `dot/v10-c7-party` | İki bağımsız gerçek Chromium uygulama bağlamı: kat2/5/12 grid, 11 su ve testi, misafir guard rota/portal preview, reconnect exact. Ortak arena, değişen tepkime/tüketim ve fiziksel WAN iki telefon henüz doğrulanmadı. |
| C8 | `dot/v10-c8-three-experiment` | AYRI DENEY, **NO-GO**: r148 saydam efekt pikselleri ve geometry değişti; GL1/2 tam sahne aynı hazırlıkta değil. r147 üretimde korunur. |
| C9 | `dot/v10-c9-test` | 995 tempo/kalibrasyon bağımsız, legacy master aynen; PC/MID ve LOW 11/11, son gerçek LOW active audio ve doğru warm cap. 994 FERAH kaynak kilidi dış ekipte, değişmedi. |
| C10 | `dot/v10-c10-android` | Yayın APK 145.572.831 byte/SHA, CRC 1.807 giriş, kayıpsız payload varsayımı 27.053.945 byte daha küçük; APK değiştirilmedi. Ana makine 7 test, fiziksel ADB 30 dk 0/1. |

### Yayıncıya
- Bu dal C8 dışındaki doğrulanmış kaynakları ve testleri içerir. Tek tek iş dallarının üretilmiş index'ini birleştirme; güncel main üzerine kaynakları uzlaştır, `python3 tools/build.py` çalıştır. C8 deneyini yalnız ayrı dalda sakla.
- C5/C6 kapalı kalır: gerçek D1 staging, doğrulanmış karakter kimliği ve ödül/ganimet kaynağı, gerçek koşu doğrulaması ve güvenli istemci bağlantısı sağlanmadan flag/config açma. `firestore.rules` yalnız hazırlanmış kural; canlıya DOT tarafından verilmedi. Eski güvensiz doğrudan istemci pazar yolunu açma.
- C1 gerçek cihaz ölçümleri yayın sonrası Ayarlar/Görüntü/Cihaz performans raporu ile yerel JSON paylaşımı; C7 iki gerçek telefon ve C10 30 dk fiziksel ölçüm ayrı kabul kriterleridir. Emülasyon ve yazılım çizici sonuçlarını gerçek donanım FPS'i sayma.
- Yeni host kapısına C1, C3, C4, C5/C6 ve C9 sentetik host testleri eklenmiştir; C2/C7/C8/C10 kendi opt-in yerel/native araçlarında. Bütün üretim ve test verileri test ortamında sentetiktir. Gerçek oyuncu kaydı, erişim hakkı, ganimet ve canlı yayın değiştirilmemiştir.

Birleşik test: **58/58 host yayın kapısı PASS** (51 mevcut + 7 yeni V10); ayrıca C2 host schema, C10 7 Python test grubu, C4 35, C5/C6 15 gerçek SQLite, native vote fixture PASS. C5 gerçek Firestore emulator 13/13 ayrı iş dalında doğrulandı. Üretilmiş index güncel 862 modül/409 bağlı ses; korumalı assembly compact 9.959.981→8.933.440 byte, 1469 private asset, exact anchor'lar PASS. Ayrı dallardaki native browser senaryoları raporlanmıştır; birleşik fiziksel cihaz veya birleşik tüm native senaryo tekrarı iddia edilmez.
