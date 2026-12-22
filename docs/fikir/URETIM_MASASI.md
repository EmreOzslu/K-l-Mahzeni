# Üretim Masası

`editor/hiz.html` istek kartını, klip kaynağını, hedef hareketi, kare/FPS
bilgisini ve değişmemesi gereken davranışı birlikte taşır. Kullanıcı JSON
indirmek zorunda değildir; **ChatGPT için kopyala** düğmesi aynı bilgiyi sohbet
metnine dönüştürür.

Geliştirici bir kartı repo kökünde `python tools/uretim_karti.py kart.json`
ile inceleyebilir. İnceleyici, aday oyun dosyalarının bu çalışma kopyasında
gerçekten bulunup bulunmadığını kontrol eder. İçe aktarılan karttaki dosya
yollarını, komutları ve önceki onay kutularını kullanmaz. Dosyaya yazmaz,
komut veya test çalıştırmaz. Öneri, gerçek oyun davranışını doğrulamanın yerini
tutmaz. Aynı kartın sürükleme kıyası/görsel dönüştürme araçlarındaki fotoğrafları
sunucuya gönderilmez; kartın içine de gömülmez.

Bir sonraki adım için öncelik:

1. Klip aktarımı: kaynak ve hedef iskeleti doğrula, aynı zaman çizelgesini
   yuvarlama hatasıyla birlikte dışa aktar.
2. Oyun provası: aynı sahne, kamera ve hareketi iki sürümde yeniden oynatıp
   ayak, silah ucu ve vurduğu kareyi eşleştir.
3. Site/cihaz denetimi: küçük yatay ekranda taşma ve yanlış dokunma hedeflerini
   yakala, gerçek fiziksel cihaz ölçümünü tarayıcı ölçümünden ayrı raporla.

Kül Mahzeni’ne özgü sınıf ve beceri eşlemeleri, başka oyunlarda kullanılabilecek
animasyon okuma/yazma araçlarından ayrı kalır.
