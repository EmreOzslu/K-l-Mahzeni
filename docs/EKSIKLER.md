# EKSİKLER · Tespit edilen 50 eksik

Bu belge, Alfa 1.0.6 itibarıyla kod tabanında ve oyun deneyiminde tespit edilen 50 eksiği ayrıntılı anlatır.
Her madde aynı düzende yazıldı: **Durum** (bugün ne var), **Neden önemli**, **Kök neden**, **Çözüm** (uygulanabilir adımlar), **Risk ve dikkat**, **Kabul** (bittiğini nasıl anlarız).
Öncelikli iş sırası için `docs/YAPILACAKLAR.md`, mimari kurallar için `docs/HANDOFF.md`, dosya haritası için `docs/MODULES.md` kullanılır.
Öncelik: **P0** oyunun algısını doğrudan bozan, **P1** yakın vadede büyük kazanç, **P2** orta vade, **P3** uzun vade.

| # | Başlık | Öncelik | Alan |
|---|---|---|---|
| 1 | Sarmalama zincirinin görünmezliği | P1 | Mimari |
| 2 | Aynı işi yapan çakışan katmanlar | P1 | Mimari |
| 3 | style.css katman savaşı | P2 | Mimari |
| 4 | Otomatik test kapsamı | P1 | Kalite |
| 5 | Cihazdaki hataları görememek | P1 | Kalite |
| 6 | Kayıt şeması sürümü ve göç | P1 | Veri |
| 7 | Güvenlik kurallarının doğrulanmaması | P1 | Güvenlik |
| 8 | Online hile ve otorite | P2 | Güvenlik |
| 9 | three.js r128'e kilitli kalmak | P3 | Bağımlılık |
| 10 | Kaynakta gömülü dev veri ve depo şişmesi | P2 | Altyapı |
| 11 | Zemin ve duvar çizimi chunk'sız | P1 | Performans |
| 12 | Dekorlar örneklenmiyor (InstancedMesh) | P1 | Performans |
| 13 | DOM tabanlı etiket ve hasar sayıları | P2 | Performans |
| 14 | Kare yöneticisi gerçek cihaz verisi görmedi | P1 | Performans |
| 15 | Uzun oturumda bellek büyümesi | P1 | Performans |
| 16 | İlk açılıştaki istek fırtınası | P2 | Performans |
| 17 | Prosedürel ilkel parçalı karakter | P0 | Görsel |
| 18 | Silah tutuşları | P0 | Animasyon |
| 19 | Saldırı zamanlaması (hazırlık-patlama-takip) | P0 | Animasyon |
| 20 | Düşman ve patron görsel çeşitliliği | P1 | Görsel |
| 21 | Düz arazi, kutu/labirent hissi | P1 | Dünya |
| 22 | Işık mimarisi ve profil farkı | P1 | Görsel |
| 23 | Erken oyunda efekt kakofonisi | P1 | Görsel |
| 24 | Arayüz görsel tutarsızlığı | P2 | Arayüz |
| 25 | Lv 1–20 güç eğrisi | P1 | Denge |
| 26 | Eşya özelliklerinin şişkinliği | P1 | Denge |
| 27 | Üretimin şeffaflığı ve derinliği | P2 | Denge |
| 28 | Build dengesinin ölçülememesi | P2 | Denge |
| 29 | Para birimi ve ekonomi enflasyonu | P2 | Denge |
| 30 | Patron tasarımı ve telgraflar | P1 | Oynanış |
| 31 | Oyun sonu döngüsü | P2 | Oynanış |
| 32 | Parti boyutuna göre ölçekleme | P1 | Online |
| 33 | Ölüm, ceza ve kontrol noktası | P2 | Oynanış |
| 34 | Çarpışma ve nesnelerin içinden geçme | P0 | Oynanış |
| 35 | Düşman yapay zekâsının sığlığı | P1 | Oynanış |
| 36 | Prolog ve ilk dakikalar | P1 | Anlatı |
| 37 | Hikâye omurgasının dağınıklığı | P2 | Anlatı |
| 38 | Seslendirme ve ses miksajı | P2 | Ses |
| 39 | Müzik çeşitliliği | P2 | Ses |
| 40 | Yerelleştirme altyapısı | P3 | Erişim |
| 41 | Dikey modda üst arayüz | P1 | Mobil |
| 42 | Dokunmatik ergonomi | P1 | Mobil |
| 43 | Kumanda: odak ve tuş atama | P2 | Kontrol |
| 44 | Erişilebilirlik | P2 | Erişim |
| 45 | Klavye-fare deneyimi | P3 | Kontrol |
| 46 | Oda sahibi düşünce oturumun bitmesi | P1 | Online |
| 47 | TURN sunucusu olmaması | P1 | Online |
| 48 | Co-op etkinlikleri ve ping | P2 | Online |
| 49 | Hesap kurtarma ve hesap silme | P1 | Hesap |
| 50 | Dağıtım: mağaza, sürüm kanalları, iOS | P2 | Dağıtım |

---

## Durum · Alfa 1.1 (2 Aralık 2026)
✅ kapandı · 🟡 kısmen · ⬜ açık. Ayrıntı ve sıralı kalanlar: `docs/YAPILACAKLAR.md` en üstteki özet.

