# V9 · A oturumu durumu

## 1. dalga (2026-12-22)
- Yapıldı: A01 duvar tepeleri, A02 kaya duvar, A03 boşluk koyulaştı, A05 temas gölgesi, A07 ilk kıyafet (şövalye), A08 diyar zemini, A09 dövüş kamerası, A10 patron girişi, A14 beceri evrimi (halka ve kıvılcım), A15 son vuruş, A16 ölümün kıyısı, A17 üst orta bant, A18 patron çubuğu, A19 rehber tek satır, A22 mini harita odası.
- Kısmen: A04. Kader Zarı ışıkta hâlâ beyaz.
- Önceden varmış, yeniden yazılmadı: A12 (67_okunur sayıları birleştiriyor), A13 (428 vuruş ağırlığı), A11 (07b ve 437 element ölümleri).
- Bekliyor: A30. `10_main.js` codex'in KM-AUDIO-LIFECYCLE kilidinde; hazır yama `V9-A30.patch`, uygulanmadı ve denenmedi.
- Bulgu: 20+ katların "kırık poligon kayaları" yukarıdan bakılan koni ağaçlardı (06_world); 680 bunları tek parça kayaya çevirir.
- Ölçüm (yazılımsal çizim, kaba): 25. kat 407 → 328 ms, çağrı 327 → 291, üçgen 208 bin → 395 bin (sonra alt yüzler atıldı, yeniden ölçülmedi). 1. kat 864 → 886 ms. Cihazda ölçülmedi.
- Dosyalar: 671, 678, 680, 681, 682 (js/css), 225, 09b_hud, `tools/tests/v9a.py KAT sovalye|cadi`.

## 2. dalga (2026-12-22)
- Yapıldı: A20 beceri ekranı dolu açılır, A21 pasif ağaçta öneri + yol + tek düğme, A24 ölüm kartında neden ve çare, A26 menüdeki yan şeritler, A27 (kısmen) dokular menü resminden sonra iner.
- Düzeltme: A14 1. dalgada çalışmıyordu (`P.bar` diye alan yok); `P.load` ile bağlandı, eşik beceri açıldıktan 10 ve 20 seviye sonra.
- Ölçüm (20 Mbit taklidi): menü görsellerinin sonuncusu HTML'den sonra 2,6 sn → 1,0 sn. index.html hâlâ 8,2 MB (gzip 3,1 MB). Cihazda ölçülmedi.
- Dosyalar: 684 (js/css), 681, 22_assets, `tools/tests/panel684.py`.
