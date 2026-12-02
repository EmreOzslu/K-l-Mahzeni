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

## 2 · Sıradaki (önerilen sıra)
1. **H · Hata paketi** (aşağıdaki 1–4, 6): oyuncuyu en çok rahatsız eden şeyler. Sonnet · medium.
2. **K5 kalanı + K6 kalanı**: `kx.py pk K5` / `pk K6` ile yapılmayanları seç.
3. **K7 sonrası**: büyücü duruşları ve sınıfa göre postür (hata 8'in kalanı), `tools/pose.py` ile yakın çekim.
4. K8 → K9 → K10.
5. **Alfa 1.3 (K11)**: fikirlerin kararları ve önerilen dört maddelik paket `docs/ALFA13_FIKIRLER.md` içinde; paket onaylanınca bu sayfaya K11 satırı eklenir.

## 3 · Bekleyen hatalar ve istekler (Emre bildirdi; yeniden üret, sonra çöz)
| # | Sorun | İpucu |
|---|---|---|
| 1 | Karakterin kafası bazen yamuluyor | hero rig kafa/boyun dönüşü |
| 2 | Safari'de tetik/beceri tuşları donuyor, ekrana dokununca düzeliyor | pointer/touch olayı takılıyor |
| 3 | Kat patronunda ölüp canlanınca karakter görünmez ama vuruyor | canlanmada rig görünürlüğü sıfırlanmıyor |
| 4 | Kumandayla panelde düğmeye basınca odak ilk düğmeye atlıyor | render sonrası odağı koru |
| 5 | Orb/Kaos/İlahi/Vaal üstüne gelince kısa "ne işe yarar" ipucu | istek |
| 6 | Safari: tam ekrandan çıkıyor, oyun "medya" sanılıyor | Media Session / tam ekran kilidi |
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
