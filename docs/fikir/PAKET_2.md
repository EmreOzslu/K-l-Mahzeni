# Paket 2 · Arayüz cilası, zindan atmosferi ve içerik

> **Durum:** ⬜ başlanmadı · **Model:** Sonnet · **Çaba:** high · **Tahmini:** ≈650K token · **Görev sayısı:** 27
> **Kaynak:** eski R3 (21 görev) + eski R4'ten atmosfer/içerik kısmı (6 görev). Eski R4'ün sürü YZ, düşman materyali, sunak, olay, unique ve kırılabilir kısımları **Paket 1**'e geçti (`docs/PLAN.md` §2).
> **Örtüşme (3 Aralık):** C46 ölüm ekranı DI1 #44 ile, F15 kıyas oku ve toplu hurda DI1 #14 #20 ile, F20 kısa oturum hedefleri DI4/DI6 ile yapıldı (`docs/FIKIR_DI50.md` → Durum). Bunlar yeniden yazılmaz; yalnız eksik varsa tamamlanır.
> **Kapsam dışı:** Y1–Y4, Y6, Y9, F19 ve R1 işleri; Paket 1'in dövüş/düşman görevleri; ⏸ F8, F14, F17.

## 0 · Kurallar (değişmez)

- **60 FPS şiarı önce gelir.** Her iş `python3 tools/perf.py` kapısından geçmeden bitmiş sayılmaz. Bitirirken `tools/ship.sh "2: …" --perf --full`.
- **Yeni dinamik ışık yok.** Fener havuzu (F2) zemine eklenen additive `decal13` ve CSS radial-gradient ile yapılır.
- **Kare başına `new` ve DOM yazımı yok.** Partiküller sabit havuz. Pahalı her şey `fgApply` (`src/js/69_fps.js:13`) ile kademelenir; LOW'da sade.
- **Sarmala, üzerine yazma.** `{const _x=fn;fn=function(){…;return _x.apply(this,arguments)}}` kalıbı. Yeni global için benzersiz sonek; önce `python3 tools/kx.py g '\bAD\b'`.
- **Mevcut DOM'u yeniden yazma.** Panel dönüşümleri `renderPanel`/`setHTML` sarmalayıcılarıyla yapılır (K4 örneği: `99zzzzz_inv14` / `set15`).
- **`backdrop-filter` blur yalnız HIGH kalitede.**
- **Yalnız `src/`, `tools/`, `docs/`, `vendor/` düzenlenir.** `index.html` derleyici çıktısıdır; elle değişmez. Okurken `kx.py g/s/d` kullan, dev dosyaları düz okuma.
- **Ölçüm dürüstlüğü:** yazılım çizici yalnız göreli kapıdır. Gerçek cihaz ölçümü yoksa "60 FPS" denmez, "gerçek cihazda ölçülmedi" yazılır.
- **Commit:** yalnız `tools/ship.sh` ile, Türkçe mesaj. Her iş bitince `docs/PLAN.md` ve bu dosyadaki satır ✅ yapılır.

## 1 · Uygulama sırası

Sıra bağımlılığa göre. Arayüz işleri birbirinin üstüne oturur; atmosfer ve içerik ondan sonra gelir.

| Adım | Görevler | Neden bu sırada |
|---|---|---|
| A | **Y11** z-index ölçeği | Panel ve HUD katmanları buna dayanır. Önce bu olmadan panel kabuğu katman çakışması yaşar. |
| B | **E8** ortak panel kabuğu | P1, P12, P15, P6, P8, P9, P10 hepsi bu kabuğu kullanır. |
| C | **Y7** yazı sistemi + karakter yaratma | Kabuk yazı ölçeğini kullanır; font önce gelirse kabuk iki kez ayarlanır. |
| D | **P1, P12, P15** kapat davranışı, mobil boyut, kumanda ipucu | Kabuğun davranış katmanı. |
| E | **P6, P8, P9, P10** eşya ipucu, beceri paneli, kodeks, bildirim | Panel içerikleri. |
| F | **E5, E9, I13, I19, I29, I96** tekrarlar, kale etiketleri, ikonlar, bildirim susturma | Kalan arayüz işleri. |
| G | **Y5, F12, F15, F20** para açıklamaları, pasif ağaç kimliği, kıyas/hurda, oturum hedefleri | Arayüz ve veri bağlantıları. |
| H | **B28** İngilizce `say()` sözlüğü | Metinler en sonda sabitlenir. |
| I | **F1, F2, F4** void masking, fener havuzu, Kül biyomu pilotu | Atmosfer; dünya kurulumuna dokunur. |
| J | **C39, B25** fx çekirdekleri, düşman doku UV'si | Görsel doğrulama ve düzeltme. |
| K | **C46** ölüm nedeni ekranı | Arayüz içeriği; hem veri hem panel kabuğuna bağlı, en sonda. |

