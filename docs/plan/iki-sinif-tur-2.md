# İki sınıf: teknik tur 2

## Hata taraması
1. Karanlık alan çizim anında konumdan okunur. Aynı karede aydınlığa dönüş ve önceki kattan kalan sayaçlar ayrı ayrı doğrulandı.
2. Sütun ve tuzak, etkinin doğduğu kat nesnesi dışında hasar vermez. Aynı katta özgün eşik ve hasar korunur. Test, eski callback'i zorla çalıştırır; yeni katta isabet yok.
3. Kazanılan, henüz düşmemiş dalga eşyası kaynak katta bekler. Aynı kat nesnesine portalla dönünce bir kez çıkar. Kasabada, başka katta ve farklı oluşturulmuş katta zar atılmaz. Yeni kayıt alanı yok.
4. Çıkışa mesafe hesabı, kenar hücrelerinden karşı satıra sarmaz. Altı kenar/başlangıç kontrolü ve normal bağlantı testi.
5. Dinlenme Taşı: mobil giriş, altı sekme, hasarsızlık ve kalkış sonrası HUD. Görünmez HUD beceri düğmesinin Kalk dokunuşunu engellediği doğrulandı. Dinlenirken HUD ve alt öğeleri dokunuş almaz; kalkınca normal giriş geri gelir. Otomatik ipucu kapalı kalır.

## 250 tohumlu kıyaslama
- Kullanılmayan çıkış koordinat çiftleri: 22.750 → 0.
- Erişim kuyruğu tahsisleri: 3.000 → 250.
- Canlı düşman sayımında geçici filtre listeleri: 750 → 0.
- Devriye adayı incelemeleri: 26.096 → 11.798.
- Kişiselleştirme yapılmamış karakterde 2.500 rig güncellemesindeki görünüm yuvası okumaları: 7.500 → 0. Rig güncellemelerinin tamamı korunur.

Tohumlu geçerli haritalarda ızgara, plan, düşmanlar, devriye atamaları ve rastgele sayı tüketimi değişmedi. Ölçüler kontrollü test iş miktarıdır; fiziksel Android FPS ölçümü değildir.
