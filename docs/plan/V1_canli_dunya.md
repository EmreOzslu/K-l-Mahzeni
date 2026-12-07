# V1 · Canlı Dünya (görsel ve his devrimi)

**Neden ilk:** Oyunun en zayıf yanı bugün görüntü. Gerçek ekran görüntülerinde (yazılım çizici; gerçek cihazda farklı olabilir): zindan duvarları dik duran kütük/kazık gibi, harita dışı düz gri boşluk, kasabadaki NPC'ler satranç piyonu gibi, Emre'nin hata 8'i ("postür kukla gibi") hâlâ en büyük şikâyet. Aşağıdaki 20 madde bunu kapatır. Sistem derinliği (V2) güzel görünmeyen bir oyunda fark edilmez.

**Kapı:** V1-01 bitmeden bu paketin ağır işleri (V1-02…V1-09, V1-14, V1-17) başlamaz; çünkü gerçek cihazda ölçüm yokken görsel yük eklemek 15 FPS sorununu körlemesine büyütür. Her madde `tools/perf.py` ve `tools/hud.py` kapısından geçer.

**Paralellik:** Aynı anda ayrı oturumlar alabilir: {01} · {02→03→04→05} · {06} · {08} · {09→10} · {11, 12, 13, 16} (ışık/atmosfer ayrı dosyalar) · {14} · {15} · {17, 18} · {19} · {20}. Çakışma noktası: 02–05 aynı rig dosyalarına dokunur, tek oturum yapsın.

**Boy:** S ≈ bir modül, birkaç saat · M ≈ yarım gün · L ≈ 1–2 gün · XL ≈ birçok oturum.

