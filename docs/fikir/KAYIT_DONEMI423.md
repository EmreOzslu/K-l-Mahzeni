# 423 · Yeni kayıt dönemi (cihaz kaydı)

Yeni sürüm yeni ve boş bir yerel alan kullanır. Eski kayıtlar silinmez,
dönüştürülmez veya yeni slotlara kopyalanmaz. Ayarlar ve hesap oturumu
korunur. Güncellenmemiş sayfa veya APK eski alanı kullanır.

Yeni dönemde Firebase ve isteğe bağlı GitHub Gist kayıt eşitlemesi kapalıdır.
Eski bulut kayıtları, erişim ayarları ve Gist dosyaları değiştirilmez.
Oyun yeni dönemin ilerlemesini cihazda tutar. Önceki sürüme dönmek
önceki yerel kayıt alanını tekrar gösterir; yeni dönem de ayrı kalır.

`node tools/tests/kayit_donemi423.cjs` eski kayda yazılmadığını ve yeni
dönemin bulut yaması göndermediğini; `python tools/tests/game_kayit_donemi423.py`
oyun başlangıcında boş slotları ve yeni kaydın kalıcılığını sınar.
Bu pakette isme özel bir karakter veya test ayrıcalığı yoktur.
