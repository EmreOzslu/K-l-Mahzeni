# DI50 · Diablo Immortal esinli 50 özellik (pay-to-win hariç)

Kaynak: Emre'nin listesi (3 Aralık 2026). Kod soneki: **15**, paket adı: **DI1…DI6**. Görev metinleri aşağıda; ana prompt en sonda. Bir paket verirken yalnız madde numaralarını söylemek yeter (ör. "DI1: #7 #14 #17 #20 #44").

**Önce:** `docs/PLAN.md` 🔴 FPS işi. O bitmeden hiçbir DI paketi başlamaz.

## Paket sırası (önerilen)

| Paket | Maddeler | Neden bu sıra | FPS riski |
|---|---|---|---|
| (FPS işi) | #49 | `FGOV` (`69_fps.js`) zaten var: EMA, 52 altı kademe düşürme, 55 üstü histerezisli geri açma. Yeni özellik değil; en düşük kademede neden 60 tutulamadığı ölçülecek | — |
| DI1 · Hızlı yaşam kalitesi | #7 #14 #17 #20 #44 | Saf mantık ve UI; oyuncu her dakika hisseder | düşük |
| DI2 · Savaş akışı | #2 #3 #8 #9 #10 | Dövüş hissi; K11 (dodge, combo) ile birlikte | düşük–orta |
| DI3 · Build derinliği | #11 #12 #15 #16 #19 | Eşya motoru (`05_items`, `54_craft`) aynı yerde | düşük |
| DI4 · Kısa oturum döngüsü | #25 #28 #29 #30 #41 #43 | Günlük hedef, Kodex, yön bulma | düşük–orta |
| DI5 · Beceri ve öz | #1 #4 #5 #6 #13 #18 | Beceri görseli büyüyor; dikkatli ölçüm | orta |
| DI6 · İçerik ve uzun ömür | #21 #22 #24 #26 #42 #45 #48 #50 | Yarık, bestiyer, müzik, sezon | orta |
| Bekliyor (K8 sonrası) | #23 #27 #31–#40 #46 | Online sağlamlık (K8) bitmeden olmaz; #23 açık dünyaya (K10), #27 çok fazlı patrona bağlı | — |
| Bekliyor (art) | #47 | Transmog model/doku ister; art işi bekletiliyor | — |

## Durum (uygulandı · gerçek cihazda ölçülmedi)

Her paket tek modül; denge değerleri modülün başındaki sabit nesnesinde (`DI15`, `DI15B`…`DI15F`). Perf kapısı (tools/perf.py) her gönderimde geçti; rakamlar headless ölçüm, gerçek cihazda ölçülmedi.

