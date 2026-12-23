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

**993 (sahne tasarrufu)** · bölgenin üst düzey grupları için uyku (24 kare kımıldamayan grup, 8 karede bir yoklanır) ve kamera dışı eleme (yalnız çizim süresince gizli; ışık, örneklenmiş ağ ve `frustumCulled=false` taşıyan grup hariç). Ekran dışı kasabalı 6 karede, uzaktaki görünür kasabalı telefonda 2 karede bir canlanır. `627` artık `DEG627.n` ile değişen matris sayar. Altın yazısında 99zz_econ11 ile 780 her karede birbirini eziyordu, takip kutusunda 14_more ile 115 aynısını yapıyordu: stil hesabı 9,6 → 3,9 ms. 4× yavaş işlemcide kasaba karesi 71 → 44 ms, 4. kat 52 → 42-46 ms. `?c993=0`, `__km993()`.
**706 netlik tabanı** · 69 (.55), 674 (.56) ve 706 (.62) birbirinden habersiz çarpılıyordu; bilgisayarda oran .35'e iniyor ve `km_t63` ile sonraki oturuma taşınıyordu. Ortak taban: telefon 1,9 · bilgisayar ,9; kart 12 sn yetişmezse ×.74. İşlemci sınırında çözünürlük basamağı atlanır. Zayıf telefon (486), LOW, pil modu eski sınırlarında. `SET.net706=false`.
**708 (mürekkep hattı)** · renkli kenar ışıkları (678 fildişi/kızıl, 628/772 mavi, 170, rim10, sarı/turuncu/kızıl kabuk) kalktı; yerine 1,1 piksellik %50 saydam koyu kabuk ve gövde kenarında koyulaşma. Karanlık gövdenin ışığı kaldırıldı. `?c708=0`, `__km708(güç, ışık)`. Kayıt: `tools/tests/sahne993_web.py [mob|pc] [kat]`. Hiçbiri gerçek cihazda ölçülmedi.

**Kasaba takılmaları (995 testi)** · tek karede yapılan işler bölündü: sınıf sesi üretimi (`SX2.uret/tik`, kare başına 1 ms; hazır olmayan ses o vuruşta çalmaz, sıraya girer), 914 gürültüsü, oyun sürerken dekor birleştirme (702 `tara`, kare başına 1,5 ms; bölgeye ilk giriş hâlâ tek seferde), vitray boyası (964, karede bir kemer). Kasabalı bedenleri yükleme kartında ve panel açıkken kurulur (754). Kalite kademesi ve 674 basamağı artık tuvali yeniden kurmaz: `sabit706()` doğruysa küçülmeyi 706 yapar, o tabana inince sıra efektlere gelir. perf kasaba: 16 ms üstü 2 → 0, en uzun oyun karesi 42 → 14 ms; 4× yavaş işlemcide en uzun 138 → 90, p95 72 → 51 ms. Gemi girişli yeni oyunda yükleme kartı açılmaz (754 `isle` koşmaz): oradaki kasabalılar eskisi gibi 0,35 sn'de bir kurulur. 89_perf10 ses çözme kuyruğu başka oturumda kilitli, dokunulmadı. Kayıt: `tools/tests/takilma995_web.py [mob|pc]`. Cihazda ölçülmedi.

**995 (kalibrasyon)** · 754'ün kart sonunda gerçek sahne çizilip `readPixels` ile kart süresi ölçülür; 10 basamaklı merdivende (69 kademesi, 706 ölçeği, `zor`) 60'ı payıyla (11,8 ms) tutan ilk basamak seçilir, hiçbiri tutmazsa 45 (17 ms, ekranın tam böleni varsa o). Sonuç `km_kal995`. `FGOV.lv` yazarken 31'in kapısı ilk düşüşü yutar: `kademe()` tavanı bir an gizler. 64'teki "Orta'ya geç" sorusu kaldırıldı. `?c995=0`, `?c995=1` (yazılımsal kartta zorla), `__km995()`. Test: `kalibrasyon995_web.py`.
**Kart yeni oyuncuda da** · gemi açılışının `resume`'u 297 kuyruğuna girer.
**754 derleme** · three r147 programı kurar kurmaz `getUniforms()` ile sürücüyü bekler; `derle()` iki aşama: başlat (liste boş döner), `COMPLETION_STATUS` bekle, bağla. Program sabitlenir (`usedTimes`+1), ShaderMaterial metni başına bir malzeme tutulur; oyunda yeni tür malzeme (`gecTik`) arka planda derlenir, o ana dek `material.visible=false`. `?c754p=0`. Test: `derleme995_web.py`.
**995_panel** · `PANEL995.oku` PBO+çit okuma (688, 992); `isit` portre ve panellerin ilk kuruluşu kart altında; tek oyunculuda panel açıkken donmuş dünya çizilmez. `?p995=0`, `__p995()`.
**810 taş kuyu** · 3+ `tas1`, 11+ `tas2`+`iz2`, 26+ `tas3`+`iz3`, 5+ kazınmış söz. Dokular hesapla üretildi. `preserve-3d` kalktı (sağ duvar sıralamada kayboluyordu).
**99zzz_tex12** · ağırlığı <.004 olan hücre okunmaz, sinüssüz karma: yazılımsal çizimde kat 3 / YÜKSEK 3940 → 2107 ms.

**754 ek** · arka plan derleyicisi kare başına en çok bir yeni program başlatır; kart açıkken bölge değişirse hazırlık yeni bölge için baştan yapılır (`isle`). `perf.py` kasabayı kart kapanmadan ölçtüğü için >16 ms sayısı kart altı hazırlığı da içerir; kart beklenince 0.
