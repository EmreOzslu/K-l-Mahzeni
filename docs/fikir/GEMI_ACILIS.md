# Kül Denizi · Gemi açılışı
Yeni karakterlerde açılır. Eski kayıtların oynanışa girişi değişmez, sahne atlanabilir. Öneri kartı dâhil hedef süre **2:00**.

| Zaman | Plan | Ses |
|---|---|---|
| 00:00–00:08 | Karanlıkta kulaklık, kontrol ve yatay ekran önerisi. | Yağmur ve deniz |
| 00:08–00:13 | Ambar. Seçilen karakter yüklerin arasında uyanır; ilk önce ellerini ve feneri görürüz. | Ambiyans, konuşma yok |
| 00:13–00:20 | Thyra aşağı eğilir, işaret verir: “Uyandın mı? Haydi, güverteye gel. Limanın feneri görünmek üzere.” | Altyazı, varsa yerel Türkçe cihaz sesi |
| 00:20–00:26 | Yukarı çıkış; ışıktan ve ufuktan mekânı aç. | Ambiyans, konuşma yok |
| 00:26–00:35 | Güvertede ilk geniş çekim: kulaktan kulağa yayılan söylenti. | Mevcut Thyra kaydı |
| 00:35–00:45 | Suda kül. Thyra yağmurdaki değişimi gösterir. | Altyazı |
| 00:45–00:55 | Kuyu ve geri dönenlerin öyküsü. | Mevcut Thyra kaydı |
| 00:55–01:05 | Kahramanın tepkisi. Thyra ağabeyinden kalan kalkanı anlatır. | Altyazı |
| 01:05–01:15 | Deniz planı. Neden limanda kalmayı seçtiğini anlatır. | Altyazı |
| 01:15–01:25 | Thyra adıyla tanışma; kararı kahramana bırakır. | Altyazı |
| 01:25–01:34 | Liman feneri. Gemi yanaşmak için döner. | Altyazı |
| 01:34–01:44 | Rıhtım. Demirci Ozan ilk uğrak olur, talimat tabelası olarak değil diyalogda duyulur. | Altyazı |
| 01:44–01:53 | Kuyu sesini duymaya dair uyarı; tekrar kahramana dön. | Altyazı |
| 01:53–02:00 | Son replik, iskele ve mevcut kale oynanışına geçiş. | Mevcut Thyra kaydı ve ambiyans |

Türkçe/İngilizce repliklerin kaynağı `src/js/x/176_gemi_acilis.js`. Sesli satırlarda ağız genliğini ses örneği; geri kalanında sahneye göre zamanlanmış ifade ve nefes kontrol eder. Ses olmayan sahneler dış hizmet gerektirmez.

Kamera oyun içi izometrik kadraja yakındır; oyuncu ve Thyra mümkün olduğunda aynı plan içinde kalır. Yakın yüz planları yerine duruş, bakış ve el hareketi öne çıkar. Ses kaydı olmayan satırlarda ağız hareketi kelime uzunluğu ve noktalama durakları ile zamanlanır; ses kaydı olanlarda ses genliği kullanılır.
