# P035 · İlk mavi/sarı eşya ve Demirciye kısa yol

İlk beş mahzende gerçekten çantaya giren, sınıfa uygun ilk mavi veya sarı parça üç bilgiyi mevcut çanta ayrıntısına ekler: hedef yuva ve eşya seviyesi, kuşanma/tanımlama kararı, üretim onayının ne yaptığı. Yeni açılır pencere yok; rehber kapatılabilir ve seçilen eşya elden çıktıysa eskiyi önermez.

Kasabada aynı rehber, Demirci'de doğrudan doğru yuvanın üretim **önizlemesine** gider. Tuş tıklaması, paneli kapatma veya tekrar açma eşya ve fiyatı değiştirmez; üretim için P032'nin kullanıcı onayı gerekir. Küçük ekranlarda mevcut gerçek üretim tuşu 44 px ve aksi takdirde görünmez olabileceği kaydırma sınırına yapışır. Çanta, loot ağırlıkları, hesap ve kayıt şeması değişmez.

[Minecraft Dungeons resmi sayfası](https://www.minecraft.net/en-us/about-dungeons) ekipmanın eyleme yakın anlatılması için tür referansıdır; arayüz/ganimet kopyalanmadı.

`node ops/cloudflare/account/forge-lesson-checks.mjs`: renk, sınıf ve geçerlilik. Yerel Chromium/SwiftShader: iki sınıfta gerçek eşya alma, çantada üç adım, Demirci önizlemesi, kapanıp yeniden açılması, rehberin kapatılması ve aynı altın/çanta adedi. Fiziksel cihaz kare süreleri veya tüm onboarding bu işte ölçülmedi.

Geri alma: `patchForgeLesson035` çağrısını ve modülünü kaldır.
