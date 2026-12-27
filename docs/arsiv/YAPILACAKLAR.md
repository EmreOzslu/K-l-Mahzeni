# YAPILACAKLAR · Kül Mahzeni geliştirme yol haritası

Durum etiketleri: ✅ yapıldı (sürüm) · 🟡 kısmen · ⬜ yapılmadı. Öncelik: P0 en yüksek → P3.
Kurallar için `docs/HANDOFF.md`. Her madde: hedef dosyalar, kabul ölçütü, teknik not.
Neden ve nasıl ayrıntısı için `docs/EKSIKLER.md` (50 madde, numaralı).
**Devralınan yeni notlar (A–G) en üstteki "P0 — Acil" ve "Yeni maddeler" bölümlerinde; A, B ve C önce yapılır.**


> **Sıradaki işler:** [`docs/arsiv/PROMPTS60.md`](PROMPTS60.md) — 10 parça (K1–K10), ucuz ve gerekliden pahalı ve gereksize doğru sıralı. Art/doku işleri (⏸) bekletiliyor.
> **Doku ve efekt katmanı:** ayrıntı için [`docs/arsiv/HANDOFF.md`](HANDOFF.md) → "Doku ve efekt katmanı (son durum)".

## ⭐ Durum özeti · Alfa 1.2 (önce bunu oku)

**Alfa 1.2'de gelenler (modüller `src/js/99zzz_*`):**
| Alan | Ne yapıldı | Modül |
|---|---|---|
| Çizim ikonografi | Emre'nin 30+ görsel paketi 21 atlasa (`assets/ic12`, 128 px hücre) ve arayüz parçalarına (`assets/ui12`) kesildi. Eşya ikonları taban/kademe/türev (Kadim, Kararmış, Külden: renk filtresi) ve nadirliğe göre; beceriler sınıf başına (Mızrakçı ve Ayna Dansçısı kendi 25'lik paketleri); sınıf amblemleri; para/malzeme; görev işaretleri (! ? ✓); patron portre kartı + patron çubuğu; Kodeks → Bestiyer; dünya haritası (M); nadirlik çerçeveli envanter hücreleri; deri panel dokusu; kale sancaklarında arma paketi. Ayarlar → "Çizim ikonlar" ile vektöre dönülür. | `ic12` |
| 20 yeni düşman | Kendi portreleri, rengi, elementi, direnci ve özelliğiyle (can çekme, zehir bulutu, yansıma, çağırma, lanet, ayaz, yakma, sendeletme, zırh); 5 bölgeye dağıtıldı | `en12` |
| Ocak (üs) | 1. aşama (aşağıda ayrıntı) | `base11` |
| Denge | Bölge testere dişi kaldırıldı (kesintisiz kat zorluğu), üs fiyatları gelire göre | `bal12` |
| Oyun sonu | Uber Sunağı, haftanın patronu, kademe kırpması, üretim olasılık tablosu | `end12` |
| Performans | Parçalı zemin + elle eleme (üçgen −%50), dekor örnekleme, kat belleği bırakma, kumaş doku önbelleği, WebGL hasar sayıları, r128 instanceColor çökmesinin kökü | `perf12` |
| Çevrimiçi/hesap | Partiyle açık dünya, hasar paketi tavanı, kurtarma e-postası, hesap silme, Firestore oda kuralı açığı | `net12`, `firestore.rules` |
| Erişilebilirlik | Yazı/düğme boyutu, renk körlüğü paleti (eski filtreye bağlı), flaş azaltma, tuş atama, G/H çakışması, bölüm kontrol noktası, kayıt şeması göçü, destekçi düşman | `a11y12` |
| İçerik | Düşman görünüm çeşitliliği + kadim varyant, bölgeye göre müzik tonu, sinematik prolog, Beceri gücü tablosu, 3 yeni görev veren | `content12` |
| His/arayüz | Sıradan vuruş sarsıntısı %40 kısa + tavan (tam sarsıntı yalnız kritikte), iPad kumandada klavye açılmaz, dokunmatik aç-kapa döngüsü, klasik can/mana çubuğu (otomatik/hep/kapalı), yenilikler sağ üst rozette, çatılar %75 saydam, prolog "Mahzen Çıkışı → Kül Kalesi", Kül Fırtınası | `v12` |
| Araçlar | `tools/hooks.py` → `docs/HOOKS.md` (sarmalama zinciri, silinen sarmalayıcı 0), `tools/css_audit.py` → `docs/CSS_AUDIT.md` | — |

**8 radikal yenilik (1.2):** 1) Ocak: kendi üssün + hizmetkâr/muhafız/işçi otomasyonu · 2) Uber kademe · 3) Haftanın patronu rotasyonu · 4) Partiyle açık dünya · 5) 20 özellikli yeni düşman (yansıma, zehir, çağırma, lanet…) · 6) Dünya haritasıyla hızlı yolculuk · 7) Kül Fırtınası olayı (risk/ödül) · 8) Bestiyer + öldürme kaydı.

