# V9 · A oturumu durumu

## 1. dalga (2026-12-22)
- Yapıldı: A01 duvar tepeleri, A02 kaya duvar, A03 boşluk koyulaştı, A05 temas gölgesi, A07 ilk kıyafet (şövalye), A08 diyar zemini, A09 dövüş kamerası, A10 patron girişi, A14 beceri evrimi (halka ve kıvılcım), A15 son vuruş, A16 ölümün kıyısı, A17 üst orta bant, A18 patron çubuğu, A19 rehber tek satır, A22 mini harita odası.
- Kısmen: A04. Kader Zarı ışıkta hâlâ beyaz.
- Önceden varmış, yeniden yazılmadı: A12 (67_okunur sayıları birleştiriyor), A13 (428 vuruş ağırlığı), A11 (07b ve 437 element ölümleri).
- Bekliyor: A30. `10_main.js` codex'in KM-AUDIO-LIFECYCLE kilidinde; hazır yama `V9-A30.patch`, uygulanmadı ve denenmedi.
- Bulgu: 20+ katların "kırık poligon kayaları" yukarıdan bakılan koni ağaçlardı (06_world); 680 bunları tek parça kayaya çevirir.
- Ölçüm (yazılımsal çizim, kaba): 25. kat 407 → 328 ms, çağrı 327 → 291, üçgen 208 bin → 395 bin (sonra alt yüzler atıldı, yeniden ölçülmedi). 1. kat 864 → 886 ms. Cihazda ölçülmedi.
- Dosyalar: 671, 678, 680, 681, 682 (js/css), 225, 09b_hud, `tools/tests/v9a.py KAT sovalye|cadi`.

## 2. dalga (2026-12-22)
- Yapıldı: A20 beceri ekranı dolu açılır, A21 pasif ağaçta öneri + yol + tek düğme, A24 ölüm kartında neden ve çare, A26 menüdeki yan şeritler, A27 (kısmen) dokular menü resminden sonra iner.
- Düzeltme: A14 1. dalgada çalışmıyordu (`P.bar` diye alan yok); `P.load` ile bağlandı, eşik beceri açıldıktan 10 ve 20 seviye sonra.
- Ölçüm (20 Mbit taklidi): menü görsellerinin sonuncusu HTML'den sonra 2,6 sn → 1,0 sn. index.html hâlâ 8,2 MB (gzip 3,1 MB). Cihazda ölçülmedi.
- Dosyalar: 684 (js/css), 681, 22_assets, `tools/tests/panel684.py`.

