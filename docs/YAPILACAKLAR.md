# YAPILACAKLAR · Kül Mahzeni geliştirme yol haritası

Durum etiketleri: ✅ yapıldı (sürüm) · 🟡 kısmen · ⬜ yapılmadı. Öncelik: P0 en yüksek → P3.
Kurallar için `docs/HANDOFF.md`. Her madde: hedef dosyalar, kabul ölçütü, teknik not.
Neden ve nasıl ayrıntısı için `docs/EKSIKLER.md` (50 madde, numaralı).

---

## P0 — İnsansı animasyon, gerçekçi silah tutuşları, şarjlı asa, sıfır penetrasyon
Hedef: `04_rig.js`, `04b_anim.js`, `23_hero.js`, `64_anim.js`, `74_alpha.js`, `07_combat.js`, `06_world.js`, `12c_party.js`, `91_rig10.js`
Sorun: küt/robotik hareket, "kule" siluet, silah tek elde sopa gibi, ayak cübbeden, karakter/düşman nesnelerin içinden geçiyor.

### 1. Anatomik eklem hiyerarşisi — 🟡 (1.0.6)
- ✅ Diz/dirsek: `hips → legL(thigh) → kneeL(shin+foot)`, `armL(upperArm) → elbowL(forearm+hand)`; eski adlar korunuyor (`91_rig10.js splitLimb10`).
- ✅ Baş %16 küçük, bacak %14 uzun, bel ince (`88_look.js`); diz 8–12° kırık bekleme, nefes, kontrapost.
- ⬜ Ayrı `waist` kemiği (şimdilik `waist=chest` takma adı), `footL/R` bilek kemiği, `weaponSocket` düğümü.
- ⬜ Gövde/uyluk/baldırda kutu yerine incelen `LatheGeometry` profilleri (kollar ve gövde hâlâ silindirik).
- Kabul: yakın çekimde hiçbir uzuv düz kutu/prizma görünmez; eski modüllerin kullandığı tüm düğüm adları çalışır.

### 2. Animasyonun 12 ilkesi — 🟡 (1.0.6)
- ✅ Tüm eklemler `1-exp(-k·dt)` ile harmanlanıyor (`sm10`); koşuda 45–65° diz, kontrapost, öne eğim, viraj yatması, çift frekanslı pelvis.
- ✅ 3'lü kombo (sağ → sol ters → ağır çapraz), üst/alt gövde ayrışması (koşarken atış).
- ⬜ Gerçek hazırlık → patlama → takip zamanlaması: `04b_anim.js` saldırı eğrilerinde %20 kurulum (omuz+bel geri), %15 patlama, %65 takip; kalça → göğüs → omuz → dirsek → bilek sırasıyla 30–40 ms faz kaymalı "kırbaç" (overlapping action).
- ⬜ Sınıfa özel takla: Şövalye omuz atılması, Cadı faz kayması, Avcı akrobatik takla, Rahip gölge süzülmesi, Arbaletçi geri tepmeli kayma.
- Kabul: 60 FPS'te kare kare izlendiğinde hiçbir eklemde tek karede >0,35 rad sıçrama yok (saldırının patlama karesi hariç).

### 3. Silaha özgü tutuşlar ve iki el pozlaması — ⬜
- **Yay (Avcı):** sol kol yayı ileri uzatır (dikey/hafif açılı), gövde hedefe 45° yan döner, sağ el kirişi çene/omuz hizasına çeker (draw 0,25 sn), bırakışta geri tepme. Ok mermisi sağ elin bırakış noktasından çıkar.
- **Arbalet (Arbaletçi):** dipçik sağ omuz boşluğunda, sol el kundağı alttan destekler (iki el nişan), atışta 0,08 sn omuz tepmesi + 0,3 sn kurma hareketi.
- **Asa/Değnek (Cadı, Rahip):** dikey/hafif eğik bilge tutuşu; büyüde asa ucundan enerji çekip ileri yönlendiren bilek hareketi; asa asla balta gibi savrulmaz.
- **Şarjlı ateş (hold-to-charge):** asa ve seçili becerilerde basılı tutunca iki el kanalize pozu, asa ucunda büyüyen ışık/rün halkası, yükselen ses perdesi; kısa basış = hızlı zayıf atış, tam şarj 0,6–1,1 sn = güçlü/delici atış; şarj ederken hareket %40 yavaş. (`07_combat.js useSkill` + `79_input.js` basılı tutma süresi + yeni `chargeT` alanı; ağ paketine `ch` alanı.)
- **1H/2H ayrımı:** hançer/tek el kılıç/gürz çevik tek el + kalkan/boş el dengesi; iki elli kılıç, savaş baltası, tırpan sol elin kabzayı kavradığı ağır poz (sol el → silah sapı üzerindeki ikinci kavrama noktasına basit iki kemik IK).
- Kabul: 5 sınıfın her biri yakın çekimde silahını o silaha özgü tutuyor; yay/arbalet atışı iki el kullanıyor; şarjlı atış sesli/görsel olarak okunuyor.

