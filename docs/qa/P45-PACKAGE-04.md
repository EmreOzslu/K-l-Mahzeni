# DOT · P45 paket 04

Taban `b512585f8d8863bfd924a645886d96d63821fcc1`, önceki 198 kalem yeniden sayılmadı. **53 ayrı değişiklik: 25 ölçülmüş optimizasyon ve 28 gerçek kalite/güvenilirlik düzeltmesi.** Hepsi mevcut sistemler; yeni mekanik, hasar/loot dengesi ya da kalite düşüşü yok. Bu iş sayaçları fiziksel cihaz FPS'i değildir.

| Alan | Ölçülmüş optimizasyon | Kalite | Kanıt |
|---|---:|---:|---|
| Combat atlas veri seçimi | 4 | 4 | [DATA](p45-04-data.md) |
| Bölge/GPU kaynak ömrü | 5 | 7 | [LIFE](p45-04-life.md) |
| iPad doku onarımı | 4 | 3 | [RESUME](p45-04-resume-texture.md) |
| Ağ/RTC | 3 | 6 | [NET](p45-04-net.md) |
| VFX | 5 | 4 | [FX](p45-04-fx.md) |
| Mobil/WebGL yaşam döngüsü | 4 | 4 | [MOBILE](p45-04-mobile.md) |

Seçili native ölçümler: atlas çanta okuma 2.880→144, req 4.400→340 ve load112→5, gerçek HTML/save birebir. Kaynak materyal getter160→1, örtüşen emekli ziyaret246→166, skeleton root96→48 (48 serbest), timer2→1; canlı/park kaynakları korunur. Doku shared material read1.616→32, aynı hatalı görselde Image4→1 ve dual timer40→2; ağ HTTP2→2 (tarayıcı zaten coalescing), gerçek GL ve pikseller eşit. Ağ karşılaştırma dizileri301→1, zoneKey300→100, snapshot scratch Map80→1; 80×12 paket byte exact. Gerçek VFX ekleme60→30, çıkarma90→30, dispose60→30, Color100→0, decal splice48→1, marker read7.200→1.200, 32.768 RGBA/165 RNG birebir. Mobil resize/resume20→1, karma renderer3→1, çözünürlük hesabı10→6; 8.100 çözünürlük kararı birebir, DPR/kalite politikası aynı.

Birleşik build 869 modül/409 ses doğrulandı. Kaynak/protected zone resource uyumu, 18 online-sync, 7 parti oylaması, MQTT11 ve perf632 regresyonu geçti. Korumalı androidQualityPair kancasında yeni tek DPR limit hesaplaması her iki eşleşmede korunur; korumalı logical upscale davranışı bozulmadan çıktı üretildi. Bu uyumluluk düzeni yeni madde sayılmadı. İki eski Android fixture, eksik test double nedeniyle önceki ve yeni sürümde aynı biçimde kırılır (belgeli; gerçek mobil A/B ve WebGL context kaybı/dönüşü geçti).

## Birleşik native kapılar

- Gerçek Chromium/Three kaynak ve DOM testleri altı lane için birlikte çalıştırıldı. Mobil gerçek `WEBGL_lose_context` loss/restore, DPR ve player state aynı. Zone-resources emitted ve native kontroller geçti. Eski MQTT fixture'ı shallow checkout'ta eksik commit nedeniyle önce başlamadı; tam tarihsel commit alınarak MQTT11 ve perf632 tekrar yeşil.
- Gerçek park/live/retired kaynak senaryosu: önce1/1/1 release, sonra0/0/1; 43 düşman, RNG delta0, aynı oyuncu/draw [113,123512], GL0. 67 düşman ×24 tick gerçek VFX native, transform/opacity/retirement/draw/state/RNG1284 birebir, GL0.
- C7 gerçek iki native bağlamda 2/5/12 kat, host/guest yerleşim/başlangıç/kapı/lord/küp/su/çıkış, aynı seat/rejoin, 3 pool ve 7 olay uygulaması, MATCHING_FAILURES[]. Web/APK emüle gerçek dokunma ve sandık, capture-loss/yeniden sahiplik geçti.
- Korumalı yerel assembly 10.035.449→8.998.748 script karakteri/1469 özel varlık; gerçek compact canonical iPhone emüle ve masaüstü fixture, 16 sentetik save read ve sıfır write/pageerror. Gerçek kullanıcı/gerçek internet/telefon değil, canlı yayın yapılmadı.

## Birleşik 96 tick A/B (gerçek warm17 ve 8 ısınma sonrası)

67 düşman, aynı 70×88/2610922282 layout, state ve draw eşit, GL0. Paket03→04 CPU+draw+finish p50/p95 6,9/14,0→6,8/10,4 ms; ters sıra 04→03 6,9/10,6→7,2/17,4 ms. Her iki sırada aday p95 daha düşük (yaklaşık %26 ve %39); bu kontrollü Chromium151/SwiftShader fixture'ı, sistem ve cache gürültüsü mevcut, fiziksel cihaz FPS veya sıfır drop garantisi değil.
16,67 ms üstü tick sayısı 3→1, ters sıra 1→5; >33,33 ms adayda 0 ve 0, eski ters 1. En uzun tick 21,6→17,2, ters sıra 23,7→34,7 ms. Warm17 715,9→297,9 ve ters 685,6→328,9 ms; sıra/cache etkisine göre genel yükleme süresi kazanımı sayılmadı.
