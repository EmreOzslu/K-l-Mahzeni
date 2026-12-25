# Dokuz boss: konsept tabloları ve paftaları

25 Aralık 2026'da Kat Lordu olarak oyuna girdiler (`src/js/x/kulsoy1135/1135e_patronlar.js`): Hadran 20, Selmeth 40, Nauthar 90, Ismere 140, Vargrim 190, Serafel 220, Rothgar 230, Ovidar 240, Azmerith 245. katta. 485 bir bölgeyi "Çok yakında" tuttuğu sürece o bölgenin patronu, lordu daha önce yenilmiş salona konuk gelir (Ismere 5/55, Vargrim 10/60, Rothgar 15/65, Serafel 30/70, Ovidar 35/80, Azmerith 45/85); gücü bulunduğu bölgeye göre ayarlanır. Tablolar Blender'da (bpy) yontulmuş, milyonlarca üçgenlik taslaklardan çekilip boyandı; oyundaki ağ `tools/blender/oyun` ile 13–15 bin üçgene indirildi, tek malzeme, tek çizim.

- `00_levha.webp`: dokuzu bir arada.
- `NN_ad.webp`: tam boy tablo, 3840 × 5376. Canavar tablolarının (1040 × 1400) 14 katı piksel.
- `NN_ad_pafta.webp`: üç evre, ön/yan/arka, 1,8 m şövalye ölçüsü, koparılabilir parçalar, iskelet ve kapsüller, dört yakın plan, palet.
- `blender/NN_on|yan|arka.webp`: saydam zeminli dik görünüş, 3744 × 3744. Kare kenarı `NN_ragdoll.json` içindeki `olcek.kare_m` metredir. Blender'da Add › Image › Reference ile bu boya getirilir.
- `blender/NN_ragdoll.json`: three.js uzayında (y yukarı, +z ön, metre) kemik, kapsül, kütle, atalet, eklem sınırı, sönüm, kesik yerleri.

Modelleme, darbe ve kopma kuralları canavarlarla aynı: [../canavar18/README.md](../canavar18/README.md). Boss için hedef 12.000 üçgen, en çok iki malzeme; pul, tüy, perçin, zincir ve oyma süs normal haritasına pişirilir, yalnız siluete giren parçalar ağda kalır.

Üreten araç: `tools/blender/boss`. `cekim.py NO` çeker, `resim.py NO` boyar, `boss_pafta.py NO` dizer, `boss_pafta.py levha` genel levhayı yapar. Hızlı bakış: `bak.sh NO`.
