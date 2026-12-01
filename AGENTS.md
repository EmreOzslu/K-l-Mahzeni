# AGENTS.md · Bu depoda çalışacak yapay zekâ için

Kül Mahzeni: vanilla JS + three.js r128 ile yazılmış, Türkçe, tek dosyalık bir ARPG. Kullanıcıyla **Türkçe** konuş.

## Önce oku (sırayla)
1. `docs/HANDOFF.md` — mimari, iş akışı, kurallar, kararlar (zorunlu)
2. `docs/YAPILACAKLAR.md` — öncelikli yol haritası; "P0'dan başla" denirse buradan
3. `docs/EKSIKLER.md` — 50 maddelik eksik analizi: her maddede durum, kök neden, çözüm adımları, kabul ölçütü
4. `docs/MODULES.md` — hangi işin hangi dosyada olduğu

## Altın kurallar
- Kaynak `src/`'de; `index.html` derleme çıktısıdır, **elle düzenleme**.
- Tüm modüller tek kapsamda birleşir: yeni global eklemeden önce `grep`, benzersiz sonek kullan (`…10`).
- Davranışı fonksiyonu **sarmalayarak** genişlet; baştan atama önceki sarmalayıcıları siler.
- Harita üretimi deterministik kalmalı (`seeded`), online misafirler aynı haritayı üretir.
- `index.html`, `assets/`, `sw.js`, `og.jpg`, `s1/`, `manifest.webmanifest`, `icon-*.png` yollarını taşıma.
- Kullanıcı adına şifre/token girme, hesap açma.

## Komutlar
```bash
python3 tools/build.py --check   # her değişiklikten sonra (sözdizimi, CSS, yinelenen tanım)
python3 tools/qa.py              # 3 görünümde duman testi (Playwright)
```
Commit: `index.html`, `assets/snd/`, `docs/` değişiklikleriyle birlikte; `main`'e push → Pages + APK + CI otomatik.
