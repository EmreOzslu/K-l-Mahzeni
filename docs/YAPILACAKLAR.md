# YAPILACAKLAR · Kül Mahzeni geliştirme yol haritası

Durum etiketleri: ✅ yapıldı (sürüm) · 🟡 kısmen · ⬜ yapılmadı. Öncelik: P0 en yüksek → P3.
Kurallar için `docs/HANDOFF.md`. Her madde: hedef dosyalar, kabul ölçütü, teknik not.
Neden ve nasıl ayrıntısı için `docs/EKSIKLER.md` (50 madde, numaralı).
**Devralınan yeni notlar (A–G) en üstteki "P0 — Acil" ve "Yeni maddeler" bölümlerinde; A, B ve C önce yapılır.**


## ⭐ Durum özeti · Alfa 1.0.7 (2 Aralık 2026 itibarıyla · önce bunu oku)

**✅ Bitenler**
1. Hatalar: kumanda donması (R1 vb. basılı) · arenada yapışık "Rakip" zombisi · görünmez pencereyle takılı duraklatma · sekme dönüşünde görüntü bozulması (H) · mobil HUD pırpırı + panel kilidi (A) · açılış konuşması ile prologun üst üste binmesi · menü/kale müziğinin hiç çalmaması (`99e_fix10`)
2. Karakter: kırbaç zinciri + sınıf taklası · silah tutuşları (yay ve arbalet göğse kilitli + iki kemik IK, dipçik omuzda; asa dik; 2H sol el) · Ateş Topu şarjı · uzuv incelmesi
3. Dünya: dekor çarpışması + duvar arkası vuruş yok · engebeli arazi (yükseltilmiş odalar, platformlar, basamaklar) + gölgelendirme (AO, kenar taşı, kaya yığıntısı) · ışık harmanlaması · yaşayan Kül Kalesi (J)
4. Oynanış: prolog (sinematik açılış → Kül Yolu → kale) · nihai beceriler (E) · 25/50. kat patron kartı (D) · seviye eğrisi (20 sonrası kademeli, 80 sonrası ciddi) + İlah kapısı (IV · İşkence 250. kat patronu) · VFX disiplini
5. Arayüz/altyapı: dikey ince can şeridi + mobil ☰ çekmecesi · 3 katmanlı bildirim + Rally Ping · ağ (ping, enterpolasyon, Hz, P2P sabrı, STUN, PvP telafisi) · Android TV · hata kaydı + kayıt yedeği

**🟡 Kısmen (kalan kısım)**
- Safari müzik (B): kod düzeltildi, iPad'de dinlenmeli · Diegetik arayüz (D): çerçeve/ikon/portre görselleri bekleniyor
- Ağ (I): TURN sunucusu yok (simetrik NAT → röle 120–220 ms), saat farkı kalibrasyonu yok · TV (G): uzaktan kumanda ok tuşlarıyla menü
- İskelet (§1): ayrı `waist`/`footL/R`, `LatheGeometry` gövde/uyluk · Arazi: uçurum, köprü, doğal kaya, rampada gövde eğimi
- Prolog: sinematik kamera ve seslendirme · Mobil: `style.css` `!important` katman temizliği, tam z-index ölçeği · Güç dengesi Lv 1–20 (ölçüm testi önce)

**✅ 2 Aralık sabah turu**
- Seviye eğrisi bir tık daha zor (Sv 50 ×2, Sv 80 ×3,1, Sv 99 ×5,5) · 8× anizotropi + Yüksek profilde FXAA (`99o_gfx10`) · 11 yeni sentez ses (`99p_sfx10`)
- Açık dünya 4 kapı + Büyük Mahzen (`99t_world10`) · Lanetli Sunak + Kül Yarığı + parti tecrübe bonusu (`99r_coop10`) · oda sahibi göçü (`99s_mig10`) · şarj pozu/nihai beceri online (`99q_netfx10`)
- Ses ayarı: ayrı müzik/efekt kanalları ve kaydırıcıları, varsayılan müzik %60 · efekt %80 (`99v_vol10`)
- Talim Alanı: 3 kukla + DPS sayacı + ganimetsiz patron provası (`99u_train10`) · ölüm kaydında uyarı halkalı vuruş "kaçınılabilirdi"

**⬜ Kalanlar**
1. Açık dünyada parça akışı (kesintisiz büyük harita), dünya haritası, partide açık dünya senkronu
2. Eşya kademe kırpması, ★T1 etiketi, üretim olasılık tablosu/merhamet çubuğu, Uber patron kademesi, ekonomi
3. EKSIKLER ⬜ maddeleri (mimari #1–3, #9–13, #15, #20, #26–29, #32–33, #35, #39–40, #42, #44–45, #49)
4. Oda sahibi göçü gerçek MQTT odasıyla en az 3 cihazda denenmeli (burada test edilemedi)

**📱 Gerçek cihazda bakılacaklar**
- iPad + DualShock: R1'i 10 sn basılı tut (donmamalı) · Safari'de menü müziği ilk dokunuşta, arka plandan dönünce sürmeli
- Yeni karakter: açılış → prolog → kale sırası, tek müzik · Arbaletçi/Avcı tutuşu yakın çekimde
- Telefon: 10 kez sekme/uygulama değiştir, görüntü bulanıklaşmamalı · dikey şerit ve ☰ çekmece
- İki cihaz: parti çerçevesinde `P2P` ve ping; arenada rakipte zombi yok; G/D-pad sol ile toplanma işareti
- Android TV: başlatıcıda afiş, kolla oynanış, kare hızı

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
