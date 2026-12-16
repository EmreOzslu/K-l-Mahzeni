# P031 · Ekipman görünümü ve yuva eşleşmesi

Aynı GLB yuvasına ait bütün parçalar birlikte açılıp kapanır. Gövde zırhı yanlışlıkla başlık hanesinde görünürse başlık çizilmez. Geçerli olmayan sınıf eşyaları başka bir sınıfın modelini takmaz. Özel bir başlık takıldığında tüm stok başlık parçaları maskelenir, çıkarılınca gerçek başlık durumuna geri dönülür. Özel zırh takıldığında eski gövde katmanları altta iki kez çizilmez. Bir yuvanın asıl GLB parçası yoksa mevcut sınıfın başlangıç giysisi görünür; sahte eşya gösterilmez. Mevcut ikon kataloğu, karakter kayıtları ve parti alanları değiştirilmedi.

[Divinity: Original Sin 2 mağaza sayfası](https://store.steampowered.com/app/435150/Divinity_Original_Sin_2__Definitive_Edition/) genel parti ekipmanı referansıdır; görünüm davranışı o oyunun iç uygulamasına dayandırılmadı.

`node ops/cloudflare/account/gear-slot-visuals-checks.mjs`: exact yuva ve sınıf, Blender numaralı alt düğümler, uzaktaki karakter ve gemi için geriye uyumlu görünüm özeti. Yerel Chromium/SwiftShader'da gerçek Şövalye ve Cadı GLB'leri, Lv10 zırh ve Lv100 başlık, gerçek takma işlevi, çıkartma, ayırt edilen ikon ve çok parçalı başlık provası. GLB yanıtına 550 ms eklenen ayrıca özel başlık bindirme/gizleme ve eski görünüme dönüş testi var. Fiziksel cihaz/FPS kanıtı değildir. Oyun kaydı, eşya istatistikleri ya da Opus model dosyaları değiştirilmedi.

Geri alma: `patchGearSlotVisuals031` modülünü ve çağrısını kaldır.
