# Kafes Ağzı: ilk mahzenin oynanış yenilemesi

**Amaç:** Güveni, baskıyı ve zaferi ayrı ayrı okunur kıl. İlk mahzene yeni düşman veya yeni bir arayüz yığını eklemek yerine mevcut Kafes Ağzı, Kapı Bekçisi Hask ve mühürlü geçidi tek bir sefer olarak işle.

- **Giriş:** İlk inişte rastgele baskınlar başlangıç odasına taşınmaz. Karakter iki düşman geçip koridorda sakinleştiğinde eskiden seçilebilen zararsız yan olaylardan en fazla biri açılır. Sonraki katlar, ilk katın tekrarları ve parti eski havuzu kullanır.
- **Mekân:** Soğuk iniş kafesi, sıcak közlerle işaretli eşik ve daha sade bir bekçi zemini. Yeni sahne elemanları mevcut yürüyüş ızgarasını değiştirmez. Düşman tehlike işareti önceliklidir.
- **Hask:** Tek oyuncuda saldırı uyarısı ile gerçek vuruş ayrılır. Saldırı bittikten sonra görünen açık gard, Şövalye’ye yaklaşma; Cadı’ya menzilden karşılık verme fırsatı verir. Orijinal parti dövüşü korunur.
- **Ödül:** Gerçek zafer, sandık, gerçek eşya düşüşü ve açık kapı birbirine bağlanır. Sunum ganimeti çoğaltmaz ve geçit şartını değiştirmez.
- **Çanta (kapalı web beta):** İki yüzük yuvası ayrı ayrı kıyaslanır. Hızlı kuşanmanın hangi yuvayı değiştirdiği açıkça gösterilir; yerel kayıt ve mevcut işlemler aynı.

Referans ilkeleri: [Blizzard’ın Diablo IV savaş efektlerinde okunabilirlik notları](https://news.blizzard.com/en-us/article/23746639/diablo-iv-quarterly-updatedecember-2021) ve [Grinding Gear Games’in boss saldırılarında kaçınma düzeltmesi](https://pathofexile2.com/community/post/2941). Bunlar okunabilirlik ve adil karşılık için referanstır; içerik ve görsel varlıklar kopyalanmamıştır.

## Doğrulama kapsamı

- Kafes bekleyişi: iki sınıf ayrı Chromium oturumlarında 30 saniye bekledi. Aynı testte eski rastgele zar Ayna Yansıman ve Kızıl Ay olaylarını seçti; yeni ilk inişte tetiklenmediler. Bu karşılaştırma kontrollü zardır, tüm olası tohumlar için telefon performans ölçümü değildir.
- Birim testi: `node tools/tests/kafes_ritmi_smoke.cjs`. Başlangıç, bekleme, iki düşman şartı, tek yan olay, yeniden giriş ve parti ayrımı.
- Native kurallar ve kapalı web örneği ayrı hazırlanır. Bu, bütün oyunun AAA ölçeğine ulaştığı iddiası değil; ilk mahzene odaklanan oynanabilir bir kalite örneğidir.

- Hask: 24 otomatik kontrol, yerel Şövalye ve korumalı paket Cadı istemcisinde gerçek kaçınma, karşı vuruş, çan ve kül aşamaları. Kontrollü kurulumda aşamalara erişmek için can değerleri ayarlandı; son vuruş normal saldırıydı.
- Sandık ve çift etkileşimli geçit: 640×360 dokunmatik Cadı, 1180×680 klavyeli Şövalye. Cadı kuyu girişinden dövüşerek tamamladı; Şövalye ödül senaryosunun başlangıç durumu kontrollüydü. Ödül ve mühür olayı birer kez; ikinci mahzene geçişten sonra işaret temizlendi.
- Sanat yükü, aynı 640×360 karede dekor açık/kapalı kıyasında: kafes +3 çizim çağrısı ve 3.088 üçgen, eşik +2 ve 3.480, Hask +3 ve 3.012. Bunlar kaldırılan yüzeyleri hesaba katmayan brüt yerel ölçümlerdir; ek anlık ışık yoktur.
- Parti, fiziksel Android ve tüm 50 mahzen bu paketin oynanış matrisi değildir.