| Paket | Modül | Commit | Not |
|---|---|---|---|
| DI1 | `99zzz_di15.js` | `5c8d92a` | #7 düşük canda tek titreşim + iksir dolum çizgisi (dolum kuralı 07_combat'taki gibi) · #14 toplu söküm tek özet/tek ses, kilitli ve ▲ yükseltmeler korunur · #17 3,5 birim otomatik toplama (SET.pick kuralı), çanta dolu uyarısı · #20 yerdeki etikette ▲ · #44 ölüm ekranında en çok 2 öneri |
| DI2 | `99zzz_di15b.js` | `7f0148c` | #2 seri 15/30/60 kademesi (hız +%4/7/10, öldürme XP'si +%10/20/30, bozulunca bonus; seri süresi mevcut 3,2 sn korundu) · #3 elit/patron %50'de küre; DI küreleri 12 sn, yerde en çok 16 küre (şifa mevcut %22) · #8 ağır silah/mızrak vuruşu 5 sn kırılganlık +%20 (düşman başına 4 sn ara), mor hasar sayısı · #9 toparlanmanın son %40'ında hareket kolu = iptal; kalan süre dolmadan yeni beceri yok (saldırı hızı açığı yok) · #10 patron > elit > çağırıcı > menzilli öncelik + hedef halkası, elle nişanda kapalı |
| DI3 | `99zzz_di15c.js` | `8c06269` | #11 oyunda +N yükseltme yok → karşılığı **Kalite %** aktarımı (onay penceresi) · #12 set sistemi zaten var (4 tema, 2/3 parça) → kartta "kuşanılı N/3" eklendi; 5 temalı 2/4/6 yeni set **yapılmadı** (mevcut setlerle çakışır) · #15 4 aile, bir eşyada aynı aileden 3 özellik = aile puanı (en çok 4) · #16 Cephanelik 4 yuva (kuşanım + beceri dizilimi; pasif ağaç ve mücevher **kaydedilmez**, puan iadesi gerektirir) · #19 "tılsım" oyunda tüketilir → beceri yuvaları **kolyelerde** (nadir+) |
| DI4 | `99zzz_di15d.js` | `6d248e8` | #25 günlük görevler zaten var (3 görev) → hepsi bitince Kodex'te pano ödülü · #28 Lanetli Sandık zaten var → Bronz/Gümüş/Altın kademe + Altın bonusu (kalan düşmanlar temizlenmez, savaş sürer) · #29 yön çipine dokununca 15 sn ışık izi (otomatik yürüme **yok**) · #30 patron sonrası "Kasabaya Dön / Katı Tekrarla" (tek oyunculu; partide `rcAsk` oylaması K8 sonrası) · #41 Kodex paneli (Çanta → Kodex) · #43 ayak çevresinde ok + metre, 6 m'de söner |
| DI5 | `99zzz_di15e.js` | `b0128d7` | #1 Kül Öfkesi: temel saldırıyla dolar, dolu iken temel saldırı 8 sn süper form (+%20 hasar, +%20 saldırı hızı, aura halkası; **karakter ölçeği değişmez**) · #4 **zaten var** (60_final AIMO sürükle-nişan + iptal) · #5 **zaten var** (Efsun Masası → Öz Aktarma) · #6 rütbe kullanım sayısıyla (150/600/1800), +%3 hasar/rütbe, dökümde halka (ölçek, parçacık değil) · #13 6 tetik mücevheri, 3 yuva, Mücevher Tozu ile 5 seviye (12 yerine 6) · #18 öz ustalığı 1→4 |
| DI6 | `99zzz_di15f.js` | `2ce7582` | #21 3 mühür (Kodex'ten; ortak havuz K8 sonrası; "3 dk çubuk → patron" yerine patron ganimetine ek şans) · #22 Zorluk Tırmanışı 10 dk, haftalık seed, yerel ilk 5, rekorla +%1/5 kat (en çok %6); Firebase tablosu **yok** · #24 Gizli İn aynı katta oda etkinliği (ayrı 2 katlı zindan ve mini harita ikonu **yok**) · #26 Bestiyer (öz otomatik sayılır; kasaba sunağı **yok**) · #42 kasaba/NPC yakınlaşması (arena geri çekilmesi mevcut) · #45 **zaten var** (66_combat3 + 59b) · #48 Dinlenmiş Kül (8 sa+ ara: 20 dk +%50, 3 gün+: +%100); "geride kalana" sezon haftası kısmı **yok** · #50 Kodex Yolculuğu 40 kademe, Hepsini Al; Firebase senkronu **yok** |
| Bekliyor | — | — | #23 #27 #31–#40 #46: online sağlamlık (K8) bekleniyor · #47: art bekleniyor |

## Düzeltmeler (maddelere eklenen kurallar)

- **#1:** Süper formda karakter ölçeği en çok %15 büyür; daha fazlası kamera ve çarpışmayı bozar.
- **#3, #21:** Parti üyesi ve ortak mühür kısmı K8 sonrasına; şimdilik tek oyunculu kısım yapılır.
- **#6:** Görsel büyüme partikül **sayısıyla** değil, havuzlu sprite ölçeği ve halka çapıyla yapılır (maddede yazıyor, kural olarak sabitlendi).
- **#22:** Liderlik tablosu önce yerel; Firebase'e yazma `docs/FIRESTORE_RULES.md` kuralları ve hile kontrolü olmadan açılmaz.
- **#33:** Ödünç zula eşya kopyalama açığı yaratabilir; K8'de sunucu tarafı doğrulamayla ele alınır.
- **#36:** 20 Hz arena paketi ağ bütçesi ölçülmeden açılmaz.
- **#49:** Yeni anahtar eklenmez; mevcut `FGOV` ve pil ayarı (`SET.bat`) kullanılır.

