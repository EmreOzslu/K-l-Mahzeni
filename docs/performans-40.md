# Ashbelow · 40 performans işi

Hedef: oyunun temposunu, kontrol örneklemesini, hasar kararlarını, düşman sayısını ve güvenli uyarıları koruyarak kare süresini düşürmek. 60 FPS için kare bütçesi yaklaşık 16,7 ms. Bir telefon veya tarayıcı bunun altında kalabilir; sentetik işlemler FPS kanıtı değildir. Yüzde 90, doğrulanmamış bir cihaz genellemesi değil, kullanıcı hedefidir.

## Bu kapalı web beta paketinde uygulandı

1. Normal çağırıcı sınırını geçici liste oluşturmadan kontrol et.
2. Boss çağırma sınırını sayı yeterli olunca erken bitir.
3. Alan vuruşunda uzak noktaları önce ucuz testten geçir, sınırda eski hesabı kullan.
4. Uzak düşmanı görünürlükten çıkarırken gereksiz kök hesabını atla; sınır ve boss davranışı aynı.
5. Sabit can, mana ve altını her kare yeniden biçimlendirme.
6. EXP yüzdesini ilgili değer değişmeden yeniden metne dönüştürme.
7. Tekrarlanan beceri ve dash soğuma gradyanlarını paylaş.
8. Aynı karede hazır olan beceri animasyonları için ölçüm zorlamalarını birleştir.
9. Uzak hedefleri boss barı ve minimap taramalarında önce ucuz koordinat sınırıyla ele.
10. Gerçekte değişmeyen 3B tampon boyutu ve piksel oranını tekrar kurma.

Karşılaştırma: 100.120 sentetik hasar geometrisi aynı sonuç; hypot 100.120→4.429. 2.000 çağırma kontrolü aynı; geçici filtre listesi 2.000→0 ve eleman ziyareti 120.000→69.997. 3.600×60 uzak aktörde hypot 216.000→0; 1.200×60 karışık sınır/boss provası eşdeğer. 48.000 sabit HUD biçimleme isteği için 3 biçimleme. Eşzamanlı 5 beceri bildirimi için 1 yerleşim okuması. Bunlar işlem sayılarıdır, toplam oyun FPS’i değildir.

## Sırada · önce ölç, sonra uygula

11. Aynı seed ile 60 düşmanlı cihaz profili ve kare-süresi p95/p99 tabanı.
12. Shader derleme sıçramalarını bölge yüklemesine yığmadan dağıt.
13. GLB çözümleme, doku hazırlama ve GPU yüklemelerini ayrı ölç.
14. Silah ve ekipman görünümünü değiştiren shader varyant taşmalarını sınırla.
15. Uzak tekrar dekorunun gölge çizimini mevcut ışıkla eşleştirerek azalt.
16. Statik gölgeleri uygun sahnelerde şartlı yeniden kullan.
17. Manuel kaliteyi bozmadan otomatik kalitede GPU/CPU darboğazını ayır.
18. Otomatik çözünürlüğün ileri geri salınımlarını termal stres altında ölç.
19. Kaliteli HUD korunurken otomatik 3B tamponu tile-aligned boyutlarda dene.
20. Ters kül ve yankı parçacıklarını boya alanı/overdraw açısından tart.
21. Kahraman ve saldırı şekline dokunmadan uzaktaki kozmetik efektlerde LOD.
22. Ekipman ikon atlaslarını ve görünmez UI resim çözümlemelerini ölç.
23. Şehirde paylaşılabilen aynı doku/malzeme örneklerini birleştir.
24. Ufak statik mesh kümelerinde draw-call ve triangle maliyet dengesini ölç.
25. Mahzen geçişinde biriken doku/geometry kaynaklarını say ve sızıntıları ayır.
26. İskelet kopyalarında salt görsel hesapları gerçek oyun zamanından ayır.
27. Uzaktaki NPC çalışma sıklığını konum ve animasyon anlamı değişmeden ayarla.
28. Etiket yerleşiminde görünmez öğeler için DOM ölçümünü atla.
29. Durum ikonunun değişmeyen yazı ve efekt güncellemelerini ayır.
30. Minimap zemin çizimlerini değişen görünürlük bölgelerine göre önbellekle.
31. Karakter çarpışmasına dokunmadan görüş ve arama için paylaşılan mekânsal indeks.
32. Aynı yerden yapılan varsayımsız görüş sorgularını güvenli ömürle yeniden kullan.
33. Yoğun düşman AI işlerini ölç; zamanlamayı değiştirmeyen tekrarları çıkar.
34. Ganimet etiketi sıralama ve aday taramasındaki geçici dizileri azalt.
35. Etki tamamlandığında GPU materyal yaşam döngüsünü kontrol et.
36. Ağ hareket paketlerinde eşleşen görünüm değişikliklerini tekrar göndermeme.
37. Sekmeden geri dönüşte ses ve GPU yeniden ısınmasını ayrı ayrı ölç.
38. Bellek baskısı ve sıcaklıkla 20+ dakikalık, gerçek telefon üzerinde seans ölç.
39. iOS Safari, Android tarayıcı ve Android APK sonuçlarını ayrı raporla.
40. En zor anların video/ölçüm eşliğinde gerileme kapısına alınması; sayısal ve görsel farkı ayrı doğrula.
