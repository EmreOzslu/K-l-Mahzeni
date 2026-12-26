# Repo Excellence 200 · F (101–120)

Bu paket oyuncu kaynaklarına ve kalıcı kayıtlara dokunmaz. Mevcut opt-in X632/X1050 ölçümünü tüketir; yeni kare başı kod, istemci talebi, bağımlılık ya da render değişikliği yoktur.

## Kullanım

- Kimliksiz C1 çıktısı: `python3 tools/repo_excellence/perf_evidence.py device ashbelow-device-report.json`
- İki anonim raporun karşılaştırılabilirlik ön kontrolü: `python3 tools/repo_excellence/perf_evidence.py compare once.json sonra.json`
- Ham X632 CSV: `python3 tools/repo_excellence/perf_evidence.py csv km-kare-*.csv` (tek dosya; aşamalar ayrı). Girdi verisindeki aşama etiketi dışarı yansıtılmaz.
- Test: `python3 tools/repo_excellence/perf_evidence_test.py`.
- Tekrarlanabilir host A/A+A/B kararı: mevcut `tools/perf_compare60.py` ve `tools/perf_gate.py`. Ayrıntı: [host ölçüm rehberi](../../docs/perf-olcum-kapisi.md).

CSV'nin aşama sınırındaki ilk kare, X632 ile aynı şekilde aşama özetinden çıkarılır; ham 33.0, 33.3 ve 50 ms üzeri sayıları ayrıdır. C1 JSON yalnız 33.3 ms üzeri sayıyı taşır; 33.0 ms sayısı uydurulmaz. Bütçe işaretleri CPU/GPU için önerilen teşhis eşikleridir. Aşamaların p95'leri toplanmaz. GPU verisi yoksa veya örnek kapsamı yetersizse GPU bütçesi değerlendirilmez. Farklı kalite dağılımı veya kısa/uzun/az örnekli pencere karşılaştırmayı geçemez. Eşit cihaz kategorisi, aynı fiziksel cihaz veya aynı seed/rota kanıtı değildir; sonuç en fazla DIAGNOSTIC_ONLY. Fiziksel cihaz/sunum FPS iddiası yok.

## 20 maddelik durum (başlangıç main 04730591)

- **101 yeni:** ham CSV p50/p95/p99 ve 33.0/33.3/50 ms sayıları, C1 örnek sayımı ve geçerlilik kontrolü; sekiz mekanik test.
- **102 yeni:** ayrı CPU/GPU ve alt aşama p95 bütçe işaretleri; CPU/GPU örtüşür, toplam fiziki kare bütçesi 16.67 ms, yüzdelikler toplanmaz.
- **103 mevcut + doğrulandı:** perf_gate A/A ve A/B; 15 test ve KHR gerçek ölçüm olmadığında render callback ayrımı testi. Gerçek üç eşli A/B bu pakette koşulmadı.
- **104 mevcut/kısmi:** perf.py kale/zindan/+60 savaş; mevcut tezgah soğuk/sıcak rota; boss/menü için yeni eşleştirilmiş benchmark yok.
- **105 yeni tüketici + mevcut üretici:** X1050 kimliksiz JSON ayrıştırma, süre/örnek/kalite eşleşmesi. Fiziksel cihaz raporu yok. v10_c1_device_report.cjs geçti.
- **106 mevcut kılavuz:** tools/perf101/android_frame_pilot.pbtxt; fiziksel Android kayıt alınmadı.
- **107 mevcut araç:** tools/perf101/webgl_profile.py tüm çizim geçişleri/Spector opsiyonel doğrulaması; bu pakette yeni Spector çekimi yok.
- **108 bekliyor:** Lighthouse cihaz kontrollü giriş/menü pilotu kurulmadı.
- **109 bekliyor:** web-vitals giriş/etkileşim pilotu kurulmadı.
- **110 mevcut + doğrulandı:** fps_shader_context.cjs gerçek Three r147 SwiftShader testinde sıcaklık/program kuyruğu, program başına tek link ve context değişimi.
- **111 mevcut + kısmi doğrulama:** fps_shader_context.cjs 3 yapılandırmada bağlam kaybı/geri yükleme, aynı RGBA, GL 0; zırh/karakterin tam fiziksel cihaz kayıp senaryosu ve geçmiş sürümle p45_04_resume_texture testi bu turda doğrulanmadı.
- **112 kısmi:** mevcut dekor geometrisi ve havuz yaşam döngüsü testleri; fps_decor_build.cjs 153 parça ve 7,413,120 bayt eşit. Tüm kaynak sahipliği/sızıntı kapsamı yok.
- **113 mevcut/kısmi:** mevcut sahne/kalite kontrolü; fps_deep_mobile.cjs geçti, uzak poz güncelleme sıklığı için yeni runtime müdahalesi yok.
- **114 mevcut + doğrulandı/kısmi:** fps_bars17.cjs 1–250 gerçek örnek, matris eşitliği ve çizim sırası; sıradan düşman gövdelerinin bütün kalite profillerinde kazancı bu turda ölçülmedi.
- **115 bekliyor:** BVH r147 gerçek oyun raycast karşılaştırması yapılmadı.
- **116 bekliyor:** Worker harita adayı yeni ölçülmedi, bağımlılık eklenmedi.
- **117 mevcut/kısmi:** mevcut HUD kirli-saha yaklaşımı; yeni UI kodu yok, tam sahne regresyonu ayrıca gerekli.
- **118 mevcut/kısmi:** shader kuyruk gerçek lifecycle testi geçti; genel decode/animasyon hizmet kalitesi için yeni runtime müdahalesi yok.
- **119 bekliyor:** gerçek 30 dakika/termal test yapılmadı.
- **120 yeni teşhis:** kalite dağılımını eşleştiren kontrol ve cihaz doğrulamasının yokluğunu açık belirtme; mevcut host gate + görsel karşılaştırma korunuyor. Yeni FPS artışı iddiası yok.

Bu listedeki “mevcut” önceki kod/kanıt anlamındadır; yeni uygulanmış madde sayılmaz. Fiziksel cihaz ve performans kazancı doğrulanmayanlar açık kalır.

## Bu tur ek tarayıcı kanıtı

Chrome for Testing HEADLESS 151 / SwiftShader; internet oturumu yok. `perf45_gpu_ranges.cjs` mevcut 772 ve 908 GPU güncelleme aralığı için 83 kare × 2 seed × 2 modül, 32,636,928 RGBA kanalında sıfır fark, aynı durum ve GL hatası yok. 772 yük aktarımı 497664 → 226832 bayt; 908 396000 → 19620 bayt (eski ve mevcut kodun izole mikrotesti; yeni FPS artışı değildir). `perf45_warm_targets.cjs` mevcut mobil/desktop/composer/WebGL1 kontrolü geçti, piksel farkı 0, GL 0; mobil hazırlıkta 15 → 8 program, ilk gerçek çizimde ikisinde de yeni link 0. `fps_hand_reset760.cjs` 720 durum eşit; `perf45_measure.cjs` ölçer sahipliği ve kesilen geçişleri geçti. Bütün bunlar mevcut kodun tekrar doğrulanmasıdır, fiziksel cihaz ölçümü değildir.
