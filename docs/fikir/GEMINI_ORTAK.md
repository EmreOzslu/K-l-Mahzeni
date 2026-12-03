# GEMINI ORTAK · ikinci yapay zekâyla iş bölümü ve devir kuralları

Amaç: Emre bu projede Claude (bu oturum) ile birlikte Gemini'yi de kullanıyor. Bu belge iki şeyi tanımlar:
(1) Gemini'nin projeye hangi işlerde destek olabileceği, (2) Gemini'den gelen çıktının repoya nasıl girdiği.

**Not:** Gemini'nin güncel yetenek, kota ve kullanım şartları bu belgeyi yazarken doğrulanmadı. Her iş öncesi Emre'nin kullandığı sürümde kontrol edilmeli.

## 1 · Gemini'nin yapabilecekleri (öncelik sırasıyla)

### 1.1 Görsel üretim: doku ve sanat yönü  ⭐ en yüksek değer
- `docs/fikir/DOKU_PAKET.md` hazır prompt şablonunu içerir (renk, yükseklik, pürüzlülük için üç ayrı üretim).
- Gemini'nin görsel üretim özelliği bu iş için uygun. Dikişsizlik ve tutarlılık kontrolü bizde yapılır.
- Karakter, düşman ve bölge konsept çizimleri de aynı şekilde üretilebilir. Üretilen görsel doğrudan oyuna girmez; önce sanat yönü onayı gerekir.
- **Kural:** üretilen dosya `assets/` altına girmeden önce lisans/şart kontrolü yapılır (ticari kullanım, atıf).

### 1.2 Uzun bağlamla ikinci göz denetimi  ⭐
- Gemini çok uzun girdiyi tek seferde okuyabiliyorsa, kod dosyalarının tamamını değil ama ilgili modül gruplarını (örn. `src/js/99zzzzzz*` ve `99zzzzzzz*` katmanlarını) vererek şunları isteyebilirsin:
  - Aynı işi yapan iki farklı fonksiyon (kopya mantık).
  - Sarmalayıcı zincirinde üzerine yazma riski.
  - Global adların çakışması (sonek kuralı).
- Çıktı bir **bulgu listesi** olmalı: dosya, satır, sorun, önerilen düzeltme. Düzeltmeyi ben uygularım.

### 1.3 Kod incelemesi (ikinci görüş)
- Bir değişikliğin `git diff` çıktısını Gemini'ye verip hata ya da performans riski aratabilirsin.
- Gemini'nin önerisi **doğrulanmadan uygulanmaz**. `tools/ship.sh` ve `tools/perf.py` kapısı her zaman geçerli.

### 1.4 Türkçe ve İngilizce metin
- Görev metinleri, diyaloglar, eşya açıklamaları, İngilizce dil desteği (B28, `99zzz_i18n12`, `99zzzzz_en15`).
- Biçim: anahtar → Türkçe metin → İngilizce metin tablosu (CSV ya da JSON). Ben ilgili koda bağlarım.
- **Kural:** `{değişken}`, HTML etiketleri ve sayılar çevride bozulmamalı; kontrol edilir.

### 1.5 Araştırma (açık kaynak ve asset kaynakları)
- `docs/fikir/ARAC_KAYNAKLARI.md` ve Mixamo / Meshy gibi kaynakların lisans şartları.
- Gemini'nin verdiği bağlantılar ve lisans iddiaları **mutlaka kaynak sayfadan doğrulanır**. Model yanlış lisans bilgisi verebilir.

### 1.6 Oyun tasarımı ve dengeleme önerisi
- Madde listeleri (D4_POE2 G1–G40, C1–C10, DI50) için önceliklendirme, ya da bir özelliğin oyuncu tarafından nasıl algılanacağına dair eleştiri.
- Çıktı PLAN.md'ye değil `docs/fikir/` altında bir not olarak girer; PLAN'a madde olarak ancak Emre onaylarsa eklenir.

### 1.7 Test senaryosu ve hata raporu biçimi
- Emre'nin oyunda bulduğu sorunları standart biçime sokmak: adım, beklenen, görülen, cihaz, tarayıcı, DPR, ekran boyutu.
- Bu format `docs/PLAN.md` §3 "Açık hatalar" tablosuyla uyumlu olur.

### 1.8 Ses ve müzik (belirsiz)
- Gemini'nin doğrudan ses efekti ya da müzik üretip üretmediği doğrulanmadı. Ses için ayrı bir araç gerekebilir; `ARAC_KAYNAKLARI.md` içinde ses bölümüne bakılmalı.

## 2 · Gemini'nin yapamadıkları (bunları bana bırak)
- Repoya kod yazmak, commit ve push etmek, test ve derleme çalıştırmak.
- Oyunu çalıştırıp FPS ölçmek (bu gerçek cihazda Emre'nin işi, bkz. PLAN §0).
- Repodaki dosyaları doğrudan okumak. Bunun için dosyayı ya da ilgili bölümü Gemini'ye yapıştırman gerekir.

## 3 · Devir kuralları (Gemini → repo)

1. **Girdi:** Gemini'ye verilen her şey için kaynak yazılır (hangi dosya, hangi sürüm). Gizli bilgi girilmez: Firebase yapılandırması, API anahtarları, şifreler, Emre'nin e-postası ya da kişisel bilgi.
2. **Çıktı biçimi:** Gemini'den istenen çıktı her zaman bir **dosya ya da tablo** olsun; serbest sohbet metni değil. Örnek: "Yanıtı Markdown tablo olarak ver: dosya | satır | sorun | öneri".
3. **Kayıt:** Kabul edilen çıktı `docs/fikir/<konu>_GEMINI.md` ya da `assets/` altına girer. Kaynağı belirtilir: "Gemini, [tarih], [istek]".
4. **Doğrulama:** Ben her Gemini çıktısını kontrol ederim (dosya gerçekten var mı, satır doğru mu, lisans kaynak sayfada mı). Doğrulanamayan madde "doğrulanmadı" diye işaretlenir.
5. **Çakışma:** Aynı konuda iki yapay zekâ farklı öneri verirse, karar Emre'nindir. Ben iki önerinin farkını yazarım.
6. **Gerçek cihaz:** Gemini'nin önerdiği performans ya da görünüm iddiaları gerçek cihazda ölçülmedi ise öyle yazılır.

## 4 · Emre için hızlı kontrol listesi
- [ ] Gemini'ye giden dosya gizli bilgi içermiyor mu?
- [ ] Üretilen görsel/metinde kullanım şartı kontrol edildi mi?
- [ ] Gemini'nin çıktısı dosya ya da tablo olarak istendi mi?
- [ ] Çıktıyı bana geri getirirken hangi sürüm ve hangi dosya olduğu yazıldı mı?

## 5 · Emre'nin Gemini'ye verebileceği ilk üç iş (öneri)
1. **Doku stil denemesi:** `DOKU_PAKET.md` §2a şablonuyla 5 doku (`flr_stone_cut`, `wal_castle_block`, `met_rust_light`, `lea_brown_worn`, `fx_fire_flow`). Üç aşınma seviyesi. Sonuçlar `assets/tex/_deneme/` altına gelir, ben dikişsizliği kontrol ederim.
2. **Kod ikinci göz:** `src/js/99zzzzzz_r4b.js` dosyasını ve `tools/ship.sh` değişikliğini ver, "mantık hatası ve yan etki" bulgularını tablo olarak iste.
3. **Türkçe→İngilizce tablo:** `PLAN.md` §1 ve `docs/fikir/PAKET_2.md` §2.6 (dil bölümü), sonra sonucu bana ver.
