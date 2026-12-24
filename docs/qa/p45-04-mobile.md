# P45-04 · Platform/grafik yaşam döngüsü
Taban: `b512585f8d8863bfd924a645886d96d63821fcc1`. **4 ayrı ölçülmüş optimizasyon + 4 ayrı güvenilirlik düzeltmesi.** DPR/çözünürlük hedefi, FPS sınırı, görseller, hasar, tuş ve kayıt değişmez. x153 ve Android köprü dosyaları bu kapsama dahil değildir.

Gerçek Chromium151 DOM olayları + kontrollü saat/renderer API A/B (`tools/tests/p45_04_mobile.cjs`):
- 20 resize olayında zamanlayıcı/renderer DPR uygulaması 20→1; en son mevcut viewport okunur.
- Aynı frame resume/focus patlamasında 20 rAF/DPR/layout→1; kararlılık süresi son olaya göre güncellenir.
- Resume, otomatik kalite ve resize aynı anda: ayrı üreticilerin 3 DPR uygulaması→1.
- Android sabit DPR altında hiçbir bütçe adımı fark yaratmadığında 10→6 DPR hesaplaması; 8.100 farklı ekran/DPR/Hz/FPS karar dizisi byte-exact (step/hysteresis/hold/budget/DPR).

4 güvenilirlik:
1. Gizli veya context-lost sayfada önceden kuyruklanan geometri/kalite/resize işi çalışmaz; 2 renderer yazımı +1 layout→0, dönüşte aynı DPR. Gizli focus/pageshow FGOV korumasını sonlandırmaz.
2. Önceki context-loss katmanının gecikmiş callback'i ayrılmış yeniden yükle düğmesini görünür yapmaz veya odağa getirmez; yeni context katmanı etkilenmez.
3. Aynı context için ekstra restore olayı gereksiz yeniden kurulum yaratmaz (1→0); gerçek restore uygular.
4. Native Android pause sırasında otomatik çözünürlük örneği kalite basamağını düşürmez: eski step2→3, yeni2→2. Normal 8.100 karar birebir.

## Kapılar
- `P45_MOBILE_FULL=1 KM_CHROMIUM=/path/chrome-headless-shell node tools/tests/p45_04_mobile.cjs`: gerçek tam üretilmiş oyun, Android emüle 851×393, gerçek WebGL_lose_context ile kayıp/dönüş. 20 resume çağrısı→1; eski ve yeni öncesi/sonrası 851×393 gerçek drawing buffer, DPR1, oyuncu [3,3,1,0,60], kalite basamakları [0,2] aynı, katman temiz, pageerror0. Gerçek Android donanımı değildir.
- Üretim build/verify 869 modül/409 ses; gerçek üretilmiş mobile_touch_qa web/APK sandık, capture loss ve yeniden girdi geçti; fps486 mevcut test hata0.
- Önceden var olan android-quality-queue.cjs ve android_netlik474.cjs baştan bozuk (taban ve aday aynı rawSize null / queueQuality69 eksik fixture); geçti denmedi. Yeni fixture gerçek üretim kaynaklarını çalıştırdı.
- Korumalı patch-game'de androidQualityPair iki tam anchor değişir; root integration yalnız iki eski while bölümünü yeni hesapla eşleştirmeli, diğer korumalı upscale mantığını korumalı. Geçici uyarlanmış patch gerçek özel çıktı üretir; shared patch-game bu dalda değiştirilmedi.
- Fiziksel telefon/iPad, sıcaklık, FPS veya sıfır-drop kanıtı değildir.
