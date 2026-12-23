# Kül Mahzeni · 675 hareket paketi

[Poz farkları](poses.png) · [100 karşılaştırma noktası](checks.md) · [Kaynaklar](clips.csv) · [Kareler](frames.csv.gz) · [Rig](rig.csv)

## Kapsam ve ölçüm

PoE2DB üzerinden 111 ayrı Path of Exile 2 beceri videosu, 98.565 kare. Blizzard kaynaklı Diablo IV GIF’leri arasında 18 oynanış (1.237 kare), 2 ekipman (360 kare) ve kapsam dışı 6 arayüz kaydı (2.309 kare) var. 137 çözülmüş dosyanın küçültülmüş görüntü akışlarının SHA-256 değerleri farklı. [137 YouTube adayı](candidates.csv) Maxroll ve Mobalytics sayfalarındaki bağlantılardır. Sayfa başlıkları kullanıldı. Oynatma ve içerik doğrulanamadı. Diablo IV için 100 video hedefine ulaşılamadı.

OpenCV ile ardışık kareler 160×90 BGR'ye küçültüldü. Gri parlaklık farkının mutlak ortalaması (MAD, 0–255) ve merkez 80×46 içinde 215 üzerindeki piksel payı ölçüldü. İlk fark sıfır. Zaman damgaları ms, kareler sıfırdan başlar. Merkez MAD tepe değerlerinin medyanı PoE 32,94 ve D4 oynanış 17,29. Örnekleme, GIF paleti, kamera ve kurgu farklı olduğundan bu değerlerle kalite sıralanamaz. PoE’de 478 aynı ardışık küçük görüntü çifti var. Buradan hit-stop çıkarılamaz. FFmpeg mono 8 kHz sesin 20 ms dilimlerindeki en yüksek RMS zamanı yalnızca adaydır. Anlatım ve ses başlangıç farkı ayrıştırılmadı. GIF’lerde ses yok.

## Elle kontrol edilen sekiz kesit

16 ardışık karelik merkez kesitleri, toplam 128 kare. Sağ sütun görsel yorumdur. Tam vuruş zamanı, motor ayarı ve kemik açısı çıkarılmadı.

|Kayıt ve kareler|Ölçülen örnek|Gözlem|
|---|---|---|
|P013 Perfect Strike 514–529|521 / 8683 ms|Silüet alevle belirginleşip kısılıyor, ardından sağa genişleyen parlak bir boşalma var.|
|P019 Sunder 514–529|521 / 8683 ms|Zemin okunurken önde kısa bir ışık açılıyor. Daha küçük sıcak bölge kalıyor.|
|P028 Fireball 141–156|148 / 2466 ms|Mermi 141–147 boyunca elden uzaklaşıyor. Hedefteki parlama atıcıdan ayrı.|
|P025 Ice Nova 350–365|357 / 5950 ms|Açık zemin bir karede kararıyor. Kurgu olasılığı nedeniyle toparlanma süresi çıkarılmadı.|
|D011 38–53|46 / 2300 ms|Kavis 42–45 arasında genişliyor, yere yayılan ateşten sonra küçük közler kalıyor.|
|D013 42–57|48 / 2400 ms|Boş bölgeyi çapraz geçen parlak çizgi sönerek parçalanıyor. Ayaklar seçilemiyor.|
|D014 9–24|14 / 700 ms|Dikey alev yanlara dağılıyor. Toz ve koyu parçalar ışık söndükten sonra görünür.|
|D018 6–21|14 / 700 ms|Merkezin %32,83’ü parlak. Sonraki halkada beden ayrıntısı örtülüyor.|

P013 ve D011'den hazırlık ve devam hareketini ayırma, P028'den atıcı salımını uzaktaki patlamadan ayırma fikri alındı. Süreler ve açılar özgün tasarım kararı. Referans görüntüleri dağıtılmıyor.

## Araçlar ve sınırlar

