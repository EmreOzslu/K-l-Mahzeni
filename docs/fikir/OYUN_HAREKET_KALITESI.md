# Oynanış hareketi · 180
Bu katman yerel kahramanın mevcut oyun rig'ini kullanır. Atölyenin 240 klibini hasar animasyonu olarak doğrudan oynamaz. Modül, mevcut iskeletin hareketini düzeltir; hasar, oyuncu konumu, saldırı kuyruğu, animasyon olayı, ekipman ve kayıt şeması aynı kalır.

- Yürüyüş/koşu: gerçek yer değiştirmeden zemine basan ayağı tespit et; bacağın uzunluğu ve doğal diz yönü sınırında ayağı yatay dünyada tut. Diğer ayak adımı sürdürür; temas değişiminde ağırlık kademeli iner. Ani dönüş, ışınlanma, duruş ve saldırıda tutuş bırakılır.
- Duruş/vuruş: nöbet, yürüyüş ve koşu gövde izlerini yumuşakça harmanla. Yakın dövüş ve menzilli/büyülü vurguyu mevcut saldırı kuyruğuna eşle; vuruş hazırlığında, temasında ve toparlanmada küçük görsel farklar. Silah eli ve kalkan kancaları korunur.
- Yükleme arızası, düşük grafik, kapatılan **Kafes Yemini hareketi**, takla, atılma, sıçrama, binek, donma ve ölümde önceki davranış kalır.
- Ölçüm: `python tools/hareket_kalite.py --chrome-config /path/to/chromium.json`. Profil dosyası `{"path":"/path/to/chromium","args":[...]}` biçiminde. Sekiz gerçek GLB, adım başına 30/60/120 örnekleme, ayak desteği, bütçe, vuruş işareti ve geçiş kapıları ayrı kaydedilir. Yazılım çizicisi ölçümü fiziksel telefon FPS garantisi değildir.
