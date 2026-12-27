# P11 · özgün 997/1148 klip örnekleme ve ayak hedefi tanısı (133)
Ölçüm commit'i f4fbbfecbc4b98f48a76ae4f4e8078482a919cd9. Repo'nun kendi 997/1148 el yazısı klipleri (tools/sovalye_vurus, tools/cadi_buyu); dış video/mocap indirilmedi, 588 üçüncü taraf kayıtları bu deneyde kullanılmadı. Bin SHA256, dizin hash/byte boyu, tüm klip offset/zaman uçları, gerçek sınıf GLB ve kaynak hash'leri doğrulandı. Runtime/asset değişikliği yoktur.

## Yöntem
Actual 997 oku() ve zemin() fonksiyonları gerçek kaynak metninden CPU VM'de yürütüldü. Repo'nun gerçek r147 matematiği ve gerçek Şövalye/Cadı GLB 53-bone hiyerarşileri. Kaynak dense referans: özgün MOTOR.klip/coz her 1/120 sn; pişiricideki gerçek pelvis root-path geri alma eğrisi iki yola aynı uygulanır. 22 klip kemiği ve pelvis tam ağırlık, izolasyon parent identity ve .02 root Y ile; normal oyun dışındaki sabit yön düzlemi. Runtime zemin clamp iki yolda aynı çalışır. 1150 dinamik gövde abartısı, koşu blend, hareket eden root, gerçek IK/silah, çarpışma/zemin, kamera ve fiziksel oyun testine dahil değildir.

Ayak tabanı değil **ball bone** hedefinin authored niyeti ölçülür. Planted hedef penceresi: ardışık hedef Y mutlak ≤3mm, XZ hız ≤6mm/s, en az 12 tick (100ms). Pişirilmiş root-path geri alma Z farkı hedef uzayı tanısında geri eklenir; kaynak hedef hareketi pencere drift'inden çıkarılır. Bilerek kayan/dönen/havadaki ayak veya 100ms altında kalan pencere contact hatası sayılmaz. Tüm bank için packed vs dense ankle/ball 3D farkı ayrıca ölçülür; bu fark fiziksel zeminde kayma değildir.

| | Şövalye | Cadı |
|---|---:|---:|
| Klip |39|38|
| Pişmiş anahtar |2336|1843|
| Dense 120Hz frame |6477|6164|
| Local quaternion karşılaştırma |142494|135608|
| Ankle/ball karşılaştırma |25908|24656|
| Nonfinite |0|0|
| Max local açı farkı |1,30041°|1,30058°|
| Max pelvis farkı |3,962mm|3,987mm|
| max clamp sonrası ankle/ball 3D farkı |19,184mm (great_1)|19,478mm (tome_2)|
| Pooled RMS ankle/ball 3D |2,344mm|1,826mm|
| Aynı ball joint min Y, clamp sonrası |26,010mm|26,017mm|

Pişiricinin nominal seyrekleştirme bütçesi 1,3°/4mm pelvis; quantization sonrası çok küçük açı fazlası gözlendi. Kemik local hata zincirde foot 3D farkına büyüyebilir. Hiçbir ölçüm gizlenmedi.

## Authored stationary target
| | Şövalye | Cadı |
|---|---:|---:|
| Uygun pencere |53|28|
| Foot-seconds |13,442|9,508|
| Contact sample |1666|1169|
| Uygun pencere bulunmayan klip |9|18|
| Max dense hedef hata |0,000207mm|0,000388mm|
| Max packed hedef hata |6,236mm|8,065mm|
| Max packed–dense incremental drift |6,358mm (blades_5)|9,773mm (c_buzmizrak)|
| >5mm codec incremental drift |2|3|
| >10mm codec incremental drift |0|0|

81 pencere/22,95 foot-seconds. Dense source solver stationary hedefi bu kapsamda sayısal olarak koruyor; fark esas olarak seyrek örnekleme/quantization sonrası zincir interpolasyonunda. Önce bakılabilecek pencereler:
- blades_5, sol tick 96–123: 6,36mm; sağ 96–122: 5,16mm.
- c_buzmizrak, sağ tick 128–156: 9,77mm.
- twand_2, sol tick 113–144: 8,08mm.
- wand_2, sol tick 118–162: 6,14mm.

5/10mm burada tanı eşikleri, oyun kabul standardı değildir. Toplam **81** pencere; 27 klipte kriteri sağlayan pencere yok, bunların ayağı kesin kayıyor/kalıyor denemez. Ball joint'in 26mm üstünde olması runtime zemin() eşiğine (.03 minus .004 tolerance) uyumludur; outsole mesh fiziksel temasını göstermez.

## Sonuç
133 için gerçek mevcut özgün bankların yoğun CPU pose/contact hata tanısı tamamlandı. Oyun içinde yeni bir azaltma uygulanmadı. Sonraki mantıklı iyileştirme, pişiricide authored stationary target sırasında world-space ball error göre ek anahtar koruma; sonra gerçek yürüme/dönüş/saldırı, gerçek model tabanı ve zemin temas testi. Bu ölçüm dış hareket referansı yeniden üretimi değildir, gerçek cihaz veya FPS iddiası değildir.

Tekrarlama (repo dışında rapor):
    node tools/repo_excellence/assets_motion_contact_probe.cjs "$PWD" /tmp/motion-contact.json
    python3 tools/repo_excellence/assets_motion_contact_report.py --raw /tmp/motion-contact.json --json /tmp/motion-contact-summary.json
    node tools/repo_excellence/assets_motion_contact_test.cjs "$PWD"

6/6 fixture: stationary hedef, kısa/havada/hareketli dışlama, interval ayrımı, RMS/empty, gerçek oku() clamp/interpolasyon, gerçek zemin clamp.