Her adımdan sonra `python3 tools/perf.py` çalıştır. Bir adım FPS kapısını geçmezse sonraki adıma geçme.

## 2 · Görev detayları

Her görevde: **ne**, **nasıl** (ilk bakılacak yer; kod gerçeği farklıysa kod kazanır), **kabul**.

### 2.1 Arayüz temeli

#### Y11 · z-index ölçeği
- **Sorun:** Katman sayıları dağınık; panel açıkken HUD düğmeleri görünebiliyor.
- **Nasıl:** Tek global ölçek: 1–9 sahne · 10–29 HUD · 30–39 ipucu · 40–59 panel · 60–89 sistem · 90+ sinematik. `body.panel-open` tek otorite olur. İlk bakılacak yer: `src/js/31_padnav.js` (zIndex kullanımı), `docs/oto/CSS_AUDIT.md`, `tools/css_audit.py`.
- **Kabul:** Panel açıkken hiçbir HUD düğmesi görünmez ve tıklanmaz.

#### E8 · Ortak panel kabuğu
- **Sorun:** Paneller özensiz, her biri kendi kabuğunu üretiyor.
- **Nasıl:** Yarı saydam koyu cam (blur yalnız HIGH), ince altın kenar, başlık solda, kapat sağda. Mobilde alttan açılan sayfa (%85 yükseklik); masaüstünde ortada en çok 960 px. Tüm `openPanel` ve `modal` çağrıları bu kabuğu kullanır. İlk bakılacak yer: `src/js/09_ui.js:19` (openPanel), `:22` (renderPanel), `:163` (setHTML), `src/js/16_fun.js:6` (modal).
- **Kabul:** Tüm paneller aynı aileden; yatay ve dikey mobilde kaymıyor.

