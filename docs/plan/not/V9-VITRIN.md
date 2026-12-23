# V9-VITRIN · Ana menü vitrini ve iniş paneli

**Menü (996, 698, 73_front)**
- Kahraman artık yüzü ekrana dönük: çantadaki duruş, düz bakan baş, alçak kamera; dev ay başın ardında hale. Kale sola, menü ile kahramanın arasına geçti.
- Boş yere basıp sürükleyince kahraman döner, bırakınca savrulur, dört saniye sonra yüzünü ekrana çevirir. Baş imleci az izler, göğüs nefes alır.
- Sağda son oynanan dört kahraman (kayıttaki `_t`). Karta basmak yuvayı seçer ve kahramanı sahneye çıkarır; sahnedekine basmak oyunu sürdürür. `+` kalanları açar; dört ya da daha az kayıtta `+` yeni kahramandır.
- Düşük kalitede canlı sahne yok; sınıfın resmi ortada durur.
- Oyuncunun verdiği ad İngilizcede çevrilmez.
- Kapatma: `?c996=0` (kadro), `?c698=0` (canlı sahne).

**İniş paneli (997, 626, 765)**
- Solda kuyu: her kontrol noktası ışıklı pencere, kafes seçilen durağa iner, asılan taşlar kafeste görünür.
- Sağda dört sekme: İniş, Zorluk, Özel inişler, Sıralama. Altta can, vuruş, ganimet çarpanı ve tek "Mahzene in" düğmesi.
- Kurallar değişmedi: durak düğmeleri 626'nın gizli özgün düğmelerine basar, taş ve koşular 765'in kapılarından geçer. Patron katında ayrı onay kartı yok, bilgisi sekmenin içinde.
- 485 bölüm 1'de panelin sonunu kesiyordu; kestirmeler ve kat kodu bu yüzden görünmüyordu. Artık duruyor.
- Telefonda panel %75 küçültülmez; düğmeler 44 px.
- Kapatma: `?c997=0` eski yerleşim.

**Sınama:** `tools/tests/ad996.py menu|dusuk|inis|kapali`, `kafes765.cjs`, `kafes765_web.py`, `sefer_kale962_963_web.py`, `main_menu536.py`.