### 4. Kıyafet dalgalanması ve sıfır bacak-cübbe çakışması — ✅ (1.0.6)
- ✅ Cübbe 4 yırtmaçlı panel, `DoubleSide`, bacak itme çözücüsü (+0,14 rad), yay-sönümleyici pelerin/etek, dönüş ataleti, sıçrama tepkisi, sırta girme kilidi, uzakta 20 Hz.
- ⬜ Pelerinin 3–4 segmentli tam zincir sürümü (şu an tepe vertex deformasyonu + yay); kemer şeritleri.

### 5. Harita ve nesne penetrasyonu — ⬜
- Katı engeller (duvar, sütun, kaya, bina, büyük mobilya, kapalı kapı) görsel sınırla birebir çarpışma; takla/sıçrama/düşman hiçbir katının içine giremez (`06_world.js` ızgara + prop silindirleri).
- Karakter–düşman ve düşman–düşman yumuşak ayırma yarıçapı (iç içe gömülme yok); kapı eşiğinde kapsül kaydırma + köşe düzeltme (gövde yarıçapının %30'u kadar sürtünmede otomatik kaydırma).
- Mermi ve yakın dövüş vuruşları duvar/sütun ızgara DDA taramasıyla kesilir: duvar arkasından vuruş ve duvardan geçen mermi yok.
- Kabul: 10 dk otomatik dolaşma testinde hiçbir varlık katı hücrenin içinde kalmıyor; duvar arkasındaki düşmana yakın dövüş isabet etmiyor.

---

## P1 — 3B engebeli arazi, merdivenler, kutu/labirent hissini kırma — ⬜
Hedef: `06_world.js`, `24_layouts.js`, `24b_regions.js`, `75_biomes.js`, `84_regions2.js`, `41_props.js`, `30_tex.js`

1. **Sürekli yükseklik haritası `getGroundY(x,z)`:** üretimde (seeded) hücre/köşe yükseklikleri: çukurlar, yükseltilmiş tapınak platformları, inen/çıkan basamaklı taş merdivenler, eğimli orman patikaları, uçurum kenarları, köprüler, çökük avlu havuzları. Karakter, düşman, ganimet, dekal, tehlike halkaları ve kamera hedefi her karede zemine oturur; merdivende adım yüksekliği/eğim uyumu. Zemin karoları yükseklikli ızgara mesh'ine (chunk'lı) dönüşür.
2. **Kutu hissini kırma:** dış mekânlarda (orman, köy, ölü şehir, uçurum) dik dikdörtgen duvar yerine doğal kaya duvarları, yükselti uçurumları, yıkık surlar, ağaç kümeleri ve uzakta derinlik veren alt katman/vadi siluetleri (vista).
3. **Mevcut varlıkların tam kullanımı:** `rock_face_01`, `namaqualand_boulder_*`, `coast_rocks_01`, `stone_01`, `wooden_ladder*`, `large_castle_door`, `large_iron_gate`, `gothic_statue`, `street_lamp_*`, `dead_tree_trunk*`, `pine_roots`, `stone_fire_pit`, `modular_pipes`, `barrel_*` ve 25+ PBR doku seti (`cobblestone_floor_04`, `monastery_stone_floor`, `mossy_cobblestone`, `burned_ground_01`, `forest_ground_04`, `brown_mud_leaves_01`, `dirt_floor`, `castle_wall_varriation`, `old_stone_wall`, `dark_rock` …) kot farkı, korkuluk, uçurum yüzü ve geçiş kemerlerinde.
4. **Tekrar kırma:** doku katmanlama/karma harita (yol → çamur → çimen, taş → yosun → kül), büyük ölçekli kırık taş/halı/su birikintisi dekalları, tekrar eden dekorlarda `InstancedMesh`.
5. Yeni CC0 merdiven/kemer/uçurum modülleri `assets/CREDITS.md` standardıyla.
- Kabul: her diyar tipinde en az 2 kot seviyesi ve 1 merdiven/rampa; aynı zemin dokusu 8×8 hücreden büyük alanda kesintisiz tekrar etmiyor; mobil çizim çağrısı < 60.

