# Ashbelow / 45 yöntem — ölçüm ve görüntü tabanı
23 Aralık 2026. Kaynak tabanı: f0b2d5c5810b92795360a048096df07d10d0b3e4. Fiziksel iPad/Android/PC GPU doğrulaması yapılmadı.

## Önce var olan sistemler
1. 632: yalnız opt-in çizim aralığı, CPU/mantık/hazırlık/DOM/çizim, girdi, ses, geçiş ve bellek raporu; varsayılan kapalı.
2. 581: MOBPROF580 cihaz/ekran/piksel/ısınma bilgileri; baş/son örnekleri. 69: mevcut dinamik kalite basamakları. 706: GPU EMA ve ölçek, işlemci kısıtında çözünürlüğü indirmeme, güçlü cihazda netlik tabanı.
3. Eski 632 GPU sorgusu tüm render'ı sararken 706 içeride aynı TIME_ELAPSED sorgusunu açabiliyordu; WebGL işleyişi tek aktif sorguya izin verir. 632 artık 706 var olduğu sürece kendi GPU sorgusunu açmaz (yalnız URL'de c706=0 ise bağımsız render sorgusu). 706'nın son EMA değeri, varsa, ayrı ve tazeliği doğrulanmamış olarak gösterilir; GPU yüzdeliklerine karıştırılmaz. Diğer sahiplerin aktif sorgularına da dokunulmaz. 706 değiştirilmedi.
4. Her ölçülen karede piksel oranı, 706 ölçeği/tabanı, hedef Hz kaydedilir. Yaklaşık efektif sahne DPR = çizici DPR × 706 ölçeği; bu bir görüntü kalitesi vekilidir, SSIM/görsel doğrulama değildir. Taban altı = yaklaşık DPR < taban × .94 (sayısal tolerans .005).
5. Ayrı 60 Hz kaçırma sayacı ekran 120 Hz olsa bile 60 hedefini değerlendirmeye yarar. Çizim içeren rAF aralığı işletim sistemi kompozitörü ekran sunumunun ölçümü değildir.

## Yerel gerçek tarayıcı (eski 632, yazılım GPU)
Korunan beta HTML, yerel sentetik hesap, tüm dış istekler kapalı. Chromium SwiftShader, 1280×720 DPR1, Kül Şövalyesi seviye17, gerçek Mahzen 1 (43 düşman mevcut, bekleme sahnesi; aktif savaş değil). Örneklemedeki eski GPU sorgu sonucu şüpheli, fiziksel GPU ölçümü değildir.

| Aşama | Örnek | rAF p50/p95 | CPU p95 | Mantık p95 | DOM p95 | Çizim CPU p95 |
|---|---:|---:|---:|---:|---:|---:|
| Kaleye giriş 15s | 0 çizim, 211 atlanan tur | — | — | — | — | — |
| Envanter | 2 çizim, 1 aralık | 4049.9 / 4049.9ms | 13.4 | 0 | 1.1 | 10.4 |
| Mahzen1 10.01s | 20 çizim, 19 aralık | 283.3 / 2533.2ms | 47.6 | 40.1 | 1.9 | 15.1 |

Kale yükleme sırasında 151→382 doku, 79→171 program; 283 ses çözümü (p95 27.9ms; p99 ~7.49s; tarayıcı callback gecikmesi de dahil). Mahzen GPU sorgusu 20 çizimde 5 geçerli, 15 atılmış; 706 EMA 0. Tam çizim ile rAF farkı ağır yazılım raster/iş kuyruğuna işaret eder; JavaScript ölçümlerinden fiziksel FPS çıkarılmaz. Çizici raporu nominal 60 Hz, 1.0 DPR, 706 ölçek .846, taban .9. Son aşama görüntü işinin çözünürlüğü ≈.846 DPR.

## Gerçek cihazda 15 saniye
1. Önce beta hesabına giriş yap; oturum yoksa mevcut giriş ekranı sorgu parametresini düşürür. Ardından aynı profilde beta ana adresine `/?kare=mahzen` ekle.
2. Mahzen 1'e normal yolla gir. Ölçüm dungeon + yükleme kapalı + görünür + panelsiz + sağ + aynı bölge 2.5 saniye bekleyince başlar. Düşmanla savaş, becerileri kullan; panel açma, sekme değiştirme, kat değiştirme. Kesinti olursa rapor işaretlenir.
3. 15 saniye sonrasında JSON/CSV düğmeleri yalnız bu ölçüm modunda gelir; Safari kullanıcı dokunuşu ile dosya indirmeye izin verir. JSON'u paylaş; CSV isteğe bağlı. Normal oyun ölçümsüz kalır. eski `?kare` otomatik 15 saniyelik yakalamayı ve dosya indirmelerini korur.
4. Aynı sahne, sınıf, cihaz, kalite ayarı, ekran yönü, ısınma koşullarında en az üç tekrar; PC tarayıcı, Android APK ve iPad Safari ayrı ayrı. Tarayıcı emülasyonu, APK ve fiziksel cihaz değildir.
5. Hedef kabul: 15s ≥800 geçerli aralık; p95 ≤17.5ms (%5 zamanlama toleransı), p99 ≤25 ms, >50 ms sıfır, 60 Hz kaçan kare sıfır; hedef 60 Hz, kesinti yok. Görsel taban örnekleri mevcut ve taban-altı sıfır. Önce/sonra aynı görüntüde karşılaştır; örneksiz/termal/kalite tabanı belirsiz rapor geçirilmez. Başlangıç, sıcak savaş, yoğun savaş, envanter ve geçiş ayrı raporlanır.

## Tekrar
`node tools/tests/perf45_measure.cjs`
`node tools/perf101/kare632_isolation.cjs`
`KM_BETA_DIR=... KM_CHROMIUM=... KM_OUT=/tmp/km-perf45 KM_COMBAT_ONLY=1 python tools/perf101/perf45_baseline.py desktop`
Android/tablet parametreleri Chrome viewport/touch/DPR emülasyonlarıdır. Local fixture gerçek hesapla işlem yapmaz, ağ istekleri yalnız sahte origin'e yönlendirilir.
