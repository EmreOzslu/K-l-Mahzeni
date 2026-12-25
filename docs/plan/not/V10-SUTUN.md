# V10-SUTUN · Siyah kül sütunu düzeltmesi

"Mühür Sütunu" (`kulsutun`) 760 yontularına geçerken atlanmıştı: eski kutu golem gövdesi, renk `#2a2a34`. Artık `src/js/x/1024_muhur_sutunu.js` içinde 760 tarifi (kaide, dikilitaş, demir kuşak, zincir, turkuaz mühür). Kapatma: `?c1024=0`.

- Can, vuruş alanı, yer ve çağrılma kuralı değişmedi.
- 678 gövdeyi toprak tonuna çeker; rün rengi `encodings_fragment`'ta geri verilir. Yalnız ışıması 5 olan köşeler (`aG`). Başka tarifte 4,5 üstü ışıma kullanma.
- `vG760` onBuild anında henüz yoktur (760 onBeforeCompile'da ekler); malzemeyi `yontu760` anahtarından tanı.
- 1022: taş, kabuk ve kor karoları kumaş gibi karartılıyordu (×.55 → ×.95); golem de etkilenir.
- Test: `python3 tools/tests/sutun1024_web.py mob|pc [kat] [kapali]`. Cihazda ölçülmedi.
- Gövdenin imi köşe alfası 1.02 (`Y.sey`); başka tarif 1'i aşmasın. Karanlıkta taş tabanı yalnız bu imle açılır.
- Kasaba perf kapısı sınırda: temiz main (a03d6b44) 2 koşuda 2 ve 3 takılma, bu dal 3 koşuda 3, 2, 3 (kapı 2'ye izin verir). Bu işten değil.
