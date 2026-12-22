# Cihaz ölçümü ve gerileme kontrolü

## Önce yerel kıyas
`python3 tools/perf_compare60.py ./before ./after --pairs 3 --output report.json`
sonra `python3 tools/perf_gate.py report.json`. Sonuç kodu 0 geçer, 1 tekrarlanan gerileme, 2 geçersiz/eksik kıyastır. Geçer kararı yalnız bu yazılım GPU’su ve sahne için geçerli; performans kazancı veya telefon FPS’si değildir. Eşikler, üç eşleşmiş çiftte medyan olarak kare sürelerinde 2 ms veya %10’dan büyük fark (hangisi daha yüksekse), 50 ms üstü kare oranında 1 yüzde puanı artıştır. Aynı özet karşılaşma değerleri birebir simülasyon yörüngesi kanıtı değildir; ayrışan #01 ölçümleri referans olamaz.

## Fiziksel cihazlar: henüz veri yok
- Düşük sınıf Android Chrome, iPhone/iPad Safari ve masaüstü Chromium için cihaz/işletim sistemi, ekran Hz, güç modu, tarayıcı sürümü, oyun commit’i, çözünürlük ve grafik ayarını ayrı not et.
- Sabit sınıf ve aynı seed/rota ile şehri aç, Mahzen 1’e in, ilk beceriyi tetikle, kalabalık dövüşü tekrarla; 10 dakika ısındıktan sonra aynı rotayı tekrar koş. Önce/sonra sırasını değiştir, aynı cihazda üç çift ölç. Arka planda oyun çalıştırma ve ölçüm kaydı sırasında başka uygulama kullanma.
- Yükleme ekranı, ilk beceri ve sabit oynanış ölçümlerini ayır. Karşılaştırmada p95, p99, en uzun kare ve 50 ms üstü kare oranını yaz; 60 Hz’de 16,67 ms kare bütçesini hedef olarak kullan, garanti diye sunma. Sahneler diverge ederse ölçümü tekrarla. Tarayıcı kare ölçümü ile APK ölçümünü birleştirme.
