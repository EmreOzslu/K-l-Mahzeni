# P032 · Demirci fiyat onayı ve birlikte işlenen eşya/ücret

Demircinin mevcut üretim sayfasındaki ilk basış malzeme ve fiyatı gösterir; ikinci basışta yeniden doğrular. Taslak, aynı karakter/yuva/alan, eşya için seçilen gerçek slot ve düzeyin güncel maliyetine bağlıdır. Fiyat değişirse yeni onay alınır, çanta doluysa veya kaynak yoksa üretim olmaz. Geçerli eşya oluşmadan altın ve malzeme düşmez. Geçersiz ya da hata veren üretimde hiçbir ücret alınmaz. Mevcut bulut kaydıyla aynı anlık taslakta eşya, altın ve malzemeler birlikte tutulur; arayüz üretim ile bulut onayını eşitlemez.

[Minecraft Dungeons resmî sayfası](https://www.minecraft.net/en-us/about-dungeons) kullanıcıya eşya kararını okunaklı sunmak için genel tür referansıdır; oran ve zanaat şeması buradan alınmadı.

`node ops/cloudflare/account/forge-quote-checks.mjs`: yetersiz para, dolu çanta, yanlış slot, üretim istisnası ve doğrulama yokken hiçbir mutasyon; doğru satırda iki veri tek işlemde değişir. Yerel Chromium/SwiftShader: gerçek Demirci kontrolü; fiyat değişince yeniden onay, yuva değişince ve altın yetersizse işlemsiz, yeni eşyayla tam doğru fiyat. Mevcut kayıt istemcisi + sahte sunucu HTTP 503'te bulut altınına/çantaya hiçbir şey yazmadı, yeniden bağlanınca eşya ve ücret aynı revizyonda kabul edildi. Gerçek oyuncu kayıtlarına ve sunucu şemasına dokunulmadı, cihaz FPS'i ölçülmedi.

Geri alma: `patchForgeQuote032` importu ve çağrısını kaldır.
İkinci sekme yeni revizyon yazınca ilk sekmenin eski talebi kabul edilmedi; sunucu altını ve çantası değişmedi, yalnız taslak saklandı.
