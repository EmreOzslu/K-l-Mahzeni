# R200 E/H · Yerel test ve veri güvenliği denetimi

Başlangıç: `04730591`. Oyun ve sunucu çalışma kodu, canlı veriler, ayarlar, yayın değiştirilmedi.
Yeni araçlar: `test_runner.cjs`, `test_runner.test.cjs`, `save_properties.test.mjs`,
`save_migration_backup.test.mjs`, `test_browser_matrix.py`.

## Kullanım

Node 24 (yerel SQLite için), Python/Playwright yalnız tarayıcı profilleri için.

```sh
node tools/repo_excellence/test_runner.cjs --list
node tools/repo_excellence/test_runner.cjs --tag save --seed 314159 --report /tmp/r200-save.json
node tools/repo_excellence/test_runner.cjs --tag economy --tag leaderboard
node tools/repo_excellence/test_runner.cjs --tag quick
node tools/repo_excellence/test_runner.cjs --suite R200-browser-matrix --include-browser
python3 tools/repo_excellence/test_browser_matrix.py --engine chromium --profile ipad
```

Kayıt/ekonomi/ağ testlerinde yalnız sentetik kimlikler ve yerel SQL/Worker bulunur.
Tarayıcı matrisi dış istekleri engeller, varlık çizimini ölçmez. Raporlar yereldir;
hata çıktısı 2.400 karakterle sınırlıdır ve yaygın gizli anahtar/e-posta kalıpları
maskelenir. Hiçbir komut canlı oturum açmaz veya yük oluşturmaz.
Kayıt kaynağı ve durumu değiştirilmeden birleştirme öncesi ilgili kapılar yeniden koşulmalıdır.

## Deney özeti

- Yeni kayıt özellik testleri: 3/3, tohumlar 314159, 0 ve 4294967295;
  2.400 PRNG tabanlı adım, her adımda bağımsız model ve gerçek Worker/SQLite
  veritabanı birebir karşılaştırması. Altı sentetik hesap × 16 yuva,
  CAS/yeniden oynatma/tombstone, 60 yanlış giriş senaryosu ve aynı revizyon
  için paralel yazma/tekrar denemeleri. Geçerli/ret kayıt sayısı ayrı.
- Yeni migration/backup testi: 3/3; altı gerçek SQL betiği,
  eski üç sentetik satırın bayt/revizyon/silme işareti eşitliği,
  yerel yedekten şema+veri kurtarma, yanlış kurulumun atomik rollback'i.
- Test koşucu öz testi: 4/4; bilinen kimlikler, doğrulanmış dosya yolları,
  seed, argüman/ortam daraltma, başarısız sonuç ve tekrar komutu.
- Kayıt seçkisi 9/9; ekonomi/haftalık/route seçkisi 3/3. Hızlı seçki
  izole başlangıçta 16/17. **Önceden var olan fixture kırmızısı:** tools/test_input_lifecycle.cjs,
  "touch release clears a stale skill but preserves a new Space or Digit1 hold".
  4/5 alt testi geçer; ilkinde beklenen [true,true,false,false,false],
  gerçekleşen [true,true,true,false,false]. Koordinatör, fixture'a gerçek
  üretim padHeld11/padSlots11 ve PAD sahipliğini yükledi; 5/5 alt testin
  geçtiğini doğruladı. Çalışma kodu değişmedi. Birleşik koşu koordinatöre ait.
- Chromium sistem ikilisi başlatılamadı;
  ayrı Chromium headless ile dört profil 4/4 (8 kart, 2 etkin/6 kilitli,
  sıfır pageerror, varlık istekleri engelli DOM deneyi). Firefox/WebKit veya fiziksel cihaz onayı yoktur.

## Madde başına kanıt / açık kalan

