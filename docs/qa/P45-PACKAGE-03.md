# DOT · P45 paket 03

23 Aralık 2026. Taban, önceki 126 gerçek değişikliği içeren `5dcf095cf3125657491ef61df9f1f64c0f853bd6`. Yeni **72 ayrı oyuncu çalışma kalemi: 35 doğrudan ölçülmüş iş yükü optimizasyonu, 37 güvenilirlik/kalite düzeltmesi**. Buna ek olarak bir KHR koşullu yol deneyi ve bir eski test-fixture onarımı var; bunlar sayıya dahil değildir. Yeni mekanik yok; normal oynanış, kayıt/hasar/loot, erişim ve kalitede kasıtlı düşüş yok. Fiziksel FPS/ısı/sıfır-drop garantisi verilmez.

| Alan | Optimizasyon | Kalite | Kanıt |
|---|---:|---:|---|
| Hazırlık ve shader kuyruğu | 7 | 9 | [GPU](p45-03-gpu.md) |
| Gölge ve sahne taraması | 6 | 8 | [Render](p45-03-render.md) |
| Yükleme ve sürüm | 5 | 7 | [Load](p45-03-load.md) |
| Eşya/katalog aramaları | 5 | 1 | [Items](p45-03-items.md) |
| Girdi yaşam döngüsü | 6 | 8 | [Input](p45-03-input.md) |
| Korumalı web/Brorest | 6 | 4 | [Web](p45-03-web.md) |

## Öne çıkan gerçek ölçümler

- Shader hazırlığında aynı materyal alan okumaları 240→3, GPU doku hazır sorguları 8→4, zaten yüklenmiş gerçek initTexture 4→0, UUID 180→0; hazırlık kuyruğu 8→4, compile 4→2; KHR olmayan gerçek WebGL'de boşa ekleme kuyruğu 600→0. 12.288 RGBA eşitliği, 5 gerçek WebGL profilinde görsel fark 0. KHR destekli koşullu tarafta 300→100 imza; native yazılım çizicide uzantı yok, ayrı sayım.
- 48 gölge × 60 karede UUID okumaları 61→2, instanceMatrix dirty version 2.880→60; 46.080 matris float ve piksel aynı. Statik dekor çocuk okumaları 324→216, rig erken kontrol 96→6, malzeme anahtarı 291→194, ara filter dizisi 1→0. 96 birleşik geometri aynı. 67 düşmanlı gerçek sahne görsel/draw/state kontrolleri.
- Özel yükleme kartı 12 HTTP isteği/12 Image→2; 12×1.024 RGBA, doğal ölçü, metin/lore/kredi birebir. Gizli 11dk timer 12→0, çevrimdışı gereksiz istek 12→0; çift HEAD kaldırıldı. 404 retry, iptal ve sınırlandırılmış decoded cache. Yükleme süresi fixture gürültüsü ayrı, hız tahmini yok.
- Eşya taban isim taraması 284.337→477 + Set probe; unique id taraması 20.172→82 + Set probe; 10 katalog turu 180.700→0 sıcak tarama, legacy Cadı 113.250→0; descriptor tahsisleri 3.000→0. Gerçek 560 katalog/320 roll/4.238 RNG ve bütün tablolar eşit.
- Boş kumanda sorguları 600→0, focus geçici dizi 50→0, DOM class mutation 420→2, touch-end timer 40→2; normal native CDP durum aynı. Basılı tuş ve yeniden kullanılan pointer sahipliği onarıldı. Korumalı input-intent aynen çalışır.
- Brorest görünmeyen liste 100→0, açık sabit DOM 1.300→0, send görünüm 200→33 ve JSON 233→66; avatar uzaklık seçimi 115→20; parti array 100→0. Gerçek wire ve action stamp birebir (AshSync kaynak çağrısı değişmedi). Giriş zaten yönlenirken config GET 1→0, anonim ve owner güvenlik koşulları korunur.

## Birleşik kaynak ve korumalı kapılar

