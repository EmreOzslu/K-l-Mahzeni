---
name: paket
description: Kül Mahzeni iş parçasını (önce R1…R4 revize paketleri; K1…K14 ve eski H/S/O de olur) en az tokenla baştan sona yap. Kullanım: /paket K1
---

# /paket <AD>  (ör. R1)

1. `docs/AGENT_QUICK.md` bu oturumda okunmadıysa oku (tek dosya, başka belge okuma).
2. `python3 tools/kx.py pk <AD>` → görev listesi. Bu senin tüm iş tanımın; kapsamı genişletme.
3. Her görev için: `kx.py d AD` / `kx.py g 'desen' -f dosya` ile yeri bul, `kx.py s dosya:satır@ofset` ile yalnız o dilimi oku, düzenle (eski metni `kx.py s` çıktısından birebir al).
   Bağımsız aramaları tek mesajda paralel çalıştır. Aynı dosyayı iki kez okuma.
4. Tüm görevler bitince bir kez: `KM_COAUTHOR="…" KM_SESSION="…" tools/ship.sh "<AD>: kısa Türkçe özet"` (ortak yazar ve oturum satırlarını sistemin verdiği gibi doldur).
   QA geçmezse `qa_out/ship.log` içinden yalnız hata satırlarını oku, düzelt, tekrar çalıştır.
5. `docs/PLAN.md` tablosunda parçanın durumunu ✅ (ya da kısmen 🟡 + yapılmayanlar) yap, commit kimliğini yaz; `docs/PROMPTS60.md` satırına da ✅ koy (aynı commit'e girmediyse `tools/ship.sh "…" --noqa`).
6. Emre'ye Türkçe 3–6 satır: yapılan, doğrulanamayan, commit kimliği. Ekran görüntüsü yalnız görsel işte.
