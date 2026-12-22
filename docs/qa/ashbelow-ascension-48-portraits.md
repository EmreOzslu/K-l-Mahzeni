# Ashbelow: yükseliş portreleri

- Kaynak kimlik: `YOLD18` / `yolP18`, 8 sınıf × (2 temel yükseliş + 4 ilahlık) = 48. Seçilebilir iki sınıf ve altı önizleme sınıfının kilitleri değişmez.
- Yenilenen dosyalar `assets/ui/paths/{sınıf}_{1…6}.webp`. Sekiz temel sınıfın onaylı `assets/intro/class-*.webp` çizimleri değişmez ve stil referansı olarak kullanıldı.
- Oyun içi yükseliş ağacı, seçim anı, Kodeks ve mevcut yol becerileri zaten aynı portre adresini kullanır; sürüm sorgusu eski önbelleği ayırır.
- HUD, envanter başlığı ve yuva kartı seçilmiş ilahlığı; yoksa seçilmiş yolu; yoksa temel sınıfı gösterir. Oyuncunun özel adı ve gerçek kayıt alanları değiştirilmez. Geçersiz/uyumsuz ilahlık temel yola döner; eksik yuva resmi temel portreye, ardından ambleme döner.
- Kontrol: Kül Şövalyesi masaüstü ve Fırtına Cadısı dokunmatik Chromium oturumu. Seviye 49 reddi, seviye 50 yol seçimi, yanlış ilahlık dalı reddi, seviye 100 doğru dal, yuva adı, oyuncu adı ve portre aynı oturumda denetlendi. Asset/kimlik eşleme 48/48. Fiziksel cihaz FPS ve APK bu paketin kapsamı değil.
