# Ashbelow · 50 büyük iyileştirme

15 Aralık, 04:48–12:48 TRT. 05:00–12:30 arası 16 yarım saatlik çalışma başlangıcı. Bu belge 50 maddelik iş sırasıdır, 50 işin tamamlandığına dair rapor değildir. Oyun kapsamı: Kül Şövalyesi ve Fırtına Cadısı oynanabilir; diğer altı sınıf korunur. Açık demo Mahzen 2'de biter. Kapalı beta girişi, kayıtlar, co-op kuralları, APK ve Play yayını değişmez. Öncelik: görünür ve test edilebilir iyileştirme. Durumlar: sırada, deneniyor, test geçti, yayında, bloklu. Eski FPS listesi [burada](performans-40.md); aynı düzeltmeyi iki kez sayma.

## 1–10 · Performans ve oyunun açılması
01. [~] Sabit seed ve aynı kamera rotasında 60 düşmanlık önce/sonra kıyasını tekrarlanabilir yap; p95, p99 ve en uzun görünür kareyi ayrı raporla.
02. [ ] GLB indirme, ayrıştırma, doku çözme ve ilk GPU yüklemesini ayrı zamanla; hangi evrenin takılmaya yol açtığını göster.
03. [ ] Kasaba → mahzen → kasaba turunu on kez tekrarla; biriken geometri, doku ve olay dinleyicilerini sahipliğine göre ayır ve sızıntıyı düzelt.
04. [ ] Aynı malzeme ve programın ön ısınma tekrarlarını temizle; ilk beceride oluşan uzun kare artarsa adayı tut.
05. [ ] Gölgeler/efektler için GPU yükü ile oyun mantığı CPU yükünü ayrı ölç; aynı görünümü koruyan çizim isteği tekrarlarını azalt.
06. [x] Ekran çözünürlük yöneticisinin hızlı ileri-geri salınımını sınırlı ve simüle edilebilir bırak; manuel kaliteyi ve görünür uyarıları koru.
07. [ ] Görünmeyen ekipman ikonlarını açılışta çözme; çanta açılışında ilk görünür satırın gecikmesini ayrıca test et.
08. [~] Alt sekmeden dönünce bütün kaynakları bir kareye yığmadan toparla; F3, ses ve kontrollerin dönmesini test et.
09. [ ] Düşük bellek ve yavaş bağlantıda bölge açılışı sırasında en fazla bir aktif yük zinciri olsun; yeni istek eski bölgeye yazamasın.
10. [~] Düşük seviye Android, Safari ve masaüstü için ölçüm kılavuzu ve gerileme kapısı kur; fiziksel cihaz sonuçları yoksa bunu açık yaz.

## 11–20 · Dövüş ve animasyon
11. [ ] Şövalye temel kombosu için taban ayağın sabitliği, kalça-omuz sırası, iki elli temas ve toparlanış için yan yana ölçüm ekle.
12. [ ] Şövalyenin duruş → koşu → fren → duruş geçişlerini ön/yan/arka kamerada düzelt; ayak kayması ve diz terslenmesini işaretle.
13. [ ] Ağır kılıç hamlesini yüklenme, temas ve boşalma olarak ayır; silah izi gerçek oyun kılıcının ucunu takip etsin.
14. [ ] Cadı temel atışında raket gibi savurma yerine ayak desteği ve gövdeden başlayan kontrollü bir hareket kullan; reaksiyon noktasını eşle.
15. [ ] Cadının ateş, buz ve şimşeğini yalnız renkle değil animasyon silueti, hareket ritmi ve düşman tepkisiyle ayrıştır.
16. [ ] Dash çıkışında yere oturma ve yönü yumuşak devralma; mesafe, dokunma başlangıcı ve dokunulmazlık süresi aynı.
17. [ ] Yüksek darbede malzeme bazlı ses, kısa animasyon tepkisi ve görsel temas tek olaya bağlı olsun; sahte çift darbe olmasın.
18. [ ] Duvar arkası veya vurulmayan hedeflerde isabet efekti çıkmasın; ıskalama ile gerçek teması iki sınıfta test et.
19. [ ] Atölyede klibi değil, gerçek oyundaki iskelete işlenmiş kareyi aç ve referans ile yan yana göster.
20. [ ] Çevrimiçi dash, takla, sınıf ve beceri geçişlerini iki ayrı istemcide aynı olay kimliğiyle eşle; kayıp paket ve yeniden bağlanmayı dene.

