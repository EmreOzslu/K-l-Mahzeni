# V9-DURUS · menü kahramanı takımıyla, canlı; sınama düğmesi

- Menü (698) kahramanı kayıttaki takımla giyer: başlangıç/çıplak yuva 170+686, plaka 689, tabanın kendi modeli 183 (`giysi183`), silah 695 (tür, nadirlik, tohum), pelerin 694. Takım değişince yeniden kurulur.
- Duruş tek kanaldan: `POZ688.v` (üreten `tools/blender/taban/poz688.py`). Menü de çanta portresi de bunu okur. Cadı yeni duruş: kalça yana, asa yanda dik, fırtına yüz hizasında.
- Canlılık yalnız menüde: ağırlık aktarma, nefes, boş el, arada fırtınayı parlatma. Çanta portresi tek karelik durağan resim (oyun içi FPS).
- Sınama düğmesi (1034): kapalı betada yerel kahraman kaydı yok sayılıyordu, düğme boşa yazıyordu. Artık `ash-cloud-heroes145` olayıyla bulut modülünün `create` kapısından geçer.
- 735 kayıt koruması İlahi'yi (nadirlik 6) bozuk sayıp karantinaya alıyordu; üst sınır 6 oldu, karantinadaki sağlam İlahiler çantada yer oldukça döner.
- Menüde yok: elle seçilen görünüm/kostüm, 540 miğfer koleksiyonu, adlı baltaların özel modeli.
- Test: `ad1034.cjs` (gerçek sunucu doğrulaması dahil), `ad996.py menu`, `ad735.py`.
