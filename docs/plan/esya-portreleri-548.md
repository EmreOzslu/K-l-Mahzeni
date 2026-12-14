# Eşya portreleri · 548

Demirci kataloğunda 260 özgün 3B tasarım ve 300 eski işçilik görünümü için altı şeffaf 10×10 PNG pafta kullanılır. 260 model 254 farklı piksel görüntüsü üretmiştir; 300 işçilik benzer modellerin farklı kaplamalarını da içerir. Envanterde kuşanılmış uygun görünümler birebir; tanınmış sıradan bazı eşyalar doğru silah türü/sınıf/yuva ve kalite ailesine göre temsilî portre kullanır. Kalan türlere uydurma görsel atanmaz. Tanımlanmamış, eşsiz ve eşleştirilmemiş eşyaların mevcut görünümü korunur.

Çerçeve ve nadirlik rengi arayüzde kalır. Normal düz, yüksek değerlerde ölçülü parıltı kullanılır; PNG'ye parlama gömülmez. PNG görünmeden eski simge saklanmaz. Altı pafta toplam yaklaşık 2,49 MB, sayfa yalnız gerekli olduğunda istenir. Düşme oranı, kayıt ve eşya değerleri değişmez.

Paftaları yeniden üretme: `python tools/gear_atlas.py --root . --out ./atlas-native --catalog native3d --verify` veya `--catalog legacy_finish`. Sonra çalışma ortamındaki manifestlerden 548 tablosu güncellenir. Tarayıcı testi: `KM_ICON_ORDINARY=1 python tools/tests/icon548_web.py`.

Sonraki kapsam: katalog dışında benzersiz kimlikleri doğrudan bağlamak ve tür bazında eksik sarf eşyaları, takılar, eldivenler, arbaletler ve hançer portrelerini aynı sanat dilinde tamamlamak.