## 21–30 · İlk beş mahzen ve tekrar oynanış
21. [ ] Mahzen 1'de Thyra'nın tek eylemli yönlendirmesi; kuyu, ilk düşman ve çıkış hedefleri sırayla belirginleşsin.
22. [x] Mahzen 1'de iki sınıfın aynı odada farklı çözdüğü dövüş provası; boş ekran metni yerine iz ve ortam ipucu kullan.
23. [x] Erken sandık sonunda gerçekten giyilebilen başlangıç eşyası ve temiz karşılaştırma; ögeyi zorla giydirme.
24. [x] Mahzen 2 ters kül ve siper seçimini ayır; zemin gürültüsünü azaltırken gerçek tehlike kenarını koru.
25. [ ] Mahzen 2 sonundaki erişim panelinin yeni klasikte de yalnız kat tamamlanınca geldiğini test et; izin veya kayıt değiştirme.
26. [~] Mahzen 3 Tartıhane’de kısa zorlu yol veya muhafızlı yük rotası; tekrarda gerekçe değişsin, ödül şişmesin.
27. [ ] Mahzen 4 Çatlak Kapak’ta zararsız öğretici tuzak ve okunur ikinci kullanım; ışık bir karar olsun, zorunlu ceza olmasın.
28. [ ] Mahzen 5 patronuna aynı davranışın renk değişimi değil ayrı hazırlık, karşılık ve soluklanma ritimleri ver.
29. [ ] Aynı katta oynanışa yeni karar getiren iki karşılaşma varyantı; gereksiz düşman yoğunluğu ekleme.
30. [x] Dinlenme Taşı defterine, karakterin takılı becerilerinden doğan iki gerçek taktik ve bir spoiler’sız bölge ipucu bağla.

## 31–40 · Eşya, görünüm, ses ve kimlik
31. [ ] Seviye 10/50/100 full setleri iki sınıf için siluet, malzeme ve ek parça farklarıyla aynı pozda karşılaştır.
32. [ ] Şövalyede yumuşak dövme plakalar ve deriyi, Cadıda fırtına dokusu ve işlemeyi ayrı tut; aynı metalik griyi tekrar etme.
33. [ ] Boyun-pelerin bağlantısını gövdeye al; koşu, dönüş ve dash boyunca boşluk/kesişim kontrolü.
34. [ ] Alt takım ve botu ana zırhla eşle; diz kırılımı koşu ve eğilmede zırh siluetini bozmasın.
35. [ ] Yeni el boyaması PNG’nin doğru eşya ile çanta, düşüş ve karşılaştırmada aynı envanter kimliğini kullandığını kontrol et.
36. [x] Turuncu ve bronz düşüşte rengi kapatsak da ses ve çerçeveden sınıfı okunur kıl; oranları değiştirme.
37. [ ] Kılıç-çelik, kılıç-taş, ağır darbe ve büyü teması için kısa, tok, ayrı ses aileleri; yalnız lisansı doğrulanan varlıklar.
38. [ ] Cadı ateş ve uzun yankıyı katmanla; konuşma ve kritik düşman işareti üstünü örterse sönümle.
39. [x] Oyuncunun eylemini reddetme, yetersiz mana ve başarılmış etkileşim için birbirine karışmayan kısa sesler.
40. [ ] Şehir ambiyansını mahalleye göre dağıt; kısık ses ve sessiz modda ana işaretler doğru çalışsın.

