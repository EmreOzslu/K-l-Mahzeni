# AGENTS.md · Bu depoda çalışacak yapay zekâ için

Kül Mahzeni: vanilla JS + three.js r147, Türkçe ARPG. Kullanıcıyla **Türkçe** konuş.

**Yalnız `docs/AGENT_QUICK.md` dosyasını oku ve başla.** Kurallar, komutlar, kancalar ve token kuralları orada.
Plan için `docs/PLAN.md` (tek kaynak). **Birden çok ajan çalışıyor:** başlamadan `docs/AGENT_QUICK.md` §Koordinasyon (main'i al, işi PLAN'da sahiplen, sonek kaydı, küçük ve sık `ship.sh`). Diğer belgeleri (HANDOFF, PROMPTS60, docs/fikir, docs/oto, docs/arsiv) baştan sona okuma; gerektiğinde ilgili başlığı `grep -n` ile bul.

**60 FPS şiarı (kırmızı çizgi):** FPS düşüren hiçbir değişiklik yapılmaz; kurallar `docs/AGENT_QUICK.md` başında, kapı `python3 tools/perf.py`.

Kısayollar:
```bash
python3 tools/kx.py plan           # plan: durum, sıradaki iş, hatalar
python3 tools/kx.py pk R2          # paket kartı (görevlerin tam metni)
python3 tools/kx.py d ad           # tanım + sarmalayıcılar
python3 tools/kx.py g 'desen'      # kesik bağlamlı arama (uzun satırları basmaz)
tools/ship.sh "mesaj"              # derle + kontrol + hızlı QA + commit + push (dal ve main)
```
Claude Code'da: `/paket R2` aynı akışı başlatır.
