# Host kare teşhisi (offline demo)

Bu araç yalnız yerelde hazırlanmış iki demo paketiyle çalışır. Oyun motorunun `renderer.render` gönderim aralıkları ve tarayıcının `requestAnimationFrame` aralıkları ayrı raporlanır. Bir oyun çizimindeki birden fazla render geçişi tek gönderim sayılır. Bu tarayıcı/host testi gerçek telefon veya GPU sunum FPS'ini ölçmez.

1. Aynı yerel temel demo kopyasıyla A/A: `KM_CHROME=/path/chrome python3 tools/perf_compare60.py ./before ./before --pairs 3 --output aa.json`.
2. A/B: `KM_CHROME=/path/chrome python3 tools/perf_compare60.py ./before ./after --pairs 3 --expected-after-function YOUR_CHANGED_FUNCTION --output ab.json`.
3. Karar: `python3 tools/perf_gate.py ab.json --aa aa.json`. Önce aynı build ve karşılaştırılabilir ilk mahzen/60 ek düşman, sonra gönderim süreleri değerlendirilir. Ayrı tarayıcı geri çağrıları tanı içindir ve eski callback-only rapor geçmez.

Kapalı betaya özgü bir değişikliği doğrudan üretimden indirerek veya oturum atlayarak ölçmeyin. Yetkili kaynaklardan ayrıca yerelde derlenen, ilgili değişikliği taşıdığı doğrulanmış oyun fixtürü olmadan beta performansı iddia edilmez. Açık demoda bulunmayan işlev, kimlik kontrolünde aday demosunu reddettirir. 

Yerel mekanik testler: `python3 -m unittest discover -s tools -p test_perf_gate.py` ve `node tools/test_perf_render_probe.cjs`. İkincisi 120 Hz callback ile 60 Hz gönderimi ayırır; oyun veya fiziksel cihaz koşusu değildir.

## 15 Aralık 14:46 TRT, ilk çevrimdışı deneme

Açık demo `91efda1`, Chromium 158 / SwiftShader, Kül Şövalyesi, Mahzen 1, 55 tohumu. İlk denemede aynı HTML ve tohum, yükleme sonrası zamanlayıcıda çalışan üretim adımları nedeniyle farklı kat geometrisi ve 34/37 yerli düşman üretti. Yerel fixtürde asıl üretim geri çağrısı içinde tohum verildikten sonra bir kısa A/A çifti aynı 83×83 katı, 36 yerli + 60 ek düşmanı, başlangıç parmak izini ve 425 medyan çizim çağrısını üretti. Oyun gönderim örnekleri yalnız 26/27; yerel varlık paketi tam değil. Karar **INCONCLUSIVE**. Bu bir FPS artışı, tam A/A veya kapalı beta ölçümü değil.

Yeni kontrol varlık dizisini de parmak izine katar ve isteğe konu olup paketlenmemiş bir yerel varlık varsa karşılaştırmayı reddeder. Bu yalnız yerel test enjeksiyonudur; yayın ve oyun giriş/erişim kodu değişmez.

## Soğuk başlangıç tanısı ve A/A kapısı

- Yalnız karşılaştırılabilirlik: `python3 tools/perf_gate.py aa.json --same-build`. Üç eş, aynı HTML/varlık karması ve eş başına iki tarafta en az 300 oyun çizim aralığı gerekir. A/A, A/B ile aynı ayarlanmış pencereyi ve yükleme yolunu kullanır. Aynı iki paket A/B olarak geçemez.
- Yavaş laboratuvar ortamında her deneme için eşit bir pencere seçin (ör. her iki koşuda da `--duration-ms 90000`). Ayrı prova, `--missing-assets-log missing.jsonl` bayrağıyla istenip yerel pakette olmayan varlık yollarını bildirir; araç ağdan dosya çekmez.
- `--profile-warmup` ayrı tanı koşusudur. Kasabada ve mahzende `renderer.compile` ve açık `initTexture` çağrılarının sayısını ve senkron CPU süresini kaydeder; GPU işi, bütün doku yüklemeleri veya fiziksel telefonda görüntülenen kareler diye okunmaz. Araç çıktısı karşılaştırma kapısına kabul edilmez.
- Eksik varlıklarla yapılan kısa 15:12 TRT tanısında yazılım çizicide kasabanın tek bir shader hazırlığı iki koşuda da yaklaşık 1 saniye sürdü; mahzen çizim örnekleri az ve sahne parmak izleri farklıydı. Bu bulgu ön ısıtmayı araştırmak içindir, FPS karşılaştırması değildir. Üretim ayarına dokunulmadı.
