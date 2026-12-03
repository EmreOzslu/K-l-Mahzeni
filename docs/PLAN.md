# PLAN · tek sayfa (yaşayan plan; ≈1K token)

Projenin **tek plan kaynağı** bu sayfa. Her iş bitince buradaki satırı güncelle. Ayrıntılar yalnız gerektiğinde: görev metni `python3 tools/kx.py pk K7`, eski analizler `docs/arsiv/`.

## 1 · Durum (2 Aralık 2026 · Alfa 1.2)
| Parça | Konu | Durum | Model · çaba |
|---|---|---|---|
| K1 | Temizlik + QA + küçük hatalar | ✅ | Haiku · low |
| K2 | Ayar tekrarları, pencereler, kumanda, etiketler | ✅ (kısmen) | Haiku · medium |
| K3 | Kalede yön bulma + NPC başlıkları | ✅ `1ded32c` | Sonnet · medium |
| K4 | Envanter + sekmeli ayarlar | ✅ `f2dcea5` `512095a` | Sonnet · high |
| K5 | Performans + denge doğrulama | 🟡 `55970e6` (yalnız depo sayfalama + pil ayarı) | Sonnet · medium |
| K6 | Bildirim/Kodeks/Beceri paneli + İngilizce | 🟡 `18577e3` (yalnız İngilizce sözlük) | Sonnet · medium |
| K7 | Silah tutuşu ve duruş | ✅ `7b4ac11` (3. tur; gerçek cihazda bakılmalı) | Opus · high |
| K8 | Kayıt/online sağlamlık + oynanış | ⬜ | Sonnet · high |
| K9 | Panel kabuğu + kod sağlığı + three.js | ⬜ (K4 ve K6'dan sonra) | Opus · high |
| K10 | Üs baskını, TURN, büyük dünya, iOS | ⬜ | Opus · xhigh |
| ⏸ | Art/doku (Emre bekletti) | ⏸ | Opus · high |

## 2 · Sıradaki: 3 paket (R1 + 2 yeni paket; 2026-12-03)
| Sıra | Paket | İçerik | Model · çaba | ~Token | Durum |
|---|---|---|---|---|---|
| 1 | **R1** Hata avı + Safari + kayıt | bekleyen hatalar 1–4, 6 + Safari müziği + kumanda geçişi (F19) + yedekler | Opus · high | 350K | ✅ `99zzzzzz_fix16.js` (Safari/kumanda gerçek cihazda denenmedi) |
| 2 | **Paket 1** Dövüş, düşman ve zindan oynanışı | sınıf duruşları (Y8), 2H kalkan (Y10), mükemmel kaçınma (F7), 3 vuruş (F9), okunabilirlik (F10), imza ses (F18), silah animasyonları (D55), takla (I36), dövüş geçişi (I39), patron aşamaları (I33), tehlike alanı (I34); elit kimliği (F3), kırılabilir sandık (F5), sürü YZ (F6), unique etkiler (F11), sunaklar (F13), zindan olayları (F16), düşman dengesi (C41, C42) | Opus · high | 650K | ✅ `99zzzzzz_dov16.js` (gerçek cihazda hissedilmedi) |
| 3 | **Paket 2** Arayüz, zindan atmosferi ve içerik → ayrıntı: `docs/PAKET_2.md` | Y5 Y7 E8 Y11 P1 P6 P8 P9 P10 P12 P15 E5 E9 I13 I19 I29 I96 F12 F15 F20 B28 + void masking (F1), fener havuzu (F2), Kül biyomu (F4), mermi çekirdekleri (C39), düşman UV (B25), ölüm ekranı (C46) | Sonnet · high | 650K | ⬜ |

Kaynak: eski R2 (Paket 1 çekirdeği), eski R3 ve R4'ün kalanı (Paket 2). Toplam 46 görev, eski R2–R4 ile birebir. Paket 1 ve Paket 2 ayrı oturumlarda, sırasıyla yapılır; Paket 2 için sıra `docs/PAKET_2.md` §1'de.
R1 notu: Y1 kafa (her kare z sıfır + sınır), Y2 dokunma uzlaştırma, Y3 `revive14` + bekçi, Y4 odak koruma, F19 Ayarlar'da L1/R1, Y6/Y9 Safari'de müzik Web Audio tamponu + medya oturumu boş, B33 3 döngüsel yedek (Ayarlar › Hesap), I94 💾 simgesi, B31 isteğe bağlı hata raporu (`firestore.rules`'a kural eklendi: Emre konsola yapıştırmalı), B34 ileri saatli `wt` düzeltmesi.
Paket 1 notu: F9 (3'lü kombo), I36 (takla), F16 (kafes/lanetli sandık) zaten vardı; üstüne eklendi. Denge ölçümü: `python3 tools/denge.py` (C42; 20 tür, 0 aykırı). Kusursuz kaçış penceresi Ayarlar › Oyun'da (Dar/Normal/Geniş).
Kaynak harmanı: bekleyen hatalar (Y1–Y8) + K2–K7 kalanları + `docs/ALFA13_FIKIRLER.md` (F1–F20; ⏸ F8 F14 F17 dışarıda). Paketler bitince K8 → K9 → K10 → K11–K14.

## 3 · Bekleyen hatalar ve istekler (Emre bildirdi; yeniden üret, sonra çöz)
| # | Sorun | İpucu |
|---|---|---|
| 1 | ✅ Karakterin kafası bazen yamuluyor | hero rig kafa/boyun dönüşü |
| 2 | ✅ Safari'de tetik/beceri tuşları donuyor, ekrana dokununca düzeliyor | pointer/touch olayı takılıyor |
| 3 | ✅ Kat patronunda ölüp canlanınca karakter görünmez ama vuruyor | canlanmada rig görünürlüğü sıfırlanmıyor |
| 4 | ✅ Kumandayla panelde düğmeye basınca odak ilk düğmeye atlıyor | render sonrası odağı koru |
| 5 | Orb/Kaos/İlahi/Vaal üstüne gelince kısa "ne işe yarar" ipucu | istek |
| 6 | ✅ Safari: tam ekrandan çıkıyor, oyun "medya" sanılıyor | Media Session / tam ekran kilidi |
| 7 | Fontlar özensiz, karakter yaratma ekranı sönük | büyük ARPG'lerdeki yaratma ekranı tarzında yeniden tasarım |
| 8 | Silah tutuşu/postür kukla gibi (en büyük sorun) | K7'de kılıç tutuşu yapıldı; büyücü/sınıf postürü kaldı |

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
