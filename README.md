# Kül Mahzeni

Türkçe karanlık fantezi aksiyon RPG'si. 250 kat, 50 diyar, 8 sınıf. Tarayıcıda, Android'de ve iPad'de oynanır. Kurulum gerektirmez.

## Oyna

| | |
|---|---|
| **Tarayıcı** | [▶ Oyunu aç](https://emreozslu.github.io/K-l-Mahzeni/) |
| **Android** | [⬇ APK'yı indir](https://github.com/EmreOzslu/K-l-Mahzeni/releases/download/apk-latest/KulMahzeni.apk) (bilinmeyen kaynaklara izin vermen gerekir) |
| **iPad / iPhone** | Safari'de aç → Paylaş → **Ana Ekrana Ekle** |

Sürüm: **Kapalı Beta 1** · Sezon: **Kül Yağmurları S1** · [Sürüm notları](docs/oto/CHANGELOG.md)

## Oyun

- **Mahzen:** 250 kat. Her 5 katta bir ödül kasası ve dinlenme ocağı; her diyarın sonunda bir patron.
- **8 sınıf, 48 yükseliş yolu:** beceriler, pasif ağaç, eşyalar ve kural değiştiren benzersiz eşyalar.
- **Kasaba ve üs:** Kül Ocağı'nı kur, işçi ve muhafız çalıştır, Demirci ve Simyacı'da eşyanı geliştir.
- **Parti:** 5 haneli oda koduyla 4 kişiye kadar birlikte oyna. Kül Arenası'nda PvP.
- **Her cihazda:** dokunmatik, kumanda, klavye ve fare. Dil: Türkçe ve İngilizce.

## Geliştiriciler

Vanilla JavaScript + three.js. Derleme adımı ve sunucu yok; `src/` düzenlenir, `index.html` derleyiciyle üretilir.

```bash
python3 tools/build.py --check   # derle ve denetle
python3 tools/qa.py              # duman testi (Playwright)
```

- **Yapılacaklar ve durum:** [docs/PLAN.md](docs/PLAN.md) · 100 maddelik vizyon: [docs/plan/](docs/plan/README.md)
- **Yapay zekâ ile çalışma kuralları:** [AGENTS.md](AGENTS.md) · [docs/AGENT_QUICK.md](docs/AGENT_QUICK.md)
- **Mimari ve kararlar:** [docs/HANDOFF.md](docs/HANDOFF.md)
- **Varlık editörü:** [🛠 Atölye](https://emreozslu.github.io/K-l-Mahzeni/editor/) · ayrıntı [docs/fikir/ATOLYE.md](docs/fikir/ATOLYE.md)
- **Oyun içi geliştirici stüdyosu:** `?dev=1` ile açılır · ayrıntı [docs/fikir/STUDYO.md](docs/fikir/STUDYO.md)
- **Tasarım referansı:** [docs/tasarim/](docs/tasarim/README.md) (14 ekran, HTML ve PNG)
- **Eski belgeler:** [docs/arsiv/](docs/arsiv/)

Emeği geçenler: three.js (MIT), Poly Haven (CC0), Kenney (CC0) ve diğerleri · [assets/CREDITS.md](assets/CREDITS.md)
