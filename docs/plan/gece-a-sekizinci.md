# Gece üretimi A8 · 14 Aralık 11.33 TRT

## Beş optimizasyon
1. **Uygulandı:** Düşman yol haritasının sekiz yönü, harita çıkarma ve yön okuma sırasında aynı sabit tablodan alınıyor.
2. **Uygulandı:** Yol haritasının kuyruk dizisi aynı harita boyutunda tekrar kullanılıyor. 180 harita ve 3.580 yön örneği aynı çıktı; kuyruk tahsisi 148 → 3.
3. **Öneri:** Oyuncu hücresi ve yürünebilir alan değişmediyse yol haritası güncellemesini atlamayı sınayalım.
4. **Öneri:** Yol haritasında yalnız önceki aramada değişen hücreleri sıfırlamayı ölçelim.
5. **Öneri:** Dövüş işaretlerinin değişen ekran aralıklarını ayrı ölçüp aynı görüntüyü daha az çizim işiyle üretelim.

Ölçümler yerel testten; fiziksel telefon FPS ölçümü değildir.

## Beş hata / kullanım kolaylığı
1. **Uygulandı:** Envanter yeni açılmışken odaklı nadirlik filtresi Enter ile hemen seçilebilir.
2. **Uygulandı:** Aynı istisna odaklı sıralama tuşunda Space için çalışır; klavye odağı A7'deki gibi korunur.
3. **Korundu:** İlk 550 ms yanlış dokunma/tıklama koruması ve eşya satma/sökme gibi işlemlerin mevcut davranışı.
4. **Öneri:** Tam kumanda ile envantere girme, filtre değiştirme ve geri dönmeyi gerçek donanımda sınamak.
5. **Öneri:** Diğer panellerde geçiş korumasına takılan klavye eylemlerini ayrı incelemek; topluca istisna tanımamak.