## 41–50 · Mobil kullanım, şehir ve çevrimiçi güven
41. [ ] Envanterde mobil başparmak mesafesinde giy-karşılaştır, nadirlik ve sırala akışını tek panelde kullan; mevcut filtre ve ayarları silme.
42. [x] Etkileşim, dash ve sosyal düğmenin kısa yatay ekranlarda yalnız görünümde değil temas alanında da çakışmadığını doğrula.
43. [x] Düşük canı HUD’ı büyütmeden bar kenarı, kısa darbe ve renk dışı simgeyle okunur kıl; azaltılmış hareket ayarı korunmalı.
44. [ ] Bölge işlevlerini kuyu çevresine yığmak yerine mevcut tabela ve mahalle landmark’larıyla göster; isim kalabalığını artırma.
45. [ ] Şehirdeki kullanıcı çekmecesini ilk beş işle sınırlı başlat ama her eski yolu arama veya alt kategoriden erişilebilir tut.
46. [~] Dokunma → klavye geçişinde hayalet basış, yarım kalan hareket ve kayıp odak testleri; tek fiziksel giriş çift komut üretmesin.
47. [ ] Çevrimiçi listede mahzendeki oyuncu görünür ama davetsiz konumu/odasına erişilmez; liste ve geçiş durumunu iki istemcide izle.
48. [ ] Geçici ağ kesintisinden sonra aynı bölge ve ekipman görünümü; eski dash, efekt ve kişi simgesi yeniden tetiklenmesin.
49. [x] Sürüm bildirimi geldiğinde henüz kaydedilmemiş seansın üstüne yeniden yükleme yapma; güvenli devam/yükleme seçeneğini göster.
50. [~] Son turda mahzen geçişi, sandık, eşya giyme, sekme-ses, Google giriş ve iki istemcili şehir akışını kanıtlarıyla ayır; APK ve gerçek cihaz doğrulaması olmayanı açık bırak.

## Yayın günlüğü

**Paket ayrımı:** Açık demo, `demo/index.html` üzerinden hazırlanır; kapalı beta, `account/patch-game.mjs` katmanlarını ayrıca yükler. Demo sürüm numarası tek başına bir beta özelliğinin demoda bulunduğunu kanıtlamaz. Önceki “beta ve demo” notları iki dağıtımın başarı durumunu gösterir; özellik kapsamı aşağıdaki somut paket kontrolüne göre okunmalıdır.

- Başlangıç: 21/40 ayrı FPS iyileştirmesi kapalı web betasında doğrulandı; 60 ek düşmanla yazılım çizici provası var. Bu yeni 50 maddenin başarı sayacı sıfırdan başlar.
- Yeni kayıt biçimi: saat · iş numarası · durum · test ve ölçüm · commit/CI · kalan risk.

- 04:52 · #01 · deneniyor · [tools/perf_compare60.py](../tools/perf_compare60.py) yerel demo çiftinde eklendi. İlk çift Mahzen 1’e girdi ve iki tarafta 60 ek düşman açtı; kısa SwiftShader örnekleri p99 karşılaştırması için yetersiz. Düzen, başlangıç düşman sayısı ve çizim ayarları eşit değilse sonuç kıyas sayılmaz. Üç sıralaması dengeli tam tekrar henüz açık; canlı sürüm değişikliği değildir.

- 05:00 · #01 · bloklu: aynı seed 55 ile harita karması ve başlangıç düşman sayısı farklı çıktı; kısa p99 provası geçersiz. Sırayı durdurmadan #06 ele alındı.
- 05:00 · #06 · test geçti: Android Otomatik profilinde aynı piksel oranına yapılan üç sahte yükseltme sıfırlandı; gerçek iniş/çıkış, küresel yük ve 90 Hz eşikleri eşdeğer. Fiziksel cihaz ölçümü yok. `63062f6`, web CI #49443651809 başarılı, demo SHA eşleşti.

- 05:30 · #49 · test geçti: sürüm bildirimi oynanırken devam etmeye izin veriyor; yükleme, karakter seçimi, açık sistem diyaloğu ve bekleyen cihaz kaydında yenileme engellendi. Görünür ana menü ve oyuncunun açık onayı birlikte gerekiyor; önce yerel 12 durum doğrulandı. Kayıt mantığı ve erişim düzeni değişmedi. #16 mevcut ADIM561 zaten iniş geçişi içeriyor; hareketi yeniden değiştirmeden önce gerçek iskelette karşılaştırma gerekli, bu turda yeni animasyon diye sayılmadı.

