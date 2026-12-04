# V2 · Sonsuz Yapı (build derinliği ve oyun sonu)

**Neden ikinci:** Oyuncuyu aylarca tutan şey her seviyede yeni bir karar vermesidir. Bugün 48 yükseliş yolu, 8 sınıf, DI1–DI6 var; eksik olan "bir build'i inşa etme" katmanı: beceri taşı, mücevher, paragon, atlas. Bu paket ARPG'nin Diablo/PoE'yi ayıran omurgasıdır.

**Kapı:** Her madde kayıt göçü gerektirebilir (`MIG12`), önce eski kayıt açılışı test edilir. Denge değişikliği `tools/denge.py` ile ölçülür. Yeni sayısal sistemler hasar sayısını çarparak değil toplayarak ekler (aşırı büyüme riski).

**Paralellik:** {01, 02, 03} hızlı kazanç, birbirine bağlı değil · {04→05} · {06→07, 08} · {10, 11, 12} (`54_craft` sarmalaması, tek oturum) · {13} · {14→15} · {16, 17} (savaş) · {18} · {19, 20}. Çakışma noktası: 04, 05 ve 08 `05_items.js`'e dokunur.

**Boy:** S ≈ bir modül, birkaç saat · M ≈ yarım gün · L ≈ 1–2 gün · XL ≈ birçok oturum.

| Kod | Madde | Kabul ölçütü | Alan | Boy | Bağ | Kaynak |
|---|---|---|---|---|---|---|
| V2-01 | **Eşya özellik kademesi görünümü:** her özelliğin T1–T8 kademesi ve aralığı Alt ile görünür | Kart metninde kademe; hızlı kazanç | `05_items.js`, ipucu HTML | S | — | G36 |
| V2-02 | **Gelişmiş ganimet filtresi:** nadirlik + tür + özellik + ses + renk kuralları | Kural listesi, ekrandaki etiket sayısı düşer | `08_events.js`, `55_qol.js` | M | — | G37, C4 |
| V2-03 | **Lanetli eşya sonuç tablosu:** Vaal öncesi olası sonuçlar ve yüzdeler | Kullanmadan önce görünür | `54_craft.js` | S | — | G39, hata 5 |
| V2-04 | **Beceriye destek yuvası:** destek taşları eşyaya değil doğrudan beceriye (2–5 yuva) | Mevcut kayıtlar bozulmadan göç eder | `05_items.js`, `99zzz_di15e.js` | L | — | G21 |
| V2-05 | **Beceri dalı ve rün seçimi:** 2. ve 5. seviyede iki koldan biri, beceri başına 3 rün | Her beceri farklı oynanır; denge ölçümü geçer | `99zzz_di15e.js`, `07b_skills.js` | L | V2-04 | G16, I38 |
| V2-06 | **Mücevher yuvaları:** eşyalara 1–3 yuva, taş takılır | Yuva ve takma arayüzü, kayıt göçü | `05_items.js`, `54_craft.js` | L | — | I23 |
| V2-07 | **Efsanevi mücevherler:** oyun sonu hedefi, her biri bir beceriyi değiştirir | En az 12 mücevher, her biri belirgin etki | yeni modül | M | V2-06 | I24 |
| V2-08 | **Eşya güçlendirme +1…+10:** artan maliyet ve başarı oranı | Maliyet tablosu, başarısızlık güvenli | `54_craft.js` | M | — | I25 |
| V2-09 | **Tek özelliği seçerek yeniden yuvarlama arayüzü:** mevcut `reroll` (kilitsiz özelliği siler) üstüne | Kilitli özellikler kalır, seçilen yenilenir | `54_craft.js` | M | — | I27 (mevcutla karşılaştır) |
| V2-10 | **Tavlama:** eşyaya sınırlı deneme ile seçilebilir ek özellik, bitince kilitlenir | 5 denemeli akış, kullanıcı onayı | `54_craft.js` | M | V2-01 | G4 |
| V2-11 | **Ustalık (Masterwork):** 12 kademe, 4/8/12'de özellik %25 büyür | DI3 kalite aktarımıyla uyumlu | `99zzz_di15c.js` | M | V2-10 | G5 |
| V2-12 | **Güç Kodeksi:** efsanevi etki bir kez çıkınca koleksiyona girer, sonra her eşyaya basılır | DI5 öz ustalığıyla çakışmaz | `99zzz_di15e.js`, `99zzzzzz_zkdx19.js` | M | — | G3 |
| V2-13 | **Set bonusları 2/4/6 parça:** çantada eksik parça silueti | Set ipucu, bonus devreye girer | `54_craft.js` | M | — | I26 |
| V2-14 | **Paragon panoları:** seviye sonrası temalı kare panolar, canvas atlası | Seviye 100'den sonra sonsuz ilerleme, çizim ucuz | pasif ağaç modülü, yeni | L | — | G1, I43 |
| V2-15 | **Glif yuvaları:** panoya takılan, çevresini güçlendiren glifler | Glif seviye atlar | yeni | M | V2-14 | G2 |
| V2-16 | **Kombo kaynağı ve bitirici:** bazı beceriler yük üretir, bitiriciler harcar | 3 vuruş zinciri (R2) ile bağlı | `99zzzzzz_r2.js`, `66_combat3.js` | M | — | G27, I37 |
| V2-17 | **Sersemletme barı ve birikimli bozukluklar:** dolunca ezici darbe fırsatı; dondurma/elektrik/yanma eşiği | Düşmanda bar, eşik dolunca tam etki, tek durum sistemi | `07_combat.js`, `65_combat2.js` | M | — | G24, G25, G26, I35 |
| V2-18 | **Atlas pasif ağacı ve Waystone kulesi:** harita sıklığı, ödül, çevreye yayılan modifiyer | Atlas'ta ayrı ağaç, `WMODS` genişler | `99zzz_rk17.js`, `99zzz_end12.js` | L | — | G28, G29 |
| V2-19 | **Çukur tırmanışı:** süreli sınırsız kademe, masterwork malzemesi | Mevcut Zorluk Tırmanışı'nın devamı, ayrı mod açılmaz | `99zzz_di15f.js` | L | V2-11 | G8 |
| V2-20 | **Kâbus mühürleri ve patron çağırma:** normal zindan kâbus sürümüne döner; patron malzemeyle çağrılır | Hedefli ganimet tablosu, DI6 mühürleriyle tek sistem | `99zzz_di15f.js`, `57_bossroom.js` | L | V2-19 | G7, G10 |
