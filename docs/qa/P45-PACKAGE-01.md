# DOT · P45 Paket 01 — 48 doğrulanmış iyileştirme

Taban `4a0cb2316647fe508af33ea4dac31e7fb7ed2c87`. Kullanıcı hedefi 45
maddenin en az 15'i performans. Bu pakette **17 ölçülmüş optimizasyon + 31
somut kalite/güvenilirlik iyileştirmesi = 48**; üç ek madde de birlikte
korunmuştur. Ölçüm veya rapor tek başına geliştirme olarak sayılmadı.
Görüntü/ganimet/sınıf dengesi değişikliği hedeflenmedi; fiziksel cihazda
kesintisiz 60 FPS iddiası değildir.

| Hat | Performans | Pürüz | Kaynak dal / son commit |
| --- | ---: | ---: | --- |
| Varlık ve yükleme | 2 | 3 | `dot/p45-assets` / `212d2975` |
| Ağ ve bağlantı | 3 | 6 | `dot/p45-net` / `2d53a09f` |
| Kayıt ve depolama | 3 | 6 | `dot/p45-save` / `343b1cc3` |
| Mini harita ve rota | 3 | 5 | `dot/p45-map` / `f8feefa2` |
| Menü / panel | 3 | 6 | `dot/p45-panels` / `4ca1a8a4` |
| Arka plan / ölçüm | 3 | 5 | `dot/p45-idle` / `32160b98` |
| **Toplam** | **17** | **31** | **48** |

Kaynak kanıtı: [varlık](pol50-assets.md), [ağ](../plan/not/V11-DOT-NET.md),
[kayıt](../plan/not/P45-C-SAVE.md), [harita](pack45-map.md),
[panel](pol50-panels.md), [arka plan](p45-idle.md).

## Birleşik kabul

- Gerçek Three r147 aynı atlas piksel/UV/mipmap/sampler, 35→2 texture
  upload, kaynak yaşam döngüsü, PBR kuyruk temizliği geçti.
- Ağ aynı packet/150 tuple, 11 MQTT fixture, native C7 2/5/12. kat
  senkron/reconnect/ödül; `MATCHING_FAILURES []`.
- Kayıt native A/B ham veri/revizyon/yerel kayıt eşit; parse246→2,
  stringify124→1, draft set61→1, storage get480→240. 9 browser
  güvenilirlik fixture'ı, mevcut C4 35, canonical ve scope10 geçti.
- A* 1800 engelli ve 40 uzun rotada birebir; birleşik kısa rota
  95,92→22,49ms / 10800 çağrı, uzak 2715,62→1832,24ms / 360 çağrı.
  Canvas 18 kare, 2.880.000 RGBA kanalı, 0 piksel farkı; eski kat
  beam referansı 102→2. Ölçüm zamanı bu makineye özgüdür.
- Native masaüstü/mobil panel testleri: aynı ayar satırları, menü sonuçları,
  envanter ve ayarlar. Tekrarlı menü redraw 12→1; ayar corpus okuma
  4370→90 masaüstü ve 4520→93 mobil. IME/selection/owner korumaları geçti.
- Native DOM arka plan 3 timer→0, görünmez durumda layout/DOM yazımı 0;
  görünürken aynı sonuç. C1 rapor iptal/ownership, perf632, cihaz raporu
  host testleri geçti.
- Tam derleme `--verify --check`, 869 modül/409 ses bağlantısı. Birleşik
  `120_arama.js` yerel `q` değişkeni yalnız `query120` olarak adlandırıldı
  (build doğrulayıcısının top-level isim taraması çakışmıştı), native panel
  tekrar geçti. Korumalı `patch-game.mjs` AshSync pose alanı yalnız `q:sg`
  olarak mevcut hesaplanmış imzaya bağlandı; eski hook `q:eqSig()` yeni
  kaynakla uyumsuzdu. Korumalı assembly, 1469 asset ve 10.011.838→8.978.168
  script compact başarılı. Emitted remote-skill helper iki yön, online sync
  18/18, input-intent ve GLB bounds canonical decode geçti. Bu iki
  uyumluluk düzeltmesi 48 sayısına eklenmedi.

## Tam sahne performans sınırı

Aynı 67 düşman, floor1 harita [70,88,2610922282], draw count ve son oyun
state birebir olan SwiftShader A/B (12 ölçülen kare) testi: CPU p50/p95
1,9/14,9→2,2/14,8 ms; toplam tick p50/p95 4/19→5,2/19,1 ms. Warmup GL
1281 iki tarafta da vardı; ölçülen runtime GL hatası 0. Bu tek kısa ölçüm
tüm savaşta FPS kazancını ispatlamaz; paket kazancı esas olarak hedeflenen
asset/upload, rota, ağ, kayıt, menü ve arka plan iş yüklerinde ölçülmüştür.

Ters sıra 12 kare B/A da durum ve draw parite: candidate tick p50/p95
5,1/24,8; base 4,5/18,2 ms. Bunun üzerine aynı sahnede 8 warmup +96 kare
ölçüldü. Tüm koşul çiftlerinde draw/state birebir, runtime GL0:

| 96 kare deneyi | Base tick p50/p95 (ms) | Candidate tick p50/p95 (ms) |
| --- | ---: | ---: |
| A/B | 5,6 / 10,2 | 6,2 / 16,6 |
| B/A | 5,7 / 12,5 | 5,8 / 9,4 |
| A/A kontrol | 5,6 / 11,8 | 6,0 / 13,2 (aynı base) |

Ters sırada p95 yön değiştirdi, A/A'da da varyans var. Bu ortamda
sürekli savaş FPS/p95 kazancı veya sistematik düşüş kanıtlanmadı. Hedeflenen
iş yükleri için bağımsız ölçümleri sayıyoruz; gerçek telefon/iPad/PC
ölçümü ve yoğun savaş için ayrıca güvenilir daha uzun test gerekir.
