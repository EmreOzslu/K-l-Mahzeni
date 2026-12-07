# Varlık Atölyesi (oyun içi editör · geliştirici aracı)

**Açma:** Ayarlar › Geliştirici › Varlık Atölyesi · `F9` · adres sonuna `?atolye`. Açıkken oyun durur ve çizilmez.
**Kod:** `src/js/x/73_atolye.js` (editör), `src/js/x/72_varlik.js` (oyun içi kayıt defteri), `src/css/73_atolye.css`, `tools/varlik.py`.

## Kullanım
- **Parça** modu: soldan ilkel parça ekle (kutu, silindir, küre, koni, halka, kapsül, kama). Parçaya dokun → seç; sürükle → Taşı / Döndür / Ölçekle (eksen kilidi X/Y/Z, yaslama 1 cm · 15°). Çoğalt, Aynala (X), Sil. Sağda "Özellik": renk, malzeme, çözünürlük, köşeli gölge, sayısal konum/dönüş/ölçek.
- **Heykel** modu: Çiz, Şişir, Yumuşat, Düzleştir, Sıkıştır, Sürükle; boyut/güç, Ters, Simetri. İnce iş için parçanın çözünürlüğünü Yüksek yap.
- **Boya** modu: köşe rengiyle fırça boyama, "parçayı tümden boya".
- **Kimlik** sekmesi: tür (silah, kalkan, miğfer, zırh parçası, dekor, ganimet) ve meta. Silah: tip, sınıf, kademe, statlar. Dekor: bölümler, sıklık, ölçek, taban yarıçapı, kırılabilir. "Claude'a not" alanı serbest.
- **Kaydet:** `<kimlik>.kmvarlik.json` indirilir ve kütüphaneye (IndexedDB) yazılır. **Aç:** kütüphane, dosya, depodaki varlıklar.
- **Oyunda dene:** bu cihazda hemen etkinleşir (silah eline verilir, dekor sonraki katta çıkar). "Denemeyi bitir" kaldırır.
- Kamera: boşlukta sürükle döndür, iki parmak kaydır/yakınlaştır, iki parmakla dokun geri al. Fare: sağ tık döndür, orta/Shift kaydır, tekerlek.
- Kısayollar: Ctrl+Z / Ctrl+Shift+Z, Ctrl+S, 1/2/3 mod, G/R/S araç, X/Y/Z eksen, D çoğalt, M aynala, Del sil, F odakla, [ ] fırça.

## Ölçü ve bütçe
1 birim = 1 m. Silah: kabza orijinde (altın halka), namlu +Y, yassı yüz kameraya. Dekor: taban y=0, altın kare = 1 karo.
Oyun hali en çok **1500 üçgen**: kayıtta parça başına köşe kümelemeyle indirgenir ("Oyun hali" düğmesi önizler).

