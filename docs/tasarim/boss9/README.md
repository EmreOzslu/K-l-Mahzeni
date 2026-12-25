# Dokuz boss: konsept tabloları ve paftaları

Oyuna girmediler. Her biri Blender'da (bpy) yontulmuş taslak modelden çekilip boyandı; taslak ağlar milyonlarca üçgendir, oyuna konacak hâl değildir.

- `00_levha.webp`: dokuzu bir arada.
- `NN_ad.webp`: tam boy tablo, 3840 × 5376. Canavar tablolarının (1040 × 1400) 14 katı piksel.
- `NN_ad_pafta.webp`: üç evre, ön/yan/arka, 1,8 m şövalye ölçüsü, koparılabilir parçalar, iskelet ve kapsüller, dört yakın plan, palet.
- `blender/NN_on|yan|arka.webp`: saydam zeminli dik görünüş, 3744 × 3744. Kare kenarı `NN_ragdoll.json` içindeki `olcek.kare_m` metredir. Blender'da Add › Image › Reference ile bu boya getirilir.
- `blender/NN_ragdoll.json`: three.js uzayında (y yukarı, +z ön, metre) kemik, kapsül, kütle, atalet, eklem sınırı, sönüm, kesik yerleri.

Modelleme, darbe ve kopma kuralları canavarlarla aynı: [../canavar18/README.md](../canavar18/README.md). Boss için hedef 12.000 üçgen, en çok iki malzeme; pul, tüy, perçin, zincir ve oyma süs normal haritasına pişirilir, yalnız siluete giren parçalar ağda kalır.

Üreten araç: `tools/blender/boss`. `cekim.py NO` çeker, `resim.py NO` boyar, `boss_pafta.py NO` dizer, `boss_pafta.py levha` genel levhayı yapar. Hızlı bakış: `bak.sh NO`.
