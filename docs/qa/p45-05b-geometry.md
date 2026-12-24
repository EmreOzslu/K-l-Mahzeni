# P45-05B · Saf geometri / harita çalışma yükü

Taban `0ede517a443accd5f76739258ee82e80fb9ff080`. Görsel kalite, fizik/hasar, kayıt ve seed değiştirilmedi. Önceden iyileştirilen `colFix10`, `wallDist10` ve oyuncu/düşman vuruş sarmalları korunuyor.

| Bağımsız değişiklik | Aynı girdi üzerindeki ölçüm A → B |
|---|---|
| Daireye uzak adaylarda kesin eksen reddi (`pushOut10`) | 6.000 hareket eden nesnede 52.763 → 12.101 `Math.hypot` çağrısı; 6.822 gerçek engel denetimi ve koordinatları aynı. 3.042 özel sınırla toplam 55.805 → 14.184 |
| Terrain sabitlenince kalan aynı Float32 gevşetme geçişlerini bırakma (`terGen10`) | 80 yükseklik alanında 13.610.486 → 8.334.418 grid okuması; 1.434.868 Float32 baytı aynı |
| Çift doğrusal zemin örneklemesinde mevcut dört köşeden sahip hücreyi kullanma (`gY10`) | 19.920 örnek + 59.760 gerçek `terLift10` güncellemesinde `terCell10` çağrısı 398.400 → 319.040 ve grid okuması 345.412 → 276.328; closure kaldırıldı, sonuç/konum/baz yükseklik aynı |
| Dikdörtgen oda hücrelerini iç sınıra kesip toplu satır yazma (`LG.rect`) | 96 seedli yerleşim + 13 sınır/daire/kesirli örnekte JS yazma dispatch'i 91.032 → 18.492 (5.745 satır fill, 77.616 hücre), grid aynı |
| Mağara 3×3 komşu toplamını yatay kayan sütun toplamıyla hesaplama | 12 seed mağarasında 2.147.400 → 738.480 örnek okuması |
| Yerleşim erişim DFS ve erken kript BFS geçişlerinde komşu dizi ifadelerini kaldırma | 132.153 DFS + 40.839 BFS düğümü aynı; 701.604 dizi literal değerlendirmesi → 0; komşu sırası aynı |

`node tools/tests/p45_05b_geometry.cjs`: 6.000 hareket eden nesne, 3.042 özel sayısal çarpışma sınırı, 9.040 değişmeyen duvar sorgusu, 80 yükseklik alanı, 96 çeşit/seed ve 13 özel dikdörtgen. Nesne koordinatları, engel çağrıları, Float32 alan, kaldırma kancası, grid/oda/çıkış/başlangıç/keşif/pil ve 72.397 RNG çağrısı birebir; oluşturma hatası 0. Kaynak JS host süreleri (gürültülü) çarpışma 8,85→8,89 ms, arazi 53,79→51,93 ms, yerleşim 97,36→63,64 ms. Bunlar fiziksel cihaz FPS ölçümü değildir.

**Reddedilen aday:** Yarım-adım duvar mesafesinde tekrar hücre okumalarını atlamak 27.185→18.159 okuma sağlasa da ayrı sıcak ham işlev ölçümünde 1,2 milyon sorgu medyan yaklaşık 77→129 ms geriledi; alternatifler tutarlı kazanç göstermedi. Değişiklik tümüyle geri alındı ve sayıma dahil edilmedi. Mevcut duvar işlevinin 9.040 sorgu sonucu/okumaları aynıdır.
