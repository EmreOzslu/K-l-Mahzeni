---
name: testci
description: Deneyim Testçisi ajanını (testci) çalıştırır: oyunu insan gözüyle dener; HUD yerleşimi, dokunma kolaylığı, NPC duruşu, şehir kalabalığı, görsel kalite. Kullanım: /testci [odak] · ör. /testci hızlı · /testci şehir · /testci dikey-mobil
---

# /testci [odak]

1. `testci` alt ajanını çalıştır (Agent aracı, subagent_type: "testci"). Odak verildiyse ekle: "hızlı" → `--hizli`; bir ekran adı (dikey-mobil, masaustu, ipad-yatay…) → `-g <ad>`; "tümü" → `--tum`; "şehir", "HUD", "NPC" gibi bir konu → raporda o konuyu öne al.
2. Ajan kod değiştirmez. Raporundaki en önemli maddeleri Emre'ye 5–8 satırla aktar: ne bulundu, hangisi doğrulandı, rapor yolu `qa_out/deneyim/degerlendirme.md`.
3. Emre bir maddeyi "düzelt" derse işi sahibi olan uzmana ver (`arayuz` / `gorsel` / `teknik`), ardından `python3 tools/deneyim.py -g <ekran>` ile aynı bulgunun kalktığını göster.
4. Emre mevcut durumu kabul ederse `python3 tools/deneyim.py --taban` ile tabanı kaydet ve `tools/deneyim_taban.json`'u gönder; sonraki koşular yeni / düzelen ayrımı verir.