## Dosyayı oyuna alma (ajanlar için)
`python3 tools/varlik.py ekle DOSYA.kmvarlik.json` → doğrular, `assets/varlik/<id>.kmvarlik.json` yazar, `index.json`'u yeniler. Sonra `tools/ship.sh`.
Bağlı türler: **silah** (BASES.weapon'a temel eşya; kuşanınca model ele) ve **dekor** (zindan odalarına, hash2 ile).
Kalkan/miğfer/zırh/ganimet: kimlik kartı gelir; oyun bağlantısını o dosya gelince yaz (kemiğe sabit sert parça, bükülen zırh yok).
`not` alanını oku: Emre'nin özel isteği (benzersiz eşya, efekt vb.) oradadır.

## Sınırlar
Dinamik topoloji/çok çözünürlük yok (parça çözünürlüğü sabit). UV/doku boyama yok (köşe rengi + malzeme ön ayarı). Tarayıcı depoya yazamaz: dosya Claude/`tools/varlik.py` üzerinden girer.

## Ayrı sayfa ve iPad kilidi
- Ayrı sayfa: `editor/` (build.py üretir; `src/editor/template.html` + `shim.js`). Oyunla aynı IndexedDB kütüphanesini kullanır; "Oyunda dene" → `../?vkdene=<kimlik>`.
- Kilit: editör açıkken sayfa kayması, lastik esneme, kıstırarak yakınlaşma ve çift dokunma yakınlaşması engellenir; paneller kendi içinde kayar. ⛶ tam ekran düğmesi.
- Web sayfasının engelleyemediği: sistem kenar hareketleri (üstten çekip tam ekrandan çıkma, ana ekran çubuğu). Çözüm: Ana Ekrana Ekle (manifest `display:fullscreen`).

## Oyundan al (mevcut görselleri düzenleme) ve yerine geçme
- Yeni / Aç › **⇩ Oyundan al**: `assets/varlik/katalog.json` (build.py üretir: 179 GLB, oyunda nerede/ne boyda kullanıldığı) + prosedürel silah tipleri + prosedürel eşyalar.
- GLB: her ağ bir "özel" parça olur (heykel/boya/taşı çalışır). Doku köşe renklerine örneklenir → ince doku ayrıntısı ve normal haritası gider. 9000 üçgenden yoğunsa kümelenir; oyunda yine 1500.
  Sert kenarlı modeller otomatik köşeli gölgelendirmeye geçer. Ölçek oyundaki boya çekilir (silah: kabza orijinde, namlu +Y).
- Prosedürel (yalnız oyun içi atölyede; ayrı sayfa `../?atolye=al:<anahtar>` ile oyunu açar): kutu/silindir/küre/koni gerçek ilkel parça olur, gerisi özel parça.
- İskeletli (animasyonlu) karakterler alınmaz.
- Dosyada `meta.yerine` = `glb:<ad>` | `silah:<tip>` | `prop:<tür>`, `meta.kaynak` = `{anahtar, k, c}` (düzenleme ölçeği/kayması → GLB'nin kendi çerçevesi).
  Kimlik sekmesinde "Orijinalin yerine geçsin" kapatılırsa normal yeni varlık olur.
- Oyunda (72_varlik): `glb:` → GLBW/GLBC + placeGLB/loadGLB sarmalayıcısı (silah, eşya, oda süsü, kalkan… her kullanım); `silah:` → weaponMesh (o tipteki tüm silahlar, GLB'liler dahil);
  `prop:` → propMesh (konum, çarpışma, ışık, kırılma aynı; görünen gövde atölye modeli). Yerine geçen varlık ganimet havuzuna/oda dekoruna ayrıca eklenmez.
- Entegrasyon: `python3 tools/varlik.py ekle dosya.kmvarlik.json` (yerine anahtarını ve GLB'nin varlığını doğrular).

## Karakterler (düşman, boss, NPC, kasabalı)
- Oyundaki karakterler iskeletli GLB değil, prosedürel rig: eklem grupları (kalça, gövde, baş, kollar, eller, bacaklar, kuyruk…) + onlara takılı sert parçalar. Animasyon eklemleri döndürür.
- Oyundan al › Düşmanlar / Bosslar (ENEMY, BOSS tablosu, hepsi) / NPC'ler ve kasabalılar (oturumda görülen görünüşler; isimliler adıyla). Ayrı sayfada "oyunda açılır".
- Alınca eklem+malzeme başına bir parça (parça.eklem). Özellik › Eklem ile parçanın hangi eklemle döneceği değişir; yeni parça en yakın ekleme bağlanır. Aynalı kopya sol↔sağ eklemi çevirir.
  Düşük poligonlu kutular için Özellik › **Yoğunlaştır** (her üçgen 4'e). Karakter bütçesi 2000 üçgen.
- Anahtar: `dusman:<ENEMY anahtarı>`, `boss:<BOSS anahtarı>`, `rig:<görünüş imzası>` (rig + renk + başlık/pelerin/miğfer… seçenekleri; aynı görünüşteki herkes değişir).
- Oyunda (72_varlik): buildRig sarmalayıcısı (en dışta): asıl parçalar gizlenir (sk17 birleştirmesi çözülür), atölye modeli malzeme grubu başına tek SkinnedMesh; her köşe kendi eklemine ağırlık 1.
  Silah ayrı kalır. Vuruş parlaması / yanma rig.mats ile çalışır. Elit dış çizgisi atölye modelinde çizilmez. Kahraman (oyuncu, paralı asker, uzak oyuncu) rigleri değişmez.