| Kod | Madde | Kabul ölçütü | Alan | Boy | Bağ | Kaynak |
|---|---|---|---|---|---|---|
| V1-01 | **Gerçek cihaz kare dökümü:** `?perf=1` ile oyun içi XTICK ve çizim profili, JSON olarak kopyalanır | Emre telefonda kale + zindan + savaş kaydı alır; döküm PLAN §0'a yazılır | `69_fps.js`, yeni modül | M | — | C1, PLAN §0 |
| V1-02 | **Rig eşleme (retarget) köprüsü:** dış iskeleti (Quaternius/Mixamo) prosedürel rig kemiklerine eşleyen tek araç | Bir test klibi prosedürel karakterde oynar, kemik eşleme tablosu belgelenir | `04_rig.js`, `04c_glb.js`, yeni `tools/` | L | V1-01 | ARAC_KAYNAKLARI §2, §8 |
| V1-03 | **Evrensel animasyon kütüphanesi bağlama:** yürü, koş, bekle klipleri | Bir sınıfta prosedürel yürüyüş yerine klip; kale ve zindan FPS kapısı geçer | `04b_anim.js`, `93_anim10.js` | L | V1-02 | Quaternius UAL (CC0) |
| V1-04 | **Silah türüne göre saldırı klipleri:** kılıç, balta, mızrak, asa, yay, arbalet | Her silah türünde ayırt edilir saldırı; tutuş (grip) bozulmaz | `64_anim.js`, `99zzzzz_grip15.js` | L | V1-03 | PLAN hata 8, ARAC §2 |
| V1-05 | **Tepki klipleri ve karışım (blend):** takla, hasar alma, sersemleme, ölüm | Geçişlerde sıçrama yok; "kukla" hissi azalır (Emre gözüyle onay) | `85_feel.js`, `99zzzzzz_r2.js` | M | V1-03 | PLAN hata 8 |
| V1-06 | **Düşman model çeşitliliği:** Quaternius yaratık ve hayvanlarından 12 tür, 3–6K üçgen | 12 tür oyunda, her biri kendi saldırı ve ölüm klibiyle; çizim çağrısı bütçede | `99zzz_en12.js`, `07d_extra.js` | L | V1-02 | ARAC §8 |
| V1-07 | **Düşman ölüm ve darbe tepkisi:** tür başına ölüm klibi, basit ragdoll/parçalanma | Ölüm ağır ve türe göre farklı; kalıcı leş sayısı tavanlı. **⏸ Emre onayı gerekir** (`DOVUS_POSE.md` bekletilmişti) | `07_combat.js`, `65_combat2.js` | L | V1-06 | DOVUS_POSE |
| V1-08 | **Modüler duvar kiti:** kütük gibi duran duvarlar yerine KayKit Dungeon parçalarıyla kapı, sütun, duvar | Zindan duvarı tek bakışta taş yapı; çizim çağrısı zindanda ≤ 260 | `06_world.js`, `24_layouts.js`, `22_assets.js` | L | V1-01 | ARAC §8, ekran görüntüsü |
| V1-09 | **Doku paketi v1:** 40 temel doku, aşınma ve varyant seçimi | 40 doku `assets/tex/` altında, yükleyici aşınma/varyantı destekler, CREDITS yazılı | `99zzz_tex12.js`, `99zzz_tex13.js`, `assets/tex/` | L | V1-10 | DOKU_PAKET |
| V1-10 | **Doku araç zinciri:** dikişsizlik denetimi, yükseklikten normal/pürüzlülük, webp sıkıştırma | `tools/texpack.py` bir klasörü üç haritalı webp'e çevirir, 2×2 döşeme önizlemesi üretir | yeni `tools/texpack.py` | M | — | DOKU_PAKET §4 |
| V1-11 | **Fener havuzu ve vinyet:** oyuncuyla taşınan ek ışık lekesi, dinamik ışık yok, LOW'da kapalı | Zindan daha karanlık ve odaklı, kare süresi aynı | yeni modül, `decal13` | M | V1-01 | F2 (PAKET_2), karar bekliyor |
| V1-12 | **Kül biyomu canlılığı (pilot):** kor partikül havuzu, sancak/zincir salınımı | Yalnız Kül biyomunda; ölçülmeden diğer biyoma yayılmaz | `75_biomes.js` | M | V1-01 | F4 (PAKET_2) |
| V1-13 | **Harita dışı boşluk dolgusu:** düz gri yerine biyoma göre uçurum, sis, ufuk | Kenara bakınca "havada kutu" hissi yok | `06_world.js`, `99zzzzzz_r4b.js` | M | V1-08 | F1 tamamlama |
| V1-14 | **Kasaba sakinleri:** piyon gövdeli NPC'ler yerine 8 insan modeli, iş animasyonu | Kale NPC'leri insan siluetinde, `98_town10` iş döngüleri çalışır; çizim çağrısı kalede ≤ 500 | `98_town10.js`, `45_town3.js` | L | V1-03 | ekran görüntüsü |
| V1-15 | **Yer çıkartması ve çevresel hikâye:** havuzlu kan/kül/iz decal, kemik ve eşya kümeleri | Odalar "yaşanmış" görünür, decal sayısı tavanlı | `decal13`, `24_layouts.js` | M | V1-01 | PAKET_2 §2.7 |
| V1-16 | **Hacimsel ışık ve toz:** sprite ışık huzmeleri, toz partikülü, kale pencere ışığı | Kale ve zindanda ucuz derinlik hissi, LOW'da kapalı | `99f_light10.js` | M | V1-01 | atmosfer |
| V1-17 | **Ekipman görünürlüğü:** miğfer, omuz, zırh parçası kademeye ve sete göre karakterde | 4 kademede görsel fark, uzak oyuncuda da görünür | `23_hero.js`, `88_look.js`, `91_rig10.js` | L | V1-03 | PLAN hata 8 |
| V1-18 | **Mitik/İlahi eşya parlaması:** nadirliğe özel ucuz parıltı ve iz | Mitik eşya yerde ve elde ayırt edilir, ek shader tek örnekleme | `07g_mythic.js`, `29_godhood.js` | M | V1-01 | görsel kimlik |
| V1-19 | **Kritik anların kamera dili:** hit-stop, zoom, öldürme zincirinde yavaşlatma, ayar kaydırıcısı | Ağır vuruşlar "tok" ama mide bulandırmaz, kapatılabilir | `85_feel.js`, `99zzzz_set14.js` | M | — | C8, R2 |
| V1-20 | **Karakter yaratma sinematiği:** dönen model, sınıf duruşu, tek kamera açısı | İlk izlenim Diablo IV tarzına yakın; mobilde akıcı | `73_front.js` | M | V1-03 | Y7/E8 (R3), karar bekliyor |
