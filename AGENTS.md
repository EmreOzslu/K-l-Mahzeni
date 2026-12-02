# AGENTS.md · Bu depoda çalışacak yapay zekâ için

Kül Mahzeni: vanilla JS + three.js r147, Türkçe ARPG. Kullanıcıyla **Türkçe** konuş.

**Yalnız `docs/AGENT_QUICK.md` dosyasını oku ve başla.** Kurallar, komutlar, kancalar ve token kuralları orada.
Diğer belgeleri (HANDOFF, YAPILACAKLAR, EKSIKLER, MODULES, HOOKS) baştan sona okuma; gerektiğinde ilgili başlığı `grep -n` ile bul.

**60 FPS şiarı (kırmızı çizgi):** FPS düşüren hiçbir değişiklik yapılmaz; kurallar `docs/AGENT_QUICK.md` başında, kapı `python3 tools/perf.py`.

Kısayollar:
```bash
python3 tools/kx.py pk H1          # paket kartı (görevlerin tam metni)
python3 tools/kx.py d ad           # tanım + sarmalayıcılar
python3 tools/kx.py g 'desen'      # kesik bağlamlı arama (uzun satırları basmaz)
tools/ship.sh "mesaj"              # derle + kontrol + hızlı QA + commit + push (dal ve main)
```
Claude Code'da: `/paket H1` aynı akışı başlatır.
