# Stüdyo birimleri · 8 alan, 3 uzman ajan

| Alan | Kim yürütür |
|---|---|
| 1 Çekirdek ve performans · 8 QA ve yayın | `teknik` ajanı (`.claude/agents/teknik.md`) |
| 3 Dünya · 5 Görsel ve karakter · 6 Ses | `gorsel` ajanı |
| 7 Mobil, HUD ve araçlar | `arayuz` ajanı |
| 2 Dövüş ve ilerleme · 4 Anlatı | ana oturum |

Ekip düzeni: `docs/AGENT_QUICK.md` §5. Bir iş gelince önce **hangi birimin** olduğunu bul, o birimin alanında ve kurallarıyla çalış; alan dışına çıkan değişikliği "devir" satırındaki birime bırak (aynı oturum ikisini de yapabilir, ama kabul ölçütleri ayrı ayrı sağlanır).
Ortak akış her birimde aynıdır: `tools/sync.sh` → `plan.py al` → kodla → birim kapıları → `tools/ship.sh "…" --perf` → `plan.py bitir`. Toplu denetim: `python3 tools/studyo.py` (her birimin kapısını sırayla çalıştırır, özet `docs/oto/STUDYO.md`).

## Kırmızı çizgiler (bütün birimler; esnetilmez)
1. **60 FPS.** Kapı `tools/perf.py`. Yeni dinamik ışık yok; kare başına `new`/DOM yazımı yok; `setInterval`/`addEventListener`/`requestAnimationFrame` açan her kod kapanışını da yazar (sızıntı yok). Yarı saydam + `DoubleSide` yok. Gerçek cihaz ölçümü olmadan "60 FPS" denmez.
2. **Sanat dili** (koyu, eskimiş, ölçülü):
   - kül/is `#0E0E10 #18181B #27272A #A1A1AA`
   - koyu kahve/toprak `#1C1613 #2C221E #4A3B32`
   - eskimiş pirinç/altın `#8C734B #B89B6A #D4BA8A`
   - kontrollü koyu turkuaz `#1E4E52 #2A6F75 #4A9BA1`
   - köz/tehlike `#7F2923 #A8382F`
   - Var olan `#ffe0a8 #c8b090 #7fe0ff` bu paletin açık uçlarıdır; yeni işte paletten seç.
3. **Yazı.** Başlıkta Cinzel; sayı/HUD/açıklamada Inter (`font-variant-numeric: tabular-nums`). Font ön ayarları hedefi (Kadim Yazıt, Karanlık Parşömen, Kül Kronikleri, Saf Okunurluk) henüz yok → birim 5 + 7.
4. **Emoji yok.** Arayüzde emoji görünmez. `44_icons.js` (`kgFix`, `KGMAP`) metindeki emojiyi çalışırken SVG glife çevirir. Yeni metne emoji yazma; gerekiyorsa sade metin ya da `kgSvg` glifi kullan. Ağdan kaçan emoji `tools/studyo.py` "emoji" satırında çıkar.
5. **AI slop yok.** Cırtlak parıltı, dev yazı/efekt, bağlamsız obje (rastgele varil/sandık yığını, pembe/neon renk) eklenmez. Efekt dar ve kısa; etkileşimli obje/önemli NPC'de yalnız hafif, nefes alan altın-bakır kabuk.
6. **Ekonomi ve eğri.** Ağır emek, cimri düşüş (`x/47_cimri`, `x/66_ganimet`), zorlanma → rahatlama → yeniden zorlanma; "OP" kırılım yalnız gerçek oyun sonunda (`x/36_denge`).
7. **Dünya bilgisi.** 37 kat anlatısı, Sigvald'ın izi (`x/63_inis`; "37. Singvar" anlatısı bu iz üzerine kurulur), gri Konsey ve Kapakçılar. Kişi adları `docs/fikir/ISIMLER.md` (`tools/isim.py --denetle`). Kısa, duruma duyarlı NPC sözü (`x/28_soz`, `x/74_rivayet`).
8. **Yayın.** iPad + GitHub iş akışı; Google Play (ücretli tek seferlik yayın, kapalı testte 12 test edici / 14 gün, içerik derecelendirme, veri güvenliği formu).
9. **Düzen.** Yeni modül `src/js/x/NN_ad.js` (`plan.py sonek`), yeni stil `src/css/NN_ad.css`, `99zzzz…` dosyası açılmaz, `style.css`'e ekleme yapılmaz, `index.html` elle düzenlenmez. Yapılacaklar yalnız `docs/plan/`.

