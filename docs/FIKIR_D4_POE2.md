# Diablo 4 + Path of Exile 2 esinli fikirler (G1–G40) ve Claude'un 10 önerisi (C1–C10)

Kaynak: Emre'nin isteği (3 Aralık 2026). Pay-to-win yok. **Durum: BEKLİYOR**; 🔴 FPS işi (`docs/PLAN.md` §0) bitmeden yalnız C1, C2 ve C6 (HUD) başlar, çünkü bunlar FPS'e ve kararlılığa doğrudan yardım ediyor.

**Kodda var olanlar (yeni diye yazılmadı, derinleştirme olarak yazıldı):** Atlas + Harita Cihazı (`18_km2`), modifiyerli waystone (`05_items` `WMODS`), Yarık (`breach`), basit ganimet filtresi (`09_ui`), destek taşları ve kesimi, binek, yükseliş sınıfı (`P.asc`), zorluk kademeleri (Story → Apocalypse). DI1–DI6 ile yapılanlar (`docs/FIKIR_DI50.md`) de tekrar edilmedi.

Kod soneki önerisi: **16**. FPS: düşük / orta / yüksek tahmini risk.

## G · Diablo 4 esinli (G1–G20)

| # | Fikir | Ne yapar | FPS | Not |
|---|---|---|---|---|
| G1 | **Paragon panoları** | Maks seviyeden sonra pasif ağaca bağlı kare tabanlı panolar; her pano bir temaya (kan, kor, gölge, demir) ait | düşük | Pasif ağacın devamı; çizim canvas atlasında |
| G2 | **Glif yuvaları** | Paragon panosuna takılan, çevresindeki düğümleri güçlendiren ve seviye atlayan glifler | düşük | G1'e bağlı |
| G3 | **Güç Kodeksi (Aspect)** | Efsanevi etkiler bir kez çıkarılınca koleksiyona girer, sonra her eşyaya basılabilir | düşük | DI5 öz ustalığının üstüne kurulur, çakışmasın |
| G4 | **Tavlama (Tempering)** | Eşyaya sınırlı sayıda (örn. 5 deneme) seçilebilir ek özellik; deneme biterse eşya "kilitlenir" | düşük | `54_craft` sarmalaması |
| G5 | **Ustalık (Masterwork)** | 12 kademeli yükseltme; 4, 8, 12'de rastgele bir özellik %25 büyür | düşük | DI3 kalite aktarımıyla uyumlu olmalı |
| G6 | **Kül Seli (Helltide benzeri)** | Belirli saatlerde bir diyar kızıl kül fırtınasına girer; özel para birimi, kafes sandıkları, artan tehlike | orta | Görsel: tek renk tonu + mevcut partikül havuzu |
| G7 | **Kâbus Zindanı mühürleri** | Waystone'a benzer "mühür" ile normal zindan kâbus sürümüne döner (affix'ler, zaman ödülü) | düşük | Mevcut `WMODS` ve DI6 mühürleriyle tek sistem olmalı |
| G8 | **Çukur (The Pit) tırmanışı** | Sınırsız kademeli, süreli tek koşu; masterwork malzemesi düşürür | düşük | DI6 Zorluk Tırmanışı'nın devamı, ayrı mod açılmaz |
| G9 | **Cehennem Sürüleri (dalga modu)** | 5 dalgalı arena; dalgalar arası 3 seçenekli "anlaşma" (daha zor + daha çok ödül) | orta | Düşman tavanı ve havuz şart |
| G10 | **İn patronları (çağırma malzemesi)** | Patron tekrar oynanabilir; malzemeyle çağrılır, hedefli ganimet tablosu | düşük | Mevcut kat patronlarının tekrar sürümü |
| G11 | **Lilith Sunakları (koleksiyon)** | Haritaya gizlenmiş heykeller; bulunca kalıcı küçük stat, hesap geneli | düşük | Keşfi ödüllendirir, harita üretimi `seeded()` |
| G12 | **Şöhret (Renown) diyar ilerlemesi** | Diyar başına keşif, olay, sunak puanı; eşiklerde kalıcı iksir yükü, beceri puanı | düşük | Bestiyer (DI6) ile aynı panelde |
| G13 | **Kale ele geçirme (Stronghold)** | Düşman tutan küçük kale; temizlenince köy NPC'si ve kalıcı portal açılır | orta | Açık dünya K10'a bağlı |
| G14 | **Aşırı Güç (Overpower)** | Her N vuruşta bir, mevcut can + kalkan üzerinden ekstra hasar; büyük sayı ve tok ses | düşük | DI2 kırılganlıkla birlikte "kritik dışı tepe anı" |
| G15 | **Kaçış şarjları** | Takla 2 şarjlı; şarj dolumu HUD'da ince halka | düşük | R2 kusursuz kaçışla birleşik |
| G16 | **Beceri dalı yükseltmeleri** | Her beceri 2. ve 5. seviyede iki koldan birini seçer (örn. Ateş Topu: patlama / zincir) | düşük | DI5 beceri rütbesinin devamı |
| G17 | **Kaynak kimliği** | Sınıf başına farklı kaynak: öfke (vurdukça dolar), mana, enerji (zamanla), kan (canla ödeme) | düşük | Denge işi büyük |
| G18 | **Sezon mekaniği** | Her sezon tek yeni mekanik (örn. kan büyüsü pasifleri); sezon sonunda kalıcı karaktere aktarılır | düşük | S1 (`s1/`) altyapısını kullanır |
| G19 | **Dünya patronu (zamanlı)** | 2 saatte bir açık dünyada büyük patron; geri sayım ve harita işareti | yüksek | Büyük model + çok oyuncu; K10 sonrası |
| G20 | **Şehir dışı NPC kampları** | Yolda küçük tüccar/demirci kampı; zindan arasında kasabaya dönmeden tamir ve satış | düşük | Kısa oturum döngüsüne yardım eder |

