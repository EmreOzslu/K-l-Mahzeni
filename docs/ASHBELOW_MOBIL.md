# Ashbelow · Mobil uygulama ve ses doğrulaması

Bu paket 60 maddelik mobil planın ilk güvenli uygulamasıdır. Mekanikleri ve cihaz profili varsayılanlarını değiştirmez.

- Girdi: dokunma iptali ya da gecikmeli dokunma temizliği gerçek klavye girdisini kesmemeli. Arka plana gidince basılı girdiler tam temizlenir. Etkileşim ve Dash aynı ekran noktasını paylaşmamalı.
- Can: mobilde %15 ve altı can üçgen uyarı, taralı çerçeve ve KRİTİK yazısıyla ayrılır. Mevcut %35 uyarısı ve masaüstü korunur.
- Ölçüm: mevcut performans raporu fiziksel ekran DPR’sini, renderer DPR’sini, iç çözünürlüğü, gerçek WebGL tamponunu, kalite yolunu ve geç kare sayısını birlikte verir. p50, p95, p99 değerleriyle aynı sahneyi yan yana kıyasla.
- Görsel karşılaştırma: aynı kayıt, aynı kamera ve iki sınıf ile aynı rotada 20 dakikalık fiziksel Android/iPad karşılaştırması gerekir. Emülasyon yalnız arayüz ve giriş doğrulamasıdır, FPS kanıtı değildir.
- Korunanlar: beceri süresi, hasar, menzil, hareket, düşme oranları, kayıt şeması, demo kilidi. Sonraki adımlar için cihaz profilinin düşürme anı, ısı düşüşü, gölge/kenar optimizasyonu ve erişilebilirlik denetimleri ayrı ölçülmelidir.

## Ses bankası

- 142 özgün varyant, 34 olay ailesi, OGG ve MP3 yedek biçimi. İnternet paketi sesleri olay geldikçe çözer; düşük grafik profilinde 4, diğer profillerde 6 eşzamanlı ses sınırı; uzun büyülere ayrıca sınır.
- İsabet: hedefe darbe gelmezse yeni temas sesi çalmaz; isabet, blok, kırılma, oyuncu/düşman tepkisi ve ağır büyü ayrı işlenir. Büyü yanması her hasar vuruşunda uzun kuyruk başlatmaz.
- Adlandırma, dış kaynaklar ve lisanslar: [Kayıt listesi](../assets/ash580/CREDITS.md). OGG okunamazsa MP3, paket hazır değilse mevcut efektler devrededir.