#### Y7 · Yazı sistemi ve karakter yaratma
- **Sorun:** Fontlar özensiz; karakter yaratma ekranı sönük.
- **Nasıl:**
  - Yazı: başlık Cinzel, gövde tek okunur serif veya sans çifti, 4 boy ölçeği, satır yüksekliği. Tüm panellere uygulanır.
  - Karakter yaratma (Diablo IV tarzı): tam ekran karanlık sahne; ortada büyük karakter önizlemesi (yavaş döner, sınıf duruşunda); solda dikey sınıf listesi (amblem + ad); sağda sınıf açıklaması ve oyun tarzı yıldızları; altta ad alanı ve "Başla". Sınıf değişince ışık ve renk geçişi.
  - Akış: `#bNew → #cName → #cGo` (test için aynı yol kullanılır).
  - Önizleme için `tools/pose.py <sınıf> --dun` ile sınıf duruşları kontrol edilir (duruş değişikliği Paket 1'de; burada yalnız gösterim).
- **Kabul:** Ekran sinematik; yazılar düzenli; sınıf geçişi takılmadan çalışır.

### 2.2 Panel davranışı

#### P1 · Tek tip "kapat"
- **Nasıl:** Esc, kumanda B, panel dışına dokunma ve sağ üst ✕ aynı işi yapar. İkinci "Kapat" yazılı düğmeler kaldırılır.
- **Kabul:** Dört yoldan da aynı panel kapanır.

#### P12 · Mobil panel düğmeleri
- **Nasıl:** Düğmeler en az 44 px; iki sütun yerine tek sütun liste.
- **Kabul:** Dokunma hedefleri 44 px altına düşmez.

#### P15 · Ortak gezinti
- **Nasıl:** Arama, geri ve kapat her panelde aynı yerde. Kumandada L1/R1 sekme, X eylem, B geri. Ekranın altında ipucu çubuğu.
- **Kabul:** Kumandayla her panel gezilebilir; ipucu çubuğu görünür.

### 2.3 Panel içerikleri

#### P6 · Eşya ipucu karşılaştırması
- **Nasıl:** Ipucu sağda sabit kart. Karşılaştırma tek satır renkli fark (ör. "+%12 hasar ▲", "−40 can ▼"). Uzun özellik listesi katlanır.
- **Kabul:** Karşılaştırma tek bakışta okunur.

#### P8 · Beceri paneli
- **Nasıl:** Yalnız seçili yuvanın uygun becerileri gösterilir. Kilitliler soluk ve alt satırda.
- **Kabul:** Yanlış yuvaya uygun olmayan beceri listelenmez.

#### P9 · Kodeks sekmeleri
- **Nasıl:** 12+ sekme 4 ana başlığa iner: Rehber, Formüller, Bestiyer, Koleksiyon.
- **Kabul:** Eski her içerik yeni 4 başlıktan birinde bulunur; hiçbiri kaybolmaz.

#### P10 · Bildirim şeritleri
- **Nasıl:** `msgs`, `ntm10`, `ntc10`, `banner`, `bigMsg` iki katmana iner: üst orta önemli, sol alt akış. Aynı anda en çok 3 satır. Kullanım yerleri `banner(`, `msg(`, `say(` aramasıyla bulunur.
- **Kabul:** Ekranda aynı anda 3'ten fazla bildirim satırı yok.

### 2.4 Tekrarlar ve kullanılabilirlik

#### E5 · Aynı işi yapan iki şey
- **Nasıl:**
  - Ekran sarsıntısı 3 yerde (`09_ui` açık/kapalı, `18_km2` kapalı/az/normal, `56_flow` 0/.5/1). Tek ayar bırakılır; `56_flow` kalır.
  - Ganimet filtresi / ganimet profili / hazır profil → tek "Ganimet filtresi".
  - Renk körlüğü tek yerde (zaten tek).
  - Klasik can çubuğu + küreler + dikey ince şerit → düzen başına tek gösterim.
  - Sürüm rozeti + `#info` → tek.
  - Kural: her ayar tek tanımlı (`grep` ile doğrula).
- **Kabul:** Her ayar yalnız bir yerde; eski kayıtlı ayar değerleri bozulmadan okunur.

#### E9 · Kale etiketleri
- **Nasıl:** Yalnız yakındaki (6 birim) NPC'lerde tam etiket; uzaktakiler küçük ikon (⚒ demirci, ⚗ simya, ✦ görev). Görevi olan NPC'de `!` / `?` öne çıkar. İlk bakılacak yer: `src/js/98_town10.js`, `src/js/45_town3.js`.
- **Kabul:** Kalede üst üste binen etiket yok.

#### I13 · Basılı tutunca ayrıntı
- **Nasıl:** Tüm ikonlarda basılı tutunca ayrıntı baloncuğu (K4 envanterine bağlı).
- **Kabul:** Dokunmatik ve fare ile çalışır; tıkla-bırak eylemini bozmaz.

#### I19 · Çöp önerisi
- **Nasıl:** Açıkça daha kötü eşyaya çöp işareti (K4 karşılaştırma mantığı).
- **Kabul:** Yanlış işaret yok; eşdeğer eşyada işaret çıkmaz.

#### I29 · Hızlı "Onar ve Sat"
- **Nasıl:** Tek düğme; mevcut onar ve sat akışını birleştirir.
- **Kabul:** Tek tıkla iki işlem; geri alma yok, onay penceresi var.

#### I96 · Bildirim susturma
- **Nasıl:** Önemli olmayan bildirimleri oyuncu sustursun (K6 ayar alanı, `PERSIST`).
- **Kabul:** Susturulan tür kayıt sonrası da susturulu kalır.

### 2.5 Veri ve bilgi

#### Y5 · Para eşyası açıklamaları
- **Sorun:** Orb, Kaos, İlahi, Vaal gibi eşyaların ne işe yaradığı belli değil.
- **Nasıl:** Simgeye gelince (hover, uzun bas, kumanda odağı) tek satır: ne yapar + nereye uygulanır. Örnek: "Kaos Küresi · nadir eşyanın tüm özelliklerini yeniden atar." Veri `CURR[k].d` (`src/js/02_data.js:33`); eksikse yazılır.
- **Kabul:** Her para birimi tek bakışta anlaşılır; boş açıklama kalmaz.

#### F12 · Pasif ağaç görsel kimlik
- **Nasıl:** Önce dal tema renkleri ve keystone çerçevesi (ucuz). İkonlar tek atlas dokusunda, sonra. Pasif ağacın DOM mi canvas mı olduğu kodda kontrol edilir.
- **Kabul:** Keystone ayırt edilir; ağaç açılışında kare süresi düşmez.

#### F15 · Tek bakışta kıyas ve toplu hurda
- **Nasıl:** Mevcut K4 ikon çubuğu ve 5 sn geri al üzerine: hücrede yeşil/kırmızı ok tutarlılığı; toplu hurdada sayı önizlemesi.
- **Kabul:** Toplu işlem geri alınabilir; önizleme sayısı gerçek sayıyla eşleşir.

#### F20 · 5 dakikalık oturum hedefleri
- **Nasıl:** Ana ekranda ve kalede tek kart: günlük mühür, haftanın patronu, S1 sezon adımı, hızlı mahzen. Kod kaynakları doğrulandı: haftanın patronu `end12`, günlük mühür `61_v15` (dly5), S1 `50_season.js`.
- **Kabul:** Üç hedef tek bakışta görünür; hedef tamamlanınca kart güncellenir.

### 2.6 Dil

#### B28 · İngilizce diyaloglar
- **Nasıl:** `src/js/99zzz_i18n12.js` içindeki `EN12D.say` sözlüğüne prolog ve 6 görev veren diyaloğu eklenir (~40 satır). Kaynaklar: `i18n12`, `98_town10`, `content12`. `python3 tools/i18n_audit.py` çıktısı sıfıra yaklaştırılır.
- **Kabul:** Prolog İngilizce açılır; i18n denetimi yalnız bilinen istisnaları gösterir.

### 2.7 Atmosfer (eski R4'ten)

#### F1 · Void masking
- **Karar:** ✅. Harita kenarında uçurum, kalın parapet ve kenar sisi.
- **Nasıl:** Uçurum ve parapet tek seferlik statik mesh. Kenar sisi yumuşak sprite veya gradyan; hacimsel sis yok. Dünya kurulumu: `src/js/25_world.js`, `src/js/43_world2.js` (ilk bakılacak yer).
- **Kabul:** "Havada kutu" hissi gider; `perf.py` kapısı geçer.

#### F2 · Fener havuzu ve vinyet
- **Karar:** ✏️ (dinamik ışık yok).
- **Nasıl:** Oyuncuyla taşınan additive zemin lekesi (`decal13`, `src/js/99zzz_fx13.js:20`). Köşelerde CSS radial-gradient vinyet (GPU post-process değil). LOW'da havuz sadeleşir.
- **Kabul:** Görsel fark var; kare süresi değişmez.

#### F4 · Biyom canlılığı (yalnız Kül pilotu)
- **Karar:** ✏️.
- **Nasıl:** Sabit havuzlu kor partikülü (sahne başına üst sınır, LOW'da yarısı), sancak ve zincir için sinüs salınımı (fizik yok). Biyom tanımları `src/js/75_biomes.js`.
- **Kabul:** Yalnız Kül biyomunda; ölçüm geçmeden diğer biyomlara yayılmaz.

### 2.8 Efekt, doku ve ölüm ekranı

#### C39 · Mermi çekirdekleri
- **Nasıl:** Ateş, buz ve şimşek mermi çekirdekleri (`fx13`) oyun içinde doğrulanır. Patlama küreleriyle çakışıyorsa küre opaklığı düşürülür.
- **Kabul:** Çekirdekler her üçünde de görünür; patlama çakışmıyor.

#### B25 · Düşman gövdesinde UV 0
- **Sorun:** `99zzz_tex13.js` düşman gövde dokusu birleşik (merged) iskelette bazı parçalarda UV 0 → düz renk.
- **Nasıl:** `mergeGeos6` (`src/js/76_r1.js:4`) UV'yi taşıyor. UV'siz parçalar bulunur, onlara kutu-UV üretilir.
- **Kabul:** Düşman gövdesinde doku her parçada görünür.

#### C46 · Ölüm nedeni ekranı
- **Nasıl:** Ölüm ekranına son 5 sn hasar kaynakları grafiği ve tek satır öneri. Veri `55_qol` sarmalayıcısından alınır.
- **Kabul:** Ekran bilgilendirici; grafik panel kabuğu (E8) üzerinde çalışır.

## 3 · Doğrulama

- **Her adımdan sonra:** `python3 tools/perf.py` (FPS kapısı).
- **Panel işlerinde:** her paneli yatay ve dikey mobilde ekran görüntüsüyle kontrol et; üst üste binme 0. Ekran görüntüsü ölçeği 2 (kişinin göreceği görüntü) veya yalnız kendin bakacaksan 1.
- **Bitişte:** `tools/ship.sh "2: …" --perf --full`; `tools/qa.py` özetini oku.
- **Doğrulanmayacaklar açıkça yazılır:** gerçek iPad ve Android ölçümü, Safari'de yazı görünümü, kumanda ile gezinme (gerçek kumandada).

## 4 · Açık sorular (Emre)

1. Karakter yaratma ekranında sınıf önizlemesi hangi kamera açısıyla? Öneri: önce tek açı, sonra animasyon.
2. Fener havuzunun gücü (F2): öneri, LOW'da tamamen kapalı; onay gerekir.
3. Kül pilotu (F4) yeterli mi, yoksa diğer biyomlara da ilk pakette mi?
4. B28 için hedef: yalnız prolog ve görev diyalogları mı, yoksa tüm `say()` çağrıları mı?

Bu soruların cevabı beklenmeden ilgili görev yapılmaz; kalan görevler devam eder.

## 5 · Bitiş kriterleri

- [ ] 27 görevin tamamı ✅ (kısmi ise açıkça "⏸ neden" yazılır).
- [ ] Her adımda `perf.py` geçti; son commit `--perf --full` ile geçti.
- [ ] `docs/PLAN.md` §2'de Paket 2 satırı ✅, kalan işler listelendi.
- [ ] Kısa Türkçe özet: ne yapıldı, neyin gerçek cihazda ölçülmediği, commit kimliği.
