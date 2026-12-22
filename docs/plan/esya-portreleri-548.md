# Eşya portreleri · 548

Demirci kataloğunda 260 özgün 3B tasarım ve 300 eski işçilik görünümü için altı şeffaf 10×10 PNG pafta kullanılır. 260 model 254 farklı piksel görüntüsü üretmiştir; 300 işçilik benzer modellerin farklı kaplamalarını da içerir. Envanterde kuşanılmış uygun görünümler birebir; tanınmış sıradan bazı eşyalar doğru silah türü/sınıf/yuva ve kalite ailesine göre temsilî portre kullanır. Kalan türlere uydurma görsel atanmaz. Tanımlanmamış, eşsiz ve eşleştirilmemiş eşyaların mevcut görünümü korunur.

Çerçeve ve nadirlik rengi arayüzde kalır. Normal düz, yüksek değerlerde ölçülü parıltı kullanılır; PNG'ye parlama gömülmez. PNG görünmeden eski simge saklanmaz. Altı pafta toplam yaklaşık 2,49 MB, sayfa yalnız gerekli olduğunda istenir. Düşme oranı, kayıt ve eşya değerleri değişmez.

Paftaları yeniden üretme: `python tools/gear_atlas.py --root . --out ./atlas-native --catalog native3d --verify` veya `--catalog legacy_finish`. Sonra çalışma ortamındaki manifestlerden 548 tablosu güncellenir. Tarayıcı testi: `KM_ICON_ORDINARY=1 python tools/tests/icon548_web.py`.

Sonraki kapsam: katalog dışında benzersiz kimlikleri doğrudan bağlamak ve tür bazında eksik sarf eşyaları, takılar, eldivenler, arbaletler ve hançer portrelerini aynı sanat dilinde tamamlamak.

## 550 · Takı ve tüketim atlası

Yedinci pafta, mevcut özgün 2B sanatından 44 şeffaf hücre taşır. Ortak takı görselleri, oyunun önceki gerçek taban/özel eşya eşlemesini kullanır; eşsiz takılar kendi özel formunu kaybetmez, kimliği açılmamış takılar eski güvenli durumunu korur. Mevcut simyacı iksirleri, 12 para birimi ve oyunda etkin 6 zanaat malzemesi de yeni PNG'ye bağlanır. Etkin olmayan malzeme arşivden gelmiştir; farklı bir eşyaya atanmaz. Kaynak sanat yoksa eski güvenli simge kalır. `python tools/tests/detail550_web.py` normal ve 404 kullanımları.

## 552 · Kalan kategori boşlukları

110 mevcut çizim, daha önceki atlaslarda eksik kalan silah, eldiven, kemer, özel ekipman, destek, tılsım ve geçit taşı türlerini kapsar. Çanta ve eşya gösteren esnafta PNG önceliklidir; daha önce eşleşen gerçek model portreleri değişmez. Kimliği gizli eşyanın adı değil, içi görünmeyen bir kese gösterilir. Bu kaynaklar kategori/oyunun mevcut eşleşmeleridir; her eşya kaydı için ayrı 3B model veya ayrı çizim değildir. İki sayfa erişilemezse uygulama mevcut güvenli simgeye döner.

## 554 · Onaylanan resim dilinden portreler

Onaylı tek paftadan 97 şeffaf parça ayrıldı: 60 donanım ve takı resmi, 37 silah/sarf resmi. Çanta, gerçek seçili koleksiyon görünümünü, tanımlanmamış eşyayı ve özel eşsiz portreyi korur. Tanınan normal zırh, başlık, çizme, eldiven, kemer ve uygun silahlar tür, malzeme ve seviyesine göre onaylı resim ailesini kullanır. Bu portreler temsilîdir; örneğin hançere geniş kılıç veya tanımsız iksire renkten etki atanmaz. Nadirlik çerçevesi ayrı kalır. Test: `python tools/tests/painted554_web.py`.
