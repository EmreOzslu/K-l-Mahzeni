# 673 · Yatay telefon düzeni ve panel dili

- **Kopma:** panel aynı anda kapatılıp açılınca `history.back()` geç gelip sayfadan çıkarıyordu (`68_katman.js`). Geçmiş kaydı 400 ms sonra bırakılır; dönüş sürerken yenisi eklenmez.
- **HUD:** solda karakter ve ipucu, ortada tek duyuru sırası, sağda harita ve 44 px düğme sütunu. Saldırı/beceri yerleri 474'teki Emre yerleşimidir, değiştirilmedi.
- **Paneller:** çanta deri heybe, beceriler parşömen, ayar/parti/demirci dövme demir (`data-m673`). Telefonda tam ekran, 46 px başlık.
- **Karakter:** `hero673` gerçek modeli tek kare çizer (panel açılışı ya da ekipman değişimi), oyun karesinde iş yok.
- **Test:** `python3 tools/tests/yatay673.py [EN BOY]` · 844×390 ve 667×375.

Gerçek cihazda denenmedi. Karakterin ilk çizimi yazılımsal çizicide ~1 sn (gölgelendirici derlemesi); telefonda ölçülmedi.
