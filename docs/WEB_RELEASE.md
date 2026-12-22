# Ashbelow · Web yayını ve ajan devri

Son doğrulama: **14 Aralık 2026**. İlk otomatik web yayını `02db8893`, [GitHub Actions 49334807864](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/49334807864).

| Yer | Durum |
| --- | --- |
| [Tarayıcıda oyna](https://ashbelow-beta.shy-hat-b0af.workers.dev/signin.html) | Tam oyun, yalnız onaylı Google hesaplarına açık. |
| [Sahip önizlemesi](https://kul-mahzeni-kapali-beta.emreco.chatgpt.site/) | Ayrı ChatGPT Site yedeği; Brorest oturumu değildir. |
| [Herkese açık demo](https://kul-mahzeni.shy-hat-b0af.workers.dev/) | İlk iki mahzen; giriş gerekmez. İkinci mahzenin bitiminde oyun içi e-posta formu açılır. |
| [Kapalı beta ve yönetici paneli](https://ashbelow-beta.shy-hat-b0af.workers.dev/signin.html?mode=owner) | Üçüncü mahzen ve sonrası yalnız elle onaylanmış hesaplara açık. Paneli yalnız doğrulanmış oyun sahibi görür. |
| [Açık demo yayın kimliği](https://kul-mahzeni.shy-hat-b0af.workers.dev/version.json) | Canlı sürümün tam commit SHA’sı. |
| [Android APK](https://github.com/EmreOzslu/K-l-Mahzeni/releases/tag/apk-latest) | Ayrı yayın hattı; bu web geçişi APK’yı güncellemedi. |
| [Varlık Atölyesi](../editor/README.md) · [Dünya vikisi](wiki/) | Eski Pages adresleri kapalı. Bunlar GitHub’daki kaynak bağlantıları; oyun sunucusunda barındırılmazlar. |

**Sunucu: Brorest.** Kül Kalesi’nin eski adı. Tek beta sunucusunun görünen adıdır; adresler, hesap kimlikleri ve kayıt anahtarları değişmez. Google erişim başvurusu ve onay değişikliği karakter kayıtlarına yazmaz. Demo kayıtları oyuncunun demo tarayıcısında kalır, betaya otomatik aktarılmaz.

Depo doğrulaması, tetikler ve APK anahtarı için [GitHub bakım rehberi](studyo/GITHUB_BAKIM.md).

## Ana Tarayıcıda Oyna bağlantısı
- README’nin iki dilindeki düğme aynı **Google girişli kapalı betaya** gider. Açık demo ve sahip önizlemesi ayrı adreslerde kalır.
- Doğruluk kaynağı GitHub `main`. Özel paket betanın yayıma izin verilmiş varlık listesini kullanır; oyun takibi için `version.json` GitHub commit kimliğini taşır. `heavy589` darbe sesleri bu paketin parçasıdır. Site hesabı ve tarayıcıdaki yerel kayıtlar korunur; Cloudflare bulut kayıtları taşınmaz.
- Dağıtım hazırlığı: `python3 ops/cloudflare/prepare-owner-preview.py MAIN.zip SITE_DIST EXPECTED_GITHUB_SHA`. Yalnız güncel ve doğrulanmış özel yayın için kullan; Site erişimini genişletme, ham dosyaları veya sırları dağıtma. README değişikliği gibi sadece belge güncellemeleri oyun yeniden paketleme gerekçesi değildir.

## İşleyiş

1. İkinci mahzen sonrası aynı oyun sitesindeki `/request` formu başvuruyu Cloudflare D1 kuyruğuna bırakır. Başvuru erişim vermez.
   Afişteki **Google ile erişim iste** bağlantısı, doğrulanmış Google e-postasını aynı onay kuyruğuna kaydeder. Var olan talep yinelenmez; yalnız önceden onaylanan hesap beta oturumu açabilir.
2. Oyun sahibi kapalı beta girişinden izin panelini açar; onay ve iptal oradan yapılır. **Google ile devam et** tek oyuncu girişidir. Doğrulanmış Google hesabı şarttır; Google girişi başvuruyu otomatik onaylamaz. Hesap olmak, izinli olmak demek değildir. Testçiye GitHub kaynak erişimi verilmez.
3. Beta oyuncusu ana menüde **Bulut kayıtları → Buluta kaydet** ile bir yuvayı sunucuya kaydeder. Yeni tarayıcıda boş yuvalar aynı doğrulanmış hesaptan otomatik geri gelir; dolu, daha eski yerel veya silinmiş yuvaların üzerine yazılmaz. Mevcut cihazlar için **Buluttan getir** seçeneği korunur. Bulut yuvaları hesaba ayrılır. Eski yerel veya demo kayıtları otomatik taşınmaz; iki sürüm ayrı kayıt alanları kullanır.
4. `main` değişince [GitHub Actions](../.github/workflows/km-beta-stage.yml) kapalı betayı ve açık demoyu ayrı paketler. Açık oyun aynı adreste kalır; sürüm uyarısı otomatik yeniden yüklemez, oyuncuya ne zaman yenileyeceğini seçtirir.

## Brorest çevrimiçi oyuncuları

- Kapalı beta ana menüsü ve oyun HUD’undaki **Brorest** açılır listesi ek işlem veya parti kodu istemez. Başka bir konumdaki oyuncu listede görünür, karakteri ise yalnız aynı güncel sürümde, Kül Kalesi’nde ve yaklaşık 30 m yakında çizilir. Mahzenler parti oluşturmayan oyuncular için ayrı kalır; düşmanlar, hasar ve ganimet ortaklaştırılmaz.
- Bu kanala tarayıcı yalnızca doğrulanmış beta oturumuyla bağlanır. Sunucu sınıf, karakter adı ve genel konumu gönderir; e-posta, hesap kimliği, kayıt veya ayrı mahzen koordinatı yayınlamaz. Son etkin sekme aynı hesabın önceki bağlantısının yerini alır.
- Ortak Kale’de animasyon için aynı sınıf modelinin kemik dönüşleri taşınır; düşük ağ hızı, farklı sürüm veya yüklenemeyen model tam eşleşme garantisi vermez. Model ve temel donanım görünümü eşitlenir; ayrı efekt, benzersiz ekipman kaplaması ve mahzen savaşı bu paketin kapsamı dışındadır.
- [Birincil teknik kaynak: Cloudflare WebSocket hibernasyonu](https://developers.cloudflare.com/durable-objects/best-practices/websockets/). Bağlantı sınırı 100 hesap; bu bir performans veya eşzamanlı yük testi sonucu değildir.

## Ajan kontrol listesi

- [Dağıtım kılavuzu](../ops/cloudflare/BUILD.md), [Firebase ve kayıt ayrıntıları](../ops/cloudflare/account/FIREBASE.md). Kaynağı değiştir; üretilen oyun veya yayın arşivini elle düzenleme.
- Repo gizli kalır. Mevcut geliştirme ajanlarının repo izinleri korunur. Yayın anahtarları yalnız ilgili Cloudflare Worker’ına ve bu reponun `main` dağıtım ortamına sınırlı. Secret, oturum anahtarı, başvuru adresi veya oyun kaydı commit’leme.
- Açık paketin varlık listesini değiştirdiğinde [beklenen dağıtım listesi](../ops/cloudflare/demo.assets) ve lisansı birlikte denetle. Kapalı içerik, ham kaynaklar ve test kayıtları açık pakete eklenmez.
- Yayından sonra GitHub Actions sonucunu ve açık `version.json` SHA’sını eşleştir; `/request/ready` hazır olmalı. Oturumsuz beta anasayfası girişe yönlenmeli, doğrudan oyun dosyası reddedilmeli. Gerçek yönetici, yeni testçi ve kayıt geri yükleme akışları canlıda elle doğrulanmadı; fiziksel cihaz FPS testi yapılmadı.


## Ağ görüntüsü: Dash ve ortak alan eşitlemesi

Bu paket Google girişli web betasına uygulanır. Android, herkese açık demo, tek oyuncu
hareketi, hasar, ganimet, kayıtlar ve özel mahzen kuralı değişmez. Partili mahzende var
olan parti taşıyıcısı ve düşman otoritesi korunur; Brorest yalnız kasaba görüntüsünü paylaşır.

| # | Eşitleme tekniği | Temizlik / dayanıklılık önlemi |
|---|---|---|
| 1 | Gönderenin monoton zaman damgasını Brorest'e taşıma | Eski ve tekrar eden konum paketlerini uygulamama |
| 2 | Mevcut saat farkı ve uyarlanır oynatma tamponunu Brorest'e bağlama | Ağ gecikmesi uzadığında tahmini sınırlama |
| 3 | Hareket, dönüş ve animasyon evresini taşıma | Normal atılmada hiçbir paketi tam taklaya çevirmeme |
| 4 | Dash, beceri hamlesi, gerçek geri takla, sıçrayış ve zıplama için ayrı kod | Bilinmeyen hareket / evre verisini reddetme |
| 5 | Parti hareket ve saldırı geçişlerinde güvenilir ana paket; aralarda anlık paket | Tıkanan kanalda eski, güvenilmez paketleri yığmama |
| 6 | Sınıf GLB kemiklerinin sıkıştırılmış poz akışını partide de kullanma | Kemik sayısı ve değerler uyuşmadığında yerel poz yedeğine geçme |
| 7 | Model içi kök ofsetini ve silah / zırh yuvalarını pozdan ayrı eşitleme | Pose süresi dolduğunda bozuk pozda donmama |
| 8 | Hamle numarası başına sınıf renkli tek hareket efekti | Aynı efekti paket tekrarıyla yeniden oynatmama |
| 9 | Alan ve mesafeye göre model dağıtımı, yakın oyunculara öncelik | Sınırda farklı giriş/çıkış mesafesiyle model yanıp sönmesini önleme |
| 10 | Kimlik ve son durum korunarak paralel bağlantı yenileme | Kopma için kısa tolerans; çıkış/alan değişiminde temizleme, parti avatarını çift çizmemek |

Hareket tamponu ve ağ görsellerini oyun kurallarından ayırma yaklaşımı için
[Valve Source Multiplayer Networking](https://developer.valvesoftware.com/wiki/Source_Multiplayer_Networking)
ve [Epic Networked Movement Abilities](https://dev.epicgames.com/community/learning/tutorials/ywD1/unreal-engine-best-practices-for-networked-movement-abilities).
Bu oyun Source veya Unreal motoruna geçirilmedi. Ayrı muharebe hasarı veya düşman yapay
zekâsı taşınmadı. Gerçek cihazlar arası internet gecikmesi ve 100 kişilik yük ayrıca ölçülmelidir.