### Kalanlar (3 başlık)
1. **Emre'nin yapacakları / dış hizmet:** `firestore.rules` içeriğini Firebase konsoluna yapıştırıp Publish (oda ele geçirme açığı kapanır) · TURN sunucusu (ücretli) · mağaza/iOS hesapları.
2. **Gerçek cihaz testleri:** iPad + kumanda (R1, klavye, müzik), Android APK (ikonlar, sancaklar, fırtına), 3+ cihazla oda sahibi göçü, 60 FPS ölçümü (yazılım GL'de ölçülemiyor).
3. **Büyük teknik işler:** İngilizce yerelleştirme (metinler kodda gömülü), three.js r128 → güncel sürüm, karakter modelinin daha derin anatomik detayı ve kumaş fiziği (mevcut: diz/dirsek, uzuv incelmesi, çok panelli cübbe, yay-sönümlü pelerin), açık kaynak ses paketi (ağ izni gerekir), üs 2. aşama (baskın için sunucu).

---

## Önceki özet · Alfa 1.1 (önce bunu oku)

**Alfa 1.1'de gelenler:** destansı patron savaşları (`99z_boss11`) · Kül Mızrakçısı + Zincir Bekçisi seti + yeni sınıf Ayna Dansçısı (`99w_cls10`) · zor başlangıç, 15. kata kadar yarı tempo, 25. kata kadar yarı düşüş, son 5 kat ×2,6/×1,9 (`99x_bal11`) · eşya ×4 (`99zz_items11`) · yön bulma + dikili taşlar (`99y_nav11`) · kalede silah sırtta · 60 FPS korumaları (`99zz_perf11`). 1.0.7'den: tutuşlar, prolog, arazi, co-op etkinlikleri, oda sahibi göçü, açık dünya 4 kapı, Talim Alanı, ses ayarı, FXAA/anizotropi.

### 10 öneri (oyunu uçuracaklar)
| # | Öneri | Durum |
|---|---|---|
| 1 | Destansı, fazlı patron savaşları | ✅ 1.1 |
| 2 | Her sınıfa özgü beceri/animasyon kimliği | ✅ 1.1 (Mızrakçı, Bekçi, Dansçı) |
| 3 | Zor ve ödüllendirici başlangıç eğrisi | ✅ 1.1 |
| 4 | Co-op etkinlikleri ve toplanma işareti | ✅ 1.0.7 |
| 5 | Açık dünyada 4 yön + Büyük Mahzen | ✅ 1.0.7 (parça akışı ⬜) |
| 6 | Patron provası ve DPS kuklası | ✅ 1.0.7 |
| 7 | Uber patron kademesi (IV üstü, özel ödül) | ⬜ |
| 8 | Haftalık sezon görevleriyle patron rotasyonu | ⬜ |
| 9 | Eşya kademe kırpması + ★T1 yer etiketi | ⬜ |
| 10 | Üretimde olasılık tablosu + merhamet çubuğu | ⬜ |

### 10 eksik (kapanması gerekenler)
| # | Eksik | Durum |
|---|---|---|
| 1 | Oda sahibi göçü gerçek 3+ cihazla doğrulanmadı | 🟡 |
| 2 | TURN sunucusu yok (simetrik NAT → röle) | ⬜ ücretli hizmet |
| 3 | Görsel varlıklar: panel çerçeveleri, ikonlar, patron portreleri | ⬜ Emre üretecek |
| 4 | Açık dünyaya parti olarak girme | ⬜ |
| 5 | Safari müzik/iPad gerçek cihaz testi | 🟡 |
| 6 | Kayıt şeması göçü (yedek var) | 🟡 |
| 7 | Firestore kuralları doğrulaması | ⬜ |
| 8 | Erişilebilirlik (renk körlüğü, yazı boyutu) | ⬜ |
| 9 | Hesap kurtarma / silme | ⬜ |
| 10 | Nadir tek karelik çizim hatası (`isInterleavedBufferAttribute`) | 🟡 izleniyor |

### 10 optimizasyon (60 FPS'ten düşmemek)
| # | Optimizasyon | Durum |
|---|---|---|
| 1 | Sekme dönüşünde DPR üst üste küçülmesi | ✅ 1.0.7 |
| 2 | Kalite yöneticisi histerezisi + ısınma | ✅ 1.0.7 |
| 3 | Mobilde etiket güncellemesi 30 Hz | ✅ 1.1 |
| 4 | Patron yağmuru ≤ 14 halka, co-op dalgası tavan sınırlı | ✅ 1.1 |
| 5 | Kasaba aktörleri LOD (24+ gizli, 5/20 Hz) | ✅ 1.0.7 |
| 6 | Mini harita 5 Hz | ✅ (vardı) |
| 7 | Anizotropi profil bazlı (2/4/8), FXAA yalnız Yüksek | ✅ 1.0.7 |
| 8 | Zemini parça (chunk) başına tek mesh | ⬜ |
| 9 | Dekorlarda `InstancedMesh` | ⬜ |
| 10 | DOM hasar sayıları yerine WebGL atlası | ⬜ |

**📱 Gerçek cihazda bakılacaklar:** iPad + kumanda (R1 basılı, müzik) · yeni karakter (açılış → prolog → kale) · Mızrakçı/Dansçı yakın çekim · 50. kat patronunda fazlar ve sinema bantları · iki cihazda P2P ve oda sahibi göçü · Android TV.

---

## P0 — Acil: mobil HUD pırpırı ve Safari müzik sesi (yeni, devralınan notlardan)

### A. Mobil HUD düğmeleri panel üstünde pırpır ediyor (z-index ve katman izolasyonu) — 🟡
- ✅ Asıl pırpır kaynağı: `calm` sınıfını `34_mobclean.js` (12 birim, 300 ms) ve `56_flow.js` (13 birim, her kare) birbirine zıt açıp kapatıyordu. Tek otorite `56_flow.js`, 13/16 birim histerezisle.
- ✅ `92_fix10.js`: `#panel`/`#slotO` açıkken `body.pnlo10` → mobil aksiyon düğmeleri gizli, animasyonsuz, dokunulmaz. `tools/qa.py` bunu denetliyor.
- ⬜ Tüm z-index ölçeğinin yeniden düzenlenmesi (aşağıdaki şartname) — kilit sorunu çözdüğü için şimdilik ertelendi.
Hedef: `src/style.css`, `src/js/09_ui.js`, `src/js/80_mobile.js`, `src/js/56_flow.js`
- Kök neden (önceki yapay zekânın tespiti; yeniden doğrula): `#panel` düşük z-index'te, `#mpot`/`#mpot2` (57), `#ofk5`/`#sabar` (58 `!important`), `#aimx` (70) panelin üstünde kalıyor; `body.mob.calm` ve animasyon değişimleri panel açıkken pırpır ettiriyor. (`style.css`'te `#slotO` 40, `#sabar` 40→58 görülüyor.)
- Çözüm: tek bir global z-index ölçeği: 1–9 sahne/etiket · 10–29 canlı HUD (hiçbiri 29'u aşmaz) · 30–39 geçici ipucu · 40–59 tam paneller (`#panel` 45, `#slotO` 50, `#boonO`/`#atl7` 52) · 60–89 sistem/hesap/oylama (`#accO` 65, `#rcV` 70, `#cmdO` 80) · 90+ sinematik ve hata.
- Panel açılışını tek noktadan `body.panel-open` ile yönet; sınıf aktifken `#tsk #mpot #mpot2 #ofk5 #xact #pka #joy #sT` → `visibility:hidden;pointer-events:none;animation:none!important`. Hızlı acil yama: `body:has(#panel:not(.hide))` / `body:has(#slotO:not(.hide))` ile aynı kural.
- Kabul: telefonda her panel açılışında hiçbir HUD düğmesi görünmez/titremez; panel kapanınca eski yerine döner.

### B. Safari'de (iPad/iPhone) müzik sesi sorunu — 🟡 (cihazda doğrulanmadı)
- ✅ `92_fix10.js`: zindan/patron müziği `setInterval` içinden `play()` ediliyordu; iOS bunu dokunuş dışı sayıp reddediyordu (hata yutuluyordu). İlk dokunuşta iki müzik öğesi sessiz kazançla bir kez çalınıp kilidi açılıyor.
- ✅ iOS'un `interrupted` AudioContext durumu (arama/kilit/uygulama değişimi) artık dönüşte ve dokunuşta `resume` ediliyor.
- ⬜ Belirti hâlâ sürüyorsa (kısık/dalgalı ses) Emre'den ayrıntı al; sonraki aday: müziği MediaElementSource yerine doğrudan `<audio>` ile çalmak.
Hedef: `src/js/76_r1.js` (`MU6`, `mel6`), `src/js/01_util.js` (`auInit`, `AU.m` ana kazanç 0,34), `src/js/59_music.js`, `src/js/59b_bossmusic.js`, `src/js/89_perf10.js`
- Belirti: Emre, önceki oturumda Safari'de müzik sesinde sorun olduğunu söyledi (tam belirti belirsiz: çok kısık / hiç yok / ses dalgalanması). **Önce Emre'den ne duyduğunu sor.**
- Kod gerçeği: müzik `<audio>` öğesi → `createMediaElementSource` → `GainNode` → `AU.m` zinciriyle çalıyor (`76_r1.js`). iOS Safari'de MediaElementSource zinciri sessiz kalabilir, `<audio>.volume` iOS'ta işlemez, AudioContext kullanıcı hareketi olmadan `suspended` kalır, sessiz/telefon modunda WebAudio susabilir. Bunlar **hipotez**, hiçbiri bu depoda doğrulanmadı.
- Çözüm adayları: iOS'ta müziği `AudioBuffer`/`decodeAudioData` ile çal (büyük dosya için parça parça) ya da `<audio>`'yu zincire sokmadan doğrudan çal ve sesi yalnız `gain` ile değil `volume` ile yönet; ilk dokunuşta `AU.ctx.resume()`; `visibilitychange` sonrası yeniden başlatma; ana kazanç ve patron/zindan müziği dengesini Safari'de ayrı kalibre et.
- Kabul: iPad Safari'de müzik ve efektler birlikte duyulur, ses ayarı çalışır, arka plana alıp dönünce müzik devam eder. Gerçek cihazda test şart.

### C. Kalan cerrahi hızlı kazanımlar (4 dosya) — ✅
- ✅ Zaten yapıldı (1.0.6 sonrası): sis kamera mesafesine bağlı, mobil bloom kapalı, DPR 1,15/1,5/1,75, APK auto=mid, dokunmatikte gren kapalı, PSys boş kare atlama, dekal materyal havuzu.
- ✅ `updateLights` zaten `89_perf10.js`'te sıfır tahsisli olarak yeniden tanımlı (03'teki sürüm ölü kod).
- ✅ `backdrop-filter` mobilde zaten kapalı (`style.css` `body.mob #xtip,.achT,.ach5…`).
- ✅ `ringFx`/`flashFx` havuzlu `fadeMat` kullanıyor.

