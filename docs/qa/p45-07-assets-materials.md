# P45-07 · Deri ve aşınma malzemesi hazırlığı

Taban `a5c50aeddca8cf3f1e1c171bc726585519ccce93`. Yalnız mevcut deri seçimi ve wear08 malzeme hazırlığı. Görsel, shader, model, oyun dengesi, kayıt ve ağ değiştirilmedi. Yeni doku/varlık yok; Fiziksel cihaz FPS iddiası yok. Korumalı derleyicide bu iki kaynağa özel bir anchor bulunmuyor.

| Bağımsız müdahale | Aynı girdi A → B |
|---|---|
| Sayısal deri tonu için yeniden kullanılabilen Three Color | 16.384 sayı → Color tahsisi 16.384 → 1; iki color-management modu, 9 kenar değer dahil 16.393 seçim aynı. |
| Açıkça verilen deri tonunu aynı rig içinde bir kez sınıflandırma | 54 uygun malzeme: pick54→1; ton verilmeyen geri dönüş54→54 (her malzeme ayrı). |
| Deri haritası adaylarını doğrudan kimlik karşılaştırma | map getter594→198, geçici aday dizileri2→0; renk katsayısı, normal ve material version aynı. |
| Önceden işlenmiş wear08 malzemesini sınıflandırmama | 120 malzeme ve 480 mesh sıcak tarama: cls640→0, wear640→0. |
| Aynı taramada sınıfsız/henüz işlenemeyen malzeme tekrarını önleme | 120 sınıfsız malzemede cls640→120; sonraki taramada değişen doku yeniden okunur. |
| Tek malzemeli mesh için gereksiz 1 elemanlı geçici dizi kaldırma | 480→0; çok malzemeli mesh, noOl kontrolü ve vekil korunur. |
| Aynı taramada aynı doku adı için sınıf regex sonucunu geçici paylaşma | 120 eşleşen sınıf için regex360→3; karışık420→21, sınıfsız3840→6 (diğer tekrar azaltmaları dahil). Sonraki tarama yine yeni girişleri okur. |
| Wear08 üniforması için scratch Color (bağımsız üniforma vektörleri) | 120 Color→1; kopyalanmış hook, vekil, sınıf ve önceki renk üniforması aynıdır. |

`BASE_ROOT=/path/old KM_CHROMIUM=/path/chrome node tools/tests/p45_07_asset_materials.cjs`: 17 gerçek yerel WebP doku, gerçek Three r147 Lambert/Phong/Standard malzemeleri, native Canvas/WebGL. 691.200 RGBA baytı birebir; 96 draw / 1.152 üçgen / GL0. Uniform ve iki shader kaynak metni aynı; deri rengi/normal, material cache key/version, çok malzeme dizisi, hero skin, LOW, kapalı doku/aşınma, sıradan düşman, kaynak/vekil hook ve sonradan değişen doku davranışı aynı.

9 dönüşümlü native ham CPU çifti: 16.000 deri seçimi medyan 1,9→1,3 ms; 120 sıcak tanınan rig taraması 16,2→4,8 ms; sınıfsız 26,4→4,6 ms; 12 soğuk 72-malzemeli (karma deri+aşınma) rig hazırlığı 1,0→0,5 ms. Önceki bağımsız koşu da aynı yönü gösterdi. Zamanlar yerel Chromium emülasyonu ve kaynak işidir, fiziksel cihaz FPS değildir.