- 05:30 · #49 · kapalı beta ve demo yayınlandı: `f1f234e`, CI #49447820604. 568×255 Chromium’da aktif ve kirli kayıtlı oturum yüklenmedi; iptal sayfayı tuttu, onaylı temiz ana menü bir kez yenilendi.
- 06:00 · #30 · yerel test geçti: Dinlenme Taşı, iki uyumlu taktik varsa ikisini de, yalnız bir uyumlu taktik varsa sadece onu gösteriyor. İlk beş mahzenin spoiler’sız bölge notu eşleşen beceri yokken de görünür; oynanışa, düşüşe ve kayıt akışına dokunulmadı. Yayın bekleniyor.

- 06:00 · #30 · kapalı beta ve demo yayında: `b6bd90c`, web CI #49451884600. 568×255 Chromium kart provasında iki/bir/sıfır uyumlu taktik doğru; bölge notu ayrı. Ayrı derleme kontrolü #49451884759 statik index.html'in eski olduğunu gösterdi.
- 06:00 · #01 · aynı sürüm A/A: seed 55, giriş ızgarası, 28 yerel düşman ve doğuş noktası birebir eşleşti. Giriş sonrasında doğal düşmanlar 37/36 ve ızgara ayrıştı; 96/93 kareyle p99 da geçersiz. İyileşme iddiası yok.
- 06:30 · #30 takip: yalnız statik derleme çıktısındaki Dinlenme Taşı modülü kaynakla eşlendi; önce/sonra UTF-8 boyutları derleme günlüğündeki 7513952 → 7515155 baytla birebir aynı. Yeni bir oyun maddesi olarak sayılmadı; tam derleme kontrolü bekleniyor.

- 07:00 · #30 takip: statik derleme ve iki web işi başarılı; açık demo SHA eşleşti. Mevcut Android kuralı statik onarımla kendiliğinden çalıştı; GitHub apk-latest etiketi `96536ab` ile eşleşti, Google Play yayını yapılmadı.
- 07:00 · #43 · yerel test geçti: masaüstü can göstergesinde düşük/kritik durum etiketi ve kritik sınırda kesikli kenar. Azaltılmış harekette ekran nabzı gizli, işaret kalıcı. 32 eşik/dil/HUD durumu ve 568×255 Chromium görünümünde iki hareket tercihi geçti; fiziksel cihaz, tam oyun ve web yayını ayrı kontrollerdir. Yalnız web paketine uygulanır.

- 07:30 · #43 · kapalı beta ve demo yayında: `1443204`, web CI #49459815480, demo SHA ve beta erişim koruması doğrulandı. APK bu turda değişmedi.
- 07:30 · #39 · yerel test geçti: kilitli menü/istasyon için kısa tok ret, üç yetersiz kaynak yolunda ayrı iki ton ve mevcut sandık başarı sesi. Ücretsiz/harici kayıt eklenmedi; mana/Can harcaması, mesaj aralığı ve ses kapalıyken sessizlik korundu. Dinleme ve web yayını ayrı kontrollerdir.

- 08:00 · #39 · kapalı beta ve demo yayında: `79d1553`, CI #49463836780; demo SHA ve beta erişim koruması eşleşti. Dinleme provası açık.
- 08:00 · #36 · yerel test geçti: efsanevi ganimet elmas, eşsiz ganimet taç ve çift kenarla ayırt ediliyor. 568×255 ve 1280×720 Chromium gri ton testlerinde beş eşya türü ve aynı alma tıklaması geçti. Mevcut ayrı düşüş sesleri ve oranlar değişmedi. Web yayını bekleniyor.

