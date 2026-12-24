# P45-06 · KAT499 saf rota ve oda çözümleme

Taban `68351ef218465d3f5251c1ee5ff489553d7b07dc`. Yalnız saf `openings`, `distField` ve `plan` oda çıkarımı; combat/içerik/kural/timer/seed değiştirilmedi.

| Bağımsız optimizasyon | Aynı giriş işlem ölçümü | Sıcak ham host A → B |
|---|---|---|
| Saat yönünde oda çevresini tek geçişte akıtma (önceki ilk/son birleşimi korunur) | 1.334 oda çevresinde 50.973 geçici `[x,y]` ifadesi → 0, 50.973 ziyaret aynı | 22,030 → 13,046 ms, ×8, 7/7 çiftte hızlı |
| Plan dışında kalan başlangıç/çıkış/güvenli/dönüm odalarını çevre hesabından önce eleme | 48 gerçek seed planında `openings` 1.214 → 1.026, çevre ziyareti 48.673 → 41.099, RNG 4.154 aynı | İzole gerçek oda-listesi ×100 165,342 → 144,612 ms, 6/7 hızlı; önceki bağımsız ölçüm 175,340 → 148,353 ms, 7/7 |
| Mesafe alanında tamsayı grid komşularına doğrudan indeks farkı (kenar taşması yok, aynı sıra) | 136 gerçek/sentetik mesafe alanında 366.208 BFS düğümü aynı; yön destructuring/y-floor 1.464.832 → 36 (kesirli grid eski fallback) | 114,168 → 36,891 ms, ×5, 7/7 hızlı |

`node tools/tests/p45_06_geometry2.cjs`: 122 gerçek/sentetik ulaşım onarımı (558 onarım), 1.334 oda çevresi, 48 tam seedli plan (kafes/tuzak/havuz/lore/kemer/öteki bütün plan alanları), 136 mesafe alanı, 6 bozuk/null/sparse vaka. Onarım grid/pil/çıktısı ve `fixReach` kaynak kodu aynı; plan bütün JSON durumu ve RNG 4.154 birebir, bölgeye yazma yok. `node tools/tests/kat499_grid.cjs`: 6/6 kenar ve geçersiz başlangıç yeşil. Birleşik gerçek plan sıcak medyan 18,270 → 8,261 ms (7/7). Host zamanı / işlem sayısıdır, fiziksel cihaz FPS iddiası yok.

**Reddedilen iki deney:** Oda onarım scan birleştirmesi 680 gerçek onarım-pass tekrarında 34,218 → 52,649 ms (0/7 hızlı); sınırlı Manhattan halka araması 560 gerçek seçim tekrarında 57,646 → 55,852 ms fakat yalnız 4/7 hızlı ve büyük kuyruk artışı. İkisi de bütünüyle geri alındı, sayılmadı. `fixReach` eski kaynak birebir korunmuştur.