## 1 · Çekirdek mimari ve performans
- **Alan:** `03_engine` (render/kamera), `69_fps` (`fgApply`), `70_perf`, `x/64_hz`, `x/70_kutu`, `x/71_suru`, `x/31_net`, `99zzzzzz_on.js` (ON olayları), `tools/build.py`, `perf.py`, `xtick_audit.py`, `sync.sh`, `ship.sh`.
- **İş:** modül sırası ve sarmalama zinciri, kare bütçesi, zamanlayıcı/dinleyici/ses temizliği, çakışan kuralların budanması, günlük ödül ve medya oturumu hijyeni (`99zzzzzz_fix16.js`).
- **Kapı:** `perf.py` ✔, `xtick_audit.py` puanı yeni kancada ≤ 6, `build.py --check` ✔.
- **Devir:** görsel bütçe aşımı → 5; HUD DOM yazımı → 7.
- **Tamamlandı:** kapı geçti; önce/sonra sayıları commit mesajında; cihazda ölçülmediyse yazıldı.

## 2 · Dövüş, beceri ve ilerleme
- **Alan:** `07_combat`, `07b_skills`, `65_combat2`, `x/62_dovus` (kusursuz kaçış, kırılma), `99zzzzzz_r2.js`, `99zzzzzz_dov16.js` (sürü, sunak, unique), `x/40_dyz` (düşman YZ), `x/42_yuks` (yükseliş), `x/36_denge`, `x/44_akis`, `x/47_cimri`, `x/66_ganimet`, `tools/denge.py`.
- **İş:** kur → patlat (setup → payoff) beceri düğümleri, kombo/takla iptali, taş kenarında takılma/kayma, ekonomi ve güç eğrisi. "Kül İvmesi" henüz yok (plan maddesi açılmalı).
- **Kapı:** `denge.py` 0 aykırı, `qa.py` ✔, `perf.py --war` ✔.
- **Devir:** animasyon/duruş → 5; ses vuruş hizası → 6; düşman yerleşimi → 3.
- **Tamamlandı:** denge ölçümü önce/sonra; zorlanma eğrisi bozulmadı (1–37. kat TTK tablosu).

## 3 · Dünya, kale ve mahzen
- **Alan:** `06_world` (kale/zindan üretimi), `98_town10`, `99y_nav11`, `x/35_town`, `x/29_halk`, `x/46_genis`, `x/65_arazi`, `x/43_bolum`, `x/63_inis` (37. kat kampı, 38. kat geçişi), `75_biomes`, `x/72_varlik` (dekor yerleşimi).
- **İş:** meydan ve bina oranları, kuyu ve nefes alan ışık (yeni ışık değil, var olanın yoğunluğu), Konsey/Kapakçılar yerleşimi, belirgin kapılar, çevre etkileşimleri, dinlenme noktası.
- **Kapı:** `perf.py` (kale ≤ 500, zindan ≤ 260 çizim), `gorsel.py`, determinizm (`seeded`).
- **Devir:** anlatı metni → 4; yeni model/doku → 5.
- **Tamamlandı:** kale + zindan ekran görüntüsü önce/sonra; sıkışma yok (`qa.py`).

## 4 · Anlatı, gruplar ve Sigvald
- **Alan:** `x/28_soz` + `x/74_soz_*` (halk sohbetleri), `x/74_rivayet` + `x/74_rv_*` (çelişen anlatımlar), `x/63_inis` (iniş sözleşmesi: Serbest / Konsey senedi / Kapakçı mührü), `x/41_thyra` (rehber sesi), `docs/fikir/HIKAYE_KUYU.md`, `docs/fikir/ISIMLER.md`.
- **İş:** gri Konsey ve Kapakçılar, 37. kat anlatısı, iki gri kararın (Yükü Devralmak / Zinciri Çözmek) kazanç-bedel dengesi; karar sistemi henüz yok (plan maddesi açılmalı); derinlik/itibar/karar duyarlı tek cümlelik NPC sözleri.
- **Kapı:** `isim.py --denetle` ✔, `i18n_audit.py` (yeni metin sözlükte), metin tek cümle.
- **Devir:** sahne yerleşimi → 3; arayüz kutusu → 7.
- **Tamamlandı:** her yeni söz bir koşula bağlı (derinlik/itibar/karar); iyi-kötü değil, iki tarafın da bedeli var.

