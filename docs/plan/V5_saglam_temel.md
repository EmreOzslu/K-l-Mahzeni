# V5 · Sağlam Temel (performans, mühendislik, yayın)

**Neden beşinci ama sürekli:** Bu paket oyuncunun doğrudan görmediği ama diğer dördünü ayakta tutan işler: kayıt güvenliği, test, performans bütçesi, yayın hattı, çoklu ajan düzeni. Bazı maddeler (V5-02, V5-03, V5-14) V4'ün önkoşuludur; bu yüzden paket numarası sıra değil, **öncelik V1'den sonra V5'in "kapı" maddeleri paralel yürür**.

**Kapı:** Hiçbir madde FPS'i düşürmez; bütün araçlar `tools/` altında, çıktı `docs/oto/` (izlenmez) ya da `qa_out/` (izlenmez).

**Paralellik:** Çoğu madde birbirinden bağımsız ve ayrı dosyalarda: {01} (ayrı dal, büyük) · {02, 03} kayıt · {04} test · {05, 06} kod sağlığı · {07, 08, 20} açılış/performans · {09, 10, 11} fps17 kalanları · {12, 13, 14, 15} CI ve denetim · {16, 17, 18, 19} yayın.

**Boy:** S ≈ bir modül, birkaç saat · M ≈ yarım gün · L ≈ 1–2 gün · XL ≈ birçok oturum.

| Kod | Madde | Kabul ölçütü | Alan | Boy | Bağ | Kaynak |
|---|---|---|---|---|---|---|
| V5-01 | **three.js r147 → r160+ geçişi:** önce plan ve ayrı deneme dalı | `examples/js` kalkınca yükleyici, composer, renk uzayı, ışık birimi çözülür; görsel fark ölçülür | `vendor/`, `tools/build.py`, ışıklar | XL | V1-01 | D56 |
| V5-02 | **Kayıt bütünlüğü:** sürüm + sağlama toplamı; bozuk kayıtta yedekten öneri | Bozuk kayıt yüklenmez, 3 yedekten seçilir | `10_main.js`, `99i_safe10.js` | M | — | C5, B33 |
| V5-03 | **Kayıt göçü test takımı:** eski sürüm kayıt örnekleri yeni sürümde açılır | Her sürüm için bir örnek kayıt, otomatik test | `tools/`, `99s_mig10.js` | M | V5-02 | MIG12 |
| V5-04 | **Oynanış regresyon testi:** deterministik tohumla savaş, ganimet, kat geçişi senaryosu | Playwright senaryosu, çıktı karşılaştırması | `tools/qa.py`, yeni | L | — | PLAN §4 eksikler |
| V5-05 | **Sarmalayıcı derinliği raporu ve birleştirme:** `dealHit`, `killEnemy`, `spawnProj` zinciri | Derinlik > 8 olanlar listelenir, sıcaklar birleşir; üzerine yazma kayıtları açıklanır | `tools/hooks.py`, çeşitli | M | — | C2, C50 |
| V5-06 | **CSS `!important` azaltma:** en çok tekrarlanan 10 seçici tek bloğa | Sayı düşer, `hud.py` ve QA 0 | `src/css/` | M | — | C49 |
| V5-07 | **İlk açılışta 5 sn cihaz testi:** LOW/MID/HIGH başlangıç kalitesi | Düşük cihaz ilk dakikada takılmaz | `69_fps.js`, `99zzz_perf12.js` | M | V1-01 | C3 |
| V5-08 | **DOM yazım bütçesi:** hasar sayısı ve etiketlerde havuz; ~150 yazım/sn → < 40 | `perf.py -v` ile ölçülü azalma | `09_ui.js`, `08_events.js` | M | — | fps17 kalan |
| V5-09 | **Tekil dekor atlası:** prop başına ayrı CanvasTexture yerine atlas | Çizim çağrısı ve doku sayısı düşer | `22_assets.js`, `41_props.js` | L | — | fps17 kalan |
| V5-10 | **Saydam zemin lekesi birleştirme** | Leke çizim çağrısı düşer | `decal13`, `99zzzzzzz_fps17.js` | M | — | fps17 kalan |
| V5-11 | **Harita üretimini Worker'a taşı:** ana iş parçacığı bloke olmaz | Kat geçişinde ekran donmaz | `06_world.js` | L | — | PLAN §0 şüpheliler |
| V5-12 | **Varlık hattı CI:** yeni `.glb`/`.webp` için doğrulama (glTF Validator, boyut, poligon) | PR'da otomatik kontrol, bütçe aşımı kırmızı | `.github/workflows/`, `tools/` | M | — | ARAC §5 |
| V5-13 | **Lisans denetimi:** `assets/` ↔ `CREDITS.md` eşleşmesi | CREDITS'te olmayan varlık uyarı verir | `tools/` | S | — | ARAC §8 |
| V5-14 | **Firestore kuralları testi:** emülatörle kural testleri, hata raporu kuralı | Kural değişikliği testsiz birleşmez | `firestore.rules`, `tools/` | M | — | K8 B31 |
| V5-15 | **PR kapısı:** `check.yml`'e perf kapısı ve çakışma denetimi (modül adı, global, tekrar eden fonksiyon) | PR'da kırmızı/yeşil, açık mesaj | `.github/workflows/check.yml` | M | — | çoklu ajan düzeni |
| V5-16 | **Hata raporu panosu (isteğe bağlı gönderim):** en sık 10 hata özeti | Açık rızalı, kişisel veri yok | `99i_safe10.js` | M | V5-14 | B31 |
| V5-17 | **Android:** harici ses yükleme doğrulaması, APK boyutu bütçesi, imza/yayın kanalı | APK < hedef boyut, sesler yüklenir | `android/`, `33_android.js` | M | — | HANDOFF §8 |
| V5-18 | **iOS/PWA hazırlığı:** ikon, gizlilik metni, ana ekrana ekle testi | iPad'de ana ekran uygulaması, ses kilidi çalışır | `manifest.webmanifest`, `sw.js` | L | — | D60 |
| V5-19 | **Çevrimdışı kapsam:** `sw.js` önbellek sürümleme, güncelleme bildirimi | Yeni sürüm gelince oyuncuya bildirim | `sw.js` | S | — | PWA |
| V5-20 | **Ses yükleme bütçesi:** tembel yükleme, ilk açılış süresi (TTI) ölçümü | İlk açılışta ses gecikmesi hedefi tutar | `01_util.js`, `99v_vol10.js` | M | V1-01 | HANDOFF §8 |
