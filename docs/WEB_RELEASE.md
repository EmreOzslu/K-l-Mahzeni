# Ashbelow · Web yayını ve ajan devri

Son doğrulama: **14 Aralık 2026**. İlk otomatik web yayını `02db8893`, [GitHub Actions 49334807864](https://github.com/EmreOzslu/K-l-Mahzeni/actions/runs/49334807864).

| Yer | Durum |
| --- | --- |
| [Tarayıcıda oyna](https://kul-mahzeni-kapali-beta.emreco.chatgpt.site/) | Tam oyun, yalnız mevcut ChatGPT Site sahibine açık; ayrı oyun/Firebase şifresi yok. |
| [Herkese açık demo](https://kul-mahzeni.shy-hat-b0af.workers.dev/) | İlk iki mahzen; giriş gerekmez. İkinci mahzenin bitiminde oyun içi e-posta formu açılır. |
| [Kapalı beta ve yönetici paneli](https://kul-mahzeni-beta.shy-hat-b0af.workers.dev/signin.html) | Üçüncü mahzen ve sonrası yalnız elle onaylanmış hesaplara açık. Paneli yalnız doğrulanmış oyun sahibi görür. |
| [Açık demo yayın kimliği](https://kul-mahzeni.shy-hat-b0af.workers.dev/version.json) | Canlı sürümün tam commit SHA’sı. |
| [Android APK](https://github.com/EmreOzslu/K-l-Mahzeni/releases/tag/apk-latest) | Ayrı yayın hattı; gizli repo erişimi gerekir. Bu web geçişi APK’yı güncellemedi. |
| [Varlık Atölyesi](../editor/README.md) · [Dünya vikisi](wiki/) | Eski Pages adresleri kapalı. Bunlar gizli repodaki kaynak bağlantıları; yeni açık yayına taşınmadılar. |

**Sunucu: Brorest.** Kül Kalesi’nin eski adı. Tek beta sunucusunun görünen adıdır; adresler, hesap kimlikleri ve kayıt anahtarları değişmez. Google erişim başvurusu ve onay değişikliği karakter kayıtlarına yazmaz. Demo kayıtları oyuncunun demo tarayıcısında kalır, betaya otomatik aktarılmaz.

## Ana Tarayıcıda Oyna bağlantısı
- README’nin iki dilindeki düğme aynı **özel** ChatGPT Sites oyununa gider. Herkese açık demo ve askıdaki Cloudflare testçi yönetimi ayrı görevlerdir; tam oyunun yerine geçmez.
- Doğruluk kaynağı GitHub `main`. Özel paket betanın yayıma izin verilmiş varlık listesini kullanır; oyun takibi için `version.json` GitHub commit kimliğini taşır. `heavy589` darbe sesleri bu paketin parçasıdır. Site hesabı ve tarayıcıdaki yerel kayıtlar korunur; Cloudflare bulut kayıtları taşınmaz.
- Dağıtım hazırlığı: `python3 ops/cloudflare/prepare-owner-preview.py MAIN.zip SITE_DIST EXPECTED_GITHUB_SHA`. Yalnız güncel ve doğrulanmış özel yayın için kullan; Site erişimini genişletme, ham dosyaları veya sırları dağıtma. README değişikliği gibi sadece belge güncellemeleri oyun yeniden paketleme gerekçesi değildir.

## İşleyiş

1. İkinci mahzen sonrası aynı oyun sitesindeki `/request` formu başvuruyu Cloudflare D1 kuyruğuna bırakır. Başvuru erişim vermez.
   Afişteki **Google ile erişim iste** bağlantısı, doğrulanmış Google e-postasını aynı onay kuyruğuna kaydeder. Var olan talep yinelenmez; yalnız önceden onaylanan hesap beta oturumu açabilir.
2. Oyun sahibi kapalı beta girişinden izin panelini açar; onay ve iptal oradan yapılır. **Google ile devam et** ve e-posta/şifre seçenekleri aynı Firebase oturumuna bağlanır. Doğrulanmış e-posta şarttır; Google girişi başvuruyu otomatik onaylamaz. Mevcut e-posta hesabında çakışma olursa oyuncu önce şifresiyle giriş yaparak Google hesabını aynı karakter kaydına bağlar. Hesap olmak, izinli olmak demek değildir. Testçiye GitHub kaynak erişimi verilmez.
3. Beta oyuncusu ana menüde **Bulut kayıtları → Buluta kaydet** ile bir yuvayı sunucuya kaydeder. Yeni tarayıcıda boş yuvalar aynı doğrulanmış hesaptan otomatik geri gelir; dolu, daha eski yerel veya silinmiş yuvaların üzerine yazılmaz. Mevcut cihazlar için **Buluttan getir** seçeneği korunur. Bulut yuvaları hesaba ayrılır. Eski yerel veya demo kayıtları otomatik taşınmaz; iki sürüm ayrı kayıt alanları kullanır.
4. `main` değişince [GitHub Actions](../.github/workflows/km-beta-stage.yml) kapalı betayı ve açık demoyu ayrı paketler. Açık oyun aynı adreste kalır; sürüm uyarısı otomatik yeniden yüklemez, oyuncuya ne zaman yenileyeceğini seçtirir.

## Ajan kontrol listesi

- [Dağıtım kılavuzu](../ops/cloudflare/BUILD.md), [Firebase ve kayıt ayrıntıları](../ops/cloudflare/account/FIREBASE.md). Kaynağı değiştir; üretilen oyun veya yayın arşivini elle düzenleme.
- Repo gizli kalır. Mevcut geliştirme ajanlarının repo izinleri korunur. Yayın anahtarları yalnız ilgili Cloudflare Worker’ına ve bu reponun `main` dağıtım ortamına sınırlı. Secret, oturum anahtarı, başvuru adresi veya oyun kaydı commit’leme.
- Açık paketin varlık listesini değiştirdiğinde [beklenen dağıtım listesi](../ops/cloudflare/demo.assets) ve lisansı birlikte denetle. Kapalı içerik, ham kaynaklar ve test kayıtları açık pakete eklenmez.
- Yayından sonra GitHub Actions sonucunu ve açık `version.json` SHA’sını eşleştir; `/request/ready` hazır olmalı. Oturumsuz beta anasayfası girişe yönlenmeli, doğrudan oyun dosyası reddedilmeli. Gerçek yönetici, yeni testçi ve kayıt geri yükleme akışları canlıda elle doğrulanmadı; fiziksel cihaz FPS testi yapılmadı.
