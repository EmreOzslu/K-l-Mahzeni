# Açık araçlar: kabul sırası

Başlangıç: `158581cb`. Bu dal test ve ölçüm araçlarıdır. Oyuncu paketini, HUD koordinatlarını ve kayıtları değiştirmez.

## 1. Mobil Playwright
`python3 tools/qa_mobile_first.py --chromium /tam/yol/chromium`
Playwright ve uyumlu Chromium gerektirir. Yerel, seri koşar; canlı hesap yok.
851×393 Chromium'da üç kontrol geçti: ilk mahzen / kasabaya dönünce korunan sandık / ikinci kata dokunarak geçiş; web ve Android köprü benzetiminde etkileşim-dash dokunma ayrımı; dört web/APK benzetiminde çanta filtreleri. İlk kat senaryosu kurulum için oyunun iç durumunu hazırlar; doğal ilk beş dakika ve fiziksel cihaz testi değildir.
İlk kat testi artık eski haritanın mutlak x konumunu değil, giriş odasının içinde ve geçilebilir hücrede başlamayı denetler.

## 2. axe-core
4.14.1 ile Türkçe çanta paneli: iki görünür düğmede erişilebilir ad uyuşmazlığı (data-upo, data-upk). Deneysel düzeltme, dekoratif okları yardımcı teknolojiden gizleyip basılı durumu bildirince aynı taramada 2 → 0. İkinci koşu: Türkçe 2 → 0, İngilizce 1 → 0; dokununca aria-pressed değişiyor. Yerel üretim derlemesi ve index doğrulaması geçti. Bu dalda oyun değişikliği yok. Ayarlar taraması tamamlanmadı.

## 3. GLB / Meshopt
Khronos Validator: üç karakter/zırh örneğinde 0 yapısal hata. glTF Transform 4.5.1'in normal meshopt işlemi görsel iskeleti parçalara ayırdığı için reddedildi. Mevcut Meshopt çözücüsüyle ayrı bufferView denemesi özgün veri baytlarını korudu; tek iskelet değişmedi.

| Örnek | Orijinal GLB (B) | Kayıpsız aday (B) | Yerel gzip kazancı |
|---|---:|---:|---:|
| Şövalye | 5.794.064 | 4.351.712 | %2,7 |
| Cadı | 3.147.832 | 2.439.352 | %1,4 |
| Kıyamet zırhı | 197.896 | 123.308 | %31,8 |

Duvar zaten Meshopt; yeniden kodlama 15.316 → 15.988 B, reddedildi. Ham küçülme, ağ veya FPS kazanımı değildir. Kıyamet zırhında depodaki r147 GLTFLoader ve Meshopt çözücüsüyle sekiz farklı kemik pozu, kamera yönü ve ışık koşulunda görüntü piksel piksel aynı. Her iki dosyada aynı iki SkinnedMesh ve 53 kemik; Validator hata sayısı 0. Bu, gerçek tarayıcıda kontrollü sahne testidir; oyunun yerel gear_binding_web.py denemesinde aday GLB ile Şövalye ve Cadı, hem dokunmatik hem masaüstü profilde kuşanma, görünüm bağlama ve pelerin durum testlerini hatasız geçti. Fiziksel Android bellek/yükleme denemesi sonraki kapıdır. Mobilde daha küçük dosya için açılış sorunu veya performans kaybı kabul edilmez. KTX2 için yükleyici/cihaz desteği ayrı doğrulanır.

## 4. Perfetto
Android cihazda, sahip kullanıcı izin verdikten sonra, [resmî yöntemle](https://perfetto.dev/docs/quickstart/android-tracing) yerel kayıt al. Boş koridor ve kalabalık dövüşte aynı cihaz ve ayarlar, 30 saniye. p95/p99 ve 33 ms üstü kareleri karşılaştır. Kayıt paylaşımı gerekmez. Fiziksel kayıt bu çalışma sırasında alınmadı.

## 5. Sonraki kabul kapıları
Spector.js: render çağrısı ve saydam geçiş, yerel bir sahne. fast-check@4.3.0: boss kapısında 1.200 sabit tohumlu vaka ve 16 mevcut senaryo geçti (09e8f4a). Kapı açılması, yerinden oynatmama, mükâfat/portal üretmeme ve tekrar kapanmama denetlendi. Kayıt sıralaması: iki yerel sekme simülasyonunda 128 eşzamanlı yazma/eski tekrar ve 32 silme sonrası yeniden yazma vakası geçti; canlı hesaba yazma yok. Sıradaki ölçüm Spector/WebGL. Rig aktarımı ve Yuka: mevcut hareket/AI davranışı korunarak küçük deney. Recast, BVH ve Rapier: mevcut araçların yetmediği ölçülürse prototip. İkon/atlas, materyal ve ses: mevcut sanat dili ve dosya lisansı doğrulanır, kısıtlı ham ses public repoya eklenmez. Cloudflare yerel testleri önce gelir; Colyseus/Nakama, mevcut Brorest altyapısının eşdeğeri olmadan onun yerine konmaz.