| # | Durum | Not |
|---|---|---|
| 1 | ⬜ | Sarmalama zinciri hâlâ görünmez (HANDOFF'a "öğrenilenler" eklendi) |
| 2 | ⬜ | Çakışan katmanlar; `calm` çift toggle örneği düzeltildi |
| 3 | ⬜ | CSS `!important` katmanları |
| 4 | 🟡 | `qa.py` panel kilidi denetimi; ulaşılabilirlik/kumanda testleri scratchpad'de kaldı |
| 5 | ✅ | `99i_safe10`: Ayarlar → "Hata kaydını kopyala" |
| 6 | 🟡 | 3 dk'da bir kayıt yedeği + bozuk kayıtta geri yükleme; şema göçü yok |
| 7 | ⬜ | Firestore kuralları doğrulanmadı |
| 8 | 🟡 | PvP takla gecikme telafisi; oda sahibi doğrulaması yok |
| 9 | ⬜ | three.js r128 |
| 10 | ⬜ | Depo şişmesi |
| 11 | ⬜ | Zemin chunk'sız (arazi karo başına yükseltiliyor) |
| 12 | ⬜ | Dekor örnekleme |
| 13 | ⬜ | DOM hasar sayıları |
| 14 | 🟡 | `FGOV` histerezis, sabit DPR tabanı, ısınma koruması |
| 15 | ⬜ | Uzun oturum belleği |
| 16 | ⬜ | Açılış istek fırtınası (menü müziği artık dosyadan, ilk dokunuşta) |
| 17 | 🟡 | Diz/dirsek (1.0.6) + uzuv incelmesi; gövde profili yok |
| 18 | ✅ | Yay/arbalet göğse kilitli + IK, asa dik, 2H sol el |
| 19 | ✅ | Kırbaç zinciri, hazırlık-patlama-takip |
| 20 | 🟡 | Patronlara faz/sinematik (1.1); düşman model çeşitliliği yok |
| 21 | 🟡 | Engebeli arazi + gölgelendirme; açık dünyada 4 yön + Büyük Mahzen; uçurum/köprü/parça akışı yok |
| 22 | 🟡 | Sıcak/soğuk ışık, geçiş harmanlaması |
| 23 | ✅ | Seviyeye bağlı VFX |
| 24 | 🟡 | Patron kartı; diegetik çerçeveler görsel bekliyor |
| 25 | ✅ | Seviye eğrisi + Sv 30'a kadar zor başlangıç, otomatik saldırılar kapalı, 15. kata kadar yarı tempo |
| 26 | 🟡 | Eşya çeşitliliği ×4 (1.908 taban, 328 benzersiz); özellik şişkinliği ayıklanmadı |
| 27 | ⬜ | Üretim şeffaflığı |
| 28 | 🟡 | Talim Alanı: 3 kukla + 5 sn DPS sayacı; off-meta denge ölçümü yok |
| 29 | 🟡 | 25. kata kadar düşüş yarı; genel ekonomi ayarı yok |
| 30 | ✅ | Fazlı sinematik patronlar, şok halkaları, kademeye göre mekanik; patron kartı, prova; Uber kademe ⬜ |
| 31 | 🟡 | İlah kapısı + son 5 kat mitik/build şartı; oyun sonu döngüsü yok |
| 32–33 | ⬜ | Parti ölçekleme, ölüm cezası |
| 34 | ✅ | Dekor çarpışması, ulaşılabilirlik güvencesi, duvar arkası vuruş yok |
| 35 | ⬜ | Düşman yapay zekâsı |
| 36 | 🟡 | Oynanabilir prolog; sinematik kamera/seslendirme yok |
| 37 | 🟡 | 3 görev veren (Barlas/İlyas/Mira) |
| 38 | 🟡 | Menü/kale müziği düzeldi; konumsal kasaba sesleri; 11 yeni sentez ses (yay, arbalet, görev, kapı, hayvanlar) |
| 39–40 | ⬜ | Müzik çeşitliliği, yerelleştirme |
| 41 | 🟡 | Dikey ince şerit, ☰ çekmece |
| 42 | ⬜ | Dokunmatik ergonomi |
| 43 | 🟡 | R1 donması düzeldi; tuş atama yok |
| 44–45 | ⬜ | Erişilebilirlik, klavye-fare |
| 46 | 🟡 | Oda sahibi göçü (`99s_mig10`); gerçek odada 3+ cihazla doğrulanmadı |
| 47 | ⬜ | TURN sunucusu (ücretli hizmet gerekir) |
| 48 | ✅ | Rally Ping, bildirim katmanları, Lanetli Sunak, Kül Yarığı, elit pusu, parti tecrübe bonusu |
| 49 | ⬜ | Hesap kurtarma/silme |
| 50 | 🟡 | Android TV kabuğu; mağaza/iOS yok |

## A. Mimari ve kod sağlığı

### 1. Sarmalama zincirinin görünmezliği
**Öncelik:** P1 · **Dosyalar:** tüm `src/js/*`, özellikle `render`, `animRig`, `buildRig`, `dealHit`, `enterFloor` sarmalayıcıları

**Durum.** Oyun 110 modülün tek kapsamda birleşmesiyle çalışıyor ve davranış eklemenin standart yolu fonksiyon sarmalama. `render` fonksiyonu bugün on civarında katmanla sarılı; `animRig`, `buildRig`, `dealHit` ve `enterFloor` için de benzer derinlikte zincirler var. Hangi sarmalayıcının hangi sırayla çalıştığı yalnızca dosya adlarının alfabetik sırasından çıkarılabiliyor. Bir katmanın içindeki hata çoğu zaman `try/catch` ile yutuluyor ve sessizce etkisiz kalıyor. Bazı modüller ise fonksiyonu baştan atayarak (`addLight=function…`) önceki tüm sarmalayıcıları siliyor.

**Neden önemli.** Yeni bir geliştirici ya da yapay zekâ bir davranışın neden çalışmadığını bulmak için onlarca dosyayı okumak zorunda kalıyor. Sıra bağımlılığı yüzünden doğru yazılmış bir kod, yanlış numaralı bir dosyaya konunca işe yaramıyor. Yutulmuş hatalar test sırasında görünmüyor ve kullanıcıya "bir şey çalışmıyor" olarak yansıyor. Baştan atama hatası özellikle tehlikeli, çünkü derleme ve sözdizimi denetimi bunu yakalayamıyor. Proje büyüdükçe bu belirsizlik her yeni özelliğin maliyetini artırıyor.

**Kök neden.** Proje tek dosyalık bir prototip olarak başladı ve modül sistemi olmadan büyüdü. Her geliştirme turu önceki kodu değiştirmek yerine üstüne katman ekleyerek ilerledi. Sarmalayıcıların bir kaydı ya da adı tutulmuyor. Hata yutma, oyunun hiç çökmemesi için bilinçli bir tercihti.

**Çözüm.** Önce küçük bir kayıt yardımcısı ekle: `hook10('render','85_feel',fn)` biçiminde, sarmalayıcıyı adıyla bir listeye yazan ve sonra sarmalayan bir fonksiyon. Geliştirme modunda `KMHOOKS()` çağrısı her fonksiyonun katman listesini sırasıyla yazdırsın. Yutulan hataları bir `ERR10` halka tamponunda topla; performans katmanı (F3) son hataları göstersin. `tools/build.py --check` adımına `^\s*[a-zA-Z_]+=function` kalıbıyla baştan atamaları bulan ve çift atamayı uyaran bir tarama ekle. Mevcut baştan atamaları (`addLight`, `updateLights`, `loadSamples`) tek tek gözden geçirip gerçekten önceki sarmalayıcı olmadığını belgeleyen bir yorumla işaretle. En kalabalık dört zinciri (`render`, `animRig`, `buildRig`, `dealHit`) belgeleyen bir tablo `docs/HANDOFF.md`'ye eklensin. Uzun vadede bu zincirler açık bir olay sistemine (`EV.on('frame',…)`, `EV.on('hit',…)`) taşınabilir. Bu taşıma tek seferde değil, her yeni özellikle birlikte kademeli yapılmalı. Her taşımada davranışın aynı kaldığı `tools/qa.py` ile doğrulanmalı.

**Risk ve dikkat.** Kayıt yardımcısı sıcak yola (her kare) ek maliyet koymamalı; yalnız kurulumda çalışmalı. Olay sistemine geçiş sırasında çalışma sırası değişirse görsel hatalar çıkabilir. Hata tamponu sınırlı tutulmazsa bellek büyür. Baştan atama taraması yanlış alarm verebilir; beyaz liste gerekir.

**Kabul.** `KMHOOKS('render')` çağrısı bütün katmanları dosya adıyla listeliyor. Derleme denetimi yeni bir baştan atamayı uyarıyor. F3 katmanında son yutulan hatalar görülebiliyor.

### 2. Aynı işi yapan çakışan katmanlar
**Öncelik:** P1 · **Dosyalar:** `09b_hud.js`, `34_mobclean.js`, `56_flow.js`, `80_mobile.js`, `87_portrait.js`, `62_impact.js`, `85_feel.js`, `77_r2.js`, `91_rig10.js`

**Durum.** Mobil arayüz düzeni dört ayrı yerden yazılıyor: `hudLayout`, `mobHud9`, `56_flow` içindeki 300 ms'lik zamanlayıcı ve `layoutMobileHud10`. Vuruş hissi iki katmanda üretiliyor: `62_impact` savrulma ve saçılmayı, `85_feel` parlama ve sıkışmayı yapıyor. Animasyon harmanlaması da iki kez yapılıyor: `77_r2` içindeki `bones7` ve `91_rig10` içindeki `sm10`. Kamera iki ayrı sarmalayıcıyla değiştiriliyor (dikey kamera ve patron arenası). Bunların bir kısmı birbirinin yazdığını ezip yeniden yazıyor.

**Neden önemli.** İki katman aynı değeri yazınca sonuç, hangisinin o karede en son çalıştığına bağlı oluyor. Kullanıcının bildirdiği "bir güncelleme yapınca diğeri kaydı" türü hatalar buradan doğuyor. Çift harmanlama hareketi gereğinden fazla geciktirip yumuşak ama tepkisiz hissettirebilir. Her katman ayrı maliyet getiriyor ve mobilde kare bütçesini yiyor. Hangi katmanın otorite olduğunu bilmeyen biri yanlış dosyayı düzenleyip boşa vakit harcıyor.

**Kök neden.** Özellikler farklı turlarda, önceki katmanı kaldırmadan eklendi. Önceki katmanın neyi kapsadığı her seferinde tam okunmadı. Geriye dönük uyumluluk için eskiler silinmek yerine üstü örtüldü.

**Çözüm.** Her alan için tek bir otorite seç ve bunu `docs/HANDOFF.md`'de yaz: mobil düzen için `layoutMobileHud10`, vuruş tepkisi için `impactFeedback10`, iskelet harmanlaması için `sm10`. Diğer katmanların aynı değeri yazan satırlarını, otorite açıkken çalışmayacak biçimde koşula bağla. `56_flow` zamanlayıcısının iksir konumu yazan kısmı zaten koşullandı; aynı yaklaşımı `mobHud9` için uygula. `bones7` harmanlamasını `r.knee10` olan iskeletlerde devre dışı bırak, böylece kahramanlarda tek harmanlama kalır. `62_impact` ile `85_feel` arasında çakışan kamera itişi ve duraksama çağrılarını birleştir; duraksama tavanı zaten tek yerde. Kamera sarmalayıcılarını tek bir "kamera ayarlayıcılar" listesinde topla ve sırasını açık yaz. Her birleştirmeden sonra `tools/qa.py` ile çakışma testini çalıştır. Mobil düzen için yatay ve dikey ekran görüntülerini önce/sonra karşılaştır. Silinen kodu tamamen kaldırmak yerine ilk aşamada bayrakla kapat, bir sürüm sonra sil.

**Risk ve dikkat.** Eski katmanlar bazı kenar durumları (kumanda bağlıyken, panel açıkken) tek başına çözüyor olabilir. Bunları kapatmadan önce o durumlar ayrı ayrı denenmeli. Harmanlama hızları tek katmana inince yeniden ayarlanması gerekebilir. Uzak oyuncu iskeletleri de aynı otoriteyi kullanmalı.

**Kabul.** Her alan için tek otorite belgelenmiş. Aynı DOM özelliğine ya da kemik açısına bir karede birden fazla katman yazmıyor. Mobil düzen 640–932 px genişliklerde kaymıyor.

### 3. style.css katman savaşı
**Öncelik:** P2 · **Dosyalar:** `src/style.css` (~190 KB)

**Durum.** Stil dosyası yaklaşık 190 KB ve farklı dönemlerin (v3, v4, v5, `body.mob`, "sade", "daha da sade", `body.mh9`, 1.0 dikey bloğu) kurallarını üst üste taşıyor. Aynı seçiciye (`#mmw`, `#plate`, `#orb9`, `#lootlog` gibi) dosya boyunca dört ila yedi farklı yerde değer yazılıyor. Birçok kural `!important` ile birbirini eziyor. JavaScript tarafı da satır içi stilleri `important` önceliğiyle yazarak bu savaşa katılıyor. Hangi kuralın gerçekten etkili olduğu ancak tarayıcı geliştirici araçlarıyla anlaşılabiliyor.

**Neden önemli.** Küçük bir görsel değişiklik bile beklenmedik bir yerde başka bir öğeyi kaydırabiliyor. Mobilde yaşanan üst üste binme şikâyetlerinin önemli kısmı bu çakışmadan kaynaklanıyor. Dosyanın boyutu ilk açılışta çözümleme süresini ve bellek kullanımını artırıyor. Yeni gelen biri dosyayı okuyarak tasarım sistemini anlayamıyor. Renk, boşluk ve yazı boyutu gibi temel değerler tek yerde tanımlı değil.

**Kök neden.** Her arayüz turu yeni bir blokla eklendi, eskiler silinmedi. Tasarım değişkenleri (CSS custom properties) yalnız kısmen kullanıldı. Masaüstü, mobil ve dikey düzen aynı dosyada ayrımsız karıştı.

**Çözüm.** Önce otomatik bir döküm çıkar: her seçici için kaç kez tanımlandığını ve hangi satırlarda olduğunu listeleyen küçük bir Python betiği `tools/` altına eklensin. Ardından renk, yazı tipi, boşluk ve köşe yuvarlaklığı değerlerini `:root` altında değişkenlere topla. Dosyayı mantıksal bölümlere ayır: temel, başlık/ön yüz, oyun içi HUD, paneller, mobil yatay, mobil dikey, erişilebilirlik. Derleyici zaten tek dosyayı gömdüğü için bölümler ayrı dosyalarda tutulup `build.py` ile sırayla birleştirilebilir. Her bölümde bir seçicinin tek otorite tanımı olsun; eski tanımlar silinsin. `!important` kullanımı yalnız JavaScript satır içi stilini ezmek zorunlu olan yerlerde kalsın ve yanına neden yorumu yazılsın. Ölü kuralları bulmak için `tools/qa.py` sırasında sayfada eşleşmeyen seçicileri raporlayan bir adım eklenebilir. Her temizlik adımından sonra üç görünümde ekran görüntüsü karşılaştırması yapılsın. Hedef boyut 120 KB altıdır.

**Risk ve dikkat.** Kullanılmıyor görünen bir kural yalnız nadir bir panelde etkili olabilir. Temizlik tek seferde değil, bölüm bölüm ve her adımda görsel test ile yapılmalı. JavaScript'in satır içi stilleri sırası değişirse düzen bozulabilir. Dikey mod kuralları yatay düzeni etkilememeli.

**Kabul.** Hiçbir seçici iki bölümde birden tanımlı değil. `!important` sayısı yarıdan aşağı inmiş. Üç görünümün ekran görüntüleri temizlik öncesiyle aynı.

### 4. Otomatik test kapsamı
**Öncelik:** P1 · **Dosyalar:** `tools/qa.py`, `tools/build.py`, `.github/workflows/check.yml`

**Durum.** Bugün iki otomatik güvence var: derleme denetimi (sözdizimi, CSS parantezi, yinelenen tanım) ve `tools/qa.py` duman testi. Duman testi üç görünümde oyunu açıp sayfa hatası ve mobil düğme çakışması arıyor. Oyun mantığı (hasar formülü, eşya üretimi, harita üretimi, kayıt yükleme) için hiçbir test yok. Online akış yalnız sahte uzak oyuncuyla elle denendi. Sürekli entegrasyon yalnız derlemenin kaynakla uyuştuğunu kontrol ediyor.

**Neden önemli.** Her yeni özellik eski bir sistemi sessizce bozabiliyor ve bu ancak oyuncu fark ettiğinde anlaşılıyor. Denge değişiklikleri sayısal olarak doğrulanamıyor. Kayıt sisteminde bir hata oyuncunun saatlerce emeğini silebilir. Online hatalar iki cihaz olmadan yeniden üretilemiyor. Test olmadan büyük yeniden yapılandırma (çakışan katmanları birleştirmek gibi) yapmak riskli.

**Kök neden.** Kod tek kapsamda ve tarayıcıya bağımlı olduğu için birim test çerçevesi kurmak zor görünüyordu. Geliştirme hızı test yazmaya tercih edildi. Yazılım GL ortamında kare hızı düşük olduğu için zamanlamaya bağlı testler güvenilmez.

**Çözüm.** Playwright üzerinden `window.__ev` ile oyun kapsamında çalışan "mantık testleri" yaz; tarayıcı zaten açıkken birim test gibi davranırlar. İlk paket: `genDungeon` aynı seed ile iki kez aynı haritayı üretiyor mu, her katın çıkışı başlangıçtan erişilebilir mi. İkinci paket: `makeGear` belirli seed ile belirli özellikleri üretiyor mu, değerler kademe sınırları içinde mi. Üçüncü paket: kayıt alınıp yeniden yüklenince `PERSIST` alanlarının hepsi aynı mı. Dördüncü paket: iki tarayıcı sekmesi açıp birini oda sahibi, diğerini misafir yapan, `postMessage` köprüsüyle bağlanan bir online duman testi. Zamanlamaya bağlı testlerde gerçek zaman yerine oyun saatini ilerleten bir yardımcı (`stepSim10(saniye)`) kullan. Testleri `tools/qa.py --logic` ve `--online` bayraklarıyla ayır, sürekli entegrasyonda mantık testleri her push'ta çalışsın. Başarısız test ekran görüntüsünü ve konsol çıktısını artefakt olarak saklasın. Kapsamı her hata düzeltmesinde o hatayı yakalayan bir testle büyüt.

**Risk ve dikkat.** GitHub Actions ortamında GPU yok; testler yazılım GL ile yavaş çalışır, süre sınırları cömert olmalı. Rastgelelik tohumlanmadıkça testler kararsız olur. Online testi genel MQTT rölesine bağımlı yapma; yerel köprü kullan. Testler oyuncu kayıtlarına dokunmamalı.

**Kabul.** Her push'ta en az 20 mantık testi çalışıyor. Harita, eşya ve kayıt için deterministik testler geçiyor. İki sekmeli online test bağlanıp birlikte kat inebiliyor.

### 5. Cihazdaki hataları görememek
**Öncelik:** P1 · **Dosyalar:** `src/template.html`, `86_net10.js`, `72_account.js`

**Durum.** Oyuncunun cihazında oluşan hatalar yalnız ekrandaki hata kutusunda görünüyor ve geliştiriciye hiçbir şekilde ulaşmıyor. iPad ve Android'de geliştirici konsoluna erişim zor. Kullanıcı hataları ekran görüntüsüyle bildiriyor; bağlam (sürüm, cihaz, kat, son eylem) eksik kalıyor. Bazı hatalar zaten bilinçli olarak yutuluyor ya da rozete çevriliyor. Performans sorunları için de cihazdan veri gelmiyor.

**Neden önemli.** Gerçek cihazda test imkânı sınırlı olduğu için oyuncu verisi en değerli bilgi kaynağı. Hangi hatanın kaç oyuncuyu etkilediği bilinmeden önceliklendirme tahmine dayanıyor. Bir sürümün bir cihaz ailesinde çöktüğünü günler sonra öğrenmek oyuncu kaybı demek. Ekran görüntüsünden yığın izi okunamıyor. Kare hızı şikâyetleri ölçülemeden çözülemiyor.

**Kök neden.** Sunucusuz mimari tercih edildi ve bir hata toplama servisi kurulmadı. Firebase yalnız hesap ve kayıt için kullanılıyor. Gizlilik ve kota kaygıları nedeniyle veri gönderimi bilinçli olarak yapılmadı.

**Çözüm.** Ayarlara varsayılan kapalı, açıkça anlatılmış bir "Hata raporlarını gönder" seçeneği ekle. Açıksa yakalanmamış hatalar sürüm, cihaz özeti (kullanıcı ajanı kısaltılmış), kalite profili, kat ve son beş eylemle birlikte Firestore'da `crash` koleksiyonuna yazılsın. Aynı hata imzası bir oturumda yalnız bir kez gönderilsin, günlük üst sınır olsun. Kişisel veri (kullanıcı adı, kayıt içeriği) gönderilmesin; yalnız rastgele oturum kimliği kullanılsın. Firestore kurallarına `crash` için yalnız oluşturma izni ve alan boyutu sınırı eklensin. Oyun içinde "Son hatayı kopyala" düğmesi, rapor seçeneği kapalıyken de bağlamlı metni panoya alsın. Performans için F3 katmanındaki ortalama ve yüzde 1 düşük FPS, oturum sonunda isteğe bağlı aynı yoldan gönderilebilir. Toplanan verileri okumak için küçük bir `tools/crash_report.py` betiği, imzaya göre gruplayıp sayı çıkarsın. `docs/FIRESTORE_RULES.md` yeni koleksiyonla güncellensin.

**Risk ve dikkat.** Gizlilik metni açık ve Türkçe olmalı; varsayılan kapalı kalmalı. Firestore ücretsiz kotası aşılmamalı. Rapor gönderimi çevrimdışıyken kuyruğa alınmalı, oyunu bekletmemeli. Kötü niyetli sahte rapor yazımı kural sınırlarıyla kısıtlanmalı.

**Kabul.** Seçenek açıkken tetiklenen bir test hatası Firestore'da görülüyor. Aynı hata tekrar etse de tek kayıt oluşuyor. Rapor betiği hataları sayıyla sıralıyor.

### 6. Kayıt şeması sürümü ve göç
**Öncelik:** P1 · **Dosyalar:** `10_main.js` (`save`, `loadSave`, `PERSIST`), `72_account.js`, `51_cloud.js`

**Durum.** Kayıt, `PERSIST` listesindeki alanların JSON'a yazılmasıyla oluşuyor ve bu liste her turda yeni alanlarla büyüdü. Kayıtta bir şema sürüm numarası yok. Eski bir kayıt yeni sürümde açıldığında eksik alanlar her modülün kendi varsayılanıyla dolduruluyor. Bulut kaydı (Firebase) ile yerel kayıt arasında çakışma olduğunda kullanıcıya seçim sunulmuyor. Bozuk ya da yarım yazılmış bir kayıt için kurtarma yolu yok.

**Neden önemli.** Bir alanın anlamı değiştiğinde (örneğin ödülün kazanılma koşulu) eski kayıtlar yanlış yorumlanabilir. Ruh Yoldaşı ödülünde olduğu gibi göç mantığı tek tek modüllere dağılmış durumda. Oyuncunun en büyük korkusu ilerlemesini kaybetmek. Cihazlar arası oynayan biri yanlış kaydın üstüne yazarak saatlerini kaybedebilir. Hata durumunda geri dönülecek bir yedek olmaması riski büyütüyor.

**Kök neden.** Kayıt sistemi başlangıçta tek cihaz ve tek sürüm düşünülerek yazıldı. Yeni alanlar `PERSIST.push` ile eklendi ama merkezi bir göç adımı kurulmadı. Bulut kaydı sonradan eklendi.

**Çözüm.** Kayda `sv` (şema sürümü) alanı ekle ve bugünkü yapıyı sürüm 1 kabul et. `MIGRATE10` adında sıralı göç fonksiyonları listesi oluştur; yükleme sırasında kayıt sürümünden güncel sürüme kadar her adım sırayla çalışsın. Dağınık göç mantıklarını (pet ödülü, diyar alanları gibi) bu listeye taşı. Her yazımdan önce önceki kaydı `km_bak_<slot>` anahtarına kopyala; son üç yedek tutulsun. Yükleme sırasında JSON çözümleme başarısız olursa otomatik olarak son sağlam yedeğe dön ve kullanıcıya bildir. Bulut ile yerel kayıt farklıysa karakter seviyesi, kat ve son oynama zamanını yan yana gösteren tek adımlı bir seçim kartı göster. Seçilmeyen kayıt silinmesin, yedek olarak saklansın. Kayıt boyutu büyürse sıkıştırma (zaten gzip kullanılıyor) yerel kayıtta da uygulansın. Kayıt dışa/içe aktarma (dosya olarak) ayarlara eklensin. Mantık testi: eski sürüm örnek kayıtları `tools/fixtures/` altında tutulup her derlemede yüklenip doğrulansın.

**Risk ve dikkat.** Göç fonksiyonları geri alınamaz değişiklik yapar; önce yedek alınmalı. Yerel depolama kotası (özellikle iOS) yedeklerle dolabilir. Seçim kartı her açılışta çıkmamalı, yalnız gerçek çakışmada. Bulut kaydının zaman damgası cihaz saatine güvenmemeli.

**Kabul.** Her kayıt `sv` içeriyor ve eski örnek kayıtlar testte sorunsuz yükleniyor. Bozuk kayıt otomatik olarak yedekten kurtarılıyor. Çakışmada kullanıcı seçim kartını görüyor ve hiçbir kayıt kaybolmuyor.

### 7. Güvenlik kurallarının doğrulanmaması
**Öncelik:** P1 · **Dosyalar:** `docs/FIRESTORE_RULES.md`, `72_account.js`, `78_r3.js`, `81_online.js`

**Durum.** Firestore güvenlik kuralları belgelendi ama konsola gerçekten yapıştırılıp yapıştırılmadığı bilinmiyor. Web API anahtarı doğası gereği herkese açık ve tek koruma kurallar. Kurallar yanlış ya da eksikse herkes her oyuncunun kaydını okuyabilir veya silebilir. Yankı Ruhları ve açık oda listesi gibi herkese açık yazılabilir koleksiyonlar istenmeyen içerikle doldurulabilir. Uygulama denetimi (App Check) kullanılmıyor.

**Neden önemli.** Oyuncu kayıtları kişisel emek ve bazen kullanıcı adı gibi kişisel veri içeriyor. Bir kişinin bütün koleksiyonu silmesi ya da spam ile doldurması oyunu kullanılamaz yapabilir. Firebase ücretsiz kotasını tüketen kötü niyetli istekler tüm oyuncular için hizmeti durdurabilir. Güvenlik açığı fark edildiğinde geri dönüş zor. Kurallar test edilmeden yayına girerse yanlış izinler aylarca açık kalabilir.

**Kök neden.** Firebase kurulumu kullanıcı tarafından konsolda yapılıyor ve geliştiricinin konsola erişimi yok. Kural testi için emülatör kurulmadı. Herkese açık koleksiyonlar hızlı özellik olarak eklendi.

**Çözüm.** Kural dosyasını `firestore.rules` olarak depoya koy ve belgeyi ona bağla. Firebase emülatörüyle çalışan bir kural testi (`tools/rules_test`) yaz: başkasının kaydını okuma, silme, büyük belge yazma ve alan uydurma denemeleri reddedilmeli. Oyuna açılışta tek seferlik bir "kural sağlık denetimi" ekle: giriş yapmadan bir kayda okuma denemesi başarılı olursa geliştirici moduna uyarı yazsın. Yankı Ruhları için kullanıcı başına zaman sınırı (örneğin dakikada bir) ve küfür filtresi ekle. Açık oda belgeleri için `ts` alanı zorunlu olsun ve 10 dakikadan eski belgeler istemci tarafından temizlensin; ayrıca kurala süre denetimi yazılsın. App Check (reCAPTCHA Enterprise ya da Play Integrity) değerlendirilsin; APK için Play Integrity uygun. Firebase konsolunda kota uyarıları kurulsun. Kullanıcıya kuralları yapıştırması için adım adım rehber `docs/FIRESTORE_RULES.md`'ye ekran ifadeleriyle yazılsın.

**Risk ve dikkat.** Kuralları sıkılaştırmak mevcut özellikleri kırabilir; önce emülatörde test edilmeli. App Check yanlış yapılandırılırsa meşru oyuncular dışarıda kalır. Küfür filtresi Türkçe ekleri hesaba katmalı. Kural değişikliği geriye dönük kayıtları etkilememeli.

**Kabul.** Kural testi depoda ve başkasının kaydına erişim reddediliyor. Konsoldaki kuralların depodakiyle aynı olduğu doğrulanmış. Herkese açık koleksiyonlarda hız sınırı çalışıyor.

### 8. Online hile ve otorite
**Öncelik:** P2 · **Dosyalar:** `12_net.js`, `12c_party.js`, `18_km2.js`, `52_sefer.js`, `86_net10.js`

**Durum.** Oda sahibi düşmanların ve arena skorunun otoritesi; ancak misafirin verdiği hasar, topladığı ganimet ve kendi canı kendi istemcisinde hesaplanıyor. PvP'de vuruşlar saldıranın istemcisinden kurbana mesajla gidiyor. Haftalık sefer skor tablosu istemcinin bildirdiği değere güveniyor. Ağ paketleri imzasız ve MQTT genel rölesi üzerinden geçiyor. Oda kodu bilen herkes kanalı dinleyebilir.

**Neden önemli.** Arkadaşlar arası co-op için bu güven modeli kabul edilebilir, ama rekabetçi PvP ve skor tabloları için değil. Konsoldan bir değişken değiştiren oyuncu arenada yenilmez olabilir. Skor tablosunun anlamı kalmazsa sezon motivasyonu düşer. Genel röle üzerindeki trafik başkaları tarafından okunabilir ya da bozulabilir. Bir gün halka açık eşleştirme eklenirse bu açıklar büyür.

**Kök neden.** Sunucusuz mimari, otoriteyi oyunculardan birine vermeyi zorunlu kılıyor. Gecikme hissini azaltmak için istemci tarafı hesap tercih edildi. Skor tablosu basit tutuldu.

**Çözüm.** PvP'de hasarı kurbanın değil oda sahibinin onaylamasını sağla: saldırı olayı oda sahibine gitsin, oda sahibi menzil, bekleme süresi ve hasar üst sınırını denetleyip kurbana iletsin. Saldıranın ekranındaki anlık tepki korunsun, oda sahibi reddederse geri alınsın. Hasar için makul üst sınırlar (oyuncunun seviyesine ve ekipman gücüne göre) tanımlanıp aşan paketler atılsın. Oda kodundan türetilen bir anahtarla paketlere basit bir HMAC eklensin; kanalı dinleyen yabancı paket enjekte edemesin. Röle trafiği oda anahtarıyla şifrelensin (WebCrypto AES-GCM). Skor tablosuna gönderilen değerlerle birlikte kısa bir kanıt (kat süresi, öldürülen düşman sayısı, seed) gönderilsin ve tutarsızlar işaretlensin. Rekabetçi modlarda (arena sıralaması gibi) yalnız oda sahibi doğrulamalı sonuçlar kaydedilsin. Bu önlemlerin hepsi co-op'u yavaşlatmayacak biçimde isteğe bağlı katmanlar olarak eklensin.

**Risk ve dikkat.** Doğrulama gecikmeyi artırabilir; görsel tepki yerel kalmalı. Şifreleme eski cihazlarda maliyetli olabilir; yalnız arena ve skor akışında zorunlu olsun. Oda sahibi de hile yapabilir; tam çözüm sunucu gerektirir ve bu belgelenmeli. Yanlış pozitifler meşru oyuncuyu cezalandırmamalı.

**Kabul.** Konsoldan hasar artıran misafir arenada etkili olamıyor. Yabancı istemci odaya paket enjekte edemiyor. Skor tablosunda tutarsız kayıtlar işaretleniyor.

### 9. three.js r128'e kilitli kalmak
**Öncelik:** P3 · **Dosyalar:** `vendor/three-r128/`, `03_engine.js`, `22_assets.js`, `70_perf.js`

**Durum.** Oyun 2021 tarihli three.js r128 sürümünü kullanıyor ve vendor klasörüne gömülü. Bu sürüm eski `examples/js` eklenti yapısını kullanıyor ve yeni sürümlerde bu yapı kaldırıldı. `outputEncoding`, `sRGBEncoding` gibi API'ler yeni sürümlerde değişti. Renk yönetimi, ışık birimleri ve gölgelendirici parçaları yeni sürümlerde farklı. WebGPU desteği bu sürümde yok.

**Neden önemli.** Yeni sürümler daha iyi performans, `BatchedMesh`, daha iyi örnekleme ve doku sıkıştırma (KTX2/Basis) gibi mobil için kritik özellikler getiriyor. Eski sürümde bulunan hatalar artık düzeltilmeyecek. Kenar ışığı gibi `onBeforeCompile` ile yapılan gölgelendirici değişiklikleri sürüme sıkı bağlı. Uzun vadede yeni geliştiriciler eski API'yi öğrenmek zorunda kalıyor. Topluluk örnekleri yeni sürümlere göre yazılıyor.

**Kök neden.** Proje CDN'den r128 ile başladı ve sonra her şey bu sürüme göre yazıldı. Yükseltme büyük ve riskli bir iş olarak ertelendi. Tek dosyalık dağıtım ES modül yapısıyla zor uyuşuyordu.

**Çözüm.** Önce bir envanter çıkar: kod tabanında r128'e özgü API kullanımlarını (`outputEncoding`, `sRGBEncoding`, `Geometry`, `examples/js` eklentileri, `onBeforeCompile` parça adları) listeleyen bir tarama betiği yaz. Ara hedef olarak r150 civarı seçilsin; bu sürüm hâlâ küresel `THREE` ile kullanılabilir ve renk yönetimi değişikliklerini kapsar. Derleyici, ES modül sürümünü tek dosyaya gömmek için basit bir paketleme adımı (esbuild) kullanabilir. Renk yönetimi değişikliği tüm materyal renklerini etkileyeceği için ekran görüntüsü karşılaştırmasıyla kalibre edilsin. Eklentiler (`EffectComposer`, `GLTFLoader`, `SkeletonUtils`) yeni sürümleriyle değiştirilsin. Kenar ışığı enjeksiyonu yeni gölgelendirici parça adlarına göre güncellensin. Yükseltme ayrı bir dalda yapılıp iki sürüm yan yana karşılaştırılsın. Başarılı olursa KTX2 doku sıkıştırması ikinci adım olarak eklensin.

**Risk ve dikkat.** Bu, projedeki en riskli değişikliklerden biri; tüm görsel ayarlar yeniden kalibre gerektirebilir. Mobil WebView'lerin bir kısmında yeni gölgelendiriciler farklı davranabilir. Paketleme adımı derlemeyi karmaşıklaştırır. Yükseltme özellik geliştirmesiyle aynı anda yapılmamalı.

**Kabul.** Oyun yeni sürümde aynı görünüyor (ekran görüntüsü farkı kabul sınırında). Mobilde FPS düşmüyor, tercihen artıyor. r128'e özgü API kalmadığını tarama betiği doğruluyor.

### 10. Kaynakta gömülü dev veri ve depo şişmesi
**Öncelik:** P2 · **Dosyalar:** `01b_samples.js`, `01c_eleven.js`, `03b_vfxtex.js`, `09a_hudimg.js`, `49z_s1img.js`, `58_sfx2.js`, `59_music.js`, `59b_bossmusic.js`, `tools/build.py`

**Durum.** Kaynak klasörü yaklaşık 13 MB ve bunun 11 MB'tan fazlası base64 olarak gömülü ses, müzik ve görsel. Web derlemesi sesleri `assets/snd/` altına çıkarıyor, yani aynı veri depoda iki kez duruyor. Müzik dosyaları hem `assets/` altında mp3 hem kaynakta base64 olarak var. Git geçmişi 680 MB civarına ulaşmış. Her derleme büyük metin dosyalarını yeniden okuyor.

**Neden önemli.** Depoyu klonlamak yavaş ve bazı araçlar (yapay zekâ ajanları dahil) büyük dosyalarda zorlanıyor. Base64 veri metin karşılaştırmalarını ve arama sonuçlarını kirletiyor. Bir sesi değiştirmek için JavaScript dosyasını düzenlemek gerekiyor. Git geçmişinin büyümesi her yeni ikili dosyayla devam ediyor. Tek dosyalık artifact çıktısı için gömülü veri gerekli, ama kaynağın asıl hali bu olmak zorunda değil.

**Kök neden.** Oyun önce tek dosyalık, internetsiz çalışan bir sayfa olarak tasarlandı ve varlıklar bu yüzden gömüldü. Harici varlık sistemi sonradan eklendi ama kaynak düzeni değiştirilmedi. Git LFS kullanılmadı.

**Çözüm.** Gömülü verilerin kaynağını tersine çevir: asıl dosyalar `assets/snd/`, `assets/img/` altında dursun, kaynak modüllerde yalnız ad ve yol listesi kalsın. Derleyicinin `--single` kipi tek dosya çıktısı için bu dosyaları okuyup base64 olarak gömsün. Böylece kaynak klasörü 13 MB'tan birkaç yüz KB'a iner. Dönüşüm için bir kerelik betik yaz: mevcut base64 dizgileri dosyaya çıkarsın ve modülleri ad listesine çevirsin. Müzik için zaten var olan mp3'ler kullanılsın, kaynaktaki kopyalar silinsin. Yeni ikili dosyalar için Git LFS değerlendirilsin; GitHub Pages LFS dosyalarını sunmadığı için yalnız kaynak tarafında anlamlı olduğu not edilsin. Geçmişin küçültülmesi (filter-repo) ancak kullanıcının açık onayıyla ve yedek alınarak yapılsın. Dönüşümden sonra `build.py --verify` web çıktısının aynı kaldığını doğrulasın.

**Risk ve dikkat.** Geçmişi yeniden yazmak tüm klonları bozar ve geri alınamaz; varsayılan olarak yapılmamalı. Dönüşüm sırasında bir sesin anahtar adı değişirse oyunda sessizlik olur. Tek dosya çıktısının hâlâ çalıştığı ayrıca test edilmeli. APK derlemesi `assets/` yollarına bağlı; yollar değişmemeli.

**Kabul.** `src/` klasörü 1 MB altında. Web ve tek dosya çıktıları dönüşüm öncesiyle aynı davranıyor. Kaynakta 1500 karakterden uzun base64 dizgi kalmamış.

---

## B. Performans

### 11. Zemin ve duvar çizimi chunk'sız
**Öncelik:** P1 · **Dosyalar:** `06_world.js` (`buildWorld` örneklemeleri), `70_perf.js`, `89_perf10.js`

**Durum.** Kat zemini, duvarlar ve duvar başlıkları `06_world.js` içinde malzeme başına tek bir `InstancedMesh` olarak kuruluyor. Bu, çizim çağrısı sayısını düşük tutuyor ve iyi bir temel. Ancak her örnekleme bütün katı kapsıyor; kameranın gördüğü küçük bölge yerine her karede bütün katın üçgenleri GPU'ya gönderiliyor. Devasa diyar katlarında (her beşinci kat ve patron katları) bu sayı normal katın birkaç katına çıkıyor. three r128'de `InstancedMesh` görüş kırpması taban geometrinin sınırına göre yapıldığı için örnekler kamera dışındayken de doğru kırpılmayabiliyor.

**Neden önemli.** Mobil GPU'larda darboğaz çoğu zaman çizim çağrısından çok köşe ve piksel yükü. Dikey modda kamera daha uzak olduğu için zaten daha fazla alan görünüyor. Büyük katlarda kare hızı düşüşü ve ısınma buradan beslenebilir. Gelecekte arazi yüksekliği ya da daha ayrıntılı duvar modelleri eklenirse yük katlanarak artar. Ölçüm yapılmadan bu yükün payı bilinmiyor; bu yüzden önce ölçmek gerekiyor.

**Kök neden.** Katlar küçükken tek örnekleme en basit ve yeterli çözümdü. Devasa katlar sonradan eklendi ve aynı kurucuyu kullandı. Görüş kırpması için bölge yapısı kurulmadı.

**Çözüm.** Önce F3 katmanına "çizilen üçgen" ve "çizim çağrısı" sayaçlarını (`renderer.info.render`) ekleyip normal, devasa ve patron katlarında ölç. Yük anlamlıysa katı 16×16 karolu parçalara (chunk) böl ve her parça için ayrı örnekleme kur. Her parçaya doğru sınır küresi hesaplanıp `frustumCulled` açık bırakılsın. Parça sayısı çizim çağrısını patlatmasın diye yalnız devasa katlarda parçalama yapılsın, küçük katlar bugünkü gibi kalsın. Kamera yönüne göre arkada kalan parçalar için ek bir mesafe kırpması (sis uzaklığının ötesi) uygulanabilir. Sis zaten belli bir uzaklıktan sonrasını gizlediği için görsel kayıp olmaz. Değişiklik `buildWorld` içinde tek bir yardımcıyla (`chunkInst10`) yapılsın, diyar üreticileri dokunulmadan faydalansın. Önce/sonra ölçümleri `docs/YAPILACAKLAR.md`'ye yazılsın.

**Risk ve dikkat.** Parça sınırlarında gölge ya da ışık süreksizliği görülebilir. Dekal ve sis katmanları parçalardan bağımsız çalışmalı. Çok küçük parçalar çizim çağrısı sayısını artırıp kazancı yok eder. Mini harita ve sis-of-war katmanları parça mantığından etkilenmemeli.

**Kabul.** Devasa bir katta çizilen üçgen sayısı en az yüzde 40 düşüyor. Normal katlarda çizim çağrısı artmıyor. Görsel karşılaştırmada parça sınırı fark edilmiyor.

### 12. Dekorların tutarsız örneklenmesi
**Öncelik:** P1 · **Dosyalar:** `06_world.js`, `25_world.js`, `43_world2.js`, `45_town3.js`, `75_biomes.js`, `84_regions2.js`, `90_flow10.js`

**Durum.** Ağaçlar, kayalar, zemin ve duvarlar örnekleme ile çiziliyor; çatılar da `84_regions2` içinde örneklemeye alındı. Buna karşılık biyom süsleri, kasaba nesneleri, kapı kemerleri, sandıklar, meşaleler ve bazı sahne parçaları tek tek `Mesh` olarak ekleniyor. Hangi dekorun hangi yolla çizildiğinin bir envanteri yok. Aynı geometri ve malzemeyi paylaşan onlarca nesne ayrı çizim çağrısı üretebiliyor. Meşale gibi ışıklı nesneler ayrıca ışık havuzunu da kullanıyor.

**Neden önemli.** Mobil tarayıcılarda çizim çağrısı başına işlemci maliyeti yüksek ve kare süresinin önemli kısmını yiyebiliyor. Kasaba ve diyar katlarında dekor yoğunluğu arttıkça bu maliyet doğrusal büyüyor. Daha zengin dünya isteği (köy, şehir, tapınak) doğrudan dekor sayısını artırıyor. Envanter olmadan nereye müdahale edileceği tahmine kalıyor. Aynı iş farklı modüllerde farklı yöntemle yapıldığı için yeni dekor ekleyen kişi hangi yolu izleyeceğini bilmiyor.

**Kök neden.** Örnekleme her modülde ayrı ayrı ve ihtiyaç anında yazıldı. Ortak bir "dekor yerleştirme" yardımcısı yok. Etkileşimli nesneler (sandık, kapı) tek tek seçilebilmek için ayrı mesh olarak bırakıldı.

**Çözüm.** Önce bir envanter betiği yaz: bir katı yükledikten sonra sahnedeki tüm mesh'leri geometri ve malzeme çiftine göre gruplayıp sayan bir `KMDIAG10.scene()` komutu. Sayısı 8'in üstünde olan ve etkileşimsiz her grup örneklemeye aday. Ortak bir `deco10(geo,mat,list)` yardımcısı yazılsın; konum, dönüş ve ölçek listesinden örnekleme üretsin. Etkileşimli nesnelerde görsel kısım örneklemeye, etkileşim kısmı görünmez bir veri kaydına ayrılsın; sandık açılınca ilgili örnek gizlenip yerine efekt oynasın. Meşale alevleri tek bir parçacık sistemiyle çizilsin; ışık ise zaten havuzdan en yakın birkaçına verilsin. Yeni dekor eklemenin tek doğru yolu `AGENTS.md`'de yazsın. Her adımdan sonra `renderer.info.render.calls` değeri F3 katmanında karşılaştırılsın. Hedef: kasabada ve devasa katlarda çizim çağrısı 250'nin altında.

**Risk ve dikkat.** Örneklenen nesnelerin tek tek renk ya da animasyon değiştirmesi zorlaşır; `instanceColor` gerekebilir. Yok edilebilir nesneler için örnek gizleme (ölçeği sıfıra çekme) doğru yönetilmeli. Gölge alan ve almayan nesneler ayrı gruplarda tutulmalı. Mobilde gölge zaten kapalı olduğu için bu ayrım masaüstü için önemli.

**Kabul.** `KMDIAG10.scene()` çıktısı sekizden fazla tekrar eden etkileşimsiz mesh grubu göstermiyor. Kasaba katında çizim çağrısı ölçülebilir biçimde düşmüş. Sandık ve kapı etkileşimleri bozulmamış.

### 13. DOM tabanlı etiket ve hasar sayıları
**Öncelik:** P2 · **Dosyalar:** `09_ui.js` (`dmgNum`, `DNS`), `09b_hud.js`, `85_feel.js`, düşman can çubukları ve isim etiketleri

**Durum.** Hasar sayıları her vuruşta yeni bir `div` oluşturularak çiziliyor ve en fazla 44 tanesi aynı anda tutuluyor. Her karede bu öğelerin ekran konumu JavaScript ile hesaplanıp stil olarak yazılıyor. Düşman isimleri, elit etiketleri, ganimet adları ve uzak oyuncu isimleri de benzer şekilde DOM üzerinden çiziliyor. Kalabalık savaşlarda aynı anda yüzlerce DOM yazımı yapılabiliyor. Mobilde bu, ana iş parçacığında düzen ve boyama maliyetine dönüşüyor.

**Neden önemli.** DOM öğesi oluşturmak ve konumlandırmak WebGL içinde bir dörtgen çizmekten çok daha pahalı. Kalabalık dalgalarda kare düşüşlerinin bir kısmı oyun mantığından değil bu yazımlardan geliyor olabilir. Çöp toplayıcı, sürekli oluşturulup silinen öğeler yüzünden ara ara takılma üretebilir. Mobil tarayıcıların katman birleştirme davranışı cihazdan cihaza değişiyor ve sonuç öngörülemez. Hasar sayıları oyun hissinin önemli parçası olduğu için kapatmak çözüm değil.

**Kök neden.** DOM ile metin çizmek en hızlı geliştirme yoluydu ve yazı tipleri hazır geliyordu. Başlangıçta ekranda az sayıda düşman vardı. Sonradan eklenen elementler ve kritik etiketleri sayıyı artırdı.

**Çözüm.** Önce DOM öğelerini havuzla: `dmgNum` her seferinde yeni `div` oluşturmak yerine sabit 48 öğelik bir havuzdan yeniden kullansın. Konum yazımı `transform: translate3d` ile yapılsın ve `left/top` hiç kullanılmasın; böylece yerleşim hesabı tetiklenmez. Ekran dışındaki ya da çok küçük sayılar için hiç yazım yapılmasın. Sonraki adımda hasar sayıları için WebGL tabanlı bir sistem değerlendirilsin: rakam ve birkaç sözcük içeren tek bir doku atlası ve bunu kullanan örneklenmiş dörtgenler. Bu sistem tek çizim çağrısıyla yüzlerce sayıyı çizebilir. Aynı düşmana kısa sürede gelen vuruşlar tek sayıda toplansın (biriktirme), böylece hem okunurluk artar hem sayı azalır. Uzak oyuncu isimleri ve elit etiketleri havuzlu DOM'da kalabilir çünkü sayıları az. Ölçüm için F3 katmanına "aktif DOM etiketi" sayacı eklensin.

**Risk ve dikkat.** WebGL metninde Türkçe karakterler (ğ, ş, ı, İ) atlasa eklenmeli. Retina ekranlarda dokunun çözünürlüğü yeterli olmalı yoksa bulanık görünür. Biriktirme, kritik vuruş hissini yok etmemeli; kritikler ayrı gösterilsin. Renk körlüğü modu yeni sistemde de çalışmalı.

**Kabul.** Kalabalık bir dalgada DOM oluşturma sayısı sıfıra yakın. Hasar sayıları görsel olarak eskisiyle aynı ya da daha okunur. Orta seviye bir Android'de kalabalık dalgada yüzde 1 düşük FPS iyileşmiş.

### 14. Kare yöneticisi gerçek cihaz verisi görmedi
**Öncelik:** P1 · **Dosyalar:** `89_perf10.js` (termal yönetici, F3 katmanı), `70_perf.js`, `03_engine.js` (kalite profilleri)

**Durum.** Kalite profilleri (düşük, orta, yüksek), termal yönetici, düşman sayısı tavanı ve LOD eşikleri yazılım GL ortamında ve masaüstü emülasyonunda ayarlandı. Gerçek iPad ve Android cihazlarda uzun süreli ölçüm yapılmadı. Termal yöneticinin hangi eşikte devreye girdiği ve cihazın gerçekten soğuyup soğumadığı bilinmiyor. Kenar yumuşatma (MSAA) mobilde açıldı ve maliyeti cihazda ölçülmedi. Kullanıcının bildirdiği takılmalar ve ısınma ancak sözlü olarak geliyor.

**Neden önemli.** Oyunun asıl hedef platformu mobil ve bu platformda ölçüm yok. Yazılım GL ortamı gerçek GPU davranışını yansıtmıyor; bazı yükler orada abartılı, bazıları görünmez. Yanlış eşikler ya gereksiz kalite düşüşüne ya da ısınmaya yol açar. Uzun oturumlarda pil tüketimi oyuncunun oyunu bırakma nedenlerinden biri. Kanıt olmadan yapılan her performans değişikliği kör atış.

**Kök neden.** Geliştirme ortamında fiziksel cihaz yok. Kullanıcının bilgisayarı olmadığı için uzaktan hata ayıklama araçları kullanılamıyor. Telemetri altyapısı kurulmadı.

**Çözüm.** F3 katmanına "Ölçümü kaydet" düğmesi ekle: beş dakika boyunca saniyede bir FPS, kare süresi, çizim çağrısı, aktif düşman, kalite seviyesi ve termal durum kaydedilsin. Kayıt bitince özet panoya kopyalansın ve isterse dosya olarak indirilsin. Kullanıcı bu özeti sohbete yapıştırarak gerçek veriyi geliştiriciye iletebilsin. Aynı ölçüm, hata raporu seçeneği açıksa isteğe bağlı olarak gönderilebilsin (madde 5). Standart bir test rotası tanımlansın: kasaba, kat 10, devasa kat 15 ve patron katı 25 için sabit seed'li bir "ölçüm turu" komutu. Termal yöneticinin kararları da kayda yazılsın ki gereksiz kalite düşüşü fark edilsin. Elde edilen verilerle profil eşikleri ve dinamik çözünürlük sınırları yeniden ayarlansın. Her ayarlama sonrası aynı rota yeniden ölçülsün.

**Risk ve dikkat.** Ölçüm kaydı kendi başına performansı etkilememeli; saniyede bir örnek yeterli. Panoya kopyalama bazı tarayıcılarda kullanıcı hareketi gerektirir. Ölçüm turu oyuncunun kaydını değiştirmemeli. Farklı cihazlardan gelen veriler cihaz bilgisiyle etiketlenmeli.

**Kabul.** En az bir iPad ve bir Android cihazdan beş dakikalık ölçüm alınmış. Profil eşikleri bu verilere göre güncellenmiş ve değişiklik belgelenmiş. Termal yöneticinin gerçek cihazda kaliteyi gereksiz yere düşürmediği görülmüş.

### 15. Uzun oturumda bellek büyümesi
**Öncelik:** P1 · **Dosyalar:** `03_engine.js` (`Material.prototype.dispose` iptali), `06_world.js` (`clearWorld`), `91_rig10.js` (`GEO_CACHE10`, `MAT_CACHE10`), `89_perf10.js`

**Durum.** Önceki bir sürümde yaşanan doku çökmesi yüzünden `Material.prototype.dispose` bilinçli olarak etkisiz bırakıldı. Bu, kat değiştirirken malzemelerin GPU'dan hiç silinmemesi anlamına geliyor. İskelet ve kumaş sistemi için geometri ve malzeme önbellekleri eklendi; bunların üst sınırı yok. Diyarlar her beş katta bir farklı tema ve doku seti yüklüyor. Uzun bir oturumda (örneğin kat 1'den 60'a) GPU belleğinin nasıl büyüdüğü ölçülmedi.

**Neden önemli.** iOS Safari, bir sayfa belirli bir bellek sınırını aştığında sayfayı uyarısız yeniden yükler; oyuncu bunu "oyun kapandı" olarak yaşar. Android WebView'de bellek baskısı kare hızını ve ısınmayı artırır. Bu tür hatalar kısa testlerde hiç görünmez, ancak saatlik oturumlarda ortaya çıkar. Online oturumda uzak oyuncuların iskelet yeniden kurulumları da önbelleği büyütür. Kayıp ilerleme hissi oyuncu güvenini sarsar.

**Kök neden.** Dispose iptali hızlı bir yamaydı ve kök neden (paylaşılan dokunun erken silinmesi) çözülmedi. Önbellekler performans için eklendi ama yaşam döngüsü düşünülmedi. Uzun oturum testi otomatik değil.

**Çözüm.** F3 katmanına `renderer.info.memory` (geometri ve doku sayıları) ve önbellek boyutları eklensin. `stepSim10` ile otomatik 60 katlık bir "uzun oturum" testi yazılsın; her 5 katta bu sayılar kaydedilsin ve büyüme eğrisi çıkarılsın. Dispose sorununu çözmek için malzemelere referans sayacı eklensin: paylaşılan malzeme yalnız son kullanan mesh silinince gerçekten silinsin. İlk adım olarak yalnız kat geometrileri (zemin, duvar, dekor) `clearWorld` içinde güvenle silinsin; bunlar kat başına yeniden üretiliyor. `GEO_CACHE10` ve `MAT_CACHE10` için en son kullanılan mantığıyla (LRU) bir üst sınır konsun. Diyar temalarına özgü dokular tema değişince serbest bırakılsın. iOS için sayfanın yeniden yüklenme olasılığına karşı her kat girişinde otomatik kayıt zaten var; bunun gerçekten çalıştığı doğrulansın. Test sonuçları `docs/HANDOFF.md`'ye kaydedilsin.

**Risk ve dikkat.** Dispose'u geri açmak eski doku çökmesini geri getirebilir; referans sayacı olmadan açılmamalı. Önbellek sınırı çok düşük olursa her kat girişinde takılma olur. Online oturumlarda uzak oyuncu iskeletleri önbellekten erken atılmamalı. Bu değişiklikler önce masaüstünde, sonra mobilde test edilmeli.

**Kabul.** 60 katlık otomatik testte geometri ve doku sayıları bir platoya ulaşıyor ve sürekli artmıyor. Önbellekler belirlenen sınırı aşmıyor. iPad'de bir saatlik oturumda sayfa yeniden yüklenmiyor.

### 16. İlk açılıştaki istek fırtınası
**Öncelik:** P2 · **Dosyalar:** `tools/build.py` (ses dışa aktarımı), `89_perf10.js` (`loadSamples` aşamalı yükleme), `sw.js`, `assets/snd/` (376 dosya)

**Durum.** Web derlemesi gömülü sesleri `assets/snd/` altında 376 ayrı mp3 dosyasına çıkarıyor. `loadSamples` bunları aşamalı olarak çekiyor ve service worker ilk indirmeden sonra önbelleğe alıyor. İlk açılışta yine de yüzlerce küçük HTTP isteği yapılıyor. Her istek kendi başlık maliyetini ve gecikmesini taşıyor. Mobil ağlarda ya da yavaş Wi-Fi'de bu, oyunun "sesleri geç gelmesi" olarak hissediliyor.

**Neden önemli.** İlk izlenim oyuncunun kalıp kalmayacağını belirliyor ve ilk açılış en yavaş an. Çok sayıda küçük istek, toplam boyuttan bağımsız olarak gecikme üretir. Bazı mobil tarayıcılar aynı anda açık bağlantı sayısını sınırlar ve sıra uzar. Önbellek temizlendiğinde (iOS bunu sık yapar) aynı fırtına tekrar yaşanır. APK içinde bu sorun yok ama web sürümü paylaşılan ana bağlantı.

**Kök neden.** Gömülü sesleri dışarı çıkarmak en basit haliyle her sesi ayrı dosya yaparak yapıldı. Ses sprite (tek dosyada birden çok ses) altyapısı kurulmadı. Aşamalı yükleme sorunun etkisini azaltıyor ama kökünü çözmüyor.

**Çözüm.** Sesleri kullanım sıklığına göre üç pakete ayır: çekirdek (adım, vuruş, arayüz), savaş (yetenek ve element sesleri) ve seyrek (patron, anlatı, nadir olaylar). Her paket tek bir ikili dosya olarak paketlensin: başta bir içindekiler tablosu (ad, başlangıç, uzunluk), ardından mp3 verileri. `loadSamples` paketi tek istekte çekip `decodeAudioData` ile her parçayı ayrı ayrı çözsün. Alternatif olarak tek uzun ses dosyası ve zaman aralıkları (klasik sprite) kullanılabilir, ancak ayrı çözme daha esnek. Çekirdek paket ilk etkileşimde, savaş paketi ilk kata girişte, seyrek paket boşta beklenirken yüklensin. Service worker paketleri önbellek-öncelikli sunsun; dosya adı içerik özetiyle değiştiği için eski paketler kendiliğinden geçersiz olur. Derleyici paketleme adımını otomatik yapsın ve `--verify` paket içeriğini doğrulasın. Tek dosya (artifact) çıktısı mevcut gömme yolunu kullanmaya devam etsin.

**Risk ve dikkat.** Paket yarıda kesilirse içindeki bütün sesler kaybolur; yeniden deneme mantığı olmalı. Çözme işlemi ana iş parçacığını kısa süre bloklayabilir; parça parça yapılmalı. APK'nın `assets/` yolu değişmemeli. Eski service worker önbelleğinden kalan tekil dosyalar temizlenmeli.

**Kabul.** İlk açılışta ses için yapılan istek sayısı 376'dan 3'e iniyor. Yavaş ağ simülasyonunda ilk vuruş sesi daha erken duyuluyor. Hiçbir ses anahtarı kaybolmamış (derleme doğrulaması).

---

## C. Görsel ve animasyon

### 17. Prosedürel ilkel parçalı karakter
**Öncelik:** P0 · **Dosyalar:** `04_rig.js` (`buildRig`), `88_look.js`, `91_rig10.js`, `04c_glb.js`, `04d_models.js`

**Durum.** Kahraman karakterler kutu, silindir, küre ve koni gibi ilkel geometrilerin hiyerarşik olarak birleştirilmesiyle kuruluyor. 1.0.6'da uzuvlar ikiye bölündü, dirsek ve diz eklendi, kumaş panelleri ve sınıf siluetleri iyileştirildi. Yine de oyuncu gözünde karakter "oyuncak" ya da "kutu adam" görünümünü tamamen atamıyor. GLB yükleme altyapısı (`04c_glb`, `04d_models`) var ve bazı düşman modellerinde kullanılıyor. Kahramanlar için iskeletli (skinned) model boru hattı kurulmadı.

**Neden önemli.** Diablo ve Path of Exile türünde oyuncu karakterine saatlerce bakar; karakterin görünümü oyunun algılanan kalitesinin en büyük belirleyicisi. Ekipmanın karakter üzerinde görünmesi ilerleme hissinin parçası ve ilkel parçalarla sınırlı kalıyor. Animasyon kalitesi de geometri kalitesine bağlı; kırık eklemler en iyi hareketi bile bozar. Mağaza ekran görüntüleri ve tanıtım videoları karakter görünümüne dayanır. Bu madde, kullanıcının ilk günden beri tekrar eden temel şikâyeti.

**Kök neden.** Proje tek dosya ve harici varlıksız başladı, bu yüzden her şey koddan üretildi. Animasyonlar kemik açısı olarak yazıldığı için iskeletli modele geçiş büyük bir yeniden yazım gibi göründü. Uygun lisanslı, düşük poligonlu ve stile uyan model bulmak ayrı bir iş.

**Çözüm.** İki aşamalı bir geçiş planla. Birinci aşamada mevcut ilkel kemik hiyerarşisini koruyup her uzva tek tek yumuşak geçişli, tek parça modellenmiş düşük poligonlu GLB parçaları tak; böylece animasyon kodu değişmez. Bu parçalar bir modelleme aracında elle ya da kod ile (lathe, extrude, subdivision) üretilebilir ve `assets/models/` altında tutulur. İkinci aşamada tek bir iskeletli insan modeli (CC0 lisanslı, örneğin Quaternius ya da Kenney setleri) seçilip bugünkü `STANCE10` ve animasyon açıları bu iskeletin kemiklerine eşlenir. Eşleme için kemik adlarını mevcut rig anahtarlarına bağlayan bir tablo yazılır. Ekipman parçaları (kask, omuzluk, pelerin) iskeletin ilgili kemiklerine iliştirilen ayrı GLB'ler olur. Her sınıf için farklı oran ve kıyafet seti tanımlanır. Mobilde poligon bütçesi karakter başına 3–5 bin üçgen olarak belirlenir. Uzak oyuncular ve düşman insanlar aynı boru hattını kullanır. Geçiş, `SET.rig10` gibi bir ayarla eski sistemle yan yana denenebilir olmalı.

**Risk ve dikkat.** İskeletli modeller mobilde işlemci yükü getirir; LOD ve kare atlama kuralları korunmalı. Animasyonlar iskelete eşlenirken eklem açıları farklı yorumlanabilir; her sınıf ayrı test edilmeli. Lisans ve atıf `assets/CREDITS.md`'ye eklenmeli. Stil tutarlılığı (Decadence benzeri koyu, sıcak ışıklı dünya) korunmalı.

**Kabul.** Yan yana ekran görüntüsünde karakter kutu adam gibi görünmüyor. Mevcut animasyonlar yeni modelde kırılmadan oynuyor. Mobilde FPS düşüşü yüzde 10'u geçmiyor.

### 18. Silah tutuşları
**Öncelik:** P0 · **Dosyalar:** `04_rig.js`, `04b_anim.js`, `88_look.js`, `91_rig10.js` (`STANCE10`), `05_items.js` (silah tipleri)

**Durum.** Silahlar el kemiğine sabit bir ofsetle bağlanıyor ve tüm tipler için tutuş benzer. İki elli silahlarda (balta, büyük kılıç, asa) ikinci el silaha oturmuyor ve havada kalıyor. Yay tutuşunda kiriş çekme ve ok yerleştirme hareketi yok ya da çok kaba. Kalkan ve tek el silah kombinasyonunda kalkan kolunun duruşu sabit. 1.0.6'da sınıf duruşları eklendi ama silah tipine göre ayrışmadı.

**Neden önemli.** Silah tutuşu, karakterin gerçekten o silahı kullandığı hissini veren en görünür ayrıntı. Yanlış tutuş, iyi modellenmiş bir silahı bile oyuncak gibi gösterir. Saldırı animasyonlarının ikna ediciliği tutuşun doğruluğuna bağlı. Oyuncular yeni silah bulduğunda karakterin duruşunun değişmesini bekler. Bu, görsel kalite şikâyetlerinin karakter modelinden sonraki ikinci büyük kaynağı.

**Kök neden.** Silahlar sonradan eklendi ve her biri için ayrı tutuş tanımlanmadı. Ters kinematik (IK) sistemi yok; ikinci el yalnız açılarla konumlanabiliyor. Animasyonlar sınıfa göre yazıldı, silaha göre değil.

**Çözüm.** Her silah tipi için bir tutuş kaydı tanımla: `GRIP10={sword:{...},axe2:{...},bow:{...}}` biçiminde, ana el ofseti, ikinci el hedef noktası, duruş açıları ve saldırı yayı. İkinci el için iki kemikli basit bir analitik IK çözücü yaz (omuz-dirsek-bilek); hedef nokta silahın sap üzerindeki ikinci tutuş noktası olsun. Bu çözücü yalnız iki elli silahlarda ve yay germede çalışsın. Yay için hazırlıkta ikinci el kirişi geriye çekecek, bırakmada ileri sıçrayacak bir eğri tanımla. Kalkanlı duruşta kalkan kolu savunma açısında tutulsun, saldırıda hafifçe yana açılsın. Asa ve büyü silahları için tutuşta asanın ucu hafif öne eğik dursun ve büyüde yukarı kalksın. Silah değiştirildiğinde duruş 0,2 saniyelik bir harmanlamayla yeni tutuşa geçsin. Tüm tutuşlar sınıf duruşunun üstüne eklenen ofsetler olarak tasarlansın ki sınıf kimliği korunsun.

**Risk ve dikkat.** IK çözücü her karede çalışacağı için düşük maliyetli olmalı ve LOD'da uzak karakterlerde kapatılmalı. Aşırı açılar dirseği ters büktürebilir; açı sınırları konmalı. Uzak oyuncularda da aynı tutuşun görünmesi için silah tipi ağ paketine eklenmeli (zaten `w` alanı var). Madde 17'deki model geçişiyle uyumlu yazılmalı.

**Kabul.** İki elli silahlarda iki el sapın üzerinde duruyor. Yay atışında kiriş çekme hareketi görülüyor. Silah değiştirince duruş akıcı biçimde değişiyor.

### 19. Saldırı zamanlaması
**Öncelik:** P0 · **Dosyalar:** `04b_anim.js`, `07_combat.js`, `85_feel.js`, `90_flow10.js` (girdi tamponu), `91_rig10.js`

**Durum.** Saldırı animasyonları büyük ölçüde sinüs ya da doğrusal eğrilerle oynuyor ve hasar anı animasyonun belirli bir yüzdesinde tetikleniyor. Klasik "hazırlık → patlama → takip → toparlanma" (anticipation, strike, follow-through, recovery) ayrımı tüm saldırılarda net değil. Vuruş anında kısa bir duraksama ve kamera itişi var ama animasyon eğrisi o ana göre şekillenmemiş. Saldırı hızı arttıkça animasyon doğrusal hızlanıyor ve okunurluğu düşüyor. 1.0.6'daki girdi tamponu ve iptal pencereleri akışı iyileştirdi.

**Neden önemli.** Aksiyon oyunlarında vuruş hissi büyük ölçüde zamanlamadan gelir, efektten değil. Hazırlık evresi düşmanın ne yapacağını okumayı, oyuncunun da ritim kurmasını sağlar. Takip evresi ağırlık hissi verir; yoksa silah havada kesilir gibi durur. Hızlı saldırılarda bile tepe noktası korunmazsa hareket titreme gibi görünür. Bu, kullanıcının "animasyonlar yapay" şikâyetinin teknik çekirdeği.

**Kök neden.** Animasyonlar zaman parametresine bağlı basit formüllerle yazıldı. Eğri editörü ya da anahtar kare sistemi yok. Hasar anı ile animasyonun tepe noktası ayrı ayrı ayarlandı.

**Çözüm.** Her saldırı için dört evreli bir zaman profili tanımla: örneğin hazırlık yüzde 30, patlama yüzde 15, takip yüzde 25, toparlanma yüzde 30. Evrelere farklı kolaylaştırma eğrileri ver: hazırlıkta yavaş girip tutma, patlamada çok hızlı, takipte yumuşak yavaşlama. Hasar anını patlama evresinin sonuna bağla; böylece görsel tepe ile hasar aynı kare olur. Saldırı hızı arttığında evrelerin hepsini eşit kısaltmak yerine önce toparlanmayı, sonra hazırlığı kısalt; patlama evresi en son kısalsın. Toparlanma evresinde hareket ya da kaçış girdisi iptal penceresi olarak kullanılsın (mevcut tampon bu evreye bağlansın). Ağır silahlarda takip evresine gövde dönüşü ve hafif öne adım eklensin. Bu profiller veriden okunsun (`ATK10` tablosu) ki ayarlamak kod değiştirmeyi gerektirmesin. Kodeksteki "Formüller" sekmesine her yeteneğin evre sürelerini gösteren bir satır eklensin.

**Risk ve dikkat.** Hazırlık evresini uzatmak oyuncuya "geç tepki" hissi verebilir; ilk karede küçük bir hareket mutlaka olmalı. Saldırı hızının denge değerleri (saniye başına vuruş) değişmemeli. Online oyunda uzak oyuncunun saldırı damgası (`as`) yeni evrelere göre yorumlanmalı. Her sınıf için ayrı ayar gerekecek.

**Kabul.** Yavaş çekimde (zaman ölçeği 0,25) her saldırıda dört evre ayırt edilebiliyor. Hasar sayısı silahın tepe noktasıyla aynı anda çıkıyor. Saldırı hızı en yüksekken bile hareket titremiyor.

### 20. Düşman ve patron görsel çeşitliliği
**Öncelik:** P1 · **Dosyalar:** `02_data.js` (düşman tanımları), `04_rig.js`, `04d_models.js`, `57_bossroom.js`, `46_lords.js`, `88_look.js`

**Durum.** Düşmanların çoğu birkaç temel iskelet tipinin renk, ölçek ve aksesuar değişimiyle üretiliyor. Bölgeler arasında düşman siluetleri yeterince farklılaşmıyor. Patronlar büyük ölçüde büyütülmüş normal düşman görünümünde ve aşamalar arasında görsel dönüşüm sınırlı. Bazı düşmanlar GLB model kullanıyor ama stil tutarlılığı tam değil. Elit düşmanlar parlama ve etiketle ayrışıyor, siluetle değil.

**Neden önemli.** ARPG'lerde ilerlemenin hissedilmesi, yeni bölgelerde yeni yaratıklar görmekten geçer. Siluet çeşitliliği savaşta okunurluk sağlar: oyuncu düşmanın türünü bir bakışta tanımalı. Patronlar bölümün doruk noktası ve görsel olarak "özel" hissettirmeli. 250 katlık bir yapıda tekrar hissi en büyük terk nedenlerinden biri. Diyarlar haritayı çeşitlendirdi ama düşmanlar aynı kalırsa etki yarım kalır.

**Kök neden.** Düşmanlar hızlı çoğaltılabilmek için parametrik üretildi. Model üretimi zaman alıyor ve harici varlık kullanımı sınırlı tutuldu. Patron tasarımı mekanik odaklı yapıldı, görsel kimlik ikinci planda kaldı.

**Çözüm.** Her diyar teması (12 tema) için en az iki "imza düşman" tanımla: siluetiyle ayırt edilebilen, temaya ait (tapınakta heykel muhafız, ormanda kök canavarı, mağarada kristal böcek gibi) yaratıklar. Bunlar mevcut rig sistemine yeni parça kombinasyonları ve oranlarla eklenebilir, yeni animasyon gerekmez. Her düşman ailesine bir okunurluk kuralı ver: yakın dövüşçüler alçak ve geniş, menzilliler ince ve uzun, büyücüler parlayan uçlu. Patronlar için her aşamada görsel değişim tanımla: zırh parçası düşmesi, renk ve ışık değişimi, boyut artışı. Patron girişlerine kısa bir sinematik duruş (kamera yaklaşması ve isim kartı) eklenmiş durumda; bunu patrona özgü bir hareketle zenginleştir. CC0 lisanslı modeller kullanılacaksa tek bir stil ailesinden seçilsin. Düşman listesi ve hangi temada çıktıkları `docs/` altında bir tabloyla belgelenip kodeksle tutarlı tutulsun. Elitlerde siluet farkı için ek bir aksesuar (boynuz, taç, pelerin) parlamaya eşlik etsin.

**Risk ve dikkat.** Yeni düşman parçaları çizim çağrısını artırabilir; aynı ailedeki düşmanlar malzeme paylaşmalı. Okunurluk kuralları renk körlüğü modunda da geçerli olmalı. Patron görsel değişimleri online oyunda tüm istemcilerde eşzamanlı görünmeli. Yaratık tasarımları jenerik fantastik klişelerden kaçınmalı.

**Kabul.** Her diyar temasında en az iki benzersiz siluetli düşman var. Oyuncu, ekran görüntüsünde düşman türlerini renk olmadan ayırt edebiliyor. Her patronun en az bir aşama değişiminde görsel dönüşümü var.

### 21. Düz arazi ve kutu hissi
**Öncelik:** P1 · **Dosyalar:** `06_world.js`, `24_layouts.js`, `24b_regions.js`, `25_world.js`, `75_biomes.js`, `84_regions2.js`

**Durum.** Bütün katlar tek bir yatay düzlemde ve ızgara tabanlı kuruluyor. 0.9.9 diyarları tapınak, şehir, köy, orman ve mağara düzenleri ile çok bölümlü devasa katlar getirdi ve koridor-labirent hissini ciddi biçimde azalttı. Yine de yükseklik farkı (merdiven, rampa, teras, çukur) neredeyse yok. Duvarlar dikey kutular ve köşeler hep dik açılı. Uzaktan bakıldığında harita hâlâ "kutulardan yapılmış bir düzlem" olarak okunabiliyor.

**Neden önemli.** Yükseklik farkı, aynı alanı çok daha zengin ve gerçek hissettirir. Teraslar ve çukurlar savaşa taktik derinlik katar: yukarıdaki okçu, aşağıdaki kalabalık gibi. Dikey modda kamera daha yukarıdan baktığı için düzlük daha belirgin görünüyor. Görsel referans (Disco Elysium, yağmurlu banliyö, eski taş yapılar) katmanlı ve düzensiz mekânlar istiyor. Diyar çeşitliliğinin bir sonraki adımı bu.

**Kök neden.** Çarpışma, yol bulma ve mini harita ızgaraya dayanıyor ve hepsi tek yüksekliği varsayıyor. Yükseklik eklemek bu sistemlerin hepsine dokunmayı gerektiriyor. Mermi ve alan etkileri de düzlem varsayımıyla yazıldı.

**Çözüm.** Tam üç boyutlu arazi yerine "görsel yükseklik + mantıksal düzlem" yaklaşımıyla başla: oyun mantığı düzlemde kalsın, ama zemin karolarına küçük yükseklik farkları ve kenarlarda basamak görünümü verilsin. Karakterlerin ve düşmanların `y` değeri o karonun görsel yüksekliğini takip etsin; ağ paketinde zaten `y` alanı var. Teraslar için ızgaraya "seviye" bilgisi eklensin ve seviyeler arası geçiş yalnız rampa ya da merdiven karolarından mümkün olsun. Yol bulma, seviye farkı birden büyük komşuları geçilmez sayarak bu kuralı kolayca uygular. Mermiler ve alan etkileri bu aşamada yükseklikten etkilenmesin; yalnız görsel olarak karonun yüksekliğinde patlasınlar. Duvar köşelerinde pah, yıkık kenar ve düzensiz taş dizileri için birkaç varyant geometri eklensin. Diyar üreticileri (`GEN9`) bu yeni karoları kullanmak üzere genişletilsin: tapınakta basamaklı sunak, şehirde yükseltilmiş meydan, mağarada çukur. İlk deneme tek bir temada yapılıp oynanış testi sonrası yayılsın.

**Risk ve dikkat.** Yükseklik farkı kamera açısında bazı alanları gizleyebilir; duvar saydamlaştırma kuralları güncellenmeli. Mini harita seviyeleri ayırt edecek biçimde çizilmeli. Online oyunda `y` değeri yeni anlamıyla tutarlı gönderilmeli. Çarpışma hataları (madde 34) bu değişiklikle birlikte ele alınmalı.

**Kabul.** En az iki diyar temasında görünür yükseklik farkları var. Karakterler basamakları çıkarken doğal görünüyor. Yol bulma ve çarpışma yeni karolarla hata vermiyor.

### 22. Işık mimarisi ve profil farkı
**Öncelik:** P1 · **Dosyalar:** `03_engine.js` (renderer, ton eşleme, bloom), `17_gfx.js`, `89_perf10.js` (`addLight`, `updateLights`), `88_look.js` (kenar ışığı)

**Durum.** Yüksek profil masaüstünde fiziksel tabanlı malzeme, bloom ve daha zengin ışık kullanıyor; mobil ve APK otomatik olarak orta profilde. Orta profilde ortam haritası (environment map) yok ve metal ya da parlak yüzeyler düz görünüyor. Dinamik ışıklar sabit bir havuzdan en yakın birkaçına dağıtılıyor ve sınırda ışığın aniden yanıp sönmesi görülebiliyor. Kenar ışığı (rim) gölgelendirici enjeksiyonuyla ekleniyor. Bölge geçişlerinde ışık ve sis ayarları anlık değişiyor.

**Neden önemli.** Hedef estetik (lacivert-turkuaz gökyüzü, sıcak sarı iç mekân ışıkları, fosforlu turkuaz vurgular) büyük ölçüde ışığa dayanıyor. Oyuncuların çoğu mobilde, yani orta profilde oynuyor ve en iyi görüntüyü hiç görmüyor. Işık havuzundaki ani geçişler göz yoran bir titreşim üretiyor. Bölge geçişindeki ani ışık değişimi geçişi kopuk hissettiriyor. Iyi ışık, düşük poligonlu modelleri bile güzel gösterebilir.

**Kök neden.** Mobil performans kaygısıyla orta profil agresif biçimde sadeleştirildi. Işık havuzu, ışık sayısını sınırlamak için hızlı çözüm olarak yazıldı. Bölge ayarları sabit tablolardan okunup doğrudan atanıyor.

**Çözüm.** Orta profile çok küçük (32×32 ya da 64×64) önceden hesaplanmış bir ortam haritası ekle; her diyar teması için bir tane, gökyüzü ve iç mekân ışık rengiyle boyanmış. Bu, metal ve ıslak taş yüzeylerine neredeyse bedava bir parlaklık getirir. Işık havuzunda ani geçiş yerine yoğunluğu 0,25 saniyede yumuşakça artıran ve azaltan bir geçiş ekle. Havuz önceliği yalnız uzaklığa değil ışığın önemine (oyuncu yeteneği, patron, meşale) göre de belirlensin. Bölge ve diyar geçişlerinde sis rengi, ortam ışığı ve ton eşleme pozlaması 1,5 saniyede harmanlansın. Diyar temalarına bir "imza ışık" tanımla: her temada baskın bir ışık rengi ve bir vurgu rengi (örneğin turkuaz sülfür parlaması). Mobilde bloom yerine çok ucuz bir alternatif (parlak nesnelerin etrafına küçük billboard halesi) değerlendirilsin. Her değişiklik orta profilde mobil ölçüm rotasıyla (madde 14) sınansın.

**Risk ve dikkat.** Ortam haritası bazı malzemeleri aşırı parlak yapabilir; malzeme başına yoğunluk ayarı gerekir. Işık geçişleri, hızlı yetenek efektlerinde gecikme hissi vermemeli; patlama ışıkları anlık kalmalı. Pozlama harmanlaması karanlık bölgelerde göz alışması gibi hissettirmeli, abartılmamalı. Renk yönetimi madde 9'daki yükseltmeyle birlikte değişebilir.

**Kabul.** Orta profilde metal ve ıslak yüzeylerde yansıma görülüyor. Işık havuzu sınırında yanıp sönme yok. Bölge geçişlerinde ışık ve sis yumuşakça değişiyor.

### 23. Erken oyunda efekt kakofonisi
**Öncelik:** P1 · **Dosyalar:** `07e_vfx.js`, `62_impact.js`, `85_feel.js`, `03b_vfxtex.js`, `89_perf10.js`

**Durum.** Vuruş, element, kritik, ölüm, parçalanma ve yetenek efektleri birbirinden bağımsız modüllerde üretiliyor. Erken oyunda bile tek bir vuruş birden çok parlama, kıvılcım, sayı, kamera sarsıntısı ve ses tetikleyebiliyor. Kalabalık savaşlarda ekran parçacık ve parlama bulutuna dönüşüyor ve düşmanların telgrafları kayboluyor. Efektlerin bir önem hiyerarşisi ya da bütçesi yok. Oyuncunun kendi efektleri ile düşman efektleri arasında renk ve parlaklık ayrımı net değil.

**Neden önemli.** Okunurluk, aksiyon oyununun temelidir; oyuncu tehlikeyi göremezse ölüm haksız hisseder. Erken oyunda çok fazla efekt, ilerledikçe güçlenme hissini de öldürür, çünkü başlangıç zaten "tepe noktasında". Parçacık yükü mobilde kare hızını düşürür. Görsel gürültü, hedef estetiğin sakin ve melankolik tonuyla çelişiyor. Path of Exile'ın bile en çok eleştirilen yanı bu.

**Kök neden.** Her vuruş hissi turu kendi efektini ekledi, eskiyi azaltmadı. Efektler için merkezi bir yönetici ve bütçe yok. Güç ilerlemesi efekt yoğunluğuyla ilişkilendirilmedi.

**Çözüm.** Merkezi bir efekt bütçesi kur: kare başına en fazla belirli sayıda parlama, parçacık patlaması ve kamera sarsıntısı. Her efekte bir öncelik ver: düşman telgrafı en yüksek, oyuncu hasarı alma ikinci, kritik ve öldürme üçüncü, sıradan vuruş en düşük. Bütçe dolunca düşük öncelikli efektler atlanır ya da küçültülür. Efekt yoğunluğunu oyuncu seviyesine ve ekipman gücüne bağla: Lv 1–10'da sade kıvılcım ve sayı, ilerledikçe element izleri ve büyük patlamalar açılsın. Düşman efektleri için ayrı bir renk ailesi (sıcak kırmızı-turuncu kenarlı) ve her zaman en üstte çizilen telgraf katmanı tanımla. Ayarlara "efekt yoğunluğu" (düşük, normal, yüksek) seçeneği eklensin; mevcut ayarlarla birleştirilsin. Kamera sarsıntısı zaten tavanlı; aynı tavan mantığı parlamalara da uygulanabilir. Kalabalık bir dalganın önce/sonra ekran görüntüleri karşılaştırılsın.

**Risk ve dikkat.** Efektleri azaltmak vuruş hissini zayıflatabilir; kritik ve öldürme anları korunmalı. Öncelik sistemi online oyunda uzak oyuncunun efektlerini gereğinden fazla bastırmamalı. Bütçe sayısı cihaz profiline göre değişmeli. Oyuncuların "güçlü hissetme" geri bildirimi takip edilmeli.

**Kabul.** Kalabalık bir dalgada düşman telgrafları her zaman görülebiliyor. Lv 1 ile Lv 40 arasında efekt yoğunluğu belirgin biçimde artıyor. Efekt yoğunluğu ayarı çalışıyor ve kare hızına yansıyor.

### 24. Arayüz görsel tutarsızlığı
**Öncelik:** P2 · **Dosyalar:** `src/style.css`, `09_ui.js`, `09a_hudimg.js`, `09c_icons.js`, `44_icons.js`, `48_ui2.js`, `53_design.js`, `73_front.js`

**Durum.** Arayüz farklı dönemlerde farklı görsel dillerle yapıldı: bazı paneller görsel çerçeveli (`09a_hudimg`), bazıları düz CSS kutuları. İkon setleri iki ayrı kaynaktan geliyor (`09c_icons` ve `44_icons`) ve çizgi kalınlıkları, perspektifleri farklı. Yazı boyutları ve boşluklar paneller arasında tutarsız. Düğme stilleri en az dört farklı biçimde. Bazı paneller mobilde dokunmatik hedef boyutu için büyütülmüş, bazıları değil.

**Neden önemli.** Arayüz, oyuncunun oyunla en çok etkileşime girdiği yüzey ve kalite algısını güçlü biçimde etkiliyor. Tutarsız görsel dil oyuna "yamalı" bir his veriyor. Envanter, yetenek ağacı ve üretim panelleri uzun süre bakılan ekranlar. Yeni panel ekleyen bir geliştirici hangi stili izleyeceğini bilmiyor. Mağaza ekran görüntülerinde arayüz tutarlılığı profesyonellik işareti.

**Kök neden.** Bir tasarım sistemi (bileşen kitaplığı, değişkenler, kurallar) hiç tanımlanmadı. Her tur kendi ihtiyacı için hızlı stil yazdı. İkonlar farklı zamanlarda farklı yöntemlerle üretildi.

**Çözüm.** Önce küçük bir tasarım sistemi belgesi yaz (`docs/ARAYUZ.md`): renk paleti, yazı tipi ölçeği (4–5 boyut), boşluk ölçeği, köşe yuvarlaklığı, çerçeve stili ve düğme türleri. Bu değerler CSS değişkenlerine dönüşsün (madde 3 ile birlikte). Ortak bileşen sınıfları tanımla: `.km-panel`, `.km-btn`, `.km-btn--primary`, `.km-tab`, `.km-tooltip`. Mevcut paneller bu sınıflara tek tek taşınsın; en çok kullanılan dört panel (envanter, karakter, yetenek, harita) önce. İkonlar için tek bir stil kuralı belirlensin (çizgi kalınlığı, ışık yönü, arka plan) ve en çok görülen ikonlar bu kurala göre yeniden üretilsin. Dokunmatik hedefler en az 44 piksel olacak şekilde tüm düğmelere tek bir kuralla uygulansın. Decadence estetiğine uygun olarak paneller koyu lacivert zemin, sıcak sarı vurgular ve ince turkuaz kenar çizgileriyle tanımlanabilir. Her taşıma sonrası `tools/qa.py` ile çakışma testi ve ekran görüntüsü karşılaştırması yapılsın.

**Risk ve dikkat.** Kapsamlı arayüz değişikliği alışkın oyuncuları şaşırtabilir; düzen değil yalnız stil değişmeli. Panel boyutları değişirse mobil düzen bozulabilir. Görsel çerçeveli paneller (görsel tabanlı) ile CSS paneller arasında geçiş dengeli yapılmalı. İkon yeniden üretimi zaman alıcı; önceliklendirilmeli.

**Kabul.** Tasarım sistemi belgesi var ve dört ana panel bu sisteme uyuyor. Tüm düğmeler en fazla üç stilden birini kullanıyor. Mobilde hiçbir dokunmatik hedef 44 pikselden küçük değil.

---

## D. Oynanış ve denge

### 25. Lv 1–20 güç eğrisi
**Öncelik:** P1 · **Dosyalar:** `28_balance.js`, `67_balance.js`, `05_items.js`, `02_data.js`, `84_regions2.js` (Ruh Yoldaşı ödülü)

**Durum.** Oyunun ilk saatinde oyuncu çok hızlı güçleniyor ve düşmanlar kolayca eriyor. Ruh Yoldaşı (pet) bu yüzden 1. bölümün 25. katına ödül olarak taşındı; bu doğru yönde bir adımdı. Yine de başlangıç ekipmanı, ilk yetenekler ve erken ganimet birlikte ilk 10 katı fazla kolay yapıyor olabilir. Zorluğun ne zaman ve nasıl arttığı sayısal olarak modellenmedi. Erken ölümlerin sayısı ve nedeni bilinmiyor.

**Neden önemli.** İlk saat oyuncunun oyunu öğrendiği ve ona bağlandığı dönem. Çok kolay bir başlangıç, mekaniklerin öğrenilmesini engeller ve sonraki zorluk sıçramasını haksız gösterir. Çok zor bir başlangıç ise yeni oyuncuyu kaçırır. Güç eğrisi, ganimetin anlamlı hissettirilmesinin temeli: her yeni eşya fark yaratmalı. Bu eğri bütün oyunun ritmini belirliyor.

**Kök neden.** Denge değerleri farklı turlarda (`28_balance`, `67_balance`) yamalarla ayarlandı. Oyuncu gücü ile düşman gücünü aynı grafikte gösteren bir model yok. Test oynanışları çoğunlukla geliştirme kısayollarıyla yapıldı.

**Çözüm.** Bir simülasyon betiği yaz: belirli bir seed ile oyuncunun her seviyedeki ortalama ekipman gücünü (`makeGear` üzerinden) ve düşmanların her kattaki ortalama can ve hasarını hesaplayıp tablo olarak çıkarsın. Bu tablodan iki ölçü türet: "bir düşmanı öldürme süresi" ve "oyuncunun ölme süresi"; ikisinin oranı katlar boyunca bir zorluk eğrisi verir. Hedef eğri tanımla: ilk 3 kat öğretici (oran yüksek), 4–10 arası yavaş yükselen, 10'dan sonra bölüm patronlarında tepe ve ardından küçük bir rahatlama. Başlangıç ekipmanının gücünü ve erken ganimet nadirlik oranlarını bu hedefe göre ayarla. Erken oyunda düşman çeşitliliği (madde 35) zorluğu sayıdan değil davranıştan getirsin. Kodeksteki "Formüller" sekmesine bu eğrinin özetini ekle. Değişiklikten sonra gerçek bir oyuncunun (kullanıcı) ilk bir saatlik oturumunda ölüm sayısı ve süresi not edilsin. Hedef: ilk 10 katta bir ila üç ölüm, ama sürekli "kıl payı" anlar.

**Risk ve dikkat.** Mevcut oyuncuların kayıtları yeni dengeyle farklı hissedebilir; değişiklik notlarında açıklanmalı. Çok oyunculu oyunda zorluk ölçeklemesi (madde 32) bu eğriyle uyumlu olmalı. Sınıflar arasında erken oyun gücü farklı olabilir; her sınıf ayrı simüle edilmeli. Sayısal hedefler tahmini; oyun testleriyle doğrulanmalı.

**Kabul.** Simülasyon betiği depoda ve her derlemede tablo üretebiliyor. İlk 10 katın zorluk eğrisi hedefe yakın. Yeni bir oyuncu ilk 10 katı "çok kolay" bulmuyor.

### 26. Eşya özelliklerinin şişkinliği
**Öncelik:** P1 · **Dosyalar:** `05_items.js` (`makeGear`, affix tabloları), `07g_mythic.js`, `54_craft.js`, `09_ui.js` (ipuçları)

**Durum.** Eşyalarda yüzlerce olası özellik (affix) var ve nadir eşyalar çok sayıda satır taşıyabiliyor. Birçok özellik birbirine çok benzer ya da yalnız küçük yüzdelik artış sağlıyor. Oyuncu bir eşyanın öncekinden iyi olup olmadığını hızlıca anlayamıyor. Karşılaştırma ipucu var ama çok satırlı eşyalarda okunurluğu düşük. Bazı özelliklerin oyundaki etkisi belirsiz ya da ölçülemiyor.

**Neden önemli.** ARPG'lerde ganimet döngüsünün kalbi "bu eşya benim için iyi mi?" sorusunun anında yanıtlanması. Şişkin özellik listesi bu kararı yorucu hale getirir ve oyuncu eşyaları okumayı bırakır. Benzer özellikler build çeşitliliğini artırmak yerine gürültü ekler. Mobilde uzun ipuçları ekranı kaplıyor. Path of Exile bile bu karmaşıklık nedeniyle yeni oyuncu kaybettiğini kabul ediyor.

**Kök neden.** Her içerik turu yeni özellikler ekledi ama eski benzerleri birleştirmedi. Özellik tasarımında "anlamlı karar" ölçütü uygulanmadı. Değerlerin aralıkları denge modeline bağlı değil.

**Çözüm.** Önce özellik envanteri çıkar: tüm affix'leri kategori (saldırı, savunma, yardımcı, element, yetenek), tetiklenme sıklığı ve ortalama güç katkısına göre bir tabloya dök. Aynı etkiyi farklı adla veren özellikleri birleştir ve tek bir özellik ailesi altında kademelendir. Her eşyanın gösterimini iki katmana ayır: üstte "özet güç" (tek bir sayı ve takılı eşyaya göre yeşil/kırmızı ok), altta ayrıntılı satırlar. Özet güç, karakterin seçili yeteneği ve sınıfına göre ağırlıklandırılmış bir formülle hesaplansın. Eşya başına satır sayısı nadirliğe göre sınırlandırılsın (örneğin sihirli 2, nadir 4, efsanevi 5 ve bir benzersiz etki). Düşük katkılı özellikler (yüzde 1–2 gibi) ya kaldırılsın ya da daha anlamlı değerlere çekilsin. Kodekse her özellik ailesinin açıklaması eklensin. Mobilde ipucu, önce özet gücü gösterip dokunarak ayrıntıya açılsın.

**Risk ve dikkat.** Var olan eşyalar şema değişikliğiyle bozulmamalı; kayıt göçü (madde 6) ile eski özellikler yeni ailelere eşlenmeli. Özet güç formülü yanıltıcı olabilir; oyuncu ayrıntıya her zaman erişebilmeli. Birleştirme bazı niş build'leri zayıflatabilir. Değişiklik tek seferde değil, kategori kategori yapılmalı.

**Kabul.** Toplam özellik sayısı belirgin biçimde azalmış ve benzer özellik kalmamış. Her eşya ipucunda tek bakışta iyi/kötü kararı verilebiliyor. Eski kayıtlar yeni şemayla sorunsuz açılıyor.

### 27. Üretimin şeffaflığı ve derinliği
**Öncelik:** P2 · **Dosyalar:** `54_craft.js`, `05_items.js`, `07g_mythic.js`, `09_ui.js`

**Durum.** Üretim (craft) sistemi eşya yükseltme, özellik yeniden atma ve bazı özel tarifler içeriyor. Bir işlemin sonucu olarak hangi olasılıkların var olduğu oyuncuya gösterilmiyor. Maliyetler ve olası sonuçlar arasındaki ilişki deneme yoluyla öğreniliyor. Hedefli üretim (belirli bir özelliği kilitleme ya da seçme) sınırlı. Üretim malzemelerinin kaynağı ve değeri net değil.

**Neden önemli.** Üretim, şanssız ganimeti telafi etmenin ve build'i ince ayarlamanın yolu. Şeffaf olmayan bir sistem oyuncuya kumar gibi gelir ve kaynak harcamaktan kaçınılır. Hedefli üretim, oyun sonunda uzun vadeli hedefler yaratır. Malzemelerin değeri net olmazsa ekonomi (madde 29) dengesizleşir. İyi bir üretim sistemi oyuncuya "neredeyse oldu" hissini yaşatır.

**Kök neden.** Üretim sistemi parça parça eklendi ve olasılık hesabı arayüze taşınmadı. Hedefli üretim mekaniği tasarlanmadı. Malzeme düşme oranları ayrı bir dengeleme yapılmadan belirlendi.

**Çözüm.** Her üretim işleminin önizleme panelinde olası sonuçlar ve olasılıkları göster: örneğin "yeniden at: 4 özellik, her biri şu havuzdan, ortalama değer aralığı". Özellik kilitleme mekaniği ekle: bir özelliği kilitlemek daha pahalı bir malzemeyle mümkün olsun ve kilitli özellik yeniden atmada korunsun. "Kader" ya da "talih" sayacı tanımla: başarısız denemeler bir sonraki denemede iyi sonuç olasılığını hafifçe artırsın (sahte rastgelelik). Malzemelerin hangi kaynaklardan (kat, düşman türü, söküm) geldiğini kodekste ve malzeme ipucunda göster. Üretim geçmişini panelde tut (son 10 işlem ve sonuçları). Hedefli tarifler için bölüm patronlarından düşen nadir "kalıplar" ekle: belirli bir özellik ailesini garanti eden tarifler. Simülasyon betiği (madde 25) üretim maliyeti ile beklenen güç artışını da ölçsün. Arayüz mobilde tek ekrana sığacak şekilde tasarlansın.

**Risk ve dikkat.** Olasılıkları göstermek bazı oyuncuları sistemi "çözüp" optimize etmeye iter; bu kabul edilebilir bir sonuç. Kilitleme ekonomiyi kırabilir; maliyet dikkatle ayarlanmalı. Sahte rastgelelik sayacı kayda yazılmalı ve oturumlar arası korunmalı. Online oyunda üretim tamamen yerel kalmalı.

**Kabul.** Her üretim işleminin önizlemesinde sonuç olasılıkları görülebiliyor. Özellik kilitleme çalışıyor ve kayıtta korunuyor. Malzeme kaynakları kodekste listeleniyor.

### 28. Build dengesinin ölçülememesi
**Öncelik:** P2 · **Dosyalar:** `07b_skills.js`, `07c_mastery.js`, `07f_ilah.js`, `29_godhood.js`, `28_balance.js`, `67_balance.js`

**Durum.** Oyunda birçok sınıf, yetenek, ustalık ağacı, ilah ve tanrısallık sistemi var ve bunların birleşimleri çok sayıda build üretiyor. Hangi build'in diğerlerinden çok güçlü ya da çok zayıf olduğu ölçülmüyor. Denge değişiklikleri hissiyata ve kullanıcı geri bildirimine dayanıyor. Bazı yetenek ya da ustalık kombinasyonlarının beklenmedik çarpan etkileşimleri (sonsuz döngü, aşırı hasar) olabilir. Kodeksteki "Formüller" sekmesi formülleri gösteriyor ama karşılaştırma yapmıyor.

**Neden önemli.** Tek bir build'in baskın olması diğer içerikleri anlamsızlaştırır. Çok zayıf build'ler oyuncuya haksızlık hissi verir, özellikle o build'e zaman yatırdıysa. Online oyunda (özellikle arena) dengesizlik daha belirgin hissedilir. Beklenmedik çarpan etkileşimleri hem dengeyi hem performansı (sonsuz efekt) bozabilir. Ölçüm olmadan yapılan denge ayarları bir sorunu düzeltip başkasını yaratır.

**Kök neden.** Sistemler bağımsız turlarda eklendi ve etkileşimleri birlikte test edilmedi. Otomatik bir savaş simülatörü yok. Formüller koda gömülü ve tek bir yerden okunamıyor.

**Çözüm.** Başsız (render'sız) bir savaş simülatörü yaz: belirli bir build (sınıf, yetenekler, ustalık seçimleri, ekipman profili) ile standart bir hedef kuklasına ve standart bir düşman dalgasına karşı 60 saniyelik savaş simülasyonu yapsın. Çıktılar: saniye başına hasar, alınan hasar, kaynak kullanımı ve ölüm süresi. Her sınıf için üç ila beş temsili build tanımla ve simülatörü bunlar üzerinde çalıştır. Sonuçları bir tablo olarak `docs/` altına yazan bir betik ekle; her denge değişikliğinden sonra yeniden çalıştırılsın. Aykırı değerler (ortalamanın iki katı üstü ya da yarısı altı) otomatik işaretlensin. Çarpan etkileşimleri için tavan kuralları (hasar çarpanı üst sınırı, efekt tetikleme sıklığı sınırı) merkezi bir yerde tanımlansın. Simülatör `stepSim10` ve mevcut oyun kodunu kullanacağı için ayrı bir denge modeli yazmaya gerek kalmaz. Kodeksteki Formüller sekmesine "build karşılaştırma" görünümü eklenebilir.

**Risk ve dikkat.** Simülatör gerçek oynanışı tam yansıtmaz (konumlanma, kaçış); yalnız göreli karşılaştırma için kullanılmalı. Başsız çalıştırma için bazı DOM ve render bağımlılıklarının atlanması gerekebilir. Tavan kuralları bazı eğlenceli kombinasyonları öldürebilir; dikkatli seçilmeli. Simülatör sürekli entegrasyonda yavaş çalışabilir; isteğe bağlı olmalı.

**Kabul.** Her sınıf için temsili build'lerin simülasyon tablosu var. Aykırı build'ler işaretleniyor ve ilgili ayarlar yapılmış. Hiçbir kombinasyon sonsuz döngü ya da sınırsız hasar üretmiyor.

### 29. Para birimi ve ekonomi enflasyonu
**Öncelik:** P2 · **Dosyalar:** `08_events.js` (altın toplama), `54_craft.js`, `45_town3.js` (kasaba tüccarları), `50_season.js`, `52_sefer.js`

**Durum.** Altın, üretim malzemeleri, sezon puanları ve çeşitli özel para birimleri var. Altın kazanımı katlarla birlikte artıyor ama harcama yerleri sınırlı ve sabit maliyetli. Oyun ortasında altının anlamını yitirdiği bir noktaya gelinmesi muhtemel. Para birimlerinin birbirine dönüşümü ve hangi para biriminin ne için kullanıldığı net değil. Ekonominin akışı (kaynaklar ve harcama noktaları) modellenmedi.

**Neden önemli.** Anlamsız bir para birimi, ganimet düştüğünde duyulan heyecanı azaltır. Çok sayıda para birimi kafa karıştırır ve envanteri doldurur. Harcama noktaları az olursa oyuncu biriktirir ve ilerleme hissi kaybolur. İyi tasarlanmış bir ekonomi oyun sonu döngüsünü (madde 31) besler. Online oyunda takas eklenirse dengesiz ekonomi hızla bozulur.

**Kök neden.** Para birimleri farklı sistemlerle birlikte eklendi. Altın kaynakları ve harcama noktaları birlikte dengelenmedi. Ekonomi için bir simülasyon ya da ölçüm yok.

**Çözüm.** Önce ekonomi haritası çıkar: her para biriminin kaynakları (nereden ve ne hızla geliyor) ve harcama noktaları (nereye ve ne kadar gidiyor). Simülasyon betiği (madde 25) her kat için ortalama altın kazanımını ve beklenen harcamayı hesaplasın. Altın için ölçeklenen harcama noktaları ekle: üretim maliyetleri seviyeyle artsın, kasabada kozmetik ve kolaylık hizmetleri (ek envanter, renk boyası, yeniden adlandırma) bulunsun. Tamir ya da ölüm cezası (madde 33) altını anlamlı bir harcamaya dönüştürebilir. Gereksiz para birimlerini birleştir; hedef en fazla üç ana para birimi: altın, üretim özü ve sezon puanı. Her para biriminin ipucunda ne için kullanıldığı yazsın. Kasabada bir "talep panosu" (günlük değişen alım fırsatları) ekonomiye hareket katabilir. Takas sistemi eklenecekse bu dengeleme önce yapılmalı.

**Risk ve dikkat.** Para birimlerini birleştirmek kayıt göçü gerektirir. Ölüm cezası olarak altın kesmek oyuncuları kızdırabilir; oran dikkatli belirlenmeli. Kozmetik satışı ileride gerçek parayla karıştırılmamalı. Ekonomi değişiklikleri mevcut oyuncuların birikimlerini değersizleştirmemeli.

**Kabul.** Ekonomi haritası belgelenmiş. Oyunun her aşamasında altının anlamlı bir harcama noktası var. Para birimi sayısı azaltılmış ve her birinin amacı net.

### 30. Patron tasarımı ve telgraflar
**Öncelik:** P1 · **Dosyalar:** `57_bossroom.js`, `46_lords.js`, `24b_regions.js` (`bossGen9`), `84_regions2.js`, `90_flow10.js`

**Durum.** Her bölümün sonunda ve belirli katlarda patronlar var; 0.9.9 ile patron katları devasa arenalara dönüştü. Patronların çoğu büyütülmüş can havuzu ve birkaç özel saldırıyla çalışıyor. Saldırı telgrafları (yerdeki uyarı alanları, hazırlık animasyonları) bazı saldırılarda var ama tutarlı değil. Aşama geçişleri (can yüzdesine göre yeni davranış) sınırlı. Patron ölümü sonrası ödül ve kutlama anı 1.0.6'da iyileştirildi.

**Neden önemli.** Patronlar bir bölümün doruk noktası ve oyuncunun build'ini sınadığı an. Uzun ve tekdüze bir can havuzunu eritmek sıkıcıdır. Belirsiz telgraflar haksız ölümlere yol açar. İyi bir patron savaşı mekanik öğretir: kaçınma, konumlanma, zamanlama. Akılda kalan patronlar oyunun kimliğini oluşturur.

**Kök neden.** Patronlar normal düşman sisteminin üzerine kuruldu. Telgraf sistemi her saldırı için ayrı ayrı yazıldı. Aşama tasarımı için ortak bir yapı yok.

**Çözüm.** Patronlar için ortak bir saldırı tanımı yapısı kur: her saldırının telgraf süresi, telgraf şekli (daire, koni, çizgi, halka), hasar alanı ve bekleme süresi veriden okunsun. Telgraflar tek bir görsel dille (yerde doldurulan kırmızı-turuncu alan ve kenar parlaması) çizilsin ve efekt bütçesinden (madde 23) muaf olsun. Her patrona en az üç aşama tanımla: yüzde 100–66, 66–33 ve 33–0; her aşamada yeni bir saldırı ya da mevcut saldırıların birleşimi gelsin. Aşama geçişinde kısa bir dokunulmazlık ve görsel dönüşüm (madde 20) oyuncuya nefes aldırsın. Arena kenarlarına aşamaya göre değişen tehlikeler (çöken zemin, düşen kaya) eklenebilir. Patron can havuzu, çok oyunculu oyunda oyuncu sayısına göre ölçeklensin (madde 32). Her patronun saldırı listesi ve aşamaları kodekste "Patronlar" bölümünde anlatılsın. İlk olarak 1. bölüm patronu bu yapıya taşınıp oynanış testi yapılsın.

**Risk ve dikkat.** Telgraf süreleri çok uzun olursa savaş kolaylaşır, çok kısa olursa mobilde tepki imkânsız olur; mobil için ayrı ayar gerekebilir. Online oyunda telgraflar tüm istemcilerde aynı anda görünmeli; oda sahibi otoritesi korunmalı. Aşama geçişindeki dokunulmazlık hasar sayılarıyla net gösterilmeli. Patron sayısı fazla olduğu için taşıma kademeli yapılmalı.

**Kabul.** Tüm patron saldırılarında tutarlı telgraf var. Her bölüm patronunun en az üç aşaması var. Oynanış testinde "nereden geldiğini anlamadım" türü ölümler azalmış.

### 31. Oyun sonu döngüsü
**Öncelik:** P2 · **Dosyalar:** `19_ascend.js`, `29_godhood.js`, `50_season.js`, `52_sefer.js`, `24b_regions.js`

**Durum.** 250 katlık ana yapı, yükseliş (ascend), tanrısallık, sezon ve haftalık sefer sistemleri var. Ancak 250. kattan ya da ana hikâyeden sonra oyuncunun neden oynamaya devam edeceği net değil. Yükseliş katları zorluğu artırıyor ama içerik çeşitliliğini artırmıyor. Haftalık sefer tekrar oynanabilirlik sağlıyor ama tek bir mod. Oyun sonu hedefleri (belirli bir eşya avı, sıralama, koleksiyon) yapılandırılmamış.

**Neden önemli.** ARPG'lerin uzun ömrü oyun sonu döngüsüne bağlıdır; Diablo ve Path of Exile oyuncularının çoğu zamanı orada geçirir. Net bir oyun sonu yoksa oyuncu hikâyeyi bitirince bırakır. Oyun sonu, build ve üretim sistemlerinin asıl anlam kazandığı yer. Sezon sistemi oyun sonu döngüsüyle bağlanmazsa yalnız takvim olarak kalır. Online co-op için de ortak hedefler oyun sonunda önem kazanır.

**Kök neden.** İçerik büyük ölçüde doğrusal ilerleme (katlar) olarak tasarlandı. Oyun sonu sistemleri ayrı ayrı eklendi ve birbirine bağlanmadı. Hedef koyma mekanizması (görev panosu, harita değiştiricileri) yok.

**Çözüm.** Bir "harita değiştirici" sistemi tasarla: oyun sonunda oyuncu katlara (ya da diyarlara) değiştiriciler ekleyebilsin, örneğin düşmanlar ek element hasarı yapar, ganimet miktarı yüzde 40 artar. Değiştiriciler kat sonunda düşen "mühür" eşyalarıyla uygulanabilir; mühürler kendi başına bir ganimet katmanı olur. Diyar temalarına özgü oyun sonu patronları (madde 30 yapısıyla) mühürlerle açılabilsin. Haftalık seferi bu sisteme bağla: sefer, haftanın sabit değiştiricileriyle oynanan özel bir kat dizisi olsun. Sezon puanları oyun sonu hedeflerini tamamlayarak kazanılsın ve sezon ödülleri kozmetik ve kolaylık olsun. Koleksiyon hedefleri (benzersiz eşya kodeksi, yaratık kodeksi) uzun vadeli tamamlama motivasyonu versin. Oyun sonu katlarında zorluk eğrisi (madde 25) sınırsız ama kademeli yükselsin. Tüm bunlar mevcut seed'li üretimi kullanarak içerik maliyetini düşük tutar.

**Risk ve dikkat.** Değiştiriciler denge sorunları üretebilir; simülatörle (madde 28) test edilmeli. Çok fazla sistem oyuncuyu bunaltabilir; oyun sonu kademeli açılmalı. Online oyunda değiştiriciler oda sahibinin seçimine bağlı olmalı ve oylamayla onaylanmalı. Mühür eşyaları envanteri doldurmamalı; ayrı bir sekme gerekebilir.

**Kabul.** Ana hikâye sonrası en az bir yapılandırılmış hedef döngüsü var. Değiştiriciler çalışıyor ve ganimeti etkiliyor. Haftalık sefer bu döngüye bağlanmış.

### 32. Parti boyutuna göre ölçekleme
**Öncelik:** P1 · **Dosyalar:** `12_net.js`, `12c_party.js`, `81_online.js`, `07_combat.js`, `57_bossroom.js`

**Durum.** Online co-op'ta iki ila dört oyuncu aynı katta oynayabiliyor ve oda sahibi düşmanların otoritesi. Kod tabanında düşman canını, hasarını ya da sayısını oyuncu sayısına göre ölçekleyen bir kural bulunamadı. Bu, dört kişilik bir partide düşmanların ve patronların tek oyuncu için ayarlanmış değerlerle kaldığı anlamına geliyor. Ganimet miktarının parti boyutuna göre değişip değişmediği de net değil. Bu bulgu kodda arama ile yapıldı ve oyun içinde doğrulanmalı.

**Neden önemli.** Ölçekleme olmazsa dört kişilik partide oyun çok kolaylaşır ve co-op'un anlamı kaybolur. Patronlar saniyeler içinde erir ve aşama tasarımı (madde 30) görülmez bile. Ganimet ölçeklenmezse ya partiye katılmak cezalandırılır ya da aşırı ödüllendirilir. Arkadaşlarla oynamak oyunun ana çekiciliklerinden biri. Dengesiz co-op, tek oyunculu dengeyi de bozar, çünkü oyuncular kolay ilerlemek için parti kurar.

**Kök neden.** Online sistem önce bağlantı ve eşzamanlılığa odaklandı. Düşman değerleri oluşturma anında hesaplanıyor ve parti bilgisi bu hesaba dahil edilmedi. Test ortamında birden fazla gerçek oyuncu yoktu.

**Çözüm.** Önce doğrulama yap: oyun içinde `KMDIAG10.fake` ile sahte uzak oyuncular ekleyip bir düşmanın can değerinin değişip değişmediğine bak. Ölçekleme yoksa düşman oluşturma fonksiyonuna parti çarpanı ekle: can için oyuncu başına yüzde 70 artış (2 kişide 1,7 kat, 4 kişide 3,1 kat gibi) yaygın bir başlangıç noktası. Hasar artışı daha küçük tutulsun (oyuncu başına yüzde 10) ki tek tek oyuncular anında ölmesin. Patronlar için ayrıca aşama eşikleri korunsun, yalnız can havuzu ölçeklensin. Düşman sayısı yerine elit oranı hafifçe artırılabilir; bu hem zorluk hem çeşitlilik getirir. Ganimet için her oyuncuya kişisel ganimet (madde 48) ve parti boyutuyla hafif artan nadirlik şansı verilsin. Ölçekleme yalnız oda sahibinde hesaplanıp misafirlere düşman durumuyla birlikte iletilsin. Oyuncu sayısı kat ortasında değişirse (biri ayrılırsa) yeni düşmanlar yeni sayıya göre oluşturulsun, mevcutlar değişmesin. Çarpanlar kodekste ve oda bilgisinde görünsün.

**Risk ve dikkat.** Ölçekleme değerleri tahmini; gerçek co-op testleriyle ayarlanmalı. Bağlantısı kopan oyuncular sayıdan hemen düşürülmeli. Arena (PvP) modunda bu ölçekleme uygulanmamalı. Misafirlerin kendi istemcisinde hesapladığı hasar ile oda sahibinin can değerleri tutarlı kalmalı.

**Kabul.** Sahte uzak oyuncu eklendiğinde yeni düşmanların canı artıyor. Dört kişilik testte patron savaşı tüm aşamalarıyla görülüyor. Ganimet her oyuncu için ayrı ve adil.

### 33. Ölüm, ceza ve kontrol noktası
**Öncelik:** P2 · **Dosyalar:** `10_main.js`, `08_events.js`, `16_fun.js`, `55_qol.js`, `57_bossroom.js`

**Durum.** Oyuncu öldüğünde kasabaya ya da kat başına dönüyor; cezanın ne olduğu ve kayıp ilerlemenin ne kadar olduğu tutarlı biçimde anlatılmıyor. Devasa katlarda ve patron katlarında ölüm, uzun bir yolu yeniden yürümek anlamına gelebiliyor. Kontrol noktası (bölüm kapısı, patron kapısı) davranışı net değil. Sert çekirdek (hardcore) benzeri bir mod yok. Ölüm ekranı, ne yüzünden ölündüğünü göstermiyor.

**Neden önemli.** Ölüm cezası, oyunun gerilimini belirler: hiç ceza yoksa tehlike anlamsız, çok fazla ceza varsa oyuncu kızar. Uzun yolu yeniden yürümek, özellikle mobilde kısa oturumlarda, oyunu bırakma nedeni olur. "Neden öldüm?" sorusunun yanıtı öğrenmenin temeli. Bazı oyuncular yüksek riskli modlar ister ve bu uzun vadeli bağlılık yaratır. Online oyunda ölüm, takım arkadaşlarını da etkiler.

**Kök neden.** Ölüm davranışı başlangıçta basit tutuldu ve devasa katlar eklendiğinde yeniden düşünülmedi. Ölüm nedeni kaydedilmiyor. Ceza mekanizması ekonomiyle (madde 29) birlikte tasarlanmadı.

**Çözüm.** Devasa katlarda bölüm geçitlerini (`z.gates9`) kontrol noktası yap: ölümde son geçilen bölümün başında doğulsun. Patron kapısı da kontrol noktası olsun; patron savaşında ölen oyuncu kapının önünde doğsun ve patron canı sıfırlansın ya da yarı yarıya korunsun (ayar). Ölüm cezası olarak küçük ve anlaşılır bir bedel seç: örneğin o kattaki toplanmamış ganimet kaybı ya da küçük bir altın kesintisi; bunu ölüm ekranında açıkça yaz. Ölüm ekranına son 5 saniyede alınan hasarın kaynaklarını (düşman, yetenek, element) gösteren bir özet ekle. Online oyunda ölen oyuncu takım arkadaşları tarafından belirli süre içinde diriltilebilsin; süre dolarsa kontrol noktasında doğsun. İsteğe bağlı bir "Kül Yemini" modu (tek can, ayrı skor tablosu) uzun vadede değerlendirilsin. Ölüm sayısı ve nedenleri yerel istatistiklerde tutulsun ve kodekste gösterilsin.

**Risk ve dikkat.** Kontrol noktaları zorluk eğrisini değiştirir; patron savaşları biraz daha zorlaştırılabilir. Diriltme mekaniği arena modunda devre dışı olmalı. Ganimet kaybı mobilde bağlantı kopmasıyla karışmamalı; kopma ölüm sayılmamalı. Sert çekirdek mod ayrı kayıt yuvası gerektirir.

**Kabul.** Devasa katlarda ölünce son bölümün başında doğuluyor. Ölüm ekranı ölüm nedenini gösteriyor. Ceza oyuncuya açıkça anlatılıyor ve tutarlı.

### 34. Çarpışma ve nesnelerin içinden geçme
**Öncelik:** P0 · **Dosyalar:** `06_world.js` (ızgara ve çarpışma), `07_combat.js` (düşman hareketi), `24b_regions.js`, `41_props.js`, `75_biomes.js`

**Durum.** Çarpışma ızgara tabanlı ve karo düzeyinde çalışıyor. Izgaraya hizalı olmayan dekorlar (kayalar, ağaçlar, çatı kenarları, eğik duvar parçaları) görsel olarak engel gibi görünüp çarpışmada yok olabiliyor ya da tersi. Karakterler ve düşmanlar bazen nesnelerin içinden geçiyor ya da görünmez bir engele takılıyor. Düşmanlar birbirinin içine girebiliyor ve kalabalıkta üst üste binebiliyor. Kaçış (dash) yetenekleri bazı durumlarda duvarın içine ya da ötesine taşıyabiliyor.

**Neden önemli.** İçinden geçilen nesneler dünyayı "karton" gibi hissettirir ve görsel iyileştirmelerin etkisini yok eder. Görünmez engellere takılmak, özellikle savaş sırasında, haksız ölümlere yol açar. Düşmanların üst üste binmesi okunurluğu bozar ve alan etkili saldırıları dengesizleştirir. Duvar içine kaçış oyuncuyu sıkıştırabilir ve kaydı bozabilir. Bu madde kullanıcı tarafından tekrar tekrar bildirilen sorunlardan biri.

**Kök neden.** Çarpışma sistemi yalnız ızgara karolarını biliyor; serbest yerleştirilen dekorların çarpışma bilgisi yok. Düşmanlar arası ayrışma (separation) zayıf ya da yalnız bazı düşman tiplerinde var. Kaçış hareketi hedef noktayı ızgara üzerinden doğrulamıyor olabilir.

**Çözüm.** İki katmanlı bir çarpışma sistemi kur: ızgara (duvarlar ve büyük yapılar) ve basit daire çarpıştırıcıları (kayalar, ağaçlar, sütunlar, varillar). Dekor yerleştiren her fonksiyon (`deco10` yardımcısı, madde 12) aynı anda bir çarpıştırıcı listesine kayıt eklesin. Çarpıştırıcılar uzaysal bir ızgaraya (hücre başına liste) konsun ki sorgu ucuz olsun. Oyuncu ve düşman hareketi hem ızgara hem daire çarpıştırıcılara karşı kaydırarak (slide) çözülsün. Düşmanlar arası ayrışma için her düşmana bir yarıçap verilip yakın komşulardan hafif itme kuvveti uygulansın; bu da aynı uzaysal ızgarayı kullansın. Kaçış hareketi, hedef noktaya doğru adım adım ilerleyip ilk engelde durmalı (süpürme testi). Görsel olarak engel gibi görünen ama çarpışma istemeyen dekorlar (çimen, küçük taşlar) açıkça işaretlensin. Hata ayıklama için F3 katmanına çarpıştırıcıları gösteren bir görünüm eklensin. Değişiklik sonrası tüm diyar temaları otomatik bir "yürüyüş testi" ile taransın: rastgele hedeflere yürüyen bir hayalet oyuncunun duvar içine girip girmediği kontrol edilsin.

**Risk ve dikkat.** Daire çarpıştırıcılar dar koridorlarda takılmalara yol açabilir; yarıçaplar küçük tutulmalı. Ayrışma kuvveti düşmanları duvarın içine itebilir; ızgara çözümü sonra uygulanmalı. Performans maliyeti kalabalık dalgalarda ölçülmeli. Online oyunda misafirin yerel çarpışması oda sahibininkiyle tutarlı olmalı.

**Kabul.** Kayalar, ağaçlar ve sütunlar içinden geçilemiyor. Düşmanlar kalabalıkta üst üste binmiyor. Otomatik yürüyüş testi hiçbir temada duvar içine giriş bulmuyor.

### 35. Düşman yapay zekâsının sığlığı
**Öncelik:** P1 · **Dosyalar:** `07_combat.js`, `65_combat2.js`, `66_combat3.js`, `02_data.js`, `37_wave1.js`–`40_wave4.js`

**Durum.** Düşmanların çoğu "oyuncuya yaklaş ve saldır" ya da "mesafede dur ve ateş et" davranışlarından birini izliyor. Grup davranışı (kuşatma, yan çevirme, destek) sınırlı. Düşmanlar oyuncunun yeteneklerine ya da durumuna (canı az, kaçıyor) tepki vermiyor. Elit düşmanlar daha güçlü ama genellikle daha akıllı değil. Dalga sistemleri sayı ve tür kombinasyonuyla çeşitlilik sağlıyor.

**Neden önemli.** Zorluk sayıdan değil davranıştan geldiğinde savaş daha ilgi çekici olur. Sığ yapay zekâ, oyuncuyu tek bir stratejiye (geri çekil ve alan saldırısı yap) iter. Grup davranışı, konumlanmayı ve hedef önceliğini anlamlı kılar. İyi düşman davranışı, aynı düşman türünü farklı bağlamlarda ilginç tutar. Erken oyun dengesinin (madde 25) davranışla sağlanması, sayıyla sağlanmasından daha keyiflidir.

**Kök neden.** Düşman sayısı yüksek olduğu için davranışlar ucuz tutuldu. Davranış tanımları her düşmanda ayrı kodlandı, ortak bir yapı yok. Grup koordinasyonu için bir "takım" kavramı yok.

**Çözüm.** Basit bir rol tabanlı davranış sistemi kur: her düşmana bir rol ver (ön saflar, yan çeviren, menzilli, destekçi, çağırıcı). Roller ortak davranış parçalarından oluşsun: yaklaş, çevrele, mesafe koru, geri çekil, müttefiki iyileştir, çağır. Aynı dalgadaki düşmanlar bir "grup" olarak oyuncunun etrafındaki açılara dağıtılsın (kuşatma halkası); böylece hep aynı noktadan saldırmazlar. Menzilli düşmanlar yakın dövüşçülerin arkasında kalmaya çalışsın. Destekçiler yaralı müttefiklere öncelik versin ve oyuncu için öncelikli hedef olsun. Oyuncunun canı azsa ya da kaçıyorsa bazı düşmanlar saldırganlaşsın (kovalama hızı artışı). Davranış hesapları her karede değil, 4–8 karede bir yapılsın; LOD kuralları uzak düşmanlarda zaten kare atlıyor. Yeni davranışlar önce iki düşman türünde denenip oynanış testine sokulsun. Davranış rolleri kodekste düşman açıklamasında gösterilsin.

**Risk ve dikkat.** Akıllı düşmanlar mobilde zorluğu beklenenden fazla artırabilir; kontrol hassasiyeti düşük. Davranış hesapları kalabalıkta performansı etkileyebilir; ölçülmeli. Online oyunda davranış oda sahibinde hesaplanmalı ve misafirlere yalnız sonuç gitmeli. Çok karmaşık davranışlar okunurluğu düşürebilir.

**Kabul.** En az dört davranış rolü tanımlanmış ve düşmanlara atanmış. Düşman grupları oyuncuyu kuşatabiliyor ve menzilliler geride kalıyor. Kalabalık dalgalarda FPS kaybı yüzde 5'i geçmiyor.

---

## E. İçerik ve anlatı

### 36. Prolog ve ilk dakikalar
**Öncelik:** P1 · **Dosyalar:** `73_front.js`, `74_alpha.js`, `49_kahya.js`, `42_vo.js`, `10_main.js`

**Durum.** Oyun açılış ekranı, karakter seçimi ve doğrudan kasabayla başlıyor. Dünyayı, çatışmayı ve oyuncunun neden mahzene indiğini anlatan bir giriş yok. Öğretici bilgiler ipuçları ve Kâhya karakteri üzerinden veriliyor ama yapılandırılmış bir ilk deneyim yok. İlk savaşın zamanlaması ve öğrettiği şeyler tasarlanmamış. Yeni oyuncu, menülerin ve sistemlerin yoğunluğuyla ilk dakikada karşılaşıyor.

**Neden önemli.** İlk beş dakika, oyuncunun oyunda kalıp kalmayacağını belirleyen dönem. Bağlam olmadan dünya keşfi ve hikâye merakı oluşmaz. Hedef estetik (melankolik, sıcak, gizemli) en güçlü biçimde girişte hissettirilebilir. Yapılandırılmış ilk savaş, kontrolleri ve temel mekanikleri baskı olmadan öğretir. Oyuncunun ilk dakikalarda bunalması, özellikle mobilde, hızlı terk nedenidir.

**Kök neden.** Geliştirme sistemlere odaklandı; anlatı ve ilk deneyim sonraya kaldı. İçerik bir prologu destekleyecek sinematik araçlara sahip değildi. Kasaba, oyunun başlangıç noktası olarak tasarlandı.

**Çözüm.** Kısa (3–5 dakikalık), atlanabilir bir prolog katı tasarla: oyuncu bir yağmurlu gecede mahzenin girişinde, tek bir silah ve tek bir yetenekle başlasın. Bu katta yürüme, saldırma, kaçma, iksir içme ve bir yetenek kullanma sırayla ve doğal biçimde öğretilsin. Prologun sonunda küçük bir patron ya da olay, oyuncuyu kasabaya ve ana çatışmaya bağlasın. Anlatı, birkaç kısa metin kartı ve mevcut seslendirme sistemiyle (`42_vo`) desteklensin. Menüler ve sistemler kademeli açılsın: envanter ilk ganimetle, yetenek ağacı ilk seviyeyle, üretim ilk kasaba ziyaretiyle. Prolog yeni karakterlerde bir kez oynansın, ayarlardan yeniden oynanabilsin. Görsel olarak prolog, hedef estetiğin en saf hali olsun: ıslak taş, paslı demir, lacivert gökyüzü, sıcak sarı pencereler ve turkuaz vurgular. Online oyunda prolog atlanmış sayılsın.

**Risk ve dikkat.** Prolog deneyimli oyuncuları sıkabilir; atlama seçeneği belirgin olmalı. Kademeli açılan menüler, eski kayıtlarda zaten açık kalmalı. Prolog içeriği hikâye omurgasıyla (madde 37) tutarlı yazılmalı. Mobilde prolog ilk yüklemeyi uzatmamalı.

**Kabul.** Yeni karakterle başlayan oyuncu bir prolog oynuyor ve temel mekanikleri öğreniyor. Prolog atlanabiliyor ve yeniden oynanabiliyor. Menüler ilk karşılaşmada kademeli açılıyor.

### 37. Hikâye omurgasının dağınıklığı
**Öncelik:** P2 · **Dosyalar:** `13_content.js`, `14_more.js`, `46_lords.js`, `49_kahya.js`, `50_season.js`, kodeks verileri

**Durum.** Oyunda bölüm isimleri, efendiler (lords), Kâhya diyalogları, kodeks girişleri ve sezon metinleri var. Bunlar bir arada tutarlı bir hikâye omurgası oluşturmuyor ve parça parça anlatıyor. Oyuncunun motivasyonu, ana düşman ve dünyanın sırları net biçimde kurulmamış. Karakterler (NPC'ler) bağımsız amaçlara sahip değil. Diyarlar ve temalar görsel olarak çeşitlendi ama anlatısal karşılıkları yok.

**Neden önemli.** Tutarlı bir hikâye, 250 katlık yolculuğa anlam katar ve tekrar hissini azaltır. İyi yazılmış NPC'ler kasabayı yaşayan bir yer yapar. Dünyanın sırları, keşfi ödüllendirir ve kodeksi okumaya değer kılar. Hikâye omurgası, yeni içerik eklerken yön verir. Kullanıcının yaratıcı tercihleri (melankolik, sıcak, klişesiz) en çok anlatıda hissedilir.

**Kök neden.** İçerik metinleri farklı turlarda, ihtiyaç anında yazıldı. Bir hikâye belgesi ya da kanon yok. Oyun sistemleri anlatıdan önce geldi.

**Çözüm.** Önce bir hikâye kanonu belgesi yaz (`docs/HIKAYE.md`): dünyanın tarihi, mahzenin ne olduğu, külün anlamı, ana çatışma, beş bölümün her birinin anlatısal amacı ve sonu. Kanon jenerik fantastik klişelerden (kadim kötülük uyanıyor, seçilmiş kahraman) bilinçli olarak kaçınsın; daha kişisel, sosyal ya da trajik bir çatışma seçilsin. Kasaba NPC'lerine her bölümde değişen bağımsız amaçlar ve diyaloglar ver; oyuncunun yokluğunda da hayatları ilerliyormuş hissi versinler. Her diyar teması için kısa bir anlatısal bağlam (bu tapınak kimin, bu köye ne oldu) yazılsın ve kat girişindeki pankartla (`84_regions2`) birlikte gösterilsin. Kodeks girişleri bu kanona göre gözden geçirilip tutarlı hale getirilsin. Efendiler ve patronlar hikâyede yer alan karakterlere dönüştürülsün. Hikâye ilerlemesi kayda yazılsın ve kodekste bir "kronik" bölümünde özetlensin. Yazım yapıldıktan sonra mevcut metinler tek tek kanona uyarlansın.

**Risk ve dikkat.** Hikâye yazımı büyük bir iş; kademeli yapılmalı ve önce kanon belgesi onaylanmalı. Mevcut oyuncuların gördüğü metinler değişirse kafa karışıklığı olabilir. Metinler i18n (madde 40) düşünülerek ayrı bir veri dosyasında tutulmalı. Anlatı oynanışı yavaşlatmamalı; metinler kısa ve atlanabilir olmalı.

**Kabul.** Hikâye kanonu belgesi var. Her bölümün anlatısal amacı oyunda hissediliyor. Kasaba NPC'leri bölümler arasında değişen diyaloglara sahip.

### 38. Seslendirme ve ses miksajı
**Öncelik:** P2 · **Dosyalar:** `01c_eleven.js`, `42_vo.js`, `35_sfxhooks.js`, `58_sfx2.js`, `90_flow10.js` (ses sınırı ve kısma), `09_ui.js` (ayarlar)

**Durum.** ElevenLabs ile üretilmiş bazı seslendirmeler ve çok sayıda ses efekti var. Ses ayarları genel ses ve müzik seviyesiyle sınırlı; efekt, seslendirme ve arayüz sesleri ayrı ayarlanamıyor. 1.0.6'da aynı anda çalan ses sayısı sınırı ve müzik kısma (ducking) eklendi. Seslendirmeler için altyazı tutarlı biçimde gösterilmiyor. Ses efektlerinin göreli seviyeleri (vuruş, büyü, adım, arayüz) dengelenmemiş olabilir.

**Neden önemli.** Ses, vuruş hissinin ve atmosferin yarısıdır. Kategori bazlı ses ayarı, oyuncuların kendi tercihlerine göre deneyimi ayarlamasının temel yolu ve erişilebilirlik gereği. Altyazısız seslendirme, sessiz oynayan mobil oyuncular için hikâyeyi kaybettirir. Dengesiz ses seviyeleri bazı seslerin gürültüye karışmasına ya da rahatsız edici olmasına yol açar. İyi bir miks, oyuna "bitmiş ürün" hissi verir.

**Kök neden.** Sesler farklı kaynaklardan ve farklı zamanlarda eklendi. Ses yolu (routing) kategori bazlı kurulmadı. Altyazı sistemi seslendirmeyle birlikte tasarlanmadı.

**Çözüm.** Ses motoruna kategori kanalları ekle: müzik, efekt, seslendirme, arayüz ve ortam; her biri ayrı bir `GainNode` ile ana çıkışa bağlansın. Her ses çalma çağrısı bir kategori etiketi taşısın; etiketsiz çağrılar varsayılan olarak efekt kanalına gitsin. Ayarlar paneline her kanal için ayrı kaydırıcı eklensin ve `SET` içine kaydedilsin. Seslendirme için altyazı sistemi kur: her seslendirme klibi bir metinle eşlensin ve ekranın alt kısmında okunur biçimde gösterilsin; ayarlardan kapatılabilsin. Ses efektlerinin seviyeleri bir referans miksine göre dengelensin: bir test sahnesinde (kalabalık dalga) her kategorinin göreli seviyesi ölçülüp ayarlansın. Ortam sesleri (yağmur, rüzgâr, damlayan su) diyar temalarına göre eklenebilir ve atmosferi güçlendirir. Seslendirme kapsamı genişletilecekse önce hikâye kanonu (madde 37) beklensin.

**Risk ve dikkat.** Kategori kanalları eklemek mevcut ses yolunu değiştirir; tüm sesler bir kez test edilmeli. Altyazılar mobilde arayüzle çakışmamalı. Ortam sesleri bellek ve indirme boyutunu artırır; ses paketleriyle (madde 16) birlikte planlanmalı. ElevenLabs kullanımı ücretli; yeni seslendirmeler bütçeyle planlanmalı.

**Kabul.** Ayarlarda beş ayrı ses kanalı var ve her biri çalışıyor. Seslendirmeler altyazılı. Kalabalık savaşta hiçbir ses kategorisi diğerlerini boğmuyor.

### 39. Müzik çeşitliliği
**Öncelik:** P2 · **Dosyalar:** `59_music.js`, `59b_bossmusic.js`, `76_r1.js`, `89_perf10.js` (`mel6` akışı), `assets/dungeon_music.mp3`, `assets/boss_music.mp3`

**Durum.** Oyunda iki ana müzik parçası var: zindan müziği ve patron müziği. Ek olarak prosedürel bir melodi sistemi (`mel6`) var. Kasaba, farklı diyar temaları, menü ve online arena için ayrı müzik yok. Uzun oturumlarda aynı parçaların sürekli tekrarı yorucu hale geliyor. Müzik geçişleri (keşiften savaşa, savaştan sakinliğe) dinamik değil.

**Neden önemli.** Müzik, atmosferin ve duygusal tonun en güçlü taşıyıcısı. Tek bir zindan parçası, 250 katlık bir yolculukta hızla tekdüzeleşir. Diyar temaları görsel olarak farklılaştı ama müzikle desteklenmezse etki yarım kalır. Dinamik müzik geçişleri savaşı daha heyecanlı, keşfi daha sakin hissettirir. Hedef estetiğin melankolik ve sıcak tonu müzikle en iyi kurulur.

**Kök neden.** Müzik üretimi zaman ve kaynak gerektiriyor. Telifsiz ve stile uygun müzik bulmak zor. Müzik sistemi tek parçalı çalma için tasarlandı.

**Çözüm.** Kısa vadede müzik sistemini katmanlı hale getir: her parça "keşif" ve "savaş" olmak üzere iki katmana bölünsün ve savaş başladığında savaş katmanı yumuşakça açılsın. Mevcut iki parça bu şekilde yeniden düzenlenebilir ya da prosedürel melodi sistemi keşif katmanı olarak kullanılabilir. Orta vadede her diyar teması ailesi (tapınak, şehir, köy, orman, mağara) için bir parça ve kasaba için ayrı bir parça hedeflensin; toplam 7–8 parça. Müzik kaynakları olarak CC0 ya da CC-BY lisanslı sanatçı arşivleri değerlendirilsin ve atıflar `assets/CREDITS.md`'ye eklensin. Parçalar akışlı (streaming) yüklensin ve yalnız gerektiğinde indirilsin; mevcut `mel6` akış yapısı kullanılsın. Bölge geçişlerinde müzik 2 saniyelik çapraz geçişle değişsin. Online arena için daha ritmik bir parça seçilsin. Ayarlara "müzik çeşitliliği" ya da "yalnız prosedürel müzik" seçeneği eklenebilir.

**Risk ve dikkat.** Müzik dosyaları indirme boyutunu ciddi biçimde artırır; düşük bit hızı (64–96 kbps) yeterli. Lisans koşulları dikkatle kontrol edilmeli. Katmanlı müzikte katmanların senkronize kalması gerekir. Patron müziği özel kalmalı ve kolayca tanınmalı.

**Kabul.** En az beş farklı müzik parçası oyunda kullanılıyor. Keşif ve savaş arasında yumuşak müzik geçişi var. Tüm müziklerin lisansı belgelenmiş.

### 40. Yerelleştirme altyapısı
**Öncelik:** P3 · **Dosyalar:** tüm `src/js/*` (gömülü Türkçe metinler), `src/template.html`, `02_data.js`, `13_content.js`

**Durum.** Oyundaki tüm metinler (arayüz, eşya adları, yetenek açıklamaları, diyaloglar, kodeks) doğrudan kod içinde Türkçe olarak yazılı. Metinler binlerce satıra yayılmış durumda ve ayrı bir dil dosyası yok. Bazı metinler dize birleştirme ile dinamik olarak oluşturuluyor (sayı + birim + sözcük). Türkçe dilbilgisi kuralları (ekler, ünlü uyumu) bazı yerlerde kodla elle çözülmüş. Başka bir dile çeviri bugün pratik olarak imkânsız.

**Neden önemli.** İngilizce bir sürüm, potansiyel oyuncu kitlesini kat kat büyütür. Metinlerin koddan ayrılması, Türkçe metinlerin düzeltilmesini ve tutarlı hale getirilmesini de kolaylaştırır. Mağaza yayını (madde 50) için en azından mağaza sayfasının ve temel arayüzün İngilizce olması avantajlıdır. Metinlerin tek yerde olması, hikâye kanonu (madde 37) ile tutarlılık denetimini mümkün kılar. Yapay zekâ destekli çeviri, metinler ayrıldığında hızlı yapılabilir.

**Kök neden.** Oyun yalnız Türkçe konuşan bir kitle için tasarlandı. Hızlı geliştirme için metinler doğrudan koda yazıldı. Yerelleştirme hiçbir aşamada gereksinim olarak tanımlanmadı.

**Çözüm.** Önce otomatik bir metin çıkarma betiği yaz: kaynak koddaki Türkçe karakter içeren dize sabitlerini bulup listesini çıkarsın. Bir `T(key,params)` çeviri fonksiyonu ve `LANG.tr` sözlüğü oluştur; yeni metinler bundan sonra yalnız bu yolla eklensin. Mevcut metinler en görünür olanlardan (ana menü, HUD, ayarlar, envanter) başlayarak kademeli taşınsın. Dinamik metinler için parametreli kalıplar kullan (`'{n} altın'`); Türkçe ekler için küçük bir ek yardımcısı (`ek(sözcük,'dan')`) yazılsın. Eşya ve yetenek adları veri tablolarında anahtar ve metin olarak ayrılsın. Dil seçimi ayarlara eklensin ve tarayıcı diline göre varsayılan seçilsin. İlk hedef dil İngilizce olsun; çeviri yapay zekâ ile yapılıp bir anadil konuşanı tarafından gözden geçirilsin. Taşınmamış metinler için geliştirme modunda uyarı veren bir kontrol eklensin.

**Risk ve dikkat.** Bu, çok büyük ve sıkıcı bir iş; kademeli ve uzun vadeli planlanmalı. Metin taşıma sırasında yazım hataları ya da kayıp metinler oluşabilir; ekran görüntüsü testleri gerekli. İngilizce metinler Türkçeden kısa ya da uzun olabilir ve arayüz düzenini bozabilir. Kayıtlarda saklanan metinler (eşya adları) dil değişiminde sorun çıkarabilir; kayıtta anahtar tutulmalı.

**Kabul.** Ana menü, HUD, ayarlar ve envanter metinleri sözlükten okunuyor. Dil seçimi çalışıyor ve İngilizce arayüz test edilmiş. Yeni metinlerin doğrudan koda yazılması derleme denetiminde uyarı veriyor.

---

## F. Mobil, kontrol ve erişilebilirlik

### 41. Dikey modda üst arayüz
**Öncelik:** P1 · **Dosyalar:** `87_portrait.js` (`layoutMobileHud10`, dikey kamera), `src/style.css` (dikey blok), `80_mobile.js`, `09b_hud.js`

**Durum.** 1.0.x ile dikey (portrait) oynanış eklendi; kamera uzaklığı ve karakterin ekrandaki konumu birkaç turda ayarlandı. Alt yarıda kontroller, ortada oyun alanı var. Üst bölümde mini harita, can/mana küreleri, buff listesi, ganimet günlüğü ve bildirimler küçük bir alana sıkışıyor. Bazı öğeler (görev izleyici, parti listesi, ping noktaları) dikeyde yer bulamıyor ya da birbirinin üstüne binebiliyor. Çentikli ve dinamik adalı ekranlarda güvenli alan (safe area) her öğede uygulanmamış olabilir.

**Neden önemli.** Dikey mod, tek elle ve hareket halindeyken oynamak isteyen mobil oyuncular için kritik. Üst bölüm, oyuncunun durumunu (can, buff, harita) bir bakışta görmesi gereken yer. Çakışan öğeler hem okunurluğu bozar hem de yanlış dokunmalara yol açar. Çentik altında kalan öğeler hiç görülmez. Dikey modun "ikinci sınıf" hissettirmesi, bu modu seçen oyuncuyu kaybettirir.

**Kök neden.** Arayüz yatay mod için tasarlandı ve dikey mod sonradan uyarlandı. Dikeyde yer çok sınırlı ve öncelik sıralaması yapılmadı. Düzen birden fazla katmandan yazılıyor (madde 2).

**Çözüm.** Dikey mod için açık bir öncelik listesi tanımla: her zaman görünür (can, mana, mini harita), daraltılabilir (buff listesi, görev izleyici), dokunarak açılır (ganimet günlüğü, parti ayrıntıları). Üst bölümü tek bir esnek satır olarak kur: solda küreler, ortada buff ikonları, sağda mini harita; her şey `env(safe-area-inset-*)` değerlerine göre konumlansın. Buff listesi en fazla 6 ikon göstersin, fazlası "+3" rozetinde toplansın. Ganimet günlüğü ve bildirimler ekranın ortasında kısa süreli kayan şeritler olarak gösterilip kendiliğinden kaybolsun. Parti listesi dikeyde yalnız küçük portreler ve can çubuklarından oluşsun. Tüm bu düzen `layoutMobileHud10` içinde tek otoriteyle yönetilsin (madde 2). `tools/qa.py` dikey görünümlerde (390×844, 412×915, 768×1024) çakışma testini çalıştırsın. iPhone çentikli ve iPad için ayrı ekran görüntüleri alınsın.

**Risk ve dikkat.** Daraltılmış öğeler önemli bilgiyi gizleyebilir; kritik buff'lar (örneğin zehir) her zaman görünür olmalı. Güvenli alan değerleri bazı Android WebView'lerde sıfır döner; yedek değer gerekir. Yatay düzen bu değişiklikten etkilenmemeli. Kullanıcının tek el modu (`SET.oneHand10`) ile uyumlu olmalı.

**Kabul.** Üç dikey görünümde hiçbir öğe birbirinin üstüne binmiyor. Çentikli ekranlarda hiçbir öğe çentik altında kalmıyor. Kritik bilgiler her zaman görülebiliyor.

### 42. Dokunmatik ergonomi
**Öncelik:** P1 · **Dosyalar:** `80_mobile.js`, `34_mobclean.js`, `79_input.js`, `87_portrait.js`, `90_flow10.js`

**Durum.** Mobilde sanal joystick, saldırı düğmesi, yetenek düğmeleri, iksir ve kaçış düğmeleri var. Düğmeler sabit konumlarda ve birbirine yakın; büyük başparmakla yanlış düğmeye basmak mümkün. Kaçış yeteneği yalnız düğmeyle tetikleniyor, hareket yönüne bağlı hızlı bir hareketle (flick) değil. Tek el modu eklendi ama sol elle oynama için düzen aynalanmıyor olabilir. Yeteneklerin hedeflenmesi (otomatik hedef ya da sürükleyerek hedefleme) her yetenek türünde tutarlı değil.

**Neden önemli.** Mobilde kontrol, oyunun en büyük engeli ve en büyük şikâyet kaynağıdır. Yanlış dokunmalar savaşta ölümlere ve öfkeye yol açar. Hızlı ve sezgisel kaçış, aksiyon oyunlarında hayati. Solak oyuncular için aynalanmamış düzen kullanılamaz durumda olabilir. İyi dokunmatik ergonomi, mobil oyuncunun masaüstü oyuncuyla eşit hissetmesini sağlar.

**Kök neden.** Kontroller masaüstü ve kumanda düzeninden uyarlandı. Dokunma alanları görsel düğme boyutlarına bağlı. Oyuncu testleri farklı el boyutları ve tutuş şekilleriyle yapılmadı.

**Çözüm.** Dokunma alanlarını görsel düğmelerden ayır: her düğmenin dokunma alanı, en yakın düğmeye olan mesafenin yarısına kadar genişlesin (Voronoi bölgeleri). Böylece düğmeler arası boşluğa yapılan dokunuşlar en yakın düğmeye gider. Joystick bölgesinde hızlı bir kaydırma (flick: 150 ms'den kısa, belli bir mesafeden uzun) kaçış hareketini o yönde tetiklesin; ayarlardan açılıp kapatılabilsin. Ayarlara "solak düzen" seçeneği eklensin ve tüm kontrolleri yatay eksende aynalasın. Yetenek hedefleme için üç mod tanımla: otomatik (en yakın düşman), sürükle-bırak (düğmeden sürükleyerek yön) ve hızlı dokunuş (son hareket yönü); her yetenek türüne uygun varsayılan atansın. Düğme boyutu ve şeffaflığı ayarlanabilir olsun. Dokunma geri bildirimi (titreşim, görsel basma efekti) tutarlı olsun. Kontrol düzeni düzenleyicisi (düğmeleri sürükleyip konumlandırma) uzun vadede eklenebilir.

**Risk ve dikkat.** Voronoi bölgeleri bazı durumlarda beklenmedik düğmeye basmaya yol açabilir; görsel geri bildirim önemli. Flick kaçışı istemsiz tetiklenebilir; eşikler dikkatli ayarlanmalı. Solak düzen dikey ve yatay modda ayrı test edilmeli. Kumanda bağlıyken dokunmatik kontroller gizlenmeli.

**Kabul.** Düğmeler arasındaki boşluğa dokunmak en yakın düğmeyi tetikliyor. Flick kaçışı çalışıyor ve istemsiz tetiklenmiyor. Solak düzen tüm kontrolleri doğru biçimde aynalıyor.

### 43. Kumanda: odak ve tuş atama
**Öncelik:** P2 · **Dosyalar:** `11_pad.js`, `31_padnav.js`, `79_input.js`, `12c_party.js` (oylama tuş kombinasyonları)

**Durum.** DualShock ve benzeri kumandalarla oyun oynanabiliyor ve menülerde odak gezintisi var. Tuş atamaları sabit; oyuncu değiştiremiyor. Bazı paneller ve açılır pencereler kumanda odağıyla tam gezilemiyor ya da odak kayboluyor. Oylama gibi yeni özellikler tuş kombinasyonları (LB+RB, LT+RT) kullanıyor ve bunlar her yerde açıklanmıyor. Farklı kumanda türlerinin (Xbox, Switch Pro, genel) tuş isimleri ve ikonları uyarlanmıyor olabilir.

**Neden önemli.** Kullanıcı iPad'de DualShock ile oynuyor; kumanda deneyimi doğrudan ana kullanım şeklini etkiliyor. Kaybolan odak, oyuncuyu dokunmatiğe dönmeye zorlar ve kumanda deneyimini bozar. Tuş atama, erişilebilirlik ve kişisel tercih için temel bir özellik. Yanlış tuş ikonları kafa karışıklığı yaratır. Tutarlı kumanda deneyimi, oyunun konsol kalitesinde hissettirmesini sağlar.

**Kök neden.** Kumanda desteği aşamalı eklendi ve her yeni panel kendi odak mantığıyla yazıldı. Tuş eşlemeleri kod içinde sabit. Kumanda türü algılama sınırlı.

**Çözüm.** Tüm tuş eşlemelerini tek bir tabloya taşı: `PADMAP10={attack:0,dash:1,...}` biçiminde, eylem adlarını tuş indekslerine bağlayan ve `SET` içinde saklanan bir yapı. Ayarlara "Tuş atama" paneli ekle: bir eylem seçilir, ardından basılan tuş o eyleme atanır; çakışmalar uyarılır. Varsayılana dön seçeneği olsun. Odak yönetimini merkezileştir: her panel açıldığında odaklanabilir öğeleri kaydeden ve kapandığında önceki odağa dönen bir odak yığını kurulsun. Odak kaybolduğunda (öğe silinirse) en yakın öğeye otomatik geçilsin. Kumanda türünü `gamepad.id` üzerinden algılayıp tuş ikonlarını (üçgen/kare, Y/X, vb.) buna göre göster. Oylama gibi kombinasyon tuşları ekrandaki istemlerde her zaman ikonlarıyla gösterilsin. Tüm paneller için otomatik bir kumanda gezinti testi yazılabilir: sahte kumanda girdileriyle her paneli açıp kapatarak odağın kaybolmadığını doğrulasın.

**Risk ve dikkat.** Tuş atama, bazı sabit kombinasyonları (oylama) bozabilir; bu kombinasyonlar atanabilir eylemlerden türetilmeli. Kumanda türü algılama tarayıcıya göre değişir; yedek olarak genel ikonlar kullanılmalı. Odak yığını, iç içe panellerde doğru çalışmalı. iPad Safari'de kumanda API'sinin sınırları test edilmeli.

**Kabul.** Oyuncu tüm temel eylemleri yeniden atayabiliyor ve atamalar kaydediliyor. Hiçbir panelde kumanda odağı kaybolmuyor. Tuş ikonları kumanda türüne göre doğru gösteriliyor.

### 44. Erişilebilirlik
**Öncelik:** P2 · **Dosyalar:** `18_km2.js` (`body.cb` renk körlüğü), `src/style.css`, `09_ui.js` (ayarlar), `85_feel.js` (sarsıntı, parlama), `42_vo.js` (altyazı, madde 38)

**Durum.** Renk körlüğü modu (`body.cb`) var ve bazı renkleri değiştiriyor. Yazı boyutu ayarı yok; küçük ekranlarda bazı metinler okunması zor. Ekran sarsıntısı, yanıp sönen efektler ve hızlı parlamalar için ayrı kapatma ya da azaltma seçenekleri sınırlı. Altyazı sistemi yok (madde 38). Önemli bilgiler (element türü, nadirlik, tehlike) yalnız renkle iletiliyor olabilir.

**Neden önemli.** Erişilebilirlik, oyunu daha geniş bir kitleye açar ve iyi bir tasarım pratiğidir. Küçük yazılar mobilde herkes için sorun, görme sorunu olanlar için engel. Yanıp sönen efektler ışığa duyarlı epilepsisi olan kişiler için tehlikeli olabilir. Yalnız renge dayalı bilgi, renk körü oyuncular için oyunu zorlaştırır. Mağaza yayınlarında erişilebilirlik özellikleri olumlu değerlendirilir.

**Kök neden.** Erişilebilirlik tasarım aşamasında gereksinim olarak ele alınmadı. Görsel efektler tek tek eklendi ve merkezi bir kontrol olmadı. Yazı boyutları sabit piksel değerleriyle tanımlandı.

**Çözüm.** Ayarlara bir "Erişilebilirlik" bölümü ekle. Yazı boyutu ölçeği (yüzde 90, 100, 115, 130) eklensin; tüm arayüz metinleri bir kök değişkene (`--fs`) bağlansın. "Ekran sarsıntısı" kaydırıcısı (0–100) ve "yanıp sönme azaltma" seçeneği eklensin; azaltma açıkken tam ekran parlamalar ve hızlı yanıp sönmeler devre dışı kalsın ya da yumuşasın. Renk körlüğü modu genişletilsin: element ve nadirlik bilgileri renkle birlikte bir şekil ya da ikonla da iletilsin. Düşman telgrafları yüksek kontrastlı bir desenle (çizgili alan) gösterilebilsin. Altyazı sistemi (madde 38) bu bölümden yönetilsin. "Otomatik nişan" ve "basılı tutarak saldırı" gibi motor kolaylıkları bu bölümde toplansın. Her seçeneğin ne yaptığı kısa bir açıklamayla anlatılsın. Uzun vadede ekran okuyucu desteği menüler için değerlendirilebilir.

**Risk ve dikkat.** Yazı boyutu artışı mobil düzeni bozabilir; her ölçekte düzen testi gerekir. Sarsıntı ve parlama azaltma vuruş hissini zayıflatır; varsayılan değerler değişmemeli. Renk körlüğü ikonları görsel kalabalık yaratmamalı. Tüm seçenekler kayda yazılmalı ve cihazlar arası senkronize olmalı.

**Kabul.** Yazı boyutu dört ölçekte ayarlanabiliyor ve düzen bozulmuyor. Sarsıntı ve yanıp sönme azaltılabiliyor. Hiçbir kritik bilgi yalnız renkle iletilmiyor.

### 45. Klavye-fare deneyimi
**Öncelik:** P3 · **Dosyalar:** `10b_click.js`, `79_input.js`, `09_ui.js`, `48_ui2.js`

**Durum.** Masaüstünde klavye ve fare ile oynanabiliyor; tıklayarak hareket ve saldırı, sayı tuşlarıyla yetenekler var. Tuş atamaları sabit. Bazı paneller için klavye kısayolları var, bazıları için yok. Fare imleci savaş sırasında hedeflenen düşmanı ya da etkileşimli nesneyi her zaman belirgin göstermiyor. Fareyle yetenek hedefleme ve yürüme arasındaki öncelik bazen kafa karıştırıcı.

**Neden önemli.** Masaüstü, oyunun yüksek grafik profilinin çalıştığı ve tanıtım görüntülerinin alınacağı platform. Diablo ve Path of Exile oyuncularının alışkın olduğu kontrol kalıpları (shift ile yerinde saldırı, alt ile eşya adları) beklenir. Tuş atama erişilebilirlik ve klavye düzeni farklılıkları (Türkçe Q, F klavye) için önemli. Belirsiz imleç geri bildirimi yanlış tıklamalara yol açar. İyi bir masaüstü deneyimi, oyunun platformlar arası kalitesini gösterir.

**Kök neden.** Geliştirme önceliği mobil ve kumandaydı; kullanıcının bilgisayarı yok. Masaüstü kontrolleri temel düzeyde bırakıldı. Tuş eşlemeleri sabit kodlandı.

**Çözüm.** Klavye tuş eşlemelerini de madde 43'teki merkezi eylem tablosuna bağla ve aynı "Tuş atama" panelinden değiştirilebilir yap. Standart ARPG kalıplarını ekle: Shift basılıyken yerinde saldırı, Alt basılıyken yerdeki eşya adlarını göster, boşluk ile kaçış, Tab ile büyük harita. İmleç durumlarını belirginleştir: düşman üzerinde kılıç imleci ve hedef halkası, eşya üzerinde el imleci, etkileşimli nesnede vurgulu kenar. Tıklama önceliği net kurallara bağlansın: düşman üzerine tıklama saldırı, boş zemine tıklama yürüme, eşya üzerine tıklama alma. Tüm panellerin klavye kısayolları tutarlı olsun ve panel başlıklarında gösterilsin. Türkçe F klavye gibi düzenler için `event.code` (fiziksel tuş) kullanılsın. Fare tekerleğiyle kamera yakınlaştırma sınırları dikey ve yatay modla tutarlı olsun.

**Risk ve dikkat.** Shift ve Alt kombinasyonları tarayıcı kısayollarıyla çakışabilir. Fiziksel tuş kodları ile gösterilen tuş adları farklı olabilir; gösterimde yerel tuş adı kullanılmalı. Bu değişiklikler mobil kontrolleri etkilememeli. Masaüstü test edilemediği için otomatik testlerle desteklenmeli.

**Kabul.** Klavye tuşları yeniden atanabiliyor. Shift ve Alt kalıpları çalışıyor. İmleç durumları düşman, eşya ve nesne üzerinde belirgin.

---

## G. Online ve altyapı

### 46. Oda sahibi düşünce oturumun bitmesi
**Öncelik:** P1 · **Dosyalar:** `12_net.js`, `12b_room.js`, `12c_party.js`, `81_online.js`, `86_net10.js`

**Durum.** Online oturumda oda sahibi düşmanların, katın ve oylamaların otoritesi. Oda sahibinin bağlantısı koparsa ya da oyundan çıkarsa oturum misafirler için sona eriyor; otorite başka bir oyuncuya devredilmiyor (host migration yok). Misafirler kendi kayıtlarına dönüyor ama o kattaki ilerleme ve ganimet durumu belirsiz kalıyor. Mobil cihazlarda arka plana geçme, ekran kilidi ve ağ değişimi sık yaşanan kopma nedenleri. Yeniden bağlanma (rejoin) mekanizması sınırlı.

**Neden önemli.** Mobil oyuncuların bağlantısı doğası gereği kararsız; oda sahibinin bir telefon araması bütün partiyi düşürebilir. Uzun bir patron savaşı ortasında oturumun bitmesi çok sinir bozucu. Arkadaşlarla oynama deneyimi oyunun ana çekiciliklerinden biri ve güvenilirliği kritik. Belirsiz ilerleme ve ganimet durumu, oyuncuların kayıtlarına güvenini sarsar. Bu sorun büyüdükçe oyuncular online oynamaktan vazgeçer.

**Kök neden.** Sunucusuz P2P mimaride otorite bir oyuncuda olmak zorunda. Oyun durumu (düşmanlar, ganimet, kat) yalnız oda sahibinde tam olarak tutuluyor. Otorite devri karmaşık bir özellik olarak ertelendi.

**Çözüm.** Önce kısa kopmalar için yeniden bağlanma ekle: oda sahibinin bağlantısı 15 saniye içinde geri gelirse misafirler oturumu bekletip devam etsin; bu sürede düşmanlar dondurulsun. Uzun kopmalar için otorite devri tasarla: oda sahibi her 5 saniyede bir sıkıştırılmış bir "durum anlık görüntüsü" (düşman konumları ve canları, yerdeki ganimet, kat seed'i, oylama durumu) tüm misafirlere göndersin. Oda sahibi düşünce en düşük gecikmeli ya da en eski bağlanan misafir yeni oda sahibi olsun ve son anlık görüntüden devam etsin. Diğer misafirler yeni oda sahibine yeniden bağlansın; MQTT rölesi bu yeniden eşleşmede kullanılsın. Kat seed'i deterministik olduğu için harita yeniden üretilebilir, yalnız dinamik durum aktarılmalı. Oturum bittiğinde her oyuncunun kişisel ganimeti ve ilerlemesi zaten kendi kaydında olsun (madde 48). İki sekmeli online test (madde 4) ile oda sahibi kopması senaryosu otomatik test edilsin.

**Risk ve dikkat.** Durum anlık görüntüleri bant genişliğini artırır; sıkıştırma ve fark gönderimi gerekebilir. Otorite devri sırasında kısa bir tutarsızlık (düşman ışınlanması) kabul edilebilir. Yeni oda sahibinin cihazı zayıfsa performans sorunları çıkabilir. Arena (PvP) modunda devir yerine maçın iptal edilmesi daha adil olabilir.

**Kabul.** Oda sahibinin 10 saniyelik kopması oturumu bitirmiyor. Oda sahibi tamamen ayrıldığında oturum yeni bir oda sahibiyle devam ediyor. Hiçbir oyuncu ganimet ya da ilerleme kaybetmiyor.

### 47. TURN sunucusu olmaması
**Öncelik:** P1 · **Dosyalar:** `12_net.js` (WebRTC yapılandırması), `81_online.js`, `86_net10.js` (bağlantı rozeti)

**Durum.** WebRTC P2P bağlantısı yalnız STUN sunucularıyla (Google ve Cloudflare) kuruluyor; TURN (aktarma) sunucusu yok. Simetrik NAT arkasındaki oyuncular, bazı mobil operatörler (CGNAT) ve kurumsal ağlar P2P bağlantı kuramayabiliyor. Bu durumda oyun MQTT rölesi üzerinden daha yüksek gecikmeyle devam ediyor. Bağlantı rozeti (`#nb10`) P2P ya da röle durumunu gösteriyor. Hangi oranla P2P'nin başarısız olduğu ölçülmedi.

**Neden önemli.** Türkiye'deki mobil operatörlerin bir kısmı CGNAT kullanıyor; mobil veriyle oynayan oyuncular P2P kuramayabilir. MQTT rölesi genel ve paylaşımlı; gecikmesi ve güvenilirliği kontrol edilemiyor. Yüksek gecikme özellikle arenada (20 Hz) ve hızlı savaşlarda oynanışı bozar. Oyuncular bağlantı sorunlarını oyunun hatası olarak algılar. TURN, WebRTC'nin her ağda çalışmasını sağlayan standart çözüm.

**Kök neden.** TURN sunucusu işletmek maliyet ve bakım gerektiriyor; sunucusuz mimari tercih edildi. Röle yedeği "çalışıyor" olduğu için sorun görünmez kaldı. Gerçek ağ koşullarında test yapılmadı.

**Çözüm.** Önce ölçüm ekle: bağlantı kurulduğunda ICE aday türünü (host, srflx, relay) ve sonucu kaydet; hata raporu seçeneği açıksa (madde 5) anonim olarak gönder. Ücretsiz ya da düşük maliyetli TURN seçeneklerini değerlendir: Cloudflare Calls TURN, Metered.ca ücretsiz katmanı ya da kendi barındırılan coturn. TURN kimlik bilgileri istemciye gömülmemeli; kısa ömürlü kimlik bilgisi üreten küçük bir uç nokta (örneğin Cloudflare Worker) gerekir. Bu mümkün değilse, en azından ICE yapılandırmasına birden fazla STUN sunucusu ve `iceCandidatePoolSize` eklenerek bağlantı şansı artırılsın. Röle kullanılırken ağ paketi sıklığı otomatik düşürülsün ve oyuncuya rozetle bildirilsin. Uzun vadede MQTT rölesi yerine kendi WebSocket rölesi (Cloudflare Durable Objects gibi) değerlendirilebilir. Tüm bu değişiklikler `docs/HANDOFF.md`'nin online bölümüne yazılsın.

**Risk ve dikkat.** TURN trafiği ücretlidir ve kötüye kullanılabilir; kimlik bilgileri kısa ömürlü olmalı. Kimlik bilgisi uç noktası bir sunucu bileşeni ekler ve sunucusuz mimariden sapma demektir; kullanıcının onayı gerekir. Ücretsiz katmanların kotaları sınırlı. Ölçüm verisi kişisel IP bilgisi içermemeli.

**Kabul.** ICE aday türleri ölçülüyor ve P2P başarı oranı biliniyor. CGNAT arkasındaki bir oyuncu (mobil veri) düşük gecikmeyle bağlanabiliyor. TURN kimlik bilgileri istemciye gömülü değil.

### 48. Co-op etkinlikleri ve ping
**Öncelik:** P2 · **Dosyalar:** `12c_party.js`, `81_online.js`, `86_net10.js` (ping noktaları, `#arh10`), `08_events.js` (ganimet)

**Durum.** Parti oylaması (kat, arena, herkes kaleye), ping noktaları ve uzak oyuncu isimleri var. Ganimetin oyuncular arasında nasıl paylaşıldığı (kişisel mi, ortak mı) net değil ve kullanıcıya anlatılmıyor. Takım arkadaşının konumunu, canını ve durumunu (düştü, ölü, uzakta) gösteren bir parti paneli sınırlı. Hızlı iletişim için önceden tanımlı mesajlar (yardım, buraya gel, bekle) yok. Co-op'a özgü içerik (yalnız birlikte açılan kapılar, ortak hedefler) yok.

**Neden önemli.** Co-op'un keyfi koordinasyondan gelir ve koordinasyon araçları olmadan oyuncular yan yana tek başına oynar. Ganimet kavgası, arkadaşlar arasında bile gerilim yaratır; kişisel ganimet bu sorunu çözer. Mobilde yazarak iletişim zor; hızlı mesajlar şart. Takım arkadaşının durumunu görmek, diriltme (madde 33) ve yardım kararları için gerekli. Co-op'a özgü içerik, arkadaşlarla oynamayı ödüllendirir.

**Kök neden.** Online sistemin önceliği bağlantı ve eşzamanlılıktı. Ganimet sistemi tek oyunculu tasarlandı. İletişim özellikleri temel düzeyde kaldı.

**Çözüm.** Önce ganimet modelini netleştir ve belgeleyip oyuncuya göster: kişisel ganimet (her oyuncu kendi ekranında kendi ganimetini görür) varsayılan olsun. Oda sahibi düşen ganimeti her oyuncu için ayrı seed ile üretip yalnız ilgili oyuncuya bildirsin. Parti paneli eklensin: her takım arkadaşı için portre, can çubuğu, seviye ve durum ikonu; mini haritada konum oku. Hızlı mesaj tekerleği tanımla: kumandada bir tuş, mobilde uzun basma ile açılan 6–8 mesajlık tekerlek (yardım, buraya, bekle, geri çekil, teşekkürler, iyi iş). Ping noktaları bu tekerlekle birleştirilsin: hedeflenen konuma ya da düşmana işaret konsun. Co-op'a özgü içerik için iki oyuncunun aynı anda basması gereken mekanizmalar (çift kollu kapılar) ve parti başına bonus sandıkları eklenebilir. Oyuncular arası eşya takası uzun vadede, ekonomi dengelendikten sonra (madde 29) değerlendirilsin. Tüm bu özellikler ağ paketlerine küçük ve seyrek olaylar olarak eklensin.

**Risk ve dikkat.** Kişisel ganimet, oda sahibinin her oyuncu için ayrı üretim yapmasını gerektirir; performans ölçülmeli. Hızlı mesajlar spam olabilir; bekleme süresi konmalı. Parti paneli dikey modda yer sorunu yaratabilir (madde 41). Takas sistemi hileye açık; dikkatli tasarlanmalı.

**Kabul.** Ganimet modeli oyuncuya açıkça anlatılıyor ve kişisel ganimet çalışıyor. Parti panelinde tüm takım arkadaşlarının durumu görülüyor. Hızlı mesaj tekerleği mobilde ve kumandada çalışıyor.

### 49. Hesap kurtarma ve hesap silme
**Öncelik:** P1 · **Dosyalar:** `72_account.js` (`accMail`), `51_cloud.js`, `docs/FIRESTORE_RULES.md`

**Durum.** Hesaplar Firebase Authentication üzerinde kullanıcı adı ve şifreyle oluşturuluyor; kullanıcı adı `<ad>@kulmahzeni.oyun` biçiminde sahte bir e-posta adresine dönüştürülüyor. Bu adres gerçek olmadığı için şifre sıfırlama e-postası hiçbir yere ulaşamıyor. Şifresini unutan oyuncu hesabına ve bulut kaydına bir daha erişemiyor. Hesap silme ve veri silme yolu oyun içinde yok. Gizlilik politikası ya da veri işleme açıklaması yok.

**Neden önemli.** Şifre unutmak çok yaygın; kurtarma imkânı olmayan bir hesap sistemi oyuncunun emeğini riske atar. Kişisel veri işleyen uygulamalar için KVKK ve GDPR, kullanıcının verisini silme hakkını tanır. Google Play, hesap oluşturulan uygulamalarda uygulama içinden ve web üzerinden hesap silme yolu bulunmasını şart koşuyor. Gizlilik politikası, mağaza yayını için zorunlu. Güven, oyuncuların bulut kaydına ve online özelliklere katılımını belirler.

**Kök neden.** Kullanıcı adı ile giriş, e-posta istemeden basit bir hesap deneyimi için tercih edildi. Firebase'in kullanıcı adı desteği olmadığı için sahte alan adı kullanıldı. Yasal gereksinimler geliştirmenin bu aşamasında ele alınmadı.

**Çözüm.** Hesap ayarlarına isteğe bağlı bir "kurtarma e-postası bağla" seçeneği ekle: Firebase'de hesabın e-postası gerçek bir adresle güncellenip doğrulama e-postası gönderilsin. Bağlanmış hesaplarda şifre sıfırlama mevcut `sendOobCode` akışıyla çalışır. Bağlanmamış hesaplar için alternatif olarak bir "kurtarma kodu" sistemi tasarlansın: hesap oluşturulurken bir kez gösterilen ve kullanıcının saklaması gereken uzun bir kod. Kurtarma kodu sunucu tarafı doğrulama gerektirdiği için uygulanabilirliği değerlendirilmeli; Firebase'de yalnız istemciyle yapılması güvenli değil. Hesap silme düğmesi ekle: şifre tekrar istendikten sonra Firestore'daki tüm kullanıcı belgeleri ve Authentication hesabı silinsin. Gizlilik politikası yazılıp (Türkçe ve İngilizce) GitHub Pages'te yayınlansın ve oyunda bağlantısı olsun. Yeni hesap oluştururken kullanıcıya şifre kurtarmanın yalnız e-posta bağlanırsa mümkün olduğu açıkça yazılsın.

**Risk ve dikkat.** E-posta bağlama, kişisel veri toplama demek; gizlilik politikasında belirtilmeli. Hesap silme geri alınamaz; çift onay ve açık uyarı gerekir. Firestore kuralları kullanıcının kendi belgelerini silmesine izin vermeli (madde 7). Mevcut kullanıcılar bu değişiklikten haberdar edilmeli ve e-posta bağlamaya teşvik edilmeli.

**Kabul.** E-posta bağlanmış bir hesap şifre sıfırlayabiliyor. Oyuncu hesabını ve tüm verilerini oyun içinden silebiliyor. Gizlilik politikası yayında ve oyundan erişilebilir.

### 50. Dağıtım: mağaza, sürüm kanalları, iOS
**Öncelik:** P2 · **Dosyalar:** `android/`, `.github/workflows/android.yml`, `manifest.webmanifest`, `sw.js`, `docs/HANDOFF.md`

**Durum.** Oyun GitHub Pages üzerinden web sürümü ve GitHub Releases üzerinden otomatik derlenen APK olarak dağıtılıyor. APK, imzalama anahtarı gizli bir taslak sürümde saklanarak imzalanıyor. Google Play'de yayınlanmadı; oyuncular APK'yı elle yüklemek zorunda. Kararlı ve deneysel sürüm kanalları ayrılmamış; her push herkese gidiyor. iOS'ta oyun Safari üzerinden ve ana ekrana eklenen PWA olarak çalışıyor; iOS PWA sınırları (depolama temizleme, arka plan, ses kısıtları) belgelenmedi.

**Neden önemli.** Google Play, Android oyuncularına ulaşmanın en güvenilir yolu; APK elle yükleme güvenlik uyarılarıyla birçok oyuncuyu caydırır. Tek bir sürüm kanalı, deneysel bir değişikliğin tüm oyuncuları etkilemesine yol açar. iOS PWA'da yerel depolamanın belirli koşullarda silinmesi kayıt kaybına yol açabilir. Otomatik güncellemeler, oyuncuların her zaman en son sürümü kullanmasını sağlar. Profesyonel bir dağıtım, oyunun ciddiye alınmasını sağlar.

**Kök neden.** Geliştirme hızlı yineleme için tek kanal ve tek dağıtım yoluyla kuruldu. Play Store yayını hesap, ücret ve yasal hazırlık gerektiriyor. iOS için yerel uygulama geliştirmek bilgisayar (Mac) gerektiriyor ve kullanıcının bilgisayarı yok.

**Çözüm.** Sürüm kanallarını ayır: `main` dalı kararlı kanal olsun ve GitHub Pages'e oradan yayınlansın; `dev` dalı deneysel kanal olsun ve ayrı bir alt yola (`/dev/`) yayınlansın. APK için de iki sürüm (`apk-latest` kararlı, `apk-dev` deneysel) üretilsin. Play Store hazırlığı için kontrol listesi oluştur: geliştirici hesabı, gizlilik politikası (madde 49), içerik derecelendirmesi, mağaza görselleri, hedef API seviyesi, AAB formatı ve Play App Signing. Kontrol listesi `docs/YAYIN.md` olarak eklensin ve kullanıcı adım adım tamamlayabilsin. iOS için PWA sınırları belgelensin ve kayıt güvenliği için bulut kaydının (madde 6) iOS'ta varsayılan olarak önerilmesi sağlansın. iOS'ta "ana ekrana ekle" yönergesi oyunda kısa bir ipucuyla gösterilsin. Uzun vadede iOS için Capacitor gibi bir sarmalayıcı ile App Store yayını değerlendirilebilir, ancak bu Mac ve Apple geliştirici hesabı gerektirir. Sürüm notları her kararlı sürümde `docs/CHANGELOG.md`'den otomatik olarak oyun içi "Yenilikler" ekranına yansısın (bu zaten kısmen var).

**Risk ve dikkat.** İmzalama anahtarı (gizli taslak sürüm `km-signing`) kaybolursa Play Store'da güncelleme yapılamaz; anahtarın yedeği kullanıcıda güvenli biçimde olmalı. Play Store politikaları (hesap silme, veri güvenliği formu) değişkendir; yayın öncesi güncel hali kontrol edilmeli. İki kanallı yayın, kayıt uyumluluğunu zorlaştırır; deneysel kanal ayrı kayıt anahtarı kullanmalı. Play Store yayını kullanıcının kişisel onayı ve hesabıyla yapılmalı; otomasyon bunu kullanıcı adına yapmamalı.

**Kabul.** Kararlı ve deneysel kanallar ayrı adreslerde yayında. Play Store kontrol listesi belgelenmiş ve kullanıcı tarafından izlenebilir. iOS PWA sınırları belgelenmiş ve kayıt güvenliği önlemleri alınmış.

---

## Bu belge nasıl kullanılır

- **Sıra:** P0 maddeler (17, 18, 19, 34) oyuncunun ilk izlenimini doğrudan belirliyor; yeni bir oturum önce bunlardan birini seçmeli.
- **Bağımlılıklar:** 4 (test) ve 14 (ölçüm) birçok maddenin önkoşulu; 6 (kayıt göçü) eşya ve ekonomi değişikliklerinden (26, 29) önce gelmeli; 2 (tek otorite) mobil düzen işlerinden (41, 42) önce gelmeli.
- **YAPILACAKLAR ile ilişki:** `docs/YAPILACAKLAR.md` kısa vadeli iş listesi; bu belge "neden ve nasıl" açıklaması. Bir madde işe dönüşünce YAPILACAKLAR'a satır olarak eklenir ve buradaki maddeye bağlantı verilir.
- **Doğrulama notu:** 11, 12, 15, 32 ve 47'deki bazı tespitler kod taramasıyla yapıldı; uygulamaya geçmeden önce oyun içinde ölçülmeli.
- **Güncelleme:** Bir madde tamamlandığında başlığın yanına ✅ ve sürüm numarası eklenir; madde silinmez, kayıt olarak kalır.