- 08:30 · #36 · kapalı beta ve demo yayında: `12894f2`, web CI #49467632144; demo SHA ve anonim beta koruması doğrulandı.
- 08:30 · #24 · yerel davranış testi geçti: solo ikinci mahzende görsel ters kül ile uyarılı akım aynı odayı seçiyor; dinlenme odasında dekoratif partikül görünmüyor ve diğer yerlerde daha sönük. Siper, hasar, uyarı gecikmesi ve çevrimiçi savaş akışı aynı kaldı. Yedi kontrol geçti; gerçek oyun WebGL provası ve yayın ayrı.

- 09:00 · #24 · kapalı beta ve açık demo yayında: `3582c59`, CI #49471762977. Kapalı beta da aynı CI ile yayımlandı: beta dağıtım ve koruma doğrulaması `build` işinin (#152293603884) içinde. APK değişmedi.
- 09:00 · #42 · yerel dokunma provası geçti: 568×255, 640×280, 844×390 ve 1024×768 Chromium fixture; varsayılan düzen ile üç sentetik yakınlaşma (özel dash yakın/kenar ve Sosyal). Gerçek HUD CSS ve yerleştirme işleviyle 16 düzende çakışma 6→0; 48 merkez dokunuşu doğru butona gitti. 11px koruma payı görünmez dokunma taşmalarını da kapsıyor. Sadece bağlamsal butonun konumu değişir; oyun girdisi mantığı ve cihaz kayıtları aynı. Canlı oyun ve fiziksel cihaz ayrı.

- 09:30 · #42 · kapalı beta ve açık demo yayında: `a758b22`, web CI #49476043046. Beta dağıtımı ve oturum koruması `build` işi #152307752022 içinde doğrulandı, demo SHA eşleşti.
- 09:30 · #23 · 7 yerel davranış testi geçti: ilk mahzen sandığından sonra alınacak Şövalye zırhı veya Cadı başlığı daha alınmadan adıyla görünür; alındıktan sonra çanta, takılı parçayla kıyaslamaya veya boş yuvaya yönlendirir. Çanta doluyken bekler, aynı eşya ikinci kez verilmez. RNG, eşya değeri, kuşanma kontrolü ve mevcut kayıt akışı değişmedi. Web yayını bekleniyor.

- 10:00 · #23 · İlk yayın, CI #49480082802 içindeki sentetik testin `esc` yardımcı işlevini görmemesi nedeniyle dağıtılmadı. İsim kaçışını modül içine aldım; oyun yardımcısı olmadan, HTML karakterli ekipman adları dahil 7 kontrol ve mevcut ilk mahzen CI provası tekrar geçti. Sonraki adaylar bu ortak provayı da çalıştırmalı. Önceki web sürümü `a758b22` çalışmaya devam etti. Yeni CI bekleniyor.

- 10:30 · #23 · Beta ve demo yayında: `e873b3c`, CI #49484288508. Demo SHA eşleşti, kapalı beta anonim erişim koruması doğrulandı.
- 10:30 · #22 kısmi · İlk bekçinin toparlanma ipucu artık sıradaki saldırıyı değil, erişilebilir gerçek açığı seçiyor; duvar arkasından, süresi bitmek üzereyken veya çevrimiçi oturumda tetiklenmiyor. Şövalye ve Cadı farklı tavsiye alıyor. Ortam işaretleri ve canlı oynanış provası henüz tamamlanmadı.

- 11:00 · #22 kısmi · Sınıfa özel, yalnız görünür gerçek bekçi açığında çıkan ipucu beta ve demoda yayında: `c9ef49b`, CI #49488720185. Ortam işareti ve canlı oynanış provası açık.
- 11:00 · #10 · Yerel kıyas kapısı eklendi: `python3 tools/perf_gate.py report.json`. En az üç aynı sahne çifti ve koşu başına 300 kare ister; sahne, ayarlar ve bitişteki canlı düşman sayısı farklıysa sonuç geçersizdir. Kare süresi p95/p99/en uzun ve 50 ms üstü kare oranını ayrı değerlendirir. Sekiz sentetik test geçti; önceki #01 ölçümü hâlâ sonuçsuz. Bu bir oyun performans artışı veya yayın değildir.

