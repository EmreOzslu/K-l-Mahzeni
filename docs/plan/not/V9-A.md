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

**703 (stil)** · `body:has(…)` ve sonu `> *` olan `:has` kuralları, ekrandaki her yazı değişiminde bütün arayüzün stilini yeniden hesaplatıyordu (4× yavaş işlemcide kare başına 58–82 ms → 10 ms). `cekirdek/01_b_stil703.js` bunları yüklemede aynı öncelikli sınıfa çevirir; `tools/tests/stil703_web.py` iki kural kümesinin birebir aynı göründüğünü denetler. Yeni CSS'te `body:has()` yazılabilir, 703 çevirir; `X:has(…) > *` için X tek kimlik ya da sınıf olmalı. 68: pencere taraması gövde her değiştiğinde değil 100 ms'de bir.
**Kamera** · telefon yatay kadrajı %14 geride (`phoneWide499`, .85×1.14).

**704 (parça kırma)** · 760 bedenleri ayrı kabuklardan oluşur; `kabuk(K)` bunları bulur, parça kırılınca o kabuğun üçgenleri çizimden çıkar. Saldırırken vuruş silaha, boştayken öbür parçaya, arkadan ×2 yazılır. Kırılan parçanın hamlesi `e.d.pat` listesinden düşer (en az `slam` kalır). Seçkinlerde yalnız silah/boynuz. Çevrimiçi kapalı. `?c704=0`.
**705 (nişan)** · düşen patron parçası `P.ns705` içinde saklanır, üç yuva (baş, omuz, bel); görüntü kemiğe bağlı gerçek parça geometrisi. `?c705=0`.
**706 (akıcı çözünürlük)** · sahne aynı hedefin küçük köşesine çizilir, Catmull-Rom ile büyütülür; tuval yeniden kurulmaz. Üç yol: 138 hedefi, birleştirici, telefonda doğrudan çizim (hedef `isXRRenderTarget` + sRGB: tuvalle aynı program, derleme yok). Karar kart süresinden, yoksa kare aralığından; işlemci doluysa dokunmaz. `__km706()` · `?c706=0` · `?c706=.7` sabit ölçek. Noktalar için `cekirdek/01_c_nokta706.js`. Yazılım çizicide .7 ölçekte 960×540 kare 4,3 → 3,4 sn; **cihazda ölçülmedi**.
