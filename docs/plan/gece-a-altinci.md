# Gece üretimi A6 · 14 Aralık 09.33 TRT

## Beş optimizasyon
1. **Uygulandı:** Saat/pil göstergesi yalnız saat, dakika, pil dilimi, şarj veya düşük pil rengi değişince SVG üretiyor. 720 saniyelik A/B örneğinde 1.174 → 29 SVG çağrısı; aynı 17 ekran güncellemesi.
2. **Uygulandı:** Parti denetimi ilk açık bağlantıda duruyor ve geçici filtre dizisi oluşturmuyor. Aynı A/B örneğinde 1.135 → 185 bağlantı durumu okuması; tek kişilik odanın çıkış zamanlaması aynı.
3. **Öneri:** Mini haritanın sabit zemin katmanını yalnız bölge ve keşif değişiminde yenile; hareketli işaretleri ayrı tut.
4. **Öneri:** Parti bağlantısı kapalıyken aracı katmandaki periyodik işleri ölç; yeniden bağlanma gecikmesini artırmadan uyuyan işleri azalt.
5. **Öneri:** Parçacıklarda GPU'ya yalnız değişen aralığı yüklemeyi düşük grafik ayarında ve boş sahnede karşılaştır.

Bu sayılar yerel A/B örneğine ait; fiziksel cihaz FPS ölçümü değildir.

## Beş hata / kullanım kolaylığı
1. **Uygulandı:** FPS kara kutusu sistem panosundan yanıt gelmeden “Kopyalandı” demiyor.
2. **Uygulandı:** Yeni pano API'si yoksa veya reddederse seçilen metinle yedek kopyalama deneniyor.
3. **Uygulandı:** Yedek de başarısızsa metin seçili kalıyor; elle kopyalama ve dosya indirme açık.
4. **Uygulandı:** Rapor alanı mobilde yeniden seçilebilir; sonuç ekran okuyucular için durum bölgesinde gösteriliyor.
5. **Öneri:** Android'de yerel rapor paylaşımını ayrı bir testle doğrula; rapor kullanıcı eylemi olmadan gönderilmesin.

Derleme, Chromium ve Android kullanıcı aracısı taklidiyle sınandı. Fiziksel Android panosu sınanmadı.
