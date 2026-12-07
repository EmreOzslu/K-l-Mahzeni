# PLAN · tek sayfa (yaşayan plan)

**Tek plan kaynağı.** İş bitince satırı güncelle (durum + commit). Görev metni: `python3 tools/kx.py pk R2` / `kx.py t Y5`. Fikir ayrıntısı: `docs/fikir/`.

## 0 · 🔴 Önce bu: FPS
Chrome'da 15 FPS'e kadar düşüş ve sık drop var. **Kural: oyun her yerde 60 FPS üstünde sabit.** Bu bitmeden yeni özellik (K11+) başlamaz; FPS düşüren commit yok.
1. **Gerçek ölçüm (Emre'nin cihazı):** Chrome DevTools Performance ile kale ve zindanı kaydet; cihaz/tarayıcı, `TX12.q`, `FX13.max`, DPR'ı not et. Kare dökümü: JS mi, çizim mi, GC mi, DOM mu?
2. **Şüpheliler (kodla doğrula):** `XTICK` içindeki pahalı döngüler · kare başına `new`/dizi/materyal · her karede DOM yazımı · dinamik ışık, shader, piksel başına doku okuma · ağ/zamanlayıcı takılması · harita yüklerken ana iş parçacığını bloke etmek.
3. En büyük paydan başla, her düzeltmeden sonra aynı sahnede yeniden ölç. LOW kalitede 60 FPS `fgApply` (`69_fps.js`) ile sabit tutulsun.
4. **Kabul:** gerçek cihazda kale + zindan 60+, belirgin drop yok. Önce/sonra tablosunu buraya yaz.

`tools/perf.py` yalnız göreli (regresyon) kapısıdır. Gerçek ölçüm yoksa commit'e "gerçek cihazda ölçülmedi" yazılır.

## 1 · Sıradaki
| Sıra | Paket | İçerik | Model · çaba | Durum |
|---|---|---|---|---|
| 1 | 🔴 **FPS** | §0 | Opus · high | ⬜ |
| 2 | **R2** Dövüş hissi (Paket 1) | sınıf duruşları, 2H kalkan, kusursuz kaçış (F7), 3 vuruş (F9), okunabilirlik (F10), imza ses (F18), saldırı eğrileri | Opus · high | 🟡 `89db983` (yalnız savaş duruşu görsel doğrulandı) |
| 3 | **Paket 2** Arayüz + zindan atmosferi + içerik | 46 görev; sıra ve ayrıntı `docs/fikir/PAKET_2.md` §1 | Sonnet · high | ⬜ |
| 4 | K5 / K6 kalanı | `kx.py pk K5`, `pk K6` (yapılmayanlar) | Sonnet · medium | 🟡 |
| 5 | K8 → K9 → K10 → K11–K14 | kayıt/online, panel kabuğu + three.js, büyük dünya/iOS, derinlik/olay/sosyal | Sonnet/Opus | ⬜ |
| ⏸ | Bekleyen | Art/doku (D51–D54, C38) · dövüş parçalanması + saplı oklar (K12 adayı, `docs/fikir/DOVUS_POSE.md`) | Opus | ⏸ |

## 2 · Bitenler
| Parça | Commit | Not |
|---|---|---|
| K1–K4, K7 | `1ded32c` `f2dcea5` `512095a` `7b4ac11` | K2 kısmen; K7 kılıç tutuşu 3. tur |
| K5 · K6 | `55970e6` · `18577e3` | 🟡 yalnız depo sayfalama + pil ayarı · İngilizce sözlük |
| R1 Hata avı | `aa5ea70` | canlanınca görünmezlik, kumanda odağı, Safari medya/tam ekran, kafa sınırı, yedekler |
| DI1–DI6 (Diablo Immortal esinli) | `5c8d92a` `7f0148c` `8c06269` `6d248e8` `b0128d7` `2ce7582` | `99zzz_di15*.js`; madde durumu `docs/fikir/DI50.md`; bekleyen #23 #27 #31–40 #46 (K8), #47 (art) |
| Mobil HUD sadeleştirme | `5f8589b` | tek can çubuğu, küçük rozetler |
| R1 tamamlayıcısı (sweet-mccarthy) | bu birleştirme | `99zzzzzz_y16.js`: Y1 kök neden (kafa z dönüşü her kare sıfırdan; 30 sn'de 0,64 rad birikiyordu → artık en çok 0,02), Y2 dokunmatik uzlaştırma (parmağı kalmayan beceri tuşu/joystick bırakılır) |
| Hızlı Rehber (sweet-mccarthy) | bu commit | `99zzzzzz_tut17.js`: yeni karakter, prolog sonrası ~6 sn kamera turu (Demirci, Simyacı, Sandık, Geçit Taşı) → Geçit Taşı → 1. kat → bekçi/sandık → portal → 2. kat; yön oku + ışık izi, "Geç" düğmesi, eski karakterde çıkmaz |
| Paket 1'in R2 dışı kalanı (sweet-mccarthy) | `447f546` + bu birleştirme | `99zzzzzz_dov16.js`: F3 elit rün halkası + ton, F6/C41 sürü yuvaları + kite + ezici kilidi, F5 kırılabilir havuz + ödül tavanı, F13 Kanlı Sunak, F16 Kafes Tüccarı, F11 üç unique etki, C42 denge (`python3 tools/denge.py`, 0 aykırı). R2 ile örtüşen katmanlar çıkarıldı |

Hiçbiri gerçek cihazda ölçülmedi.

## 3 · Açık hatalar ve istekler (Emre bildirdi)
| # | Sorun | Durum |
|---|---|---|
| 1 | Kafa bazen yamuluyor | ✅ yeniden üretildi (koşu + takla + geçişlerde z birikiyordu); `99zzzzzz_y16.js` her kare sıfırlar. Cihazda bakılmalı |
| 2 | Safari'de tetik/beceri tuşları donuyor | R1: kumanda odak koruması + `y16` dokunmatik uzlaştırma (cihazda doğrulanacak) |
| 5 | Orb/Kaos/İlahi/Vaal üstünde kısa "ne işe yarar" ipucu | istek (Y5, Paket 2) |
| 6 | Safari tam ekrandan çıkıyor, oyun "medya" sanılıyor | R1: Media Session + ⛶ dönüş (cihazda doğrulanacak) |
| 7 | Fontlar ve karakter yaratma ekranı sönük | yeniden tasarım (Y7, Paket 2) |
| 8 | Postür kukla gibi (en büyük sorun) | K7 + R2 yapıldı; gerçek cihazda bakılmalı |

Kapananlar: 3 (canlanınca görünmezlik) ve 4 (kumanda odağı), R1'de.

## 4 · İş akışı
`/paket R2` (ya da `kx.py pk R2`) → `kx.py d/g/s` ile bul, oku, düzenle → `tools/ship.sh "R2: …" --perf` → bu sayfada satırı güncelle.
Kurallar: `docs/AGENT_QUICK.md` (60 FPS şiarı önce gelir).

## 5 · Belge haritası
| Yer | Ne | Nasıl okunur |
|---|---|---|
| `docs/AGENT_QUICK.md` | kurallar, komutlar, kancalar | her oturumda bir kez |
| `docs/PLAN.md` | durum ve sıra (bu sayfa) | `kx.py plan` |
| `docs/PROMPTS60.md` | tüm görev metinleri (A–E, P, I, Y, F kodları) | yalnız `kx.py pk/t` |
| `docs/HANDOFF.md` | mimari, kararlar, öğrenilenler | yalnız ilgili başlık |
| `docs/fikir/` | ALFA13 (F1–F20), DI50, DOVUS_POSE, PAKET_2 | `grep -n` ile tek madde |
| `docs/oto/` | MODULES, HOOKS, CSS_AUDIT, CHANGELOG | araçlar üretir; elle düzenleme |
| `docs/arsiv/` | eski yol haritası, 50 eksik analizi | okunmaz; gerekirse `grep -n` |
