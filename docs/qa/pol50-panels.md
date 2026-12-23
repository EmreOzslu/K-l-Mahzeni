# Pol50 · DOT E panel akışı (2026-12-23)
Temel: 4a0cb2316647fe508af33ea4dac31e7fb7ed2c87. Aktif kaynaklar: x616 (gerçek ayarlar araması), UX26, x120. Yeni oyun mekaniği, sanat, savaş veya kayıt alanı yok.

## 3 ölçülen iş
60 ardışık gerçek ayarlar filtresi; 35 normalizasyon; aynı giriş olayından 12 menü araması. Chromium 1280×720 masaüstü ve 851×393 dokunmatik emülasyon, gerçek panel/render zinciri, dış istekler kapalı, test ana oyun döngüsü kapalı. Bu ölçümler FPS veya fiziksel cihaz garantisi değildir.

| Ölçüm | Masaüstü önce → sonra | Mobil emülasyon önce → sonra |
|---|---:|---:|
| 1. Ayarlar corpus metin okuması (aktif x616) | 4.370 → 90 | 4.520 → 93 |
| Filtre toplam süre (60, tek çalıştırma) | 39,6 → 18,0 ms | 41,1 → 14,4 ms |
| 2. Normalizasyon JS adayları (35, zaten normalize satırları atla) | 1.505 → 420 | 1.575 → 490 |
| Normalizasyon toplam süre (35) | 0,9 → 0,8 ms | 1,5 → 0,9 ms |
| 3. Aynı menü girişinin yeniden çizim adedi (12) | 12 → 1 | 12 → 1 |
| Menü süresi (12) | 35,5 → 13,9 ms | 36,3 → 14,0 ms |

- Ayar araması DOM metin ve takma ad corpus'unu aynı canlı panelde yeniden kullanır. Senkron DOM değişimi, sonradan teslim edilen değişiklikler, ilgili nitelikler ve yeniden mount/close geçersiz kılar. Anlık metin ekle/sil testinde doğru sonuç korunur.
- 60 sorgunun satır görünürlüğü, ayrıntı açılımı, boş sonuç ve menü sonucu birebir aynı. Ayar sonucu DOM mutasyon sayısı değişmedi (710/730); bunun için ayrı kazanç iddiası yok.
- Eşya araması eski per-item corpus optimizasyonunu değiştirmez.

## 6 ayrı doğrulanan erişilebilirlik/kullanım düzeltmesi
1. Ayarlar aramasında IME yazım ara olayı filtreyi değiştirmez, tamamlanınca gerçek sorgu uygulanır.
2. Menü aramasında IME ara olayları menüyü yeniden kurmaz; tamamlanınca sonuç hesaplanır.
3. Çanta araması IME bitimini bekler ve gerçek sorguyu uygular.
4. Çanta yazılım girişi 34 karakter gönderildiğinde görünür değer ile gerçek sorgu aynı 30 karakter sınırında.
5. Aynı panel yeniden çiziminde seçili aralığın iki ucu ve yönü korunur (önce yalnız başlangıç).
6. Karakter nesnesi değiştiğinde önceki kahramanın çanta arama metni yeni kahramana sızmaz.

Her iki profilinde gerçek envanter/ayar değerleri değişmedi, sıfır pageerror. Aynı çanta panelinde odak ve Escape davranışı korunur. Enter ile görünmeyen kart seçimi ve temizleme düğmesi odağına dair adaylar doğrulanmadığı için pakete dahil edilmedi; sayaçta yok.

## Çalıştırma
`python tools/build.py`; `node tools/tests/settings_search26.cjs`; `node tools/tests/settings_ux26.cjs`; `node tools/tests/perf45_search120.cjs`.
`KM_BASE=/path/to/unchanged/index.html KM_CHROMIUM=/path/to/chrome-headless-shell KM_PROOF=/tmp/pol50-panels-proof python tools/tests/pol50_panels_web.py` (Playwright). Dört JSON ham kanıtı test üretir.