---

## P1 — Yeni maddeler

### D. Diegetik arayüz, ikonografi ve 25/50. kat patron önizleme kartı — 🟡
- ✅ (`99c_wpboss10.js`) Geçit Taşı'nda 25. kat kehribar, 50. kat kızıl parıltı (kilitliler soluk); tıklayınca sağda (dikey/dar ekranda altta) patron kartı: ad, unvan, element, alan seviyesi, hikâye repliği (`STORY`), ödül, "Mahzene Gir". Portre `assets/bosses/actN_25.webp`/`actN_50.webp` eklenince kendiliğinden görünür; yoksa simge.
- ⬜ 9-slice çerçeveler ve el boyaması ikonlar: görsel dosyalar gerekiyor (Emre üretecek).
Hedef: `src/style.css`, `src/template.html`, `src/js/09_ui.js`, `09b_hud.js`, `09c_icons.js`, `44_icons.js`, `assets/ui/`, `assets/icons/`, `assets/bosses/`
- Envanter, stat, beceri, pasif ve mahzen ekranları düz CSS kutusu yerine `assets/ui/*.webp` dövme demir/taş `border-image` (9-slice) çerçeveleri ve dokulu arka planlarla (tasarım Google Stitch ile).
- Kodla çizilen SVG eşya ikonları yerine `assets/icons/` (veya tek `items_atlas.webp`) altında 128×128 şeffaf el boyaması ikonlar (ChatGPT Image ile üretilecek); dosya yoksa mevcut SVG fallback.
- Mahzen/waypoint ekranında 25. katlar turuncu/kehribar parıltı (`#ff9a30`), 50. katlar kızıl (`#ff2a20`); tıklayınca sağda (dikey mobilde altta) patron kartı: portre (`assets/bosses/actN_25.webp`, `actN_50.webp`), ad/unvan, element, lore sözü, özel ganimet, **"Mahzene Gir"** düğmesi.
- Not: görsel varlıkları Emre ya da dış araçlar üretir; ben üretemem. Çerçeve/ikon yokken sistem çalışmalı.
- Kabul: tüm paneller çerçeveli görünür, eksik dosyada oyun bozulmaz; 25/50. katta kart açılır.

### E. Süper hareketleri sınıf becerisine dönüştürme (`#sabar` / `#sarad` kalksın) — ✅ (`99b_capstone10.js`)
- ✅ Her sınıfın 5 süper hareketi (animasyon/efekt/ses aynen `SA_ARCH`) beceri ağacında Lv 24/28/32/36/40 nihai beceri: bedel 45–65, bekleme 11–16 sn, `attack/spell + area` etiketleri (destek taşı uyumlu). Kumanda süper çarkı, `#sabar`, 5–9 tuşları ve kombo ile otomatik tetikleme kapandı (aynı hareket iki yoldan çıkmasın).
- ⬜ Uzak oyunculara nihai becerinin özel efekti yalnız sonuç olarak gidiyor (`SA_ARCH` ağdan yayınlanmıyordu, eskisi gibi).
Hedef: `02b_data.js`, `07_combat.js`, `07b_skills.js`, `19_ascend.js`, `26_action.js`, `29_godhood.js`, `11_pad.js`, `style.css`
- Konsolda sağ tuşla açılan `#sarad` radyal çarkı ve `#sabar` çubuğu kalkar.
- Her sınıfın süper hareketi (animasyon, VFX, ses aynen) o sınıfın `SKILLS` ağacına ileri seviyede (Lv ~24/32/40) **nihai beceri** olarak taşınır: 45–65 kaynak, 10–16 sn bekleme, destek taşı ve mühür uyumlu.
- Dikkat: `36_auto.js` Y/V ve 5-9 süper hareketlerini zaten otomatik/kombo tetiklemeye çevirmişti; çakışmayı önce haritala.
- Kabul: çark/çubuk yok; her sınıf nihai becerisini yuvaya koyup kullanabilir; eski kayıtlar bozulmaz (`PERSIST` göçü).

---

## P2 — Büyük özellikler (sonra)

### F. Kül Kalesi'nden 4 yöne açık dünya ve Büyük Mahzenler — 🟡
- ✅ (`99t_world10`) 4 kapı: Kuzey/Kül Dağları, Doğu/Yanık Topraklar, Batı/Kurumuş Ovalar, Güney/Kül Bozkırı (mevcut); her yön ayrı seed + bölge paleti + ayrı bölge anahtarı. Her açık dünyada Büyük Mahzen girişi (açılmış en derin devasa kat).
- ⬜ Parça akışlı kesintisiz dünya (64×64 chunk), dünya haritası, partide açık dünya senkronu (eskiden de yoktu: konuk "Partide lider girer" alır).
Hedef: yeni `src/js/87_openworld.js`, `88_ow_stream.js` (son numaralardan sonrası; çakışma varsa kaydır), `45_town3.js`, `06_world.js`, `25_world.js` (Kül Bozkırı zaten var), `75_biomes.js`
- Kuzey (Kül Dağları), Güney (Solgun Orman/bataklık), Batı (Kurumuş Ovalar), Doğu (Yanık Topraklar); yürüyerek veya binekle (`MOUNTS`) çıkış.
- Deterministik `WORLD_SEED` ile 64×64 parça akışı, oyuncu çevresinde 3×3 (yüksekte 5×5), uzaklaşanlar havuza; `InstancedMesh`; online partide herkes aynı dünyada.
- Mağara/kuyu girişlerinden 2–3 kat geniş **Büyük Mahzen**'ler; çıkış aynı girişe. Sis perdeli dünya haritası.
- Önkoşul: P1 arazi (`getGroundY`) ve chunk'lı zemin işi.
- Kabul: dört yönde 30 dk yürüyüşte bellek sabit, partide haritalar birebir aynı.

