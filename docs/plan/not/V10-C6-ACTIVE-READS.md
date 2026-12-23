# DOT V10 C6 · Nesil doğrulamalı pazar okumaları

Taban `234883ce28b3760132f645b7f699b6a09e1fcb83`. Ayrı staging kaynak
paketidir; gerçek veritabanı, kullanıcı kaydı, bayrak, migration ve yayın yok.
Gerçek Worker hâlâ resolver bağlantısız ve varsayılan kapalıdır.

Tek SQLite SELECT ve mevcut primary D1 session üzerinde 1056/1057
`generation1057_active` görünümünde hesap, yuva, nesil ve hesaplanmış actor
birebir eşleştirilir. 1057 kurulum işareti ve gerekli 8 lifecycle/gate
trigger/view kontrolü yoksa 503; geçerli şema fakat aktif ilişki yoksa 403.
Yeni alias oluşturulmaz; save JSON, istemci altını/eşyası okunmaz.
`LEFT JOIN` sentinel ile yetkili boş cüzdan 0, boş liste [], sahip olunan
eşya yoksa 404 olarak korunur. Açık ilanlar escrow eşitliğine ek aktif
satıcıya bağlanır **ORDER/LIMIT'ten önce**; eski neslin değeri silinmez,
yeni nesle aktarılmaz. Liste yalnız önceden tanımlı sanitize preview,
eşya payload sadece aynı aktif sahibine. SQL snapshot sonunda silme
gerçekleşirse, okumanın bundan önceki geçerli snapshot sonucu dönmesi
normaldir; bir sonraki istek eski nesle erişemez.

HTTP yazma ve weekly sözleşmesi değişmedi. Gerçek grant/reward üreticisi
ve market eligibility hâlâ açık; kimlik alias alone yetki veya kazanım
kanıtı değildir. Test fixture resolver'ı sentetik uygunluk / ödül kullanır,
canlıda böyle bir resolver kurulmadı. Üretim D1 ve gerçek istemci/telefon
testi ayrı kalır.

## Yerel kanıt

`node --test ops/cloudflare/account/v10-c5-routes.test.mjs`: 7/7 gerçek
Request/Response ve SQLite. Mevcut 5 route testi gerçek 1056/1057 fixture
ile tümü geçer; 1057 yazma guard'ı yarışın 7 kaybeden alımına mevcut güvenli
503 döndürür (eski 1057'siz fixture 409 veriyordu), bir satın alma ve
makbuz/debit birebir. Yazma kodu değişmedi.

- İptal olmuş satıcının ucuz ilanı ve yalnız geçici DB'ye doğrudan yazılan
  bozuk/alias'sız satıcının daha ucuz ilanı, limit 1'den önce elenir.
- Silinmiş sahibin stale resolver'ı üç okumada 403; yeniden yaratılan
  neslin bakiye 0 / eski eşya 404 ve önceki bakiye aynen saklı.
- Alias'sız aktif kayıt reddedilir ve okuma alias üretmez; bağlanmayan/
  eksik şema veya gate 503. Başka hesaba nesil ilişkilendirme reddedilir.
- Ayrı SQLite WAL Worker bağlantılarında gerçek retire + 8 owner item
  okumaları yalnız tam yetkili snapshot veya 403. Ayrı retire + 8 liste
  okumaları yalnız önceki geçerli veya sonraki aktif satıcı, her zaman
  tek sanitize giriş. Silme sonrası kesin ret / yeni nesilde 404.
- Resolver gerçek ayrı connection üzerinde retire yaptıktan sonra eski
  context döndürse bile HTTP okuması 403 (read-side TOCTOU).
- Eski sahte altın/actor, sanitize preview, weekly formula-only, gerçek
  Firebase imzalı oturum ve default-off, eşzamanlı buy/retry/reserve
  regression'ları aynı.