## P · Path of Exile 2 esinli (G21–G40)

| # | Fikir | Ne yapar | FPS | Not |
|---|---|---|---|---|
| G21 | **Beceri taşına destek yuvası** | Destek taşları eşyaya değil doğrudan beceriye takılır (beceri başına 2–5 yuva) | düşük | Mevcut destek taşı sistemini yeniden düzenler; kayıt göçü (`MIG12`) şart |
| G22 | **Silah takımı değiştirme** | İki silah seti; her setin kendi pasif puan dağılımı var, tek tuşla geçiş | düşük | Kumandada tek tuş |
| G23 | **Ruh (Spirit) kaynağı** | Kalıcı aura ve minyonlar mana değil "ruh" rezerve eder | düşük | Denge; mevcut aura/minyon kodu taşınır |
| G24 | **Ağır sersemletme barı** | Düşmanda dolan sersemletme barı; dolunca uzun sersemleme ve "ezici darbe" fırsatı | düşük | `stun` mantığı zaten var; HUD çubuğu eklenir |
| G25 | **Zırh kırma ve birikimli bozukluklar** | Dondurma, elektrik ve yanma eşik ile birikir; eşik dolunca tam etki | düşük | DI2 kırılganlıkla tek durum sistemi |
| G26 | **Elektrik çarpması (Electrocute)** | Dolunca düşman 2 sn kilitlenir ve alınan hasar artar | düşük | G25'in parçası |
| G27 | **Kombo kaynakları** | Bazı beceriler "kombo yükü" üretir, bitirici beceriler harcar | düşük | 3 vuruş zinciriyle (R2) bağlı |
| G28 | **Atlas pasif ağacı** | Atlas'a ayrı pasif ağaç: belirli mekaniklerin sıklığı ve ödülü | düşük | Mevcut Atlas'ın derinleşmesi |
| G29 | **Waystone kademeleri ve kule** | Atlas'ta kuleye tablet takılır, çevresindeki haritalara modifiyer yayılır | düşük | `WMODS` genişlemesi |
| G30 | **Yarık (Breach) el yapımı ilerleme** | Yarık başına "yarık eli" toplanır, özel yarık patronu açar | orta | Mevcut `breach` mekaniğinin derinleşmesi |
| G31 | **Ritüel sunakları** | Sunakta düşmanlar tekrar doğar; yenilince haraç toplanır, haraçla ödül dükkânı | orta | Düşman havuzu tavanı şart |
| G32 | **Sefer (Expedition) patlatma** | Haritaya patlayıcı yerleştirilir, kalıntılar açığa çıkar, kalıntı tüccarı | orta | Decal ve havuzlu patlama |
| G33 | **Delirium sisi** | Sis içinde ilerledikçe düşman ve ödül artar, sis görünürlüğü azaltır | yüksek | Sis ucuz yapılmalı (CSS katmanı + kademe) |
| G34 | **Sekhema Sınavları (roguelite)** | Kat kat ilerlenen sınav; "onur" can yerine, her katta nimet/lanet seçimi | düşük | Yükseliş puanının ikinci kaynağı |
| G35 | **Kaos Sınavı** | Rastgele modifiyerli zamanlı sınav; yükseliş için alternatif yol | düşük | G34 ile tek arayüz |
| G36 | **Eşya affix kademesi görünümü** | Eşyada her özelliğin kademesi (T1…T8) ve aralığı Alt ile görünür | düşük | Kart metni; çok hızlı kazanım |
| G37 | **Gelişmiş ganimet filtresi** | Mevcut filtreye kural listesi: nadirlik + tür + özellik + ses + renk | düşük | Ekrandaki etiket sayısını düşürür, FPS'e de yarar |
| G38 | **Kalıcı dünya tüccarı (tek bakış)** | Satıcıda ne arandığını yaz, uygun eşyalar vurgulansın | düşük | Arama kutusu (P15) ile tek bileşen |
| G39 | **Lanetli eşya (Corrupt) sonuç tablosu** | Vaal kullanınca olası sonuçlar ve yüzdeleri önceden görünür | düşük | Hata 5 (orb ipucu) ile birlikte |
| G40 | **Ölüm hasar dökümü** | Ölünce son 5 sn'de alınan hasar türleri ve kaynakları listelenir | düşük | DI1 akıllı ölüm ekranına eklenir |