### G. Android TV portu (en az 45 FPS, algısal kalite kaybı olmadan) — 🟡
- ✅ Kabuk: `LEANBACK_LAUNCHER`, `android.software.leanback` (zorunlu değil), 320×180 dp afiş (`res/drawable-xhdpi/tv_banner.png`), `UiModeManager`/`FEATURE_LEANBACK` ile TV algılama → UA'ya `KulMahzeniTV/1`.
- ✅ Oyun (`03_engine` `TV10`, `69_fps` `dprBase10`, `99d_tv10.js`): iç tampon en çok 1280 px genişlik, MSAA varsayılan kapalı, bloom kapalı (mobil yolu), parçacık bütçesi ≤0,65, telefon düzeni ve dokunmatik HUD kapalı, %4 overscan güvenli alanı. Kalite yöneticisi (H) 52 FPS altında kademe düşürür.
- ⬜ TV kumandası D-pad ile tam menü gezintisi (Bluetooth kol `31_padnav` ile zaten çalışıyor; uzaktan kumandanın ok tuşları denenmedi). ⬜ Gerçek TV'de 10 dk p95 kare süresi ölçümü.
Hedef: `AndroidManifest.xml`, `MainActivity.kt`, `res/drawable/tv_banner.xml`, `03_engine.js`, `69_fps.js`, `70_perf.js`, `11_pad.js`, `31_padnav.js`, `style.css`
- Donanım varsayımı: Xiaomi Mi Smart TV sınıfı, 4 çekirdek ARM, düşük dolgu hızlı Mali, 1,5–2 GB RAM. Hedef 60, sert taban 45 FPS (22,2 ms).
- Kabuk: `LEANBACK_LAUNCHER`, `uses-feature leanback required=false`, `touchscreen required=false`, `android:banner`; `UiModeManager` ile TV tespiti → UA'ya `KulMahzeniTV/1`; D-Pad ve BT kol tuşları sistem geri/menüsüne takılmadan oyuna.
- Grafik profili `TV`: iç çözünürlük en çok 1280×720 (güçlüyse 1440×810), `setPixelRatio(1)`, MSAA kapalı, anizotropi 2; `EffectComposer`/bloom kapalı, `ACES` + pozlama ~1,22, ışıltı için mevcut additive `TEX.dot` sprite'ları.
- `TV_FGOV` kare koruyucu: 1,5 sn boyunca kare süresi >21 ms ise sırayla: görüş dışı AI/anim uyku mesafesi 22→15, parçacık çarpanı 0,65→0,40, dinamik ışık 3→2, devasa katta eşzamanlı aktif düşman 75–85.
- Bellek: ~11 MB gömülü base64 ses/müziği APK/TV'de `assets/`'ten tembel yükle; kat değişiminde eski doku/tamponları bırak.
- 10 feet arayüz: `KulMahzeniTV`'de dokunmatik HUD kapalı, %4 overscan güvenli kenar, tüm akış (başlık, hesap, yaratma, envanter, pasif, demirci, oylama) kumandayla `.pfoc` odak halkasıyla.
- Kabul: gerçek TV'de 10 dk oynayışta kare süresi p95 < 22 ms; tüm menüler fare/dokunma olmadan gezilir. **Gerçek TV olmadan doğrulanamaz.**

---

## Devralınan 3 blok (Emre'nin son talimatı, KİP B ile uygulandı)

### H. Sekme/arka plan dönüşünde görüntünün kademeli bozulması — ✅ (`69_fps.js`, `89_perf10.js`)
- Kök neden 1: `fgApply` DPR tabanını renderer'ın **zaten düşürülmüş** değerinden okuyordu → her `resize`/sekme dönüşünde çözünürlük üst üste küçülüyordu. Şimdi taban her zaman profilin hedefi (`dprBase10`).
- Kök neden 2: geri yükselme 4 sn boyunca >59,3 FPS istiyordu (telefonda neredeyse hiç) → tek yönlü düşüş. Şimdi <52 FPS'te iner, 8 sn kesintisiz 55+ FPS'te çıkar; kısa sürede yeniden düşerse bekleme ikiye katlanır.
- Kök neden 3: `PBUD` (parçacık bütçesi) ve ısı koruması (`TH10`) geri dönmüyordu → artık toparlanıyor.
- Dönüşte 3,5 sn ısınma koruması, ölçüm arka planda donuk, bir kare sonra `fgApply()+resize()`; `pageshow`/`focus`; `webglcontextlost/restored`.
- Test: 5 sekme dönüşünde DPR sabit (Playwright). ⬜ Gerçek telefonda 10 kez sekme değiştirip görüntüye bak.

### I. PvP/co-op gecikme — 🟡 (`97_net10.js`, `12_net.js`, `12c_party.js`)
- Teşhis: çift kanal zaten vardı (`rel` sıralı, `st` sırasız/yeniden göndermesiz); MQTT yalnız P2P açık değilken. Sorunlar: ping sıralı kanaldan (kuyruk beklemesi ölçüme giriyordu), enterpolasyon sabit 110 ms, `disconnected` anında P2P kapatılıp bir daha denenmiyordu, kopyala-yapıştır P2P bağlantıları "röle" hızında gönderiyordu.
- ✅ Ping/pong 1 sn'de bir `st` kanalından, EMA + sarsıntı. ✅ Enterpolasyon gecikmesi paket aralığına göre (30 Hz P2P ≈ 45 ms, röle ≈ 100 ms), öngörü en fazla 90 ms. ✅ Gönderim: P2P'de arena 30, zindan 20, kale 10 Hz; rölede 20/12/10. ✅ Geçici kopmada 4 sn sabır (bu sürede röleden gönderim), oda sahibi 5 sn'den başlayıp artan aralıkla P2P'yi yeniden dener. ✅ Parti çerçevesinde `P2P` / `RÖLE` etiketi. ✅ PvP gecikme telafisi: vuruş paketi geldiğinde kurbanın takla dokunulmazlığına saldırganın vurduğu ana göre bakılır (tek yönlü gecikme, en fazla 150 ms).
- ⬜ Paket biçimi küçültme (`ps` ≈ 200 bayt; 30 Hz'de ~6 KB/sn, darboğaz değil; eski sürümlerle uyumluluk riski yüzünden yapılmadı). ⬜ Saat farkı (`clockOffset`) kalibrasyonu. ⬜ TURN sunucusu (simetrik NAT'ta P2P olmaz → röle).
- **Gerçek iki cihazda test:** aynı Wi-Fi'de oda kur → parti çerçevesinde `P2P` ve ping (beklenen 2–15 ms); mobil veri + Wi-Fi → `P2P` mi `RÖLE` mi; arenada taklaya karşı vuruşların sayılması; telefonu 2–3 sn kilitleyip açınca partiden düşmeme.

