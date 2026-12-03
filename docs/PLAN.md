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
| K8 | Kayıt/online sağlamlık + oynanış | 🟡 K8 commit'i (gerçek cihazda ve gerçek partide ölçülmedi). B31 B33 B34 → R1; C41 C46 → R4; C44 zaten vardı (kişisel ganimet + parti çerçevesi). Yeni: C43 Uber Nişanı, C47 5 hedef + sınıflar arası, C48 haftalık görevler, C36 tezgâh/örs, C37 soğuk, C45 hızlı mesaj (T / 💬), B32 Kuyu + Uber parti oylamasıyla. Yapılmadı: Sefer partide (liderlik tablosu adaleti için tek kişilik bırakıldı) | Sonnet · high |
| K9 | Panel kabuğu + kod sağlığı + three.js | ⬜ (K4 ve K6'dan sonra) | Opus · high |
| K10 | Üs baskını, TURN, büyük dünya, iOS | ⬜ | Opus · xhigh |
| ⏸ | Art/doku (Emre bekletti) | ⏸ | Opus · high |

## 2 · Sıradaki: revize 4 paket (2026-12-03; tam prompt'lar `docs/PROMPTS60.md` "REVİZE", kart `kx.py pk R1`)
| Sıra | Paket | İçerik | Model · çaba | ~Token | Durum |
|---|---|---|---|---|---|
| 1 | **R1** Hata avı + Safari + kayıt | bekleyen hatalar 1–4, 6 + Safari müziği + kumanda geçişi (F19) + yedekler | Opus · high | 350K | 🟡 `1720f0a` (gerçek cihazda ölçülmedi: Safari dokunmatik/müzik/tam ekran ve kumanda iPad'de denenmeli; hata raporu için `firestore.rules` Emre tarafından yayımlanmalı) |
| 2 | **R2** Dövüş hissi | sınıf duruşları (8), 2H kalkan, mükemmel kaçınma (F7), 3 vuruş (F9), okunabilirlik (F10), imza ses (F18), takla, saldırı eğrileri | Opus · high | 400K | 🟡 `89db983` (gerçek cihazda ölçülmedi; yalnız savaş duruşu görsel doğrulandı) |
| 3 | **R3** Arayüz cilası | para ipucu (5), font + karakter yaratma (7), panel kabuğu, z-index, pasif ağaç rengi (F12), oturum hedefleri (F20), İngilizce | Sonnet · high | 450K | 🟡 `42d4a56` (gerçek cihazda ölçülmedi; yapılmayan: P8, P9, P15 kısmi, I13 kısmi; I29 dayanıklılık sistemi olmadığı için yok; E5 ve E9 önceden yapılmıştı) |
| 4 | **R4** Zindan atmosferi + içerik | void masking + fener havuzu (F1–F2), elit kimliği (F3), biyom (F4), kırılabilir (F5), sürü YZ (F6), unique (F11), sunak (F13), olaylar (F16), denge ölçümü | Sonnet · high | 450K | 🟡 R4 commit'i (gerçek cihazda ölçülmedi). Yeni: F1 boşluk maskesi, F3 elit rün halkası, C41 ağır vuruş kilidi, F13 Kan Sunağı, C42 `tools/enemy_audit.py` + 5 aykırı ayarı, C39 patlama küresi saydamlığı, B25 kutu-UV, C46 kaynak payı + öneri. Zaten vardı: F2 (G3 fener + #vig), F4 (biyom partikül havuzu), F5 (z.brk), F11 (77_r2'de 20 unique etki), F16 (kafes + lanetli sandık). Yapılmadı: F6 kuşatma yayılımı/destekçi arkada (yalnız mevcut kite + C41), F3 kalıcı beyazlık tonu (Emre'nin açık sorusu 1 yanıtlanmadı) |
Kaynak harmanı: bekleyen hatalar (Y1–Y8) + K2–K7 kalanları + `docs/ALFA13_FIKIRLER.md` (F1–F20; ⏸ F8 F14 F17 dışarıda). R'ler bitince K8 → K9 → K10 → K11–K14.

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
