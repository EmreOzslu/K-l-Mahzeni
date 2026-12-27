# P8 · Asenkron GPU fence fizibilitesi (oyun dışı deney)

Kaynak inceleme: afd9846eff5f4564b2a0d6a2ca09cd4c09c8eeaa,
runtime index 5c457c8ace47ecb6379ea81fa5c19f8ba88e6dd2135803100543271b682e7203
(P7 ile aynı). x1112 kalibrasyon `render(); readPixels()` ile gerçekten
tamamlanmış sahne süresini ölçer; bu sayı kalite basamağı ve sonraki
açılış için doku tier kararını belirler. x297 loading `paused()` ana
döngüyü durdurur; CUDA/WebGL benzeri asenkron tamamlanma tamamen farklı
zaman semantiğine sahip. Oyun kaynağına bu probe bağlanmamıştır.

`perf_fence_probe.js`: WebGL2 fenceSync + flush; yalnız 0-timeout
clientWaitSync; Promise task yield; timeout, unsupported, WAIT_FAILED,
visibility/ownership callback, context loss kontrolü. Son geçerli
TIMEOUT_EXPIRED ve ilk completion gözlemi arası alt/üst süre olarak
raporlanır; exact GPU süre sayılamaz. Her canlı fence tek deleteSync ile
temizlenir. `fenceOrLegacy` hâlâ geçerli sahne/bağlamda eski readback'i
yapar; abort/loss'tan sonra readback yapmaz. Bu yardımcı yalnız deneydir.
10 VM lifecycle/timeout/fallback testi geçmiştir.

Güvenli oyun adayı için panoya ek olarak: x297 job/ticket/visibility
canli callback, başlangıç Z/context/quality kimliği, x1112 render
sayacındaki beklenmedik değişiklik, context restored jenerasyonu kontrol
edilmeli; ölçüm geçersizse kalite/kayıt yazılmamalı. Asenkron default
framebuffer sunum sırasında temizlenebilir; farklı FBO'ya geçmek gerçek
kalibrasyon yükünü değiştirir. Poll zamanlaması ve eski readback toplamı
aynı ölçüm değildir. x1112 ilk karar dalı örneği (i=3, c=1, hedef60):
m=9 ms → basamak2; m=13 ms → basamak4. Sadece 4 ms zamanlayıcı aralığı
iki basamak farkı yaratabilir; karar sınırındaki ölçümler için tam
legacy ölçüm veya güvenilir GPU süre sorgusu zorunlu.

```bash
node tools/repo_excellence/perf_fence_probe_test.cjs
python3 tools/repo_excellence/perf_fence_probe.py \
 --chrome /path/to/chrome-headless-shell --out /tmp/fence.json
python3 tools/repo_excellence/perf_fence_decision.py /tmp/fence.json
```

Deney 256×256 gerçek WebGL2 fragment shader, 1 ve 6 çizim, aynı context
ve sırada A/B/A. Her çift 32×32 bölgenin 4096 RGBA byte'ı doğrudan
karşılaştırır; hash yalnız kolay kontrol. Default framebuffer
preserveDrawingBuffer=false/true ve kalıcı FBO ayrı ölçülür. A/B
eşitliği ile A/A tekrar eşitliği ayrı. Poll sırasında 1 ms interval
callback sayısı JS task responsiveness göstergesi, FPS değil.
Sahne sabit; test gerçek Kül Mahzeni render pipeline/kalite paritesi
değildir, fiziksel cihaz test edilmemiştir.

## Gerçek Chrome 151 / ANGLE SwiftShader sonucu: aday reddedildi

| preserve | Hedef | Draw | A sync ms | B fence+read ms | C sync ms | A/B piksel | A/A piksel | B timer |
|---|---|---:|---:|---:|---:|---|---|---:|
| false | Default | 1 | 14.3 | 76.8 | 11.9 | Hayır | Evet | 19 |
| false | Default | 6 | 55.5 | 40.6 | 25.8 | Hayır | Evet | 11 |
| false | FBO | 1 | 5.0 | 9.3 | 6.6 | Evet | Evet | 5 |
| false | FBO | 6 | 24.2 | 31.5 | 30.4 | Evet | Evet | 10 |
| true | Default | 1 | 6.7 | 11.3 | 5.5 | Evet | Evet | 6 |
| true | Default | 6 | 24.6 | 25.6 | 24.0 | Evet | Evet | 10 |
| true | FBO | 1 | 7.0 | 9.3 | 5.5 | Evet | Evet | 5 |
| true | FBO | 6 | 25.2 | 30.2 | 24.2 | Evet | Evet | 11 |

A/A 8/8, A/B 6/8 tam RGBA eşit. Default preserve=false iki
deneyinde de A ve C 4096/4096 sıfır olmayan byte (hash 1a7cfdc5),
B 0/4096 (hash 76efddc5); tüm GL hata sorguları 0. Doğal default
framebuffer, task yield ve sunum sonrası aynı okumayı korumuyor.
x03_engine.js:71,75 renderer kurulumunda preserveDrawingBuffer
ayarı verilmemiş (varsayılan false). x1112 px değerini kalite
kararında kullanmasa bile, bu deney aynı ölçüm/okuma davranışını
korumadığını kanıtladı. FBO veya preserve=true deneylerinde eşitlik,
oyunun gerçek varsayılan render pipeline'ının paritesi değildir.

Legacy sync okumada timer 0, fence sırasında 5–19 callback; son
readPixels .5–2.2 ms. 8/8 fence hazırlandı, poll sayısı 9–21;
tamamlanma gözlem aralığı yaklaşık 4.0–4.3 ms. Bu, JS ana
iş parçacığına kontrol dönmesine yardımcı oldu, ancak toplam
süre ve ölçüm karşılaştırmaları güvenilir hız artışı vermedi.
İki gerçek context loss denemesinde poll sırasında abort, kayıptan
önce olmayan işlemde abort, restore=true; 2/2. Fixture'daki
korumalı framebuffer kontrolleri dışında oyun bağlamı değiştirilmedi.

x1112 ilk karar dalı (ölçülen süre ve CPU submit ile 30/60 hedef ve
3 seçili başlangıç basamağı) toplam 48 karşılaştırma: sync A/A aynı
24, async A/B aynı 14, fence alt/üst sınırında karar belirsiz 27.
A/A bile süre değişkenliğinden farklı karar üretiyor; tam kalibrasyon
veya gerçek oyun kalitesi paritesi **kanıtlanmadı**. Doku tier /
görsel kalite kararı dahil gerçek oyuna uygulanacak aday yok.

Sonraki güvenilir araştırma, desteklenen donanımda
EXT_disjoint_timer_query_webgl2 ile ayrıştırılmış GPU süre ölçümü
ve CPU bütçesi; Safari/WebKit uzantı yoksa legacy ölçüm. Uzantı
güvenilmez/disjoint/eski ise kaliteye dokunma; yeni ölçümün x1112
ile aynı kararları verdiği ayrı doğal oyun A/B ve gerçek cihaz
testinde doğrulanmadan entegre etme. x698 context temizliğine ve
x1112 mevcut readPixels'a dokunulmadı. Fiziksel FPS sonucu yok.
