# 60 öneri · 43b — Ekran dışındaki yakın saldırı için yönlü uyarı

Mahzen 1–5'te mevcut ekran kenarı işaretini üreten düşman saldırısına tek
kısa, konumsal ses eklendi. Uyarı yalnız oyuncuya değecek, görüş hattı açık
ve yakında tamamlanacak hazır saldırıda; ekranda görülen, duvar arkasındaki
veya yaklaşan ama hazırlığa başlamamış düşmanda çalmaz. Aynı saldırı tekrar
çalınmaz. Sessiz oynayan oyuncunun işareti aynen kalır.

Oyunun mevcut lisans kayıtlı `dg_ambush` bankası kullanıldı, yeni ses dosyası
yok. Yön kamera uzayında stereo; kulaklıksız ses yine uyarı verir, yönün
duyulması fiziksel ses çıkışına bağlıdır. Alarm için önce ortam/adım ve
gerekirse ganimet kanalına yer açılır. 0,32 saniye içinde yeni ganimet/ortam
sesleri düşük başlar; konuşma veya düşmanın kendi saldırı sesi kesilmez.
Ses kapalıyken, sekme gizliyken veya banka hazır değilken geriye dönük
çalma yapılmaz. Yapay ek efekt, hasar, hedef, kayıt, ayar ya da yeni panel yok.

Tasarım referansı: [Returnal ses ekibinin yönlü ses notları](https://blog.playstation.com/2021/05/10/ps5s-3d-audio-returnal-resident-evil-village-creators-detail-tempest-implementation/).
Ashbelow'un stereo çözümü bu platformun uzamsal ses teknolojisinin kopyası değildir.

Doğrulama: gerçek depo OGG bankası ve manifest hash eşleşmesiyle,
yerel 640×360 Chromium mobil emülasyonunda sessiz ok, sessizden sonra
bayat uyarı olmaması, ekran dışı bir defa stereo çalma, görünür ve duvar
arkası sessizliği geçti. Dolu kanal fixture'ında bir alt öncelikli kaynak
bırakıldı, konuşma işaretleri bırakılmadı; yeni ganimet kazancı 0,2100 →
0,0966, alarm sonrası normal 0,2100. Fiziksel dinleme, bütün ses
bankalarının birlikte yüklenmesi veya FPS doğrulanmadı. Geri alma yalnız
offscreen-audio-6043b.mjs ve korumalı derleyicideki çağrısı.
