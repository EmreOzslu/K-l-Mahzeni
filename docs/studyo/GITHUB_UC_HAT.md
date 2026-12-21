# Ashbelow · GitHub çalışmaları

## 21 Aralık 17.15 TRT · Atlas denetimi, minimap işareti ve beta paketleyicisi

- **A · Atlas denetimi:** [437ca30](https://github.com/EmreOzslu/K-l-Mahzeni/commit/437ca308a7893efa16ddfe19ef068e0046c3a45f), atlas denetiminin dosyaları açıkça UTF-8 olarak okumasını sağlıyor. Gerçek 550 modülünün 44 kırpma kaydı iki dil ayarında aynı çıktı. Oyun değişmedi.
- **B · Minimap işareti:** [1e6f82b](https://github.com/EmreOzslu/K-l-Mahzeni/commit/1e6f82b35e3fbc24a73612326c9039742ca754a9), minimap geçit işareti yönergesini çizim sahibi ve testine yönlendiriyor, dünya işareti ve erişim kilidini ayırıyor. 8 odak testi, 100 modül, bağımsız derleme ve değiştirilmemiş 240 karelik minimap testi geçti. Oyun görünümü değişmedi.
- **C · Kapalı beta paketleyicisi:** Sentetik senaryoda boş WebP çıktı klasörüne kopyalandı; sonraki eksik dosya hatası yarım klasör bıraktı. Canlıda bozuk varlık saptanmadı; bu kapsamdaki kaynak değiştirilmedi. [CI #1039](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50814466203) yeşil. Ön kontrol ve atomik çıktı için kontrollü regresyon ayrı iş.

## 21 Aralık 16.45 TRT · Ölçüm kuyruğu, Kül Kuyusu tabelası ve ana ekran simgeleri

- **A · Ölçüm kuyruğu:** [bc2e35c](https://github.com/EmreOzslu/K-l-Mahzeni/commit/bc2e35c72af896292f272eda8a67ca8aea97bd20), dolu ölçüm kuyruğundan düşen girdiyi raporda gecikmeden ayrı sayıyor. 7/8/9/18 girdi senaryosunda sırasıyla 0/0/1/10; 8 geri dönüş testi de geçti. Ölçüm aracı değişti, oyun girdisi ve FPS sonucu değil.
- **B · Kuyu tabelası:** [12cdc8b](https://github.com/EmreOzslu/K-l-Mahzeni/commit/12cdc8bded4ec8843ecc6c6ad7bea1f3b6f5917b), Kül Kuyusu dünya tabelası taleplerini işaretin kendi modülüne yönlendiriyor. Harita işareti, panel ve kuyu malzemesi farklı. 8 odak testi, 100 modül ve bağımsız derleme geçti. Oyun görünümü değişmedi.
- **C · Ana ekran simgeleri:** Açık demonun PNG başlıkları manifestteki 192×192 ve 512×512 boyutlarla eşleşti; iki ikon ve manifest dağıtım listesinde. [CI #1037](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50809188773) yeşil. Fiziksel cihazda ana ekrana ekleme denenmedi, canlıya dokunulmadı.

## 21 Aralık 16.15 TRT · Sabit ölçüm raporu, yürüyüş geçişi ve dağıtım listeleri

- **A · Ölçüm raporu:** [5ae76fb](https://github.com/EmreOzslu/K-l-Mahzeni/commit/5ae76fb46b3c5db7fed4c02deb5bbe2a6b39f5c3) ile kaydedilmiş ölçüm raporu sonradan gelen örneklerle değişmiyor, dışarıda düzenlenen satırlar da sonraki ölçümleri bozmuyor. V8 senaryosunda doğrulandı; kopya yalnız rapor istenince alınıyor. Oyun veya cihaz FPS sonucu değil.
- **B · Şövalye geçişi:** [6a3f66e](https://github.com/EmreOzslu/K-l-Mahzeni/commit/6a3f66edbc7531c0b08869206d955344661b5e21) Şövalyenin yürüyüşe başlama ve durma yönergelerini gerçek animasyon modülüne yönlendiriyor. Koşu, Cadı, soru ve salt not ayrılıyor. 8 odak testi, 100 modül ve bağımsız derleme geçti. Oyun animasyonu değişmedi.
- **C · Dağıtım listeleri:** Demoda 857, betada 1.376 benzersiz yol; 852 ortak ve 524 yalnız betada. Betaya ayrılmış üç ses/varlık dizininin demo listesinde yolu yok. [CI #1035](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50804142692) yeşil. Bu depo listesi testi, canlı paket testi değil.

## 21 Aralık 15.45 TRT · Gölge maskesi, mobil kamera ve demo dövüş paketi

- **A · Gölge maskesi:** Chromium 136 ile Canvas2D’de 15 senaryo, 938.640 bayt birebir aynı; izole WebGL2’de üç ölçekte 45 karşılaştırma, 3.456.000 görüntü baytı birebir aynı. SwiftShader ve ayrı test sahnesi kullanıldı; oyun içi FPS ölçülmedi. Kaynak dal değişmedi.
- **B · Mobil kamera:** [09edf99](https://github.com/EmreOzslu/K-l-Mahzeni/commit/09edf990226d449fcdd371430dcce2d2929b7166), mobil oyun kamerası yakınlaştırma ve açı taleplerini ilgili kamera modülüne yönlendiriyor. Portre, ara sahne, masaüstü ve yalnızca soru olan istekler ayrılıyor. 8 odak testi, 100 modül ve bağımsız derleme geçti. Oyun kamerası değişmedi.
- **C · Açık demo dövüş paketi:** Yedi bölüm doğru sırada eklendi, yedi hatalı girdi reddedildi. Sentetik dosyalarla paketleyici sınandı, gerçek oyun animasyonu değil. [CI #1034](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50798655297) geçti. Canlıya dokunulmadı.

## 21 Aralık 15.15 TRT · Mahzen gölgesi, tek geçiş görseli ve demo afişi

- **A · Mahzen gölge maskesi:** Aynı rasterı koruyan aday, 15 izole kat senaryosunda 938.640 baytı birebir eşledi. 64² örneğinde JavaScript hücre döngüsü sayısı 12.544’ten 4.096’ya indi; Node süreleri dalgalandığı için oyun/GPU kazancı olarak yorumlanmadı. Tam mahzen denenmedi; aday kaynak dala alınmadı.
- **B · Geçiş resmi:** [6ae21b5](https://github.com/EmreOzslu/K-l-Mahzeni/commit/6ae21b564ec6fcfc60a06980859ba4b4269bf104), tek hedef arka planı isteğini ilgili bölge geçiş modülüne yönlendiriyor, envanter/harita ve ilk çizim sorununu ayırıyor. 8 yeni vaka, 100 modül ve bağımsız derleme geçti. Oyun değişmedi.
- **C · Demo afişi:** Paketleyici beklenen afiş alanını değiştirip başlığa odağı geri verdi; 8 eksik/bozuk girdi reddedildi. Üç görsel yolu dağıtım listesinde bulundu. [CI #1033](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50793825700) yeşil; görseller tarayıcıda açılmadı ve canlıya dokunulmadı.

## 21 Aralık 14.45 TRT · Efektin geri gelmesi, Kül Kuyusu dokusu ve sesin devamı

- **A · Efekt dokusu:** Oyunun Three r147 sürümü ve gerçek efekt dokusuyla izole Chromium WebGL karşılaştırması 4/4 geçti. Geçici hata sonrası tek yeniden deneme aynı doku nesnesini korudu; 20.736 RGBA baytı sağlıklı görüntüyle birebir eşleşti. Kalıcı hatada 600’ü aşan kullanıma rağmen iki istekten fazlası yapılmadı. Tam mahzen ve donanım sınanmadı; aday oyun koduna alınmadı.
- **B · Kül Kuyusu:** [40b4bec](https://github.com/EmreOzslu/K-l-Mahzeni/commit/40b4bec0e11642ab73ba4f86c1cc2f6cfc845be7) kuyunun taş ve demir dokusu taleplerini panel ve kilitten ayırarak doğru görsel modüle yönlendiriyor. 8 yeni vaka, 100 modül ve bağımsız derleme geçti. Oyun dokuları değişmedi.
- **C · Demo sesi:** Tarayıcıda simüle edilen gizlenme ve dönüş sırasında gerçek ses motoru durdu, yeniden dokunma gerektirmeden geri geldi; gizliyken odaklanma sesi açmadı. Masaüstü ve mobil emülasyon geçti. [CI #1032](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50789062200) yeşil. Gerçek sekme/cihaz yaşam döngüsü ve canlı demo sınanmadı.

## 21 Aralık 14.15 TRT · Efekt kurtarma, tehlike işaretleri ve ilk etkileşimde ses

- **A · Efekt kurtarma:** `7eb376a` tabanında izole oyun modülü denemesinde, ilk yüklemesi başarısız doku yalnızca bir kez tekrar istendi. Geçici hata toparlandı; kalıcı hata 300 çağrıda yeniden istek yağdırmadı. Sağlıklı yükleme ve efektler kapalıyken davranış değişmedi (4/4). Tarayıcıda gerçek doku çizimi sınanmadı; aday oyun dalına alınmadı.
- **B · Tehlike işareti:** [6b2f731](https://github.com/EmreOzslu/K-l-Mahzeni/commit/6b2f731a570d8208a22ccb481bae0f96280bfbd2), okunmayan zemin saldırı halkası ve kontrast taleplerini kaynak efekt modülüne yönlendiriyor. 8 yeni vaka, 100 modül ve bağımsız derleme geçti. Grafik ve hasar değişmedi; oyun sahnesi çalıştırılmadı.
- **C · Demo sesi:** `a9d27ae` tabanında çevrimdışı Chromium ses düzeneği, sentetik olayda sessiz kaldı; gerçek masaüstü tıklaması ve mobil dokunma emülasyonu sesi açtı. Sesi kapatıp açma her iki profilde geçti. [CI #1031](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50783645303) yeşil. Tam oyun müziği, iOS, fiziksel cihaz ve canlı sürüm sınanmadı.

## 21 Aralık 13.45 TRT · Efekt dokusu, kasabaya dönüş ve demo sesi

- **A · Efekt dokuları:** Kaynak izolasyonunda 26 doku birer kez istendi; 250 ek çağrı önbelleği kullandı. Yükleme hatası simüle edildiğinde tamamlanmamış doku oturum boyunca yeniden denenmedi. Gerçek ağ hatası, tarayıcı süresi veya FPS ölçülmedi. Oyun kodu değiştirilmedi; sonraki uygun adım tek sınırlı yeniden deneme veya görünür yedek efekt.
- **B · AshBrief:** [b5bfc71](https://github.com/EmreOzslu/K-l-Mahzeni/commit/b5bfc7127d0394e2783a3a23fe502ed138126f41) Mahzenden kasabaya dönüşte kapanmayan yükleme ekranı taleplerini mevcut geçiş kartına ve ilgili ilk çizim testine yönlendiriyor. Sekiz yeni vaka, 100 modül ve bağımsız derleme geçti. Oyun geçişi değiştirilmedi; ilgili oyun testi yeniden çalıştırılmadı.
- **C · Açık demo sesi:** `test_demo_audio.py` çevrimdışı 3/3 geçti; yalnız beklenen bölüm değişti, ikinci çalıştırma aynı çıktı verdi, beklenmeyen yapı reddedildi. [CI #1030](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50778734560) ayrıca geçti. Gerçek WebAudio, tarayıcı ve canlı yayın sınanmadı.

## 21 Aralık 13.15 TRT · PNG denemesi, mobil yön bırakma ve APK sürüm kontrolü

- **A · Aldis portresi:** 144 × 176 PNG'nin en küçük kayıpsız adayı 47.840 bayttan 49.836 bayta çıktı (%4,2 büyüme). RGBA aynı kaldı; daha büyük aday elendi ve oyun dosyası değişmedi.
- **B · AshBrief:** [84cfdf8](https://github.com/EmreOzslu/K-l-Mahzeni/commit/84cfdf83820294324ae589102e4cc4615a46565a) mobilden parmak kaldırıldıktan sonra hareketin sürmesi taleplerini mevcut giriş modülüne ve ilgili test tanımına yönlendiriyor. Sekiz vaka, 100 modül ve ayrı derleme geçti. Oyun kontrol kodu değiştirilmedi; gerçek mobil giriş testi çalıştırılmadı.
- **C · Android sürüm sırası:** Yerel taslak, iki paket metadata metnini karşılaştıran sekiz sentetik testten geçti. Daha büyük sürüm kodu kabul edildi; eşit, eski, başka paket kimliği ve geçersiz veriler reddedildi. `aapt2` yoktu: gerçek APK, imza veya cihaz yükseltmesi sınanmadı. Kontrol yayın akışına eklenmedi; ana dal ve canlı sürüm değişmedi.

## 21 Aralık 12.45 TRT · Portre kontrolü, kuşanılan eşya ve Android yükseltme

- **A · Portre:** Yerel Chromium 136 karşılaştırmasında WebP adayı alfa kanalını korudu ancak renk pikselleri birebir eşleşmedi. 144 × 176 saydam örnekte 25.344 pikselin 133'ü farklıydı; opak zeminlerde kanal başına en çok 1 fark ölçüldü. Oyun arayüzü sınanmadı, aday pakete alınmadı.
- **B · Ash Brief:** [19543d6](https://github.com/EmreOzslu/K-l-Mahzeni/commit/19543d6734cfe79a2bd761571c2584e5b9d5a0a8) kuşanılan eşyanın üzerinde ayırt edilebilir görünmesi isteğini ekipman görseli ve karakter çizimine gönderiyor; envanter ikonu veya istatistiklere değil. Sekiz yeni vaka, 100 modül ve ayrı derleme geçti. Oyun tarayıcı testi yalnız belirlendi, yeniden çalıştırılmadı.
- **C · Android yükseltme:** [CI #1028](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50768337174) başarılı. Kaynak incelemesinde paket kimliği sabit, ancak yeni sürüm kodunu önceki imzalı APK ile karşılaştıran bir kontrol bulunmadı. Bir paketin doğru dosyaları taşıması yükseltilebilir olduğunu tek başına göstermiyor. Fiziksel cihaz, mevcut kayıtların taşınması ve canlı yayın sınanmadı.

## 21 Aralık 12.15 TRT · Portre aktarımı, asa şarjı yönergesi ve derleme doğrulaması

- **A · Portre aktarımı:** 144 × 176 Barlas portresinin yerel kayıpsız WebP adayı 17.424 bayttan 11.710 bayta düştü (%32,8). Alfa dâhil RGBA verisi ve dokuz yerel birleştirme aynı. Tarayıcıda oyun içi eşdeğerlik sınanamadığı için dosya değiştirilmedi; sonraki adım aynı adayla gerçek arayüz karşılaştırması.
- **B · Ash Brief:** [239302b](https://github.com/EmreOzslu/K-l-Mahzeni/commit/239302bff981d76e8abfd8ef7105a50975cd64e6) Fırtına Cadısı'nın mobilde basılı tutarak asa şarjı isteğini ilgili kaynağa yönlendiriyor. Sekiz vaka, 100 modül ve ayrı derleme geçti. Oyun içi kontroller değiştirilmedi; var olan oyun testleri yeniden çalıştırılmadı.
- **C · Derleme doğrulaması:** `build_verify_test.py` 5/5 geçti. Eksik veya boş ses dosyası ve eski HTML reddedildi, doğrulama dosya yazmadı. Ayrı [CI #1027](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50763417069) başarılı. Yerel sentetik örnekler kullanıldı; yayın ve gerçek cihaz sınanmadı.

## 21 Aralık 11.45 TRT · Doku bütçesi, sınıf seçimi ve belge bağlantıları

- **A · Doku bütçesi:** [7eb376a](https://github.com/EmreOzslu/K-l-Mahzeni/commit/7eb376a9e93d7d241b60e3a052965bc455be8a16) üzerinde beş WebP dosyasının başlıkları ve paket listeleri karşılaştırıldı. Taş normal haritası 231.694 bayt ve örnek toplamının %52’si. KTX2 yükleyici/dönüştürücüleri pakette yok; dönüştürme, ışık altında eşdeğerlik veya performans sonucu yok. Sonraki adım yalnız bu tek dokuyu karşılaştırmak; doku ve bağımlılıklara dokunulmadı.
- **B · Ash Brief:** [131a3c3](https://github.com/EmreOzslu/K-l-Mahzeni/commit/131a3c3e650ee33be87440875aa0df64b81b7556) sınıf seçiminde ikon yerine sınıf görseli isteğini mevcut sınıf folyosuna yönlendiriyor. Sekiz yeni vaka, 100 modül ve ayrı derleme geçti. Sınıf kayıtlarına ve oyun arayüzüne dokunulmadı; tarayıcı testi yalnızca belirlendi.
- **C · Belge bağlantıları:** [Bakım sürümü](https://github.com/EmreOzslu/K-l-Mahzeni/commit/2c4e5e6c1cc18b71f03b0252ac62c5e48a681439) üzerinde `repo_links_test.py` yerel sekiz senaryoda geçti; Türkçe karakter, bölüm işaretleri ve eksik dosyalar kapsandı. [CI #1026](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50758744528) ayrı geçti. Dış bağlantılar, ana dal ve canlı sürüm kapsam dışı.

## 21 Aralık 11.15 TRT · Arka plan ölçümü, Mahzen seçimi ve ilk envanter açılışı

- **A · Kare ölçümü:** [7eb376a](https://github.com/EmreOzslu/K-l-Mahzeni/commit/7eb376a9e93d7d241b60e3a052965bc455be8a16) sayfa arka plandayken oluşan yapay takılmaları ayırıyor; aynı bir saniyelik ön plan takılması raporda duruyor. Üç simüle senaryo ve sekiz regresyon geçti. Gerçek cihaz FPS’i ölçülmedi.
- **B · Ash Brief:** [b640dce](https://github.com/EmreOzslu/K-l-Mahzeni/commit/b640dcef4060860b7cb7bc6bbb9e38fffcd5ddb1) Mahzen kontrol noktası seçimi talebini mevcut arayüze ve ilgili teste yönlendiriyor; kayıt/kilit kuralları değişmiyor. Sekiz yeni vaka, 100 modül ve ayrı derleme geçti.
- **C · İlk envanter açılışı:** Sekiz izole çevrimdışı test ve ayrı [CI #1024](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50754330835) geçti. Görsel isteği ilk envanter açılışında başlıyor; hatada yedek korunuyor, yeniden deneme sınırlı, özel ekipman ikonu değişmiyor. Canlı CDN veya gerçek telefon denenmedi. Ana dal ve canlı değişmedi.

## 21 Aralık 10.45 TRT · Dokunma ölçümü, ince ikon ve güvenli sürüm bildirimi

- **A · Dokunma ölçümü:** [ffa470d](https://github.com/EmreOzslu/K-l-Mahzeni/commit/ffa470d99873471d7e864bab9b95dd2debdcf95e) iptal edilen dokunuşu veya pencere odak kaybı öncesindeki girdiyi sonraki beceriyle eşleştirmiyor. Beş sentetik olay dizisi ve sekiz mevcut regresyon geçti. Oyun girdisi ve gerçek cihaz ölçümü değişmedi.
- **B · Ash Brief:** [bdfa8d9](https://github.com/EmreOzslu/K-l-Mahzeni/commit/bdfa8d97d4df2756facb543a2d8f06c23a45c8bb) mobil ikon küçültme isteğini doğru CSS dosyasına yönlendiriyor, dokunma alanını koruyor. Sekiz karşılaştırmalı vaka, 100 modül ve ayrı derleme geçti. Oyun HUD’u değişmedi.
- **C · Sürüm bildirimi:** Tam sürüm betiğinin sekiz çevrimdışı senaryosu geçti: daha yeni geçerli yanıtta uyarı, görünmeyen sekmede istek yok, bozuk yanıtta uyarı yok; güvenli durumda yeniden yükleme yalnız açık tıklamayla. [CI #1022](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50749924128) ayrıca geçti. Canlı veya fiziksel cihaz denemesi değil; ana dala dokunulmadı.

## 21 Aralık 10.15 TRT · Kare atfı, envanter pozu ve çevrimdışı paket kontrolü

- **A · Ölçüm:** [7b8f973](https://github.com/EmreOzslu/K-l-Mahzeni/commit/7b8f9738bc9bb00ce64e6dd3be31f9c9887a92bc) bir kareyi çizim yapılmayan ara aşamaya yanlış yazmıyor. 32 ms kontrollü örnekte boş aşama boş kaldı; sekiz regresyon ve diğer verilerle CSV eşliği geçti. Oyun FPS’i ölçülmedi.
- **B · Ash Brief:** [52591f6](https://github.com/EmreOzslu/K-l-Mahzeni/commit/52591f626e72f571f079e4e4771210dbf41aabd1) 3B envanter portresi pozu isteklerini oyun içi rig veya panel kapatmaya değil, ilgili envanter portresi çizimine yönlendiriyor. Yedi yeni vaka, 100 modül ve ayrı derleme geçti. Oyun varlıkları değişmedi.
- **C · Çevrimdışı paket:** [CI #1020](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50745855670) ayrı geçti. Ön kontrol 1/1: sınırı bir bayt aşan sentetik dosya reddedildi ve çıktı üretilmedi; düzeltilince aynı hedefe yazılan dosyalar ve sürüm kimliği eşleşti. Bu gerçek paket kodu üzerinde yerel sentetik beta denemesi; tam demo, gerçek giriş veya yayın değil. Ana dal ve canlı değişmedi.

## 21 Aralık 09.45 TRT · Yedek mocap, ayar araması ve paket testi

- **A · Mocap QA:** [b1241c5](https://github.com/EmreOzslu/K-l-Mahzeni/commit/b1241c5dc87bc7fa5e6db3439c7b6f20b069a645) şövalye ve cadının beklenen yerel yedek animasyonunu ayrı doğruluyor. Dört yanlış/karışık klip izi reddedildi ve altı olumlu/koruma vakası geçti. İzler izole test girdisi; tam tarayıcı/oyun tekrar koşmadı, animasyon değişmedi.
- **B · Ash Brief:** [87ff508](https://github.com/EmreOzslu/K-l-Mahzeni/commit/87ff5088b5361eacc97ee942476b679a1ccccf29) kapalı ayar bölümlerini aramada bulma talebini mevcut UX26 ayar araması ve testine gönderiyor. Sekiz yeni vaka, 100 modül ve bağımsız derleme geçti. Oyun araması değiştirilmedi.
- **C · Geliştirici kılavuzu:** [CI #1018](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50741707986) geçti. Web yayınının kullandığı çevrimdışı paket kontrolü, Cloudflare derleme kılavuzundaki test listesinde eksik: `python3 tools/tests/package_release_preflight.py`. Test kaynakları ve çalıştıran iş akışı doğrulandı; bu turda komut ayrıca çalıştırılmadı. Ana dal ve canlı değişmedi.

## 21 Aralık 09.15 TRT · Doku kaynağı, FPS yönergesi ve web dağıtım sırası

- **A · Doku kökeni:** [03a8749](https://github.com/EmreOzslu/K-l-Mahzeni/commit/03a8749e4da26eeb407c0987863588c4d6f63ba7) atlas denetiminde gerçek PNG kaynağının özetini kaydediyor. Aynı boyutlu fakat farklı kaynaklar ayırt edildi; eski kalite sayaçları ve oyun dosyaları değişmedi.
- **B · Ash Brief:** [9ce6e15](https://github.com/EmreOzslu/K-l-Mahzeni/commit/9ce6e15755c5fb061b2cb02a3b74d68c71271d54) “+20 FPS ve 0 drop” gibi performans taleplerini ganimet sıklığıyla karıştırmıyor. İki anlam birlikte yazılırsa ikisi ayrı yönlendiriliyor. Altı yeni vaka, 100 modül ve bağımsız paket geçti; FPS ölçülmedi.
- **C · Web yayın sırası:** [CI #1016](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50737870764) geçti. İş akışında beta Worker açık demodan önce dağıtılıyor; ikinci yükleme başarısızsa sürümler ayrışabilir. Mevcut açık demo sürüm kontrolü iki dağıtımı karşılaştırmıyor. Canlıda ayrışma gözlenmiş değil; iki ayrı dağıtım kimliğini doğrulama ve kısmi yayın dönüş adımı önerilir. Belgelenen manuel derleme ve iş akışı kaynak commit kimliğini paketleyiciye iletiyor. Main ve canlı değişmedi.

## 21 Aralık 08.45 TRT · Yuka kabul denetimi, eşya kıyası ve beta bağlantıları

- **A · Yuka:** [e8124c3](https://github.com/EmreOzslu/K-l-Mahzeni/commit/e8124c300cb6f6dba0238a3b8a91a87da6223b53) geçerli senaryoyu kabul ediyor; dört geçersiz rota test girdisi artık standart ve optimize Python’da reddediliyor. Yalnız test aracının kontrolü değişti; oyun rotası ve tarayıcı performansı değişmedi, tam oyun senaryosu yeniden koşulmadı.
- **B · Ash Brief:** [f5110d6](https://github.com/EmreOzslu/K-l-Mahzeni/commit/f5110d67416273a366bd76564430bcdfd62e3d08) “Eşya kıyasını sadeleştir” isteğini gerçek kıyas dosyasına ve önizleme testine yönlendiriyor. Sekiz yeni vaka, 100 modül ve bağımsız paket derlemesi geçti; market ve ganimet istekleri ayrı. Oyundaki kıyas paneli değişmedi.
- **C · Belgeler:** [CI #1014](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50734086391) yeşil. İki README de sürüm belgesindeki Cloudflare beta girişini ve daha aşağıda aynı başlıkla eski Sites beta adresini taşıyor. Yerel link denetimi bunu yakalamıyor. Eski son CTA'lar doğrulanmadı/değiştirilmedi; ana dal ve canlı sürüm değişmedi.

## 21 Aralık 08.15 TRT · GLB ölçüm sınırı, Rekabet sayfası ve Android test maliyeti

- **A · Model denetimi:** [c2d2b18](https://github.com/EmreOzslu/K-l-Mahzeni/commit/c2d2b189f941e7eea6ac4ac34c8367cd3fb99b6d) yerel rig denetiminin GLB ikili parçası dışında kalan baytları saymamasını sağlıyor. Geçerli örneğin sonucu aynı; artıklı örnek 12 yerine beyan edilen 8 bayt, hizasız ve aşan uzunluk reddedildi. Oyun içi yükleyici veya varlıklar değişmedi; tam oyun testi yapılmadı.
- **B · Ash Brief:** [974d85d](https://github.com/EmreOzslu/K-l-Mahzeni/commit/974d85d4ec95a2a6910ebdd7923fa8bf87bd0731) “Kademe ve haftalık rekabet aynı sayfada dursun” talebini ilgili arayüz ve mobil QA'ya yönlendiriyor. Yedi yeni vaka, 100 modül ve ayrı paket derlemesi geçti; oyundaki panel yerleşimi değişmedi.
- **C · CI:** [#1011](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50730556116) geçti fakat Android testlerini çalıştırmadı. Önceki 42 yerel testin girdileri bu sürümle eşleşiyor; sıfır gerçek anahtar, ağ ve Gradle gerektiren yaklaşık 1,8 sn. kapsam. Olası sonraki adım yalnız çevrimdışı denetim ve Android YAML'ını da izleme; iş akışı, main ve canlı sürüm değişmedi.

## 21 Aralık 07.45 TRT · Ses ölçümü, açık Mahzen kuralı ve Android CI kapsamı

- **A · Ölçüm:** [614ab1c](https://github.com/EmreOzslu/K-l-Mahzeni/commit/614ab1ce4124fafde8eccd711de616db912dcb67) eski oturumdan tamamlanan ses çözümlemelerini yeni profil oturumuna yazmıyor. V8 senaryosunda hatalı üç tamamlanma ve bir bekleyen kaydı yerine bir ve sıfır elde edildi; yerel ses geri çağrılarının davranışı korundu. Fiziksel ses ve FPS ölçülmedi.
- **B · Ash Brief:** [0be4cde](https://github.com/EmreOzslu/K-l-Mahzeni/commit/0be4cdec61af7728a55c16c2d21cf83e9f178cee) ilk iki Mahzen’in herkese açık kalma talebini, ayrı bir UI düzeltmesiyle birlikte verilse de, koruma kuralı olarak işliyor. Yedi yeni vaka, 100 modül ve ayrı paket derlemesi geçti. Oyun erişim ayarı değişmedi.
- **C · Android kapsamı:** [CI #1010](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50727067024) geçti. Genel CI Android test dosyaları değişince tetiklenebiliyor fakat iki Android paketi çalıştırmıyor. Aynı commit’in testleri çevrimdışı ayrıca geçti: 24 APK/AAB içerik kontrolü ve 18 imza seçimi testi (sahte komut uçları; gerçek yayın/imza değil). Öneri: yayın yetkisi kullanmayan Android test adımı. İş akışı, main ve canlı sürüm değişmedi.

## 21 Aralık 07.15 TRT · WebGL boyutu, şövalye koşusu ve yayın denetimi

- **A · Ölçüm:** [4ca0d73](https://github.com/EmreOzslu/K-l-Mahzeni/commit/4ca0d7389ed4f9103e3bbc5281fca1893892cb3e) seyrek rapor örneklerinde WebGL çizim tamponunun gerçek genişlik/yüksekliğini kaydediyor. Yeniden boyut, kayıp ve eksik bağlam dahil beş V8 vaka geçti. Görüntü, oyun arayüzü ve fiziksel FPS değişmedi.
- **B · Ash Brief:** [d7a5979](https://github.com/EmreOzslu/K-l-Mahzeni/commit/d7a5979e923338258ee9342999b40d8ac7116657) Kül Şövalyesi koşu animasyonu isteklerini ilgili 379 dosyası ve koşu testine yönlendiriyor. Cadı, hareket hızı, soru, korunacak alan ve alıntı ayrı. Sekiz yeni vaka, 100 modül ve bağımsız paket derlemesi geçti.
- **C · Yayın denetimi:** #1008 genel CI yeşil, Android iş akışını çalıştırmadı. Sabit apk-latest varlığında silme yerine yüklemeyi zorlamak da hata durumunda eski indirmeyi garanti etmiyor; korunması kanıtlanmadığı için yayın dosyaları değiştirilmedi. Web paketine yazılan sürüm kimliğinin kaynak commit ilişkisi ayrıca doğrulanmalı. Ana dal ve canlı sürüm değişmedi.

## 21 Aralık 06.45 TRT · Atlas şeması, kademe seçimi ve Android yayın riski

- **A · Atlas şeması:** [4573687](https://github.com/EmreOzslu/K-l-Mahzeni/commit/457368732986422fda2c4131cb5ec41ce49f79fc) şema denetimini optimize Python’da da uyguluyor; sayıyla karışan JSON true dahil dört geçersiz örnek iki kipte reddedildi. Geçerli beş banka işlendi. Oyun dokuları ve fiziksel cihaz performansı değişmedi.
- **B · Ash Brief:** [b433371](https://github.com/EmreOzslu/K-l-Mahzeni/commit/b43337107e68c618556a6c7e74073ce86d57d20f) “Kademe seçimi çok daha belirgin olmalı” ifadesini 626 arayüzü ve mobil teste yönlendiriyor; zorluk, ödül, alıntı ve sorulardan ayrılıyor. Yedi yeni vaka, 100 modül ve bağımsız paket derlemesi geçti.
- **C · Android risk denetimi:** Android iş akışı mevcut apk-latest’i yenisi hazır olmadan silebiliyor; sonraki oluşturma/yükleme hata verirse sabit indirme bağlantısı etkilenebilir. #1006 genel CI Android yayını yapmadı. Ölçülmüş güvenli atama/geri dönüş yok, yayın düzeneği değiştirilmedi. Ana dal ve canlı sürüm değişmedi.

## 21 Aralık 06.15 TRT · Atlas raporu, adım sesi ve paket testi

- **A · Atlas denetimi:** [5e77048](https://github.com/EmreOzslu/K-l-Mahzeni/commit/5e77048ebd4e93b079c2cb2f1dfde9a881af51d3) sağlıklı atlas verisini raporda tutarken RGB, bozuk ve eksik sayfaları ayrı ayrı bildiriyor. Karışık Python/Pillow yerel örneği gerçek hataları topluyor ve başarısız çıkıyor. Gerçek atlas, oyun ve fiziksel cihaz ölçümü değişmedi.
- **B · Ash Brief:** [ef860c8](https://github.com/EmreOzslu/K-l-Mahzeni/commit/ef860c84fe06e5d87ffd77eb061681652c2c36ef) çoğul “adım sesleri” isteğini Mahzen adım sesi modülüne ve testine bağlıyor, genel ortamla müzikten ayrı tutuyor. Altı yeni vaka ve 100 modül paketi geçti; oyun davranışı değişmedi.
- **C · Android paket testi:** [e81c1cb](https://github.com/EmreOzslu/K-l-Mahzeni/commit/e81c1cbf0d531a1eaf274b1992c13674ef4723dd) Python optimizasyonu fixture kontrollerini kapatırsa başarı yazmadan duruyor. Normal kipte 24 test geçti, optimizasyon 1 ve 2 reddedildi. Gerçek Android derlemesi/yayın yapılmadı. Ana dal ve canlı sürüm değişmedi.

## 21 Aralık 05.45 TRT · Profil ortalaması, canlı sınırı ve paket girdileri

- **A · Kare ölçümü:** [38a33b6](https://github.com/EmreOzslu/K-l-Mahzeni/commit/38a33b6eb4185cd95521dd117e862683d047eb07) ölçüm maliyetini saklanan örnek sayısına değil, toplam çizim sayısına bölüyor. Altı V8 vakası geçti; 72.000 çizim örneğinde yanlış 0,2 ms ortalama 0,1 ms oldu. Fiziksel cihaz FPS’i ölçülmedi.
- **B · Ash Brief:** [75af810](https://github.com/EmreOzslu/K-l-Mahzeni/commit/75af81010d00c2e97f60cd11d28e19ffaa9b487c) “canlıya dokunmadan test dalına pushla” gibi Türkçe kısıtları çelişkili yayın sinyaline üstün tutuyor; yalnızca HUD korunuyorsa yayın isteğini yanlış engellemiyor. Altı yeni vaka ve 100 modül paketi geçti; yayın çalıştırılmadı.
- **C · Paket hazırlığı:** [7e7b410](https://github.com/EmreOzslu/K-l-Mahzeni/commit/7e7b4100c82135dc6e4758ef92a9b57c9eba6fcc) incelenen girdi dosyası boşsa hazırlığa başlamadan türü ve yolu ile duruyor. Yerel küçük beta paketi geçersiz çıktı bırakmadı, girdi düzeltildikten sonra aynı hedefte kontrollü tekrar geçti. Tam üretim paketi ve dağıtım yapılmadı. Ana dal ve canlı sürüm değişmedi.

## 21 Aralık 05.15 TRT · Kare aralığı, ekipman paneli ve demo atlası

- **A · Kare ölçümü:** [90c6b78](https://github.com/EmreOzslu/K-l-Mahzeni/commit/90c6b78c35fdd552993d6ed7399d437e80447628) negatif veya geçersiz kare süresi ile ekran Hz girdilerini güvenli değere çeviriyor. Yedi V8 vakası geçti, geçerli 120 Hz ve açık 8,33 ms değeri korunuyor. Oyun veya fiziksel cihaz FPS’i ölçülmedi.
- **B · Ash Brief:** [f07e988](https://github.com/EmreOzslu/K-l-Mahzeni/commit/f07e9889c4cd3704b5477d5dfb166e75cc96b827) “Ekipman yükseltmedi paneli ... çok büyük” sesli yazım hatasını ilgili CSS/JS ve mobil teste yönlendiriyor; başarısız yükseltme ve alıntı anlamları ayrılıyor. Altı yeni vaka ile 100 modül paketi geçti. Oyun arayüzü değişmedi.
- **C · Demo atlası:** [91895ae](https://github.com/EmreOzslu/K-l-Mahzeni/commit/91895ae1168a30b85f5c299519afbd284f4a40b6) iki incelenmiş yeniden deneme bloğunu 556 modülünde arıyor. Taşınmış ve çift blokları beş yerel sentetik denetimde ayırıp geçerli çalışmayı tekrar üretebildi. Tam demo derlemesi ve dağıtım yapılmadı. Ana dal ve canlı sürüm değişmedi.

## 21 Aralık 04.45 TRT · Girdi ölçümü, Mahzen Seç ve APK hazırlığı

- **A · Ölçüm eşlemesi:** [477616d](https://github.com/EmreOzslu/K-l-Mahzeni/commit/477616dcf23752a5ca4583a390011160c64cd554) 500 ms’yi aşmış girdileri ölçüm kuyruğundan çıkarıyor. Kaydedilen eski 810 ms dokunma yerine doğru 10 ms klavye girdisi bulundu; sınır, taze ve boş kuyruk vakaları geçti. Oyunun girdi işleyişi ve fiziksel FPS değişimi ölçülmedi.
- **B · Ash Brief:** [ce8018d](https://github.com/EmreOzslu/K-l-Mahzeni/commit/ce8018d5ec20b296dacbc79413e14af98a018709) “Mahzen seç yazıları okunmuyor” ve Kül Kuyusu paneli yazı hatasını ilgili okunabilirlik aracı ve mobil teste bağlıyor. Açılmayan paneli, fiziksel kuyuyu ve alıntı/soruları ayrı tutuyor. Sekiz yeni vaka ve 100 modül paketi geçti; arayüz kodu değişmedi.
- **C · APK hazırlığı:** [1d0904e](https://github.com/EmreOzslu/K-l-Mahzeni/commit/1d0904efef60405b187e8724524272d264efe162) yeni APK yayına kopyalanamazsa, boşsa veya hedef dosya yerine dizinse mevcut sürüme dokunmadan duruyor. Dört yerel Bash senaryosu geçti; gerçek yayın çalıştırılmadı. Ana dal ve canlı sürüm değişmedi.

## 21 Aralık 04.15 TRT · Uzun ölçüm, sonuç panelleri ve APK tazeliği

- **A · Bellek ölçümü:** [231ea5b](https://github.com/EmreOzslu/K-l-Mahzeni/commit/231ea5b9b3f5e385fede3745106836a2246ce618) örnek dizisi yerine dört sayaç tutuyor. 0, 1, 1.200 ve 250.000 örnekte sayaç sonuçları eskiyle eşleşti. Fiziksel cihaz ve FPS ölçülmedi. Sırada uzun tarayıcı oturumunda iz bütçesini doğrulamak var.
- **B · Ash Brief:** [33c5b64](https://github.com/EmreOzslu/K-l-Mahzeni/commit/33c5b64ba8cec17d2da5d31f4425109a556ca664) Mahzen Karnesi, Boss Düştü ve Sefer Özeti panellerini kaldırma veya otomatik açmama isteklerini HUD planına yönlendiriyor; boss silme, salt soru, alıntı ve kayıt koruma davranışları değişmedi. On yeni vaka ve 100 modüllük paket geçti. Oyun arayüzü değişmedi.
- **C · Android APK:** [56a8d57](https://github.com/EmreOzslu/K-l-Mahzeni/commit/56a8d57efe230a33aef33da6042f5efb980e7e30) eski Gradle APK’sını temizliyor; taze ve boş olmayan APK çıkmazsa doğrulama/yayın duruyor. Dört yerel sahte Gradle koşulu geçti. Gerçek imzalı derleme veya yayın yok. Ana dal ve canlı sürüm değişmedi.

## 21 Aralık 03.45 TRT · Profil kuyruğu, kayıt niyeti ve Play paketi

- **A · GPU ölçümü:** [126a075](https://github.com/EmreOzslu/K-l-Mahzeni/commit/126a0752746d3a0af0d77ba62456862de1d72b7a) yanıt gecikince 48 sorgu sınırında kalıyor. Kontrollü WebGL sarmalayıcı testinde 120 çizim korunarak 72 ölçüm ayrı atlandı; kuyruk boşalınca ölçüm döndü. Cihaz FPS’i ölçülmedi.
- **B · Ash Brief:** [68a12b1](https://github.com/EmreOzslu/K-l-Mahzeni/commit/68a12b16917ef4c28b7cdf7fa3650e895721b07a) karakter kayıtlarını koruyan Türkçe ifadeyi bağımsız düzenleme isteğinden ayırıyor. 11 yeni vaka ve tam test paketi geçti. Oyun veya kayıt verisi değişmedi.
- **C · Android Play paketi:** [81b4ab3](https://github.com/EmreOzslu/K-l-Mahzeni/commit/81b4ab32e456dcaf4bcebe73abe099f7871a8b6f) önceki çalışmadan kalan AAB dosyasını yeni derleme diye yüklemiyor. Yerelde başarısız, boş, eksik ve taze çıktı sınandı. Gerçek Gradle/imza veya yayın çalıştırılmadı. Ana dal ve canlı değişmedi.

## 21 Aralık 02.45 TRT · Üç test dalı

- **A · CSV dışa aktarma:** [4888c3e](https://github.com/EmreOzslu/K-l-Mahzeni/commit/4888c3e37a40d24e6c823bfc47b476b42b08a0b9) aşama adını kare başına değil, aşama başına biçimliyor. 36.000 satır Türkçe/virgül/tırnak denemesi bayt bayt eşit; yerel V8 denemesinde yaklaşık %23 daha kısa. Oyun FPS’i ölçülmedi.
- **B · Ash Brief:** [b22c03a](https://github.com/EmreOzslu/K-l-Mahzeni/commit/b22c03a3d77c61012f840c3829f349ea34463ca7) otomatik ipucu paneli düzenlemesiyle Dinlenme Taşı’ndaki isteğe bağlı ipucunu ayrı tutuyor. 100 mevcut modül ve 7 yeni örnek geçti; oyun koduna uygulanmadı.
- **C · Android varlık hazırlığı:** [60f30de](https://github.com/EmreOzslu/K-l-Mahzeni/commit/60f30de4391d5df688d573b0a4e7b6a9398491ac) tekrar hazırlamada iç içe veya eski varlıkları bırakmıyor. Yerel fark, tekrarlanabilirlik, eksik kaynağın önceki ağacı koruması, izlenen hedef ve sembolik bağ sınırları doğrulandı; Gradle/imzalama çalıştırılmadı. Main ve canlı yayın değişmedi.

Bu sayfa üç hattın giriş noktasıdır. Sonuçların kanıtı, test komutları ve geçmişi bağlı dallarda durur. Bir aday kaynak olarak incelenmiş olabilir; bu, oyuna eklendiği anlamına gelmez.


## 21 Aralık 02.15 TRT · Parıltı katmanları, envanter ve paket denetimi

- **A · Cadı parıltısında tam boy doku, tek çözünürlük seviyesi:** [5eb536f](https://github.com/EmreOzslu/K-l-Mahzeni/commit/5eb536fd3160fe2741e0b4a125e4597fc68da37e), Chromium ve sabit r147 ile 36 karşılaştırma. Aynı çözülmüş 2K görüntüde seviyeler 12→1; hesaplanan doku yükü 5.592.404 bayt azaldı, ağ kazancı yok. Etkili kenar RMS farkı en kötü 63,39; 0,37 piksellik kamera hareketinde 64,19. Özgün çözünürlük zinciri korundu. Test: `mocap_skin455.cjs --browser-emissive-no-mip`. Fiziksel GPU ve FPS ölçülmedi.
- **B · Envanter davranışı yönlendirmesi:** [c7e55cf](https://github.com/EmreOzslu/K-l-Mahzeni/commit/c7e55cfe418bd0261799280f08c5d7a394d3e652), “Gereksizleri sat paneli kapanmıyor” ve “3B karaktere tıklayınca envanter kapanmasın” isteklerini oyun arayüzünün ilgili kodu ve mevcut envanter testine yönlendiriyor. Sekiz yeni vaka ve 100 modülün Node paketi geçti. Oyun arayüzü değişmedi.
- **C · Paket kontrolünün açık kaldığının doğrulanması:** [5dc5019](https://github.com/EmreOzslu/K-l-Mahzeni/commit/5dc50193570bb5d37979ed76b04cf5b8b54167cb), zorunlu kontrolleri kapatan Python çalıştırma seçeneklerinde hedefe yazmadan duruyor. Yerel sentetik depoda üç ret ve aynı hedefe normal çalıştırmada birebir dört çıktı doğrulandı. Gerçek dağıtım veya tam demo derlemesi yapılmadı.

Ana dal ve canlı sürüm değişmedi.

## 21 Aralık 01.45 TRT · Parıltı, yazı taşması ve yayın paketi

- **A · Cadı parıltısı:** [9b61364](https://github.com/EmreOzslu/K-l-Mahzeni/commit/9b61364f6fc0738bfc62ece623c5a7e32464b670), gerçek r147 ile 12 poz, ışık ve açı karşılaştırması. Aynı boyutta 2K kontrolünde piksel farkı sıfır. 1K WebP 13.904→5.418 bayt, ancak görünür kenarlarda en kötü RMS 32,60 (8 bit); yalnız ölçekleme de fark üretti. Aday reddedildi; 2K dokusu korundu. Fiziksel cihaz veya FPS ölçülmedi. Tekrar: `mocap_skin455.cjs --browser-emissive-1k`.
- **B · Ash Brief:** [6427953](https://github.com/EmreOzslu/K-l-Mahzeni/commit/6427953f3e734553af934769d8fc530ca9571ae0), “Ayarlar panelindeki yazılar taşıyor, çöz” gibi işlem isteklerini CSS düzenine yönlendiriyor; salt metin taşmasında girdi işleyicilerini ve yayın niyetini eklemiyor. Sekiz yeni vaka ve 100 modüllük Node paketi geçti.
- **C · Yayın paketi:** [b386282](https://github.com/EmreOzslu/K-l-Mahzeni/commit/b386282279af87a0dbcd908d7fdee2005358ddd3) hatalı HTML yüzünden yarım çıktı klasörü bırakılmasını engelliyor. Yerel komutla eski hata, temiz geri alma ve aynı hedefe başarılı tekrar doğrulandı. Gerçek dağıtım, gerçek imza ve tam demo üretimi yapılmadı.

Ana dal ve canlı sürüm değişmedi.

## 21 Aralık 00.45 TRT · Doku yükü, eski düzen istekleri ve bozuk Android arşivi

- **A · Doku envanteri:** [e99f9e7](https://github.com/EmreOzslu/K-l-Mahzeni/commit/e99f9e7206f8d11f99fc85240cdd6efae6123cf8) gerçek modellerde dokuz benzersiz WebP ve Chromium yazılımsal WebGL2’de 5 Şövalye / 4 Cadı renk-veri dokusu doğruladı. Boyut ve format üzerinden azalan çözünürlük katmanları dahil hesaplanan yük 100.663.292 / 89.478.480 bayt; fiziksel GPU belleği veya FPS ölçümü değil. Cadı 2K parıltı dokusu aktarımda yalnız 13.904 bayt, açılmış mip yükü yaklaşık 22,4 MB. `mocap_skin455.cjs --browser-texture-inventory`; sonraki adım 1K sürümün parıltı ve kenar görünümünü karşılaştırmak. Dosyalar değişmedi.
- **B · Eski düzen talebi:** [b701552](https://github.com/EmreOzslu/K-l-Mahzeni/commit/b70155245a76f9a933e3fe0ad77d460c4e59837b) “HUD eskisi gibi olsun” benzeri adlandırılmış oyun yüzeylerini düzenleme olarak ayırıyor; Git geri alımı veya yayın anlamı çıkarmıyor. Sekiz yeni vaka ve 100 modülün Node paketi geçti.
- **C · Bozuk Android arşivi:** [5c0ec11](https://github.com/EmreOzslu/K-l-Mahzeni/commit/5c0ec111666cbcadf84528fb9bc02651c1ee8a4f), arşiv dizini okunabildiği halde bir sıkıştırılmış oyun dosyası bozuksa APK/AAB denetimini anlaşılır hata ile durduruyor. 24 yerel sentetik test; gerçek APK, imza veya CI yayını çalıştırılmadı.

## 21 Aralık 00.15 TRT · İlk yükleme, önizleme dili ve Android imza testi

- **A · İlk yükleme ölçümü:** [9abfc99](https://github.com/EmreOzslu/K-l-Mahzeni/commit/9abfc99ef178df84d9d57fc7cae93bb69b333c15), yerel Chromium’da 24 yeni bağlam, model/sürüm başına altı örnek. Gövde aktarımı, tarayıcıda gzip çözme ve r147 ayrıştırma ayrı ölçüldü. Ayrıştırma ortancası Şövalye 240,15→269,60 ms, Cadı 196,40→180,05 ms; sonuçlar gürültülü ve birbirini desteklemiyor. Tam geometri öznitelik arabellekleri toplam 173.792 bayt azaldı; toplam tarayıcı/GPU belleği değil. `mocap_skin455.cjs --browser-weight-cold`; hız artışı veya fiziksel FPS kanıtı yok, canlı aday değil. Bir sonraki açık kaynak pilotunu ölçülmüş daha büyük maliyetten seç.
- **B · Önizleme dili:** [59ce9dd](https://github.com/EmreOzslu/K-l-Mahzeni/commit/59ce9ddf5f5099f2fb7f834f4799026d95298b83) “önizleme olarak ver / bir önizleyeyim önce / önce önizlet” ifadelerini şimdiki aşama olarak ayırıyor. Sonraki yayın sözleri erken izin sayılmaz. Sekiz yeni vaka ve 100 modüllü Node paketi geçti; bağımsız yeni bir gerçek ifade çıkarsa doğrula.
- **C · İmza sayfalaması:** [7def302](https://github.com/EmreOzslu/K-l-Mahzeni/commit/7def3026db7483b7f7af4b9ee2e83850c0ff9cff), geçerli görünen yayın veya imza dosyası listelenirken ikinci adım hata verirse indirme, keytool ve ortam değişkeni yazımı olmadığını kanıtlıyor. Gerçek iş akışının Bash bloğu ve sentetik yanıtlarla 18/18 test; gerçek imza anahtarı ve CI yayın koşusu yok. Öncelik sonraki kanıtlanmış paket riski.

## 20 Aralık 23.45 TRT · Tarayıcıda rig adayı, önizleme onayı ve bağımsız atlas sayfaları

- **A · Rig tarayıcı pilotu:** [9e37ca8](https://github.com/EmreOzslu/K-l-Mahzeni/commit/9e37ca8ee9f8387ea2e1982ad914da4165dbfebc) gerçek Three.js r147 yükleyicisi ve Chromium yazılımsal WebGL ile 40 poz/kamera çiftini karşılaştırdı. 256×256 karede en kötü fark Şövalye 17, Cadı 1 piksel; pozisyon ve kemik bağları aynı, çizim ve üçgen sayıları değişmedi. İki geçici GLB toplam 173.896 bayt ham ve gzip sonrası 44.294 bayt küçüldü. `mocap_skin455.cjs --browser-weight-pilot`; oyun dosyası değişmedi, fiziksel cihaz veya FPS ölçülmedi. Sonraki: ilk yükleme senaryosunda bu küçük ağ kazancı ile çözme maliyetini beraber ölç.
- **B · Önizlemenin yetki sınırı:** [b65abe6](https://github.com/EmreOzslu/K-l-Mahzeni/commit/b65abe6e0f024b2a5bd2c78876917b9476b7a6b8), “göster seçeyim” isteğini sonraki yayın komutundan ayırıyor; kullanıcı seçmeden yayın yetkisi üretmiyor. Sekiz yeni vaka ve 100 modülün mevcut Node paketi geçti. Sonraki: yeni gerçek ifadelerde karışan aşamaları gerileme testleriyle ayır.
- **C · İkon atlasında sayfa yalıtımı:** [52da67e](https://github.com/EmreOzslu/K-l-Mahzeni/commit/52da67e0892710487c5657eb99af68eb348d9e40) iki sayfadan biri başarısızken diğerinin hazır kaldığını, yalnız ilk sayfanın kendi süresinde tekrar denendiğini doğruluyor. 8/8 Node testi; yapay görsel olayları, gerçek ağ veya cihaz testi değil. Sonraki: gerçek ağ hatası gözlemi olmadan çalışma kodunu değiştirme.

## 20 Aralık 23.15 TRT · Kemik ağırlıkları, durdurma isteği ve ikon atlası testi

- **A · Rig ölçümü:** [ef363d1](https://github.com/EmreOzslu/K-l-Mahzeni/commit/ef363d1df14c1ffdb33eff688a002fa3bcd77c86) gerçek Şövalye/Cadı modellerinde tüm pozitif kemik etkileri korunarak 8/16 bit deneniyor. Bit derinliği başına 119 poz / 1.200.535 tepe-poz karşılaştırması. 16 bit geçer: en büyük sapma 0,00000548 / 0,00000280 sahne birimi; ham ağırlık verisi 347.584 → 173.792 bayt. 8 bit, 0,001 eşiğini aşar (0,001318 / 0,001063) ve reddedildi. `node tools/perf101/mocap_skin455.cjs --quantize-weights-pilot`. Sonraki kapı, aday GLB’nin gerçek r147 tarayıcı yükleyicisi ve görüntü karşılaştırması. Oyuna veya varlıklara uygulanmadı; ağ boyutu, FPS ve cihaz testi yok.
- **B · AshBrief:** [2f9c6da](https://github.com/EmreOzslu/K-l-Mahzeni/commit/2f9c6da1c20abe995f6caf7385a4fffd6817e49d) doğal “devam etme” isteğinde düzenleme ve yayın önerilerini durduruyor; soru, alıntı ve olumsuzluğun kapsamı ayrı. Sekiz yeni vaka ve 100 modüllük Node paketi geçti.
- **C · Eşya atlası:** [f6f5b76](https://github.com/EmreOzslu/K-l-Mahzeni/commit/f6f5b76812f99344488ea2230d6f5e77be55c6dd) yanlış genişlik veya yükseklik dönen atlasın mevcut ikonu silmediğini, hazır işareti koymadığını ve otomatik tekrar başlatmadığını ölçüyor. 7/7 sentetik Node kontrolü. Oyun çalışma zamanı ve canlı dağıtım değiştirilmedi.

Ana dal ve canlı sürüm değişmedi.

## 20 Aralık 22.45 TRT · Gerçek rig deneyi, yayın onayı ve demo paket koruması

- **A · Gerçek animasyon ağı:** [b386585](https://github.com/EmreOzslu/K-l-Mahzeni/commit/b38658551d07466ef02e926094ba1f9b9c2a6672) iki kemik etkisine düşürmeyi 119 poz ve 1.200.535 tepe/poz karşılaştırmasında denedi. En büyük yer değiştirme Şövalye 0,04848, Cadı 0,03029 sahne birimi (kabul eşiği 0,001); aday reddedildi, varlıklar değişmedi. Tekrar: `node tools/perf101/mocap_skin455.cjs --two-weight-pilot`. Fiziksel hız kazanımı ölçülmedi.
- **B · AshBrief:** [32ecdcf](https://github.com/EmreOzslu/K-l-Mahzeni/commit/32ecdcfa4e110f39de2f0e5c138602c3fd5be508) “onayım gelene kadar bekle” ve “önizlemeyi beğendikten sonra” gibi önkoşulları doğrudan yayın talebinden ayırıyor. Sekiz yeni vaka ve 100 modüllük Node paketi geçti.
- **C · Demo paketleyici:** [228bf37](https://github.com/EmreOzslu/K-l-Mahzeni/commit/228bf374a0d3bd162f0b95e0cf643c1f6297666b) eski ve yeni atlas biçimleri karıştığında paketi durduruyor, temiz güncellemeyi bir kez uyguluyor. `python3 ops/cloudflare/test_demo_atlas.py` ile 10 sentetik kontrol geçti. Gerçek demo paketi ve dağıtım çalıştırılmadı.

Ana dal ve canlı sürüm değişmedi.

## 20 Aralık 22.15 TRT · Bölge geçişleri, ana dal koruması ve paket testi

- **A · Kare ölçümü:** [0277fa8](https://github.com/EmreOzslu/K-l-Mahzeni/commit/0277fa89d9a54ed7753862378a404b1b743d5811) peş peşe bölge geçişlerini ayrı raporluyor; yarım, iç içe ve başarısız yüklemeleri uydurma ilk kare olmadan işaretliyor. Görev dalından tekrar alınan dosyalarla sekiz Node kontrolü geçti. Fiziksel cihaz ölçümü yok.
- **B · AshBrief:** [1ed699d](https://github.com/EmreOzslu/K-l-Mahzeni/commit/1ed699dc642cb37e11352cf76edd12f4bbb4069e) “ana dala aktarma” ve “main’e aktarmayın” gibi kısıtları koruyor; bağımsız düzenlemeleri engellemiyor ve sonraki çelişkili push ifadesini onay saymıyor. Sekiz yeni vaka ve mevcut 100 modül paketi geçti.
- **C · Android paket denetimi:** [59c7570](https://github.com/EmreOzslu/K-l-Mahzeni/commit/59c7570aa97f77d77087251e9e8ce1d6a146b11d) 22 sentetik APK/AAB testi geçti. Alt dizindeki Türkçe/Unicode dosya yolu, aynı boyutta içeriği değişmiş dosya ve yanlış paket öneki ayrı ayrı denetlendi. Gerçek APK, AAB veya imzalama çalıştırılmadı.

Ana dal ve canlı sürüm değiştirilmedi. Sırada test dallarındaki doğrulanabilir bir sonraki dar kapsamlı aday.

## 20 Aralık 21.45 TRT · GPU örnekleri, HUD yerleşimi ve Android denetimi

- **A · GPU kare raporu:** [69d6d76](https://github.com/EmreOzslu/K-l-Mahzeni/commit/69d6d7633b2a3098a510973bac5803b9eba37406) geçerli GPU sonucu olmayan kayda artık ölçüldü demez; aynı karedeki geçerli çizim sürelerini toplar. Görev dalından tekrar alınan kodla yedi sentetik kontrol geçti. Fiziksel cihaz süresi ölçülmedi.
- **B · AshBrief:** [b243454](https://github.com/EmreOzslu/K-l-Mahzeni/commit/b2434544ca8669f5553e29d557891df9eb4106ce) tuş, minimap ve sosyal düğme konumunu koruma taleplerini anlar; ilgisiz değişiklikleri durdurmaz. Yedi yeni durum ve mevcut 100 modül paketi geçti.
- **C · Android imza testleri:** [e16fd21](https://github.com/EmreOzslu/K-l-Mahzeni/commit/e16fd2165fc4d7334c96cd8c07ee74aa66236cd9) boş veya geçersiz anahtar dosyasının işleme devam etmemesini ve başarılı örnekte tek satır ortam çıktısını denetler. 17 sentetik vaka geçti. Önceki genel depo [CI denetimi](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50661929495) başarılı; bu bir APK testi değil.

Ana dal, canlı sürüm ve APK değişmedi.

## 20 Aralık 21.15 TRT · Isınma kareleri, ölçüm dili ve Android testleri

- **A · Kare raporu:** [8cb0c02](https://github.com/EmreOzslu/K-l-Mahzeni/commit/8cb0c02649d01866c6e8475a54a2c062e91a06b9) ilk adlandırılmış aşamadan önceki ölçümleri artık JSON'da da tutar. Altı kareli V8 testinde iki kayıp örnek geri döndü; sonraki aşama ve tek aşamalı özet değişmedi.
- **B · Ash Brief:** [57f8cd5](https://github.com/EmreOzslu/K-l-Mahzeni/commit/57f8cd5c4037fa15fe1807d33cc5ff39691438f9) emülasyonu fiziksel cihaz testi olarak sunmama ve sabit FPS garantisi vermeme şartlarını ölçüm görevinde korur. Yedi yeni senaryo ve 100 modülün tam testi geçti.
- **C · Android CI testi:** [fc88ee6](https://github.com/EmreOzslu/K-l-Mahzeni/commit/fc88ee601613c7804b844a6e19552272ef47a895) gerçek LF/CR karakterli hatalı parola girdisinin imza adımına veya ortam değişkenlerine ulaşmadığını yerel örneklerle sınar. 14 test geçti; kontrol kaldırıldığında iki vaka beklenen biçimde düştü. Gerçek kimlik bilgileri kullanılmadı.

Fiziksel FPS ölçülmedi. Varsayılan dal, canlı oyun ve dağıtım ayarları değişmedi.

## 20 Aralık 20.45 TRT · Örnek sınırı, APK koruması ve indirme hatası

- **A · Kare raporu:** [12b1fd8](https://github.com/EmreOzslu/K-l-Mahzeni/commit/12b1fd887e526932bebde9a90b406e18ffb8ebc1) kayıt sınırından sonra başlayan aşamaları ölçülmemiş olarak gösterir. 36.050 karelik yerel testte iki sahte 31ms değeri kaldırıldı, geçerli önceki örnek değişmedi. Oyun FPS’si ölçülmedi.
- **B · Ash Brief:** [bcc1353](https://github.com/EmreOzslu/K-l-Mahzeni/commit/bcc1353ce5e4e03aa6d5d1d22741aa734aa9ef95) APK ve kapalı beta için doğal Türkçe dağıtım korumalarını görev fişine taşır. 100 modül tetikleyicisi, çevrimdışı HTML/CSP ve yedi koruma vakası geçti.
- **C · Android CI testi:** [d4fd9ee](https://github.com/EmreOzslu/K-l-Mahzeni/commit/d4fd9ee6d418f929b95dd1dfae8f2459aae987e6) anahtar veya parola indirme hatasında imzalama adımlarına geçilmediğini test eder. Gerçek jq, yerel Bash ve sahte servisle üç vaka geçti. Canlı imzalar/sırlar, ana dal ve dağıtım değiştirilmedi.

## 20 Aralık 20.15 TRT · Kare raporu ve Android imza testleri

- **A · Rapor hesaplaması:** [11d4da7](https://github.com/EmreOzslu/K-l-Mahzeni/commit/11d4da7dbc5a6404a78f9f0f406d9b178eac88f7) p50/p95/p99 için aynı örnekleri bir kez sıralıyor. Ajanın 155 eşdeğerlik vakası ve koordinatörün 104 doğrulaması geçti; 36.000 değer ve Float32 dahil. Bu rapor hesaplamasıdır, fiziksel cihaz FPS’si değildir.
- **B · Ash Brief:** [17acb4b](https://github.com/EmreOzslu/K-l-Mahzeni/commit/17acb4b1d20a710e5dae3c67c990089e20caf1bf) doğal Türkçe kayıt koruma ifadelerini görev fişinde tutar. 100 modül tetikleyicili tam Node paketi, çevrimdışı HTML/CSP derlemesi ve beş yeni kayıt koruma regresyonu geçti. Çekirdek/test dosyaları görev dalında doğrulandı; main/canlı değişmedi.
- **C · Android imza koruma testi:** [755325b](https://github.com/EmreOzslu/K-l-Mahzeni/commit/755325b9c8e82f1f2978adf9e6df4610f12238dc) yanlış varlık adı/etiketi ve boş veya satır sonu içeren parola vakalarını kapsar. Repo ile eşleşen workflow kopyasında `python3 tools/tests/android_signing_lookup_test.py` 12/12 geçti. Üretim workflow'u ve gizli bilgiler değiştirilmedi.

## 20 Aralık 19.45 TRT · CSV, kayıt koruması ve yayın öncesi paket

- **A · Kare ölçüm CSV’si:** [65f74da](https://github.com/EmreOzslu/K-l-Mahzeni/commit/65f74da6427300d6331788f230f49ed7b4579c13) başlangıç aşaması öncesindeki satırın sonradan gelen başlığı almasını engeller; virgül, tırnak ve satır sonu içeren adları geçerli CSV olarak kaçırır. Exact kaynakta beş satırın dokuz sütunu ve boş GPU alanı doğrulandı; sayısal ölçüm yöntemi ve canlı sürüm değişmedi.
- **B · Ash Brief:** “Oyuncu kayıtlarını değiştirmeden yükleme ekranını iyileştir” ve “Envanter panelini küçült, mevcut kaydı olduğu gibi bırak” kalıplarında koruma mevcut görev fişinde kayboluyor. Yerel adayla yedi karşılaştırma geçti; tam paket koşusu yapılmadığı için görev dalı değiştirilmedi.
- **C · Yayın zinciri:** [eae9b19](https://github.com/EmreOzslu/K-l-Mahzeni/commit/eae9b197b0905b2f5b3c047dcf219ee6b8ee892d) açık demo paketinin kurulabilirliğini beta dağıtımından önce sınayan bir doğrulama adımı ekler. YAML sırası ve Bash sözdizimi doğrulandı; test veya paketleme hata verdiğinde taklit akış durdu. Gerçek Actions yayını çalıştırılmadı. Workflow dosyasının sahiplik kapsamı ayrıca kapatılmadan main’e alınmamalı.

## 20 Aralık 19.15 TRT · Ölçüm sonu ve HUD korumaları

- **A · GPU ölçümü:** [37d2d00](https://github.com/EmreOzslu/K-l-Mahzeni/commit/37d2d009c78318466348d9d488e9e46022988fd0) kapanışta kalan GPU sorgularını temizler ve atılan sayısına ekler; hazır ölçümü muhafaza eder, hazır olmayana süre uydurmaz. Üç hazır olmayan sorgu, karma hazır/bekleyen, disjoint, uzantı yokluğu ve tekrarlanan duruş VM testinde geçti. Fiziksel GPU performansı ölçülmedi.
- **B · Ash Brief:** [accc81c](https://github.com/EmreOzslu/K-l-Mahzeni/commit/accc81c0296e1d891ee3e985df65fbd33958355f) “Minimap ikonunu, sosyal butonu, kademeyi ve kombat tuşlarını aynen bırak” gibi ortak korumaları planın değişiklik kapsamından çıkarır. Tam Node paketi ve 12 yeni regresyon geçti. 100 modül ve yayın korumaları değişmedi.
- **C · Yayın paketi:** [27bb293](https://github.com/EmreOzslu/K-l-Mahzeni/commit/27bb293c3c18302383c152fe6e28587a190a2d5f) için `python3 tools/tests/package_release_preflight.py` çalıştırılabilir. Büyük izli dosya reddedildiğinde çıktı oluşmaz; varlık küçültülünce aynı hedefte kaynak işareti, sürüm JSON ve dosya baytları doğrulandı. Test CI’a bağlanmadı; main ve canlı sürüm değişmedi.

## 20 Aralık 18.45 TRT · Dağıtım izni ve eksiksiz paket

- **A · Lisans denetimi:** Mevcut trafik dışı `python3 tools/lisans.py --kati --yol-farki` deneyi, kaynakları bilinmeyen iki sentetik `snd/` ve `vo/` dosyasını doğru dizin genel kuralıyla kayıtlı saydı. Bu kaynak veya ticari dağıtım izni ispatı değildir; gerçek seslerin lisanssız olduğuna dair bulgu yok. Sırada yayıma giren her ses için dosya/özet, izin ve kaynak kaydı. A dalı değişmedi.
- **B · Ash Brief:** [c952f51](https://github.com/EmreOzslu/K-l-Mahzeni/commit/c952f51b7cee2d740698bfb214697b58fef78766) Geri ve Çok Yakında dizilim isteklerini gerçek sınıf seçimi CSS dosyalarına yönlendirir; 3 olumlu, 5 karşı örnek ve bütün Node paketi geçti. Oyun CSS’si, 100 modül, kilitli HUD ve yayın korumaları değişmedi.
- **C · Depo bakımı:** [fd78e0e](https://github.com/EmreOzslu/K-l-Mahzeni/commit/fd78e0ef87141efc610cee0136c534ec9aabab97) beta paketi için bütün izlenen girdileri çıktı klasörünü oluşturmadan doğrular. 25 MiB + 1 bayt sentetik son dosya hata verince artık yarım `index.html` kalmadı; geçerli örnek dört beklenen dosyayı üretti. Yalnız ön doğrulama; sonradan yazma hatası atomikliği ve canlı CI çalışması doğrulanmadı. Main ve canlı sürüm değişmedi.

## 20 Aralık 18.15 TRT · Lisans deseni ve görev yönlendirmesi

- **A · Lisans denetimi:** [8e3b7b2](https://github.com/EmreOzslu/K-l-Mahzeni/commit/8e3b7b2920002d1d8c2b76a80433e7c1ee6fd9d3) isteğe bağlı `python3 tools/lisans.py --yol-farki -v` ekler. Kök `*.glb` deseni eski `fnmatch` ile alt klasörlere taşarken, yeni teşhis bölüm sınırlarını ayrı sayar. 10 eşleme + 3 örnek dosya kontrolü; mevcut çıktı ve `--kati` sonucu eş. Tam depo lisans kapsamı ve ticari haklar bu örnekten çıkarılmaz; krediler ve yayın kapısı değişmedi.
- **B · Ash Brief:** [5c4e291](https://github.com/EmreOzslu/K-l-Mahzeni/commit/5c4e29185ff58ea4e77a3e80bc0d8c3966b08b8d) hedef kilitlenince görünen kare panelin Türkçe isteklerini doğru dosyaya yönlendirir. Tam Node paketi ve 9 yeni kontrol geçti; yayın/ana dal talimatları ve minimap/kombat korumaları geçerli.
- **C · Depo bakımı:** Bakım rehberinden çıkan dört yerel belge bağlantısı ve CI kapsamı zaten doğru. Bu turun C değişikliği yalnız rapordur. Hiçbir hat ana dalı veya canlı yayını değiştirmedi.

## 19 Aralık 02.45 TRT · Model yükleme ve çift Android paketi

- **A · GLB:** [Gerçek r147 WebGL provası](https://github.com/EmreOzslu/K-l-Mahzeni/commit/e680f69dd20572f547246b8bffac69810185835e): İki gerçek modelde toplam 12 yazılım çizimi; HTTP gzip aktarımda toplam 2.475.929 B azalttı, rig/çizim sayıları aynı. Yerel kısa örnek hız artışı kanıtlamadı. Daha önceki Python gzip dosya boyutları farklı uygulama çıktısı olduğundan bu tabloyla karıştırılmamalı. Yeni format ve canlı ayar yok.
- **B · Ash Brief:** [Edilgen Türkçe teslim kısıtları](https://github.com/EmreOzslu/K-l-Mahzeni/commit/c3748df872c571f48c7d5018fb6b0e5f40b9a3a9). “Canlıya alınmasın”, “yayınlanmasın” ve “ana dala alınmasın” korunuyor. 10 yeni örnek ve mevcut testler geçti; araç yetki üretmez.
- **C · Bakım:** `python3 tools/tests/android_release_pair.py --apk <apk> --aab <aab> --root <kaynak> --commit <SHA>` iki paketin de aynı kaynak ağacıyla eşleşmesini doğrulamadan özet çıkarmaz. 7 çift, 16 paket, 9 imza arama ve 7 bağlantı testi geçti. Kaynak SHA operatör girdisidir; yayın imzası ve cihaz kurulumu ayrı. Yeni doğrulayıcı CI'a bağlanmadı, sabit `apk-latest` değişmedi.

## 19 Aralık 02.15 TRT · Üç hat kontrolü

- **A · Model aktarımı:** [Tam GLB deneyi](https://github.com/EmreOzslu/K-l-Mahzeni/commit/d31483533d157dfc9eaec4e3815e4f924073c278): gzip-6, Şövalye ve Cadı toplamında Zstandard -8’den 109.878 B daha küçük. İki model eş baytlarla açılıyor ve kaynak rig testi aynı. Oyun biçimi değişmedi; sonraki adım soğuk tarayıcı yüklemesini ayrı ölçmek.
- **B · Ash Brief:** [Türkçe yayın reddi](https://github.com/EmreOzslu/K-l-Mahzeni/commit/c9d35f498a6f5c215120394ad29ff4f858187ef3): “Yayına alma” ve “yayımlama” açık canlı komutu ile çelişse bile korunuyor. Altı yeni kontrol ile mevcut paket geçti; yalnız görev dalı değişti.
- **C · Android kabulü:** İmza dosyası seçimi 9/9, arşiv içeriği 16/16 çevrimdışı test geçti. Bunlar sahte imza seçimi ve yerel denetimler; APK/AAB yayın atomikliği veya cihaz kurulumu değil. Sabit yayın bağlantısını değiştirmeden, iki paketin doğrulamasını dağıtımın önüne alma konusu açık. CI, ana dal ve canlı sürüm değişmedi.

## 19 Aralık 01.45 TRT · Üç hat kontrolü

- **A · Açık repo:** `6169792` hâlâ mevcut. [Kabul kaydındaki kayıpsız alt aralık deneyi](https://github.com/EmreOzslu/K-l-Mahzeni/blob/6169792ef537ec70bc408fe650e7e89cb8054ec3/docs/ACIK_ARAC_KABUL.md) bir üretim GLB değişikliği değil. Sıradaki geçiş gerçek açılış, bellek ve rig A/B.
- **B · Görev Atölyesi:** [74004b5](https://github.com/EmreOzslu/K-l-Mahzeni/commit/74004b5bcac11a2e7c2b24a52315e7fc71b63112) üçüncü şahıs korumalarını fişe taşıyor: “HUD değişmesin”, “Minimap bozulmasın” ve paylaşılan virgüllü listeler. Beş olumsuz ve bir olumlu örnek ile mevcut Node testleri geçti; ana dal/yayın yetkisi değişmedi.
- **C · Depo bakımı:** Üç dalın uzak başları ve rapor hedefleri doğrulandı. Bu turun bakım değişikliği yalnız bu kayıttır; yayın workflow’ları ve üretim ayarları değiştirilmedi.

| Hat | Doğrulanan son durum | Sıradaki karar |
| --- | --- | --- |
| Açık kaynak pilotları | [Kabul defteri](https://github.com/EmreOzslu/K-l-Mahzeni/blob/codex/acik-repolar-mobil-qa/docs/ACIK_ARAC_KABUL.md): mobil QA, GLB, kapı/kayıt sırası, WebGL ve KTX2. Beş dokuda toplu KTX2 dönüşümü reddedildi. | Küçük mocap/rig aktarımı; lisans, eklem eşlemesi ve oyun içi duruş doğrulanmadan entegrasyon yok. |
| Ash Engine | [Görev Atölyesi](https://github.com/EmreOzslu/K-l-Mahzeni/blob/codex/ash-engine-gorev-atolyesi/tools/ash-brief/README.md): 100 kural, çevrimdışı arayüz ve CLI. [Karma Türkçe görev testi](https://github.com/EmreOzslu/K-l-Mahzeni/commit/68c27a0c6db0dada9d861f4b7f39a9b36184af3b): 8/19 → 19/19; eski 24 örnek ve 100 tetik testi geçti. | Üzerinde hiç çalışılmamış isteklerden kör değerlendirme; 8× hız iddiası yok. |
| Depo bakımı | [Bakım rehberi](GITHUB_BAKIM.md): salt okunur derleme, yayın tetikleri, APK imzası koruması ve belge bağlantı kapısı: 8 belgede 76 yerel hedef doğrulandı, 45 dış hedefe istekte bulunulmadı; 7 regresyon testi geçti. | Yayımdan bağımsız doğrulama kapıları; gerçek Android güncellemesi ve imza taşıması ayrı. |

## Açık repo örnekleri ve alınacak fikir

| Kaynak | Ashbelow’a uyarlama ve kabul koşulu | Almıyoruz |
| --- | --- | --- |
| [dorny/paths-filter](https://github.com/dorny/paths-filter#outputs) · MIT | Değişikliğin alanına göre ağır PR işlerini seç. Belge, HUD, Android, web, karma değişiklik, silme ve yeniden adlandırma test edilir. Belirsiz farkta geniş kontrol çalışır. | Hızlı zorunlu işin bütünüyle atlanması, gereksiz üçüncü taraf action veya ek yetki. |
| [lycheeverse/lychee](https://github.com/lycheeverse/lychee#license) · MIT/Apache-2.0 | Göreli belge bağlantısını yerelde kontrol et. Türkçe yol, kodlanmış boşluk, yanlış harf, silinen görsel ve Markdown başlığı için test. **Bu dalda, üçüncü taraf eklenti olmadan uygulandı.** | Dış sitenin 429/403 hatasını PR engeline çevirmek, beta bağlantılarını başka servise göndermek. |
| [GoogleChrome/web-vitals](https://github.com/GoogleChrome/web-vitals/blob/main/src/types/inp.ts) · Apache-2.0 | Ayar, çanta ve harita girişlerinde bekleme, işleme ve sonraki çizime kadar geçen süreyi yerel QA’da ayrı ölç. Yerel 100 ms yük testinde doğru aşamayı gösterebilmeli; destek yoksa bunu söylemeli. | Üretim telemetrisi veya giriş tepkisini fiziksel FPS saymak. |
| [KhronosGroup/glTF-Blender-IO](https://github.com/KhronosGroup/glTF-Blender-IO#continuous-integration-tests) · Apache-2.0 | Örnek aksesuarı dışa aktar, glTF’i doğrula, kemik/yuva, ölçek, bind matrisi, malzeme ve üç r147 referans karesini karşılaştır. Kasıtlı pelvis ya da bind bozulması testi düşürmeli. | Blender eklentisini fork etme, yeni formatları topluca oyuna alma veya mevcut animasyonu/kollizyonu değiştirerek testi geçme. |

Dallar birbirinden bağımsızdır. Raporda **aday**, **doğrulandı**, **reddedildi** ve **yayında** farklı durumlar olarak kaydedilir. Bu turda ana dal veya canlı sürüm değişmedi.

## 17 Aralık · İkinci tur doğrulama

| Hat | Kanıt | Sonraki adım |
| --- | --- | --- |
| Ash Engine | [f42d110](https://github.com/EmreOzslu/K-l-Mahzeni/commit/f42d11057955e2109e634ff0e46d025c713500d5): Devam maddelerinin görev fişinde korunması 2/14 → 14/14. 100 tetik, 24 temel ve 19 karma örnek ile çevrimdışı derleme geçti. | Bu ölçüm model hızını veya genel doğruluğu temsil etmez. Yeni örnekler korunur. |
| Mocap/rig | [5b22c7b](https://github.com/EmreOzslu/K-l-Mahzeni/commit/5b22c7b7b532488f756185212bb4668ee75beee6): 2 gerçek GLB, 17 sınıfa özgü klip kaydı (16 kaynak hareket), 119 poz. Kök ve dokuz alt gövde kemiği sabit; Şövalye bot manşetinde en çok 0,000829 sahne birimi sapma, Cadı’da sıfır. | Görsel oyun içi kabul, gerçek beceri tetikleri ve fiziksel performans ayrı. |
| APK | Yerel sahte GitHub CLI ile dört senaryo: yeni yükleme başarısızsa mevcut akış önceki paketi kaldırmış olabiliyor; benzersiz sürüm etiketi eskiyi korudu ve yayın etiketini derlenen commit’e bağladı. [GitHub CLI](https://cli.github.com/manual/gh_release_create). | Sabit apk-latest bağlantısını bozmayan geçiş, APK/AAB eşleşmesi ve gerçek cihaz yükseltmesi doğrulanmadan workflow değiştirilmez. |

Bu teslim yalnız görev/test dallarına ve bakım raporuna aittir. Ana dal veya canlı yayın değiştirilmedi.

## Android bakım düzeltmesi · 17 Aralık 21.32

İmza aramasının önceki Bash satırı tırnakları yutarak gerçek jq’da derleme hatası veriyordu; sahte CLI önceki testi yanlış geçirmişti. Yeni ad araması `jq --arg` kullanır, tüm sayfaları eşler ve iki dosya da benzersiz doğrulanmadan indirmez. Yok, çift, geçersiz kimlik, ağ/komut ve parola hataları güvenli şekilde durur; **9 yerel regresyon**, YAML ve Bash sözdizimi geçti. `python3 tools/tests/android_signing_lookup_test.py`. Gerçek imza bilgisi, donanım veya canlı yayın kullanılmadı. Sabit APK bağlantısının güncellenmesi hâlâ üretim dışı doğrulama gerektirir; mevcut dağıtım adımları değiştirilmedi.

### Sabit APK bağlantısı ve cihaz provası

Sabit sürüm sayfası 200 ve eski indirme URL’si 302 döndürdü; CDN bağlantısı zaman aşımına uğradığından tam APK dosyası ve sertifika yeniden doğrulanmadı. Ayrı bir prova modeli on hata/başarı senaryosunda hiçbir arşiv dosyasını silmedi. Ancak GitHub aynı sürümde iki eş adlı dosyaya izin vermediğinden art arda iki ad değiştirme atomik değil; geçici 404 ve geri yükleme hatası mümkün. [GitHub varlık API’si](https://docs.github.com/en/rest/releases/assets). Bu nedenle sabit canlı bağlantı, etiket ve yayın adımları değiştirilmedi.

1. Onaylı eski paket ve aday için `apksigner verify --print-certs` ile aynı SHA-256 imzacıyı; `apkanalyzer manifest application-id` ile aynı uygulamayı ve `manifest version-code` ile adayın daha yüksek olduğunu doğrula. Kaynağın indirme özeti ve paket özeti eşleşmeli. [apksigner](https://developer.android.com/tools/apksigner) · [apkanalyzer](https://developer.android.com/tools/apkanalyzer).
2. Kişisel kaydı olmayan, ayrılmış Android test profilinde eski sürümde çevrimdışı QA karakteri oluştur; bir eşya tak, bir ayarı değiştir. Sonra `adb install -r aday.apk` ile üstüne kur; uygulamayı silme, veriyi temizleme, sürümü zorla düşürme. [ADB](https://developer.android.com/tools/adb).
3. Sürüm kodu artmalı, QA karakteri/eşyası/ayarları açılış ve ikinci yeniden başlatma sonrası korunmalı. Hata olursa dur. Eski dağıtım dosyasını geri açmak, yeni paketi zaten yükleyen cihazı geri almaz; bu cihazlar için daha yüksek kodlu düzeltme gerekir.

## 17 Aralık 21.45 · Üç hat

| Hat | Doğrulama | Açık sınır |
| --- | --- | --- |
| Ash Engine | [310b272](https://github.com/EmreOzslu/K-l-Mahzeni/commit/310b272b23d34fd5ad77190d7bc8443b57060ccd): “Testler geçerse / onay verirsem / kota yenilenince” gibi önkoşullu talepler hemen ana dala/yayına alınacak iş sayılmıyor. Ayrı 17 örnekte 7/17 → 17/17, önceki 100 tetik ve 57 regresyon ile çevrimdışı üretim geçti. | Görev fişi önkoşulu kendi gerçekleştirmez veya doğrulamaz; model hızı ölçümü değil. |
| Açık araç | [2865694](https://github.com/EmreOzslu/K-l-Mahzeni/commit/2865694972b316e5bb20b2f12d565f3782fc7db9): gerçek HUD tuşuna dokunma dahil 7 tarayıcı testi; Yuka bağımlılığı 60 düşmanlı yerel karşılaştırmada reddedildi. | 76/1048 geçersiz çapraz yön için yerel aday var; gerçek mahzen ve fiziksel FPS ayrı. |
| Depo bakımı | [5ae9326](https://github.com/EmreOzslu/K-l-Mahzeni/commit/5ae9326d6c028edc51b1c11a9833b9ddfaa7b21a): Android imza aramasının dokuz sentetik testi, kimlik bilgisi alınmadan önce çalışan adım olarak iş akışında. Yerel çalıştırma, adım sırası ve sözdizimi geçti. | Canlı GitHub Actions, APK değişimi, fiziksel yükseltme ve ana dal bu turda çalıştırılmadı. |

## 17 Aralık 22.15 · Üç hat

| Hat | Doğrulama ve karar | Kalan sınır |
| --- | --- | --- |
| Açık araç | [c76b918](https://github.com/EmreOzslu/K-l-Mahzeni/commit/c76b9186c1be7291fbc45417e7870292a2219c54): Mahzen 1, 2 ve 4’ün gerçek haritalarında 16.510 yön kararı ve 180 seçili takip denemesi. Basit köşe kontrolü 538 geçersiz öneriyi giderdi; Mahzen 2’de 28 → 26 varışla geriledi, bu nedenle aday oyuna alınmadı. | Aynı sabit örneklerde yaratık genişliğine göre ara hedef, sonra doğal savaş gözlemi. Yuka ve basit yama devre dışı. |
| Ash Engine | [0c62e8d](https://github.com/EmreOzslu/K-l-Mahzeni/commit/0c62e8da745d9599e24eddb1e0c99487cee92c59): README örneğindeki “main’e pushla” ve komut tanımı soruları, gerçek yayın isteği olarak işaretlenmiyor. 23 yeni örnek 10/23 → 23/23, 100 tetik ve önceki 74 örnek, yerel HTML üretimi geçti. | Türkçe kalıp testi; bir ajana, Git’e veya gerçek yayına izin vermez. |
| Android bakım | [cf92d44](https://github.com/EmreOzslu/K-l-Mahzeni/commit/cf92d44390b54c2df308bff9e0043afea347d491): APK açılış dosyası ve oyun varlıkları yayın adımından önce kaynakla bayt bayt karşılaştırılıyor. 8 içerik senaryosu ve 9 imza arama regresyonu; gerçek kaynak ağacından hazırlanan test ZIP’inde 1.385 oyun dosyası eşleşti. | Test ZIP’i imzalı APK değildir. GitHub Actions, gerçek paket yükseltmesi ve canlı yayın çalıştırılmadı. Kontrol eski APK’nın silindiği adımı yeniden tasarlamaz; o adımı bozuk pakette çalıştırmaz. |

İki doğrulama ve bir kabul edilmeyen oyun adayı; üç görev dalında raporlandı. Ana dal ve canlı web/APK değişmedi.

## 17 Aralık 22.45 · Üç hat

| Hat | Doğrulama ve karar | Kalan sınır |
| --- | --- | --- |
| Açık araç | [9f72691](https://github.com/EmreOzslu/K-l-Mahzeni/commit/9f72691a0a778f2426c1e4929139b372d61f9dc3): 15 atlas, 1.235 geçerli hücre; mevcut 554 sağlam/404 tarayıcı testi geçti. Kayıpsız WebP denemesinde 5.203.992 → 3.956.374 B (%24); 15/15 çözülmüş RGBA eşit. | Yeni format oyuna alınmadı. Açılmış piksel alanı aynı; FPS iddiası yok. Gerçek CSS görünümü ve hata akışı sonraki kabul kapısı. |
| Ash Engine | [ef96fc8](https://github.com/EmreOzslu/K-l-Mahzeni/commit/ef96fc8017169074b5331f4f2c28e36864491dbb): “Minimap, ayarlar ve FPS raporuna dokunma” gibi kısa listelerde ortak koruma fiili tüm alanlara uygulanıyor. Altı yeni senaryo, mevcut 100 modül ve önceki regresyonlar, yerel HTML üretimi geçti. | Kısa ve tanınan koruma kalıpları; genel Türkçe anlam garantisi değil. |
| Android depo bakımı | [29bf067](https://github.com/EmreOzslu/K-l-Mahzeni/commit/29bf0670107e8ca5aca99a3d02eff758dccb0251): Play AAB dosyası da yüklemeden önce denetleniyor. 16 çevrimdışı vakada bozuk/eksik/farklı içerik reddedildi; bozuk AAB sahte GitHub CLI’ye hiç ulaşmadı. APK adımları aynı kaldı. | Yama yalnız görev dalında. Bir başkasının ürettiği mevcut paketleri doğruladık; yeni dağıtım tetiklenmedi. |

### Gerçek mevcut yayın kanıtı

- **Ana dal `111d556`:** [Derleme](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50117789496), [açık web](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50117789579) ve [Android 819](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50117789896) çalışma kayıtları başarılı. Açık web HTML sürüm dizgisi ve `version.json` aynı SHA’yı döndürdü.
- [Mevcut Android sürümünün](https://github.com/EmreOzslu/K-l-Mahzeni/releases/tag/apk-latest) APK ve AAB dosyaları indirildi. İkisi de GitHub SHA-256 özetine karşı doğrulandı. Her paketteki **1.385 oyun dosyası**, farklı arşiv yollarına rağmen `111d556` kaynakla bayt bayt aynı. Bu kontrol paket içeriği içindir; imza/cihaz yükseltmesi, fiziksel FPS ve kapalı beta teyidi değildir.
- Ana dal ve canlı web/APK bu turda değiştirilmedi.

[Açık demo ve tarayıcı ek doğrulaması](https://github.com/EmreOzslu/K-l-Mahzeni/commit/722d9d6351087f4ffb24efb1684ba56973830a5b): 15 atlasın ham RGBA’sı eşit, fakat Chromium 151 Canvas kompozit piksel eşitliği geçmedi. **WebP oyuna alınmadı.** Aynı PNG yolu açık webde bulunsa da 556 tekrar-deneme satırı açık demo HTML’inde yok; doğal oyuncu etkisi henüz doğrulanmadı.

## 17 Aralık 23.06 · Açık demo ikon toparlanması

Canlı demo HTML’inin yerel kopyası ve tam oyun derlemesi (`111d556`), 851×393/DPR2 Chromium: Çanta açıkken Zincir Zırh atlasına tek geçici 404 uygulandı. İlk açılışta iki sürümde de yedek çizim kaldı. 1,5 saniyeyi aştıktan sonra çantayı yeniden açınca mevcut demo **1 toplam istekle** yedekte kaldı, tam oyun ve [paket adayı](https://github.com/EmreOzslu/K-l-Mahzeni/commit/4852ff05e964fac967d9c02e5f3327e1f5f6cde2) **2 toplam istekle** doğru 556 kesitini geri getirdi. Kapalı çantada ve erken açılışta ek istek yok. Yanındaki kılıç ve eşya kayıtları aynı. Adayın 556 modülü test edilen HTML ile paketleyicinin çıktısında birebir eşleşti.

Paketleyici sadece 556’nın yükleme bloğunu kamu derlemesinde eşliyor. Üretilmiş `demo/index.html` dosyasına, form/erişim akışına, PNG setine veya beta derleyicisine dokunulmadı. 5 paketleme ve 5 Node regresyonu geçti. Gerçek demo allowlist paketleme ve ayrı beta assemble yerelde çalıştı. Ana dal/canlı değişmedi; fiziksel telefon testi yok. İki gerçek önizleme sahnesi ayrıca giriş gerektirmeyen yerel HTML olarak Emre’ye teslim edildi.

## 18 Aralık 00.15 · Üç hat

| Hat | Doğrulama | Sonraki adım |
| --- | --- | --- |
| Açık araç / ses | [Ses paketlerinin kaynak ve yayın ayrımı](https://github.com/EmreOzslu/K-l-Mahzeni/commit/4d4fd421d681264be107ddd8699d130adfc24366): 1.338 varlıkta 250 eksik belge eşlemesi. Bunların hepsi lisanssız demek değil. İki eski Suno parçası yerel beta paketinde var, açık demoda yok. | Ticari paket kesilmeden iki kaydın üretim planını belgele veya onları paketten çıkar. Kaynak doğrulaması olmadan yeni kayıt ekleme. |
| Ash Engine | [Kişisel onay koşulları](https://github.com/EmreOzslu/K-l-Mahzeni/commit/252bbdc9e7b3d5e5acd0aaf7321b9352a9af2129): “Beğenirsem uygula” doğrudan uygulama ya da teslim sayılmıyor. Sekiz onay koşulu önceki sürümde 0/8, adayda 8/8; üç olumlu komut, bir yalnız koşullu uygulama ve önceki testler geçti. | Diğer farklı Türkçe olumsuz/koşullu kalıpları ayrı örneklerle dene. Araç Git veya yayın izni vermez. |
| Depo bakımı | Ash Studio ana dal c0119a4 için [AshIntegration](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50148805509), [derleme](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50148805630) ve [web](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50148805560) sonuçları başarılı. | Açık demo ikon düzeltmesi ve Android yayın denetimi ayrı bakım dalında; Studio yayını bunları içermez. Yeni APK çalıştırılmadı. |

Bu turda ana dal, canlı ayarlar ve varlık dosyaları değişmedi.

## 18 Aralık 00.45 · Üç hat

- **Açık araç:** Ash580, Heavy589 ve Live583 için depodaki kaynak notlarıyla iki yerel paket yeniden kuruldu. Paket başına yalnız üç CREDITS.md farkı (toplam 5.370 B); mevcut HTML, erişim akışı, varlıklar ve sesler bayt düzeyinde aynı. Bu, yalnız üç metin dosyasının taşıma adayı; eski müziklerin kullanım hakkı denetlenmiş sayılmaz.
- **Ash Engine:** [“Sadece planı hazırla” ve “ana dala geçme” regresyonları](https://github.com/EmreOzslu/K-l-Mahzeni/commit/d876cbc58679b538ede2356fd64786d428e8649f) için yedi yeni test ve mevcut testler geçti. Olumlu “planı hazırla ve pushla” ile “ana dala al ve yayınla” korunuyor. Bu karar özeti herhangi bir Git yetkisi vermez.
- **Bakım:** Gerçek açık demo paketleyicisi ve gerçek kapalı beta assemble yolu ayrı A/B denendi. Beta listesi 1.377 → 1.380; iki kalıcı manifest mevcut sekiz dosyalık bakım iddiasının kapsamına girmediği için bu turda yazılmadı. Sonraki adım iki manifest için ayrı kapsam ve paket kontrolleri. Ana dal ve canlı dağıtım değişmedi.

## 18 Aralık 01.15 · Üç hat

- **Açık araç:** Yerel Brorest simülasyonunda 15 çevrimiçi durum ve 18 senkronizasyon kontrolü, 10 kayıt izolasyonu, 8 geri yükleme testi, otomatik kayıt ve parti oylaması geçti. Paketli P041 fonksiyonları iki yönde sentetik 120 ms, sıra değişimi, tekrar ve kayıpta doğrulandı; gerçek ağ gecikmesi veya canlı iki oyuncu testi değil. Yeni bağımlılık yok.
- **Ash Engine:** d876cbc görev dalının önceki plan ve ana dal korumaları tekrar kontrol edildi; bu turda yeni uygulama değişikliği eklenmedi.
- **Bakım:** [Açık araç dalının güncel CI denemesi](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50159710892) sözdiziminden geçti ve üretilen index.html kontrolünde durdu. [Önceki](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50142731102) ve [kare sayaç dalı](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50127648907) denemeleri de aynı adımda durmuş. Son kaynak notu commitinin farkı yalnız Markdown; bu dosya derleme engelinin başlangıcı değil. Yayıncı doğrulaması olmadan üretilen index.html yenilenmedi. Ana dal/canlı değiştirilmedi.

## 18 Aralık 03.45 · Üç hat

- **Açık araç:** 920c207 için korumalı yerel HTML ile Descent kabulü 26/26; iki gerçek localhost WebSocket, sentetik maç durumu ve yeniden bağlanma. Canlı oyuncu veya fiziksel cihaz testi değil.
- **Ash Engine:** Canlı sürümü göndermeme ve çıkmama yönündeki konuşma dili kalıpları altı olumsuz ve dört olumlu/bağlam örneğiyle denetlendi. Ana dal talebi, canlı yayın talebinden ayrı kalır; araç işlem yürütmez.
- **Bakım:** Bağımsız yayın işi 920c207 için [AshIntegration](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50192937068), [derleme](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50192936635), [web](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50192936714) ve [Android](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50192936589) başarılı. Açık demoda version.json aynı commit. Eski açık araç dalının üretilen index farkı ayrı dal sorunu; bu kontrolde yeniden derlenmiş dosya veya ana dal yazılmadı.

## 18 Aralık 04.15 · Üç hat

- **Açık araç:** 920c207 için 131.220 örnekte yerel ve korumalı saldırı alanı sorgusu, aynı analitik uyarı sınırıyla eşleşti. Bu sonuç görsel veya fiziksel performans testi değildir.
- **Ash Engine:** “Üretime alma”, “deploy yapma” ve “canlıya taşımayın” dahil yedi koruma/olumlu/alıntı sınırı geçti. Ana dal talebi canlıdan ayrı değerlendiriliyor.
- **Bakım:** Köz Baskısı 920c207 sürümü için GitHub yayın metaverisindeki ikili karmalar kaydedildi. APK: `a60e30d470fa42ec07321fd126e3706a14c1987163ce18e12c4bc395ea14c69d` (119.589.694 B), AAB: `a848c1821f47f55cd0f76bdae0de334fb6c9dce52d1e24a5e113a04ff38493e6` (100.530.163 B). Bunlar yayın sağlayıcısının SHA-256 değerleri, bağımsız indirme/imza veya cihaz kurulumu değil. Ana dal ve canlı ayarlar değiştirilmedi.

## 18 Aralık 04.45 · Bağımsız Android paket doğrulaması

- **Açık araç:** Köz Baskısı kaynak işareti APK ve AAB'deki oyun HTML'inde birer kez bulundu. İki oyun HTML'inin SHA-256 değeri aynı; kapalı beta Bestiyer folyoları iki Android arşivinde de bulunmadı.
- **Ash Engine:** Son yerel regresyon kontrolünde 7 plan/ana dal, 10 canlı yayın dili ve 7 üretim dili sınırı yeniden geçti. Yeni yönlendirme kuralı eklenmedi.
- **Bakım:** 920c207 yayınındaki yayımlanmış APK ve AAB ayrı indirildi. Önceden not edilen iki GitHub SHA-256 değeriyle birebir eşleşti, ZIP bütünlük kontrolü geçti. Cihaza kurulmadı ve imza zinciri için ayrı bir doğrulama yapılmadı. Ana dal veya canlı ayarlar değiştirilmedi.

## 18 Aralık 05.15 · Üç hat

- **Açık araç:** Yayımlanmış APK ve AAB'de oyun varlıklarının tamamı yol ve dosya baytı olarak aynı (**1.384/1.384**). Dört mevcut ses kaynak notu iki pakette de var; bu, web paketlerine veya ticari lisansa ilişkin yeni bir doğrulama değil.
- **Ash Engine:** [Dokuz yeni bağlaç senaryosu](https://github.com/EmreOzslu/K-l-Mahzeni/commit/853ff60fcf46b624854d3853190ee663d9f9f1be) ve mevcut testlerin tamamı yerelde geçti. “Main'e pushla ve canlıya çıkmayalım” yalnız ana dalı işaretliyor; “üretime alma ve deploy et” çelişkisinde yayın işaretlenmiyor. Araç işlem yapmaz.
- **Bakım:** Bir önceki turda indirilen `920c207` AAB, Java JarFile doğrulaması açıkken tüm META-INF dışı dosyalar okunarak sınandı: **1.719 imzalı, 0 imzasız**. İmzacı sertifika SHA-256: `7ad506d4605cac98ed1b29e38e0b38d9db3dca2bb2f98672f164972a92315654`. Bu, arşiv imzasının kendi sertifikasıyla doğrulanmasıdır; sertifikanın Google Play'de kayıtlı beklenen anahtar olduğu, APK imzası ve cihaz kurulumu henüz doğrulanmadı. Ana dal ve canlı dağıtım değiştirilmedi.

## 18 Aralık 05.45 · Android imzası ve müzik envanteri

- **Açık araç:** Yayımlanmış APK ve AAB içindeki eski `boss_music.mp3` ve `dungeon_music.mp3` dosyaları iki pakette de mevcut (toplam 3.383.034 B). Ticari hak doğrulaması henüz yok. Hangi ayarda çaldıkları denenmedi; dağıtım değiştirilmedi.
- **Ash Engine:** “Ana dala almayalım”, “ana dala dokunmayalım” ve “dağıtıma çıkarma” için [dokuz ek sınır](https://github.com/EmreOzslu/K-l-Mahzeni/commit/cf1069ae4b0cabb340f8445ab676e9c06c0dff15), mevcut testlerle birlikte yerelde geçti.
- **Bakım:** [Android'in APK v2 yöntemine](https://source.android.com/docs/security/features/apksigning/v2) göre yayımlanmış `920c207` APK’nın RSA/SHA-256 imzası ve 116 bölümden hesaplanan APK içerik karması yerelde doğrulandı. APK sertifika SHA-256 değeri AAB ile aynı (`7ad506d4605cac98ed1b29e38e0b38d9db3dca2bb2f98672f164972a92315654`). Bu, dâhili paket bütünlüğüdür; Play'de kayıtlı anahtar doğrulaması ve fiziksel cihaz kurulumu değildir. Main ve canlı dağıtım değişmedi.

## 18 Aralık 06.15 · Üç hat

- **Açık araç:** [Satış öncesi ses envanteri](https://github.com/EmreOzslu/K-l-Mahzeni/commit/099ff5146bcb22b5ebf9fc9c8496a3cc9246baf9) artık eski iki MP3 için süre, biçim ve SHA-256 içeriyor. APK HTML’inde iki dosyaya da atıf var. Hak belgesi ve çalma testi yok; hiçbir ses değiştirilmedi.
- **Ash Engine:** [Teslim soruları kuralı](https://github.com/EmreOzslu/K-l-Mahzeni/commit/efa946c1d22c12c0ab4d924c6d1b38470ff1071f): “Yayınla?” artık yayın isteği sayılmıyor; “APK hazır mı? Main’e pushla ve yayınla.” cümlesindeki gerçek talep korunuyor. 11 ek vaka ve mevcut yerel testler geçti. Araç yayın işlemi yapmıyor.
- **Bakım:** Yayımlanan APK’nın binary XML bildirimi ile AAB’nin [AAPT2 protobuf bildirimi](https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/tools/aapt2/Resources.proto#585) bağımsız ayrıştırıldı. Beş alan eş: `com.emre.kulmahzeni`, sürüm `1.6.822-beta1`, build `822`, minimum SDK `26`, hedef SDK `35`. Manifest eşliği fiziksel kurulum, Play kabulü veya tüm cihazlarda uyumluluk kanıtı değildir. Main ve canlı dağıtım değiştirilmedi.

## 18 Aralık 06.45 · Üç hat

- **Açık araç:** [1.384 varlıkta birebir tekrar bulunmadı](https://github.com/EmreOzslu/K-l-Mahzeni/commit/dbd969e07b66f71a7af1d64814cd26e6dd33ce49). En büyük sekiz kahraman modeli zaten gömülü WebP kullanıyor. Bir sonraki sıkıştırma denemesi Şövalye/Cadı modelinin geometri ve animasyon aralıklarını ayrı ölçmeli; bu turda kaynak varlık değişmedi.
- **Ash Engine:** [Dokuz ek uyarı vakası](https://github.com/EmreOzslu/K-l-Mahzeni/commit/406105fd9a64a7ce76f57b5ecd6481788176302d) ve önceki testler geçti; “Canlıya gönderme sakın” ile “ana dala dokunma şimdilik” önceki olumlu ifadeleri ilgili hedefte bastırıyor.
- **Bakım:** Yayımlanan `920c207` APK ve AAB’nin DEX dosyası (588.152 B) birebir aynı: SHA‑256 `da9539e940bbc9739e5feac4a26d50d7bab20c4b9e7e4a825ca18296f32b3fce`. İki arşivde de ayrıca paketlenmiş `.so` yok. Bu, cihaz veya mağaza kabul testi değildir; main ve canlı değişmedi.

## 18 Aralık 07.15 · Üç hat

- **Açık araç:** [İki kahraman için Zstandard ham parça deneyi](https://github.com/EmreOzslu/K-l-Mahzeni/commit/6169792ef537ec70bc408fe650e7e89cb8054ec3): doku hariç Şövalye %52, Cadı %48 küçüldü. Açılan baytlar aynıdır; GLB/oyun yüklemesi ve fiziksel cihaz ölçülmedi, yeni bağımlılık yok.
- **Ash Engine:** [Dokuz yeni hedef vakası](https://github.com/EmreOzslu/K-l-Mahzeni/commit/9e86a7b6ae5e74cbc30aee54bf1934eeca6270e3) ve önceki testler geçti. Ana dalı yalnız kontrol etmek test dalına göndermeyi ana dal işlemi saydırmıyor; açıkça önizleme istenirse canlı yayın işareti konmuyor.
- **Bakım:** `920c207` APK ve AAB’nin Gradle ve Kotlin paket metadata dosyaları ile iki Android başlangıç profil dosyası **4/4 bayt eş**. Arşivde Gradle eklentisi 8.6.1 görünüyor; profilin cihazda yüklenmesi veya performans artışı doğrulanmadı. Main ve canlı değişmedi.

## 18 Aralık 07.45 · Üç hat

- **Açık araç:** APK’deki iki tam GLB’yi (dokular dahil) kayıpsız ölçtüm. Şövalye 5.794.064 B → gzip 4.095.471 B, Zstandard 4.152.269 B; Cadı 3.147.832 B → gzip 2.310.981 B, Zstandard 2.364.061 B. Dört açma sonucu kaynakla bayt bayt aynı. Bu iki örnekte Zstandard gzip’i geçmedi. HTTP, cihaz ve yükleme süresi ölçülmedi; açık araç dalının başı değiştiği için o dala yazmadım.
- **Ash Engine:** [Dokuz açık/ertelenmiş teslim vakası](https://github.com/EmreOzslu/K-l-Mahzeni/commit/f4a58fa9bd98a6c904476f6fcc795b9ace71ddf4) ve önceki testler geçti. “Ben söyleyince” ile “Başla dediğimde” ifadeleri artık şimdiki ana dal/yayın talebi sayılmıyor; açık “şimdi” komutu korunuyor.
- **Bakım:** [Android iş akışı](https://github.com/EmreOzslu/K-l-Mahzeni/blob/920c2072edcaae098d4eb20c822f806f49e29135/.github/workflows/android.yml) eski `apk-latest` sürümünü yeni yükleme tamamlanmadan siliyor. GitHub CLI [üretme](https://cli.github.com/manual/gh_release_create) ve [üzerine yazma](https://cli.github.com/manual/gh_release_upload) belgelerine göre basit `--clobber` da yükleme hatasında eski dosyayı korumuyor. Aday: sürüme özel etiketi tüm dosyalar ve SHA doğrulandıktan sonra yayımlamak, sabit indirme bağlantısını ayrı ve geri alınabilir işaretçiden yönetmek. GitHub Release, mevcut link veya main değiştirilmedi.

## 18 Aralık 08.15 · Üç hat

- **Açık araç:** İki tam kahraman GLB’si yerel HTTP üzerinden hem düz hem gzip olarak masaüstü ve telefon boyutlu Chromium’da alındı: 8/8 açılan dosyanın boyutu ve SHA-256’sı kaynakla aynı. Bu ağ aktarımı kanıtıdır; GPU, gerçek telefon ve CDN ölçülmedi. Açık araç dalına yazılmadı.
- **Ash Engine:** [Sekiz yeni kabul senaryosu](https://github.com/EmreOzslu/K-l-Mahzeni/commit/f485cfbeec618780a7fe7d0de8729f87f2cf3242) ve tam mevcut kümeler geçti. “Eğer ben istersem” gibi varsayımsal izinler artık şimdiki yayına dönüşmüyor. Açık güncel izin çalışmaya devam ediyor.
- **Bakım:** Doğrulama sonrası sürüm işaretçisi değişim ve geri dönüş modeli yerel dosyalarda 6/6 geçti: eksik AAB, yanlış SHA, doğrulama sonrası kesinti, değiştirme öncesi kesinti, başarılı geçiş ve geri dönüş. Bu GitHub/Cloudflare uçtan uca test değildir; mevcut sabit URL, canlı sürüm ve main değiştirilmedi. Sıradaki şart: indirme adresini değiştirmeden işaretçinin gerçek barındırma davranışını izole test etmek.

## 18 Aralık 08.45 · Üç hat

- **Açık araç:** Depodaki Three.js r147 GLTFLoader ile düz ve gzip olarak gelen Şövalye/Cadı dosyalarını masaüstü ve telefon boyutlu Chromium’da açtım; dört A/B eşleşmesinde skin parçaları, kemik isimleri, ters bağ matrisleri ve raporlanan doku boyutları aynı. Bu poz/render veya fiziksel hız ölçümü değil; açık araç dalına yazılmadı.
- **Ash Engine:** [Mevcut görev dalından](https://github.com/EmreOzslu/K-l-Mahzeni/commit/f485cfbeec618780a7fe7d0de8729f87f2cf3242) çevrimdışı HTML derlendi. 100 modül listelendi, varsayımsal ve güncel yayın cümleleriyle iki gerçek JSON indirmesi doğru ayrıştı; sıfır ağ isteği görüldü. Yeni kod yok.
- **Bakım:** Yerel HTTP’de aynı sabit indirme adresinde eski → yeni → eski geçişi APK ve AAB için sınandı. 6/6 yönlendirme, tam indirme, Range ve HEAD senaryosu geçti. İşaretçi yanıtı önbelleğe alınmıyor; sürüme özel dosya alınabiliyor. Uzak GitHub/Cloudflare geçişi denenmedi; mevcut sabit URL ve main değiştirilmedi.

## 18 Aralık 09.15 · Üç hattın kabul notu

- **Açık araç:** Kaynak APK’dan alınan iki tam GLB, üretimdeki Three.js r147 yükleyicisiyle yerel Chromium’da üç açıdan çizildi. Masaüstü ve mobil emülasyonunda düz/gzip karşılaştırmasının **12/12** PNG karesi aynı; Şövalye her açıda 17, Cadı 7 çizim çağrısı yaptı. Bunlar statik pozlar ve yerel WebGL sonuçları; gerçek CDN, fiziksel cihaz ve animasyonlu sahne için ölçüm yok. Açık araç dalı önceki referanstan 32 commit ileride ve 22 geride olduğundan üstüne yazılmadı.
- **Ash Engine:** [Dokuz senaryoluk regresyon kümesi](https://github.com/EmreOzslu/K-l-Mahzeni/commit/23c251fd0d7b919436931d619718fff5be5e1119) ile tek tırnaklı ve örnek olarak verilen yayın komutlarının talep sayılmadığı doğrulandı. Normal kesme işaretleri ve ayrı cümledeki gerçek teslim komutları korunuyor; tüm önceki testler de geçti. Bu araç yayın izni vermez ve dağıtım çalıştırmaz.
- **Bakım:** `920c207` üzerinde [İngilizce README](https://github.com/EmreOzslu/K-l-Mahzeni/blob/920c2072edcaae098d4eb20c822f806f49e29135/README.md#L10) ve [Türkçe README](https://github.com/EmreOzslu/K-l-Mahzeni/blob/920c2072edcaae098d4eb20c822f806f49e29135/README.tr.md#L10) hem üst satırda hem kurulum anlatımında GitHub’ın `releases/tag/apk-latest` sayfasına gidiyor (dört bağlantı). Bu sayfa ile paylaşılmış `releases/download/apk-latest/KulMahzeni.apk` farklı adresler ve ikisi de eski etiket adından etkileniyor. Ayrı sürüm işaretçisi kararı alınırsa iki README’deki dört bağlantı güncellenmeli; önceden paylaşılmış GitHub adreslerinin korunması için eski etiket ve dosyası silinmemeli. README’ler, workflow, main ve canlı ayarlar değiştirilmedi.

## 18 Aralık 09.45 · Arşiv kapsamı ve sürüm tutarlılığı

- **Açık araç:** Yayımlanan Android arşivinin kahraman klasöründeki 66 GLB’nin tümü (8 sınıf gövdesi ve 58 diğer GLB) yerel olarak kayıpsız sıkıştırıldı. Kaynak toplamı 36.534.916 B, gzip-6 25.186.354 B, Brotli-4 24.463.323 B, Brotli-6 23.905.966 B. Her açılan dosya kaynakla aynı. Brotli-6 aynı gzip deneyinden 1.280.388 B daha küçük; bu APK boyutu, CDN davranışı veya FPS ölçümü değil. A dalı değiştirilmedi.
- **Ash Engine:** [56 ek kontrol](https://github.com/EmreOzslu/K-l-Mahzeni/commit/f8504d91592322aba9d2c90397f8adcc36fad324): yedi tırnak/kod biçimindeki örnekler ana dal veya canlı isteği sayılmadı; sonradan yazılan ayrı gerçek talep hâlâ doğru tanındı. Önceki testler de geçti. Yalnız test dosyası değişti.
- **Bakım:** Yerel HTTP’de yayın veya geri dönüş tam iki indirme arasına girince bağımsız sabit APK ve AAB adresleri farklı sürümler döndürdü. Bir kez okunup iki değişmez sürüm URL’sini veren tek manifest dosyasıyla her iki yönde de çift aynı sürümde kaldı. Paket çifti kullanan otomasyon için tek sürüm listesi gerekli; tek APK indirme akışı değişmek zorunda değil. Canlı sistem, GitHub Release ve main değiştirilmedi.

## 18 Aralık 10.15 · Sıkıştırma maliyeti, görev niyeti ve yayın bütünlüğü

- **Açık araç:** 66 GLB yerel Node/Zlib deneyi. Önceden arşivden çıkarılan dosyalarda 3 kodlama ve 5 açma turu medyanı: gzip-6 960 / 127 ms, Brotli-4 513 / 244 ms, Brotli-6 781 / 218 ms (66 dosyanın tamamı, seri CPU, disk ve ağ hariç). Tüm dosyalar birebir aynı döndü. Brotli-6 25,19 → 23,91 MB kazandırırken bu bilgisayarda toplam açma süresine ~91 ms ekledi. Statik, önceden sıkıştırılmış dağıtım adayı; istemciye yakın gerçek ağ/cihaz A/B olmadan varsayılanı değiştirme. A dalı ayrıştığı için dokunulmadı.
- **Ash Engine:** [Görev niyeti kontrolü](https://github.com/EmreOzslu/K-l-Mahzeni/commit/c7e3efde20e44302e90aa91bc1de08d0f1e0cde3): «Test dalına pushla mı dedim?» açıklama sorusu; «Tuşu düzeltir misin?» uygulanabilir istek. Ayrı, gerçek komut korunuyor. 16 yeni kontrol ve mevcut takım geçti; yayın yetkisi veya otomatik dağıtım eklenmedi.
- **Bakım:** Dondurulmuş yerel APK/AAB çiftinin her birinde tür, boyut ve SHA-256 doğrulandı. 5/5: orijinal çift geçti; APK veya AAB eksikliği, türlerin takası ve boyutu değiştirmeyen tek bayt sapması durduruldu. Üretim önerisi: imzalı paketleri mevcut kontrollerden geçir, iki dosyayı sürüme sabitle, güvenilir yayın manifestine tür/boyut/SHA-256 ekle ve yalnız çift hazırsa işaretçiyi terfi ettir. Hash doğrulaması tek başına imza veya kaynak doğrulaması değildir. Canlı iş akışı ve paketler değişmedi.

## 18 Aralık 10.45 · Varlık tekilleştirme, not niyeti ve yayın kapısı

- **Açık araç:** Mevcut Android arşivindeki 1.384 oyun varlığının tamamı SHA-256 ile karşılaştırıldı; ayrı dosyalarda birebir kopya bulunmadı. 66 kahraman GLB’sindeki 33 gömülü resim başvurusunda tek özdeş grup vardı: çıkarılabilir ham yük üst sınırı 8.024 bayt. Bu nedenle toplu tekilleştirme, yeniden paketleme veya loader değişikliği önerilmiyor. Sonraki adım: doku çözünürlüğü ve piksel eşliği ayrı pilot. A dalı değiştirilmedi.
- **Ash Engine:** [13 not/komut regresyonu](https://github.com/EmreOzslu/K-l-Mahzeni/commit/678aed58c4dd272a87f5115b582b22310348a011) geçti. «Not düş: mainle pushla ve yayınla» yürütme veya yayın talebi olarak işaretlenmez; ayrı, doğrudan talep sayılır. Önceki testler de geçti. Yalnız görev dalı değişti.
- **Bakım:** [Android iş akışı](https://github.com/EmreOzslu/K-l-Mahzeni/blob/920c2072edcaae098d4eb20c822f806f49e29135/.github/workflows/android.yml#L1-L17) ve [derleme kontrolü](https://github.com/EmreOzslu/K-l-Mahzeni/blob/920c2072edcaae098d4eb20c822f806f49e29135/.github/workflows/check.yml#L1-L19) aynı `main` push’unda ayrı tetikleniyor; Android yayını derleme kontrolünün başarısını beklemiyor. `assets/**` veya `android/**` tek başına Android’i çalıştırıyor, ayrı derleme kontrolünü tetiklemiyor. Altı yol profili yerelde kontrol edildi. Son [Android](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50192936589) ve [derleme](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50192936635) turlarının ikisi de başarılı; bu gözlenen bir yayın hatası değil, açık bir kontrol boşluğu. Öneri: Android workflow’unda tam aynı SHA için ortak doğrulama işi, ardından APK/AAB doğrulama, en son terfi. Workflow, main ve canlı ayarları değiştirilmedi.

## 18 Aralık 11.15 · Doku kalitesi, sayısal istekler ve aynı commit kuralı

- **Açık araç:** Android arşivinde 515 PNG/JPEG/WebP/AVIF dosyasının boyutları okundu. Tümünü aynı anda RGBA8 tutmak teorik olarak 495 MiB (tam mip zinciriyle 660 MiB) eder; bu gerçek VRAM veya aynı anda yüklü doku sayısı değildir. Üç 1024² ortam yüzeyi 768² ve 512² olarak yerel örneklendi. Doku başına RGBA8 4 → 2,25 / 1 MiB; fakat kaynakla birebir aynı değil. 512² yanık zeminde ince lifler gözle görülür bulanıklaştı (21,4 dB); kayıpsız WebP ile tekrar paketlenen altı adayın beşinde aktarım boyutu büyüdü. Genel küçültme reddedildi. Sonraki adım: aktif sahne doku setini sayıp yalnız GPU sıkıştırma adayını A/B denemek.
- **Ash Engine:** [Altı sayısal kapsam kontrolü](https://github.com/EmreOzslu/K-l-Mahzeni/commit/4cd43e1de38f4f08cf63208b4f62b1f556f9a50c) geçti. «Müzik sesini %20 azalt ama kasaba ve binek seslerini değiştirme» artık uygulama niyeti, ölçü ve korunan kapsamı birlikte tutuyor. «Azaltma» uygulama isteği değil. Önceki testler geçti; yalnız görev dalı değişti.
- **Bakım:** Yayın kapısının yerel modeli 541 senaryo çalıştırdı; yalnız derleme kontrolü başarılı, APK ve AAB doğrulanmış ve üçü de aynı SHA olduğunda geçiş verdi. Atlanmış/iptal edilmiş kontrol, eski commit ve eksik dosya geçemedi. Uygulama için mevcut Android workflow’unda aynı commit’i doğrulayan bir ön iş, iki paket için doğrulama ve yalnız sonra sürüm terfisi öneriliyor. Bu bir politika simülasyonu; GitHub workflow'u veya canlı dağıtım değiştirilmedi.

## 18 Aralık 11.45 · Aktif dokular, cümle içi sınırlar ve yayın ön kontrolü

- **Açık araç:** Ana dalın yerel oyun derlemesi Chromium/SwiftShader’da Mahzen 1 ve 5’te çizildi. Çizimdeki malzeme doku başvuruları düşük profilde Şövalye ile 27/34, orta profilde Cadı ile 49/79; çizim sonrası Three.js doku sayaçları 121/138 ve 157/230. İlk ölçü görünen çizimlerin malzeme başvuruları, ikincisi renderer sayacı; ikisi de donanım VRAM/FPS ölçümü değil. Sınıf ile kalite birlikte değiştiğinden bu örnekler kalite karşılaştırması değildir. Sonraki pilot: aynı sınıf/sahne, iki profil, en ağır dokuların kaynak/codec eşlemesi. A dalı değişmedi.
- **Ash Engine:** [Altı kapsam testi](https://github.com/EmreOzslu/K-l-Mahzeni/commit/d941b227fa487a2d815c9031b5b70e3e45287716) ve önceki test paketi geçti. “Ana dala dokunmadan kontrastı artır” değişikliği korur ama main işlemi işaretlemez; “canlıya almadan” da yayın isteğini engeller. Alıntı olarak söylenen sınır, ayrı ve doğrudan komutu değiştirmez. Bu, editörün görev yorumudur; yayın yetkisi vermez.
- **Bakım:** Çalıştırılabilir yerel ön kontrol, başarılı derleme + aynı commit kimliği + APK/AAB boyut ve SHA-256 eşliği + ZIP ve Android içerik yapısı arıyor. Mevcut gerçek iki dosyayla bir olumlu ve yedi olumsuz giriş geçti. Derleme kimliği ve beklenen özetler test girdisi olarak verildi; canlı Actions’a bağlanmadı, sürüm veya tag yazmadı. Sonraki iş: yalnız güvenilen Actions çıktısından aynı SHA için kanıt getirerek manuel dry-run yapabilen taslak.

## 18 Aralık 12.15 · Aynı sahne doku tanısı, çevrimdışı görev fişi ve gerçek CI kanıtı

- **Açık araç:** [cee17eb](https://github.com/EmreOzslu/K-l-Mahzeni/commit/cee17ebce84ce95f9c06be3cb714f1b5ec5b7bf2) yerel Chromium, aynı Şövalye / Mahzen 5 tohumu: düşük ve orta profiller 35 ve 50 çizim doku başvurusu üretti. Düşük örnekte Şövalye’nin 2048² dört GLB haritası çizildi; orta örneğin yakalanan karesinde bu dört harita yoktu. Bu yüzden yaklaşık 117/36 MiB RGBA8 çizim tahmini kaliteye veya fiziksel VRAM’e atfedilemez. Sonraki A/B, iki profilde de aynı GLB ve kaplama hazır olmadan ölçmeyecek.
- **Ash Engine:** [Son görev dalı](https://github.com/EmreOzslu/K-l-Mahzeni/commit/d941b227fa487a2d815c9031b5b70e3e45287716) aynı bloblardan çevrimdışı HTML’e paketlendi. 390×844 ve 1024×640’ta modül listesinde 100 satır, üçer JSON çıkışı, iki yasak ve bir açık komut senaryosu geçti; yatay taşma veya tarayıcı hatası yok. iPad/Safari fiziksel testi yapılmadı.
- **Bakım:** [Derleme kontrolü #875](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50192936635) için GitHub’dan yalnız 920c207 SHA’sı ve push olayıyla filtrelenen gerçek çalışma kaydı okundu. Yerel ön kontrol doğru workflow kimliğini ve tamamlanmış en yeni başarılı çalışmayı seçti; yanlış SHA/olay, eski başarılı çalışmadan sonra gelen hata ve beş başka değişiklik reddedildi. Bu, Actions üzerinden okunan çalışma kanıtı; APK/AAB derleme manifestinin otomatik taşınması ve dry-run workflow kurulumu henüz yok. Yayına yazılmadı.

### 12.45 TRT doğrulaması

- **Açık araçlar:** Aynı Şövalye ve Mahzen 5 tohumu ile üçer tarayıcı örneği. Düşük profilde 35 doku üç karede de aynı; orta profilde 60 → 64 → 131. Şövalyenin dört GLB dokusu orta profilde ancak son karede çizildi ve ekipman haritaları da sonradan geldi. Eş model oluşsa bile varlık seti henüz durulmadı; kalite/bellek farkı veya fiziksel FPS sonucu yok. Sonraki adım art arda eş çekim seti beklemek ve hero/eşya/oda dokularını ayrı saymak.
- **Ash Engine:** [c76b953](https://github.com/EmreOzslu/K-l-Mahzeni/commit/c76b9539289d276a161a8692f6ef7557f97e62b2) bağımsız “Vazgeçtim” komutuyla düzenleme, main ve yayın niyetini kapatıyor. Kapsamlı vazgeçme ve alıntı durdurma sayılmıyor. Beş yeni test ve mevcut Node paketi geçti; 100 modül korunuyor.
- **Bakım:** [Android #822](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50192936589) için Actions artifact listesi boş. Mevcut değişebilir sürüm varlıkları, koşuma bağlı doğrulanabilir APK/AAB çifti yerine geçmez. Salt okunur pilot, güvenilir üretim manifesti yokken durmalı. Canlıya veya ana dala yazılmadı.

### 13.15 TRT doğrulaması

- **Açık araçlar:** Aynı Şövalye ve Mahzen 5 tohumunda son üç örneğin doku tanımlayıcıları iki profilde de sabitlendi (35 düşük, 117 orta). Kahramanın dört 2048² haritası ikisinde de çizildi. Orta profilde kalkan ve silah haritaları ek, görüntü eşliği yok. Aynı tanımlayıcıya sahip 28 doku aynı içerik anlamına gelmez. Bu ölçüm fiziksel GPU belleği veya FPS değil; bir sonraki dar deneme ekipmanı ayrı tutarak yalnız kahraman kaplamasının görsel ve boyut eşliğini sınar.
- **Ash Engine:** [c76b953](https://github.com/EmreOzslu/K-l-Mahzeni/commit/c76b9539289d276a161a8692f6ef7557f97e62b2) aynı bloblarla çevrimdışı Chromium'da açıldı. 390×844 ve 1024×640'ta üçer vazgeçme fişinde yayın/ana dal/uygulama kapalı, dosya ve test listesi boş, 100 modül yerinde.
- **Bakım:** GitHub Android paket seçicisi yerel pilot: koşum ve commit kimliği, tekil arşiv, süre ve SHA256 alanı zorunlu. Bir aday kabul, sekiz bozuk kaynak reddedildi. Olumlu girdi sentetik; [gerçek eski koşumun](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50192936589) paket listesi boş. Bu pilot dağıtım başlatmaz; ana dal veya canlı değiştirilmedi.

### 14.15 TRT doğrulaması

- **Açık araçlar:** Aynı Şövalye modelinin özgün ve önizleme GLB’leri karşılaştırıldı. Beş doku 2048 tabandan 1024’e iniyor. Yeniden büyütülmüş piksel farkında acemi 26,5 dB, normal 29,0 dB, ORM 29,3 dB. Kayıpsız değiller; boyut avantajını oyun varlığına taşımadım. Sonraki adım aynı ışık/açıyla ekran görüntüsü değilse üretim görsel eşliği iddia edilmez.
- **Ash Engine:** [8fa126a](https://github.com/EmreOzslu/K-l-Mahzeni/commit/8fa126a42fb7efd7c6f6851000e4a5aa5fe8474a) ile “kuvvetlendir”, “güçlendir” ve “entegre et” artık Türkçe uygulama isteği olarak algılanıyor. Alıntı, olumsuz istek ve vazgeçme regresyonlarıyla altı yeni sınama ve mevcut paket geçti; herhangi bir yayın izni verilmez.
- **Bakım:** Salt okunur paket doğrulayıcısı bu kez gerçek yerel APK/AAB’yi sentetik üst arşiv içinde kontrol etti. Üst arşiv özeti, izinli üç dosya ve çiftin commit’i aynıysa kabul; yanlış özet, beklenmedik dosya ve yanlış commit reddedildi. Gerçek Actions dosya çıktısı hâlâ mevcut değil; iş akışına veya canlıya yazılmadı.

### 14.45 TRT doğrulaması

- **Açık araçlar:** Şövalyenin özgün ve önizleme GLB’leri aynı r147 ışığı, kamera ve pozla 6 kare çiftinde çizildi. 690×391 karede en az bir renk kanalında 8/255 üstü fark olan piksel oranı %0,30–1,20; tam kare hesabına değişmeyen arka plan dahil. Önizleme adayının kayıpsız olmadığı doğrulandı, oyun dokusu değişmedi. Fiziksel cihaz ölçümü değil. Sonraki dar pilot yalnız renk dokusu dönüşümünü, karakter bölgesi üzerinden sınamak.
- **Ash Engine:** [8fa126a](https://github.com/EmreOzslu/K-l-Mahzeni/commit/8fa126a42fb7efd7c6f6851000e4a5aa5fe8474a) çekirdek blobu ile çevrimdışı gerçek arayüzde iki boyutta altı JSON fişi alındı. Kuvvetlendirme uygulama, entegrasyon uygulama ve yayın niyeti, vazgeçme iptal olarak çıktı. Ana dal için yetki/talep üretilmedi; 100 modül korundu.
- **Bakım:** Yerel salt okunur komut artık koşum, arşiv listesi ve APK/AAB üst arşivini tek ön kontrolde bağlıyor. Sentetik Actions metaverisi ve gerçek yerel dosyalarla 1 kabul, 5 erken ret (yanlış commit, liste koşumu, çift arşiv kaydı, süre, özet). Canlı Actions çıktısı ve imza sürekliliği kanıtı değildir. Yalnız rapor güncellendi; iş akışı, ana dal ve canlı değişmedi.

### 15.15 TRT doğrulaması

- **Açık araçlar:** Sadece `knight_col` renk haritasını 1024’e indiren aday, diğer tüm GLB tamponlarını bayt düzeyinde korudu. Toplam dosya 5.794.064 → 5.475.152 bayt (%5,5). Aynı altı karede 240×312 merkez kesitinde 8/255 üstü kanal farkı olan pikseller %0,66–3,25. Acemi dokusu bu altı kareyi etkilemedi; o model görünümü için sonuç sayılmaz. Aday hâlâ kayıpsız değil, oyun varlığı yerine konmadı.
- **Ash Engine:** [8fa126a](https://github.com/EmreOzslu/K-l-Mahzeni/commit/8fa126a42fb7efd7c6f6851000e4a5aa5fe8474a) ile önceden kullanılmamış 10 yerel Türkçe cümlede üç niyet bayrağı 10/10 beklenen sonuçla eşleşti. Sorular, alıntı, olumsuz yayın, önce gösterme ve test koşulu dahil. Küçük, elde yazılmış bir sınamadır; genel doğruluk iddiası değil.
- **Bakım:** [Android koşumu 50279750917](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50279750917) için Actions dosya listesi boş; [efd47fb](https://github.com/EmreOzslu/K-l-Mahzeni/commit/efd47fb56d4ba552be91ecf0e6f2fd5e09977c04) için commit sorgusu hiç koşum döndürmedi. Salt okunur yerel REST uyarlayıcısı tam paket listesi şartıyla 1 kabul, 4 ret verdi (eksik liste, yanlış tarih, yanlış koşum, boş liste). Yeni koşum başlatılmadı; ana dal ve canlı değişmedi.

### 18 Aralık, 15.45 TRT

- Açık araçlar `6169792`: Acemi malzemesi doğal olarak üç ayrı ağda (göğüslük, çizme, eldiven). Yalnız bu renk verisini değiştiren yerel adayda GLB 5.794.064 → 5.136.956 bayt. Önceki sahne Acemi ağını göstermiyordu; görsel eşdeğerlik veya cihaz FPS’si kabul edilmedi.
- AshBrief `8fa126a`: “Şimdilik dur” ile belirli bir işi durdurmayı ayıran yerel aday 11 yeni kapsam denemesi ve 10 önceki cümleyi geçti; ana dala/canlıya dokunulmadı, görev dalındaki çekirdek değişmedi.
- Yayın `efd47fb`: derleme `50286501235`, web `50286501004` ve Android `50286501147` başarılı; sanat kapısı `50286505937` iptal. Android koşumunun dosya listesi boş; APK/AAB’nin aynı koşuma ait olduğu kanıtlanmadı. Canlı ayar değiştirilmedi.

## 18 Aralık 16.45 · Üç hat

| Hat | Kanıt | Sınır / sonraki adım |
| --- | --- | --- |
| Açık kaynak ve model QA | Önceki [kayıpsız geometri pilotu](https://github.com/EmreOzslu/K-l-Mahzeni/commit/6169792ef537ec70bc408fe650e7e89cb8054ec3) kararı değişmedi. Ayrı giyilmiş ekipman provasındaki 96 px yerel ölçümde Pul–Ejder ve Pul–Zincir dış hatları sırasıyla %99,7 ve %99,5 örtüştü. | Bu karşılaştırma eski görsellerdeki benzerliği belgeliyor; kalite/FPS skoru değil. Yeni model provası ayrı iş. |
| Ash Engine | [Durdurma kapsamı düzeltmesi](https://github.com/EmreOzslu/K-l-Mahzeni/commit/d89a479b4b9e4d2a4574c4f3ce4694d3ff52678a) yalnız Görev Atölyesi dalında. Yeni yedi global durdurma, yerel iş kapsamı ve alıntı gerilemesi mevcut çevrimdışı pakette geçti. | Bu bir yönlendirme yardımcısı; yürütme, yayın izni veya model hızı değil. |
| Depo bakımı | [Mobil panel yayını](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50306224110): `0c17b94` derleme ve beta aşaması başarılı. GitHub blob özeti test edilen tek CSS dosyasıyla eş. | Kapalı web görünüm değişikliği fiziksel Android veya APK sürüm kanıtı değil. |

Ana dal ve canlı dağıtım bu arka plan turunda değiştirilmedi.

## 18 Aralık 17.15 · Üç hat

- **A, görsel kabul:** İki eski koleksiyondaki 600 parçada 64 piksellik renksiz WebGL silüet çıktısı; önden, çapraz ve yandan. Yeni modelin yakın komşusunu bulmak için kesişim/birleşim hesabı uygulandı. Bu bir sanat puanı veya oyun performansı ölçümü değil. Yeni koleksiyonun aktif art provası ayrı.
- **B, Ash Engine:** [Türkçe üretim ve detay isteği](https://github.com/EmreOzslu/K-l-Mahzeni/commit/be54ca3c426fbdce72255d992be5605961ea656e) artık görev tipi olarak tanınıyor; duraklatma, alıntı, izin ve olumsuz komutlar dahil yeni altı regresyon geçti. Yalnız görev dalı güncellendi.
- **C, oyuncu paketiyle ayrım:** [İlk 300 ekipman yerel prova dalı](https://github.com/EmreOzslu/K-l-Mahzeni/commit/8f17700418a7637d8b1c56c5ca5a6234719d28c0) ayrı, bayraklı ve kayıt yazmıyor. Sekme/kuşanma örneği iki sınıfta doğrulandı; doğrudan canlı sürüme geçiş ölçütü değil. Güncel ana dal `0c17b94`; canlıya müdahale edilmedi.

## 18 Aralık 18.15 · Üç hat

- **A, ikon okunabilirliği:** Yalnız kadrajı değişen eldiven adayı 42 px’de ölçüldü. 240 çiftte ortalama alfa ≥128 alanı 108 → 584 piksel; kalan 960 ikonun aynı fondaki RGBA görüntüsü eş. Geometri, eşya kimliği ve canlı atlas değişmedi. Bu bir okunabilirlik karşılaştırması; cihaz FPS testi değil.
- **B, Ash Engine:** [Önce önizleme, sonra yayın sırası](https://github.com/EmreOzslu/K-l-Mahzeni/commit/a49cfb65f29c78a5919d8e79fa621e16ba369077) görev fişinde ayrı gösteriliyor; altı Türkçe senaryo ve eski test paketi geçti. Onay koşulları kaldırılmadı; yalnızca test dalı güncellendi.
- **C, yayın kabulü:** [Ekipman web yayınının](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50318407532) kapalı beta ve açık demo işleri başarılı. Önceki doğrudan kabul testinde canlı `af1da0c` sürümü, 1.200 kayıt ve sekiz atlas dosyası eşleşti. Bu arka plan turundan canlıya yeni bir işlem yok.

## 18 Aralık 18.45 · Üç hat

- **A, WebP yeniden sıkıştırma:** İki prestij atlasında ikinci WebP geçişi Q84 ile toplam 903.070 → 814.386 bayt (%9,8), Q80 ile 763.222 bayt (%15,5) verdi. Alfa aynı; opak renk Q84’te dahi 36,42–37,06 dB PSNR. Bu kayıpsız sayılmaz; yayına veya oyun paketine alınmadı. Sonraki aday orijinalden tek geçişle yapılmalı.
- **B, Ash Engine:** [Önizleme iyeliği](https://github.com/EmreOzslu/K-l-Mahzeni/commit/9827d99d8f530d1bd0620293edf6f984552c5484) düzeltildi. “Test dalı önizlemesini yayınla” canlı talebi sayılmıyor; açık üretim komutu tanınıyor. Altı yeni sınır ve mevcut testler geçti; yalnız görev dalı.
- **C, Android yayın kanıtı:** [Android koşumu](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50318407495) `af1da0c` için başarılı ve günlükler APK/AAB’yi `apk-latest` sürümüne yazdı. [Sürüm](https://github.com/EmreOzslu/K-l-Mahzeni/releases/tag/apk-latest) iki dosyayı aynı koşumla örtüşen güncelleme saatlerinde listeliyor. Boş Actions artifact listesi, bu akışta sürüm dosyasının yokluğu değil. Fiziksel kurulum testi yapılmadı.

### 18 Aralık · 19.15 · Önizleme ve atlas kalite kapısı
- **A · Açık kaynak pilotu:** Pillow/libwebp kayıpsız yeniden kodlama, yayındaki iki prestij atlasında ham RGBA piksellerini birebir korudu. Ancak 903.070 → 2.440.834 bayt (+%170,3). İkinci kayıplı geçiş de önceki turda elenmişti. Atlas korunuyor; kalite/boyut karşılaştırması sonraki turda ilk renderdan alınmış kaynak karelerle yapılmalı.
- **B · Ash Engine:** [`e09a59d`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/e09a59d69aa7dbc37a1584063e3dd6ce997ad05a). “Main önizlemesini yayınla” artık ana dala yazma veya canlı yayın olarak işaretlenmiyor. Açık “önizlemeyi main’e pushla” talebi planlanabiliyor. Altı yeni vaka ve mevcut 100 modüllük yerel test paketi geçti; yalnız görev dalı güncellendi.
- **C · Depo bakımı:** Katalog yayını ile iç oyun etiketini ayrı doğrulama kalemleri olarak tut. Ana dal `af1da0c` oyun açıklamasında İlahi nesnenin özel etki satırına “MİTİK” yazabildiği beş sentetik testle doğrulandı; katalogdaki ayrı İlahi etiketi doğru. Kaynak `src/js/oynanis/05_items.js` hâlâ `KM-ESYA-424` sahipliğinde; kod/yayın değişmedi. Sonraki adım kilit sahibiyle tek satırlık adayın testi; düşüş, kayıt ve ganimet özelliklerini değiştirme.

### 18 Aralık · 19.45 · İlk ekran görsel bütçesi ve yayın kipi
- **A:** Varsayılan katalogda ilk 8, ilk 16 ve ilk 48 kart aynı iki prestij atlasına (903.070 bayt) başvuruyor. İlk 16 ikon için ayrı kayıpsız şerit 124.560 bayt ve kırpımda birebir; yalnız bu şerit yüklenirse başlangıç görsel yükü %86,2 düşebilir. Tam atlaslar sonradan istenirse 124.560 bayt eklenir. Uygulama/istemci değişmedi; gerçek ağ ve kaydırma ölçülmeden öneri.
- **B:** [`01f6113`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/01f6113f66e8f0a2560d730f18f54137f7d09924) “yayınlayalım/yayımlayalım” kipini tanıyor; önizleme, olumsuzluk ve CI koşulu korunuyor. Altı yeni test ve mevcut paket geçti. Yetki veya canlı işlem üretmez.
- **C:** İlk ekran için 100–150 KB ikon bütçesi adayı; tam atlası önceden yükleme kararı ağ yavaşlatma ve ilk kaydırma ölçüsüyle verilecek. Bölmeden önce hem Android/iPad tarayıcıda hem 8 atlası dolaşan kullanımda tekrar indirme ve boş ikonları ölç. Bu tur test dalları dışında yayın yok.

### 18 Aralık · 20.15 · İlk ekran doğrulaması
- **A:** Gerçek katalog paketi Chromium’da 360×740, 390×844, 640×360, 851×393 ve 1280×800 ölçülerinde yatay taşma yapmadı. İlk ekrana giren kart sayıları sırasıyla 3, 3, 0, 4 ve 28. Dolayısıyla sabit 16 kartlık parça masaüstünü bütünüyle karşılamıyor; mobilde ise çoğu ilk anda gereksiz. Sayfa başına 48 kart düzenine dokunmadan görüntü boyutuna göre yükleme adayı düşünülmeli.
- **B:** `01f6113` kaynak dosyasıyla yerel dosya birebir karşılaştırıldı; mevcut paket ve ek yedi olumsuzluk/sıra/soru kontrolü geçti. Bu tur yeni yönlendirme değişikliği yok.
- **C:** Android iş akışı kaynak `assets/` dizinini APK’ye kopyalıyor. Bu, katalog dosyalarının paketleme yolunu gösterir; beta opt-in bağlantısının Android’de çalıştığına ya da fiziksel cihaz kurulumuna kanıt değildir. Canlı ayar ve yayın değişmedi.

### 18 Aralık · 20.45 · Görünüm alanına göre atlas yükleme provası
- **A:** Yerel Chromium ağ tekrarında, görünür kartları yükleyen aday 640×360'ta ilk istekleri iki prestij atlasından tek atlasa (903.070 → 445.028 bayt) indirdi ve 36. kart kaydırılınca çizildi. 390×844 ve 1280×800'de seçili eşya ile görünen kartlar iki atlasa yine ihtiyaç duydu. Ortak bir kazanım yok; aday oyuna ve test dalına eklenmedi. Rakamlar yerel dosya boyutu, fiziksel hız ölçümü değil.
- **B:** Ash Brief mevcut paketi ve altı ek Türkçe ifade geçti. “Önizlemeyi main’e pushla ama canlıya alma” yalnız ana dal isteğini; “Canliya yayinlayalim” açık canlı isteğini işaretledi. Yeni kaynak değişikliği yok.
- **C:** Tek atlas kazancı cihaza göre değiştiği için CI eşik kuralı yapılmadı. Bu not dışında repo veya canlı dağıtım değiştirilmedi.

### 18 Aralık · 21.15 · Filtreye göre atlas ve belge komutu
- **A:** Gerçek katalog verisinde ilk 48 kartın sıkıştırılmış atlas toplamı: filtresiz/İlahi/Mitik 903.070 B; yalnız Şövalye 445.028 B; yalnız Cadı 458.042 B; Nadir 779.302 B. Bu, altı katalog diliminin dosya boyutu hesabı; cihaz hızı veya ağ süresi ölçülmedi. Genel bir ön yükleme eşiği yerine filtre ve görünür alan birlikte ölçülmeli.
- **B:** Ash Brief mevcut paketi, README bağlantısı ve sürüm yasağı içeren altı Türkçe örnekte çalıştırıldı. Hepsi otomatik ana dal/canlı işareti vermedi. “Main’e gönder, canlıya yayınlama” ifadesindeki “gönder” belirsiz kaldı; açık Git terimi olmadan üretim amacı çıkarılmadı. Kaynak değişmedi.
- **C:** İlk 48 kart bütçesinin filtreye göre 445–903 KB aralığı belgeleniyor; üretim eşiği, CI ve dağıtım ayarları değiştirilmedi.

### 18 Aralık · 21.45 · Katalog sıkıştırması ve koşullu komut
- **A:** Yayındaki katalog JS’si 326.398 bayt. Aynı genel dosya gzip ile 27.820, Brotli ile 25.547 bayt döndü; ikisi de açılınca düz yanıtla aynı baytları verdi. 1.200 kart ve sekiz atlas korunuyor. Yerel Brotli Q6 provası 21.793 bayt; canlı Brotli’ye göre fark yalnız 3.754 bayt. Özel sıkıştırma, bu ölçekte ek dağıtım karmaşıklığına değmiyor.
- **B:** Ash Brief mevcut paket ve yedi yayın/önizleme cümlesinde güvenlik sınırları korunarak çalıştı. Açık “Main’e pushla, canlıya alma” ana dal isteğini canlı talepten ayırıyor; “test dalı tamamlanınca” koşullu ifadesinde otomatik işaret yükselmedi. Kod değişmedi.
- **C:** Üç katalog isteğinin CDN yanıtı HIT; istemci politikası `public, max-age=0, must-revalidate`. Kod daha önceki doğrulamada aynı dosya üzerinden geldi. Cache ya da yayın ayarı değiştirilmedi; farklı hızlar veya cihazlar ölçülmedi.

### 18 Aralık · 22.45 · Atlas bütçesi ve yayın kanıtı
- **A:** Sekiz WebP atlası depoda 3.353.792 bayt. 1.440×960 boyutlu bir atlasın RGBA karşılığı yaklaşık 5,27 MiB; sekiz atlas birden tutulursa teorik karşılık 42,19 MiB. Bu tarayıcı/cihaz belleği ölçümü değil. Sıradaki A/B için sıkıştırılmış bayt ve çözümlenmiş kaynak sayısı ayrı ölçülecek.
- **B:** “Testler geçtikten sonra” ve “önce testi tamamla” önkoşulları yerel yamada yayın isteğinden ayrılıyor. Yedi ek regresyon ve var olan paket geçti. [Aday commit](https://github.com/EmreOzslu/K-l-Mahzeni/commit/233cb6c16f1ae59310649111d0a23a1c0c87ae38) yalnız iki Ash Brief dosyası içeriyor; görev dalının ilerlediği doğrulanmadı.
- **C:** [Web çalışması](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50318407532) için hem `Stage authenticated game only` hem açık demo dağıtım adımı başarılı. [Android çalışmasında](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50318407495) APK ve AAB yayın adımları geçti. Bu CI kanıtı, kişisel oturumla giriş veya fiziksel cihaz testi değildir; bu turda dağıtım yapılmadı.

### 18 Aralık · 23.15 · Görünüm eşliği ve Android yayın sırası
- **A:** İmzalı beta görünüm çözümleyicisinin doğrulanmış 920 girdisi (80 İlahi, 160 Mitik dahil) sınıf, yuva, nadirlik ve ikon açısından eşleşti. Aynı kalıcı kimlik aynı sonucu veriyor; tanımlanmamış ve başka sınıfa ait eşya kabul edilmiyor. Mevcut Eşsizlerin bu opt-in listesinde otomatik eşlemesi yok. Bunlar kaynak çalıştırma testleri, gerçek kuşanma/FPS ölçümü değil.
- **B:** Ash Brief `233cb6c` sürümü sekiz Türkçe teslim cümlesinde çalıştırıldı. Bitmemiş test ve sadece önizleme istekleri ana dal/canlı işareti üretmedi; “Testler geçti. Şimdi canlıya al.” açık istek olarak kaldı. Kaynak değişmedi.
- **C:** `android.yml` eski `apk-latest` sürümünü silip APK ile yeniden oluşturuyor; AAB sonradan yükleniyor. Aradaki bir hata sabit indirme bağlantısını veya AAB’yi geçici olarak kaldırabilir. Bir sonraki pilot, üretim etiketine dokunmadan sürümlü bir taslakta APK/AAB ve hash doğrulayıp sabit bağlantıya güvenli geçişi sınamalı. Canlı ayar ve sürüm değişmedi.

### 19 Aralık · 03.15 · Android hazırlığında değiştirilmiş dosya kontrolü
- **A · Açık kaynak pilotu:** `e680f69` ve oradaki yerel HTTP/GLB eşliği kanıtı korundu. Yeni fiziksel cihaz ya da ağ verisi ölçülmedi; varlık ve yükleyici değişmedi.
- **B · Ash Brief:** `c3748df` kaynaklarıyla tam çevrimdışı test paketi geçti; 56 tırnak, 16 soru, 13 not ve 10 edilgen yayın/ana dal vakası dahil. Yönlendirme kodu değişmedi.
- **C · Yayın hazırlığı:** [`2c3c2d9`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/2c3c2d9268e6730e2f70cde10c187d4d46ec5919) APK ve AAB için toplam iki yeni dosya değiştirme regresyonu ekledi. İkisi de paket içeriği doğrulandıktan sonra dosyayı eşdeğer başka bir ZIP’le değiştirip hazırlığın bunu reddettiğini gösterir. 9 çift paket ve 16 içerik testi geçti. Bu yerel simülasyon; gerçek Android imzası, CI yayını veya cihaz kurulumu değil. Üretim akışı hâlâ sabit etiketi yeniden oluşturuyor; bu tur etikete, ana dala veya canlıya dokunulmadı.

### 19 Aralık · 03.45 · “Gerek yok” teslim kapsamı
- **A · Açık kaynak pilotu:** `e680f69` aynen duruyor; önceki GLB eşliği geçerli, yeni fiziksel cihaz/ağ ölçümü veya varlık değişikliği yok.
- **B · Ash Brief:** [`fc6c343`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/fc6c3439698cfee798c3299a5dfb5a718b81b844). Açık “gerek/ihtiyaç yok” ifadesi ilgili teslim hedefini kapatır. Ayrı hedef ve gerçek soru korunur. Önceki çevrimdışı paket ve dokuz yeni Türkçe regresyon geçti; bu, otomatik yayın izni değildir.
- **C · Yayın hazırlığı:** `1b7a9af` kapsamındaki çift dosya kanıtı korunuyor. Bu tur üretim akışı, ana dal ve canlı sürüm değiştirilmedi; gerçek sürümlü taslak açılmadı.

### 19 Aralık · 04.15 · Karakter yükleme, salt not ve Android arşiv bütünlüğü
- **A:** [`3264e1b`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/3264e1b51edb21f8712919e1afc392dfd7bba4d9) derlenmiş `index.html` içindeki gerçek GLB yükleyicisini taklit taşıma ile çalıştırıyor. Şövalye ilk çağrıda bir taşıma yaptı, eşzamanlı çağrılar paylaştı ve önbellek tekrar istemedi. Cadı dosyası yapay olarak başarısız edilince iki bekleyen çağrı kaldı; tekrar çağrıda üçe çıktı, yeniden taşıma denenmedi. Oyun kodu ve ağ/CDN değişmedi. Sıradaki aday hata sonrası kuyruğu bırakmadan temizleme ve sınırlı yeniden deneme; bu ölçüm fiziksel performans değil.
- **B:** [`590048a`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/590048af44acaea300b67ad0450dfda928697fad) “Sadece not”, “Yalnız not” ve “Kenar notu” bölümlerindeki teslim fiillerini talep saymıyor. Ayrı gerçek teslim cümlesi korunuyor. 5 yeni regresyon ve önceki paket geçti; hiçbir yayın tetiklenmedi.
- **C:** [`67a86ac`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/67a86aca472c4b2b0dfc5be30bb1fa76ec2c68f6) yerel APK/AAB hazırlığında oyun dışı arşiv üyelerini de ZIP bütünlüğü açısından doğruluyor. APK ve AAB için oyun içeriği doğru ama bytecode üyesi bozuk iki yapay paket reddedildi; toplam 11 çift paket testi geçti. Android imzası, cihaz kurulumu ve canlı yayın bu testin kapsamı değildir.

## 19 Aralık • 04.45 TRT

- **A:** `3264e1b` bulgusu için yerel düzeltme adayında hatalı GLB’nin bekleyen çağrıları bırakıldı. Sonraki talep gelirse 1,5 sn sonra en fazla bir deneme var; geç gelen eski cevap yok sayılıyor. Asıl kayıt tablosu kullanılarak önbellek, eşzamanlı istek, geçici/kalıcı hata, senkron hata ve hatalı model kontrollü olarak denendi. Aktif görev kapsamı `src/js/x/170_sovalye.js` dosyasını içermediğinden yamayı bu turda depoya almadım. Tarayıcı veya fiziksel cihaz ölçümü yok.
- **B:** [`cc7aad6`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/cc7aad6377371e331226c649a1d843a53641fa81) “canlıya geçirmeden”, “canlıya geçirmeyelim” ve “canlıya geçirmeye gerek yok” gibi açık olumsuz emirleri koruyor. Dokuz regresyon, yerel tam test ve derleme geçti. Yalnız görev dalı güncellendi.
- **C:** [`e8fb494`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/e8fb4947f6868c24de71d574ee69456b76ab7345) bakım dalı için mevcut derleme ve belge kontrolü tetikleyicisini tanımlıyor. YAML doğrulaması geçti; GitHub Actions çalışması henüz doğrulanmadı. Ana dal ve canlıya dokunulmadı.

## 19 Aralık • 05.15 TRT

- **A:** `3264e1b` üstünde ek yükleyici testi: taşıma henüz hazır değilken 12 bekleyen iş birikti, hiç ağ isteği olmadı. Taşıma gelince tek istek 12 eski bildirimi çağırdı. 04.45 düzeltme adayı bu kuyruğu önlüyor; DOT-ASH-RIG-455 kapsamı hâlâ kaynak dosyayı içermiyor. Dal değişmedi.
- **B:** [`6801a25`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/6801a2576c065d40f6656531b1017a35afa7b507) olumsuz boyut/hedef emirlerini koruyor (minimap boyutu veya FPS hedefi), aynı cümledeki bağımsız isteği saklıyor. Dokuz yeni senaryo ve tam yerel paket geçti.
- **C:** [`a93a3dd`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/a93a3dd) HTML bölüm hedeflerini denetler, sekiz regresyon geçti. GitHub Actions çalışması veya birleşik durum sinyali 04.45 bakım commitleri için görülmedi. Ana dal ve canlı sürüm değişmedi.

## 19 Aralık • 05.45 TRT

- **A · Kategori ikonları:** [`9aa4c8d`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/9aa4c8d43da822aeb43b6e78f5cf527f3afa97ed). 552 kategori portresinde ilk HTTP 503, simgeyi tekrar yüklenmez hâlde bırakıyordu. Aday, kategori yeniden görünür olduğunda bir kez yeniden dener; boyutu hatalı görselde yedek kalır. Asıl 552 çizim girişi, CSS ve orijinal PNG ile dokunmatik Chromium’da 4/4: geçici 503, kalıcı 503, hatalı boyut, sağlıklı yükleme. Gizli alt tür ve ayarlarda istek yok; 56 px yuva aynı. Tam paketli oyun veya fiziksel telefon testi değil. Görseller, kayıt ve HUD yerleri değişmedi.
- **B · Ash Brief:** [`7fa94ed`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/7fa94edf43fd0a14c0e670c78c6566ca148eafe3) “ben onaylamadan değil”, “onayım olmadan olmaz” ve “izin almadan yapma” ifadelerini yayın/ana dal onayı saymıyor. Üç hata önce başarısız, sonra başarılı; açık ön onay örneği ve tüm mevcut testler geçti. Araç Git komutu çalıştırmaz.
- **C · Depo bakımı:** [Derleme kontrolü #320](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50484513476) `39705c1` için başarılı; iş akışında belge kontrolü de tanımlı, ayrıntılı iş günlükleri doğrulanmadı. Görsel/rozetin dış bağlantısı kırıkken araç yalnız görseli sayıp başarılı dönüyor; yerel aday bir görsel ve bir bağlantıyı sayıp kırığı yakaladı, yedi ayrıştırma örneği geçti. Aktif dosya sahipliği nedeniyle doğrulayıcıya dokunulmadı.

Ana dal, GitHub ayarları ve web/APK yayını değiştirilmedi.

## 19 Aralık • 06.15 TRT

- **A · Kategori ikonları / derleme:** [Derleme kontrolü #903](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50433703808), `9aa4c8d` için sözdiziminde geçti, “index.html kaynakla aynı mı” adımında durdu. Daldaki `index.html` ve `demo/index.html` birer eski 552 kaynak parçası taşıyor; yeni parça ikisinde de yok. Bu yüzden dört bileşen testi, paketli sürüme geçtiği anlamına gelmiyor. Üretilen dosyalar bu turun aktif sahiplik kapsamına dahil olmadığı için depoda değiştirilmedi. Geçici HTML’de yalnız 552 parçasını değiştirip geri aldığımızda depodaki blob bayt bayt aynı; iki sürümde de 13/13 iç betik `node --check` geçti. Chromium çalıştırılamadığı için gerçek envanter 503 testi ve tam üretim yeniden derlemesi henüz doğrulanmadı.
- **B · Ash Brief:** [`2edd34b`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/2edd34b206c0b8b0026b535b90ee1bfac1a01317) “PNG ikonları güzelleştir, main’e asla dokunma” gibi görsel uygulama emirlerini inceleme yerine uygulamaya yönlendiriyor; ana dal ve yayın vetoları korunuyor. Dört yeni Türkçe regresyon ve 100 modüllü tam test geçti.
- **C · Paketleme:** [`cfbce37`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/cfbce378f8d3ae871e7ea1cc75a47459cfb09d18) demo veya beta manifesti giriş sayfasını içermiyorsa çıktı klasörü açmadan durur. Dört hatalı ve iki geçerli senaryo yerel dosya sistemi benzetiminde geçti; gerçek paket veya yayın çalıştırılmadı. Önceki bakım commitinin [GitHub derleme ve belge adımları](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50433736855) geçti; yeni paketleyicinin CI sonucu henüz doğrulanmadı.

Ana dal, GitHub ayarları ve web/APK yayını değiştirilmedi.

## 19 Aralık • 06.45 TRT

- **A · İkon atlası:** `9aa4c8d` üstündeki kaynakta, 552’den ayrı iki yol yeniden üretildi: demirci kataloğu 548 ve yüzük/malzeme/para ayrıntıları 550. Bir görsel yükleme hatası ve beş yeniden çizimden sonra her hatalı sayfa yalnız bir istek yapmıştı; SVG yedeği kaldı ve sağlıklı ayrı 548 sayfası açıldı. Gerçek girişlerin çalıştırıldığı kaynak simülasyonudur, paketli tarayıcı testi değildir. Önceki üretilen HTML kapsamı açılmadığı için oyun kaynaklarına ek düzeltme gönderilmedi.
- **B · Ash Brief:** [`5646b9c`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/5646b9cc106d4a8f104944c1e530c8828b4c6047) “yalnızca envanter hakkında hata raporu hazırla” benzeri isteklerde oyun düzenlemesi başlatmıyor; açık “HUD’u düzelt ve raporu hazırla” çalışmaya devam ediyor. Rapor önceliğindeyken yayın tetiklenmez. Altı yeni senaryo ve 100 modüllü tam test geçti.
- **C · Paketleme ve CI:** [`ce7c7a9`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/ce7c7a92f02660aedbd18cc8824a6e331093f3b5) manifesti, giriş HTML’ini ve sürüm çıktısını açıkça UTF‑8 işler. ASCII ortamında önceki okuma/yazma hataları tekrarlandı; aday gerçek Python dosya işlemlerinin beşini geçerek Türkçe dosya adını ve başlığı korudu. [Derleme #906](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50436749784), önceki paketleyici düzeltmesini içeren ve arada yalnız rapor dosyası değişen `cf52fd5` üstünde geçti; bu, yeni `ce7c7a9` veya gerçek paket/yayın çalışması değil.

Ana dal, GitHub ayarları ve web/APK yayını değiştirilmedi.

## 19 Aralık • 07.15 TRT

- **A · Eşya kıyası:** `6ea4561` kaynaklarından P084’ün Türkçe/İngilizce özet görünümü ve tam tablosu karşılaştırıldı. +1,49 hasar ve +3,20 ateş direnci her ikisinde de aynı yuvarlanıyor; eşikler ve basamak kuralları eşleşiyor. Ayrıntılı tabloda istatistik türleri ve saldırı/büyü için göreli yüzde bulunuyor. Yeni bir regresyon doğrulanmadı, değişiklik yapılmadı. Kaynak işlev testi; tarayıcı ve cihaz testi değil.
- **B · Ash Brief:** [`f4d91eb`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/f4d91eb4069016c612e6f0f94cee9672ad621e98) “Önce raporu hazırla, ben görmeden dokunma”, “önce rapor, sonra canlıya al” ve ana dal öncesi rapor şartını koruyor; “Rapor hazır. Şimdi canlıya al.” gibi açık talebi engellemiyor. Dört hata senaryosu, iki olumlu kontrol ve tam yerel test geçti; 100 modül korunuyor.
- **C · CI kapsamı:** [Derleme #907](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50439469441) `df008df` üzerinde derleme, regresyon ve belge adımlarını geçti. Bu commit UTF‑8 paketleyicisini içeriyor, ancak `ops/cloudflare/**` tek başına bu CI’ı tetiklemiyor ve bu iş paket üretmiyor. Gerçek paket komutu ana dalın dağıtım işinde; sıradaki adım yayın tetiklemeden ayrı bir kuru paket üretimi. İş akışına ve yayın ayarlarına dokunulmadı.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık • 07.45 TRT

- **A · Eşya ikonları:** `9aa4c8d` üzerindeki gerçek 556 kaynak işlevi çalıştırıldı. Aynı taban ve seviyede iki farklı kılıç örneği aynı 64 px hücreyi, 100. seviye ise farklı hücreyi aldı. Tanımsız, özel görünümlü veya tip uyuşmazlığı olan eşyaya çizim zorlanmadı; tanımlı ilahi eşyada nadirlik işareti korundu. Manifestteki dört eski dosya boyutu oyun kodunda kullanılmıyor. Kaynak testi; tarayıcı ve fiziksel cihaz testi değil. Değişiklik yapılmadı.
- **B · Ash Brief:** [`e128ba0`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/e128ba0271822113e2b2f6271df8dae3c6403ce5) “Animasyonu değil, ayak sesini değiştir” isteğini yalnız adım sesi modülüne yönlendiriyor ve animasyonu koruyor. Minimap ve PNG ikonu için de “değil” ayrımı doğrulandı. Üç regresyon, üç kontrol ve 100 modüllü tam yerel test geçti.
- **C · Demo kuru paket:** `a89e85a` üzerindeki gerçek paketleyici ve dört demo dönüşümü, depodaki demo HTML’i, yedi oyun modülü ve dört varlıkla çalıştı. 857 girdilik manifest yerine beş girdilik alt küme kullanıldı; sekiz çıktı üretildi. Sürüm, demo erişim sınırı ve dört varlığın bayt eşitliği doğrulandı. Dosya içeriği gerçek I/O ile, dizin ve Git envanteri deneme uyarlamasıyla çalıştı. Tam manifest, beta ve canlı dağıtım test edilmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık • 08.15 TRT

- **A · Düşük can uyarısı:** `6ea4561` üzerindeki P087 kaynak işlevi DOM/zamanlayıcı denemesinde çalıştırıldı. %30 altı ve %15 kritik eşiğinde birer uyarı; aynı seviyede tekrar yok, yalnız %40 üstüne çıkınca yeniden hazır. Ölüm yeni uyarı üretmedi, menü mevcut efekti temizledi, azaltılmış hareket sınıfı devreye girdi. Görsel, tarayıcı ve fiziksel cihaz testi değil; değişiklik yok.
- **B · Ash Brief:** [`1479ad6`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/1479ad64a30c1e427db99e410acce84f134cf5fe) “Ayak seslerini eski haline getir” ve eşdeğer HUD taleplerini inceleme yerine hedefli değişiklik olarak planlıyor; Git reset, ana dal veya yayın işlemi yok. Üç geri alma komutu, bir dosya yönlendirme kontrolü, üç yanlış eşleşme kontrolü ve 100 modüllü tam test geçti.
- **C · Beta kuru paket:** `c6654588` üzerindeki Python paketleyicisi beta modunda yedi çıktı üretti. İki gerçek karakter GLB'si ve mocap dosyası bayt düzeyinde korundu; 8.051.441 baytlık HTML'e yalnız bir sürüm betiği eklendi. Sürüm SHA'sı ve önbelleksiz başlık doğrulandı. Bu sınırlı denemede gerçek bayt okuma/yazma ve uyarlanmış dizin/Git envanteri kullanıldı; indeks ayrı eklendi. Üretim beta birleştiricisi, giriş ve Worker sınanmadı.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık • 08.45 TRT

- **A · Yarma temas sesi:** `6ea4561` üzerinde 580/628 kaynak kodu 16 seçim senaryosunda çalıştırıldı. Zırhsız hayalet, gargoyle ve kemik yılanında yeni uygun ses örnekleri seçildi; zırhlı hayalet, kasaba ve kapalı ayarda eski seçim korundu. Ses hatası benzetiminde bile düşman verisi eski referanslarına döndü. Bu ses seçimi testidir; dinleme veya cihaz testi değildir. Kaynak değişmedi.
- **B · Ash Brief:** [`ac79b5c`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/ac79b5c34a9edac512e339d1a30e2048e0d78764) “yüzde otuz küçült, yüzde kırk saydamlaştır” gibi yazıyla söylenen sayısal şartları artık düşürmüyor. Bağımsız 2× ve 1,5 x katsayıları çözünürlük ve ikon boyutundan ayrıldı. Beş yeni test ve 100 modüllü tam test geçti.
- **C · Beta birleştiricisi:** `3ae3c512` üzerinde gerçek birleştirme akışı deneme dosya sistemi ve alt süreçlerle çalıştırıldı. Geç eksik varlık veya yama hatası 102 veya 135 yarım deneme dosyası bırakıyor; sonraki deneme klasör çakışmasıyla duruyor. Yerel aday yalnız yeni başarısız çıktıyı kaldırdı; eski klasörü korudu ve başarılı denemede 138 yazım değişmedi. Dört senaryo geçti. İlgili dosyada görev sahipliği bulunmadığından yama gönderilmedi; gerçek beta yayını sınanmadı.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık • 09.15 TRT

- **A · Mahzen etiketleri:** `6ea4561` üzerindeki P088 gerçek kaynak işlevi sekiz yapay DOM geometrisinde çalıştırıldı. Çakışan dünya etiketleri gizlendi, oyuncu adları kaldı; etkileşim düğmesi kaybolduğunda, Mahzen kapanınca veya seçenek kapatılınca gizleme temizlendi. 1 px kenar örtüşmesi tetiklemedi. 200 ms kontrol aralığı doğrulandı. Görsel ve cihaz testi değil; kod değişmedi.
- **B · Ash Brief:** [`0e1672f`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/0e1672f1a7740c915c6e5846b647518edaf687db) “Selam, bir şey rica edeceğim. Mobil HUD’u sadeleştir” isteğinde selamı değil gerçek görevi başlığa çıkarıyor. Baştaki 60 FPS ve ana dal şartları ayrı korunuyor; önizleme ve durma emirleri korunuyor. Altı ek kontrol ve 100 modüllü tam test geçti.
- **C · Dosya envanteri:** `3cdae6e` üzerindeki 4.027 girdilik eksiksiz GitHub ağacı, 857 demo kaynağının ve 1.381 beta kaynağının mevcut olduğunu gösterdi. Eksik, sembolik bağlantı, beklenmeyen dosya modu veya 25 MiB üstü dosya bulunmadı. Bu envanter karşılaştırmasıdır; tam paket, giriş ve dağıtım çalıştırılmadı. Önceki yarım çıktı hatasının durumu değişmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık • 09.45 TRT

- **A · Çıkış rotası:** `6ea4561` üzerindeki gerçek hedef seçimi ve yerel A* kodu 9×8 karo denemesinde çalıştı. Doğrudan yol kapalıyken dolanma rotası bulundu; tam engelde hayalet ok çıkmadı, yol açılınca döndü. Gizli sandık hedefi çalmadı; görünür sandık ve açılmış çıkış sırasıyla devreye girdi. Manuel harita işareti korundu. Sentetik harita testi; ekran veya cihaz testi değil. Kod değişmedi.
- **B · Ash Brief:** [`4f946e1`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/4f946e11334ce34c60486882b678606a45c78822) “Kumandayla gezinmeyi düzelt, minimapı bozma” isteğinde kumanda testini seçiyor ve minimapı koruyor. “Telefonda ve bilgisayarda test et” her iki platformu seçiyor; özellikle korunması istenen masaüstü, kapsamdan ayrı tutuluyor. Altı yeni kontrol ve tam 100 modül testi geçti.
- **C · Giriş ve Bestiyar varlıkları:** `47fede9` üzerinde GitHub’daki gerçek 18 WebP dosyasının RIFF yapısı, boyutu ve dosya sınırları ile bir SVG logonun kök öğesi doğrulandı. En büyük Bestiyar portresi 219.192 B (sınır 600.000); en büyük giriş varlığı 37.652 B (sınır 100.000). Tam piksel açılımı, tarayıcı ve yayın sınanmadı. Kaynak değişmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık • 10.15 TRT

- **A · Geçici zemin izleri:** `6ea4561` kaynak testi, dekoratif beyaz mahzen izini .75→.375, darbe izini .85→.425 opaklıkta doğruladı. Darbe izi söndükten sonra kaldırılıyor, kalıcı izin ömrü değişmiyor. İyileştirme izi, şehir, el yapımı katlar, ilgisiz doku ve kapalı ayar etkilenmiyor. Tarayıcı veya fiziksel cihaz testi değil; kod değişmedi.
- **B · Ash Brief:** [`2b2e7cd`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/2b2e7cd019caccc6c6a41f1010cdd858157793a2) “Bulut kaydı ve eski sekme davranışı aynen kalsın, menü ikonlarını düzelt” isteğinde ikon görevini koruyor, kayıt ve eski sekme davranışını değişiklik kapsamından çıkarıyor. Açık kayıt senkronizasyonu isteği doğru modüle gidiyor. Dört koruma, bir pozitif ve 100 modüllük tam test geçti. Yalnız test dalı güncellendi.
- **C · Paket dosyası başvuruları:** `b7c37fa` üzerinde demo, beta ve giriş HTML/CSS’i, PWA simgeleri ve demo dönüştürmelerinden 40 statik başvuru, gerçek çıktı yolu eşlemesiyle denetlendi. Eksik hedef yok. Dinamik adresler ve gerçek dağıtım çalıştırılmadı; kod değişmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık • 10.45 TRT

- **A · İki parmak ve koşu:** `9aa4c8d` üzerindeki gerçek dokunmatik giriş kodunun Node olay testinde ikinci parmak joystick’i devralmadı. Koşu 259 ms’de kapalı, 260 ms’de açık; yalnız doğru parmak bırakıldığında, panel açıldığında veya odak kaybolduğunda durdu. Dokunma temizliği klavyeden basılı tutulan Space’i bozmadı. Simüle edilmiş olay testi; fiziksel Safari ve canlı oyun değişmedi.
- **B · Ash Brief:** [`66adaba`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/66adababb76acb710eac3913d80e103df42a830b) “Minimap hariç tüm panelleri sadeleştir” ifadesini bir istisna olarak okuyor. Minimap, üst bar ve ayar paneli korumalarının örnekleri ile önizleme/yayın vetosu sınandı. Dört regresyon, iki sınır ve 100 modüllük test geçti. Yalnız görev dalı güncellendi.
- **C · Android arşivi:** `8ccf807` üzerindeki denetleyici 12 APK/AAB senaryosunu gerçek ZIP akışlarında geçti. Türkçe ad ve doğru dosya tutulurken yanlış kök, farklı Unicode yazımı, eğik çizgi farkı, dizin kayması ve 2 MiB sonrasında aynı uzunlukta bozulma reddedildi. Yayımlanmış paket, imza ve fiziksel cihaz sınanmadı; kod değişmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık • 11.15 TRT

- **A · Dil tercihi:** `9aa4c8d` üzerinde on kaynak testi geçti. URL tercihi kayıtlı değerden, kayıtlı değer cihaz dilinden önce geliyor; Android köprüsü hata verirse tarayıcı diline dönülüyor. Dil değişikliği diğer URL ayarları ve konumu koruyor. 552 atlas adayının tam derleme/tarayıcı doğrulaması hâlâ açık; bu turda kod değişmedi.
- **B · Ash Brief:** [`82319b9`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/82319b92a9fa98a50395dc983048973251110bcc) “30 miğfer, 30 silah, 30 zırh, 30 ayakkabı ve 30 eldiven” gibi isteklerde sayıları artık isimleriyle saklıyor. Mitik/ilahi miktarları da ayrılıyor; ekran çözünürlüğü adet diye okunmuyor. Altı yeni istek ve tam 100 modül testi geçti. Yalnız görev dalı güncellendi.
- **C · Oyun güncellemesi:** `1f3a6f0` üzerindeki gerçek sürüm bildirimi kodu, izole DOM ve saatle dokuz kontrolü geçti. Eşzamanlı olaylar tek istek başlatıyor; yükleme veya pencere açıkken yenilenmiyor, onay sırasında kayıt başlarsa ikinci kontrol yenilemeyi durduruyor, güvenli ana menüde bir kere yeniliyor. “Sonra” seçeneği bu vakada 135 sn erteledi. Uygulama politikası testi; canlı CDN veya fiziksel cihaz sınanmadı.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık • 11.45 TRT

- **A · Android görüntü kalitesi:** `9aa4c8d` üzerindeki kaynak testinde tekrarlanan 640×360 boyut değişimleri piksel oranını 1,275’in altına biriktirerek düşürmedi. Alt kalite 1,125’e ve efekt sınırı 35’e inerken, normal ayar 1,5’e ve önceki efektlerine döndü. Ardışık üç talep aynı kareye toplandı. Taklit çizici kullanıldı; fiziksel cihaz ve FPS ölçülmedi.
- **B · Ash Brief:** [`44a7b4d`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/44a7b4db418bb1f78a9e931fd70adc8666f31ee7) “Kaldığın yer neresi?” ve “Hangileri bitti?” sorularını işlem komutu saymıyor. “Devam et, neler kaldı?” işin devam etmesini istiyor; açık dur talimatı öncelikli kalıyor. Dokuz yeni kontrol ve tam 100 modül testi geçti. Yalnız görev dalı güncellendi.
- **C · Yayın tetikleyicileri:** `237606d` üzerindeki üç gerçek workflow filtresi 11 senaryoda karşılaştırıldı. Ana dalda yalnız web yayın belgesi, Android test dosyası veya Gradle değişirse dahi web yayın akışı tetiklenmeye uygun; iş koşulları ve onaylar ayrıca geçerli. Rapor ya da README değişikliği tek başına web akışını tetiklemiyor. Öneri: web dağıtım filtresini daraltmak, doğrulama ve yayını ayırmak. İş akışı çalıştırılmadı veya değiştirilmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık • 12.15 TRT

- **A · Yükleme kartı:** `9aa4c8d` üzerindeki gerçek geçiş kodunda isteğe bağlı görsel gelmezse geçiş devam etti, önceki bölgeden geç gelen görsel yeni kartı değiştirmedi. Kart boyunca hasar durdu, kapanınca devam etti. Bir bölge tek kez işlendi. Deterministik zamanlayıcı/DOM testi; gerçek GPU veya cihaz hızı ölçümü değil.
- **B · Ash Brief:** [`a570346`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/a570346c3449ae0d70131824eecbac1742ca1101) “Nihai sonucu önce ver ardından ana dala al ve canlıya yayınla” talebinde virgül olmasa da sonucu yayından önce vermeyi işaretliyor; mevcut yayın izni ve veto yorumunu değiştirmiyor. Sekiz yeni sıra/sınır kontrolü ve tam 100 modül testi geçti. Yalnız görev dalı güncellendi.
- **C · Web yayın filtresi adayı:** `7636585` tabanlı yerel simülasyonda 21 senaryo geçti. Altı belge/Android değişikliği gereksiz web yayınına gitmezken 15 web veya karma senaryo yayın yolunu korudu. Android ve build workflow’ları ile manuel web tetikleyicisi, yayın/giriş adımları kapsam dışı. Gerçek Actions, büyük diff ve yeniden adlandırma metaverisi sınanmadı. Akış değiştirilmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık • 12.45 TRT

- **A · Düşman model detayı:** `9aa4c8d` kaynak testinde 10 düşman, mesafeye göre 4 tam/5 sade/1 kapalı duruma ayrıldı. Ayrı parçalı model uzakta 11→8, yaklaşınca 8→11 görünür parçaya döndü; birleşik model değişmedi. Zorlanmış çizim hatasından sonra görünürlük geri geldi, boss gizlenmedi. Taklit sahne testi; fiziksel FPS ölçülmedi.
- **B · Ash Brief:** [`780c01e`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/780c01e5cf3dbc4ceabd421f28f4111036589023) “Yalnızca kapalı betaya yayınla” ifadesini herkese açık yayın veya ana dal izni saymıyor. Ayrı ve açık bir canlı yayın komutu farklı kalıyor, durdurma talimatı öncelikli. Yedi hedefli kontrol ve tam 100 modül testi geçti. Yalnız görev dalı güncellendi; beta yayını da yapılmadı.
- **C · Sezon görselleri:** `29fcf35` tabanında gerçek dört dosya (banner, duman, ana çizim, logo; toplam 204.522 B) hem demo hem beta listeleriyle eşleşti. Gerçek gömme kodu her dosyada aynı içeriği üretti; dört ayrı tek bayt bozma kontrolü doğru dosyada durdu. Tam paket veya CDN sınanmadı; kod değişmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık • 13.15 TRT

- **A · Düşman hız sapması:** `9aa4c8d` gerçek menzilli AI ve karar bütçesi kodunun koridor testinde, hızı 2 olan uzaktaki düşman 1 sn’de 3,20 (30 Hz) ve 3,27 (60 Hz) birim yürüdü; bütçe kapalıyken her ikisinde 2,00. Ara hareket ve birikmiş karar süresi hareketi iki kez sayıyor. Karar zamanını azaltmak saldırıyı da etkileyebileceğinden koridor/yakın/temas regresyon testleri olmadan düzeltme yapılmadı. Simüle edilmiş koridor; fiziksel ölçüm veya yayın değil.
- **B · Ash Brief:** [`c12ffa9`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/c12ffa9816c57c91c96434fe67531bc0a41ec818) “Sadece FPS ölçümü yap, kodu değiştirme” ve kayıt kontrolü gibi talepleri değişiklik izni saymıyor. Açıkça yeni test yazma veya düzeltme istenirse bunlar hâlâ değişiklik. Yedi hedefli kontrol ve 100 modüllük tam test geçti. Yalnız görev dalı güncellendi.
- **C · Ses dosyası bütünlüğü:** `cdb0a79` gerçek derleme kontrolü boyutu değişmeyen bozukluğu kaçırdı. Dosya adındaki mevcut içerik kodunu doğrulayan yerel aday üç gerçek örneği kabul edip üç bozuk örneği reddetti. İsimli boss/mahzen müzikleri bu pilotun dışında. Tam 397 dosya veya CI sınanmadı; aday gönderilmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık 13.45 TRT · Üç hat kontrolü

- **A · Uzak menzilli hareket:** [Kaynak `9aa4c8d`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/9aa4c8d43da822aeb43b6e78f5cf527f3afa97ed). `basicAI → chase → moveEnt` 24 kontrollü kaynak senaryosunda denendi. Gerçek kare süresi yalnız örneklenmiş menzilli görüş-dışı yürüyüşe, birikimli süre karar/saldırı zamanlamasına. 30/60 Hz'de 3,20/3,27 → 2,00 birim/s; duvar geçilmedi, yakın menzil ve saldırı zamanlaması korunuyor. Dosya sahipliği kesinleşmeden aday kaynak yazılmadı.
- **B · Ash Brief:** [`b882f26`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/b882f26acedf9294917b08caf9ae6b3e723ffe15). Depo içi `.github/workflows/android.yml` hedef olarak korunuyor; harici URL, mutlak disk yolu ve traversal içindeki sahte kaynak yolları dosya hedefi olarak alınmıyor. 8 odak testi ve mevcut paket geçti; 100 modül ve yetki etiketleri aynı. Yalnız görev dalı.
- **C · Atölye çıktısı:** [Bakım başı `5900745`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/5900745faccc290dc570aaf18edfe344360f93b6). Gerçek Atölye şablonuyla `--verify --check` simülasyonu, kasten eski/eksik dört HTML ve manifest örneğini kabul etti; üretilen HTML ve manifesti dosyalarla karşılaştıran salt okunur aday dördünü de yakaladı. Canlı dosyanın yanlış olduğu iddiası yok. Derleyici, workflow, ana dal ve yayın değişmedi.

## 19 Aralık 14.15 TRT · Üç hat kontrolü

- **A · Saldırı zamanlaması:** `9aa4c8d` gerçek savaş kodunun kontrollü testlerinde uzak düşman menzile girer girmez saldırıya başladı. Tekrar uzaklaşınca başlamış saldırı yavaşlamadı; mermi 30 ve 60 Hz'de 0,40 saniyede bir kez çıktı. Düşman sersemletildiğinde ve çevrimiçi misafir senaryosunda zaman birikimi temizlendi. Çizim, ağ ve cihaz sınanmadı; oyun kodu değişmedi.
- **B · Ash Brief:** [`cf92fd0`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/cf92fd05568ee6944ddfa2ec34a2e04c8d7e26ea) “butonları hizala” ve “üst barı hizalar mısın?” isteklerini inceleme yerine uygulamaya yönlendiriyor. Yalnız kontrol, önce önizleme ve minimap koruması ayrımı korunuyor. Altı hedefli senaryo ve mevcut 100 modül test paketi geçti. Yalnız görev dalı güncellendi.
- **C · Sürüm notları:** `7513d00` kaynak üreticisi takip edilen 27 bölüm ve 185 maddeyi iki kez birebir üretti. Kontrollü başlık biçimi değişikliğinde araç hata vermeden 0 bölüm döndürdü. Aday kural: sonuç boşsa mevcut dosyayı ezmeden dur. Mevcut notlar sağlam; derleyici değiştirilmedi ve hiçbir yayın tetiklenmedi.

## 19 Aralık 14.45 TRT · Üç hat kontrolü

- **A · Cadı pelerini:** `9aa4c8d` içindeki gerçek akış kodu 5.763 köşeli kontrollü geometride çalıştırıldı. Karışık zırh/pelerin topolojisi ve yanlış model imzası reddedildi; geçerli kopyanın omuz dikişi sabit kaldı. Aynı zaman damgasında ikinci güncelleme yok; bir sonraki adım 17.289 konum değerinin 2.940'ını güncelleme aralığına aldı. Gerçek model, GPU veya fiziksel cihaz ölçümü değil; oyun değişmedi.
- **B · Ash Brief:** [`37cc242`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/37cc242de653cbad17f8943dccd100017f9b45a2) “font taşmalarını gider” ve “taşan yazıları sığdır” isteklerini HUD okunabilirlik denetimine yöneltiyor. Salt test ve alıntı değişiklik yetkisi vermiyor; minimap koruması yerinde. 5 hedefli test ve mevcut 100 modül paketi geçti. Yalnız görev dalı güncellendi.
- **C · Modül adı tekilliği:** `e481ac4` ağacında 656 numaralı JS modülünün dosya adları benzersiz. Üç kontrollü çakışma senaryosunda aynı adın farklı klasörlere gelmesi seçimi/derleme sırasını belirsizleştirebildi; aday kontrol çakışmaları iki tarama sırasında da reddetti. Bugünkü ağaçta kusur yok; derleme aracı değiştirilmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık 15.15 TRT · Üç hat kontrolü

- **A · Gerçek pelerin modelleri:** `9aa4c8d` tabanındaki Şövalye, Cadı, Ejder ve Kıyamet GLB dosyalarının gerçek köşe ve üçgenleriyle 5 pelerin bölgesi sınandı. Hiçbir üçgen kumaşı zırha bağlamıyor; Ejder'in katı orta bölümü kumaş dışında. Dört model 53 eklemli. Sonraki aşama: animasyon sırasında zırha girme için önden ve arkadan tarayıcı testi. GPU süresi ya da fiziksel cihaz ölçülmedi; oyun dalı değişmedi.
- **B · Ash Brief:** [`71fbe23`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/71fbe230d83dde53841567129e769473a885d068) ikon küçültme isteğini dokunma alanını koruma şartından ayırıyor ve mobil dokunma testini öneriyor. Açıkça dokunma alanını büyütme isteği çalışmaya devam ediyor. Beş yeni örnek ve 100 modüllük mevcut test paketi geçti; yalnız görev dalı güncellendi.
- **C · CSS derleme kontrolü:** `d13c87d` denetleyicisi kontrollü örneklerde tırnak içindeki parantezleri kod saydı: dört geçerli parçayı reddetti, bir gerçek kapanış hatasını kaçırdı. Tırnak/kaçış/yorum ayrımı yapan yerel aday sekiz örneği doğru ayırdı. Mevcut stil dosyalarının bozuk olduğuna dair bulgu yok; derleyici ve CI değiştirilmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık 15.45 TRT · Üç hat kontrolü

- **A · Cadı pelerin yakası:** `9aa4c8d` gerçek Cadı GLB'sinde (`4f2c956`) mevcut uygulama yeniden hesaplandı. Yaka yakınındaki 85 ölçümde ortanca arka yüz boşluğu 0,077264'ten 0,002500 model birimine indi. 160 eşleşmede yeni arka yüz geçişi yok; 47 noktada yüz eşleştirmesi yok. Başlangıç pozu, hareket sırasında çarpışma veya tarayıcı sonucu değil. Oyun değişmedi.
- **B · Ash Brief:** [`b507cb3`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/b507cb3281e279faca12d535c240050d5fd1332c) kombo yazısının konumunu ve süresini değiştiren talepleri HUD denetimine bağlıyor. %15 ve 2 saniye ayrı korunuyor. Minimap ve yayın istisnaları ile altı hedefli kontrol ve mevcut 100 modül paketi geçti. Yalnız görev dalı.
- **C · Mevcut CSS için karşı kontrol:** `3f0d9b1` kayıtlı oyun ve demo HTML'sinden alınan 597.758 ve 555.549 JS kod birimlik CSS bloklarında önceki tırnak/parantez örüntüsü bulunmadı. Mevcut ve aday denetim ikisini de dengeli buldu. Yeni derleme veya CI çalıştırılmadı.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık 16.15 TRT · Üç hat kontrolü

- **A · Hareket bankası:** `9aa4c8d` içindeki çalışma zamanı indeksi, kaynak manifesti ve `mocap588.bin` karşılaştırıldı. 200/200 klip kimliği, yuvası, kaynak kodu, süresi ve ağırlığı eşleşti; 4.648 anahtar karedelik ikili pakette aralıklar boşluksuz ve çakışmasız. 134 CMU kesiti 93 kaynaktan, 66 Mesh2Motion kesiti 65 kaynaktan geliyor; ikincisi insan çekimi diye sayılmadı. Bu bankada yürüyüş/koşu yuvası yok; 13 kanal üst gövdeyle sınırlı. Hareketli pelerin ve tarayıcı görüntüsü sınanmadı; oyun dalı değişmedi.
- **B · Ash Brief:** [`f5a0378`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/f5a03783c9a641b7a83ee7e9af2e958fe2f38efc) envanterdeki 3B karakteri ayrı pozda gösterme isteğini inceleme değil uygulama olarak sınıflandırıyor. Dünya modelini ve minimapı koruma, önce önizleme ve yayın istememe kuralları geçerli. Yedi yeni kontrol ve mevcut 100 modül paketi geçti. Yalnız görev dalı güncellendi.
- **C · 3B Atölye derleme eşitliği:** `3fc8fd1` için [CI](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50489527745) oyun/atölye derleme denetimini geçti. Ayrı salt okunur yeniden oluşturma, saklanan Atölye HTML'sini 749.500, manifesti 399 kod biriminde birebir eşledi. CI'nın kendisi saklanan çıktıları karşılaştırmıyor. Oyun ve Atölye tarayıcıda açılmadı; derleme aracı değiştirilmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık 16.45 TRT · Üç hat kontrolü

- **A · Yürüyüş ve dönüş kaynakları:** `9aa4c8d` üzerinde 12 çalışma zamanı modülü incelendi. Şövalyede 12 ayrı hareket kaynağı doğrulandı; aynı koşu kaynağı iki kez sayılmadı, bazı dönüşler kasaba ve kalkanla sınırlı. Cadıda kasaba ve mahzende çalışan 48 anahtarlı yürüyüş ve 44 anahtarlı koşu var; 5 ACCAD geçişi üst gövdeyle sınırlı. Olağan ölüm yolu modeli gizliyor; bu kaynaklarda ayrı ölüm klibi gösterilmedi. Kaynak denetimi, poz/tarayıcı testi değil; dal değişmedi.
- **B · Ash Brief:** [`565cb52`](https://github.com/EmreOzslu/K-l-Mahzeni/commit/565cb52c415fe801b2833665ec789d657c6f8935) kilitlenen düşman panelini genel HUD veya model işinden ayırıyor. Hedef panelinin iki kaynak dosyası ile HUD testini öneriyor; korunan düğmeler ve yayın sınırı değişmedi. Altı yeni senaryo ve mevcut 100 modül paketi geçti. Yalnız görev dalı.
- **C · Yayın belgeleri:** `800f44d` üzerinde 7 belgede 44 yerel bağlantı tarandı, 21 benzersiz hedef sabit committe doğrulandı. Belgelerin kanonik beta adresi `ashbelow-beta…`, beta workflow'unun doğruladığı ve demoya aktardığı adres `kul-mahzeni-beta…`. Bu kaynak farkı, canlı adresin bozuk olduğunu göstermiyor; olası yönlendirme doğrulanmadı ve ayarlar değişmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık 17.15 TRT · Üç hat kontrolü

- **A · Mahzende ani dönüş:** `9aa4c8d` içindeki gerçek `applyStance180` kodu kontrollü hareket girdileriyle çalıştırıldı. Şövalye 180° döndüğünde eski iki ayak desteği aynı karede temizlendi; aynı zaman damgası yeniden çözüm üretmedi. Sonraki kararlı adımda tek yeni destek çözüldü. Yavaşlama ve bölge değişimi de eski desteği temizledi. Bu, sahte kemik matrisleriyle kaynak testi; gerçek ayak teması/poz ve GPU sınanmadı.
- **B · Ash Brief:** [19f244e](https://github.com/EmreOzslu/K-l-Mahzeni/commit/19f244e5bc4e6aa094a0a853d1bce22528a60d52) yürüme hızına göre adım sesini ayarlama isteği tek başına geldiğinde artık uygulamaya yönlendiriyor. Eski sese dönme ve hız eşleme aynı istekteyse ikisi de korunuyor; kasaba ve binek sesi kapsam dışı kalabiliyor. Yedi odak testi ve mevcut 100 modül paketi geçti. Yalnız görev dalı.
- **C · Android paket kapsamı:** `4802c11` kaynağında 5 doğrudan başlatma bağlantısı sınandı. İç dizindeki SVG ve iki font Android'e taşınıyor; site kökündeki `icon-192.png` ve `manifest.webmanifest` yerlide kopyalanmıyor. Manifest ayrıca `icon-512.png` kullanıyor. Bunlar PWA/web metadatası; Android'de oyun hatası veya gerçek ağ isteği görülmüş değil. APK derlenmedi, dosya değişmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık 17.45 TRT · Üç hat kontrolü

- **A · Şehirde 90° üst gövde dönüşü:** `9aa4c8d` içindeki `402_sovalye_dikdonus.js` ve gerçek gömülü ACCAD klibi kontrollü iskeletle çalıştırıldı. Yalnız 7/20 kanal (1–5, 18–19) etkilendi; leğen ve bacaklar değişmedi. Aynı karede ilave kemik veya matris yazımı yok. 0,52 radyan yeniden yönlendirme 145 ms bırakma başlattı, 160 ms örneğinde temizlendi. Mahzende şehir katmanı kaldırılıyor. Gerçek ekran duruşu ve cihaz performansı ölçülmedi.
- **B · Ash Brief:** [40032e3](https://github.com/EmreOzslu/K-l-Mahzeni/commit/40032e32f891007d2aa8eb7376b23d33eb075e22) “vurunca karakter küçülüyor” isteğini darbe geri bildirimi ve mevcut `darbe_ritmi521.cjs` kontrolüne yöneltiyor. Yazı, simge ve yalnız ses istekleri ayrı. Üç olumlu, üç olumsuz örnek ve 100 modüllük mevcut paket geçti. Oyundaki küçülme hatasına bir yama uygulanmadı.
- **C · Android PWA metadatası:** `e7ac90d` ağacında üç kök dosyanın (manifest ve iki PNG, toplam 9.695 bayt) paketlenmesi eksik bağlantıları kapatıyor ve aynı oyun HTML'sini koruyor. Etiketleri ayıklamak 152 kod birimi çıkaran, Android'e özel ikinci bir HTML çıktısı gerektiriyor. Öneri: üç dosyayı paketleme ve APK/AAB doğrulamasına birlikte eklemek. Yerel başlatıcı simgesi Android kaynaklarından geliyor; cihaz davranışı doğrulanmadı, paket/CI değiştirilmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık 18.15 TRT · Üç hat kontrolü

- **A · Cadı'nın yürüme/koşu geçişi:** `9aa4c8d` içinde gerçek 48 anahtarlı yürüyüş ve 44 anahtarlı koşu verisiyle 20 kanal çözüldü. Kontrollü iskelette 1,8→4,0 hız geçişi 60 Hz'de 183 ms ve 30 Hz'de 200 ms; duruşta katman iki senaryoda yaklaşık 133 ms'de söndü. Aynı zaman damgası ikinci kez ilerlemedi. Gerçek GLB çizimi, ayak teması ve cihaz performansı doğrulanmadı.
- **B · Ash Brief:** [696d1fd](https://github.com/EmreOzslu/K-l-Mahzeni/commit/696d1fd1ba29145f9b749cfc7c2820a35dbf769d) temel saldırı direnci için %92 tavanını %80 eşiği ve %50 elit değerinden ayrı tutuyor. İstek artık düzeltme olarak doğru denge testine gidiyor. Altı odak vakası ve 100 modüllük paket geçti. Oyun dengesi ve yayın yetkisi değişmedi.
- **C · PWA dosyaları için yerel paket adayı:** `aabeea3` tabanlı aday, üç kök dosyasını kopyalayan paketleme komutunu ve APK/AAB doğrulayıcısını kapsıyor. 22 ZIP testi geçti; eksik, yinelenen ve farklı baytlı dosyalar reddedildi. Ek üç tetikleyici yolu ve kopyalama argümanları kontrol edildi. Aday gerçek Gradle/CI ve cihaz testinden geçmedi; workflow değiştirilmedi.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık 18.45 TRT · Üç hat kontrolü

- **A · Cadı'nın bekleme katmanı:** `9aa4c8d` içindeki `427_cadi_durus.js` ve gerçek 112 karelik ACCAD Sway verisi kontrollü iskeletle çözülüp çalıştırıldı. Duruşta ağırlık 300 ms'de 0,542, 600 ms'de 1; hareket başlayınca 167 ms içinde sıfır. Beceri katmanı hemen temizliyor. Aynı zaman damgası zorla yeniden çağrılırsa ikinci matris güncellemesi ve 0,00089 yerel Y farkı görüldü; normal oyunda tekrarlandığı kanıtlanmadı. Görsel poz ya da fiziksel cihaz ölçülmedi; oyun değişmedi.
- **B · Ash Brief:** [90c34ea](https://github.com/EmreOzslu/K-l-Mahzeni/commit/90c34ea27ca076cd262cc61a48c8319fd309c40f) “bekleme süresi iki kat, mana iki kat” isteğini iki ayrı sayısal hedefle uygulamaya yöneltiyor. Temel saldırı korununca yalnız koruma olarak işaretleniyor; mevcut beceri testi seçiliyor. Altı odak vakası ve 100 modüllük paket geçti. Oyun değerleri ve yayın yetkisi değişmedi.
- **C · Android hazırlama ve yayın sırası:** Manifest ve iki gerçek PNG (toplam 9.695 bayt), geçici gerçek klasöre aday kabuk komutuyla kopyalandı; baytlar, manifestin iki hedefi ve sentetik index/alt varlık değişmedi. Gradle veya APK/AAB üretilmedi. Mevcut workflow bakım dalında yayın çalıştırmaz; APK kendi yayını öncesinde, AAB kendi yüklemesi öncesinde doğrulanır fakat APK yeni AAB hazır olmadan değiştirilebilir. Bu iki paket birlikte ve bölünmez yayımlanıyor demek değildir.

Ana dal ve web/APK yayını değiştirilmedi.

## 19 Aralık 19.15 TRT · Üç hat kontrolü

- **A · Cadı eşya alma:** `9aa4c8d` üzerindeki ACCAD PickUpBox katmanında sekiz kontrollü vaka geçti. Yerel toplama her vakada bir kez çağrıldı; yalnız başarılı, önden ve tekli elle toplama eğilmeyi başlattı. Hareket 120 ms sönüş başlattı; tekrar durmak katmanı canlandırmadı. Gerçek iskelet çizimi ve fiziksel cihaz denenmedi.
- **B · Ash Brief:** [30b1c1d](https://github.com/EmreOzslu/K-l-Mahzeni/commit/30b1c1d1e4de268099055e98d960a1ffd5d7d199) boss/bestiyer görseli revizyonlarını mevcut sanat portföyü ve düşman görünümü testine yönlendiriyor; denge/kapı ve salt soru ayrı kaldı. Üç eski hata giderildi, dört olumsuz örnek ve 100 modüllük paket geçti. Oyun görselleri değiştirilmedi.
- **C · Android tetikleyici kapsamı:** Bakım dalındaki workflow iki doğrulayıcıyı çalıştırıyor ancak testlerin kendi yolları `push.paths` içinde yok. Yalnız bu dosyalara dokunan bir değişiklik, bu workflow ana dala taşınırsa otomatik Android turu başlatmaz. İki kesin yol ekleyen yerel aday altı tetikleme vakasını geçti; 16 APK/AAB içerik birim testi de geçti. Ana dalda aynı yol filtresi var, fakat ana daldaki workflow bu doğrulayıcıları henüz çağırmıyor. Workflow, imza ve yayın değiştirilmedi.

## 19 Aralık 19.45 TRT · Üç hat kontrolü

- **A · Normal ölüm ve kontrol noktası:** `9aa4c8d` kaynaklarıyla Şövalye ve Cadı kontrollü Node senaryosunda aynı ölüm ve kontrol noktası çağrısını iki kez aldı; bir kayıt çağrısı, tek XP/altın kesintisi ve tek bölge geçişi görüldü. Kat 17’de kayıt 20 ise 15’e çekildi; başka bölgeden kayıt 10 ise 11’e dönüldü. Beş özel modda normal kontrol noktası gizli. Depolama, arayüz ve bölge geçişi taklit edildi; gerçek kayıtlar ve cihaz denenmedi.
- **B · Ash Brief:** [fd753fc](https://github.com/EmreOzslu/K-l-Mahzeni/commit/fd753fccb2c8eace8dd0ca09c1ebe6e9c93b4676) yükleme ekranının bölge ve ilk kare hazır olana kadar görünmesi isteğini mevcut yükleme kartı dosyasına ve testine yönlendiriyor. Dört yanlış salt inceleme yönlendirmesi düzeldi; dokuz odak vakası ve 100 modüllük paket geçti. Oyun yükleme kodu ve performansı değişmedi.
- **C · Beta dağıtım kanıtı:** Bakım dalındaki web workflow (blob `80dc1f64`) demo `version.json` sürümünü beklenen commit ile karşılaştırıyor; beta kontrolü servis hazırlığını doğruluyor ama commit’i karşılaştırmıyor. Dört yerel örnekte sağlıklı eski veya kimliği bilinmeyen sürüm hazırlık kontrolünü geçebildi. Bu, canlı beta eski demek değil; hazırlık ile sürüm kimliği ayrı raporlanmalı. Uç noktaya istek gönderilmedi ve workflow değişmedi.

## 19 Aralık 20.15 TRT · Üç hat kontrolü

- **A · Yerdeki ganimet etiketleri:** `9aa4c8d` içindeki `ops/cloudflare/account/ground-labels.mjs` kapanışı 36 preset/eşya senaryosunda geçti. Görev ve eşsiz eşyalar korundu; Tümü kalıcı filtreyi değiştirmeden gizli etiketi gösterdi. Yakın/görünür olma ve Enter tekrarında tek kayıt davranışı da doğrulandı. Tarayıcı, depolama ve projeksiyon yerine kontrollü örnekler kullanıldı; oyun ve düşüş oranları değişmedi.
- **B · Ash Brief:** [2fd3f3f](https://github.com/EmreOzslu/K-l-Mahzeni/commit/2fd3f3f4aca5cfbf62e7985fc10b288757ff1222) mahzen kapısının oyuncuyu veya düşmanı dışarıda bıraktığı tarifleri patron odası koduna ve arena kapısı testine yönlendiriyor. Üç olumlu, dört olumsuz ve 100 modüllük paket geçti. Oyundaki arena kodu değişmedi.
- **C · Web dağıtımında HTTP kontrolü:** `.github/workflows/km-beta-stage.yml` (`80dc1f64`, satır 108) son demo kontrolünde curl’ün işlem durumunu değil yazdığı HTTP kodunu sınadığı için `404` yazıp `28` ile sonlanan curl’ü kabul edebiliyor. Dört yerel Bash senaryosunda aday hem transport başarısını hem 404’ü şart koştu; `404/0` geçti, `404/28`, `200/0` ve `000/7` reddedildi. İstek için 10 sn zaman aşımı ekleyen düzeltme [13b61ed](https://github.com/EmreOzslu/K-l-Mahzeni/commit/13b61edde5f5f0e70db067f2ef599a2284e11525) ile yalnız bakım dalına alındı. Canlı adres veya dağıtım denenmedi.

## 19 Aralık 20.45 TRT · Üç hat kontrolü

- **A · Şövalye eşya alma animasyonu:** `9aa4c8d` üzerindeki Şövalye alma kodunda 11 gömülü ACCAD izinin boyutu doğrulandı. Başlangıç ekipmanında güvenli önden alım kabul edildi; nadir zırh ve kalibrasyon dışı kalkan reddedildi. Erişilemez ayak hedefi taklidinde animasyon geri alındı ve oyuncunun konumu değişmedi. Gerçek modelin ayak teması, fiziksel cihaz veya canlı oyun denenmedi.
- **B · Ash Brief:** [6705906](https://github.com/EmreOzslu/K-l-Mahzeni/commit/6705906b419c584bb7e76d765688ed0544508964) basılı tutarak asa şarj etme ve ateş etme isteğini uygulama olarak tanıyıp mevcut asa testine yönlendiriyor. Üç olumlu, üç olumsuz ve mevcut 100 modül testi geçti. Kombat tuşları korundu; oyunun asa davranışı ve yayın değişmedi.
- **C · Android geriye sürüm riski:** Bakım dalındaki `.github/workflows/android.yml` (`ee9e3bc2`) ve ana dalın salt okunur örneği (`e287076d`) `apk-latest` sürümünü silip çalışmanın numarasıyla yeniden oluşturuyor. Android `versionCode` da bu numaradan geliyor (`b1a00785`). [GitHub belgesine](https://docs.github.com/en/actions/reference/workflows-and-actions/variables#default-environment-variables) göre yeniden çalıştırma aynı numarayı kullanır. Seri çalışma ayarı bu sıralama sorununu engellemez. Altı yerel örnekte başlıktan numara okuyan aday eski veya doğrulanamayan sürümü reddetti, fakat eski workflow tanımını yeniden çalıştırmaya karşı bu koruma tek başına yeterli değil. Workflow, ana dal ve APK yayını değiştirilmedi; canlı APK sürümü okunmadı.

## 19 Aralık 21.15 TRT · Üç hat kontrolü

- **A · Grafik bağlantısı geri dönüşü:** `9aa4c8d` üzerindeki `src/js/cekirdek/69_fps.js` (`f3c3b681`) gerçek olay işleyicileri kontrollü DOM ve zamanlayıcıyla çalıştırıldı. Yinelenen kayıp tek panel ve tek 4,5 saniyelik zamanlayıcı açtı; çizim ve kumanda durdu. Geri dönüş paneli ve zamanlayıcıyı kapattı ve ikisini yeniden çalıştırdı. Görünmeyen sekme odağı çalmadı. Fiziksel cihaz, gerçek GPU kaybı ve ağ oturumu test edilmedi.
- **B · Ash Brief:** [8d8c496](https://github.com/EmreOzslu/K-l-Mahzeni/commit/8d8c4961194600dc7fe64a20bfc0d61a3a1f4b50) düşman kontrastı ve köpek silüeti isteklerini var olan görsel model dosyasına ve bestiyar testine bağlıyor. Üç hedef örnek ve üç olumsuz örnek (HUD, yapay zekâ, çarpışma alanı) ile mevcut 100 modül paketi geçti. Bizzat oyun dosyası değişmedi.
- **C · Derleme doğrulaması:** `tools/build.py` (`5467d9b7`) eskiden `--single index.html --verify` birleşiminde doğrulamayı atlayıp dosyayı yazıyordu. [bb269ff](https://github.com/EmreOzslu/K-l-Mahzeni/commit/bb269ff2536826a5461a3a22ee8d3dfed70f5e17) iki seçeneği bir arada hiçbir işlemden önce reddediyor. Geçici hedef dosya ve taklit derleme işlevleriyle beş vaka geçti; dört normal komutun davranışı eş. Canlı CI/derleme ve yayın çalıştırılmadı.

## 19 Aralık 21.45 TRT · Üç hat kontrolü

- **A · Bulut kaydı geri kazanımı:** `9aa4c8d` üzerindeki `ops/cloudflare/account/gameplay-save-canonical.mjs` (`a5cb384a`) kontrollü kayıt ve ağ örnekleriyle çalıştırıldı. Yanıt kaybı ve hatalı sürüm yanıtından sonra aynı ilk kaydın işlendiği doğrulandı; daha yeni yerel taslak sonraki yazmaya kadar kaybolmadı. Bağımsız sürüm uyuşmazlığında otomatik yazma durdu ve taslak kaldı. Gerçek ağ, oturum veya oyuncu kaydı kullanılmadı.
- **B · Ash Brief:** [fba3193](https://github.com/EmreOzslu/K-l-Mahzeni/commit/fba319357c7226fc05c911405d923c3083e40927) ekipman yükseltme bildiriminin konumu ve boyutuna yönelik isteği ilgili CSS/JS dosyalarına ve genel mobil dokunma kontrolüne bağlıyor. İki olumlu, üç olumsuz ve mevcut 100 modül paketi geçti. Mobil kontrol panelin kendisini sınamıyor; oyun arayüzü değişmedi.
- **C · Derleme seçenekleri:** [0d51056](https://github.com/EmreOzslu/K-l-Mahzeni/commit/0d510563f8f5519f9fc532772b318ea71df42ed1) `--single` için açık çıktı yolunu şart koşuyor. Önceki sürümde atlanan yol hata izi üretebiliyor, sonraki `--check` seçeneği dosya adı olabiliyordu. Üç gerçek CLI reddi (önceki `--verify` çakışması dahil) ve iki taklit geçerli komut geçti; hedef dosyalar değişmedi. Tam derleme, CI ve yayın çalıştırılmadı.

## 19 Aralık 22.15 TRT · Üç hat kontrolü

- **A · Ses ayarı:** `9aa4c8d` üzerindeki `src/js/ses/99v_vol10.js` (`36c1ee3f`) sentetik ses aygıtında ilk açılışta müzik %60 ve efekt %80 olarak kuruldu. Kayıtlı sıfırlar korundu; geç bağlanmada iki kanal yalnız bir kez oluştu ve müziği %35’e almak efekti değiştirmedi. Cihazda dinleme veya canlı oyun testi yok.
- **B · Ash Brief:** [92c50dd](https://github.com/EmreOzslu/K-l-Mahzeni/commit/92c50dd4aafe903d44509be5e3805e26b41a5508) iki oklu sınıf sayacının görünüm talebini ilgili dosyalara ve var olan sınıf duman testine bağlıyor. Beş hedef ve 100 modül testi geçti; sayaç düzeni değişmedi.
- **C · Derleyicide yinelenen fonksiyon:** `tools/build.py` (`7d9b17f3`) aynı dosyadaki üst düzey fonksiyon tekrarlarını atlayabiliyor. Altı yerel örnekte iki aynı dosya hatası doğrulandı; önerilen kontrol bunları yakaladı. Mevcut tüm kaynaklar taranmadan ve tam derleme yapılmadan koruma yayıma alınmadı.

## 19 Aralık 22.45 TRT · Üç hat kontrolü

- **A · Dokunmatik giriş:** `9aa4c8d` üzerinde envanter açılırken basılı joystick değerinin korunup kapanıştan sonra yeni dokunuş olmadan hareket üretebildiği sentetik olaylarla doğrulandı. Kaynaklar `src/js/x/127_odak.js` (`0df0132`) ve `src/js/cekirdek/10_main.js` (`2e0b8b1`). Fiziksel cihazda doğrulanmadı; dokunma boyutuna veya oyuna müdahale edilmedi.
- **B · Ash Brief:** [77fb041](https://github.com/EmreOzslu/K-l-Mahzeni/commit/77fb04159752ad98006ca063c8920274bf29f05c) Kül Yükü panelinin boyut, saydamlık ve konum talebini var olan arayüz dosyalarına yönlendiriyor. İki olumlu ve dört olumsuz örnek ile 100 modül paketi geçti. Sadece inceleme soruları ve ganimet mantığı kapsam dışı; oyun görünümü değişmedi.
- **C · Yerel Varlık Atölyesi doğrulaması:** [74142bd](https://github.com/EmreOzslu/K-l-Mahzeni/commit/74142bd1cbef23ff17e37560a69dd5a806c7c37d) `tools/build.py --check` akışında Atölye sözdizimi denetimini altı açık çıktı yazımının önüne aldı. Gerçek Node sözdizimi denetimi ve taklit yazmalarla hatalı Atölye için altı yerine sıfır hedef yazımı; geçerli derleme ve CI doğrulama akışı değişmedi. İlk oyun hazırlığında harici ses üretimi bu sayıya dahil değil. Tam derleme ve yayın yapılmadı.

## 19 Aralık 23.15 TRT · Üç hat kontrolü

- **A · Envanter ve etkin joystick:** [5bd9788](https://github.com/EmreOzslu/K-l-Mahzeni/commit/5bd9788943e75e113c49bb44d75eb246e59c8eb6) yalnız mobil QA dalında panel ilk açıldığında eski joystick sahibini ve hareket girdisini bırakıyor; panel açıkken yeni saha dokunuşu içeri verilmez. Asıl panel açma ve pointer capture kodundan oluşturulan 844×390 Chromium örneğinde basılı joystick’in eski davranışı tekrarlanabildi; adayda panel düğmesi dokunmayı aldı ve kapanıştan sonra yalnız yeni dokunuş joystick’i yeniden sürdürdü. Bekleyen oyun eylemi bozulmadı. Tam oyun, fiziksel Android ve tüm panel türleri test edilmedi.
- **B · Ash Brief:** [f7527cd](https://github.com/EmreOzslu/K-l-Mahzeni/commit/f7527cda57fce8c7cd9a599ddd9db80bd4ac0aea) sekmeden dönünce ses kesilmesi talebini sesin geri başlamasını ve demo paketini denetleyen mevcut kontrollere öncelikle bağlıyor. Dört yeni hedef/olumsuz ve önceki 100 modül tetikleyicisi geçti. Değişiklik oyun sesini veya canlı yayını değiştirmez.
- **C · Modül rehberi gruplaması:** `tools/build.py` (`fa63695`) için dört kontrollü örnek: mevcut aralık dışında numara alan varsayımsal eski kaynak, modül rehberinde durabiliyor veya `x/` olarak yanlış gruplanabiliyor. Yerel aday kontrollü örnekleri geçti; gerçek dalda böyle bir kaynak saptanmadığından ve tam derleme karşılaştırması yapılmadığından derleyiciye alınmadı. Ana dal, canlı web ve APK değişmedi.

## 19 Aralık 23.45 TRT · Üç hat kontrolü

- **A · Oyun içi mobil kontrol:** [5bd9788](https://github.com/EmreOzslu/K-l-Mahzeni/commit/5bd9788943e75e113c49bb44d75eb246e59c8eb6) için Chromium WebGL 844×390’da gerçek oyun ve envanter açıldı. Dalın iki hazır HTML çıktısı düzeltmeyi içermediğinden geçici ana HTML’ye iki tam kaynak değişikliği yerleştirildi. Sentetik dokunmada eski sürüm joystick sahibini envanter boyunca korudu; aday açılışta bıraktı ve kapanınca yalnız yeni dokunuş sahipliği aldı. Karakter konumunda iki sürümde de küçük kayma gözlendi; sıfır kayma doğrulanmadı. Harici varlıklar kapalıydı; kanonik derleme, cihaz ve APK sınanmadı.
- **B · Ash Brief:** [a0a1303](https://github.com/EmreOzslu/K-l-Mahzeni/commit/a0a13030dc97e0857b640f7d25f3beead0b98c1a) Mahzen seçimindeki okunmayan veya taşan yazıları inceleme yerine mevcut okunabilirlik yamasına ve genel mobil dokunma kontrolüne yönlendiriyor. İki olumlu, iki olumsuz vaka ve mevcut test paketi geçti. Mobil kontrol bu ekranın görsel kalitesini kanıtlamaz; oyun arayüzü değiştirilmedi.
- **C · Derleme ve modül rehberi:** Bakım dalındaki [Derleme kontrolü](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/50535004111) başarılı. Modül rehberinde 215 eski kayıt 1–99 aralığında, diğer 441 kayıt `x/` altında. Önceki sentetik gruplama adayı gerçek dalda tekrarlanmadığından derleyiciye eklenmedi. Ana dal ve canlı sürüm değişmedi.

## 20 Aralık 00.15 TRT · Üç hat kontrolü

- **A · Hareket kayması:** [5bd9788](https://github.com/EmreOzslu/K-l-Mahzeni/commit/5bd9788943e75e113c49bb44d75eb246e59c8eb6) dalındaki gerçek oyuncu hareketi ile panel ve joystick kodu kontrollü 30/60 Hz testinde çalıştırıldı. Yeni girdi yokken envanter açık ve kapalı durumlarında konum farkı sıfır. Önceden kabul edilmiş atılma simülasyon durduktan sonra normal biçimde devam edebiliyor; bu, önceki Chromium testindeki küçük farkın nedeni olarak kanıtlanmadı. Yeni yama yok.
- **B · Ash Brief:** [1667076](https://github.com/EmreOzslu/K-l-Mahzeni/commit/16670767c0d6170a65e572cb56f406be2b986534) kuşanılan ekipmanın görünmemesi ve yanlış miğfer sorununu ilgili kaynaklara ve ekipman WebGL kontrolüne yönlendiriyor. Dört yeni ve mevcut testler geçti; oyun görseli veya kuralları değişmedi.
- **C · Yerel beta derleme rehberi:** Yerel kabukta tanımsız `GITHUB_SHA` gerçek Node giriş kontrolünde derlemeyi reddediyordu. Rehber artık temiz checkout’ta SHA’yı HEAD’den alıp hem ortam değişkeni hem argüman olarak veriyor. Giriş kontrolü doğrulandı; tam paket veya dağıtım çalıştırılmadı. Ana dal ve canlı sürüm değişmedi.

## 20 Aralık 00.45 TRT · Üç hat kontrolü

- **A · Uyarlanabilir görüntü kalitesi:** [f166a54](https://github.com/EmreOzslu/K-l-Mahzeni/commit/f166a54d744b75e89271bdaa0e23051d3931e1a4) kaynakta ilk kalite düşüşünü gerçek bir önceki toparlanma yokken tekrar düşüş saymıyor. Kontrollü sanal saat testinde geri yükseltmek için 40 yerine 20 uygun ölçüm gerekti (400 ms aralık; ayrı bekleme süresi hariç). Gerçek tekrar düşüşünde artırılmış bekleme ve aynı karede tek yeniden boyutlandırma korundu. Tarayıcı/cihaz FPS veya derleme paritesi ölçülmedi. Commit dosya kapsam kilidi kontrolünden önce test dalına gönderildi; bu commit kilit ve kabul kontrolleri tamamlanmadan main’e alınmamalı.
- **B · Ash Brief:** Gerçek ters kamera açısı ve engel kesiti isteği doğru kaynak dosyasına ve bitişik malzeme/çizim kontrolüne yönlendirildi. İki olumlu ve iki olumsuz örnekle mevcut test takımı geçti. Bu kontrol ters açıdaki oyuniçi görseli doğrulamıyor. İki dosyanın kapsam kilidi bu turda doğrulanamadı; aday pushlanmadı, dal 1667076'da kaldı.
- **C · Geliştirici komutu:** `kx.py plan` alt komutu hata koduyla dönse bile başarılı çıkabiliyor; boşluk içeren checkout yolu da doğru aktarılmıyor. Kontrollü alt süreç testinde liste argümanlı aday yolu tek parça korudu ve 2 çıkış kodunu aktardı. `tools/kx.py` bakım kilidinin dışında, kaynak değişmedi. Ana dal ve canlı sürüm değişmedi.
