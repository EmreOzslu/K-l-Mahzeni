# P45-07 · Genişletilmiş harita ve sürekli arazi saf üretimi

Taban `a5c50aeddca8cf3f1e1c171bc726585519ccce93`. Yalnız `46_genis.js` / `65_arazi.js` saf üretim. Harita/oda biçimi, seed, sürekli yükseklik/geometri, fizik, hasar ve görünürlük aynı.

| Bağımsız optimizasyon | Aynı girişte gerçek kaynak ölçümü | Sıcak host medyanı A → B |
|---|---|---|
| 5×5 genişlik ölçümü kayan sütun/yatay toplam | 60 yerleşimde grid okuması 3.000.194→1.228.039, oran birebir | 75,802→61,252 ms (5/7; bağımsız tekrar 73,203→63,930, 7/7) |
| Genişletmede aday duvar zaten açık komşusunun 3×3'ünde olduğundan dört yön kontrolü yeterli | 60 grid 1.327.630→1.156.011 okuma; 82.731 aynı hücre açılır, pil/hs/tr aynı | 8,687→6,700 ms 7/7 |
| Geniş labirent DFS adaylarını sayısal indeks ve yeniden kullanılan tamponla gezme | 4.572 DFS adımı aynı; 22.860 geçici komşu dizi ifadesi ve 9.144 map/filter →0 | 25,298→22,848 ms ×6 7/7 |
| Labirent oda/bağ dikdörtgenlerini mevcut eşdeğer satır doldurucusuna gönderme | 36 maze seed, 254.527 hücre dispatch→769 +40.282 bulk satır; RNG7.812 ve bütün oda/çıkış/grid aynı | 25,215→19,884 ms ×6 7/7 |
| AR65 duvar Manhattan uzaklığı iki doğrusal geçiş | 34 yükseklik alanında queue yazıları240.250→0; tüm D byte birebir | 60 gerçek/sentetik harita ×12 yalnız D aşaması 85,918→58,968 ms 7/7; bağımsız 100,685→62,384 ms 9/9 |
| AR65 sabit açık hücre listesiyle 48 difüzyon ve diğer geçişler | Tek başına F okumaları48.162.845→33.160.705, difüzyon ziyaretleri11.614.560→6.160.944; duvar tamponları zaten sıfır | 428,296→311,084 ms 7/7 |
| AR65 sabit dört komşulu maskeyi ortalama difüzyonunda kullanma | Tek başına F okumaları48.162.845→24.228.224; aynı toplama/bölme sırası ve Float32 | 423,693→254,147 ms 7/7 |
| AR65 eğim sınırında komşu maskesini yeniden kullanma (eski 1,-1,W,-W sırası) | Maske üzerine F okumaları24.228.224→20.121.848; geçici yön dizi ifadesi1.026.824→56 (W1 fallback) | 290,394→228,864 ms 7/7 |

`node tools/tests/p45_07_geometry.cjs`: 60 genişlik/genişletme vakası, 36 labirent, 34 sürekli yükseklik alanı, 1.956.628 Float32 h10/v65 baytı ve bütün D/st birebir (W1/H1 dahil). Her terrain müdahalesi ayrı kaynak varyantında byte eşit; birleşik F okumaları48.162.845→5.119.708. Birleşik terrain üretimi sıcak host medyan562,241→174,076 ms 7/7 (paralel yük gürültüsü; fiziksel FPS değil).

**Reddedilen:** Aw ve flat 0/1 maskelerini Uint8'e sıkıştırma byte1.935.760→483.940 olsa da izole medyan421,675→425,033 ms yalnız2/7 hızlıydı; tamamen geri alındı, sayılmadı. Son kaynakta Float32 tipleri eskisi gibi korunur.
