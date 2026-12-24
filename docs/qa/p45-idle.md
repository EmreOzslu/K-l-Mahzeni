# DOT P45-F — HUD/ölçüm yaşam döngüsü
Taban: `4a0cb2316647fe508af33ea4dac31e7fb7ed2c87`. Kapsam: 126, 609, 632, 1050; oyun mekaniği, çözünürlük veya kalite ayarı değişmedi. Ölçüm, gerçek Chromium DOM + denetimli zamanlayıcı/oyun kapsamlı A/B regresyon fikstürüdür. Fiziksel PC/Android/iPad FPS testi değildir.

## Üç ayrı ölçülmüş iş azaltımı
1. **126 DOM ölçümü:** 100 masaüstü kontrolünde gereksiz görev kartı (`xqt`) computed-style ve rect okumaları 100+100 → 0+0. Mobil dikeyde bark ile ganimet çakışması aynı kartı kullanınca 200+200 → 100+100; bark/ganimet gizleme/konum sonucu birebir (true/true/208px).
2. **609 değişmeyen HUD yazımı:** 100 konum ve 100 bildirim turunda 200 `hidden` yazımı → 0. Sosyal düğme konumu ve görünürlük birebir (103px/2px, görünür); bildirim anahtarı değiştiğinde nokta açılıyor.
3. **Görünmeyen sekme:** 126 ve 609 toplam 3 aktif sürekli zamanlayıcı → 0. 6 sn senaryosunda kart style/rect 20+20 → 0+0, değişmeyen hidden yazımı 16 → 0, bildirim sorgusu 6 → 0. Görünür olunca hemen yenileme, tam 3 zamanlayıcı; tekrarlanan visibilitychange çoğaltmıyor.

## Beş ayrı güvenilirlik düzeltmesi
4. 609 pasif başlık ResizeObserver bağlantısı artık kopuyor, aktif başlık ve alan yeniden bağlanıyor (kopma 0→1, bağlanma 0→2).
5. Menü DOM düğmesi çıkarılıp yeniden takıldığında bildirim noktası ve click işleyicisi tek: 2 nokta ve 2 anahtar okuması → 1/1; bildirim tekrar gösterilebilir.
6. İptal edilen 1050 ölçümü artık pahalı sonuç üretmiyor (2000 örnekli iptalde sort 6→0), önceki tamamlanmış rapor korunuyor, sarmalayıcılar geri yükleniyor.
7. İptal edilen oturumdan sırada kalmış zaman aşımı artık sonraki C1 oturumunu bitirmiyor (eski: ölçüm durdu/JSON hazır; yeni: ölçüm hâlâ sürüyor/JSON yok).
8. C1 veya adres ölçerinin bitişi yalnız aynı X632 çalıştırma kimliğini durdurabilir. Dışarıdan yeni bir ölçüm başladığında eski C1 zaman aşımı yeni ölçümü durduramıyor ve yanlış rapor üretmiyor.

Normal başarılı 60 denetimli çizim örneğinde JSON indir düğmesi, ölçüm sayısı ve sarmalayıcı dönüşü aynı. Görünürlükle iptal, normal eski 632/633 testleri, kimliksiz C1 allowlist birim testleri yeşil. Tam oyun sahnesi veya fiziksel FPS bu pakette ölçülmedi.

Doğrulama:
```sh
KM_CHROMIUM=/path/to/chrome-headless-shell node tools/tests/p45_idle_lifecycle.cjs
node tools/tests/perf632.cjs
node tools/tests/v10_c1_device_report.cjs
```
