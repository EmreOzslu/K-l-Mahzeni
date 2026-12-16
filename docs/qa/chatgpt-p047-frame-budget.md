# P047 · İlk kare, normal temas ve kalabalık dövüş ölçümü

**Kabul geçmedi; fiziksel telefon sonucu yok.** Korumalı P045 aday SHA-256:
`e84dacfb29fc52c7382ed5f5983edb878de78512fbe8cfc1e7361d04f3178678`.
Tek yerel Chromium, Android yatay 851×393 CSS, DPR 2, Medium, ANGLE
Vulkan SwiftShader yazılım çizimi. Şövalye, Mahzen 1, tohum 8288.
Oyun güncellemesi ve gerçek çizici etkin, otomatik çözünürlük müdahalesiz.
Normal deneme yakın temastan, stres denemesi 24 ek yerel düşman ve temel
saldırı girdisiyle başladı. 27 varlık verildi, 167 varlık eksik ya da bu
izolasyon için kapalı; tam üretim paketi değil. Oyun sayfa hatası vermedi.

| Durum | Çizim çağrısı aralığı p50 / p95 / p99 (ms) | 33 ms üstü | Çizim JS p50 / p95 / p99 (ms) |
|---|---|---|---|
| Soğuk giriş | 21,1 / 1580,2 / 1580,2 | 6/12 | 3,9 / 75,5 / 75,5 |
| Isınmış yakın temas | 135,4 / 1299,8 / 2151,5 | 15/24 | 5,4 / 296,7 / 657,3 |
| Kalabalık dövüş | 358,9 / 1158,3 / 1233,1 | 22/24 | 10,4 / 30,5 / 539,7 |

İlk örtülü çizim 7,330 sn, ilk açık çizim 7,434 sn. İlk takılma soğuk
girişte de gözlendi, yalnız boss yükünde değil. Küçük örneklemde soğuk p95
ve p99 aynı en kötü aralığa düşer. Bunlar çizim başlangıçları arasındaki
duvar saati aralıklarıdır; compositor sunumu, GPU süresi, fiziksel FPS
veya kesin darboğaz değildir. İç çözünürlük native olarak 1276×589'dan
936×432'ye düştü; fazlar bir ayarın A/B etkisi sayılmaz.

Yeniden çalıştırma: `python tools/qa/p047-measure.py YEREL_KORUMALI_HTML --assets VARLIK_KOKU --chromium CHROMIUM_YOLU`.
Tam varlıklarla gerçek düşük ve orta Android'de üçer tekrar, sıcaklık
koşusu, sunum aralığı ve mümkünse gerçek GPU zamanlaması ayrı ölçülmeli.
16,67 ms kabulü yok; yeni performans sürümü/garantisi yayımlanmadı.
