# V8 · Baştan sona 20 kritik geliştirme (2026-12-12 denetimi)

**Neden:** Kod, plan ve otomatik raporlar (`docs/oto/WRAP_MAP.md`, `HOOKS.md`, `XTICK_AUDIT.md`, `docs/PLAN.md`) okunarak çıkan 20 büyük eksik. Emre sırayla yapılmasını istedi; her madde bitince ayrı commit + dal push.

**Eski maddelerle ilişki:** V8 eski maddeleri kopyalamaz, onları üst başlıkta toplar. Bir V8 maddesi eski bir kodu "içerir" diyorsa o eski kod da aynı işle kapanabilir; eski koda ayrıca dokunan ajan önce V8 notuna (`docs/plan/not/V8-xx.md`) bakar.

**ChatGPT / Codex / Gemini için kurallar (notlar karışmasın, çakışma olmasın):**
1. Her V8 maddesinin çalışma notu **yalnız kendi dosyasında**: `docs/plan/not/V8-xx.md` (ne yapıldı, nasıl denenir, kalan, tuzaklar). Ortak özet dosyası yok; başka maddenin notuna ekleme yapma. `docs/plan/bitti/V8-xx.md` (`plan.py bitir`) yalnız main'e birleştirme doğrulandıktan sonra, tek yayıncı tarafından yazılır.
2. Yazmadan önce `python3 tools/agent.py al V8-xx --ajan codex --yol YOL` (en çok 8 yol). Okuma kilitsizdir. `agent.py durum` dolu bir alan gösteriyorsa o dosyaya dokunma: yeni modülde sarmala (`src/js/x/<NN>_<ad>.js`, `plan.py sonek`).
3. V8 işleri mümkün olduğunca **yeni dosyada** yapılır (yeni `x/` modülü, yeni `tools/*.py`, yeni `src/css/<NN>_*.css`); mevcut büyük dosyalar yalnız zorunluysa ve kilitle.
4. "Bu oturumda yapılan" ile "kalan" ayrımı `not/` dosyasında açık yazılır. Kalan kısım için madde **yeniden açılmaz**; kalan iş yeni bir V8 alt kodu (`V8-21`…) olarak bu tabloya eklenir.
5. Cihazda ölçülmeyen hiçbir şey "ölçüldü" yazılmaz.

**Boy:** S ≈ birkaç saat · M ≈ yarım gün · L ≈ 1–2 gün · XL ≈ birçok oturum.

