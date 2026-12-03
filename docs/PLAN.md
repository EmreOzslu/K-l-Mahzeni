# PLAN · tek sayfa (yaşayan plan; ≈1K token)

Projenin **tek plan kaynağı** bu sayfa. Her iş bitince buradaki satırı güncelle. Ayrıntılar yalnız gerektiğinde: görev metni `python3 tools/kx.py pk K7`, eski analizler `docs/arsiv/`.

## 0 · 🔴 KIRMIZI · EN ÖNCELİKLİ YAPILACAKLAR

**FPS sorunu (birincil):** Chrome'da kare hızı 15 FPS'e kadar düşüyor, sık FPS droplar oluyor. Kural: **oyun ne olursa olsun 60 FPS üstünde sabit kalacak.** Bu iş bitmeden K11 (Alfa 1.3) ve diğer yeni özellikler başlamaz; FPS düşüren hiçbir değişiklik commit edilmez.

**Neden şimdi:** `tools/perf.py` yazılım çizici kullanır, yalnızca göreli kıyas verir; gerçek FPS'i ölçmez. Gerçek ölçüm olmadan "düzeldi" denmez (`docs/AGENT_QUICK.md` kuralı).

**Adımlar (sırayla):**
1. **Gerçek ölçüm:** Chrome DevTools Performance (veya `chrome://tracing`) ile sorunlu sahneyi kaydet: kale, zindan, hangi bölge, hangi cihaz/tarayıcı sürümü, kalite ayarları (`TX12.q`, `FX13.max`, DPR). Kare başına süre dökümü: JS mi, çizim çağrısı mı, GC mi, DOM yazımı mı.
2. **Şüpheliler (kodla doğrula, varsayma):**
   - `XTICK` içinde her karede çalışan pahalı döngüler ve gereksiz tarama.
   - Kare başına `new`, büyük dizi veya materyal/doku oluşturma (önbelleksiz).
   - DOM'a her karede yazma (HUD, sayaç, ipucu).
   - Çok sayıda dinamik ışık, pahalı shader veya post-process; piksel başına doku okuma sayısı.
   - Kare süresini bozan ağ veya zamanlayıcı kaynaklı takılmalar (online).
   - Harita yükleme sırasında ana iş parçacığını uzun süre bloke eden kod.
3. **Düzeltme sırası:** kare süresinde en büyük payı alan kalemden başla. Her düzeltmeden sonra aynı sahnede tekrar ölç.
4. **Kalite kademeleri:** `fgApply` (`69_fps.js`) ile LOW kalitede 60 FPS hedefi sabit tutulur; MID ve yüksek kalitede görsel kayıp en aza indirilir.
5. **Kabul:** Chrome'da (gerçek cihaz) kale ve zindanda 60 FPS üstü, belirgin drop yok. Ölçüm tablosu (önce/sonra) bu bölüme yazılır.

**Durum (3 Aralık):** ⬜ başlanmadı. Not: DI1–DI6 bu kurala rağmen gönderildi; oyunda toplam **192** `XTICK.push` var, 15'i `99zzz_di15*` modüllerinden. Ölçümde ilk bakılacak yer bu kancalar (öneri C1: kanca başına süre ölçen profil modu).

**Sorumluluk:** Ölçümü Emre'nin cihazında yapılacak; ben kodu okuyup düzeltmeleri hazırlarım, ama gerçek FPS'i kendi ortamımda doğrulayamam. Doğrulanmadıysa commit mesajında açıkça "gerçek cihazda ölçülmedi" yazılır.