| ID | Durum ve kanıt |
|---|---|
|81|Yeni: 31 açık test kimliği, etiketler ve kipler; öz test geçti.|
|82|Açık: Vitest pilotu yok; mevcut Node test girişleri korundu.|
|83|Kısmi: bağımlılıksız PRNG özellik testi, gerçek Worker; fast-check kurulmadı.|
|84|Açık: Stryker mutant ölçümü yapılmadı.|
|85|Kısmi: üç motor için yerel UI matrisi hazır; Chromium 4/4, Firefox/WebKit bekliyor.|
|86|Kısmi: dört Chromium viewport 4/4, fiziksel cihaz/APK değil.|
|87|Açık: doğal ilk 10 dakika tamamlanmadı.|
|88|Mevcut: sinif278 geçti; aktifle/kilitli kartların ayrıca UI deneyi.|
|89|Kısmi: seed'li kayıt modeli geçti; C2 gerçek oyun replay testi mevcut, bu tur koşulmadı.|
|90|Kısmi: kırmızı rapor ve kesin seed/tekrar komutu kaydedilir; otomatik küçültülmüş fixture yok.|
|91|Mevcut: kat_sirasi950 geçti; bütün 250 katın erişim kanıtı değil.|
|92|Mevcut: item_integrity977 geçti; tüm çift pickup senaryoları ayrıca doğrulanmadı.|
|93|Mevcut: v10_projectile1053 geçti; bütün becerilerde çift hasar kapsanmıyor.|
|94|Mevcut: polish_lifecycle geçti; kapsamlı gerçek DOM listener sayımı yok.|
|95|Kısmi: izole başlangıçta 4/5; koordinatör fixture düzeltmesiyle 5/5 bildirdi. Fiziksel ekran dönme ölçümü yok.|
|96|Kısmi: eski beş oyun kaydı için eski_kayit1118 mevcut; sentetik migration/restore yeni ve yeşil. Tarihî kayıtlar bu tur okunmadı.|
|97|Açık: bütün panellerde axe-core taraması yapılmadı.|
|98|Açık: aynı seed/kamera/ışık görsel regresyonu koşulmadı.|
|99|Yeni: id, kip, süre, exit, redaksiyonlu tanı ve tekrar komutu raporu.|
|100|Kısmi: deterministik tekrar; otomatik en küçük çöküş senaryosu yok.|
|141|Kısmi: yerel D1 integration betiğinin altı migration sırası testle eşleşir; çalışma şeması merkezîleştirilmedi.|
|142|Kısmi: gerçek Worker zarf/şekil doğrulama fuzz testi yeşil; Ajv eklenmedi.|
|143|Yeni: gerçek Worker CAS modeli, tam DB eşitliği ve aynı revizyon yarışı.|
|144|Yeni: paralel iki farklı yazma tek kazanan; mevcut C4 durumu da yeşil.|
|145|Mevcut: C4 gecikmiş ACK ve yeni taslak ayrımı yeşil.|
|146|Kısmi: tombstone silme ve stale replay engeli doğrulandı; yeni geri alma süresi uygulanmadı.|
|147|Mevcut: C4 yazmadan önce/sonra kesinti senaryoları yeşil.|
|148|Yeni+mevcut: 8 eşzamanlı kesin tekrar tek revizyon; ekonomi idempotency yeşil.|
|149|Yeni: altı hesap/16 yuva; tüm DB kıyası, GET ve yanlış hesap reddi.|
|150|Açık: eski APK ile yeni web üzerinde gerçek sürüm uyumu kanıtı yok.|
|151|Kısmi: online-sync ve brorest-recovery sentetik testleri yeşil; uçtan uca reconnect doğrulanmadı.|
|152|Kısmi: iki istemci party tarayıcı testi mevcut, bu tur koşulmadı.|
|153|Mevcut: economy1054 sahte altın/eşya ve tek debit testleri yeşil; canlı pazar açılmadı.|
|154|Kısmi: weekly1055 formül/receipt doğrulaması yeşil; oyun ilerlemesini doğrulanmış fiziksel kanıt olarak sunmaz.|
|155|Kısmi: gerçek Worker bozuk/eksik/büyük zarf reddi; ağ parser kapsamı ayrıca mevcut.|
|156|Açık: v10-d1-local testi mevcut, sabit Wrangler/Miniflare kurulumu ve gerçek yerel D1 koşusu bu tur yok.|
|157|Açık: canlı/staging D1 ayarları değiştirilmedi veya gerçek veritabanına bağlanılmadı.|
|158|Yeni: SQLite sentetik yedek + ileri migration/rollback provası yeşil; canlı D1 restore provası değil.|
|159|Açık: Spectral kurulmadı/çalıştırılmadı.|
|160|Açık: k6 staging yük testi yapılmadı.|
