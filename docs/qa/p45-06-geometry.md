# P45-06 · Saf diyar ve biyom üretimi

Taban `68351ef218465d3f5251c1ee5ff489553d7b07dc`. Yalnız `24b_regions.js` / `75_biomes.js` saf üretim aşamaları. Görünüş, fizik/hasar, seed, oda/kapı, ganimet veya kayıt değişmez.

| Bağımsız optimizasyon | Aynı kaynak giriş/çıkış ölçümü | Sıcak host medyanı A → B (7/7 çiftte aday hızlı) |
|---|---|---|
| Oda cebi 5×5 komşularında 18 açık veya 8 kapalı eşiğinde durma | 42 gerçek/sentetik cepte 210.989 → 152.845 `LG.get`; 29.728 RNG aynı | 7,168 → 5,612 ms (×4) |
| Orman kenarında kesin ağaç hücrelerinde gereksiz gürültüyü hiç örneklememe | 30 gerçek `GEN9.forest` çağrısı, 297.288 → 264.144 `vnoise`; 2.359 RNG ve bütün grid/maske/oda eşit | 9,185 → 8,612 ms |
| Erozyon 3 açık komşu eşiğinde durma | 54 erozyon girişinde 1.686.339 → 1.421.722 komşu okuması; 72.616 gürültü çağrısı aynı | 17,790 → 16,438 ms (yalnız eşik) |
| Erozyon ve uçurumda geçici hücre çiftlerini düz tamponla taşıma | 270 karma biyom örneğinde 129.066 ara `[x,y]` dizi ifadesi → 0; 87.524 düz indeks +41.542 düz koordinat çifti aynı sırada; kesirli oda sınırları korunur | 27,466 → 20,682 ms (yalnız tampon) |

`node tools/tests/p45_06_geometry.cjs`: 60 bütün diyar yerleşimi 657.240 grid hücresi, 248.355 RNG birebir. 270 biyom vakası 2.803.755 hücre; bütün grid, oda/başlangıç/çıkış, ağaç/çimen maskeleri, arena/kapı, sütun, uçurum/köprü, alcove/dais ve 18.685 RNG tam eşit. Terrain gürültü çağrısı 283.833 → 283.833; tüm komşu okumaları 5.132.119 → 4.351.316. Birleşik erozyon/uçurum sıcak medyanı 27,539 → 19,159 ms (7/7 hızlı). Bunlar gerçek kaynak JS fonksiyon ölçümleri; fiziksel cihaz FPS iddiası yok.

**Reddedilen öneri:** Uçurum elipsinin x bölmesini sütun başına önceden hesaplamak, bölme 22.550 → 1.983 olsa da izole sıcak medyan 5,445 → 5,949 ms ve 0/7 hızlı çıktı. Tamamen geri alındı, sayıma dahil edilmedi; üretim kodunda x bölmesi eşit.