## Ana prompt (20 cümle; her pakette aynı, yalnız madde numaraları değişir)

> 1. `docs/AGENT_QUICK.md` dosyasını oku, ardından `docs/FIKIR_DI50.md` içinden yalnız bu pakete verilen maddeleri uygula (örn. `#7 #14 #17 #20 #44`); diğer maddelere dokunma.
> 2. Başlamadan `docs/PLAN.md` içindeki 🔴 FPS bölümüne bak; o iş kapanmadıysa ya da bu paket kare süresini artırıyorsa dur ve bana bildir.
> 3. Her madde için ilgili kancayı `python3 tools/kx.py d <fonksiyon>` ve `kx.py g '<desen>'` ile bul; dosyaların tamamını okuma.
> 4. Mevcut fonksiyonları ezme; `{const _x=fn;fn=function(){…;return _x.apply(this,arguments)}}` kalıbıyla sarmala ve yeni globallere `15` soneki ver (önce `kx.py g '\bAD15\b'` ile çakışmayı kontrol et).
> 5. Paketin bütün kodunu tek bir yeni modülde topla (`src/js/99zzz_di15.js`, sonraki paketler `99zzz_di15b.js`…), böylece derleme sırası ve sarmalama zinciri öngörülebilir kalsın.
> 6. Her karede çalışan iş `XTICK.push` ile eklenir, ama ağır kısımlar zaman dilimlenir: tarama ve hedef seçimi 200 ms'de bir, UI sayaçları yalnız değer değişince.
> 7. Kare içinde `new THREE.*`, yeni dizi, closure ve string birleştirme yok; mesh, materyal ve vektörler açılışta havuzlanır ve `visible=false` ile bekletilir.
> 8. DOM'a yalnız değer değiştiğinde yaz; `innerHTML` yerine önbellekteki düğümün `textContent`'ini güncelle.
> 9. Yeni görseller mevcut `addFx`, `decal13`, `spr13` ve `FX13.max` tavanını kullanır; yeni dinamik ışık, yeni post-process geçişi ve piksel başına 2'den fazla doku okuması yok.
> 10. Her pahalı görsel `FGOV.lv` kademesine bağlanır: `lv>=2`'de yarıya iner, `lv>=3`'te kapanır.
> 11. Kalıcı veri `PERSIST.push('alan15')` ile eklenir; eski kayıtlar için `MIG12` göçüne varsayılan değer yazılır, alan yoksa oyun çökmez.
> 12. Online'a dokunan kod (`12_net`, `12b_room`, `12c_party`, `18_km2`) yalnız oda sahibi yetkisiyle karar verir; harita üretimi `seeded()` içinde kalır ve misafir aynı seed'den aynı sonucu alır.
> 13. Arayüz mevcut `modal`, `msg`, `banner`, `ntfMid10` kancalarını ve Cinzel/altın tasarım dilini kullanır; mobil HUD'da yeni öğe başka bir öğeyle üst üste binmez.
> 14. Her yeni düğme kumandada (D-Pad, L1/R1, X/B) ve dokunmatikte çalışır; `pointerType==='touch'` ayrımı masaüstü ve kumanda girdisini bozmaz.
> 15. Bütün denge değerleri (oranlar, süreler, eşikler) tek bir `DI15` sabit nesnesinde toplanır ki tek yerden ayarlanabilsin.
> 16. Her madde bitince `python3 tools/build.py --check` ve `python3 tools/hooks.py` çalıştır; silinen sarmalayıcı ya da yinelenen `const/let` varsa düzelt.
> 17. Paketin sonunda `python3 tools/perf.py` (kale + zindan) çalıştır; çizim çağrısı ya da JS süresi önceki ölçümden kötüyse sorunlu maddeyi kapat ve raporla.
> 18. Playwright'ta `window.__ev` ile her maddenin en az bir kez tetiklendiğini doğrula; ekran görüntüsünü yalnız görsel maddelerde, ölçek 1 ile al.
> 19. Bitirince `tools/ship.sh "DI1: …" --perf` ile gönder ve `docs/PLAN.md` ile bu dosyadaki paket satırını commit kimliğiyle güncelle.
> 20. Dönüş raporu kısa ve Türkçe olsun: yapılanlar, kapatılanlar, perf sonucu ve gerçek cihazda ölçülmediyse bunu açıkça yazan bir not.

