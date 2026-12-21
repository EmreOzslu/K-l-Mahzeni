# 20 maddelik görsel paket (KM-GORSEL-20)

Kod: `src/js/x/671_gorsel.js` (dünya), `672_gorsel_beden.js` (kahraman), `src/css/671_gorsel.css`, dal seçimi `77_r2.js`.
Kapatma: `?g671=0` (hepsi) · `SET.g671=false` · `SET.g672=false`. LOW'da kapalı. Yeni doku, ışık veya varlık yok.

| # | Durum |
|---|---|
| 1 duruş · 2 adım/fren · 3 vuruş | Mocap'in üstüne sınıf duruşu, dönüşte ayak kaldırma, tek adımlık fren, kurulma/temas/toparlanma |
| 5 etek | Cadının eteği hareketi yaylı gecikmeyle izler |
| 6 okunurluk | Ayak halkası .63 → .34, kenar ışığı güçlendi |
| 7, 8 ekipman | Eldiven, çizme, kemer için geometri; nadirliğe göre altı malzeme (efsanevi/mitikte damar ışıması) |
| 9 düşman | Patlak açık renk kısıldı, ayak dibi koyu, göreve göre gövde oranı |
| 10, 11, 12 yüzey | Dünya konumlu ton/kir/ıslaklık; ahşap dokusu gerçek boya göre; dokusuz açık nesneler kısıldı |
| 13 boşluk | Aşağıda ayaklar, kemerler, uzak pencereler (3 çizim) |
| 14 kasaba | Pencereler tek tek yanıp kısılır (iş mocap'leri zaten vardı) |
| 15, 16 renk | Kasaba sıcak, her diyar kendi sis tonunda |
| 19 arayüz | Dal seçimi: taşma, dil karışması, noktasız İ düzeldi |
| 20 iz | Ateş, soğuk, yıldırım yerde ayrı şekil bırakır |
| 4, 17, 18 | Değişmedi: türe göre ölüm (35), yumuşak huzme (154) ve gemi açılışı (175) zaten iyi durumda |

Test: `python3 tools/tests/gorsel671.py SINIF KAT KAPALI(0/1)`.
Doğrulanmayan: gerçek cihaz; hareketin akarken görünüşü (yalnız durağan kare ve kemik verisi).

## Savaş ölçümü (kapsayıcı, yazılımsal çizici; dönüşümlü iki tur)

| Tur | Yeni: kare / takılma | Eski: kare / takılma |
|---|---|---|
| 1 | 89 / 57 | 90 / 49 |
| 2 | 94 / 37 | 68 / 51 |

İlk ölçümde yeni sürüm geriydi (87/46'ya karşı 102/24): düşman gölgelendiricisi iki kez derleniyordu. Yama artık doğuşta, ilk derlemeden önce ekleniyor. Fark ölçüm gürültüsü içinde. Takılma kapısı bu ortamda eski sürümde de kırmızı; gerçek cihazda ölçülmedi.