## C · Claude'un 10 önerisi (C1–C10)

| # | Öneri | Neden önemli | Öncelik |
|---|---|---|---|
| C1 | **XTICK profil modu (gerçek cihazda)** | 192 her-kare kancası var. Geliştirici ortamında `python3 tools/perf.py -v` bunu zaten ölçüyor (yazılım çizicide). Eksik olan: `?perf=1` ile aynı dökümü Emre'nin Chrome'unda, oyun içinde gösteren mod; 15 FPS'in kaynağını gerçek donanımda bulur | 🔴 FPS işiyle birlikte |
| C2 | **Sarmalayıcı derinliği raporu** | Sıcak fonksiyonlar (`dealHit`, `killEnemy`, `spawnProj`) onlarca kez sarmalanmış olabilir. `tools/hooks.py` çıktısından derinlik > 8 olanları listeleyip birleştirme adayı yap | 🔴 FPS işiyle birlikte |
| C3 | **İlk açılışta 5 sn cihaz testi** | Kısa bir sahne ölçümüyle LOW/MID/HIGH başlangıç kalitesini seç. Düşük cihaz ilk dakikada takılmaz | FPS sonrası |
| C4 | **Etiket havuzu ve sınırı** | Yerdeki ganimet ve hasar sayısı etiketleri DOM düğümüyse havuzla, ekranda en çok N etiket; fazlası filtreyle gizlenir | FPS sonrası |
| C5 | **Kayıt bütünlüğü kontrolü** | Kayıtta sürüm + sağlama toplamı; bozuk kayıt yüklenmeden önce yedekten (R1'deki 3 dönen yedek) önerilir | K8 ile |
| C6 | ✅ `0582dce` (çözücü sürümü) **HUD yerleşim motoru** | HUD öğeleri sabit piksel yerine bölgelere (üst sol, üst sağ, alt orta…) kaydolur, çakışmayı motor çözer. Güvenli alan (çentik) ve klavye/kumanda farkını tek yerde yönetir | Şimdi (H15) |
| C7 | ✅ `0582dce` `tools/hud.py` **Otomatik HUD çakışma testi** | Playwright ile 5 ekran boyutunda HUD dikdörtgenlerinin kesişimini ölç; çakışma varsa `ship.sh` uyarsın | Şimdi (H15) |
| C8 | **Efekt yoğunluğu ve sarsıntı ayarı** | Ekran sarsıntısı, vuruş flaşı ve partikül yoğunluğu için 3 kademeli kaydırıcı. Erişilebilirlik ve FPS'e yardım | FPS sonrası |
| C9 | **İlk 5 dakika akışı** | Yeni oyuncu için kısa yönlendirme: hareket, saldırı, takla, iksir, ilk eşya. Her adım bir kez, atlanabilir | Paket 2 ile |
| C10 | **Oturum sonu özet kartı** | Çıkışta "bugün kazandıkların" kartı: altın, eşya, ilerleme, yarın için 1 hedef. Kısa oturumu tatmin edici bitirir | Paket 2 ile |

## Önerilen sıra

1. **Şimdi:** C1 + C2 (🔴 FPS ölçümü), C6 + C7 (HUD kararlılığı, `docs/PLAN.md` H15).
2. **FPS bittikten sonra:** G36 G37 G39 G40 (hızlı, düşük risk), C3 C4 C8.
3. **Sonra:** G21–G27 (dövüş derinliği), G1–G5 (build derinliği), G28–G35 (endgame).
4. **K10 sonrası:** G13 G19 (açık dünya).