## P1 — Lv 1–20 "zayıf başlangıç" eğrisi ve VFX disiplini (anti-"Çin pavyonu") — ⬜
Hedef: `02_data.js`, `02b_data.js`, `07_combat.js`, `07b_skills.js`, `07e_vfx.js`, `62_impact.js`, `67_balance.js`

1. **Lv 1–20 kırılgan başlangıç:** temel saldırı menzil/hız/hasarı sıkı; 3–4 düşmanlık paket konumlanma ve takla ister, tek tuşla ekran silinmez. Lv 1: çıplak temel saldırı + sade kaçınma; Lv ~4: abartısız ilk beceri (ateşli ok, ağır darbe, tek kıvılcım, küçük kan emme kesiği). Destek taşları, çoklu mermi, zincirleme patlama, element reaksiyonu, otomatik tetikleme Lv 20'ye kadar kilitli/mikro; Lv 20–50 kademeli; ekranı sarsan ölçek yalnız oyun sonu ve İlah/Mitik aşamasında.
2. **VFX renk/ölçek disiplini:** erken oyunda neon, dev şok dalgası, aşırı kıvılcım ve gökkuşağı yok: çelik parıltısı, ince toz, koyu kan, sade kor. `vfxScale` ve parçacık bütçesi seviye + beceri kademesine bağlı: Lv 1–15 → 0,45×, Lv 16–35 → 0,75×, Lv 36+/İlahi → 1,0–1,3×.
- Kabul: Lv 5 karakter 4 normal düşmanı ortalama ≥ 8 sn'de, takla kullanarak temizler; Lv 10'da ekrandaki eşzamanlı parçacık ≤ 400.

## P1 — Görsel keskinlik ve sinematik karanlık fantezi ışığı — 🟡
Hedef: `03_engine.js`, `17_gfx.js`, `75_biomes.js`, `style.css`

1. **Keskinlik:** ✅ (bu tur) sis gerçek kamera mesafesine bağlı (`near ≥ d+5`, `far ≥ d+24`); ✅ mobilde tam ekran bloom kapalı, doğrudan render; ✅ masaüstü bloom eşik 0,92, güç 0,32, yarıçap 0,25; ✅ DPR tavanı LOW 1,15 / MID 1,5 / HIGH 1,75; ✅ dokunmatik cihazlarda gren kapalı. ⬜ biyom bazında renk derecelendirmesi (LUT) kalibrasyonu.
2. **Üç noktalı ışık:** ⬜ oyuncu çevresi sıcak kor (`#ff9c4a`) / ortam soğuk ay dolgusu (`#3a5478`) kontrastı; 🟡 PMREM ortam haritası (HIGH'ta var, MID/LOW'da yok); 🟡 rim light (kahramanlarda HIGH, düşmanlarda yok); ✅ temas gölgesi; ⬜ kısım/bölge geçişinde sis, yönlü ışık ve meşale renginin 1,5 sn harmanlanması.
3. **Kenar kırılmaları / çatlak görünümü (mobil):** mobilde bloom kalkınca bulanıklığın gizlediği testere kenarlar ve karo aralarında çatlak gibi parlayan çizgiler görünür oldu.
   - ✅ MSAA kenar yumuşatma Orta ve Yüksek profilde her cihazda açık (`03_engine.js` `AA10`); Ayarlar → "Kenar yumuşatma" ile kapatılabilir (yeniden açılışta uygulanır). Düşük profilde kapalı.
   - ⬜ Gerçek cihazda kontrol: kalan çatlaklar varsa sebep zemin karoları arasındaki alt-piksel boşluklar olabilir → zemini karo başına kutu yerine chunk başına tek birleşik yüzeyle çiz (P1 arazi işiyle birlikte) ya da karo ölçeğini 1,002 yapıp üst yüzlerde z-çakışmasını test et.
   - ⬜ Düşük profil için ucuz FXAA geçişi (yalnız MSAA kapalıyken), uzak zemin dokularında anizotropiyi cihaz desteğine göre 4→8.
   - ⬜ İnce geometride (çimen tutamı, saç, zincir) parıldama: uzakta LOD ile gizle.
   - Kabul: Orta profilde 1080p telefonda duvar kenarları ve karo birleşimleri yakın çekimde basamaklı/çatlak görünmüyor; FPS 60'ta kalıyor (MSAA maliyeti `F3` katmanıyla ölçülür).
