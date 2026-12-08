# PLAN · tek sayfa (yaşayan plan, tek kaynak)

**Durum, sıra, bitenler, açık hatalar ve eksikler yalnız burada.** Başka yapılacak listesi açma. Görev metni: `python3 tools/kx.py pk R3` / `kx.py t Y5`. Fikir ayrıntısı: `docs/fikir/`. Çoklu ajan kuralları: `docs/AGENT_QUICK.md` §Koordinasyon.
Son düzenleme: 2026-12-04 · Sürüm **Alfa 1.4** (`KMVER='1.4'`) · Hiçbir FPS sayısı gerçek cihazda ölçülmedi; `tools/perf.py` yalnız göreli kapıdır.

## 0 · 🔴 Önce bu: FPS
Chrome'da 15 FPS'e kadar düşüş ve sık drop var. **Kural: oyun her yerde 60 FPS üstünde sabit.** Bu bitmeden yeni büyük özellik (K11+) başlamaz; FPS düşüren commit yok.
1. **Gerçek ölçüm (Emre'nin cihazı):** Chrome DevTools Performance ile kale ve zindanı kaydet; cihaz/tarayıcı, `TX12.q`, `FX13.max`, DPR'ı not et. Kare dökümü: JS mi, çizim mi, GC mi, DOM mu?
2. **Şüpheliler (kodla doğrula):** `XTICK` içindeki pahalı döngüler · kare başına `new`/dizi/materyal · her karede DOM yazımı · dinamik ışık, shader, piksel başına doku okuma · ağ/zamanlayıcı takılması · harita yüklerken ana iş parçacığını bloke etmek.
3. En büyük paydan başla, her düzeltmeden sonra aynı sahnede yeniden ölç. LOW kalitede 60 FPS `fgApply` (`69_fps.js`) ile sabit tutulsun.
4. **Kabul:** gerçek cihazda kale + zindan 60+, belirgin drop yok. Önce/sonra tablosunu buraya yaz.
5. **Araçlar (25):** oyun içi profil Ayarlar → *Performans profili* ya da `?prof` (10 sn; XTICK + sıcak fonksiyon maliyeti, uzun kare, DOM/sn, yığın; panoya kopya → buraya yapıştır). `tools/xtick_audit.py` (207 kanca, 24'ü puan >6 → `docs/oto/XTICK_AUDIT.md`), `tools/wrap_map.py` (824 sarmalayıcı; killEnemy×80, dealHit×61 → `docs/oto/WRAP_MAP.md`). Yazılım çizicide (swiftshader) son ölçüm: kale ~70 kare/12 sn · ~230 çağrı, zindan ~240 kare · ~110 çağrı, `perf.py --war` (+60 düşman) 450–630 çağrı (düşman karışımına göre) — düşman instancing'i olmadan 420 hedefine inmez.

**Yapılan (fps17, `99zzzzzzz_fps17.js`) · yazılım çizici:**

| Sahne | Önce | Sonra |
|---|---|---|
| Kale (perf.py) | 377 çağrı · 279K üçgen · 66 kare | 235 çağrı · 197K üçgen · 66 kare |
| Zindan (perf.py) | 163 çağrı · 358K üçgen · 156 kare | 103 çağrı · 164K üçgen · 181 kare |
| Savaş, 68 düşman | 623 çağrı · 403K üçgen · 131 kare | 333 çağrı · 213K üçgen · 148 kare |
| En kötü tek kare (takılma) | 151–210 ms (oyun içinde shader derleme) | ~15 ms, oyun sırasında yeni program yok |

Neler: rig parçaları malzeme başına tek SkinnedMesh (`SET.sk17=false` kapatır) · statik dekor hücre başına birleşir (`SET.dec17=false`) · can çubuğu ve blob gölge InstancedMesh · tek parça dış hat · bölge girişinde shader+doku ısınması · leke tavanı · ORTA/DÜŞÜK'te `hg()` yarı segment (`SET.lod17=false`).
Kalan: prop başına ayrı CanvasTexture olan tekil dekor (atlas gerekir) · saydam zemin lekeleri · DOM yazımları (~150/sn).
**Son ölçüm (2026-12-03 toparlama sonrası, yazılım çizici):** kale 51 kare · 223 çağrı; zindan 73 kare · 137 çağrı (R4 boşluk maskesi + Paket 1 ile 113'ten çıktı, bütçe 260).

## 1 · Sıradaki: 100 maddelik vizyon planı (V1–V5)

Yapılacakların tamamı **`docs/plan/`** altında 5 pakete bölünmüş 100 maddedir (en çok oyunu büyütecek olandan başlayarak). Durum bu sayfada değil, madde başına ayrı dosyalarda tutulur (çoklu ajan çakışması olmasın diye):

| Paket | Konu | Neden |
|---|---|---|
| **V1** `docs/plan/V1_canli_dunya.md` | Canlı Dünya: gerçek animasyon, modeller, duvar/doku, atmosfer | Oyunun en zayıf yanı görüntü; hata 8 "kukla" hâlâ açık |
| **V2** `docs/plan/V2_sonsuz_yapi.md` | Sonsuz Yapı: beceri taşı, mücevher, paragon, atlas, çukur | Oyuncuyu aylarca tutan build katmanı |
| **V3** `docs/plan/V3_akici_arayuz.md` | Akıcı Arayüz: ilk 5 dk, kontrol, erişilebilirlik | Mobil dahil her cihazda güvenilir his; çoğu madde küçük |
| **V4** `docs/plan/V4_buyuk_dunya.md` | Büyük Dünya: kesintisiz dünya, olaylar, sosyal, online | En riskli; gerçek ağda denenmedi |
| **V5** `docs/plan/V5_saglam_temel.md` | Sağlam Temel: kayıt, test, performans, yayın, CI | Diğer dördünü ayakta tutar; "kapı" maddeleri paralel yürür |
| **V6** `docs/plan/V6_canli_beden.md` | Canlı Beden: anatomik parçalar, kontrapost/nefes, katmanlı giysi, malzeme, patron aksesuarı, dört ayaklı yürüyüş | Emre'nin Beden Anayasası (`docs/fikir/BEDEN_ANAYASA.md`) zorunlu standart; kasabadaki "piyon" görüntüsünün kökü |

**Şu anki durum:** `python3 tools/plan.py durum` · alınabilecek işler: `python3 tools/plan.py siradaki` · kurallar ve ilk hamleler: `docs/plan/README.md`.
**Sıra kuralı:** 🔴 §0 (FPS) ve V1-01 (gerçek cihaz ölçümü) her şeyin kapısıdır; ağır görsel/dünya işleri ondan önce başlamaz. Küçük kazanımlar (`siradaki --hizli`) hemen yapılabilir.

**Emre'nin cevabı bekleyen kararlar:** (1) karakter yaratmada sınıf önizlemesi tek kamera açısı mı (öneri: evet) · (2) F2 fener havuzu LOW'da tamamen kapalı mı (öneri: evet) · (3) F4 yalnız Kül biyomu pilotu mu · (4) B28 İngilizce: yalnız prolog/görev diyalogları mı, tüm `say()` mı · (5) dış varlık lisansları (Meshy, Tripo, Mixamo, Hunyuan3D ticari kullanım) kontrol edilmedi.

**100'e sığmayan adaylar** (bilerek dışarıda, nedenleri `docs/plan/README.md` sonunda): G9 G14 G17 G18 G23 G32 G33 G34 G35 · D58 · K8 B32 B34 C36 C37 C43 · DI50 #23 #27 #31–40 #46 #47 · Art D51–D54 C38 ⏸.

## 1b · YAPILMAYANLAR · ilk sıra (2026-12-07)

**Kural:** Bu maddeler V1–V5'in önüne geçer. Durmadan, her yol denenerek yapılır: bir yol kapanırsa alternatifi denenir, vazgeçilmez; her deneme sonucu (işe yaradı / yaramadı, neden) bu tabloya yazılır. Gerçek cihaz gerektiren kabul, cihazda yapılana kadar "ölçülmedi" olarak kalır. Madde kapanınca `docs/oto/CHANGELOG.md` ve §2'ye commit kimliğiyle eklenir.

| Kod | Yapılmayan | Kabul ölçütü | Eşleşen V | Durum · denemeler |
|---|---|---|---|---|
| N01 | HUD'u tasarım ekranlarına (`docs/tasarim/`) birebir dizmek | 7 ekran (`tools/hud.py`) tasarımla karşılaştırıldı, çakışma 0 | V3-19 | ✅ dikey patron/etki çubukları ayrıldı, Kademe pirinç rozeti, dinlenen çubuk halkası, dokunmatiğe özel öğretici ipuçları (TR/EN); hud.py 7 görünüm kalıcı 0; cihazda ölçülmedi |
| N02 | Demirci, envanter, ayarlar, ana menü panellerini tasarıma göre dizmek | 4 panel `docs/tasarim/png/` ile örtüşür | V3-06 | ✅ elmas amblemli başlık + turkuaz alt başlık, pirinç köşe gönyeleri, bölmeli sekme grubu, ayarlar "etiket solda · seçici sağda" (geç eklenen ve .list satırları dahil), paletten taşan mavi kutular kül-kahveye, keskin kart köşeleri, ana menüde birincil Devam kartı, çanta altın çipi başlıkla aynı ölçek; masaüstü + mobil dikey/yatay görüntüyle doğrulandı; cihazda ölçülmedi |
| N03 | Envanterin yanında karakterin 3B vitrini | Envanterde dönen karakter, mobilde ≤ 1 çizim çağrısı ek | yeni | ✅ gerçek rig 24 açıdan (LOW 16) şeride çizilir, CSS steps() ile döner, sürükleyince elle çevrilir; kalıcı ek çizim çağrısı 0, üretim çanta açılınca/kuşanınca kare başına 1 açı; ışık seti aynı → shader derlenmez; cihazda ölçülmedi |
| N04 | Yol / Uyanış ekranında iç içe ipuçları | Her kartta bir sonraki adım görünür | yeni | ✅ `x/112_yolipucu.js`: her kartta kısa "sonraki adım" şeridi (Sv 50 · 12 kaldı / Görev 1/3 / Seç / Kapalı), karta dokununca altta adım listesi (✓/▸/·) ve sıradaki adımın ne yapılacağı; Kodeks Uyanış kartlarında da şerit · cihazda bakılmadı |
| N05 | Malzeme gerçekçiliği (metal, deri, kumaş yansımaları) | Seçilen 5 eşyada tasarım görseliyle yakın; FPS kapısı geçer | **V6-08** (V1-10 doku hattı) | ✅ V6-08 ile kapandı; cihazda ölçülmedi |
| N06 | Dört ayaklı yaratıkların yürüyüşü | 3 dört ayaklı düşman klip yürüyüşü, prosedürel değil | **V6-12** (ya da V1-03 dış klip) | 🟡 V6-12 ile yürüyüş iyileşti ama prosedürel; dış klip V1-03'e bağlı |
| N07 | Yüz canlılığı: göz kırpma, bakış | Karakter ve NPC'lerde göz kırpma döngüsü, kare maliyeti ölçülü | **V6-05** | ✅ V6-05 ile kapandı; cihazda ölçülmedi |
| N08 | Liman sinematiği ve rehberli yürüyüş | Giriş sinematiğinde liman sahnesi; yürüyüş sırasında kamera rehberi | V1-20 (kısmi) | ⬜ |
| N09 | Zindanda el yapımı odalar | En az 5 elle kurulmuş oda şablonu, prosedürel dizilime girer | V1-08 (kısmi) | ⬜ |
| N10 | Kaos kapısının yeniden tasarımı | Kapı görsel ve işlevsel olarak yeni; eski kapı kaldırılmış | yeni | ⬜ |
| N11 | Kırılabilir sütunlar (zindan) | Sütun vurulunca kırılır, geçit açılır, kayıt göçü yok | V2-05 (kısmi) | ⬜ |
| N12 | Kasaba meydanını ve binaları büyütmek | Yerleşim kaydı bozulmadan, eski kayıt açılır | yeni (riskli, en sona) | ⬜ |
| N13 | Mobil dövüş tuşları: 3×2 yelpaze, aralık 10 px | Yatay ve dikey ölçüldü, üst üste binmiyor | V3-18 (kısmi) | ✅ main `5d717c2` (`x/98_mobilyay.js`: sağ alt 3×2 kare yelpaze, ≥10 px; HUD denetimi temiz) · cihazda ölçülmedi |
| N14 | Mobil metinleri %75'e indirmek | Metin boyutları ölçüldü; saat ve sayaçlar değişmedi | V3-14 | ✅ main `5d717c2`, `e3d487c` (metin %75, diyalog/banner telafisi) · cihazda ölçülmedi |
| N15 | Cinzel'in küçük boyda okunurluğu | 9 px ve altında harfler cihazda okunur; gerekirse "Saf Okunurluk" varsayılan olur | V3-14 | 🟡 `x/109_okunur.js` + `109_okunur.css`: etkin boyu ≤9 px metin kümeleri sistemin sans yazı tipine geçer (varsayılan açık, Ayarlar → Erişilebilirlik → Okunaklı küçük yazı); başlıklar Cinzel. Kapı `tools/okunur.py`: ≤9 px Cinzel metin 70 → 0 (3 görünüm). Gözle okunurluk cihazda ölçülmedi |
| N16 | Mobil değişikliğin yayını (N13, N14) | Dala ve main'e gönderildi, `plan.py bitir` ile kapandı | — | ✅ ikisi de main'de (yukarıdaki commit'ler) |
| N17 | Play Store: `targetSdk` 34 → en az 35 | `android/app/build.gradle.kts` 35+, cihazda açılır | yeni | ✅ compileSdk/targetSdk 35, AGP 8.6.1 (Gradle 8.7 ile uyumlu); kenardan kenara zaten açık · APK CI'da derlenir, cihazda açılış denenmedi |
| N18 | 67 Türkçe arayüz metni çevirisi (örn. "Bugünün hedefleri") | `tools/i18n_audit.py` eksik sayısı 0 | yeni | ✅ `x/111_ceviri.js`: denetim 41 → 0. Kök hata: ilk çeviri taraması sonraki sözlük dosyalarından önce koşup "çeviri yok"u önbellekte tutuyordu (MİTİK vb.) + bir kez çevrilen düğüm yeniden Türkçeye yazılınca atlanıyordu; 140+ karakterlik metin (kumanda/klavye yardımı) çevrilmiyordu |
| N19 | Gerçek cihaz: hiçbir şey telefonda denenmedi | Bkz. V1-01: kare dökümü ve tüm §2 maddeleri | V1-01 | ⬜ Emre'de |
| N20 | Sinematik, kasaba, panel işlerinden sonra görsel regresyon | `tools/hud.py` ve `tools/gorsel.py` her gönderimde geçer | V5-04 | ⬜ |

**Teslim edilenler, kontrol (2026-12-07):** kullanıcının "yapılanlar" listesinin ana commit'leri `main`de doğrulandı: HUD (`c82a779`, `67b1e4c`), Faz 1–5 tasarım dili (`850d4e4`), Kül İzi ve ortam (`48d1c04`), giriş sinematiği (`0c0c496`), Konsey senedi ve İniş (`7221d83`), mobil dikey seçim (`f8d2447`), Kapalı Beta 1 (`b4f42aa`), Atölye (`673cc4b`), Stüdyo (`78c70d3`), dokunmatik büyük alan (`e4bd8d9`). **Eksik sanılan N13 ve N14** sonradan main'de bulundu (`5d717c2`).

## 2 · Bitenler
| Parça | Commit | Not |
|---|---|---|
| **26** Kolaylık: Tek Menü (B/☰), geri + sekme hafızası, ayar arama + tek tip satır, panelde Q/E/1–9/⌫, rozetler, mobil tam ekran panel; Kodeks çubuğu sızma hatası · His: beceri basış kuyruğu (450 ms), gövde yerine kafa bakışı ±80°, DRS kapalı + hafif kademelerde tam çözünürlük, küçük ekranda karakter yaratma · Kaldırılan: Derinleş ya da çık (dv8), ar15 yol çipi · Denge: eco26/gold26 (Sv30'a kadar kıt, 70'te tam), mitik kapısı (%25→%50) | bu commit | `99zzzzzzzzzzzz_ux26.js` `_fix26.js`; gerçek cihazda ölçülmedi |
| **100 öneri (25)** P1 FPS ölçüm/profil, kalite hafızası, uzak iskelet LOD · P2 Kodeks 4 başlık, beceri paneli, ipucu katlama, fener havuzu, kor biyomu, `play.py` · P3 Paragon, Güç Kodeksi, tavlama, ustalık, beceri dalları, silah takımı, T1–T8, ölüm dökümü, 6 eşsiz · P4 öğretici, oturum hedefleri, Meydan Okumalar (Kâbus, Çukur, Dalga, Sınav, İn, Yarık Lordu, şöhret, heykeller, Kül Seli, atlas), kat nesneleri, patron fazları, dinamik müzik · P5 kayıt kurtarma, TURN ayarı, hediye, birlik etiketi, üs baskını, dünya patronu, yapı kodu, L1/R1 tüm panellerde, `wrap_map.py`, v1.4 | `7c5bf0c` `1c5f763` `487d7c0` + P5 | gerçek cihazda ölçülmedi; ağ özellikleri iki gerçek istemciyle denenmedi |
| **FPS** 60 FPS şiarı, 3 kademeli zemin shader'ı, FPS yöneticisi · fps17 birleştirme/LOD/ısınma · perf.py -v | `d518f24` `65ebfda` `499fa92` | §0 |
| K1 temizlik · K2 ayar düzeni (kısmen) · K3 Geçit/Işınlanma Taşı, NPC başlıkları · K4 envanter çubuğu, sekmeli ayarlar · K7 kılıç tutuşu 3. tur | `8595600` `3510520` `1ded32c` `f2dcea5` `512095a` `7b4ac11` | K7 gerçek cihazda bakılmalı |
| K5 · K6 | `55970e6` · `18577e3` | 🟡 yalnız depo sayfalama + pil ayarı · İngilizce sözlük |
| R1 Hata avı (`99zzzzzz_fix16.js`) | `aa5ea70` | canlanınca görünmezlik, kumanda odağı, Safari medya/tam ekran, kafa sınırı, 3 dönen yedek, hata raporu |
| R1 tamamlayıcısı (`99zzzzzz_y16.js`) | `d91b8c5` | Y1 kafa z dönüşü kök nedeni (her kare sıfırdan), Y2 Safari dokunmatik uzlaştırma |
| R2 Dövüş hissi (`99zzzzzz_r2.js`) | `89db983` | 🟡 sınıf duruşları, 2H kalkan gizleme, kusursuz kaçış, imza sesler, telgraf, iptal penceresi, patron aşama çubuğu |
| Paket 1'in R2 dışı kalanı (`99zzzzzz_dov16.js`) | `447f546` `d91b8c5` | F3 elit rün halkası + ton, F6/C41 sürü yuvaları + ezici kilidi, F5 kırılabilir havuz, F13 Kanlı Sunak, F16 Kafes Tüccarı, F11 üç unique, C42 denge (`tools/denge.py`) |
| **R3** Arayüz cilası (`99zzzzzz_r3.js`) | `42d4a56` → `526098f` | 🟡 Y5 para ipuçları · Y7 yazı ölçeği + karakter yaratma · E8 panel kabuğu · Y11 z-index ölçeği (panel açıkken HUD gizli) · dışarı dokununca kapanma · pasif ağaç renkleri · F20 kalede hedef kartı · P10 bildirim 3 satır · mobil 44 px · çöp önerisi · İngilizce diyaloglar |
| **R4** Zindan atmosferi (`99zzzzzz_r4a.js` `r4b.js`) | `e2f7a4d` → `526098f` | 🟡 F1 boşluk maskesi · CC0 oda süsü · C39 patlama saydamlığı · B25 kutu-UV · C46 ölüm nedeni payları (F3 C41 F13 C42 dov16'da) |
| **K8 kalanı** (`99zzzzzz_r5k8.js`) | `9c5e34e` + birleştirme | 🟡 C43 Uber Nişanı harcama · C47 beceri gücü 5 hedef + sınıflar arası · C48 haftalık sezon görevleri · C36 üs tezgâhı/örs · C37 açık dünya soğuğu · C45 hızlı mesaj (T / 💬) · B32 Kuyu + Uber parti oylamasıyla. B31 B33 B34 I94 fix16'da, C41 C46 dov16/r4b'de, C44 zaten vardı. Sefer partide tek kişilik bırakıldı (liderlik tablosu). Gerçek partide denenmedi |
| ROT21 dokunmatik nişan yapışkanlığı · EN21 İngilizce eksikleri (`99zzzzzzzz_rot21.js` `en21.js`) | bu commit | 🟡 hata 11 için önlem (aşağıda); i18n denetiminde kalan Türkçe metinler |
| DV95 Geliştirici Stüdyosu (`x/95_studyo.js` `css/95_studyo.css`, `docs/fikir/STUDYO.md`) | bu commit | 🟡 ?dev=1 / köşe / F8; varlık listesi + vurgu, kalibrasyon + geri al, HUD kipi + güvenli alan, halk seed'i, müstakil karakter, Türkçe komut, 4 renkli pin, Claude'a Kopyala. Gerçek iPad'de denenmedi |
| Postür/dövüş/panel düzeltmeleri (başka oturum) | `490d6ba` `95e7684` `138a5c1` `50cefe8` `bf651ee` `f0cf6da` `4c6ff55` | UI20 panel basışı yutma + ✕ HUD kaybolması · CMB23 hareketteyken tek düşmana bakma · POSE24 a–e gövde/göğüs eğim sınırları (hata 8'e yardım; cihazda bakılmalı) |
| Mobil: dikeyde sahne üstünde kaydırmalı sınıf seçimi + yatay sınıf şeridi; savaşta afiş/halka sadeleştirme | `src/js/x/28_kayd.js` `x/28_sakin.js` `src/css/28_*.css` | Dikey yaratma ekranında 3B karakter görünür, sağa/sola kaydırma ve ‹ › ile sınıf değişir. Mobil savaşta yer halkaları ince ve yarı saydam, seviye/kombo/afiş/ipucu küçük ve ayrı şeritlerde. Gerçek cihazda ölçülmedi |
| Kasabanın sesi: halk birbiriyle konuşur, 12 yan hikâye (43 bölüm, ziyaret ziyaret ilerler, `P.soz28`), 35 tek sohbet, 29 ek replik; okuma süresi uzunluğa göre (`rt28`, diyalog kutusu ve replikler dahil) | `src/js/x/28_soz.js` `x/28_soz_veri.js` `src/css/28_soz.css` | Ana göreve bağlı değil; Vorh, Ilse, Kezban Ana, Ozan'ın mührü, Konsey ve Gözcü Ayla ile tutarlı. Bölüm arası en az 2,5 dk, seviye/perde kapılı. Gerçek cihazda ölçülmedi |
| Alfa 1.8 efektler (`99zzzzzzzz_fx18.js`) | `0bfe035` | ateşlere doku, dokusuz kutulara doku, vuruş cinsine göre 7 efekt şekli, element rengi |
| Oto-hedef yapışkanlığı (56_flow) | `3c7f7aa` | savaşta karakter vuruştan vuruşa başka düşmana dönmez (1,5 sn) |
| DI1–DI6 Diablo Immortal esinli | `5c8d92a` `7f0148c` `8c06269` `6d248e8` `b0128d7` `2ce7582` | `99zzz_di15*.js`; madde durumu `docs/fikir/DI50.md` |
| RK17 Dünya Kademesi, Rekabet, Derinlik Puanı · denge (Mahzen 1–3 %25 yavaş) · envanter/öncelikli hedef düzeltmesi | `86bba8b` `d65cdf6` `d61aa8a` | |
| YOL18 · 48 yükseliş yolu + Alfa 1.3 paketi + KDX19 Kodex uyanışları | `4a92980` `318480b` `d83b681` `a5f8880` | kartlar `assets/ui/paths/`; 🟡 4 kişilik partide uzak iskelet ~41 çağrı/kişi |
| YOLK20 · yol kuralları (48 yol oynanış kuralı) | yolk20 | `99zzzzzz_yolk20.js`; dealHit/enemyHitPlayer/doRoll/useSkill/killEnemy/payCost/playerDie kancaları; kurallar YK20 tablosunda (TR+EN). 🟡 denge gerçek oyunda izlenecek |
| Mobil HUD sadeleştirme · eski vektör ikonlar kapalı · İngilizce (kısmi) | `5f8589b` `457d18c` `bfe81cd` `9589d51` | |
| H15 HUD yerleşim çözücü (`99zzzzzzz_hud16.js`) | `0582dce` `fb9bfa2` | çakışan HUD öğeleri itilir (0,05 ms/kare), menü odağı (hata 9). Test `python3 tools/hud.py` (7 ekran) |
| MMIC16 minimap NPC simgeleri (`99zzzzzzz_mmic16.js`) | `fb9bfa2` | kasabada uzak etiket simgesi minimapte de |
| Doku sistemi, stokastik zemin, karakter oranı, Verlet pelerin, CC0 ses ve müzik | `46bf763` `15b221a` `00cc4c0` `9e53779` `b039cf9` `3ca2bd5` `5b18317` `afddde3` `a535af6` `f415b6b` | |
| Araçlar ve belgeler: kx.py, ship.sh, /paket · docs düzeni · CSS denetimi · hud.py · ship.sh main'i otomatik alır | `e09a37b` `2468a31` `6e443b7` `0582dce` + 2026-12-03 toparlama | |
| UP19 · kalabalık ayrışması + travma sarsıntısı (Alfa 1.4) | up19 | `99zzzzzz_up19.js`; aday değerlendirmesi `docs/fikir/GITHUB_ADAYLAR.md` sonunda (neler alındı/reddedildi). Ek çizim çağrısı 0. 🟡 gerçek cihazda ölçülmedi |
| KALE21 · Kül Kuyusu + 6 bina (Alfa 1.4) | kale21 | `99zzzzzzzzzzzzz_kale21.js`; meydan ortasında sondaj kuyusu (kafes asansörle iniş/çıkış sinematiği), çevresinde girilebilir Han/Demirhane/Simyahane/Mühürhane/Çarşı/Talimhane; taş istasyonlar ve NPC'ler binaların içinde, ustalar istasyonlar arası çalışır, oyuncu tezgâha gelince karşılar; içerideyken çatı/ön duvar kesilir. 🟡 gerçek cihazda ölçülmedi |
| ON · öncelikli olay sistemi | on | `99zzzzzz_on.js`; `ON.add(olay,fn,öncelik,kimlik)`; yolk20/yol18/up19 sarmalayıcıları taşındı; HOOKS.md'de dinleyici tablosu. Sonraki: eski modüllerin killEnemy/dealHit sarmalayıcıları fırsat buldukça ON'a |
| GATE27 · ilk 30 dk: sistemler seviyeyle açılır | gate27 | `99zzzzzzzzzzzzzz_gate27.js`; 19 sistem Sv2–20 arası açılır, açılışta tek seferlik tanıtım kartı; eski oyuncular sessizce açık; Ayarlar'dan kapatılır |
| INTRO27 · prolog yerine giriş sinematiği | intro27 | `99zzzzzzzzzzzzzz_intro27.js`; gemi kanaldaki limana yanaşır → Rehber Thyra şehre yürütür → 6 bina renk koduyla tanıtılır (hardal Han, pas Demirhane, adaçayı Simyahane, mor Mühürhane, çivit Çarşı, bordo Talimhane) → kuyu → renk kartı → oyun. Eski prolog (99k_prolog10) ve w4Intro yeni karakterde devre dışı. 🟡 gerçek cihazda ölçülmedi |
| HALK29 · kale halkı | halk29 | `x/29_halk.js` + `x/29_halk_veri.js` + `css/29_halk.css`; 71 sakin (ev, iş, köken/niyet/tutum), kale saati (24 dk gün, ışık bağlı), A* önbellekli yürüyüş, birleşik iskelet (≈7 çağrı), görünür üst sınır 16/10, Han [15,3,31,13], sığınmacı kampı, konuşma kartı (8 konu + sır), 36 günlük haber döngüsü, mekân sohbetleri 28_soz balonuyla. Hikâye: `docs/fikir/HIKAYE_KUYU.md` |
| OLCUM27 · gerçek cihaz ölçüm rutini | olcum27 | profil raporuna *İndir*; `tools/olcum.py` → `docs/olcum/README.md` tablosu. 🔴 henüz gerçek cihaz satırı yok |
| RK18 · derinlik itibarı (rekabet) | rk18 | `99zzzzzzzzzzz_rk18.js`; 20 unvan + ilerleme, 10 amblem ve 8 renk şeması (DP ile açılır), rakip (tablodaki bir üst arkadaş) ve ML satırı, rekora kaç kat kaldığı, 10 katta bir mühür + duvar, 8 haftalık geçmiş, sefer özeti, paylaşım kopyası, parti rozetleri (amblem/unvan/DP, "En Derin"), rekor duyurusu `k:'dp18'`, Gümüş+ halka, Elmas+ nabız. Kural: parti üyeleri de indikleri katın DP'sini alır. 🟡 gerçek iki cihazla denenmedi |
| NET18 · online akıcılık | net18 | `99zzzzzzzzzz_net18.js` + `12_net.js` cm kalanı (a[8]/a[9]); gönderen saati, uyarlanır tampon, Hermite eğrisi, 200 ms sönümlü öngörü, düşmanlarda tampon; gönderim 30/15 Hz. Sentetik test: hız titremesi sd 4,8 → 0,13 (60 ms jitter). 🟡 gerçek ağda ölçülmedi |
| FIX28 · online mahzen inişi + kale görevleri | fix28 | `99zzzzzzzzzzzzzzz_fix28.js`; kafes asansör sinematiği online'da atlanıyor (eskiden NET.lock/rcGo kayboluyor, misafir ve oda sahibi kalede kalıyordu); görev ünlemleri NPC'yi izliyor; "MAHZENE İN" yazısı kalktı, kuyuda altın kabuk. Sahte paketle iki yönlü test geçti. 🟡 iki cihazla denenmedi |
| KEYG28 · yazı kutusu ve dokunma | keyg28 | `01a_keyg28.js` (10 global dinleyici yazı kutusundan süzülür; Esc ve F tuşları muaf); odakta basılı hareket tuşları bırakılır; İlk adımlar ve Bugünün hedefleri dokunuşu yutmuyor; iOS yazı alanları seçilebilir. Panel taraması 39 panel × sekme, hata yok (masaüstü) |
| SON30 · açık küçük işler + optimizasyon | son30 | `x/30_son.js`: oyuncu plakasında itibar rengi parıltısı (Tunç+), kale minimapında sıradan evler de %60 renkli, dünya patronu partide paylaşılır (misafir kopya doğurmaz, ödülü alır). Kuyu kabuğu daha altın. 60 FPS: öfke düğmesi ve beceri çubuğu her kare DOM yazmıyor (`65_combat2`, `26_action`). Plan: 24 madde `docs/plan/bitti/` ile işlendi. qa (3 görünüm), play.py, perf (kale/zindan/savaş) geçti; savaş JS 7,3 ms/kare, payın ~6,9 ms'i çizim (düşman instancing gerekir) |
| V1_34 · Canlı Dünya (prosedürel) | v1_34 | `x/34_v1.js`: **V1-20** karakter yaratma vitrini: sabit 3/4 kamera, hafif salınım, sürükle-çevir (bırakınca 2,5 sn sonra döner), sınıf imza hareketi + savaş duruşu. **V1-19** zincir eşiklerinde (5/10/15/25…) zoom + yavaşlatma, seçkin öldürmede zoom; zoom darbeleri çarpanla (ZP34), ped yakınlığı artık sıfırlanmıyor (hata düzeltmesi). **V1-18** efsanevi/mitik düşüş: nabız huzme, dönen halka, mitikte beyaz çekirdek ve altın akış. **V1-13** zindanda harita dışı uçurum tabanı (biyom sisi, çatlak kaya, kor; LOW'da kapalı, +1 çizim çağrısı). Hazır model (KayKit) denendi, Emre'nin isteğiyle bırakıldı; mevcut rig korunuyor. perf: kale/zindan/savaş geçti (savaş 6,9 ms/kare) |
| V1_35 · Canlı Dünya: gövde + animasyon (prosedürel, hazır asset yok) | v1_35 | `99zzzzzzz_dus35.js`: **V1-06** düşman gövdeleri kutu piyon yerine anatomi (torna gövde, incelen uzuv, boyun/çene/kaş/dirsek/diz, kavisli kaburga, cüppe/kanat/kuyruk/şerit kitleri); kit parçaları gerçek malzemeyle ve mergeRig6 ile birleşir, düşman başına çağrı piyonla aynı. `x/35_anim.js`: **V1-04** silah türüne göre kombo, **V1-05** yönlü darbe + topraktan doğuş, **V1-07** türe göre ölüm (3 insansı varyant, iskelet yığılma, canavar yan, hayalet sönme, golem ufalanma). `x/35_gear.js`: **V1-17** ekipman nadirliği biçim değiştirir. `x/35_town.js`: **V1-14** kale halkı insan silueti + iş döngüleri. Kapatma: SET.dus35/an35/gear35/town35=false. Kalabalık LOD: oyuncu çevresinde 24+ canlı düşmanda yeni doğan sade piyon. perf (temel → yeni): kale 179→193, zindan 210→216, savaş 127→134 kare/12 sn; savaş çağrı 483→486. Gerçek cihazda ölçülmedi. |
| V1_36 · Denge + zırh çeşidi + XP donması | v1_36 | **HATA:** 5 bölge patronunda `xp` yoktu → patron ölünce P.xp NaN, tecrübe oturum boyunca donuyordu (yeniden yüklemede düzeliyordu); patron xp'si + gainXp sayı koruması + 1 sn'lik onarım. `x/36_denge.js`: Sv 1–10 kapalı, 11→20 devreye girer. A) güç statlarına seviye bütçesi, aşanı azalan getiriyle sıkıştırılır (mitik pay %15 az). B) öldürme süresine göre yeni düşman canı ×1–3,2 (tecrübe de artar, asla kolaylaştırmaz). Yükseliş yolu ×0,8, ilah ×0,6. Karakter sekmesinde 'Denge' kartı. `x/36_zirh.js`: miğfer 3→30 (metal 12, deri 9, ayin 9), zırh 2→30 (omuzluk × göğüs süsü), eşya kimliğine bağlı; miğfer tepesine tuval doku (dilim dikişi, perçin, oyma / dikiş / nakış). Düzeltmeler: düşmanlara kasaba kasketi takılıyordu (mantar kafa), anatomi teni göz renginden alıyordu (parlak çene/kaş), top eklem omuz/dirsek küçültüldü, kasaba ölü iş kodu silindi. perf: kale 182, zindan 217, savaş 128 kare/12 sn. Gerçek cihazda ölçülmedi. |
| V1_38 · Eşya süslemeleri ×6 | v1_38 | `x/38_suslem.js`: miğfer, zırh (göğüs+omuz), eldiven, çizme, kemer ve silah, eşya kimliğinden 6 süsleme stilinden birini alır; stil sınıfın kendi 6 motifinden gelir (8 sınıf × 6 = 48 motif dizisi: haç/aslan/zambak, rün/hilal/göz, tüy/diş/pençe, kafatası/kemik/zincir, dişli/cıvata/fener, çan/kurdele…). Yükseliş yolu seçiliyse (48 yol) yol rengi ışıltıya, elementi vurguya geçer (alev, buz kristali, şimşek, çelik diken, boşluk küresi); yol sırası vurgu sayısı/dizilimini belirler, ilahlıkta miğferde element tacı. Nadirlik merdiveni: 0 yalın → 1 perçin → 2 iki motif + element → 3 parlayan namlu rünleri → 4 altın çerçeve + taş + kanatlı koruma → 5 altı motif, başın arkasında dönen hale, silahta dönen rün halkası. Malzemeler önbellekli, fps17 iskelet birleşimine girer. Kapatma: SET.suslem38=false. perf: kale 173, zindan 219, savaş 127 kare/12 sn. Gerçek cihazda ölçülmedi. |
| V1_44 · Gelişim akışı (kademe süresi + ganimet + rütbe/itibar) | v1_44 | `x/44_akis.js`. Hedef: o kademede son mahzenin son patronunu ilk öldürüş, toplam aktif oynama süresiyle I 5 · II 10 · III 15 · IV 20 · V 26 … X 76,5 · XV 129 · XX 229 · XXIV 350 sa. Aktif süre ölçülür (görünür sekme + son 45 sn'de hareket/vuruş). Son patron doğarken etkin süre (kuşanılı mitik +%8, ilahi +%20, en çok +%60) hedefin gerisindeyse can ×(hedef/süre)^0,9 (≤×4), hasar ^0,35 (≤×1,8); çok geç kalana can ≥×0,7. V+ artık yalnız bir alt kademenin son patronuyla açılır (18_km2). Fethedilen kademe başına kalıcı mühür +%2 hasar/+1 direnç/+%1 can. Ganimet I–III ×0,70/0,75/0,80, IV ×1, sonra +%5/kademe; derinlik ×0,9→1,1; I–III'te ganimetten düşen mitiğin yarısı, IV'te dörtte biri efsaneviye döner. Mitik kalitesi ×(0,6+0,4·Sv/100). İlahi üretimi I–III %5 / IV %10 / V+ %20 ihtimalle kalır, gerisi mitik. Rütbe/itibar: DP = kat×10×1,3^kademe, Kül Lordu IV dibinde, yeni rütbeler Kor Hükümdarı/Dip Kralı/Işıksız/Kükürt Tanrısı/Son Kademe; eski DP bir kez çevrilir. Saat hedefleri modeldir, oyun testiyle doğrulanmadı. perf: kale 159, zindan 207 (modülsüz 163/209), savaş 119. Gerçek cihazda ölçülmedi. |

## 3 · Açık hatalar ve istekler (Emre bildirdi)
| # | Sorun | Durum |
|---|---|---|
| 1 | Kafa bazen yamuluyor | ✅ kök neden bulundu (z dönüşü birikiyordu), `y16` her kare sıfırlar. Cihazda bakılmalı |
| 2 | Safari'de tetik/beceri tuşları donuyor | 🟡 R1 odak koruması + `y16` dokunmatik uzlaştırma; cihazda doğrulanacak |
| 5 | Orb/Kaos/İlahi/Vaal ipucu | 🟡 R3 Y5 + x117: tüm küre/parşömen metinleri gerçek davranıştan yazıldı (Vaal olasılıkları dahil), yerdeki para etiketi de ipucu verir; cihazda ölçülmedi |
| 6 | Safari tam ekrandan çıkıyor, "medya" sanılıyor | 🟡 R1 Media Session + ⛶ dönüş; cihazda doğrulanacak |
| 7 | Fontlar ve karakter yaratma ekranı sönük | 🟡 R3 Y7; Emre'nin gözüyle bakılmalı |
| 8 | Postür kukla gibi (en büyük sorun) | 🟡 K7 + R2; büyücü/sınıf duruşları gerçek cihazda bakılmalı |
| 9 | Menüde tıklama çalışıyor ama odak görünmüyor | 🟡 H15: odak işareti tıklanan düğmeye taşınıyor; iPad + DualShock'ta doğrulanacak |
| 11 | Android'de karakter dönme (rotasyon) sorunu sürüyor | 🟡 Yeniden üretilemedi (Android dokunmatik öykünmesi, halka/dağınık düşman, basılı saldırı ve oto-savaş: 6 sn'de en çok 1 büyük dönüş). Dokunmatiğe özgü fark otomatik nişan zinciri: `di15b` öncelik katmanı 3 birimden uzak yapışkan hedefi değiştirebiliyordu, oto-savaş `au9Pick` yapışkansızdı → `rot21` tek yapışkan hedef (1,5 sn; yalnız 2,5 birim yakın ya da patron hedefe geçer). Gövde burkulması (göğüs ~60°, kalça ~40°) masaüstüyle aynı. **Emre'den:** ne zaman oluyor (koşarken mi, vururken mi, oto-savaşta mı, dururken mi), tüm gövde mi dönüyor yoksa kafa/gövde mi burkuluyor? |

Kapananlar: 3 (canlanınca görünmezlik), 4 (kumanda odağı), 10 (çift can çubuğu, `5f8589b`). Ek (KEYG28, FIX28): harf tuşuyla yanlış panelin açılması, yazı kutusu dokunuşu yutma, online'da mahzene inememe, kale görev ünlemleri havada kalması.

## 4 · Eksikler (doğrulanmayan ya da bilinçli bırakılan)
- **Gerçek cihaz:** hiçbir paket gerçek cihazda FPS ölçümü almadı (Chrome + Safari). R1/R3 Safari düzeltmeleri cihazda denenmedi.
- **Yayın:** Android APK (`android.yml`, her main push'unda) ve GitHub Pages güncelliği bu ortamdan doğrulanamıyor; Actions sekmesinden bakılmalı.
- **Online:** 4 kişilik partide uzak oyuncu iskeleti ~41 çağrı/kişi; gerçek ağda ölçülmedi.
- **Büyük işler:** three.js r147 → r160 (D56) · iOS (D59) · gerçek karakter modelleri (GLB64 kapalı, prosedürel rig) · düşman instancing (savaş sahnesi 450–630 → 420 çağrı) · tekil dekor atlası · modül birleştirme (`wrap_map.py` en uzun zincirler) · parti bulucu (sunucu gerekir) · sezon/lig (yalnız Kül Seli saatleri var).
- **25'te kısmi:** TURN yalnız ayar (sunucu sağlanmalı) · üs baskını tek oyunculu PvE (D60'ın PvP yarısı yok) · dünya patronu parti içinde paylaşılıyor (SON30), partiler arası değil · birlik etiketi yerel · yapı kodu pasif ağacı yalnız plan olarak alır · kale ele geçirme yok.
- **Test:** `tools/qa.py` duman testi, `tools/hud.py` HUD çakışma testi, `tools/perf.py` göreli FPS kapısı (`--war` savaş sahnesi), `tools/play.py` oynanış botu (tuşlarla savaş, ölüm/doğma, paneller, kayıt).
- **Arşiv:** `docs/arsiv/` eski; yeni iş yalnız bu sayfaya.

## 5 · İş akışı
Ayrıntılı kural: `docs/AGENT_QUICK.md` §Koordinasyon. Kısaca:
1. `tools/sync.sh` (main'i al) → `python3 tools/plan.py siradaki` → `plan.py al V?-??` (sahiplen).
2. Yeni modül: `plan.py sonek <ad>` → `src/js/x/<NN>_<ad>.js`; yeni stil: `src/css/<NN>_<ad>.css` (style.css'e ekleme).
3. `tools/ship.sh "mesaj" --perf` (main'i alır, derler, dala ve main'e gönderir) → `plan.py bitir V?-?? "not"`.
4. Bu sayfayı yalnız Emre hata/karar bildirince, ya da §2 tarihçeye eski işleri eklerken düzenle; durum için asla.

## 6 · Belge haritası
| Yer | Ne | Nasıl okunur |
|---|---|---|
| `docs/AGENT_QUICK.md` | kurallar, komutlar, kancalar, koordinasyon | her oturumda bir kez |
| `docs/PLAN.md` | FPS kapısı, tarihçe (§2), açık hatalar, eksikler (bu sayfa; seyrek değişir) | `kx.py plan` |
| `docs/plan/` | **100 maddelik V1–V5 planı + madde başına durum dosyaları** | `plan.py durum / siradaki` |
| `docs/PROMPTS60.md` | tüm görev metinleri (A–E, P, I, Y, F kodları) | yalnız `kx.py pk/t` |
| `docs/HANDOFF.md` | mimari, kararlar, öğrenilenler | yalnız ilgili başlık |
| `docs/FIRESTORE_RULES.md` | Firestore kurallarının açıklaması | gerekirse |
| `docs/fikir/` | ALFA13 (F1–F20), DI50, DOVUS_POSE, PAKET_2, ARAC_KAYNAKLARI (§8 bedava paketler), D4_POE2 (G1–G40, C1–C10), DOKU_PAKET, GEMINI_ORTAK | `grep -n` ile tek madde |
| `docs/oto/` | CHANGELOG izlenir; MODULES, HOOKS, CSS_AUDIT yerelde üretilir (izlenmez) | araçlar üretir; elle düzenleme |
| `docs/arsiv/` | eski yol haritası, 50 eksik analizi, eski YAPILACAK_EKSIK | okunmaz; gerekirse `grep -n` |
