# 396 · Kül Şövalyesi / Yarma'nın ağır dönüşü

Kapsam **tek hareketin toparlanışı**: zindanda Kül Kılıcı takılı yerel Şövalye'nin sadece üçüncü, doğrulanmış Yarma isabeti. Atölye [dovus_s_yarma_agir](../../editor/poz.html?sinif=sovalye&prova=dovus&klip=dovus_s_yarma_agir), Şövalye'nin kendi banka klibi `light_c` ve elle yazılmış pozlardan oluşur. Yeni bir mocap, tüm kombo ikamesi ya da yeni saldırı değildir.

## Aktarım

- Başlangıç ve temas kareleri olduğu gibi kalır. 355'in son dört anahtarı, Atölyedeki .86 sınıf ağırlığı ve bağ pozu eksenleriyle omurga, omuz ve başta örneklenir. Çalışma anında doğrudan mevcut `bank173` kullanılır. 355 ekranında 30 Hz yeniden örnekleme olduğundan iki oynatıcı ara karelerde birebir aynı olmak zorunda değildir.
- Eklem açıları mevcut pozun üstüne toplanmaz; hedefe karıştırılır. 214 iki avucu ve parçayı, 271 uç izini işletmeye devam eder. Ayak desteği isabet anındaki düşük tabandan alınır, dönüşte açılır. Son karede ayakların çaprazlanmasını engelleyen dört yerel dönüş, 170'in kendi ilk gard karesinde ölçülmüştür; oyuncunun dünya konumu değil sadece görsel iskelet güncellenir.
- LOW, azaltılmış hareket, ıskalama, başka eşya, başka sınıf ve kesilmiş hareketin sahibi eski oynatıcıdır. Yeni klip indirmesi, oyun verisine yazma ya da ilave zamanlayıcı yok.

## Tekrarlama

```
python3 -B tools/build.py --check
node tools/tests/yarma396.cjs
python3 -B tools/tests/game_yarma396.py
```

Gerekirse Chromium yürütülebilirini `KM_CHROMIUM` ile belirtin. `KM_396_PROFILES=mid` kısa kontrol; `KM_396_SHOTS=1 KM_396_PROOF=/tmp/yarma` gerçek oyun kamerası kırpımlarını ve ölçüm satırlarını yerel olarak yazar. Kontrol ve aday aynı build üzerinde, yalnızca 396 çıkarılarak karşılaştırılır. İnternet ve dış WebSocket bağlantıları kapalıdır. Oyun içi yeni oyuncu girişi, ilk zindan, sabit hedef, Space ile üç normal saldırı ve deterministik 60 Hz görsel adım kullanılır. Tarayıcı sınaması fiziksel cihaz ya da FPS ölçümü değildir.

## İzole sonuç (0a9d9a2d, 851 × 393)

6 senaryo × 140 eşlenmiş kare. MID/HIGH için üç darbe 14, 59, 109. karelerde; ilk iki saldırı ve üçüncü temas karesi aynı. Kök, kamera, yön, eylem, HP, hasar, hedef, süre, bekleme ve kaynak ölçümleri tüm karelerde eşit. LOW, azaltılmış hareket ve ıskalamada pozlar da kare kare aynıdır. Üçüncü hareketin 28. karesinde başlatılan takla, ilk kesme karesinden itibaren kontrolle eşleşir.

| Ölçüm (MID/HIGH) | Önce | Sonra |
| --- | ---: | ---: |
| 3 omurga kemiğinin aynı fazdaki Atölye örneğine ortalama açı farkı (19–41) | 28.01° | 6.25° |
| İlk 10 karede destek tabanının yatay hareketi, p95 (oyun birimi/kare) | .04268 | .00765 |
| İlk garda geçişte iki tabanın en büyük tek kare hareketi | .39098 | .08099 |
| Toparlanma ve ilk gard karesinde en yüksek kol açısal adımı | 27.63° | 23.68° |
| Aynı aralıkta bacak ve omurga azami açısal adımları | 24.29° / 10.96° | 20.33° / 5.91° |

Model avuç merkezlerinin ve montajın en büyük farkı < .000002 oyun birimi. Aktif izde son dış noktanın gerçek uçtan en büyük uzaklığı .02172 → .02262; ikisi de yerleşik örnekleme eşiğinin (√.001) içinde. İz sonrasında yerinde solan eski noktalar aktif uca aitmiş gibi sayılmaz.
