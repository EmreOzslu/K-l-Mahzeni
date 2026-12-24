# P45-05B GEOMETRY2 · Açık dünya üretim maliyeti

Taban `0ede517a443accd5f76739258ee82e80fb9ff080`. Yalnız `25_world.js` saf üretim yolu değişir; harita, dekor, RNG, oynanış ve görüntü aynı.

1. Orman FBM değerleri için aynı oktavın lattice köşesi ve eksen interpolasyon ağırlığı bir kez hesaplanır. Float64, `vnoise` formülü ve `fbm` toplam sırası aynı. 72.200 nokta (190×190 ×2 alan) `Object.is` birebir; hash2 çağrısı 722.000 → 5.436. On gerçek generator çalışmasında tüm hash çağrısı 7.317.680 → 152.040. Ayrı sıcak orman yolu ×8 medyan 21,433→11,651 ms; 7/7 eşleşmeli çiftte aday hızlı.
2. Yol 3×3 örneklemesinde 18 yerine 6 yuvarlama; koordinat ve yazma sırası aynı. On generator'da Math.round 99.100 → 33.340 (diğer dünya yuvarlamaları dahil). Gerçek 11 yol ×500 sıcak medyan 21,553→20,173 ms; 7/7 çiftte aday hızlı.

Tam generator 8 tekrar host medyan 34,953→21,285 ms, 7/7 çiftte aday hızlı. 10 seed (9091 +9) gerçek kaynak `genWorld` ile grid/road/seen (her biri 36.100 hücre), oda/çıkış/başlangıç, sütun kümesi ve 1.880 RNG çağrısı tam eşit. `node tools/tests/p45_05b_world_geometry.cjs` geçer. Bunlar sıcak host JS üretim/işlem ölçümleridir; fiziksel FPS ölçümü değildir.
