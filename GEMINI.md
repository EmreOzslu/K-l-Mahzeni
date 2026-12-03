# GEMINI.md

Bu depoda çalışan yapay zekâ (Gemini dahil) için kurallar `AGENTS.md` ve `docs/AGENT_QUICK.md` dosyalarındadır; önce onları oku. Kullanıcıyla **Türkçe** konuş.

Gemini'nin projedeki rolü, devir kuralları ve ilk işler: `docs/fikir/GEMINI_ORTAK.md`.
Kod yazıyorsan çoklu ajan akışı zorunludur: `tools/sync.sh` → `python3 tools/plan.py siradaki` → `plan.py al <KOD>` → `tools/ship.sh`.
Gizli bilgi (Firebase yapılandırması, anahtar, e-posta) dış servise ya da bir belgeye girilmez.
