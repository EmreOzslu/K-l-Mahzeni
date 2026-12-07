# AGENTS.md · Bu depoda çalışacak yapay zekâ için

Kül Mahzeni: vanilla JS + three.js r147, Türkçe ARPG. Kullanıcıyla **Türkçe** konuş.

**Yalnız `docs/AGENT_QUICK.md` dosyasını oku ve başla.** Kurallar, komutlar, kancalar ve token kuralları orada.
Yapılacaklar: `docs/plan/` (100 madde, V1–V5; `python3 tools/plan.py durum`). FPS kapısı ve açık hatalar: `docs/PLAN.md`. **Birden çok ajan çalışıyor:** başlamadan `docs/AGENT_QUICK.md` §Koordinasyon (`tools/sync.sh`, `plan.py al`, `plan.py sonek`, yeni modül `src/js/x/`, yeni stil `src/css/`, küçük ve sık `ship.sh`). Diğer belgeleri (HANDOFF, PROMPTS60, docs/fikir, docs/oto, docs/arsiv) baştan sona okuma; gerektiğinde ilgili başlığı `grep -n` ile bul.

**60 FPS şiarı (kırmızı çizgi):** FPS düşüren hiçbir değişiklik yapılmaz; kurallar `docs/AGENT_QUICK.md` başında, kapı `python3 tools/perf.py`.

Kısayollar:
```bash
python3 tools/plan.py siradaki     # alınabilecek işler (100 maddelik plan)
python3 tools/kx.py plan           # FPS kapısı, hatalar, plan durumu
python3 tools/kx.py pk R2          # paket kartı (görevlerin tam metni)
python3 tools/kx.py d ad           # tanım + sarmalayıcılar
python3 tools/kx.py g 'desen'      # kesik bağlamlı arama (uzun satırları basmaz)
tools/ship.sh "mesaj"              # derle + kontrol + hızlı QA + commit + push (dal ve main)
```
Claude Code'da: `/paket R2` aynı akışı başlatır.

## Stüdyo birimleri (8 sorumlu)
Her iş bir birime aittir; birimin alanı, kapısı, devri ve "tamamlandı" ölçütü `docs/studyo/BIRIMLER.md`'de. Toplu denetim: `python3 tools/studyo.py` (hızlı, tarayıcısız) · `--tam` (perf, hud, tik, denge, isim, qa da).
| # | Birim | Başlıca alan | Kapı |
|---|---|---|---|
| 1 | Çekirdek mimari ve performans | `03_engine` `69_fps` `x/64_hz` `x/70_kutu` `x/71_suru` `99zzzzzz_on.js` `tools/build.py` | `perf.py`, `xtick_audit.py` |
| 2 | Dövüş, beceri ve ilerleme | `07_combat` `07b_skills` `x/62_dovus` `x/40_dyz` `x/42_yuks` `x/36_denge` `x/47_cimri` `x/66_ganimet` | `denge.py`, `perf.py --war` |
| 3 | Dünya, kale ve mahzen | `06_world` `98_town10` `x/35_town` `x/29_halk` `x/46_genis` `x/65_arazi` `x/63_inis` | `perf.py`, `gorsel.py` |
| 4 | Anlatı, gruplar ve Sigvald | `x/28_soz` `x/74_rivayet` `x/63_inis` `docs/fikir/HIKAYE_KUYU.md` `ISIMLER.md` | `isim.py --denetle`, `i18n_audit.py` |
| 5 | Görsel, 3B ve karakter | `04_rig` `23_hero` `x/35_anim` `x/36_zirh` `x/37_imza` `44_icons` `x/73_atolye` `src/css/` | `gorsel.py`, `pose.py`, emoji 0 |
| 6 | Ses ve dokunsal geri bildirim | `35_sfxhooks` `99zzz_snd12` `99p_sfx10` `x/41_thyra` `11_pad` | aynı ses ≥ 50 ms arayla (`AU.last`) |
| 7 | Mobil, HUD ve stüdyo araçları | `09_ui` `79_input` `80_mobile` `x/32_kumanda` `x/60_ilk` `x/68_katman` `x/96_rehber` `x/98_mobilyay` `99zzz_i18n12` | `hud.py`, `tik.py` |
| 8 | QA, oyun testi ve mağaza | `tools/qa.py` `.github/workflows/` `android/` `docs/olcum/` | `qa.py --full`, CI, AAB |

Kırmızı çizgiler (60 FPS, palet, Cinzel + Inter, emoji yok, slop yok, cimri ekonomi, gri anlatı, Play yayın kuralları) bütün birimler için aynıdır ve `docs/studyo/BIRIMLER.md` başında yazılıdır.