Blender 4.3.2 ile iki GLB içe aktarıldı. Her biri 53 kemik. Uyluk + baldır yerel uzunlukları 0,947509 ve 0,864027. SMPL-X kütüphanesinden 22 eklem adı eşlendi. Lisanslı vücut ağırlıkları olmadan parametrik model uydurulmadı. MediaPipe Pose Lite merkez kırpımında P013, P019, P024, P028, D009, D011, D014, D018 sırasıyla 90/90/90/90/90/54/61/59 karede 0/6/0/0/2/6/6/4 poz buldu. Omuzdan ayak bileğine görünürlük ≥0,65 koşulunda en uzun seri bir kare. VideoPose3D için 20 ardışık kare eşiği geçilmedi, eski ağırlık dosyası güvenli yüklenemedi. 3B sonuç kullanılmadı. Lisanslı Mixamo klibi sağlanmadı. Mevcut 455/588 klipleri kullanıldı.

## Uygulama ve yeniden deneme

675, 588'in aynı eylemde henüz tüketilmemiş adaylarını giriş karesi ile mevcut üst gövde pozu arasındaki toplam 1−|quaternion nokta çarpımı| ile sıralar. Tam yörünge araması yapılmıyor. Three.js AnimationMixer zamanını temas fazından alır. Rapier 0.21.0 ile çevrimdışı 120 Hz birim kütleye darbe uygulanarak iki yay eğrisi üretildi. Eklem dönüşleri eklemeli. Görsel kök ötelemesini iki bacak IK dengeler. Hareket, hasar ve kayıt mantığına yazılmaz. Düşük kalite ve azaltılmış harekette kapalı. SET.motion675=false ile devre dışı.

Ezici Darbe örneğinde 350 ms animasyon ve 390 ms temas işareti ölçüldü. Sabit duruşta işaretten sonra 210 ms görsel toparlanma verildi. Kıvılcım ve Ateş Topu için Cadı yalnızca yerel test belleğinde kullanıldı. Seçim kilidi korundu.

Depo kökünden python3 tools/build.py --check ve KM_CHROMIUM=/usr/bin/chromium python3 tools/tests/motion675.py çalıştır. Ardından python3 tools/motion675/compare.py /tmp/motion675.json poses.png. Turuncu eski, yeşil yeni. Her aşamada sağ el farkının en büyük olduğu kare seçilir. Son satır sabit torba sırasıyla seçilen girişin ham poz karşılaştırmasıdır. Ayak sapması yeni katmanın eklediği farktır. Tüm sahnedeki kaymayı ölçmez.

Araştırma araçları tools/motion675 altında. clips.csv içindeki file yollarına yasal erişimin olan dosyaları yerleştirip measure.py clips.csv çalıştır. sheet.py P013:514 D011:38 ile kesit oluştur. pose_probe.py için yerel mp.task ve VideoPose3D common/model.py dosyasını vp.py olarak Python yoluna ekle. rig.py Blender komutunu başlığında verir. map_rig.py bu JSON’u okur. spring.cjs için @dimforge/rapier3d-compat gerekir.

## Sonuç

[İzole GLB karşılaştırması](models.png) yalnız beden katmanını gösterir. Harici silah ve zırh soketleri görünmez, Deprem'in sağ kenarı kırpılır. Beş beceri, 179 etkin örnek, maksimum ek ayak sapması 0,00656 dünya birimi, katman CPU p95 yaklaşık 0,2 ms. 16 Şövalye ve 17 Cadı çok adaylı yuvasında en düşük giriş maliyeti ve tekrarsız seçim kontrol edildi. Hafif hasar örneğinde Yarma sonrası skor 1,98’den 0,54’e indi, Kıvılcım sonrası seçim aynı kaldı. Demo başlangıç testi geçti.

851×393 SwiftShader savaş testi önce 13, sonra 11 kare / 12 saniye. JS p95 187,4 → 168,6 ms. Eşik iki koşuda da geçilmedi. Yükler ve çizim sayıları farklı, ikinci koşu başka tarayıcı testleriyle çakıştı. Hızlanma sonucu çıkarılamaz. Fiziksel mobil ve 60 FPS henüz doğrulanmadı.

## Devralınan devam paketi

[Ek kaynak kataloğu ve doğrulama sınırları](continuation.md) · [100 kriterlik güncel durum](checks-progress.csv). Özgün araştırma yukarıda tarihsel ölçüm olarak korunur.
