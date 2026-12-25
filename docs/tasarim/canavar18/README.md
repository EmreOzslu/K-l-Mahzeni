# On sekiz canavar: konsept paftaları

25 Aralık 2026'da oyuna girdiler (`src/js/x/kulsoy1135`, gövdeler `assets/kulsoy1135`). Paftalar Blender'da yontulmuş taslaklardan çekilip boyandı; oyundaki ağlar aynı taslaklardan `tools/blender/oyun` ile 5–6,5 bin üçgene indirildi (uzakta 2,4–3,4 bin), tek malzeme, tek çizim. 01–03 Kül Mahzeni'nde, 04–06 Boğuk Katakomblar'da, 07–09 Solgun Orman'da, 10–12 Kızıl Dökümhane'de, 13–18 Kemik Katedrali'nde yaşar. Bölgesi kapalı olanlar 4. kattan sonra kat başına bir tür olarak açık katlara konuk gelir (485 açılınca evlerine dönerler).

- `00_levha.webp`: on sekizi bir arada.
- `NN_ad.webp`: pafta. Boyanmış kare, ön/yan/arka, 1,8 m şövalye ölçüsü, koparılabilir parçalar, iskelet ve kapsüller, yakın planlar, palet, üçgen hedefi.
- `blender/NN_on|yan|arka.webp`: saydam zeminli dik görünüş. Kare kenarı `NN_ragdoll.json` içindeki `olcek.kare_m` metredir; üçü de aynı ölçektedir. Blender'da Add › Image › Reference ile bu boya getirilir.
- `blender/NN_ragdoll.json`: three.js uzayında (y yukarı, +z ön, metre) kemik, kapsül, kütle, atalet, eklem sınırı, sönüm ve kesik yerleri.

## Modellerken

- Kemik adları oyunla aynı: `hips spine chest neck head`, `arm elb hand`, `leg kne foot` + `L` (−x) / `R` (+x). Fazla uzuvlar `_2`, `_3` ile sürer.
- Kesik çizgisinde ağı kapalı bir halkayla bitir, iki yana da iç yüz (et, balmumu, odun, taş) koy; kesik normalde görünmez. Kesiği geçen tek üçgen bırakma, o halkanın köşeleri tek kemiğe tam ağırlıkla bağlansın.
- Etek, peçe ve pelerin gövdede kalır, uzuvla kopmaz.
- Üçgen: düşman 3.000 ve tek malzeme, patron boyu (13 ve 18) 12.000 ve en çok iki malzeme. Işıma malzemede, alev ayrı efektte.

## Darbe ve kopma

- Fizik adımı 1/120 sn (60 karede iki alt adım). Eklem koni ya da menteşe; sınır aşılınca geri iten tork, iki kemiğin küçük ataletiyle ölçeklenir. `atalet` alanı bir tabandır, daha küçüğü titretir.
- Darbenin yarısı bütün kemiklere kütleleriyle orantılı, yarısı vurulan kemiğe gider. Hepsini tek kemiğe vermek eklemi açar.
- Kopunca: eklemi sil, kesiğin iki iç yüzünü göster, parçaya küçük bir itme ver. Ondan sonraki kemikler parçayla gider.
- Sınama: `node tools/blender/canavar/ragdoll_dene.mjs docs/tasarim/canavar18/blender/*_ragdoll.json` (Rapier). Düşüş, 3,2 m/sn darbe ve her kesikten tek tek kopma dener; eklem 5 cm'den çok açılırsa, parça uçup giderse ya da 4 sn'de durulmazsa kalır. Oyunun kendi çarpışmasıyla ve hedef cihazda FPS ile denenmedi.

Üreten araç: `tools/blender/canavar` (bpy 5.3). `cekim.py NO` çeker, `pafta.py NO` dizer, `pafta.py levha` genel levhayı yapar.
