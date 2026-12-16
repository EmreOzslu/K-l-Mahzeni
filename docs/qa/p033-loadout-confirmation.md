# P033 · Donanım profili, kilit ve bulut taslağı

Dinlenme Taşı'ndaki mevcut profil önizlemesi gerçek eşya kimlikleriyle çözülür. Yüzükler iki ayrı konumdur; aynı eşya iki yuvaya yazılamaz. Var olan kilitli eşya yerinden oynatılmaz ve bir profil kilitli çanta eşyasını sessizce kuşanmaz. Dolu çanta, geçersiz profil veya vazgeçme eşya sayısı ya da kaynakları değiştirmez. Otomatik kuşanmanın kapalı varsayılanı ve kullanıcının daha önce seçtiği ayar korunur.

Kapalı webde profil, eski cihaz listesini başarı kanıtı saymak yerine doğru oyuncu ve yuvanın kanonik çalışma taslağını doğrular. Kabulden sonra profil bu oturumda görünür; bulut eşitlemesi bekleniyorsa onaylanmış sayılmaz. Zaten var olan sürüm karşılaştırması ve taslak depolaması değişmedi; kayıt göçü yok.

[Final Fantasy XIV resmî oyun kılavuzu](https://na.finalfantasyxiv.com/game_manual/dutysupport/) oyuncu hazırlığı ve seçimin açıkça ayrılması için tür referansıdır; slot/kayıt iç işleyişi bu kaynağa atfedilmez.

`node ops/cloudflare/account/loadout-confirmation-checks.mjs`. Yerel Chromium/SwiftShader: Şövalye ve Cadı, gerçek Dinlenme Taşı incelemesi, iptal, uygulama, dolu çanta, kilit ve kimlik çakışması. İki farklı yüzük doğru konumlara geçti ve çıkan yüzük tam bir kez çantada kaldı. Mevcut istemci + sahte sunucu 503 durumunda yalnız taslak tuttu; bağlantı geri gelince aynı revizyonda iki ekipman yuvası ve çanta eşleşti. Bu sonuç fiziksel cihaz FPS ölçümü değildir.

Geri alma: `patchLoadoutConfirmation033` çağrısını ve importunu kaldır.
