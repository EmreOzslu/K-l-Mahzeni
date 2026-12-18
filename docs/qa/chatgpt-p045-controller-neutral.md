# P045 — Kumandayı değiştirince takılı kalan giriş

Kumanda değişince önceki kumandanın yönü, nişanı ve basılı eylemleri taşınmaz.
Yeni kumanda normal dinlenme konumunu bir kez görür; sonraki basış oyuna
gider. Bu, zaten başlamış olan savaş eylemini geri almadan yapılır. Klavye
basışları ve devam eden dokunma ayrıdır. Titreşim tercihi değişmez.

[Diablo Immortal erişilebilirlik yazısı](https://news.blizzard.com/en-gb/article/23805083/making-a-game-for-everyonediablo-immortals-accessibility-features):
kontrol yöntemi değişirken aynı oyun deneyiminin sürmesi hedefi; burada
mevcut eşlemeler değil, cihazlar arası geçiş değişti.

Test komutu: `node ops/cloudflare/account/gamepad-neutral-checks.mjs`.
Kontrollü girdi 10 eşlemeyi aynı işleyiciye geçirir; bağlantı kopması,
nötr olmayan geri bağlantı ve farklı cihaz geçişini sınar. Fiziksel kumanda,
klavye ve telefon aynı anda donanım üzerinde denenmedi.
