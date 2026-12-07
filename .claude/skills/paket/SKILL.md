---
name: paket
description: Kül Mahzeni plan maddesini ya da fazını (V1-03, V7-04, "faz 1") en az tokenla baştan sona yap. Kullanım: /paket V7-04  ya da  /paket faz 1
---

# /paket <KOD | faz N>

1. Bu oturumda okunmadıysa yalnız `docs/AGENT_QUICK.md` oku.
2. İş tanımı: tek madde → `python3 tools/plan.py bak <KOD>`; faz → `docs/plan/README.md` "5 faz" tablosundaki satırın maddeleri (her biri için `plan.py bak`). Kapsamı genişletme.
3. `tools/sync.sh` → her madde için `python3 tools/plan.py al <KOD>`.
4. Kodu `kx.py d / g / s` ile bul, yalnız ilgili dilimi oku, düzenle. Bağımsız aramaları paralel çalıştır.
5. Kapılar (`AGENT_QUICK` §2.4), sonra `KM_COAUTHOR="…" KM_SESSION="…" tools/ship.sh "<KOD>: kısa Türkçe özet"`; faz başına en çok 2–3 ship.
6. `python3 tools/plan.py bitir <KOD> "not; cihazda ölçülmedi"`.
7. Emre'ye 3–6 satır: yapılan, doğrulanamayan, commit kimliği.
