# V9-A · Kül ve Taç (gece paketi, 10 geliştirme)

| Modül | İş | Kapatma |
|---|---|---|
| 688–690 | kabartmalı yüzey, savaş pozları ve çanta sahnesi düzeltmeleri | modül başında |
| 691 | fener gölgesi (831 açıksa susar) | `?c691=0` |
| 692 | uçurum şehri: **çift katlar**; tek katlar 832'nin kor denizi | `?c692=0` |
| 693 | Derindeki, yalnız şehir katlarında | `?c693=0` |
| 694 | kumaş pelerin, nadirliğe göre işleme | `?c694=0` |
| 695 | silah ocağı: tür × nadirlik modelleri | `?c695=0` |
| 696 | Suret (Tanrı Çağrısı dolu, seviye 10+) | `?c696=0` |
| 697 | ıslak taş yansıması; kuyu yalnız 837 kapalıysa | `?c697=0` |
| 698 | canlı giriş ekranı, kendi çizicisi | `?c698=0` (`=2` gölgelendirici denetimi) |
| 699 | iki seçim penceresi üst üste binmez | – |
| 700 | `setInterval` işleri boyama sonrası kuyrukta, 1,5 ms bütçe | `?c700=0` |

**Tuzaklar** · `03_engine.js` içindeki `emit`/`smoke`/`update` metinleri web paketleyicisinin (`ops/cloudflare/account/patch-game.mjs`) çapasıdır; değiştirme, dışarıdan sar. Yayından önce `node ops/cloudflare/account/firebase-checks.mjs` ve `assemble.mjs` yerelde denenebilir. Gölgelendiricili ağda `material.color` yoktur (671 taraması bunu artık atlar).

**Düzeltilen eski hatalar** · renk listesi verilen parçacıklar NaN renkle siyah kare çiziyordu; panel zemin degradesi 67 px'lik yamaya sıkışıyordu (605 `background-size`); kasaba kuyusunun soluk iç duvarı.

**Sonradan** · 69: art arda 400+ ms kareler artık sayılır (kalite yöneticisi en ağır yükte kilitli kalıyordu). 902: yarım kalan şimşek perdesi ekranı grileştiriyordu. 804: kare başı `getClientRects` ~7 ms yakıyordu, yalnız süre dolunca sorulur. 702: birleştirme taraması yalnız sahne büyüyünce (`?c702=0`). Kare döngüsünde yerleşim ölçme.

**Kalan risk** · perf kasaba takılması yazılım çizicide 1–5 arası oynar (kapı ≤2); kalan sıçramada oyun JS'i ~12 ms, gerisi çizici beklemesi. Cihazda ölçülmedi. `kanca_gocu.py --kapi` 850'nin `enemyHitPlayer` sarmalayıcısı yüzünden kırmızı (30 > 29).