## 1 · Durum (3 Aralık 2026 · Alfa 1.2)
| Parça | Konu | Durum | Model · çaba |
|---|---|---|---|
| K1 | Temizlik + QA + küçük hatalar | ✅ | Haiku · low |
| K2 | Ayar tekrarları, pencereler, kumanda, etiketler | ✅ (kalanı R1 `aa5ea70` + Paket 2'ye taşındı) | Haiku · medium |
| K3 | Kalede yön bulma + NPC başlıkları | ✅ `1ded32c` | Sonnet · medium |
| K4 | Envanter + sekmeli ayarlar | ✅ `f2dcea5` `512095a` | Sonnet · high |
| K5 | Performans + denge doğrulama | 🟡 `55970e6` (depo sayfalama + pil ayarı; performans kalanı 🔴 FPS işinde) | Sonnet · medium |
| K6 | Bildirim/Kodeks/Beceri paneli + İngilizce | 🟡 `18577e3` (İngilizce sözlük; Kodex DI4/DI6'da `6d248e8` `2ce7582`; panel kalanı Paket 2'de) | Sonnet · medium |
| K7 | Silah tutuşu ve duruş | ✅ `7b4ac11` (3. tur; gerçek cihazda bakılmalı) | Opus · high |
| K8 | Kayıt/online sağlamlık + oynanış | ⬜ | Sonnet · high |
| K9 | Panel kabuğu + kod sağlığı + three.js | ⬜ (K4 ve K6'dan sonra) | Opus · high |
| K10 | Üs baskını, TURN, büyük dünya, iOS | ⬜ | Opus · xhigh |
| ⏸ | Art/doku (Emre bekletti) | ⏸ | Opus · high |

## 2 · Sıradaki: 3 paket (R1 + 2 yeni paket; 2026-12-03)
| Sıra | Paket | İçerik | Model · çaba | ~Token | Durum |
|---|---|---|---|---|---|
| 1 | **R1** Hata avı + Safari + kayıt | bekleyen hatalar 1–4, 6 + Safari müziği + kumanda geçişi (F19) + yedekler | Opus · high | 350K | ✅ aa5ea70 |
| 2 | **R2 = Paket 1 çekirdeği** Dövüş hissi | sınıf duruşları (8), 2H kalkan, mükemmel kaçınma (F7), 3 vuruş (F9), okunabilirlik (F10), imza ses (F18), takla, saldırı eğrileri | Opus · high | 400K | 🟡 `89db983` (gerçek cihazda ölçülmedi; yalnız savaş duruşu görsel doğrulandı) |
| 3 | **Paket 2** Arayüz, zindan atmosferi ve içerik → ayrıntı: `docs/PAKET_2.md` | Y5 Y7 E8 Y11 P1 P6 P8 P9 P10 P12 P15 E5 E9 I13 I19 I29 I96 F12 F15 F20 B28 + void masking (F1), fener havuzu (F2), Kül biyomu (F4), mermi çekirdekleri (C39), düşman UV (B25), ölüm ekranı (C46) | Sonnet · high | 650K | ⬜ (örtüşen: C46 ölüm ekranı ✅ DI1 #44; F15 kıyas/toplu hurda ✅ DI1 #14 #20; F20 kısa oturum ✅ DI4/DI6 — bunlar yeniden yapılmaz, yalnız eksik varsa tamamlanır) |

Kaynak: eski R2 (Paket 1 çekirdeği), eski R3 ve R4'ün kalanı (Paket 2). Toplam 46 görev, eski R2–R4 ile birebir. Paket 1 ve Paket 2 ayrı oturumlarda, sırasıyla yapılır; Paket 2 için sıra `docs/PAKET_2.md` §1'de.
Kaynak harmanı: bekleyen hatalar (Y1–Y8) + K2–K7 kalanları + `docs/ALFA13_FIKIRLER.md` (F1–F20; ⏸ F8 F14 F17 dışarıda). Paketler bitince K8 → K9 → K10 → K11–K14.
- **Dövüş parçalanması, saplı oklar, sınıf postürü (K12 adayı, BEKLİYOR)**: `docs/FIKIR_DOVUS_POSE.md`. Yalnız 🔴 FPS işi bitince başlar; kalıcı izler ve postür yüksek risk. Sınıf postürünün bir kısmı (asa/değnek/yay/arbalet, rahip kitabı) R2 `89db983` ile 🟡 yapıldı.
- **DI1…DI6 (Diablo Immortal esinli) ✅ 2026-12-03**: DI1 `5c8d92a` · DI2 `7f0148c` · DI3 `8c06269` · DI4 `6d248e8` · DI5 `b0128d7` · DI6 `2ce7582`; modüller `99zzz_di15*.js`, madde madde ne yapıldığı/ne uyarlandığı `docs/FIKIR_DI50.md` → Durum. Gerçek cihazda ölçülmedi. Bekleyen: #23 #27 #31–#40 #46 (K8), #47 (art).
- **HUD sağlamlığı (H15) ✅ `0582dce`**: `99zzzzzzz_hud16.js` yerleşim çözücü (bağlam yazısı, yön hapı, görev sekmesi, can çubuğu, simge şeridi, ganimet günlüğü çakışınca itilir; 0,05 ms/kare), kapalı yükseltme bildirimi, iOS yazı büyütmesi, `dvh`. Test: `python3 tools/hud.py` (7 ekran; önce görünüm başına 3–12 çakışma, sonra 14 sahnede kalıcı 0). HUD'a dokunan her iş bitince bu testi çalıştır. Gerçek cihazda ölçülmedi.
- **Diablo 4 + PoE 2 esinli fikirler (G1–G40) ve Claude'un 10 önerisi (C1–C10), BEKLİYOR**: `docs/FIKIR_D4_POE2.md`. C1 ve C2 doğrudan 🔴 FPS işine yardım eder; önce onlar.

## 3 · Bekleyen hatalar ve istekler (Emre bildirdi; yeniden üret, sonra çöz)
| # | Sorun | İpucu |
|---|---|---|
| 1 | Karakterin kafası bazen yamuluyor | R1: tekrar üretilemedi (koşu/saldırı/ölüm-canlanma ölçüldü, en çok 18°); son katmanda sınır + NaN koruması eklendi. Yine görülürse ne yapılırken olduğunu not et |
| 2 | Safari'de tetik/beceri tuşları donuyor, ekrana dokununca düzeliyor | R1: odak koruması + ipucu (cihazda doğrulanacak) |
| 3 | ~~Kat patronunda ölüp canlanınca karakter görünmez ama vuruyor~~ | R1 ✅ (takla görünmezliği + İkinci Nefes saydamlığı kalıyordu) |
| 4 | ~~Kumandayla panelde düğmeye basınca odak ilk düğmeye atlıyor~~ | R1 ✅ |
| 5 | Orb/Kaos/İlahi/Vaal üstüne gelince kısa "ne işe yarar" ipucu | istek |
| 6 | Safari: tam ekrandan çıkıyor, oyun "medya" sanılıyor | R1: Media Session boş, ses oturumu, ⛶ dönüş düğmesi (cihazda doğrulanacak) |
| 7 | Fontlar özensiz, karakter yaratma ekranı sönük | büyük ARPG'lerdeki yaratma ekranı tarzında yeniden tasarım |
| 8 | Silah tutuşu/postür kukla gibi (en büyük sorun) | 🟡 K7 kılıç tutuşu + R2 `89db983` sınıf duruşları (asa/değnek/yay/arbalet, rahip kitabı); gerçek cihazda bakılacak |
| 9 | Menü panelinde tıklama çalışıyor ama odak görsel olarak görünmüyor | 🟡 H15 `0582dce`: neden, fare/dokunma tıklamasında kumanda odak işaretinin (`.pfoc`) eski düğmede kalması ya da yeniden çizimde kaybolmasıydı; artık kumanda kullanılıyorsa tıklanan düğmeye taşınıyor. iPad + DualShock'ta doğrulanacak |
| 10 | Dikey ekranda iki ayrı can çubuğu var (sol üst `hb12` ve üst orta) | H15 sırasında görüldü; tekrar mı kasıtlı mı bakılacak |

## 4 · İş akışı (değişmez)
`/paket K7` (ya da `kx.py pk K7`) → `kx.py d/g/s` ile bul-oku-düzenle → `tools/ship.sh "K7: …" --perf` → bu sayfada satırı ✅ yap + commit kimliği yaz.
Kurallar: `docs/AGENT_QUICK.md` (60 FPS şiarı önce gelir).

## 5 · Belge haritası
| Belge | Ne zaman |
|---|---|
| `docs/AGENT_QUICK.md` | her oturum başında (tek zorunlu okuma) |
| `docs/PLAN.md` | ne yapılacağına karar verirken (bu sayfa) |
| `docs/PROMPTS60.md` | görev metinleri; doğrudan okuma, `kx.py pk/t` kullan |
| `docs/HANDOFF.md` | mimari/karar; yalnız ilgili başlık |
| `docs/MODULES.md`, `HOOKS.md`, `CSS_AUDIT.md`, `CHANGELOG.md` | araçların ürettiği; elle düzenleme |
| `docs/arsiv/` | eski yol haritası (YAPILACAKLAR) ve 50 eksik analizi (EKSIKLER); yalnız `grep -n` |
