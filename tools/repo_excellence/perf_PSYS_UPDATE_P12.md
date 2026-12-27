# P12 · PSys typed-array update, ölçülmüş CPU adayı

Ana kaynak: ac6a7edb0fbae885e27166043a54d092809686ce;
src/js/cekirdek/03_engine.js exact base SHA256
42776f3b17123b51bb5d4de82ba2f0fc70e90cb4eb0a1d4a2bf987be1733b815,
aday 878020f88ce8591341871c879b6472f2cc703a801f8cbdf4de9058018ddbda71.
Kod yalnız PSys.update(dt) içindeki sabit typed-array referanslarını
yerelliyor ve expired live-slot swap işlemini aynı sırayla inline yapıyor.
this.alive her ölümde eskisi gibi anında yazılır; kalan slotların
sırası, Float32 okuma/yazma ve aritmetik sırası, negatif opacity
fade geometrisi, clear, emit ve dirty range algoritması korunur.
removeLive diğer zincirler için aynen kalır. Kaynakta bu methodun
dinamik override'ı yok (aranmış). Kalite, oyun mantığı, doku veya
render target ayarı değişmez.

## Gerçek JS / typed-buffer parity

Three.js r147 gerçek PSys sınıfı ve gerçek obscuringSpark610 fonksiyonu,
seedli sentetik emit workload; 1200/2200/3200 kapasite, mobile fade
on/off; wraparound/expiry (210045 slot sonlanması), sıfır/negatif
dt, sık clear, upload callback ve dirty ranges. 3 profil x 3 seed,
400 tick her biri = 3600 checkpoints, 634147200 byte exact.
RNG state ve çağrı sayısı, tüm typed buffer'lar, liveSlots/slotIndex,
drawRange, attribute version/updateRange, sparkCount aynı.
Gerçek oyun bütün sahne testi değildir.

## Balanced A/A/B CPU benchmark (host, no GPU)

Her satır 8 grup; A,A,B ve B,A,A dönüşümlü; 16 A ve 8 B,
same seeded reset/initial state, 400 warm ticks ölçüm dışında,
GC ölçüm öncesi, final state hash üç koşuda da aynı.
Dense/sparse 1600 ticks, churn 2200 ticks (churn emit maliyeti dahil).
Median ms; frame-by-frame browser FPS değil.

| Profil | Durum | A median ms | B median ms | Delta | B iki A'dan hızlı |
|---|---|---:|---:|---:|---:|
| desktop-full | dense | 402.502 | 103.949 | -74.17% | 8/8 |
| desktop-full | sparse | 43.192 | 15.167 | -64.88% | 8/8 |
| desktop-full | churn | 556.774 | 281.172 | -49.50% | 8/8 |
| mobile-fade | dense | 288.886 | 77.271 | -73.25% | 8/8 |
| mobile-fade | sparse | 30.984 | 12.246 | -60.48% | 8/8 |
| mobile-fade | churn | 322.280 | 156.729 | -51.37% | 8/8 |
| sparse-low | dense | 137.329 | 33.897 | -75.32% | 8/8 |
| sparse-low | sparse | 25.862 | 13.163 | -49.10% | 7/8 |
| sparse-low | churn | 297.843 | 119.738 | -59.80% | 8/8 |

Toplam 71/72 grup B iki A'dan hızlı. A/A host spread bazı
küçük örneklerde büyük (raw değerler kanıtta), ancak median her
modda daha iyi ve B 71/72 grup çiftini geçti. İzole dense desktop
tick ~.252→.065 ms; mobile-fade ~.181→.048 ms. Yani mutlak
CPU kazancı dar bir parçacık çekirdeğidir; bu resmen bütün oyun
FPS'inin 4 kat arttığı anlamına gelmez.

## Gerçek WebGL görsel parity

Chrome151 patched r147, 128×96 gerçek particle Points çizimi,
aynı seeded emit ve 18 gerçek draw/frame, fade değişimi, clear,
wrap ve expiry. 884736 RGBA byte exact (17 görünür frame,
bir kasıtlı clear). Her frame draw calls, point count, drawRange,
alive, RNG, GL errors, final memory/program count aynı; GL0,
page errors0. Bu, gerçek asset/scene full playthrough veya
fiziksel cihaz değil.

