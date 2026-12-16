# P025 · Mahzen 5 zafer ve dönüş noktası

- Eski: 5. kata yalnızca girmek, zafer olmadan 5. kat kontrol noktasını açıyordu.
- Yeni: İlk **solo** kat kontrol noktası, ayrı arenadaki gerçek Kat Lordu'nun doğrulanmış zaferinden sonra yazılır. Lord bulunmayan doğal varyantta yalnız aynı kata ait gerçek bekçinin açılmış sandığı geçerlidir. Oyuncunun daha önce açtığı noktalar, canavar ganimeti, isteğe bağlı ödül ve parti akışı korunur.
- Koridoru süpüren ağır uyarıda yana çık, dairede geri çekil ve açıkta tekrar vur. Bunlar mevcut iki uyarıya kısa metin ipucu; yeni pencere ya da ek zorunlu şart yok.
- Kazanma bildirimi yalnız bu oturumda açılmayı anlatır. Mevcut kayıt köprüsüne bekletmeden bir çalışma taslağı sunulur; sunucu onayı uydurulmaz. Sunucu hatasında var olan özel kurtarma taslağı korunur. Veri şeması veya hesap yetkisi değişmez.
- Referans: [Blizzard'ın resmî zindan brifi](https://news.blizzard.com/en-gb/article/24266321/midnight-season-1-mythic-now-available). Alınan tasarım ilkesi: bir mücadeleyi tamamlamak ile bir rotaya girmek ayrı ölçütler olmalı; bağlantı Ashbelow'un kendi Kat Lordu ve Kül Kuyusu üzerinden kuruluyor.
- Birim doğrulama: `node ops/cloudflare/account/checkpoint-five-checks.mjs`. Yayıma aday P024 tabanı `94831517724d278b6d2f5de99be929f1e5fe7fb5`. Yerel Chromium/SwiftShader, fiziksel cihaz değil. Ağ testi izole sahte sunucu ve gerçek istemci kayıt modülü kullanır; üretim kullanıcı kaydı değiştirilmez.
- Geri alma: `patch-game.mjs` içindeki `patchCheckpointFive025` çağrısını ve importunu kaldır. Veritabanı göçü veya geriye dönük kayıt silme yok.