### J. Yaşayan Kül Kalesi — 🟡 (`98_town10.js`)
- ✅ NPC iş döngüleri: Demirci çekiç (her 3. darbede kıvılcım + ses), Simyacı karıştırır, Okültist dönen rün küresi, Kumarbaz para atar, Seyis atla ilgilenir, Kâhya not alır; 4 birimde baş/üst gövde oyuncuya döner.
- ✅ 3 görev veren: Sur Komutanı Barlas (elit/şampiyon), Kör Ozan İlyas (lord/patron, ateş başında lavta), Yaralı İzci Mira (kat keşfi); `!` altın / `?` gümüş / `?` turkuaz simgeleri; tekrarlanabilir, ödül altın + nadir eşya; `PERSIST: tq10`.
- ✅ 18 → 30 aktör (bölüm ilerledikçe; Düşük/Pil profilinde en çok 16): 6 muhafız (nöbet + devriye), 8 işçi (sandık taşıyan, kazan/süpüren), 6 sığınmacı (ateşte ısınan, panoya bakan), 3 köpek ("Köpeği sev", uyuyan, kapı köpeği), 3 at, 2 fare (oyuncudan kaçar), 2 kuzgun. Düz yolda ulaşılabilir ilgi noktaları arasında dolaşma, 6–16 sn rutin, oyuncuya yol verme.
- ✅ Bark balonları (en fazla 1, 12–18 sn soğuma, panelde gizli; seviye, devrilen bölüm, Mitik, sezon). ✅ Devrilen bölüm başına meydanda sancak kaidesi. ✅ Mesafeli sesler (örs, lavta, ateş), panel/diyalogda kısılır. ✅ LOD: 24+ birim gizli/5 Hz, 14–24 arası 20 Hz.
- ⬜ Konuklar için online senkron (aktörler yerel ve süs). ⬜ Kasaba aktörleri için `InstancedMesh`/basit rig (şu an tam rig; mobil çizim çağrısı gerçek cihazda ölçülmeli). ⬜ Sıcak-soğuk renk derecelendirmesi.

---

## P0 — İnsansı animasyon, gerçekçi silah tutuşları, şarjlı asa, sıfır penetrasyon
Hedef: `04_rig.js`, `04b_anim.js`, `23_hero.js`, `64_anim.js`, `74_alpha.js`, `07_combat.js`, `06_world.js`, `12c_party.js`, `91_rig10.js`
Sorun: küt/robotik hareket, "kule" siluet, silah tek elde sopa gibi, ayak cübbeden, karakter/düşman nesnelerin içinden geçiyor.

### 1. Anatomik eklem hiyerarşisi — 🟡 (1.0.6)
- ✅ Diz/dirsek: `hips → legL(thigh) → kneeL(shin+foot)`, `armL(upperArm) → elbowL(forearm+hand)`; eski adlar korunuyor (`91_rig10.js splitLimb10`).
- ✅ Baş %16 küçük, bacak %14 uzun, bel ince (`88_look.js`); diz 8–12° kırık bekleme, nefes, kontrapost.
- ⬜ Ayrı `waist` kemiği (şimdilik `waist=chest` takma adı), `footL/R` bilek kemiği, `weaponSocket` düğümü.
- 🟡 Ön kol ve baldır uca doğru incelir (`99m_taper10`). ⬜ Gövde/uyluk için `LatheGeometry` profilleri.
- Kabul: yakın çekimde hiçbir uzuv düz kutu/prizma görünmez; eski modüllerin kullandığı tüm düğüm adları çalışır.