- Build/verify/check: 869 modül, 409 ses. Tüm alt kaynak ölçümleri, native DOM/WebGL fixture'ları, mevcut 11 kontrol, 5 warm target, 8 sürüm bildirimi, web-update-safe, 4 steady-render testi geçti. Korumalı patch-game native yeni kaynakla çalışır.
- Korumalı eski texture-scan adımı gerçek kaynakta artık ortak materyalleri zaten tarıyor; tam eşleşen native fonksiyon aynen korunur (eski kanca desteklenir, çift/karışık anchor reddedilir). 2.701 gerçek Three nesnesi, shared material okumaları 4.050→24; ek kökte 24 toplam kalır. warm-walk kilitli dosyası değiştirilmedi, caller sadece tam doğrulanan native tek geçişi kabul eder; steady-render warm5 grup hazırlığı yeni outer try/finally ile uyumlu. Actual emitted normal/compile hatası fixture'ında warm5 bir kez, grup temizliği, scissor [4,6,12,19,true] ve hidden/frustum geri yüklenir.
- Korumalı gölge hook yeni çoklu pool gruplarını aynı ashDrawPrefix ile korur: kaynak 114.688→2.688 byte upload, 8 RGBA/draw eşit, aktif aralık aynı. Bu ve önceki iki kanca uyarlaması mevcut korumalı davranışı korur; yeni optimizasyon sayılmaz.
- Native load A/B protected emitted çıktısı geçti. Gerçek input 9/emitted 954/008, parti oylaması 7 durum, online-sync 18/18, canonical status, Brorest 15, kompakt ve reconnect fixture geçti. Korumalı yerel assembly 10.030.397→8.994.275 script karakteri, 1.469 özel varlık. Gerçek sunucu/hesap/yayın yok.

## Reddedilen hipotez ve sınırlamalar

Önceki 96 tick kontrollü testindeki 294–496ms 77. kare artışının yeni `SpriteMaterial` frost programına ait ilk compile olduğu gerçek GL izinde bulundu (iki shader info log 167,9+159,3 ms, program log 155,5ms, link durumu 11,4ms). Ama test normal kart/warm17 hazırlığını bypass ediyordu. Native gerçek warm17 açıkken FX13 havuzu dolu olsa bile iki tabanda program hazırlanıyor; 77. tick yaklaşık 10,7/10,6ms. Ek sahte sprite/dummy texture denemesi reddedildi, kaynakta yok ve sayıma girmedi. Normal oyun GPU drop çözümü gibi sunulmaz. Yazılım çizici ve fiziksel donanım ayrıdır. Gerçek Android 30dk, iPad/telefon/PC FPS ve canlı broker henüz ölçülmedi.

## Son birleşik oyun testi

Gerçek native A/B aynı 67 düşman, [70,88,2610922282] layout, 12 tick/9.216 gölge matrisi değeri/draw/state ve GL0; GPU dolu FX havuzu ve normal warm17 iki tarafta aynı; gerçek katalog 320 roll/4.238 RNG birebir. Android web ve APK emüle native sandık/joystick/capture kaybı ve yeni pointer/klavye/gizli sekme kontrolleri geçti. Seri gerçek `inis297.py`: hazır 1.729 ms, doku bekleten 4.039 ms, en az bekleme, >500 ms ayrım, kart açıkken hasar yok, sonra oyun devam, sayfa hata0. Son özel compact artifact iPhone 844×390 ve desktop1366×768 canonical smoke: 16 doğrulanmış GET ve save yazımı0, pageerror0.

96 tick, 8 ısınma + gerçek `warm17` uygulanmış 67 düşmanlı aynı sahne ve aynı doğru görsel. Paket02→03 CPU+draw+gl.finish p50/p95 6,7/11,2→6,7/12,1 ms; ters sıra 03→02 6,9/18,3→6,6/15,8 ms. Aynı paket02 A/A 7,2/11,7→6,6/10,5 ms. Oyun state, çizim sayıları ve tüm runtime/warm GL0 her iki sırada birebir; median farkı A/A değişkenliği içinde, p95 bu fixture'da gelişmedi. 16,67 ms üstü tick 2→1; ters sıra 5→3 (yani adayda 5); en uzun 19,9→17,3 ms; ters sıra 33,8→19,5. Warm17 süreleri sıraya göre 761→305,6 ms ve 551,6→292 ms; cache/sıra etkisi nedeniyle yükleme hızı kazanımı sayılmaz. Gerçek shader yükü ve çalışma sayımı kazanımları ayrı doğrulandı, genel FPS artışı/düşüşü veya sıfır drop kanıtlanmadı; fiziksel cihaz ölçülmedi.
A/A kontrolünde aynı kaynakta 16,67 ms üstü tick 3→1, en uzun 55,8→19,3 ms ve warm17 588,6→349 ms. Bu, sıra/cache ve ölçüm gürültüsünün gerçek büyüklüğünü gösterir; adayın tek geçişindeki iyileşmeyi donanıma genellemiyoruz.