## Maddeler

### A · Savaş hissi, kombo, beceri akışı
1. **Nihai Beceri (Ultimate) Şarjı:** Temel saldırılarla dolan, %100 olduğunda mobil ve klasik HUD'daki temel saldırı butonunu parlatan bir `ULT15` şarj sayacı (sahne içi çalışma durumu, PERSIST değil). Basınca 8 sn sınıf bazlı süper form; ölçek, silah aurası ve saldırı hızı `99zzz_v12` ve `99_vfx10` sarmalanarak güçlenir. Süre bitince sayaç sıfırlanır, havuzlu aura mesh'i gizlenir.
2. **Öldürme Serisi Çarpanı:** 4 sn içinde her yeni öldürmeyle artan, sağ üstte sade sayaçlı `STREAK15`. 15/30/60 eşiklerinde hareket hızı ve XP çarpanı artar; seri bozulunca bonus XP tek seferde verilip kısa bildirimle kapanır. Sayaç XTICK'te hafif, DOM'a yalnız sayı değişince yazılır.
3. **Savaş İçi Can Küreleri:** Elit %50'ye inince ve ölünce 12 sn kalan havuzlu küreler (`GLOBE_POOL15`, en çok 16). 2,2 birim yakında küre yumuşak çekimle karaktere süzülür, %18 can ve kısa şifa sesi. Geometri açılışta bir kez kurulur, pasifler `visible=false`.
4. **Sürükle-Bırak Beceri Nişanı:** Dokunmatikte alan becerisine basılı tutup kaydırınca zeminde gösterge çizen `AIM15`, `79_input` üzerine sarmalanır. Butonun üstündeki "İptal (X)" alanına sürüklenirse mana harcamadan iptal; normal bırakışta işaretli noktaya ateşlenir. Yalnız `pointerType==='touch'`; masaüstü ve sağ çubuk bozulmaz.
5. **Beceri Özü Aktarımı:** Efsanevi eşyadaki beceri değiştirici etkiyi kalıcı `P.ess15` koleksiyonuna çıkarıp başka efsanevi eşyaya aktarma. Kasabada Okültist paneline "Öz Çıkar / Aktar" sekmesi; statlar korunur, yalnız mekanik değişir. `54_craft` ve `05_items` sarmalanır, aktarılan öz kartta ikonla görünür.
6. **Beceri Rütbesi ve Görsel Büyüme:** Beceri seviyesiyle mermi sayısı, alan yarıçapı ve VFX yoğunluğu kademeli büyür (`99_vfx10` sarmalaması). Her 5 seviyede görsel kademe (Tier 1→3) ile renk doygunluğu ve ölçek artar. Partikül sayısı değil, havuzlu sprite ölçeği ve halka çapı büyür.
7. **Akıllı İksir Uyarısı ve Hızlı Doldurma:** Can %30 altına inince can küresinde yumuşak nabız, kumanda titreşimi açıksa tek darbe. Her 10 normal ya da 1 elit öldürme boş iksir yükünü doldurur, simgede küçük dolum halkası. Sert kırmızı ekran kenarı yok; uyarı can küresinde kalır.
8. **Zırh Kırma ve Kırılganlık:** Ağır silah, mızrak ve bazı beceriler 5 sn `vuln15` (alınan hasar +%25) uygular. Aktifken can barında ince çatlak/mor-altın çerçeve, hasar sayıları farklı renk. Düşman başına tek sayaç, `99zzz_perf12` hasar sayılarına bağlanır.
9. **Animasyon İptali:** Darbe anı geçtikten sonraki toparlanma fazında takla veya hareketle animasyon anında kesilir. Pencere `90_flow10` girdi tamponu ve `91_rig10` harmanlamasına bağlanır. İptal yalnız darbe hesaplandıktan sonra açılır (sonsuz saldırı hızı açığı olmasın).
10. **Akıllı Elit/Patron Hedef Kilidi:** Otomatik nişanda öncelik canı azalmış elit, büyücü ve patrona veren ağırlıklı seçici (`pickTarget15`). Hedefin ayağında ince dönen halka, hedef değişince yumuşak geçiş. Manuel yön verilirse otomatik öncelik anında devre dışı.

