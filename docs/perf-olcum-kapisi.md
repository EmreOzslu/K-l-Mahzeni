# Host kare teşhisi (offline demo)

Bu araç yalnız yerelde hazırlanmış iki demo paketiyle çalışır. Oyun motorunun `renderer.render` gönderim aralıkları ve tarayıcının `requestAnimationFrame` aralıkları ayrı raporlanır. Bir oyun çizimindeki birden fazla render geçişi tek gönderim sayılır. Bu tarayıcı/host testi gerçek telefon veya GPU sunum FPS'ini ölçmez.

1. Aynı yerel temel demo kopyasıyla A/A: `KM_CHROME=/path/chrome python3 tools/perf_compare60.py ./before ./before --pairs 3 --output aa.json`.
2. A/B: `KM_CHROME=/path/chrome python3 tools/perf_compare60.py ./before ./after --pairs 3 --expected-after-function YOUR_CHANGED_FUNCTION --output ab.json`.
3. Karar: `python3 tools/perf_gate.py ab.json --aa aa.json`. Önce aynı build ve karşılaştırılabilir ilk mahzen/60 ek düşman, sonra gönderim süreleri değerlendirilir. Ayrı tarayıcı geri çağrıları tanı içindir ve eski callback-only rapor geçmez.

Kapalı betaya özgü bir değişikliği doğrudan üretimden indirerek veya oturum atlayarak ölçmeyin. Yetkili kaynaklardan ayrıca yerelde derlenen, ilgili değişikliği taşıdığı doğrulanmış oyun fixtürü olmadan beta performansı iddia edilmez. Açık demoda bulunmayan işlev, kimlik kontrolünde aday demosunu reddettirir. 

Yerel mekanik testler: `python3 -m unittest discover -s tools -p test_perf_gate.py` ve `node tools/test_perf_render_probe.cjs`. İkincisi 120 Hz callback ile 60 Hz gönderimi ayırır; oyun veya fiziksel cihaz koşusu değildir.
