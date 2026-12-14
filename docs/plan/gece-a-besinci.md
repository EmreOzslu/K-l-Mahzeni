# Gece üretimi A5 · 14 Aralık 08.33 TRT

## Beş optimizasyon
1. **Uygulandı:** A* yön sırası ve maliyetleri sabit tablo; rota tercihleri aynı.
2. **Uygulandı:** A* aynı hücre sayısındaki haritalarda dört tipli çalışma dizisini tekrar kullanıyor. 1.800 eşdeğer rota sorgusunda 6.028 → 12 tipli dizi tahsisi; 11.493.872 → 22.880 tahsis baytı. Bu, toplam RAM/FPS ölçümü değildir.
3. **Uygulandı:** A* açık düğüm listesini tekrar kullanıyor; dönülen bir rotanın noktaları sonraki sorguda değişmiyor.
4. **Öneri:** A* açık liste seçiminde öncelik kuyruğunu dene; eşit maliyetli yönlerin sırası ve rota testleri aynı kalmalı.
5. **Öneri:** Sadece aramada dokunulan hücreyi temizle; normal temizlemeyle küçük/büyük haritada karşılaştır.

## Beş hata / kolaylık
1. **Uygulandı:** Dinlenme Taşı defterinde L1/R1 sekme değiştiriyor; uçta başa veya sona sarıyor.
2. **Uygulandı:** Omuz tuşu basılı kalırsa sekme akmıyor; iki omuz birlikteyse bekliyor.
3. **Uygulandı:** Seçilen sekme kumandada vurgulanıyor; ekran okuyucu durumu ve sekme başına kaydırma sıfırlaması dokunmayla aynı. İç panelin kendi kontrolleri korunuyor.
4. **Uygulandı:** Sağ analog, defterin uzun içeriğini kaydırıyor.
5. **Uygulandı:** Mobil tuş düzeninde parmak yakalama kaybolursa veya sayfa kapanırsa, yarım sürükleme iptal; son kayıtlı konum geri geliyor.

Derleme ve sentetik ölçümler Chromium web/APK taklitleriyle tamamlandı. Fiziksel telefon veya kumanda ölçülmedi.
