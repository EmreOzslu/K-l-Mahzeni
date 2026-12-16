# P026 · Dünya kademesi karşı hamleleri

Mevcut 24 kademenin can, hasar, ödül, tecrübe ve direnç eğrisi değiştirilmedi; temel saldırıda boss direnci tavanı %92. Yeni zorluk, rakibin hareket yönünden geliyor. V–XII arasında normal çeviriciler daha geniş açı alır. XIII–XXIV arasında buna, yakına girildiğinde normal okçuların mevcut geri-çekilme aralığındaki çapraz adımı eklenir. Duvar uygunsuzsa mevcut geri/yan kaçış çalışır. İki açılım da Kül Kuyusu'ndaki mevcut Kademe alanında gösterilir; yeni panel yok. Başlangıç kademeleri, özel odalar, elit/boss davranışları ve parti değişmez.

Referans: [Risk of Rain 2'nin resmî mağaza açıklaması](https://store.steampowered.com/app/632360/Risk_of_Rain_2/), zorluk artarken farklı düşmanlara hâkim olma ilkesi. O oyunun denge formülü veya saldırı akışı kullanılmadı.

`node ops/cloudflare/account/tier-tactics-checks.mjs`: 24 kademe ve geçersiz girdiler. Yerel Chromium/SwiftShader kontrollü örnek: 1/5/37. kat, Şövalye ve Cadı, 0/5/20 dahili kademe kimliği. Okçu ilk iki bantta ve simüle parti durumunda aynı çizgide geri çekildi; üst bantta çapraz adım attı, kapalı hücreyi geçmedi. Kurtların geniş yaklaşımı iki üst bantta eşitti. 1/5/37'de üst bant boss temel vuruş direnci sırasıyla %88/%88/%90,8. Tam karşılaşma öldürme/iyileşme süreleri ve gerçek cihaz kare süreleri bu kontrollü testle ölçülmüş sayılmaz.

Geri alma: `patchTierTactics026` importu ve çağrısı kaldırılır. Kayıt göçü, yeni ayar, yeni varlık ve ağ protokolü değişikliği yok.