### B · Eşya, üretim, build derinliği
11. **Ücretsiz Seviye Aktarımı:** Yuvadaki eşyayı (örn. +8) yenisiyle değiştirince yükseltmeyi kayıpsız aktaran onay penceresi; `05_items` kuşanma sarmalanır. "Aktar" denince eski +0, yeni +8. Erken oyunda yükseltmekten çekinilmez.
12. **Yeşil Set Eşyaları (2/4/6):** Yüzük, kolye, kemer, eldiven, çizme için 5 tema (`SET15`: Kül Muhafızı, Ayna Dansı, Kan Yemini, Fırtına Adımı, Kök Zırhı). 2/4/6 parçada oynanışı değiştiren bonuslar `05_items` stat hesabına sarmalanır. Kartta kuşanılı parça sayısı (2/6) ve aktif bonuslar renkle ayrılır.
13. **Efsanevi Mücevherler:** Patron ve yarıktan düşen, 6 yuvaya takılan, yalnız oynayarak yükselen 12 mücevher (`LGEM15`). Her biri stat değil tetikleyici verir (6 sn'de yıldırım zinciri, taklada zehir bulutu, kritikte kalkan); PERSIST'e kaydedilir. Takma/çıkarma ücretsiz, yükseltme yalnız Mücevher Tozu ile.
14. **Tek Tıkla Toplu Hurda:** Demircide "Tüm Beyazları / Mavileri / Sarıları Sök"; kilitli eşyalar atlanır. Tek karede toplanıp tek özet bildirimi (+24 Demir, +8 Ruh Tozu) ve örs sesi. Kumandada tek kısayolla seçili grup sökülür.
15. **Yeniden Dövme Aile Bonusları:** Dövme özellikleri 4 aileye (Vahşet, Bariyer, İntikam, Çeviklik) ayrılır; aynı aileden 3 özellik gizli aile bonusu açar. Ekranda aile kademesi (2/3) ve yeni/eski özellik yan yana kıyas. `54_craft`'a geriye dönük uyumlu, `MIG12` göçüyle.
16. **Cephanelik (Build Kaydı):** Ekipman, beceri dizilimi, pasif ağaç ve mücevherleri 4 yuvaya kaydeden `ARMORY15` (PERSIST). Yüklenince çanta/zuladaki eşyalar otomatik kuşanılır; eksik parça varsa uyarı. Farm ve patron buildi arasında saniyede geçiş.
17. **Akıllı Otomatik Toplama:** Ayarlarda "Otomatik Topla" (Normal/Büyülü/Nadir ayrı); altın, malzeme ve küre her zaman. 3,5 birim yakında çanta doluysa değilse otomatik alınır; çanta dolunca bir kez uyarı. Tarama 200 ms'de bir.
18. **Eşya Özü Ustalığı:** Aynı öz tekrar çıkarıldıkça ustalık 1→4 artar. Ustalıkla mekanik etki küçük ve dengeli güçlenir. Veri `P.essM15` sözlüğünde.
19. **Tılsım Beceri Yuvaları:** Tılsımlara aktif becerilere +%2…+%10 veren 1–3 rastgele yuva. Beğenilen satır küçük bedelle ana tılsıma aktarılır. `05_items` stat motoruna tek çarpan tablosuyla bağlanır.
20. **Akıllı Yükseltme Oku:** Kuşanılandan net güçlü eşyada sol üstte yeşil ▲. `cmpScore15` sınıfın ana niteliğine göre ağırlıklı puan hesaplar. Ok hem envanterde hem yerdeki ganimet etiketinde.

### C · Zindan, açık dünya, etkinlikler
21. **Kadim Yarık Mühürleri:** Yarığa girmeden 1–3 mühür takılır, küresel modifiyer eklenir ("Çifte Elit", "Ölenler Patlar", "Hızlı Cooldown"). Her mühür patron ödül şansını şeffaf artırır; 3 dk ilerleme çubuğu dolunca patron doğar. Partide mühürler ortak havuzda (K8 sonrası).
22. **Zorluk Yarığı Tırmanışı:** 10 dk sınırlı, kat kat zorlaşan, her 5 katta kalıcı bonus açan `CRIFT15`. En yüksek kat ve süre liderlik tablosuna (`72_account`), sınıf bazlı. Harita haftalık sabit seed ile.
23. **Bölge Dünya Etkinlikleri:** 15 dk'da bir rastgele diyarda mini etkinlik (Kül Arabası Eskortu, Lanetli Sunak Savunması, Kadim Hayalet Avı). Haritada ve sağ üstte geri sayım/yön; katılanlara nadir sandık. Tek oyunculuda yerel zamanlayıcı, partide oda sahibi (`12_net`) yayını.
24. **Gizli İnler:** Rastgele beliren, mini haritada mavi mağara ikonlu 2 katlı kısa zindanlar. 3 kısa hedef (20 düşman, 3 sunak, in patronu) bitince mücevher ve malzeme sandığı. Çıkış girilen noktaya geri bırakır.
25. **Günlük Ödül Panosu:** Her gün yenilenen, 2–3 dk'lık 4 görev. Sağdaki izleyicide ilerleme (18/30) anlık; 4'ü bitince tek tıkla altın + XP + malzeme. Durum tarih damgasıyla PERSIST'te.
26. **Canavar Özü ve Bestiyer:** Düşmanlardan düşen özden 10 tane birikince kasabadaki sunakta yeni yaratık sayfası (`99zzz_ic12`). Sayfa kısa hikâye, zayıf yön ve kalıcı küçük bonus (+%1) verir. 10/10'da sade bildirimle yönlendirme.
27. **Cehennemlik Patron Baskınları:** 1–4 kişilik arenada 3 fazlı 5 haftalık patron (`RAID15`). Yenilen patron kalıntısı kalıcı direnç ve baskın pasifi verir. Odaya tek tıkla giriş, koridor yok.
28. **Lanetli Sandıklar:** Koyu kızıl dumanlı sandık açılınca 30 sn dalga savunması. Kesilen düşman sayısı ödül kademesini (Bronz → Gümüş → Altın) yükseltir. Dalga mevcut havuzdan doğar, süre bitince kalanlar temizlenir.
29. **Işık İzi (Nav Trail):** Hedefe tıklanınca zeminde oyuncudan hedefe kıvrılan soluk altın/turkuaz iz (`99y_nav11` genişletmesi). Kasabada "Otomatik Yürü"; yön tuşuna basınca iptal. Yol `95_col10` çarpışma haritasıyla.
30. **Hızlı Tekrar ve Çıkış Portalı:** Patron ölünce "Kasabaya Dön" ve "Aynı Katı Tekrarla". Tekrarda 1 sn içinde yeni seed ile aynı zorlukta kat; partide `rcAsk` oylaması. Farm akışı kesilmez.

### D · Sosyal, parti, klan, rekabet (K8 sonrası)
31. **Parti Bulucu:** Hedef etiketli açık odalar listesi, tek tıkla katılım; oyuncu sayısı, ortalama seviye, etiket. `12b_room` MQTT listelemesi, sunucusuz. "Herkese Açık / Sadece Kodla" anahtarı.
32. **Parti Ortak Sandığı:** 4 kişilik tam parti bitirince ekstra "Kardeşlik Sandığı". Herkes kendi ganimetini görür; garantili ekstra mühür/malzeme ve +%20 efsanevi şansı.
33. **Savaş Grubu ve Ortak Ocak:** 4–8 kişilik grup; ortak Ocak bonusu (`99zzz_base11`) ve "Ödünç Zula". Eşya geçici ödünç alınır, sahibi geri alabilir. Haftalık ortak patron kozmetik sancak açar.
34. **Klan Kuleleri:** Haftalık klan hedefleri ve 3 kule bonusu (+%5 altın/XP/malzeme). Üye katkısı panelde çubukla; hafta sonu ödül sandığı. Firestore'da tek klan belgesi.
35. **Fraksiyon Rekabeti:** "Gölge Yeminliler" ve "Kale Muhafızları"; haftalık puan. Kazanan tarafın sancağı kasabada asılır, ünvan/çerçeve. Bireysel rütbe (Acemi → Lord) kozmetik açar.
36. **Asimetrik 1v3:** PvP arenasında (`18_km2`) bir oyuncu devleşmiş Kül Lordu, üç oyuncu avcı. `arenaResolve` 20 Hz senkron; süre içinde Lord düşerse avcılar kazanır. 3 dk'lık parti modu.
37. **2 Aşamalı Savaş Alanı:** Önce 2 heykel yıkılır, sonra Kül İdolü kaleye itilir. İdol yalnız yanında saldıran varken ilerler. Tek oyunculuda `ENEMY.pvpd` botlarıyla antrenman.
38. **Lidere Işınlanma:** Parti listesindeki portal ikonuyla 2 sn kanal sonrası liderin yanına. Hasar alınırsa iptal; lider patron odasındaysa giriş kapısına. `12c_party` üzerinden tek koordinat paketi.
39. **Zindan Sonu Özet ve Övgü:** 5 sn'lik kart: verilen/alınan hasar, iyileştirme, eğlenceli rozetler. Tek tıkla "Övgü"; profil çerçevesinde nişan. Tek tuşla kapanır.
40. **Hayalet Rekorlar:** Zorluk Yarığı'nda arkadaş/klan üyesine göre fark çubuğu (`GHOST15`, "-12 sn öndesin"). 3D hayalet yok, yalnız zaman damgalı ilerleme yüzdesi. Rekor kırılınca bildirim ve paylaşılabilir kart.

### E · Mobil/iPad UX, cila, uzun ömür
41. **Kodex (Tek İlerleme Merkezi):** Günlük görev, sezon, baskın, başarım ve bestiyer tek panelde. Her satırda tahmini süre, ödül ikonu ve "Git" düğmesi. Alınmamış ödülde Kodex simgesinde tek altın nokta.
42. **Dinamik Kamera Çerçeveleme:** Koridor, NPC konuşması ve patron arenasına göre kamera mesafesi yumuşak lerp ile ayarlanır. Arenada %15–20 geri çekilir; kasabada yakınlaşır. Kullanıcı zoom tercihine göreli ofset.
43. **Zemin Yön Oku ve Mesafe:** Hedef ekran dışındayken ayak çevresinde ince saydam ok ve metre sayacı (42m). 6 m kala ok söner.
44. **Akıllı Ölüm Ekranı:** Ölünce 2 satırlık öneri ("Ateş direncin düşük", "Silahın +2, demircide yükselt", "3 harcanmamış pasif puanın var"). "Kontrol Noktasında Doğ" ve "Kasabaya Dön". Yerel stat eşikleriyle, gecikmesiz.
45. **Dinamik Savaş Müziği:** `99zzz_snd12`'ye yoğunluğa göre seviye ve filtre geçişi. Keşifte ortam tonu, elit/patronda vurmalı katman 1,5 sn geçişle. iOS Safari AudioContext kurallarına (`92_fix10`) uyumlu.
46. **Hızlı Sinyal Çarkı:** Basılı tutunca 6 dilimli çark ("Beni Takip Et", "Patron Hazır", "Bekle/Çanta", "Teşekkürler", "Tehlike", "Ganimet"). Sinyal sohbete ve karakter üstünde 3 sn ikon olarak düşer. DualShock'ta R3 veya yön kombinasyonu, mobilde kaydırma.
47. **Kozmetik Gardırop:** Bulunan tüm görünümler kalıcı `P.wardrobe15`'te. Karakter ekranında "Görünüm" sekmesi; statları bozmadan model ve renk/doku varyantı (`99zzz_tex12`).
48. **Yakalama Bonusu:** Geride kalana +%50/+%100 XP. Dönüşte "Dinlenmiş Kül Bonusu" çubuğu ilk 20 dk. Son giriş damgası ve sezon haftasıyla yerel hesap.
49. **Akıllı Grafik Koruyucu:** (Büyük ölçüde mevcut: `FGOV`.) FPS 55 altına 3 sn'den uzun düşünce partikül ömrü, gölge sıklığı ve uzak dekor düşer; 10 sn stabil 60'ta histerezisle geri açılır. "Otomatik 60 FPS Koruma" anahtarı.
50. **Ücretsiz Sezon Yolculuğu:** Kül Yağmurları S1 (`s1/`) için Kodex puanlarıyla ilerleyen 40 kademe. Altın, mühür, malzeme, sancak, pelerin, binek görünümü; "Hepsini Al". Yerel PERSIST ve Firebase senkron.