### 2. Animasyonun 12 ilkesi — 🟡 (1.0.6, çoğu ✅)
- ✅ Tüm eklemler `1-exp(-k·dt)` ile harmanlanıyor (`sm10`); koşuda 45–65° diz, kontrapost, öne eğim, viraj yatması, çift frekanslı pelvis.
- ✅ 3'lü kombo (sağ → sol ters → ağır çapraz), üst/alt gövde ayrışması (koşarken atış).
- ✅ Hazırlık → patlama → takip: `04b_anim.js` eğrileri zaten ~%22 kurulum / %12 patlama / takip yapısında. `93_anim10.js` kırbaç zincirini ekledi: kalça göğüsten ~80 ms önce döner, dirsek hazırlıkta kurulur (1,05 rad) patlamada açılır; iki elli pozlarda iki dirsek. Zarflı, başta/sonda sıçrama yok.
- ✅ Sınıfa özel takla (`93_anim10.js`, yalnız görsel; mesafe/dokunulmazlık aynı): Şövalye omuz atılması, Cadı mavi izli faz süzülmesi, Rahip koyu dumanlı gölge süzülmesi, Arbaletçi ayak önde kayma, Avcı klasik perende. ⬜ Uzak oyuncular hâlâ klasik perendeyi görüyor (ağ paketine sınıf zaten gidiyor; uzak rig'e de uygulanabilir).
- Kabul: 60 FPS'te kare kare izlendiğinde hiçbir eklemde tek karede >0,35 rad sıçrama yok (saldırının patlama karesi hariç).

### 3. Silaha özgü tutuşlar ve iki el pozlaması — 🟡 (`94_grip10.js`)
- ✅ **Yay (Avcı):** (1.0.7 düzeltmesi) yay yönü göğse kilitli, her pozda dik; sol kol iki kemik IK ile yayı ileri uzatır, atışta sağ el kirişi çeneye çeker, bırakışta geri teper. Önceki sürümde yalnız kol açıları değişiyordu ve yalnız atış anındaydı.
- ✅ **Arbalet:** (1.0.7 düzeltmesi) silah yönü göğse kilitli (yatay, ileri), dipçik sağ omuz boşluğunda; sağ el kabzada, sol el kundak altında (IK), beklerken/yürürken de; atışta omuz tepmesi, sonra sol elle kurma. Önceki sürümde silah kolla birlikte yukarı bakıyordu.
- ✅ **Asa (Cadı/Rahip `staff`):** bilek ters açısıyla her pozda dik bilge tutuşu; büyüde uç hafifçe ileri eğilir, asla mızrak/balta gibi yatmaz.
- ✅ **Şarjlı ateş:** şimdilik yalnız **Ateş Topu**. Basılı tut → asa önde dik, sol el kanalize, asa ucunda büyüyen ışık çekirdeği, yükselen ses; hareket %40 yavaş. Kısa basış = bugünkü normal atış (×1); 1 sn tam şarj = ×2 hasar + %50 büyük patlama + kıvılcım/sarsıntı. Panel/ölüm/takla şarjı iptal eder. Başka beceri eklemek: `CHGSK10` listesine anahtar.
- ✅ **2H:** büyük kılıç, balta, tırpan, çekiçte sol el sağ elin altında sapı kavrar (kol/dirsek kopyalama; gerçek IK değil).
- ⬜ Şarjın ağ paketine (`ch`) eklenmesi: uzak oyuncular şarj pozunu görmüyor, yalnız sonucu görüyor.
- ⬜ Gerçek iki kemik IK; yay/arbalet için gövdenin tam 45° yan dönüşü; Avcı hançer ve 1H kalkan dengesi.
- Kabul: 5 sınıf yakın çekimde silahını o silaha özgü tutuyor (Playwright yakın çekimleriyle kontrol edildi; gerçek cihazda bakılmalı).

### 4. Kıyafet dalgalanması ve sıfır bacak-cübbe çakışması — ✅ (1.0.6)
- ✅ Cübbe 4 yırtmaçlı panel, `DoubleSide`, bacak itme çözücüsü (+0,14 rad), yay-sönümleyici pelerin/etek, dönüş ataleti, sıçrama tepkisi, sırta girme kilidi, uzakta 20 Hz.
- ⬜ Pelerinin 3–4 segmentli tam zincir sürümü (şu an tepe vertex deformasyonu + yay); kemer şeritleri.

### 5. Harita ve nesne penetrasyonu — 🟡 (`95_col10.js`)
- ✅ Katı dekor: tabut, heykel, örs, kristal, mangal, büyük duvar dibi ve zemin mobilyaları çarpışma dairesi alır; sağlam kırılabilirler (fıçı/sandık/küp) kırılana kadar engeldir. Oyuncu ve düşmanlar dairenin kenarında kayar, duvara itilmez.
- ✅ Sıkışma güvencesi: kapı/koridor ağzında ve dar geçitte daire konmaz; kat kurulunca bileşen taraması, dekorla kesilen her cebi (kilitli kısımlar dâhil) bulup o daireleri kapatır. 25 kat × 5 diyarda kesilen cep 0, tarama 1–5 ms.
- ✅ Oyuncu–düşman yumuşak ayırma (takla/sıçramada kapalı, içinden takla atılabilir; patron ve iri düşman itilmez; online konukta düşman itilmez).
- ✅ Duvar arkasına yakın dövüş yok (kaynağı oyuncu olan vuruşlar, ızgara görüş taraması). Düşman yakın dövüşü de duvardan geçmez. Mermi/patlama davranışı değişmedi (zaten duvarda duruyorlar).
- ⬜ Kapı eşiğinde kapsül kaydırma zaten `56_flow.js` köşe düzeltmesiyle kısmen var; ölçülmedi.
- ⬜ Dekor yerleşimi (`41_props`) seed'siz rastgele: online'da konuklar farklı dekor ve dolayısıyla farklı çarpışma görebilir (görsel fark zaten vardı).
- Kabul: 10 dk otomatik dolaşma testi henüz yazılmadı; ulaşılabilirlik testi scratchpad'de (`reach.py` mantığı) — `tools/qa.py`'ye taşınabilir.

---

## P1 — 3B engebeli arazi, merdivenler, kutu/labirent hissini kırma — 🟡
- ✅ (`99j_terrain10.js`) Zindan katlarında deterministik yükseklik alanı: odaların ~%58'i 0,42/0,84 yükseltilmiş, büyük odalarda +0,42 tapınak platformu, aradaki geçişlerde 0,21'lik basamaklar; karolar yükselir, duvarlar/sütunlar komşu zemin kadar uzar; oyuncu, düşman, uzak oyuncu, dekor, ganimet, kan izi, uyarı halkası, efekt ve ışıklar zemine oturur (`gY10`). Çarpışma 2B (oynanış aynı). Kale, arena, patron katı, açık dünya düz.
- ✅ Gölgelendirme: yükselen zemin hafif aydınlık, basamak/platform diplerinde ortam gölgesi (AO), basamak kenarlarında koyu taş kenarlık, büyük düşüşlerin dibinde kaya yığıntısı.
- ⬜ Rampada gövde eğimi/adım uyumu, uçurum ve köprüler, dış mekân doğal kaya yüzleri, doku katmanlama (aşağıdaki şartname).
Hedef: `06_world.js`, `24_layouts.js`, `24b_regions.js`, `75_biomes.js`, `84_regions2.js`, `41_props.js`, `30_tex.js`

1. **Sürekli yükseklik haritası `getGroundY(x,z)`:** üretimde (seeded) hücre/köşe yükseklikleri: çukurlar, yükseltilmiş tapınak platformları, inen/çıkan basamaklı taş merdivenler, eğimli orman patikaları, uçurum kenarları, köprüler, çökük avlu havuzları. Karakter, düşman, ganimet, dekal, tehlike halkaları ve kamera hedefi her karede zemine oturur; merdivende adım yüksekliği/eğim uyumu. Zemin karoları yükseklikli ızgara mesh'ine (chunk'lı) dönüşür.
2. **Kutu hissini kırma:** dış mekânlarda (orman, köy, ölü şehir, uçurum) dik dikdörtgen duvar yerine doğal kaya duvarları, yükselti uçurumları, yıkık surlar, ağaç kümeleri ve uzakta derinlik veren alt katman/vadi siluetleri (vista).
3. **Mevcut varlıkların tam kullanımı:** `rock_face_01`, `namaqualand_boulder_*`, `coast_rocks_01`, `stone_01`, `wooden_ladder*`, `large_castle_door`, `large_iron_gate`, `gothic_statue`, `street_lamp_*`, `dead_tree_trunk*`, `pine_roots`, `stone_fire_pit`, `modular_pipes`, `barrel_*` ve 25+ PBR doku seti (`cobblestone_floor_04`, `monastery_stone_floor`, `mossy_cobblestone`, `burned_ground_01`, `forest_ground_04`, `brown_mud_leaves_01`, `dirt_floor`, `castle_wall_varriation`, `old_stone_wall`, `dark_rock` …) kot farkı, korkuluk, uçurum yüzü ve geçiş kemerlerinde.
4. **Tekrar kırma:** doku katmanlama/karma harita (yol → çamur → çimen, taş → yosun → kül), büyük ölçekli kırık taş/halı/su birikintisi dekalları, tekrar eden dekorlarda `InstancedMesh`.
5. Yeni CC0 merdiven/kemer/uçurum modülleri `assets/CREDITS.md` standardıyla.
- Kabul: her diyar tipinde en az 2 kot seviyesi ve 1 merdiven/rampa; aynı zemin dokusu 8×8 hücreden büyük alanda kesintisiz tekrar etmiyor; mobil çizim çağrısı < 60.

## P1 — Lv 1–20 "zayıf başlangıç" eğrisi ve VFX disiplini (anti-"Çin pavyonu") — 🟡
- ✅ VFX disiplini (`99_vfx10.js`): kıvılcım/duman sayısı, saçılma ve büyük flaş boyutu seviyeye bağlı (Lv 1–15 ×0,45 → Lv 35 ×0,75 → Lv 45 ×1,0; Mitik 1,15; İlah 1,3); erken oyunda neon renkler sıcak çelik/kor tonuna çekilir. Telgraf halkaları ölçeklenmez. Ayarlar → "Efekt yoğunluğu: Seviyeye göre / Tam".
- ✅ Seviye eğrisi (`07_combat.js` `xpNeed`, 2 Ara bir tık daha zor): Sv 20'ye kadar aynı; sonra kademeli (ilk sürüme göre Sv 50 ×2, Sv 80 ×3,1), 80'den sonra ciddi (Sv 99 ×5,5). İlah kapısı (`99l_ilahgate10`): IV · İşkence'de 250. kat patronu (Mitik ya da zaten İlah olanlar açık).
- ⬜ Güç eğrisi dengesi (beceri kilitleri, temel saldırı sıkılığı): ölçmeden ayarlanmamalı; önce kabul testi (Lv 5, 4 düşman ≥ 8 sn) için otomatik ölçüm yazılmalı.
Hedef: `02_data.js`, `02b_data.js`, `07_combat.js`, `07b_skills.js`, `07e_vfx.js`, `62_impact.js`, `67_balance.js`

1. **Lv 1–20 kırılgan başlangıç:** temel saldırı menzil/hız/hasarı sıkı; 3–4 düşmanlık paket konumlanma ve takla ister, tek tuşla ekran silinmez. Lv 1: çıplak temel saldırı + sade kaçınma; Lv ~4: abartısız ilk beceri (ateşli ok, ağır darbe, tek kıvılcım, küçük kan emme kesiği). Destek taşları, çoklu mermi, zincirleme patlama, element reaksiyonu, otomatik tetikleme Lv 20'ye kadar kilitli/mikro; Lv 20–50 kademeli; ekranı sarsan ölçek yalnız oyun sonu ve İlah/Mitik aşamasında.
2. **VFX renk/ölçek disiplini:** erken oyunda neon, dev şok dalgası, aşırı kıvılcım ve gökkuşağı yok: çelik parıltısı, ince toz, koyu kan, sade kor. `vfxScale` ve parçacık bütçesi seviye + beceri kademesine bağlı: Lv 1–15 → 0,45×, Lv 16–35 → 0,75×, Lv 36+/İlahi → 1,0–1,3×.
- Kabul: Lv 5 karakter 4 normal düşmanı ortalama ≥ 8 sn'de, takla kullanarak temizler; Lv 10'da ekrandaki eşzamanlı parçacık ≤ 400.

