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

## 5. WebGL: çağrı ve geçiş izi
Yerel tezgâh: `python3 tools/perf101/webgl_profile.py --chromium /tam/yol/chromium`. Playwright ve derlenmiş oyun gerekir. Geçici profil, dış ağ ve servis çalışanı kapalı; yerel dosyalar sadece oyun derlemesi ve varlıklardan okunur. Çıktı JSON satırlarıdır.

Mahzen 1, tohum 101; 851×393, DPR 1, Chromium/SwiftShader. Tezgâh oyun döngüsünü durdurur, başlangıç bölgesini hazırlar ve ikinci örneğe 40 yapay rakip ekler. 43 / 83 bölgedeki rakip sayısıdır, tamamı kamera içinde değildir. Her hücre bir kare örneği; sahne dekorasyonu oturumda birkaç çağrı oynatabilir.

| Profil | Giriş çizimleri | +40 rakip | Karışım açık çizimler, giriş → kalabalık | Çizim hedefine geçiş |
| --- | ---: | ---: | ---: | ---: |
| Düşük | 215 | 584 | 14 → 19 | 2 |
| Orta | 239 | 623 | 17 → 23 | 25 |

İsteğe bağlı [Spector.js](https://github.com/BabylonJS/Spector.js) 0.9.30 yerel paketi `--spector /tam/yol/spector.bundle.js` ile kullanılır; projeye bağımlılık eklenmez. Düşük profilde giriş ve kalabalık çekimlerinde **aynı kare** çekiminde yerel sayaçla 217 ve 606 çizimde birebir uyuştu. Ayrı çekimler olduğu için tablodaki sayılarla birebir aynı olmaları beklenmez. Spector izlerken ek GL durum okumaları yaptığı için hedef geçişleri sadece Spector kapalıyken ölçüldü.

Dört örnekte yerel varlık isteği hatası ve JavaScript sayfa hatası yoktu. Orta kalitede ana sahne dışındaki ara hedeflere her iki örnekte de 13 çizim var. Bu akışta `renderer.info.render.calls` yalnız son geçişi (1) gösterdi; tam kare hesabı için WebGL çağrılarını say. Kalabalıkta ek çağrıların büyük çoğunluğu karışım kapalıyken geliyor. İlk optimizasyon deneyi düşman modeli çizimlerinin gruplanması olmalı; çağrı sayısı, shader maliyetini veya saydam katmanların piksel yükünü tek başına göstermez. FPS ve gerçek GPU süresi **ölçülmedi**. Bu dalda oyun ve varsayılan kalite değişmedi.

## 6. KTX2: doku pilotu
[Khronos KTX-Software 4.4.2](https://github.com/KhronosGroup/KTX-Software/releases/tag/v4.4.2) ve ayrı [Three.js r147 yükleyici](https://github.com/mrdoob/three.js/blob/r147/examples/jsm/loaders/KTX2Loader.js) ile taş zemin (renk, normal, pürüzlülük), deri ve saydam efekt örneği denendi. Renk sRGB, normal/pürüzlülük lineer. Kodlar: ETC1S Q255/C2 ve UASTC Q2 + Zstd 18. Beş WebP toplamı 445.552 bayt.

| Aday | Üst seviye toplam | Alt seviye zinciriyle toplam |
| --- | ---: | ---: |
| ETC1S | 510.475 B | 673.269 B |
| UASTC | 2.122.086 B | 2.900.596 B |

20 aday KTX doğrulamasından geçti. Chromium/SwiftShader’da r147, alt seviyeleri olan 10 dosyayı yükleyip çizdi; WebGL hatası yok. Bu, oyuna bağlı bütün bir sahne testi değil: aynı boyutta bir düzleme çizim, en üst seviye RGBA karşılaştırması yapıldı. Düzlem çizimindeki 8 bit RGB RMS hatası ETC1S için 1,43–6,77, UASTC için 0,34–3,00. Saydam örneğin alfa RMS hatası 1,90 / 1,10. CPU çözümlemesinde normal yönünün p95 hatası 10,57° / 4,70°. Görüntüler birebir değil. WebP çalışma anında alt seviyeler üretebildiği için yükleme boyutu ile GPU belleği aynı metrik değildir.

**Karar:** Bu beş dokuyu topluca dönüştürme. En küçük zincir bile dosya boyutunu yaklaşık %51 artırdı. Zincirsiz ETC1S, normal ve saydam örnekte dosya avantajı sağladı ama normal yönleri ve alfa değişti. Uygulamayı değiştirmedik. Ancak gerçek bir cihazda doku belleği baskısı ölçülürse, tek sahnede GPU belleği ve görüntü karşılaştırmasıyla yeniden değerlendir. Fiziksel FPS/bellek ölçülmedi. Aday dosyalar depoya eklenmedi.

Tekrar: `python3 tools/perf101/ktx_pilot.py --toktx /yol/toktx --ktx /yol/ktx --out /tmp/yeni-ktx-denemesi`. Python Pillow ve NumPy gerekir; çıktı yalnız yeni geçici dizine yazılır.

## 7. Sonraki kabul kapıları
fast-check@4.3.0: boss kapısında 1.200 sabit tohumlu vaka ve 16 mevcut senaryo geçti (09e8f4a). Kapı açılması, yerinden oynatmama, mükâfat/portal üretmeme ve tekrar kapanmama denetlendi. Kayıt sıralaması: iki yerel sekme simülasyonunda 128 eşzamanlı yazma/eski tekrar ve 32 silme sonrası yeniden yazma vakası geçti; canlı hesaba yazma yok. KTX2 toplu değişim adayı reddedildi; sırada mocap/rig. Rig aktarımı ve Yuka: mevcut hareket/AI davranışı korunarak küçük deney. Recast, BVH ve Rapier: mevcut araçların yetmediği ölçülürse prototip. İkon/atlas, materyal ve ses: mevcut sanat dili ve dosya lisansı doğrulanır, kısıtlı ham ses public repoya eklenmez. Cloudflare yerel testleri önce gelir; Colyseus/Nakama, mevcut Brorest altyapısının eşdeğeri olmadan onun yerine konmaz.

## Mocap 455 · gerçek karakter ağıyla yerel regresyon

`node tools/perf101/mocap_skin455.cjs` · Three.js r147, mevcut GLB'ler ve mevcut beceri katmanı; yeni varlık veya bağımlılık yok. [Three.js r147 deri ağı](https://github.com/mrdoob/three.js/blob/r147/src/objects/SkinnedMesh.js) ve [Mesh2Motion CC0 varlık lisansı](https://github.com/Mesh2Motion/mesh2motion-app/blob/main/LICENSE-CC0.MD).

- İki 53 eklemli gerçek model, 27 beceri eşlemesi ve 17 sınıfa özgü klip kaydı (16 ayrı kaynak hareket), 119 poz. Kök ve dokuz alt gövde kemiği matrisi ile klip başlangıç/bitiş pozları birebir korundu.
- 11.173 bot tepe noktası ve 2.169 örnek gövde noktası ölçüldü. Cadı bot sapması sıfır; Şövalye’de en çok 0,000829 sahne birimi (bir manşet noktasında %0,732 omurga ağırlığı).
- **Kabul:** Saf regresyon testi. Oyun içi tetik, görsel tarayıcı kabulü, çarpışma ve fiziksel FPS bu testin kapsamı değil. Yeni mocap kaynağı üretime eklenmedi.

## Kare ölçümü 632 · çizim sayacı izolasyonu

111d556 ile aynı kaynakta, yükleme örtüsü altında döngü dışı bir çizim + çizimsiz iki RAF, ilk oyun karesine sayılabiliyordu. İzole 2 çizim senaryosunda eski ölçüm 3 çizim ve p95 32 ms, yeni ölçüm 2 çizim ve p95 16 ms kaydetti. **Bu yalnız ölçüm doğruluğudur, FPS artışı değildir.** Her döngü CPU ve çizildi sayaçlarını sıfırdan başlatır; GPU zamanlayıcısı, kalite ayarları ve oyun kuralları değişmedi.

`node tools/perf101/kare632_isolation.cjs` · Fiziksel cihaz: Ayarlar → Ölçüm rotası → Koş → Kopyala. Bu mevcut sabit beklemeli rota kale/Mahzen 2/kalabalık savaş örneği verir; soğuk bölge girişi ayrı ve hazır olma koşuluyla ölçülmelidir.

## Oyun içinde mocap · iki sınıf, üç mod

`python3 tools/perf101/mocap_skill_web.py <derlenmiş oyun dizini> <Chrome headless shell>` · Python Playwright 1.62.0, Chromium/SwiftShader. Test tabanı: `111d556` ana dal derlemesi. Ağ ve web soketleri izolasyonda; yerel Mahzen 1 test durumu ve gerçek oyun klavye/beceri/çizim yolu. Oyun döngüsünün zaman filtrelemesi test tarafından yönetilir; doğal tam oynanış veya telefon testi değildir.

| Beceri | 588 / 455 / kapalı | Eşit kalan oyun sonuçları |
| --- | --- | --- |
| Şövalye · Ezici Darbe | 588:s_s_ezici_0 / ezici / yok | 16 Öfke, 0,62 s, 84 kalan |
| Cadı · Ateş Topu | 588:s_c_atestopu_0 / firlat / yok | 9 mana, 0,483 s, 66,124 kalan |

6/6 senaryoda tek kabul edilen beceri, vaka başına 21 WebGL çizimi (126 toplam). Aktif animasyonda 13 eklem ve sıfırdan büyük poz değişimi; kapalı kontrolde mocap çizimi yok. Klip sonlandı, JavaScript veya shader hatası yok. Beceri maliyeti, süre, cooldown ve kalan kaynak animasyon profilini değiştirmekle değişmedi. Fiziksel mobil performans ve canlı yayın teyidi kapsam dışı.

## 17 Aralık 21.45 · Dokunmatik kabul ve Yuka yol denemesi

- **Mocap:** Mevcut tarayıcı testine `--touch-only` ve `--keyboard-only` seçenekleri eklendi. 851×393 mobil Chromium emülasyonunda gerçek HUD Ateş Topu düğmesine dokunma, tek beceri ve 7 mocap örneği üretti; maliyet 9 mana, süre 0,483 s. Bağımsız klavye ve dokunma koşuları toplam **7/7**, 147 WebGL çizimi. Fiziksel cihaz ve tam kullanıcı yolu değil.
- **Yuka (reddedilen bağımlılık):** [AStar uygulaması](https://github.com/Mugen87/yuka/blob/10591304811222d6856020d5de129b39ef43b58d/src/graph/search/AStar.js) · [MIT](https://github.com/Mugen87/yuka/blob/10591304811222d6856020d5de129b39ef43b58d/LICENSE). 41×37 sentetik harita, 1.119 yürünebilir düğüm, 1.048 başlangıç, eşit rota maliyeti. 60 düşmanda mevcut paylaşılan alanın p50’si 0,031 ms, Yuka ile düşman başına aramanın p50’si 4,38 ms; yerel Node denemesi, FPS veya tüm algoritmalar için genelleme değil. İki yöntem aynı en kısa uzunlukları üretti.
- **Somut iyileştirme adayı:** Mevcut yön seçici 1.048 başlangıcın 76’sında engelli köşeye çapraz adım önerdi. Yerel sınır/köşe kontrolü prototipi 1.048/1.048 geçerli en kısa adım verdi. Çarpışma bugün duvardan geçirmiyor; gerçek mahzende takılma etkisi ve yama ayrı doğrulanacak. Kilitli oyun kaynağına, canlıya ve yeni bağımlılıklara dokunulmadı.

## 17 Aralık 22.15 · Gerçek mahzenlerde köşe kontrolü (reddedildi)

Ana dal `111d556` derlemesi, Chromium/Playwright. Mahzen 1, 2, 4; her katta beş gerçek oda merkezi. **16.510** erişilebilir başlangıç/yön kararından **538** geçersiz çapraz adım önerisi, basit köşe kontrolüyle sıfır. Gerçek düşman konumu bulunan hücrelerde, merkezden denenen 227 kararın 10’u köşe hatalıydı. Duvar geçme tespit edilmedi; yön önerisi çarpışmadan ayrıdır.

| Mahzen | Geçersiz adım önce → aday | 8 saniyede varış | Sıfır ilerlemeli takip karesi |
| --- | --- | --- | --- |
| 1 · 101 | 177/6.803 → 0 | 34/60 → 34/60 | 477 → 0 |
| 2 · 202 | 139/4.946 → 0 | 28/60 → 26/60 | 249 → 256 |
| 4 · 303 | 222/4.761 → 0 | 16/60 → 17/60 | 564 → 606 |
| Toplam | 538/16.510 → 0 | 78/180 → 77/180 | 1.290 → 862 |

Sentetik başlangıç konumları geçersiz karar üreten örneklerden seçildi (kat başına 60, akış uzunluğu en çok 22). Mevcut `losClear/chase/moveEnt` yürütüldü; sabit 60 adım/saniye. Durma ölçütü: hedefe 0,65 birimden uzakken bir takip adımında 1e-8 birimden az hareket. **Tam savaş, genel oyuncu oranı veya fiziksel FPS ölçümü değil.** Kat 2’de iki varış kaybedildiği için toplam durma düzelmesi adayın kabulü sayılmadı. Yuka kütüphanesi de eklenmedi. Bir sonraki aday, yaratık yarıçapına göre geçilebilir ara nokta seçimi: aynı örneklerde hiçbir katta varış kaybı olmadan yeniden dene.

`python3 tools/perf101/yuka_world_web.py <111d556-derlenmiş-oyun-dizini> <chromium>` · `index.html` SHA-256: `e3c21202af0e9862d1497b4ccd0e591fb5ab5a43c603f015bc6c5514b0027439`. Kod, oyun döngüsünü ve ağ isteklerini ayıran yerel tarayıcı testidir; oyun kodu değişmedi.

## 17 Aralık 22.45 · Eşya atlası: kayıpsız WebP adayı

`111d556` ana dalındaki 548/550/552/554/556 kayıtları: 15 gerçek PNG’nin tamamı açık demo ve kapalı beta varlık listelerinde. 1.235 tanımlı hücre sayfa sınırları içinde, boş olmayan alfa ve saydam kenar payına sahip. Bu sayı benzersiz eşya sayısı değildir; 548’de 560 kesitin 554’ü farklı, 556’da 400’ün tamamı farklı. 556’da dört PNG için manifestteki bayt sayısı artık gerçek dosyayla eşleşmiyor; koordinat ve sayfa ölçüleri doğru. `painted554_web.py` sağlam sayfa ve seçili sayfa 404 senaryosunda geçti. 556’nın iki eski VM testi eksik `KMLOOK531` fikstürü nedeniyle başarısız; bunu canlı oyun hatası olarak sayma.

`python3 tools/perf101/atlas_lossless2245.py <111d556-kaynak-dizini> --encode` · Pillow 13.0.0 / libwebp 1.6.0. 15/15 PNG ve WebP çözülmüş RGBA baytları aynı. Toplam dosya **5.203.992 → 3.956.374 B** (yaklaşık %24 daha küçük). Açılmış RGBA alanı **21.504.000 B** olarak aynı. Bu, dosya aktarımı adayıdır; FPS, bellek veya gerçek yükleme süresi kazanımı ölçülmedi. Audit yalnız repodaki mevcut dosyaları okur, WebP adayını RAM’de üretir, yeni oyun dosyası veya üçüncü taraf sanat eklemez.

**Karar:** Testi al, format değişimini beklet. 554/556 ağ hatasını tekrar deniyor; 548/550/552 için aynı güvence yok. Önce gerçek CSS görünümü ve hata durumları, ardından demo/beta allowlist değişiklikleri ile mevcut ikon yolunu birlikte doğrula. Hiçbir atlas, ekipman seçimi veya canlı yayın değiştirilmedi.

**Açık demo farkı:** `111d556` paketleyicisi `demo/index.html` kullanıyor. Kaynak `index.html` ve APK’daki 556 `retryAt.set(row.page,…)` satırı ayrı demo HTML’inde ve canlı açık web yanıtında yok; aynı `painterly-400-00.png` yolu üçünde de var. Bu, eski demo yükleyicisinin farkıdır; PNG’nin eksik olduğunu göstermez. Önce aynı geçici ağ hatasını açık demo ve tam sürümde yan yana çalıştırarak oynanış etkisini ölç. Eski VM fikstürlerinde `KMLOOK531`, `ARMOR539`, `KMHELM540` yerel stub ile sağlanınca dört atlas retry testi geçti; oyun kodu değiştirilmedi.

**Ek kabul bulgusu:** Pillow ile çözülen ham RGBA baytları eşit olsa da Chromium 151 Canvas kompozit piksel karşılaştırması birebir eşleşmedi. WebP bu nedenle görsel eşdeğerlik kapısını geçmedi; oyuna bağlanmadı. Tarayıcı farkının alfa/renk dağılımı, gerçek çanta görünümü ve hedef cihaz ayrıca ölçülecek.

## 18 Aralık 00.15 · Ses kaynakları ve paket ayrımı

`111d556` kaynak ağacında `python3 tools/lisans.py --kati`: 1.338 varlıktan 1.088 eşleşme, 250 eksik eşleme (çıkış 1). Bu bir belge eşleme testi, hukuki hüküm değil: 23 eski savaş sesi örneğin ayrı kaynak sayfasında kayıtlı. Toplu lisans etiketi eklenmedi.

Aynı kaynakla yerelde hazırlanmış açık demo ve kapalı beta paketlerinin ikisinde de ash580, heavy589 ve live583 dosyaları var, bu alt paketlerin CREDITS.md dosyaları yok. Kaynak depoda bu notlar mevcut; sfx12 notu iki pakette de taşınıyor. Var olan notlar paket listesine eklenmeden önce bu fark dar bir paket testiyle izlenebilir. Yeni üçüncü taraf kayıt alınmadı.

[Mevcut telif envanterindeki](telif/TELIF.md) iki eski Suno parçası, boss_music.mp3 ve dungeon_music.mp3, **açık demo paketinde yok, kapalı beta paketinde var**. Üretim hesabının plan kaydı bu denetimde doğrulanmadı. Varsayılan katmanlı müzik ayrı bir prosedürel pakettir. Ticari yayın öncesi eski iki parçanın kullanım belgesi bulunmalı veya dosyalar ticari paketten çıkarılmalı. Bu kontrol canlı dağıtım veya hangi ayarda neyin çaldığına ilişkin yeni bir iddia değildir.

## 18 Aralık 01.15 · Brorest yerel kabulü

`111d556` kaynak ve mevcut yerel beta paketiyle 15 Brorest çevrimiçi durum, 18 çevrimiçi eşleme, 10 kayıt izolasyonu, 8 geri yükleme testi geçti; otomatik kaydın çakışma ve silme koruması ile yerel parti oylaması da geçti. Kaynak HTML parti testine açık yol olarak verildi; geçici /tmp varsayılan girdisi kullanılmadı.

P041 testinde yerel paket zaten yama taşıdığı için önceki geliştirme betiğinin yamayı yeniden uygulaması doğru girdi değildi. Betiğin sadece yeniden yama adımı yerel kopyada kaldırılıp paket içindeki fonksiyonlar doğrudan çalıştırıldı: Şövalye → Cadı ve Cadı → Şövalye yönleri, 120 ms sıra değişimi/tekrar/kayıp, normal dash ile geri taklanın ayrımı **2/2** geçti. Bunlar sentetik taşıma ve yerel testtir; canlı iki oyuncu testi, fiziksel FPS veya gerçek gecikme ölçümü değil. Colyseus/Nakama eklenmedi.

## 18 Aralık 03.45 · Güncel sürümde gerçek yerel WebSocket taşıması

Canlı yapı numarası 920c207 doğrulandı. Aynı kaynaktan üretilmiş korumalı HTML ve mevcut Playwright WebSocket taşımasıyla Descent kabul paketi **26/26**, atlanan yok. Önceki sentetik taşıma notundan farklı olarak iki WebSocket gerçekten localhost üzerinde açıldı; giriş ve mahzen, sıra dışı HP, tekrarlı hasar mesajı, doğrulanmış ölüm ve yeniden bağlanma aynı yerel testte çalıştı. Sahte Worker bağı ve test oyuncu durumları kullanıldı. Bu, canlı iki oyuncu, fiziksel cihaz veya gerçek ağ gecikmesi ölçümü değil. Yeni bağımlılık eklenmedi.

## 18 Aralık 04.15 · Vuruş sınırı: dört şekil

920c207 kaynak HTML ve aynı kaynaktan korumalı HTML üzerinde daire, halka, koni ve çizgi modelleri, beş farklı yön ve 131.220 merkez örneğiyle karşılaştırıldı. Yerel ve korumalı hasar sorgusu ile hesaplanan uyarı sınırı örneklenen noktalarda aynı sonucu verdi. Bu matematiksel eşleşmedir; poligon rasteri, ekran kontrastı, sesli/sessiz algılama veya fiziksel cihaz FPS'si hakkında sonuç vermez. Yeni bağımlılık ve oyun dosyası değişikliği yok.

## 18 Aralık 05.15 · Android varlıkları ve kaynak notu eşliği

Yayımlanmış `920c207` APK ve AAB içindeki oyun varlıkları (sırasıyla `assets/assets/` ve `base/assets/assets/`) yol ve açılmış dosya baytlarıyla karşılaştırıldı: **1.384/1.384 eşit**, tek pakette kalan dosya yok. Ash580, Heavy589, Live583 ve SFX12 kaynak notları iki pakette de var ve eş. Bu sonuç daha önceki web paketlerindeki not farkını giderilmiş saymaz; seslerin ticari haklarını veya cihaz performansını da doğrulamaz. Yeni ses, görsel veya bağımlılık eklenmedi.

## 18 Aralık 05.45 · Android eski müzik kontrolü

Yayımlanmış `920c207` APK ve AAB’de `boss_music.mp3` (1.717.132 B) ve `dungeon_music.mp3` (1.665.902 B) mevcut; iki pakette de baytları aynı. Bu dosyalar depodaki eski Suno kayıtlarıdır; ticari kullanıma ilişkin belge doğrulanmadı. Dosyanın pakette yer alması, hangi ayarda çalacağını göstermez. Mevcut sürüm değiştirilmedi. Ticari yayın paketinin kabul şartı: iki dosya için kullanım belgesi ya da iki dosyanın da dağıtım girdilerinden çıkarıldığını gösteren arşiv denetimi.

## 18 Aralık 06.15 · Satış öncesi iki parça için tanımlayıcılar

Arşivden salt okunur ffprobe kontrolü: parça süreleri 199,656 s (`boss_music.mp3`, SHA-256 `0ac356f85f86605278ce251af85fe9756271738e60bbb1f1a9471c3f2db60427`) ve 178,008 s (`dungeon_music.mp3`, SHA-256 `a8facca90392e47e7246c4625bbb248cba30c9f12336147dd557458d8885a6b6`). İkisi de 48 kHz stereo MP3; APK oyun HTML’i iki dosyaya doğrudan atıf taşıyor. Karmalar belgeyi veya ilerideki ikame dosyasını eşleştirmek içindir, lisans ya da çalma testi değildir. Dosya, müzik ayarı veya yayın değiştirilmedi.

## 18 Aralık 06.45 · Model sıkıştırma hedefi

`920c207` Android arşivinde 1.384 oyun dosyasının 1.384 ayrı SHA-256 değeri var; birebir yinelenen varlık yok. Büyük sekiz kahraman GLB’si 29.661.476 B; gömülü WebP doku aralıkları 13.387.232 B (%45). Sekizinin GLB JSON’u da `EXT_texture_webp` gösteriyor. Mevcut dokuları sırf WebP’ye çevirmek ya da tam kopya silmek burada kazanç vaat etmiyor. Sırada Şövalye ve Cadı’nın geometri/animasyon aralıklarını ayırıp tek modelde açılış, rig pozu ve boyutla A/B ölçmek var. Bu turda oyun varlığı veya bağımlılık değiştirilmedi.

## 18 Aralık 07.15 · Kahraman geometrisinde kayıpsız sıkıştırma deneyi

Şövalye ve Cadı GLB’lerinde yalnız geometri ve iskelet baytlarını ayrı topladım. Dokulara dokunmadan Zstandard -8 denemesinde Şövalye 3.130.892 → 1.496.267 B, Cadı 1.671.568 → 877.200 B. Açılmış parçalar kaynakla bayt bayt aynı; iki GLB’nin içinde animasyon aralığı yok. Bu, paketli GLB değişikliği değil, ham alt aralık deneyi. Üretim yükleyicisine kod eklemedim. Tarayıcı açılış süresi, bellek ve çalışan rig A/B değerlendirilmeden kabul yok.

## 19 Aralık 02.15 · Tam GLB ve rig için kayıpsız karşılaştırma

`python3 tools/perf101/hero_codecs.py` · Python gzip-6 ve sistem Zstandard -8, iki gerçek GLB'nin tamamı:

| Model | Ham | gzip-6 | Zstandard -8 |
| --- | ---: | ---: | ---: |
| Şövalye | 5.794.064 B | 4.095.471 B | 4.152.269 B |
| Cadı | 3.147.832 B | 2.310.981 B | 2.364.061 B |

Her iki biçim de baytları eşit döndürdü. Yeniden açılan iki GLB'nin Three.js r147 kaynak rig testindeki poz ve deri ağı sonuçları aynıydı. Önceki sadece-geometri deneyi, tam dosyada yeni çözücü gerektiğini göstermiyor: burada gzip toplam 109.878 B daha küçük. **Karar:** Test aracı kabul; yeni çözücü, yeniden paketleme ve ek bağımlılık reddedildi. Ağ, fiziksel cihaz ve tarayıcı bellek/p95 ölçülmedi. Sonraki karar, gerçek soğuk yüklemede öncelikli GLB isteğinin ağ ve parse süresini ayırmak.

## 19 Aralık 02.45 · HTTP aktarımı ile GLB ayrıştırmasını ayrı ölç

`PLAYWRIGHT_PATH=/yol/playwright CHROMIUM_PATH=/yol/chromium node tools/perf101/hero_browser_codecs.cjs` · Chromium/SwiftShader, localhost, r147 GLTFLoader/MeshoptDecoder, her kodlama/model için 3 yeni sekme, önbellek devre dışı. Telefon ve canlı CDN testi değil.

| Model | HTTP ham → gzip-6 | Aktarım p50 ham → gzip | GLB parse p50 ham → gzip | Çizim ve iskelet eşliği |
| --- | --- | --- | --- | --- |
| Şövalye | 5.794.064 → 4.136.210 B | 24,5 → 28,2 ms | 108,3 → 130,3 ms | 17 çizim, 49.567 üçgen, 53 kemik |
| Cadı | 3.147.832 → 2.329.757 B | 16,7 → 21,1 ms | 111,0 → 116,2 ms | 7 çizim, 32.000 üçgen, 53 kemik |

12/12 yazılım WebGL çizimi hatasız; çözülmüş bayt sayısı, çizim, üçgen ve kemik sayıları değişmedi. Yerel gecikmeler tek kısa deneme; parse farkı gzip maliyetinin kanıtı değil (parse sayaçları ağ/HTTP çözümü bittikten sonra başlıyor). **Karar:** Ölçüm betiği kabul, yeni çözücü/varlık yayını yok. Oyundaki ilk istek zinciri ve gerçek cihaz ayrı doğrulanmalı.

## 19 Aralık 05.45 · Kategori ikonunda tek ağ kurtarması

Tam oyun paketi değil, gerçek 552 ikon işlevi ve mevcut CSS/PNG ile çalıştırılan 390 px dokunmatik Chromium kabulü: `python3 tools/perf101/category_retry_web.py <kaynak-dizini> <chromium>`. `3264e1b` ilk 503'ten sonra aynı portreyi bir daha istemedi. Aday, bir sonraki görünür çizimde 1,5 saniyelik beklemeden sonra en çok bir kez dener; zamanlayıcıyla kendi kendine istek yok. Sağlıklı yüklemede 1, geçici 503 / yinelenen 503 halinde en çok 2 istek. Yanlış ölçülü görselde eski ikon kalır; tanımsız eşya alt türünü açığa çıkarmaz ve yuva ölçüsü aynı. Dört senaryo geçti. Varlık, lisans veya tam oyun sürümü değişmedi; fiziksel cihaz ve canlı dağıtım test edilmedi.