## Reddedilen paralel diagnostic (06_world.js, DOT-339)

Tam kaynak updateZoneAnim static RGB ve tekrar trig cache adayı,
55aad962 source (5fcf129 ile ilgili dosyalar aynı). 4 profil ×3 seed,
444 checkpoints /166823232 byte exact; emit talebi 70636 exact;
trig 610142→522464, unique renk referansı 36498→2109 (ölçüm
instrumentation, gerçek allocation allocator sayısı değildir).
Ancak A/A/B median LOW -5.7%, MID -0.8%, HIGH +11.6% (daha yavaş),
portal stress -5.6%; B yalnız 1–3/6 grup kazandı. Gerçek kararlı
hız kazancı yok. Ayrıca mevcut DOT-339 claim korunur; bu aday
kaynak main'e alınmaz.

## Yeniden çalıştırma

    git show ac6a7ed:src/js/cekirdek/03_engine.js >/tmp/psys-before.js
    node --expose-gc tools/repo_excellence/perf_psys_update_probe.cjs . /tmp/psys-before.js src/js/cekirdek/03_engine.js /tmp/psys-cpu.json
    python3 tools/repo_excellence/perf_psys_update_web.py . /tmp/psys-before.js src/js/cekirdek/03_engine.js --chrome /path/to/chrome-headless-shell --out /tmp/psys-web.json

Aday parent'a ayrı dosya/patch olarak verildi; main/push/yayın
bu deney tarafından yapılmaz. Root claim, kaynak build ve kritik
oyun testleri ayrıca gerekli. Fiziksel 60 FPS doğrulanmadı.

## Gerçek yerel oyun sağlık kontrolü (ek, son)

Mevcut saglik1015_web PC floor8 bot, aynı seed85401. Üretilmiş
baseline HTML 7f77fc67760d9a0c397b4de71f71df8546bb6a295ac3cc7aed8ef129c5ec5b08;
aday HTML 6293a6b787d3410741711d9db6b3ceef79dbb078cc255fc6a65ab047c5ee7ade.
Testin orijinal draw çağrıları no-op; gerçek oyun JS/rig/quality
state ve bot eylemleri, synthetic debug inputs, lokal-only. FPS
ve gerçek görsel sahne ölçümü değildir.

A baseline 6/6 ve30/30 instance gate geçti; değiştirilmemiş main'de
boss posture 15s wait timeout, combat bot öncesi exit1. B aday
aynı gate ve boss posture geçti; 107 bot eylemi, üçgen uzaması0,
düşman konum ayrılığı max .08, 234 ekran dışı kontrolünden yanlış
eleme0, bot hata0, sağ­lık bekçisi kapi155/onarım0/err=None,
kalite sentetik recovery2500ms/backoff24000ms, panel görüntü
kapısı PASS, page error0, bir beklenen offline relay timeout
(hata defteri tekrar yok). B gerçek bot tam PASS exit0.

A/B tam eşleştirilmiş iki PASS değildir (A preexisting timeout),
B tam sağlık kapısı yeşildir. Adaya özel yeni regresyon gözlenmedi;
FPS kazancı çıkarılmaz. İlk scratch asset kopyası disk kotası
nedeniyle tamamlanmadı, o başlatma test sayılmadı; başarısız
kopya kaldırılıp aynı statik varlıklara read-only link ile koşu
yeniden yapıldı. Sağlık botunda oyun kodu değiştirilmedi.

Source adoption PR #114 e560dc23ebebdbf431b2ee3ed44f5f577c2bcf89: source paired with separately verified contact keys, exact generated build on 4193466, existing 997/1148 tests all 77 clips and critical host 65/65 green. PR build/quality checks completed. Whole-game FPS (especially physical) still unverified.

Production Worker overlay fix separately in PR #115; see [compatibility evidence](particle_worker_overlay_P13_EVIDENCE.md). The original web push failure is explicitly retained, not relabeled flaky.
