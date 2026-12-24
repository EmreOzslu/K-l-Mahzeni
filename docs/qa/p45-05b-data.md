# DOT P45-05B · Demirci katalog verisi
Taban: `0ede517a443accd5f76739258ee82e80fb9ff080`. Yalnız mevcut katalogda okuma/hesaplama kaldırılır; hiçbir eşya, fiyat, seviye, sınıf, sıra, önizleme modeli, etkileşim ya da kayıt değişmez.

Üç farklı çalışma yükü optimizasyonu (80 sıcak turda iki katalog/yuva ve bir model sayımı):
- Dondurulmuş, doğrulanmış salt-okunur model kaynaklarını her sayfada yeniden taramak: 32.800 kaynak sıra erişimi ve 134.400 tanımlayıcı özellik okuması → 0 sıcak erişim. Soğuk indeksleme bir kez yapılır; model geometrisi önceden üretilmez.
- Aynı dil/yön/yuva sıralamasını yeniden hesaplamak: 160 sort, 12.560 VM fixture localeCompare ve gerçek katalogda 12.640 localeCompare → 0 sıcak sıralama. Sıra, eşit seviye/isim ve ID karşılaştırıcısı aynıdır.
- Katalog paneli private salt-okunur satırları kullanır: 7.200 geçici satır projeksiyonu → 0 sıcak projeksiyon. Dışarı açık SMITH530.items() her çağrıda eskisi gibi yeni, değiştirilebilir dizi ve satırlar döndürür.

Kaynak gerçek 530 modülünün önce/sonra VM karşılaştırması: 80 sınıf/yuva/tab/dil/yön kombinasyonunun 160 public/private sonucu JSON birebir, aynı ad/seviye bağlarında Türkçe İngilizce sıralama korunur. Değiştirilebilir kaynak, dondurulmuş accessor, yeni kaynak referansı, yanlış sınıf/yuva, bozuk kayıtlar tekrar hesaplama yoluna düşer; dışarıdan değiştirilen kopya başka çağrıyı etkilemez.

`KM_DATA_BASE=<baseline checkout> node tools/tests/p45_05b_data.cjs`. İsteğe bağlı gerçek oyun Chromium doğrulaması: `KM_DATA_NATIVE=1 KM_CHROMIUM=<chromium> KM_DATA_BASE=<baseline checkout> node tools/tests/p45_05b_data.cjs`.

Gerçek Chrome for Testing 159.0.8154.112/SwiftShader, üretilmiş oyun HTML ve tam gerçek 560 katalog modeli, iki dilde 80 native seçim byte eşit, public kopyaları bağımsız, pageerror0. Her dilde sıcak 80 tur: kaynak filtre240/32.800 sıra → 0/0, sort160 → 0, localeCompare12.640 → 0, map satırı7.200 → 0. Bu native seçim ölçümü, gerçek donanım FPS ölçümü değildir.

Bu ölçüm katalog veri seçiminde doğrudan iş yükü azalmasıdır; genel FPS/gerçek cihaz ölçülmedi. Canlı hesap, yayın veya main yok.

Mevcut `smith_catalog530_web.py` gerçek demirci paneli, iki sürümde de TR mobil dokunma ve EN masaüstü tıklama ile geçti: giriş, panel boyutu, katalog miktarı, sayfalama, sıralama, native 3B önizleme, kapanış ve eşya/altın/malzeme byte eşit. QA kopyasında yalnız Playwright tıklama zaman aşımı yoğun paralel çalışma için 6 sn→30 sn yükseltildi; oyun kaynak politikası değişmedi. Gerçek fiziksel cihaz değildir.
