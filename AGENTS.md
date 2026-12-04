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
