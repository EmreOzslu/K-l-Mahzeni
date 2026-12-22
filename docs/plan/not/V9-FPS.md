# V9-FPS · Takılmalar ve gerçek yükleme ekranı (Emre, 22 Ara)
Dosyalar: `src/js/x/754_akici_yukleme.js`, `755_yukleme_metni.js` (+ css), bağlantı `297_yukleme.js` · test `tools/tests/ad754.py [sinif]` · kapatma `?c754=0`
- **Sebep:** ısınma işleri (674) oyun döngüsünde çalışıyordu, döngü ise yükleme kartı açıkken donuk. Derleme, doku yükü ve inen ~45 model kart kalktıktan sonraki ilk dövüşe kalıyordu. fps17 ayrıca girişten 1,5 / 4 / 8 sn sonra bütün sahneyi yeniden tarayıp çiziyordu.
- **Şimdi kart altında:** dosyalar → düşman bedenleri (o katta olmayan türler de) → malzeme işaretleri (671) → becerilerin görüntü provası (NET.cosm yolu) → dokular → sahne → ekran kartını bekleme → deneme kareleri. İlerleme çubuğu gerçek iştir.
- **Ölçüm** (şövalye, 7. kat, kart kalktıktan sonraki 14 sn savaş, yazılım çizici): derleme 31–33 → 0, yüklenen doku 3,4–3,5 → 0,4 MP, en uzun iş 1.627–3.604 → 175 ms. Kaleye ilk giriş: en uzun iş 3.300–6.600 → 260–350 ms. Cadıda ilk dövüşte ~10 küçük efekt programı kalıyor.
- 55 kısa bilgi: nasıl oynanır, dövüş, düşman, kat yasası, eşya, Ostrel. O katta bulunan düşmanlar öne gelir, okunmamış olan önce çıkar, dokununca sıradaki gelir. Kural değişirse 755 de değişir.
- Kart süresi: kat en az 2,2 sn, oyuna giriş en az 4,2 sn; iş uzarsa bekler (üst sınır 60 sn).
- Kalan: cihazda ölçülmedi. Patron katında patron inerken 9 program daha derleniyor. Çok oyunculuda kart yok, eski ısınma sürer. Sayfanın ilk açılışındaki (menüden önceki) yük değişmedi.
- Yayın yaması (`patch-game.mjs`, `loading-art.mjs`, `loading-first-frame.mjs`) 297'deki satırları çıpa sayar; 754 bu yüzden `HAZIR297` üzerinden bağlanır. 297'ye dokunan herkes yamayı da denesin.
