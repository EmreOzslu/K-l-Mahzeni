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