## P1 — Görsel keskinlik ve sinematik karanlık fantezi ışığı — 🟡
Hedef: `03_engine.js`, `17_gfx.js`, `75_biomes.js`, `style.css`

1. **Keskinlik:** ✅ (bu tur) sis gerçek kamera mesafesine bağlı (`near ≥ d+5`, `far ≥ d+24`); ✅ mobilde tam ekran bloom kapalı, doğrudan render; ✅ masaüstü bloom eşik 0,92, güç 0,32, yarıçap 0,25; ✅ DPR tavanı LOW 1,15 / MID 1,5 / HIGH 1,75; ✅ dokunmatik cihazlarda gren kapalı. ⬜ biyom bazında renk derecelendirmesi (LUT) kalibrasyonu.
2. **Üç noktalı ışık:** ✅ (`99f_light10.js`) oyuncu meşalesi sıcak kor `#ff9c4a`, zindanda gök ışığı %22 soğuk ay dolgusu `#3a5478`; 🟡 PMREM ortam haritası (HIGH'ta var, MID/LOW'da yok); 🟡 rim light (kahramanlarda HIGH, düşmanlarda yok); ✅ temas gölgesi; ✅ bölge/kısım geçişinde sis, gök, zemin ve yönlü ışık 1,5 sn harmanlanır (başka sistemlerin her kare yazdığı değerlerle çakışmaz).
3. **Kenar kırılmaları / çatlak görünümü (mobil):** mobilde bloom kalkınca bulanıklığın gizlediği testere kenarlar ve karo aralarında çatlak gibi parlayan çizgiler görünür oldu.
   - ✅ MSAA kenar yumuşatma Orta ve Yüksek profilde her cihazda açık (`03_engine.js` `AA10`); Ayarlar → "Kenar yumuşatma" ile kapatılabilir (yeniden açılışta uygulanır). Düşük profilde kapalı.
   - ⬜ Gerçek cihazda kontrol: kalan çatlaklar varsa sebep zemin karoları arasındaki alt-piksel boşluklar olabilir → zemini karo başına kutu yerine chunk başına tek birleşik yüzeyle çiz (P1 arazi işiyle birlikte) ya da karo ölçeğini 1,002 yapıp üst yüzlerde z-çakışmasını test et.
   - ✅ (`99o_gfx10`) Yüksek profilde bloom yoluna FXAA (bloom ara katmanlarında MSAA işlemiyordu); zemin/duvar/PBR dokularında anizotropi Düşük 2 · Orta 4 · Yüksek 8.
   - ⬜ İnce geometride (çimen tutamı, saç, zincir) parıldama: uzakta LOD ile gizle.
   - Kabul: Orta profilde 1080p telefonda duvar kenarları ve karo birleşimleri yakın çekimde basamaklı/çatlak görünmüyor; FPS 60'ta kalıyor (MSAA maliyeti `F3` katmanıyla ölçülür).
- Kabul: telefon ekran görüntüsünde karakter ve 8 birim çevresi sisle solmuyor; metal zırh MID profilde de yansıma alıyor.

## P1 — 2 dakikalık oynanabilir prolog (şehir öncesi organik giriş) — 🟡
- ✅ (`99k_prolog10.js`) Yeni karakter (Sv 1, çevrimdışı) Kül Yolu'nda başlar: anlatıcı → tek yavaş Çürümüş → telgraflı Mezar Devi (takla/iksir ipucu) → Kül Kalesi Kapısı → kale; ölüm yok, "Prologu atla" düğmesi, bir kez (`PERSIST: prolog10`). ⬜ Sinematik kamera kayışı, seslendirme, özel engebeli patika ve barikat.
Hedef: yeni `src/js/92_prologue.js` (son numara), `42_vo.js`, `10_main.js`, `73_front.js`, `45_town3.js`

1. **Kurgu:** Kül Yağmurları başlamış; ekipmanı kırık, yorgun bir sürgün Kül Kalesi'ne varmak üzere, yıkık Kül Yolu geçidinde başlar. Kısa, vurucu Türkçe seslendirme (`42_vo.js`): kale düşmek üzere, mahzenler uyanıyor, neden kapıdan girdiği.
2. **Akış (dev öğretici kutuları yasak; yerde soluk tek satır ipucu / simge parıltısı):**
   - 0:00–0:25 sinematik açılış: kamera kayması, yağmur/kül, karakter yerden kalkıp silahına uzanır.
   - 0:25–0:55 engebeli patikada yürüyüş, yıkık barikatta tek yavaş çürümüşle ağırlıklı ilk dövüş.
   - 0:55–1:30 telgraflı ağır darbe savuran yaralı muhafız/canavara karşı takla ve can iksiri.
   - 1:30–2:00 kapı muhafızı / Kâhya veya Demirci karşılaması, ağır demir kapının açılması, kesintisiz kasabaya giriş.
3. İlk bitirişten sonra yeni karakterlerde "Prologu atla".
- Kabul: yeni oyuncu hiçbir panel açmadan prologu 2 dk ± 20 sn'de bitirip kasabaya giriyor; mobil ve kumandayla oynanabilir.

## P2 — Co-op etkinlikler, bildirim mimarisi, PvP görünüm/tokluk — 🟡
Hedef: `12_net.js`, `12b_room.js`, `12c_party.js`, `18_km2.js`, `81_online.js`, `08_events.js`

1. **Paylaşımlı co-op etkinlikleri — ⬜:** Kül Yarığı (Breach) dalgaları, Lanetli Sunak savunması (tüm parti çemberdeyken hızlanan ilerleme), rastgele Pusu/Elit İkilisi, "Parti toplanma işareti" (Rally Ping: haritada ve ekran kenarında yön oku). Kişisel ganimet + parti yakınlık bonusu (birlikte savaşana artan ganimet/XP).
2. **Üç katmanlı bildirim — ✅ (`99h_ntf10.js`):** kritik üst şerit + ses + titreşim (mitik düşüş, patron uyandı, arkadaş düştü); orta kompakt şerit + kenar yön oku; düşük = mevcut sessiz günlük. **Rally Ping ✅:** G / D-pad sol / mobil ⬥ düğmesi, P2P'de ev sahibi diğerlerine iletir (iki sekmede denendi). Eski şartname: Kritik (oylama, arkadaş düştü/diriltme, boss odası, Mitik/İlahi düşüş: ayırt edici ses + kısa titreşim + üst şerit) · Orta (etkinlik başladı, ping: 4 sn kompakt sağ şerit + kenar pusula oku) · Düşük (sıradan ganimet: sessiz, yavaş akan şerit). ✅ Oylama güvenli tuş (LB+RB / LT+RT) + 600 ms koruma (1.0.1).
3. **PvP görünüm/tokluk — ✅ (1.0.1):** `lk` zorunlu senkron, birleştirme, sınıf varsayılanı; çift yönlü darbe tepkisi, yönlü tehlike yayı, kalkan kırılması. ⬜ silah/aura parıltısının uzakta birebir görünmesi.