## 3. dalga (2026-12-22)
- Yapıldı: A29 (masaüstü), A23 ganimet yayı/sekmesi, A06 duvar arkasında seçkin ve patron çerçevesi (oyuncununki 149'da vardı), A25 çantada dönen, nefes alan kahraman, A04 kemik zar.
- A29 iki kök neden: (1) `warm17` ısınma çizimini ekrana yapıyordu, sahne hiç kullanılmayan renk uzayıyla ikinci kez derleniyordu: 1. katta 214 → 144 program. (2) kademe düşünce `composer=null` oluyor, bütün sahne o anda yeniden derleniyordu: kademe 0→1'in ilk karesi 4779 → 683 ms. Yazılımsal çizim; cihazda ölçülmedi. Telefonda birleştirici zaten yok, bu iki kazanç masaüstüne özel.
- Kademe ≥1: 4x örnekleme yerine FXAA (çizim maliyeti eskisiyle aynı: 646 / 650 ms).
- Bekliyor: A28. `297_yukleme.js` DOT-JACK-FRAME-IMPACT kilidinde. Sahne hazır olsa da kart sabit 3,15 sn duruyor. `V9-A28.patch` en az 0,9 sn'ye indirir; uygulanmadı, denenmedi. 12 sn'lik oyun açılışı bilerek konmuş (473), dokunulmadı.
- B oturumuna: `ad712.py` kart kapanmadan vuruyor (297 kart açıkken hasarı keser), hıza göre kırmızı/yeşil oynar; `kat()` kartın kapanmasını beklemeli. "bahçe" satırı main'de de 3'te 1 kırmızı (kese yeri rastgele).
- Dosyalar: 674, 08_events, 149, 673, 63_innov, 684 css, `tools/tests/dalga3.py`, `panel684.py`.
- Yayın düzeltmesi: 711'deki dördüncü `P.noMana` satırı web paketleyicisini durduruyordu (`c00b2bcb` ve `d9fa1252` web yayını kırmızı). `action-cues.mjs` beklentisi 4 oldu. Göndermeden önce `ops/cloudflare/assemble.mjs` yerelde çalıştırılmalı.

## 4. dalga (2026-12-22): kalanlar
- A27 bitti: gömülü 20 arayüz/efekt resmi `assets/ui/gomulu/<özet>.webp` (build.py `externalize_images`; yayın listelerine eklendi). Web paketinde yorum ve boşluk ayıklanır (`assemble.mjs` `compact`, esbuild yalnız whitespace; isimler korunur çünkü oyun global adlarla `eval` yapıyor). İndirilen metin gzip ~3,15 → ~2,8 MB. esbuild yoksa ayıklanmamış sürüm çıkar.
- A30 bitti: `10_main.js` kilitli olduğundan `685_akis.js` içinde; adım fonksiyonları yüklemeden sonra sarılır. `V9-A30.patch` artık gereksiz, ikisi birlikte uygulanmasın.
- Hata: yanarak ölen oyuncuda "İkinci Nefes" kilitleniyordu (yanma her karede playerDie çağırıyor, `hitstop` yenileniyor, `updatePlayer` erken çıktığı için hayalet sayacı işlemiyordu). 63_innov ve 85_feel düzeltildi; test `onar685.py` son satırlar.
- A28 bekliyor: 297 hâlâ DOT-JACK-FRAME-IMPACT kilidinde. Bekleme kapalı kapsamda, dışarıdan değiştirilmedi. Yama hazır, denenmedi.
- 2. kat (713 elle kurulmuş) kare süresi öncekiyle aynı: 882/874 ve 878/881 ms, ~200 çizim. Cihazda ölçülmedi.

## 5. dalga (2026-12-22): A28 kat inişi
- Emre'nin onayıyla terk edilmiş DOT-JACK-FRAME-IMPACT kilidi kaldırıldı (604, 297, loading-first-frame.mjs serbest).
- 297: sahne hazırsa kart en az 0,9 sn; dokular iniyorsa (`DOKUQ.n>0`) eski üst sınır 3,15 sn. 12 sn'lik oyun açılışı aynen. Yazılımsal çizimde iniş 4,3 → 1,7–2,9 sn; cihazda ölçülmedi. Test `inis297.py`.
- `loadcard297.cjs` bundan önce de kırıktı (`IN27` tanımsız) ve sabit 3150 ms bekliyor; yerini `inis297.py` aldı.

## Işık dili (2026-12-22, Emre: mavi yerine sarımsı loşluk, seçici kontrast, gerçekçi ışık dağılımı)
- Tek sahip `678_cehre.js`. Mavi gölge çifti kalktı. En yakın 8 fener + meşale piksel başına hesaplanır (ters kare sönüm, yüzey yönü, yumuşak yuva geçişi); kontrast ve doygunluk ışık miktarına bağlı. Gerçek ışık eklenmedi, duvar arkası gölgeleme yok.
- Ortam (sis, fon, gök, ay, uçurum tabanı, büyük sis düzlemleri) kaynağı değiştikçe bir kez ısıtılır; bölge türü `z.pr678` ile girişte belirlenir.
- PC birleştirici tamponu 8 bit doğrusaldan 16 bit yarım kayana geçti: loşlukta basamaklanma ve yeşile kayma vardı.
- Test: `isik678.py [ön ek] [yer]`. Yazılımsal çizimde +%2–7 (katlar birebir aynı değil). Cihazda ölçülmedi. LOW'da 678 kapalı.
- 673: kahraman modeli inmeden çanta açılırsa resim çizilmiyor ve bir daha denenmiyordu; model gelene dek 0,4 sn'de bir dener.
- Derleme süresi ve program sayısı artmadı (142 / 174 program).

## Referans bedenler oyunda (2026-12-22)
- `686_yeni_beden.js`: yeni gövde ve başlangıç kıyafeti ayrı GLB, 170'in klonuna aynı kemiklerle takılır. Eski taban `visible` kalır, katmandan çıkar (540/546/553/388 ölçü olarak okuyor). Geri dönüş: `SET.yb686=false` ya da `?yb686=0`.
- Zırh, eldiven, çizme, başlık giyilince karşılık gelen yeni parça gizlenir; cadıda başlıkla yalnız topuz ve örgü gizlenir.
- 177: Thyra cadının eski tabanını giydiği için katmanı geri açılır.
- Test `tools/blender/taban/oyun_test.py [ön ek] [sınıf] [dur,arka,yuz,kos,vur,zirh,kask]`. Cihazda ölçülmedi.

## Yürüyüş, zırh takımları, çanta portresi (2026-12-23)
- `687_sovalye_yuruyus.js`: kasabada, silah sırttayken şövalye mocap yürüyüş/hafif koşu kullanır (`SET.yuruyus687=false`). Üretim `tools/mocap_sovalye687.py`.
- `689_zirh_ihtisam.js`: iki sınıf için kendi üretimimiz zırh, miğfer, eldiven, çizme, kemer; nadirlik 0–6 arttıkça parça ve işleme eklenir. Yuva başına tek çizim. Eski 424/223/553/672 kaplamaları bu yuvalarda katmandan çıkar. Koleksiyon görünümleri (183, 520, elle seçilen 540) korunur; 628'in cadıya otomatik başlık seçmesi kapandı. LOW'da kabartma yok. Geri dönüş `SET.zirh689=false` ya da `?zirh689=0`.
- `688_canta_poz.js`: portre oyundaki andan değil sabit vitrin duruşundan çizilir; iskelete bağlı olmayan ağlar o karede gizlenir (üst üste ikinci figür buydu), her şey geri konur. 678 loşluğu portrede kapalı.
- Kalan: silah ağları hâlâ az çokgenli, bu işte değişmedi. Cihazda ölçülmedi.

## 690 · Karakter okunurluğu, çanta dönmesi, 63 tabanı (23 Ara)
- Çanta: 688 portre pozu dönüşü `quaternion.copy` ile geri yüklüyordu; |y|>90° iken Euler (π, π−y, π) oluyor, oyun yalnız `rotation.y` yazdığı için gövde ters dönüp zeminin altına iniyordu. Artık Euler ve quaternion ayrı ayrı geri konur.
- Beyazlık: toplamalı ışık hüzmeleri kahramanın önüne biniyordu (iniş kafesi +32,7 parlaklık → +6,7). 690 hüzmeyi kahramanın çevresinde gölgelendiricide söndürür. İkinci Nefes, hayalet takla ve fix16 gövde malzemesine dokunmaz; gösterge yerde halkadır.
- Tuzak: `hide170` kahraman kökünün altındaki her düz ağı kapatır; göstergeler `scene`'e eklenir.
- Hız: 674 §6 `T63`. Ekran >63 Hz ise hedef 63 altına inmez, yetişmezse 3B tampon 1→.56 iner (Ultra dahil), toparlanınca çıkar. 60 Hz ekranda taban 58,5. Kapatma `SET.taban63=false`. Cihazda ölçülmedi.
- Kalan: toplu pusu doğuşu (spawnEnemy zinciri) tek karede 15-30 ms (yavaş kapta); şehirde drawMap 8-10 ms.
- Test: `tools/tests/canta_netlik690.py [sovalye|cadi] [canta,netlik,huzme,taban]`.
