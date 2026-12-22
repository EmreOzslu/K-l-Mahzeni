# 416 · Şövalye Talimi

Kasabada dururken **Ayarlar → Şövalye Talimi**. 65 temel/gündelik, 7
dövüş ve 2 akrobatik kayıt oyundaki Kül Şövalyesi gövdesinde ve oyun
kamerasında oynatılır. Bunların 30'u önceki bankada zaten vardı; 44'ü
Atölye'den gelen ek provalar. Yüz yeni mocap veya otomatik savaş
animasyonu olarak sayılmaz.

Kayıtlar 3B Poz Atölyesi'nin aynı rig ve Klip Köprüsü ile örneklendi.
`assets/hareket/talim416/index.json` kaynak grubunu, türünü ve varsa
referans kimliğini gösterir. Klasördeki pakette yerel tam iskelet
eğrileri, kaynak notu ve orijinal süre var. Akrobatik provaların ACCAD
kimlikleri ilham referansıdır; üretilen eğri özgün Atölye provasıdır.

Klasör açılmadan hiçbir paket istenmez; her seçime en çok bir paket ve
bellekte en çok iki çözülmüş paket. Ek grafik bağlamı açılmaz. Seçilen
prova kasaba ile sınırlıdır; hareket, başka panel, başka beceri, hasar,
bölge/kahraman değişimi ve düşük/azaltılmış hareket normal oyuna
bırakır. Girdi, dünya konumu, hasar, envanter ve kayıt şeması değişmez.

`python3 -B tools/build.py --check` ardından
`python3 tools/tests/game_sovalye_talim416.py` gerçek oyun
gövdesinde hareket oynatır, talimi analog girdiyle kapatır ve rastgele
oyun durumunu değiştirmediğini denetler. `KM_CHROMIUM` isteğe bağlı
tarayıcı yoludur. Fiziksel cihaz testi değildir.
