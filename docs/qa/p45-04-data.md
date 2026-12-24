# DOT P45-04 · Savaş Atlası veri seçicisi

Taban `b512585f8d8863bfd924a645886d96d63821fcc1`. Yalnız mevcut x787 veri seçimi; görsel şablon, oynanış, destek etkisi/hasar, sınıfa özel görünürlük ve native beceri eylemi korunur. **4 ölçülmüş iş optimizasyonu + 4 gerçek hata grubu**.

| Ayrı iş | Eski → Yeni |
|---|---|
| Bir 24 beceri/144 çanta girdili snapshot'ta her beceri için çantayı tekrar okumak | bag getter 2.880→144; çantadaki destekler tek sefer sayılır. |
| Her kopya taş için aynı uyumluluk gerekliliği kontrolünü tekrarlamak | aynı tek snapshot req getter 4.400→340; bir destek tanımı bir kez eşleştirilir, çoklu etiket tek taş sayılır ve kopya sayısı korunur. |
| Her beceri için donatılmış slotları baştan aramak | tek snapshot slot getter 112→5; ilk eşleşen slot ve donatılmamış durum birebir. |
| Mount/filtre sonucu için aynı seçici çıktıyı tekrar oluşturmak | mount skill getter 144→48 (3→1 snapshot); filtre değişimi 96→48 (2→1). Mount toplam bag 8.640→144, filtre 5.760→144; kombinasyon, ayrıca kalem sayılmadı. |

Çanta grubu yalnız ilk açık beceri için hesaplanır; kilitli becerilere destek sayısı verilmez. Önbellek yalnız tek senkron snapshot ömründedir, başka slot/karakter/eşya değişiminden veri saklamaz. Bu ölçümler native tarayıcıdaki gerçek kaynak getter işlem sayılarıdır; fiziksel FPS veya genel kare kazanımı değildir.

## 4 ayrı kalite grubu

1. Prototip alan adlı veya bozuk `req` olan destek girişi diğer bütün kartları kesiyordu. Her iki eski fixture throw, aday 24 gerçek kart ve geçerli destek eşleşmeleri korunur.
2. Boş/bozuk `P.load` atlas veri sorgusunu kesmez; tüm slotlar -1, seçme eylemi kapalı. Eski throw, yeni true.
3. Önceki karakterin ayrılmış filtre düğümü yeni karakterin filtrelerini değiştirebiliyordu (`phys`→`all` doğru yeni karakter varsayılanı korunur); eski sahibi taşıyan toggle da kabul edilmez.
4. Önceki karakterin ayrılmış beceri kartı native paneldeki yeni karakterin düğmesine eylem gönderemiyor (eski 1 native click, yeni 0). Geçerli canlı kartların eylemi değişmez.

`KM_CHROMIUM=<chrome151> KM_DATA_BASE=<baseline checkout> node tools/tests/p45_04_data.cjs` Chromium gerçek DOM'da eski/yeni üretim modüllerini çalıştırır; 24 kart, açıklama, destek sayısı, slot, sınıf ve seviye filtresi, tüm HTML ve satırlar birebir. Gerçek tam üretilmiş oyun girişi (sadece test için modül exact-replacement karşılaştırması), Şövalye desktop 1152×700 ve Cadı mobil 851×393: filtreden önce ve sonra gerçek atlas DOM JSON/HTML birebir, oyuncu envanter/ekipman/slot/altın/seviye değişimi yok, 0 pageerror. `combat_atlas787.cjs` 25 mevcut kontrol geçti. Gerçek kullanıcı/hesap, fiziksel cihaz FPS, yeni yayın yok.