## P2 — Mobil dikey mod ve HUD cilası — 🟡
Hedef: `AndroidManifest.xml`, `manifest.webmanifest`, `style.css`, `80_mobile.js`, `34_mobclean.js`, `09b_hud.js`, `87_portrait.js`

- ✅ (1.0.2) Otomatik/Yatay/Dikey yön; dikey paneller; tek el modu (`87_portrait.js`, 3 acil tuş); başparmak yayı; iksirler haritadan ayrı.
- ✅ Dikey kamera: 1.0.6'da %24, ardından +%20 daha uzak (`K=1.24×1.2`); karakter ortaya %55 daha yakın (önceden ekranın üst kısmındaydı). Kabul: dikeyde karakter dikey ortanın hafif üstünde, alttaki başparmak alanı boş.
- ✅ (`99g_port10.js`) Dikeyde büyük can/kaynak küreleri yerine profil kartı ile harita arasında ince can (+enerji kalkanı) / kaynak şeridi, düşük canda nabız; harita 0,36 ölçek → üst HUD ≈ %11 (≤ %9 için simge satırı da tek şeride alınmalı).
- ✅ Açılır menü çekmecesi (`99n_drawer10`): mobilde ☰ → Çanta, Beceriler, Pasif ağaç, Parti, Ayarlar, Kale portalı.
- ⬜ `#s1btn` logosunun isim bloğunun hemen sağında %45–55 küçük hizalanması (her modda).
- ⬜ `style.css`'teki çakışan `!important` katmanlarını (v3/v4/v5, body.mob, mh9) tek otorite bloğuna indirme; Voronoi dokunma çözümleyici; analog çift kaydırmayla takla.

## P3 — Eşya, üretim, build, patron, kodeks — ⬜ (ayrıntı: 30 maddelik liste P25–P29)
- Eşya kademe kırpması (yüksek katta ölü düşük kademeler düşmez), ★T1 yer etiketi, Artırılmış/Daha fazla/yerel etiketleri, karşılaştırmada DPS/EHP/direnç yüzde etkisi.
- Üretim: canlı olasılık tablosu, merhamet çubuğu, özellik mühürleme; benzersiz eşyada fırsat maliyeti; kopya benzersizi eritme.
- Build: ✅ 3 antrenman kuklası (tek hedef / 4'lü / zırhlı patron) + canlı 5 sn DPS sayacı (`99u_train10`, kaledeki Talim Alanı taşı) · ✅ Lv 30'a kadar ücretsiz pasif sıfırlama (1.0.4'ten beri) · ⬜ temel saldırının taktik faydası, off-meta dengesi.
- Patron: Uber kademesi, sıfır ganimetli antrenman denemesi, faz 2 müzik yoğunluğu, ölüm kaydında "kaçınılabilir telgraf mı" bilgisi.
- ✅ Kodeks "Formüller" sekmesi (1.0.6).

---

## 🏰 Üs (Ocak) sistemi · açık dünya · `src/js/99zzz_base11.js`

V Rising / Conan Exiles / Rust çizgisinde, yalnız açık dünyada (zindanda yok) kurulan kişisel üs. Çapı ~14 adım (R=7), etrafında yürümek 2 dk'nın çok altında.

### 1. aşama ✅ (oynanabilir)
| Özellik | Durum |
|---|---|
| Arsa + Ocak: açık dünyada sağ alttaki **⌂ Üs** düğmesi → "Ocak yak". Kale yoluna 12 adımdan yakın ve engebeli zemine kurulmaz; bölge başına değil hesap başına 1 üs (taşınabilir, sur 1 kademe düşer) | ✅ |
| 4 kademeli sur halkası (kapı boşluğu kaleye bakar, çarpışmalı; düşman da geçemez), 2. kademeden itibaren kule + meşale | ✅ |
| Düzenli üs deposu: 120 + 40/kademe yer; yuvaya → nadirliğe → değere göre sıralı, **set vitrini**, değer analizi ve öneriler (yükseltme, çöp, eksik set parçası, en değerli eşya, doluluk); "Değersizleri depoya / Çöpü sat / Yükseltmeleri kuşan" | ✅ |
| **Hizmetkâr** (en çok 3): çanta dolunca her yerde (arena hariç) en değersiz eşyaları eve taşır (hizmetkâr başına 4 eşya / 2,5 sn) | ✅ |
| **Muhafız** (en çok 6): sur çevresine giren düşmanı keser (kademeyle güçlenir); üsse girince **eksikleri raporlar** (sur malzemesi, nöbet sayısı, depo, çöp, bekleyen yükseltme, dolu ambar) | ✅ |
| **İşçi** (en çok 6): saatte 8 odun + 6 taş, kademe başına +%15, **çevrimdışı 24 saate kadar**; üsse girince ambar otomatik toplanır | ✅ |
| Toplanabilir kaynak: her açık dünyada 34 ağaç/kaya (deterministik), 2 dk'da yeniden büyür | ✅ |
| Hafif hayatta kalma: ocak başında ısınma → can yenilenmesi (gece 2,3×) | ✅ |
| Görünürlük: üs ağları yalnız sahibinin istemcisinde kurulur, hiçbir ağ paketine yazılmaz → başkaları göremez | ✅ |

### Sur dayanımı (kırma süresi modeli)
Sur canı = `s × DPS30` (DPS30 = 420, Sv30 referans oyuncunun sur hasarı/sn).
Güç katsayısı `f(Sv, ortNadirlik) = (Sv/30)^3.36 × 7.5^(ortNadirlik−2)` → f(Sv30, nadir) = 1, **f(Sv100, tam mitik) ≈ 24 000**.

| Kademe | Sv30 oyuncu | Sv100 mitik | Bedel |
|---|---|---|---|
| 1 · Kazık Çit | 10 dk | <1 sn | bedava |
| 2 · Taş Sur | 90 dk | <1 sn | 60 odun · 80 taş · 50 altın |
| 3 · Demir Kaplı Sur | 400 saat | **60 sn** | 200 taş · 80 odun · 60 demir · 300 altın |
| 4 · Kül Kalesi Suru | 4000 saat | 10 dk | 500 taş · 150 demir · 30 kor · 60 ruh · 1500 altın |

(Altın değerleri %99 deflasyon sonrası gösterim. Panelde oyuncunun kendi kırma süresi de gösterilir.)

### 2. aşama (sıradaki)
- **Baskın:** başka oyuncunun üssüne saldırı (sunucu doğrulaması gerekir → Firestore kuralları + sur canı sunucuda). Sahibi çevrimdışıyken muhafızlar savunur.
- **Zemin üretimi:** ocak yanına tezgâh / örs / simya masası; odun-taş-demir ile iksir, ok, bileme taşı, sur onarım kiti.
- **Hayatta kalma:** açlık/soğuk göstergesi yalnız açık dünyada, ocak ve yemekle giderilir (zindanda kapalı).
- Muhafız devriyesi (rig + animasyon), işçilerin ağaç/kayaya gidip gelmesi.

### 3. aşama
- Tam otomasyon: kâhya, eşyaları değerine göre otomatik satar / söker / sete göre vitrine dizer; "build öneri" (eksik set + en iyi yükseltme listesi).
- Üs genişletme (R 7 → 10), ikinci halka, kapı kademeleri.