| Kod | Madde | Kabul ölçütü | Alan | Boy | Bağ | Kaynak |
|---|---|---|---|---|---|---|
| V8-01 | **Gerçek cihazda ölçüm döngüsü:** sabit ölçüm rotası (kale → zindan → savaş), kare süresi p50/p95/p99, uzun kare sayısı, cihazlar arası karşılaştırma | Oyunda tek düğmeyle rota koşulur, dosya iner; `olcum.py` iki cihaz/sürüm dosyasını yan yana karşılaştırır. İçerir: V1-01 (cihazda koşmak Emre'de) | `src/js/x/` yeni modül · `tools/olcum.py` | M | — | denetim #1 |
| V8-02 | **Sarmalayıcı zinciri → öncelikli kanca kaydı:** `ON.add` önceliği, sıcak fonksiyonların (`killEnemy` 82, `dealHit` 62…) sarmalayıcılarının göç listesi | `ON.add(ad,fn,öncelik)` dosya adından bağımsız sıra; `tools/kanca_gocu.py` göçe uygun sarmalayıcıları listeler; yeni kod sarmalayıcı değil `ON` kullanır. İçerir: V5-05 | `src/js/x/` yeni modül · `tools/kanca_gocu.py` | L | — | denetim #2 |
| V8-03 | **Hasar hattı tek kaynak ve doğru DPS:** gerçek verilen hasardan ölçülen DPS, hasar katmanı dökümü (hangi modül ne kattı) | Karakter panelinde son 10 sn gerçek DPS; geliştirici dökümü `dealHit` katmanlarının çarpanını listeler | `src/js/x/` yeni modül | L | V8-02 | denetim #3 |
| V8-04 | **Oynanış regresyon testi ve kayıt güvenliği:** sabit tohumlu senaryo; kayıtta sağlama toplamı + 3 yedek | `tools/senaryo.py` savaş/ganimet/kat geçişini koşar, sapmada kırmızı; bozuk kayıt yüklenmez, yedekten önerilir. İçerir: V5-02, V5-03, V5-04 | `tools/senaryo.py` · `src/js/x/` yeni modül | L | — | denetim #4 |
| V8-05 | **Beden/animasyon: kukla hissinin kökü:** yerinde dönme, duruştan kalkış/koşudan durma geçişleri, sınıfa göre ağırlık | Ani yön değişiminde gövde ayak kaymadan döner; `hareket_kalite.py` kapıları geçer. İlişkili: V1-02, V1-03, V7-11 | `src/js/x/` yeni modül | XL | — | denetim #5 |
| V8-06 | **Dövüş hissi ve ortak uyarı dili:** düşman saldırı uyarısı renk/şekil sözlüğü (kaçılabilir, alandan çık, kalkılabilir), vuruş donması/kamera/ses aynı karede | Tüm düşman uyarıları tek sözlükten; ayarlardan kapatılabilir; ek çizim çağrısı ≤ 2. İlişkili: V2-16, V2-17 (sahipli; dosyalarına dokunma) | `src/js/x/` yeni modül · `src/css/` yeni | L | — | denetim #6 |
| V8-07 | **Düşman rolleri ve grup kompozisyonu:** 6 rol (tank, menzilli, çağırıcı, bozucu, kamikaze, sürü), grup kuralı | `enemy_audit.py --rol` rol dağılımı raporu; zindan grubu en az 2 farklı rol içerir | `tools/enemy_audit.py` · `src/js/x/` yeni modül | L | — | denetim #7 |
| V8-08 | **İn ya da dön döngüsünü keskinleştirme:** bir sonraki katın ödül çarpanı ve dönüş bedeli görünür, heybe gerilimi | HUD'da sade "derinlik çarpanı" ve dönüş maliyeti; Tek Can ödülü ayrı | `src/js/x/` yeni modül · `src/css/` yeni | M | — | denetim #8 |
| V8-09 | **250 katın ritmi:** dönüm katları (sabit karşılaşma), güvenli oda, mini patron ritmi | Her diyarda en az 1 dönüm katı ve 1 güvenli oda; `seeded()` ile deterministik (online aynı) | `src/js/x/` yeni modül | L | V8-04 | denetim #9 |
| V8-10 | **Ganimet filtresi ve ekonomi gideri:** nadirliğe göre gizle/vurgula/ses, kayıtlı kural; para gideri | Ayarlarda filtre; yerdeki etiket sayısı düşer; para giderleri raporu | `src/js/x/` yeni modül · `src/css/` yeni | M | — | denetim #10 |
| V8-11 | **Build denge simülasyonu:** sınıf × yükseliş için kat eğrisi boyunca DPS/EHP, sapanları işaretle | `tools/denge.py --sim` tablo + 2 sapma dışı işaretler | `tools/denge.py` | M | V8-03 | denetim #11 |
| V8-12 | **İlk 15 dakika:** oynayarak öğretme, açılır pencere sayısı ölçümü | `tools/ilk15.py` yeni karakterle ilk 2 katı koşar, açılan pencere/metin sayısını raporlar; hedef azalma. İlişkili: V7-30 (sahipli) | `tools/ilk15.py` · `src/js/x/` yeni modül | M | V8-04 | denetim #12 |
| V8-13 | **HUD yazım bütçesi:** hasar sayısı havuzu, değişmeyen DOM'a yazmama | `perf.py -v` DOM yazımı/sn ölçülü düşer. İçerir: V5-08. İlişkili: V7-29 (sahipli) | `src/js/x/` yeni modül | M | — | denetim #13 |
| V8-14 | **Dokunmatik/kumanda nişan modeli:** kilitli hedef halkası, hedef seçim kuralı görünür | Hedef değişimi görünür; Android dönme hatası (açık hata 11) için kanıt kaydı | `src/js/x/` yeni modül | M | — | denetim #14 |
| V8-15 | **Render performansı ve ilk açılış:** çizim çağrısı düşürme, sürüm güncelleme bildirimi | `perf.py --war` çizim çağrısı düşer; yeni sürümde oyuncuya bildirim. İçerir: V5-09, V5-10, V5-11, V5-19, V5-20 | `src/js/x/` yeni modül · `sw.js` | XL | V8-01 | denetim #15 |
| V8-16 | **Varlık hattı ve lisans temizliği:** her varlık kaynak/lisansla eşleşir, bütçe denetimi | `lisans.py` + `varlik_kapi.py` CI'da kırmızı/yeşil; lisansı bilinmeyenler listesi Emre'ye. İçerir: V5-12, V5-13 | `tools/` · `.github/workflows/` | M | — | denetim #16 |
| V8-17 | **Sanat yönetimi tutarlılığı:** biyom başına ışık seti/renk tablosu, malzeme aralık denetimi | `gorsel.py` malzeme aralığı raporu; sapan varlık listesi | `tools/` · `src/js/x/` yeni modül | L | V8-16 | denetim #17 |
| V8-18 | **Ses miksi:** aynı anda çalan vuruş sesi sınırı ve öncelik, diyalogda kısma | Eşzamanlı ses sınırı; diyalogda müzik/efekt kısılır. `01_util.js` sahipli olabilir: yeni modülde sarmala | `src/js/x/` yeni modül | M | — | denetim #18 |
| V8-19 | **Online sağlamlık önce, sosyal sonra:** kural testleri, kopma/yeniden bağlanma, liderlik doğrulaması | Firestore kural testi; V4-13…V4-20 bu madde bitmeden başlamaz. İçerir: V5-14 | `tools/` · `firestore.rules` · `src/js/x/` yeni modül | L | — | denetim #19 |
| V8-20 | **Kapsam disiplini (dikey dilim):** ilk 10 kat satılabilir kalite listesi; açık dünya (V4-01) kararı Emre'de | `docs/plan/` dikey dilim kabul listesi; karar Emre'ye sorulur, kendiliğinden dondurma yok | `docs/plan/` | S | — | denetim #20 |
