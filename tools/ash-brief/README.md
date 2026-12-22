# Ash Engine · Görev Atölyesi

Uzun bir isteği, ChatGPT’ye veya başka bir ajana verebileceğin kısa bir **görev fişine** çevirir. Oyun motoru ya da [3B animasyon atölyesi](../../editor/README.md) değildir. Çevrimdışı çalışır; kurulum paketi veya API anahtarı istemez.

## Başla

Komutları depo kökünde çalıştır. Node.js gerekir.

```sh
node tools/ash-brief/cli.cjs "Mahzende yavaş yürüyünce adım aralığı uzasın. Kasaba ve binek seslerine dokunma."
```

- **Tarayıcı:** `node tools/ash-brief/build.cjs /tmp/Ash-Engine-Gorev-Atolyesi.html` ile HTML’i oluşturup aç. Çıktıyı kopyalayabilir veya indirebilirsin. Yeni bir çıktı yolu kullan; komut mevcut dosyanın üzerine yazmaz.
- **JSON:** Aynı CLI komutunda istemden önce `--json` ekle.
- **Katalog:** `node tools/ash-brief/cli.cjs --catalog`.

## Hangi dosyayı açmalı?

| Aradığın | Dosya |
| --- | --- |
| 10 ailedeki 100 kural ve kural kimlikleri | [modules.txt](modules.txt) |
| Eşleştirme ve fiş üretimi | [core.cjs](core.cjs) |
| Terminal girişi | [cli.cjs](cli.cjs) |
| Arayüz ve çevrimdışı paketleme | [app.html](app.html), [ui.js](ui.js), [build.cjs](build.cjs) |
| Kural ve regresyon testleri | [test.cjs](test.cjs) |

Uzun isteklerde sonraki açık iş adımları, özgün metin ve sıra korunarak fişe eklenir. Koruma maddeleri ayrı kalır. En fazla sekiz devam maddesi gösterilir; kısaltma varsa fiş ham metni kontrol etmeni ister.

Test, kota veya onaya bağlanan ana dal ve yayın istekleri hemen yapılacak iş gibi işaretlenmez. Görev fişi önkoşulu hatırlatır; sonucu kendi doğrulamaz.

Bir kuralın kaydı: **sabit kimlik · Türkçe eşleşme · uygulama notu · ilk okuma yolu · test adayı**. Yeni kuralı mevcut aileye ekle; var olan kimlikleri yeniden numaralandırma. Kullanıcı ifadesi ve beklenen sonuç değişirse regresyon örneğini de güncelle.

## Fişi nasıl kullanmalı?

Fiş iş türünü, kapsamı, korunan davranışları, sayıları, ilgili okuma yollarını, test adaylarını ve teslim sinyalini ayırır. En çok altı okuma yolu ve altı test önerir. Kullanıcının verdiği dosya yolu öne gelir. “Önce görsel” ve “dur” gibi ifadeler yayın sinyalini bastırır.

**Ham istek geçerlidir.** Adayları ve özellikle olumsuzlamaları gözden geçir. Aynı yayın hedefi için hem izin hem yasak varsa fiş yasağı korur; ana dal ve canlı yayın ayrı değerlendirilir. “Testler geçerse” gibi önkoşullar anında yayın sinyali vermez. Tırnak veya kod bloğu içindeki “canlıya al”, “main’e pushla” ve “dur” örnekleri canlı komut sayılmaz; özgün metin fişte korunur. CLI yalnız Git’in takip ettiği yol adlarını doğrular; Git erişimi yoksa yollar aday kalır. Araç istemdeki komutları çalıştırmaz, internete veri göndermez, geçmiş tutmaz ve Git dalını değiştirmez. Uygulama için [ajan rehberini](../../docs/AGENT_QUICK.md) izle.

## Doğrula

```sh
node tools/ash-brief/test.cjs
```

Testler 100 kural tetiklemesini, 24 mevcut örnek istemi, 19 karma izin ve kapsam, 14 devam maddesi, 17 koşullu teslim, 23 alıntı/açıklama örneği ve çevrimdışı HTML derlemesini kapsar. **8× bir hedef, doğrulanmış sonuç değil.** Uçtan uca kıyas için aynı görevleri fişli ve fişsiz çöz: ilk doğru dosyaya kadar geçen süreyi, açılan dosya sayısını, yanlış yönlendirmeyi, düzeltme turlarını ve kabul testlerinin sonucunu ayrı kaydet.

“Minimap, ayarlar ve FPS raporuna dokunma” gibi ortak fiilli, kısa virgül listelerinde koruma fiili önceki alanlara da uygulanır. Ayrı düzeltme cümleleri korunur. Altı yeni örnekle doğrulandı; serbest Türkçe için kapsam garantisi değildir.

“Beğenirsem uygula” gibi kişisel onay koşulları inceleme olarak kalır; atölye bunları ana dal veya yayın talebi olarak işaretlemez.
