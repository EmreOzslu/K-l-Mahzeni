# AshLayout · Kapalı web beta ortak panel dili

Onaylanan önizlemenin ortak görsel kuralları yüklü oyun panellerine bağlanır. Önizlemedeki isim, karakter kayıtları, puanlar ve dünya durumları kullanılmaz.

- Kül Kuyusu: mevcut dekor, konum, açık ve kilitli güzergâh, kademe şartları/etkileri, haftalık gerçek skorlar ve doğal iniş düğmesi korunur. Açık/kapalı sınıf kuralları değiştirilmez.
- Karakter oluşturma: eski sanat varlıkları ve sekiz sınıf kartı kalır; kaydırma, elverişli sınıflar, detay ve oluşturma akışı native kontroldür.
- Oyun panelleri: envanter, beceriler, ilerleme, ayarlar, görev panosu, demirci ve sosyal/parti kabuğu hizalanır. Özgün düğme ve veri bağları korunur; küçük yatay ekranda çift geri düğmesi yer kaplamaz. Kayıt yuvaları ve Brorest katmanı aynı renk/çerçeve dilini kullanır.
- Minimap, kombat düğmeleri ve oyun içi Brorest simgesinin koordinatlarına dokunulmaz. Açık demo ve Android bu beta yamasını almaz.

Bu modüller korumalı `ops/cloudflare/account/patch-game.mjs` zincirinin sonunda, mevcut AshRig’den sonra uygulanır. Geri almak için üç çağrıyı ve ilgili importları çıkarıp beta paketini normal işlemle yeniden derle. Kayıt taşıma veya ayar göçü yoktur. Fiziksel cihaz FPS ve gerçek iki oyuncu oturumu bu kapsamda doğrulanmadı.