- 11:30 · #22 · Bekçi açığı için zeminde düşük opaklıklı ayrı şekiller: Şövalye elmas, Cadı üçgen. İşaret düşmanın konumunu takip eder, uyarı alanı gibi parlamaz ve görüş/oda değiştiğinde temizlenir. Yerel davranış/geometri testleri ve eski sandık provası geçti. Web yayını bekleniyor; canlı görsel prova henüz yapılmadı.

- 12:00 · #22 · Zemin işareti kapalı betada yayınlandı: `cc7ca74`; açık demo bu katmanı içermiyor, CI #49498353224; canlı WebGL görüntü provası henüz yok.
- 12:00 · #08 kısmi · Safari/WebAudio görünürlük olayı gelmeden sesi kesip geri verdiğinde oyun ses durumunu dinleyerek toparlanır. Aynı ses bağlamına tek dinleyici; değiştirilince eski dinleyici ve zamanlayıcı temizlenir. Sessiz ve arka plan sesi açılmaz. Dört yerel yaşam döngüsü testi geçti; fiziksel Safari ve diğer kaynakların dönüşü açık. Web yayını bekleniyor.

- 12:08 · #08 kısmi · WebAudio toparlanması beta dağıtımında doğrulandı; demodaki SHA eşleşmesi bu ses kodunu içermiyordu: `b530496`, CI #49502947486. Fiziksel Safari, F3 ve kontrol dönüşü maddeleri açık.
- 12:08 · #26 kısmi · Tartıhane’de mevcut isteğe bağlı muhafız artık duvarın arkasında veya erişilemez noktada başlamıyor. Yer yoksa yalnız mevcut güvenli sandık yolu sunuluyor. Çıkış, ödül ve co-op akışı değişmedi; üç yerel test geçti. Web yayını bekleniyor.

- 12:30 · #26 kısmi · `4f4c9409` ile mevcut görüş kontrolü kapalı web betasının dağıtımında doğrulandı (Mahzen 3 açık demoda yok). Çıkış, ödül ve co-op değiştirilmedi. Takip düzeltmesi, uygun muhafız türü ve nokta yokken gerçekleşemeyecek mücadeleyi veya bonusu göstermez; Türkçe/İngilizce ve gecikmiş tıklama dahil beş yerel vaka ve mevcut birleşik Mahzen 2/3 provası geçti. Bu takip düzeltmesinin yayını bekleniyor. Tekrar oynanış varyantları açık.
- 12:30 · #50 kısmi doğrulama · Açık demo sürümü `4f4c9409`, anonim beta akışı 302 → giriş 200, korunan oyun kaynağı 401. Bu, hesapla oturum açma, iki gerçek istemci, APK veya fiziksel telefon testi değildir.

- 12:35 · #08 kısmi · Açık demoda canlı HTML doğrudan incelendi: eski WebAudio kodu hâlâ kullanılıyordu. Yalnız ortak ses toparlama bloğu demo paketlemesine bağlandı; ilk iki kat, izinler, ses varlıkları ve kayıt anahtarları değiştirilmedi. Yerel yapı/gerileme testleri yapıldı; yayın ve gerçek Safari davranışı ayrı kontrollerdir.

- Son tur · #08/#26 · Açık demo `dc2c3a83` HTML’sinde ortak ses toparlama kodu birebir ve tek kez bulunuyor. Mahzen 2 kapısı korunuyor, beta içeriği açık demoya taşınmadı. Mahzen 3 Tartıhane’nin son düzeltmesi kapalı beta dağıtımında doğrulandı (`a753c96b`, CI #49508605356).
- Son tur · #46/#50 kısmi · `node tools/check_ashbelow_web.cjs` ile 30 Node sonucu ve 3 Python testi yeşil; 5 yeni girdi provası dokunma, klavye, kumanda, joystick ve arka plan temizliğini kapsıyor. Açık HTML’deki girdi ile ses modülleri ayrıca birebir eşleşti. Gerçek telefon, iOS ses dinleme, Google ile oturum ve gerçek iki kişili akış bu provanın dışında.