## 5 · Görsel, 3B ve karakter işçiliği
- **Alan:** `04_rig`, `23_hero`, `91_rig10`, `93_anim10`, `94_grip10`, `99zzzzz_grip15`, `x/35_anim`, `x/35_gear`, `x/36_zirh`, `x/37_imza`, `x/38_suslem`, `x/34_v1` (yaratma vitrini), `x/28_kayd` (mobil karakter yaratma), `17_gfx`, `99zzz_tex12/13`, `44_icons` (glifler), `x/73_atolye` (Varlık Atölyesi), `src/css/`.
- **İş:** palet ve yazı, emoji/slop tasfiyesi, kabuk parıltısı, doğal duruş/IK, sınıf seçimi, düşman ve patron silueti, envanter vitrini. Font ön ayarları henüz yok.
- **Kapı:** `gorsel.py` farkı bilinçli, `pose.py` yakın çekim, çokgen < 1500 (küçük prop), `perf.py`.
- **Devir:** her görsel efektin sesi → 6; HUD yerleşimi → 7.
- **Tamamlandı:** önce/sonra görüntü; yeni emoji 0; palet dışı renk gerekçeli.

## 6 · Ses ve dokunsal geri bildirim
- **Alan:** `35_sfxhooks`, `99zzz_snd12`, `99p_sfx10`, `59_music` / `59b_bossmusic` (gömülü; okunmaz), `76_r1` (müzik), `x/41_thyra`, `11_pad` (`rumble`).
- **İş:** düğme/seçim/kart/demirci/adım/yay/darbe/portal sesleri görselle aynı karede; polifoni tavanı ve ses başına bekleme (aynı ses üst üste binmez); titreşim ölçülü.
- **Kapı:** aynı sesin tekrar aralığı ≥ 50 ms (`sfx` içindeki `AU.last`), eşzamanlı ses tavanı aşılmaz; `perf.py`.
- **Devir:** görsel karşılık → 5.
- **Tamamlandı:** ses listesi ve tetikleyici satırı; sessiz modda çalışır.

## 7 · Mobil, HUD ve stüdyo araçları
- **Alan:** `09_ui` (panel), `10_main` (girdi), `79_input`, `80_mobile`, `11_pad`, `31_padnav`, `x/32_kumanda`, `x/33_ayar`, `x/60_ilk` (ilk 15 dk, tek kart kuralı), `x/61_defter`, `x/67_okunur`, `x/68_katman`, `x/69_erisim`, `99zzzzzzzzzzz_cnt25` (İlk adımlar kartı), `x/96_rehber` (Hızlı Rehber), `x/98_mobilyay` (mobil tuş yelpazesi, %75 metin, her yerde Cinzel), `99zzz_i18n12` (TR/EN), `x/73_atolye` + `x/95_studyo` + `editor/` (geliştirici stüdyosu), `tools/hud.py`, `tik.py`, `gorsel.py`.
- **İş:** iPad/Android dokunma, sürüklenebilir savaş tuşları, alt konuşma paneli, giriş ekranları, ayarlar ve ✕, sinematik atlama, kodeks/bestiyer/koleksiyon panelleri.
- **Kapı:** `hud.py` kalıcı çakışma 0, `tik.py` kapanan tuş 0, dokunma hedefi ≥ 44 px.
- **Devir:** metin içeriği → 4; perf → 1.
- **Tamamlandı:** 7 ekran boyutunda çakışma 0; kumandayla gezilebilir.

## 8 · QA, oyun testi ve mağaza yayını
- **Alan:** `tools/qa.py`, `tools/play.py`, `tools/perf.py`, `.github/workflows/check.yml`, `.github/workflows/android.yml`, `android/` (Gradle, imza), `docs/olcum/` (cihaz ölçümleri), `27_v103.js` (`KMVER`).
- **İş:** sıkışma/clipping/geçiş/ödül senaryoları, sürüm disiplini (`versionCode` = GitHub çalıştırma numarası, tekrar düşmez), Play Console kapalı test (12 test edici, 14 gün), içerik derecelendirme ve veri güvenliği beyanı (Firebase hesabı kullanılıyorsa e-posta + kayıt verisi beyan edilir).
- **Kapı:** `qa.py --full` ✔, CI yeşil, imzalı AAB üretildi.
- **Açık engeller (2026-12-07 denetimi):** `targetSdk 34` Play'in güncel hedef SDK şartının altında, yükseltilip WebView kenardan kenara davranışı cihazda denenmeli. İmza anahtarı taslak GitHub sürümünde, parola yedeği kodda: Play App Signing'e geçip yükleme anahtarını gizli değişkene taşımak Emre'nin kararı.
- **Tamamlandı:** test senaryosu çıktısı + sürüm notu + cihaz ölçümü (`tools/olcum.py`).

## Devir-teslim biçimi (birimden birime)
Commit mesajının sonuna tek satır: `Devir: <birim no> · <ne kaldı> · <dosya:satır>`. Bitmeyen iş `docs/plan/` maddesi olarak açılır; ikinci liste açılmaz.