- Kabul: telefon ekran görüntüsünde karakter ve 8 birim çevresi sisle solmuyor; metal zırh MID profilde de yansıma alıyor.

## P1 — 2 dakikalık oynanabilir prolog (şehir öncesi organik giriş) — ⬜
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
2. **Üç katmanlı bildirim — ⬜:** Kritik (oylama, arkadaş düştü/diriltme, boss odası, Mitik/İlahi düşüş: ayırt edici ses + kısa titreşim + üst şerit) · Orta (etkinlik başladı, ping: 4 sn kompakt sağ şerit + kenar pusula oku) · Düşük (sıradan ganimet: sessiz, yavaş akan şerit). ✅ Oylama güvenli tuş (LB+RB / LT+RT) + 600 ms koruma (1.0.1).
3. **PvP görünüm/tokluk — ✅ (1.0.1):** `lk` zorunlu senkron, birleştirme, sınıf varsayılanı; çift yönlü darbe tepkisi, yönlü tehlike yayı, kalkan kırılması. ⬜ silah/aura parıltısının uzakta birebir görünmesi.

## P2 — Mobil dikey mod ve HUD cilası — 🟡
Hedef: `AndroidManifest.xml`, `manifest.webmanifest`, `style.css`, `80_mobile.js`, `34_mobclean.js`, `09b_hud.js`, `87_portrait.js`

- ✅ (1.0.2) Otomatik/Yatay/Dikey yön; dikey paneller; tek el modu (`87_portrait.js`, 3 acil tuş); başparmak yayı; iksirler haritadan ayrı.
- ✅ Dikey kamera: 1.0.6'da %24, ardından +%20 daha uzak (`K=1.24×1.2`); karakter ortaya %55 daha yakın (önceden ekranın üst kısmındaydı). Kabul: dikeyde karakter dikey ortanın hafif üstünde, alttaki başparmak alanı boş.
- ⬜ Dikeyde üst HUD'ı tek ince şeride sıkıştırma (ekranın ≤ %9'u), açılır menü çekmecesi (Çanta/Beceriler/Pasif/Ayarlar/Portal tek düğmede).
- ⬜ `#s1btn` logosunun isim bloğunun hemen sağında %45–55 küçük hizalanması (her modda).
- ⬜ `style.css`'teki çakışan `!important` katmanlarını (v3/v4/v5, body.mob, mh9) tek otorite bloğuna indirme; Voronoi dokunma çözümleyici; analog çift kaydırmayla takla.

## P3 — Eşya, üretim, build, patron, kodeks — ⬜ (ayrıntı: 30 maddelik liste P25–P29)
- Eşya kademe kırpması (yüksek katta ölü düşük kademeler düşmez), ★T1 yer etiketi, Artırılmış/Daha fazla/yerel etiketleri, karşılaştırmada DPS/EHP/direnç yüzde etkisi.
- Üretim: canlı olasılık tablosu, merhamet çubuğu, özellik mühürleme; benzersiz eşyada fırsat maliyeti; kopya benzersizi eritme.
- Build: temel saldırının taktik faydası, off-meta dengesi, 3 antrenman kuklası (tek hedef / 4'lü / zırhlı boss) ve 5 sn DPS sayacı, Lv 30'a kadar ücretsiz pasif sıfırlama.
- Patron: Uber kademesi, sıfır ganimetli antrenman denemesi, faz 2 müzik yoğunluğu, ölüm kaydında "kaçınılabilir telgraf mı" bilgisi.
- ✅ Kodeks "Formüller" sekmesi (1.0.6).
