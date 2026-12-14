# Ashbelow · Yaşayan ses bankası

Özgün proje sesleri: 72 olay ailesi × 7 varyant = 504 kayıt. 24 kHz mono; on bankada OGG ve MP3 yedeği. Şehir ve NPC paleti, kullanıcı arayüzü ve mahzen geri bildirimiyle aynı sanat dili içinde ayrı üretildi.

- Arayüz ve mahzen: rezonans, süzülmüş gürültü, özel akustik zarflar ve farklı darbe zamanları. Ret, kilit, kaynak yok, bekleme ve dolu envanter farklı olaylardır.
- Şehir: orijinal Foley benzetimleri ve kısa çevre katmanları. NPC'ler gerçek dilden kelime kullanmayan formant temelli sentetik hecelerdir; kayıt, seçilen bir kişinin sesi veya ses klonu değildir.
- Üçüncü taraf kayıt, Suno ve ElevenLabs kullanılmadı. Önceki müzik veya 580 savaş bankası bu paket değildir.
- Kaynak: `tools/live583/make_city.py` ve `tools/live583/make_feedback.py` (NumPy, SciPy, FFmpeg). 504 klibin iki biçimde toplam 1008 kesiti için Chromium testi: `KM_CHROMIUM=… python tools/tests/live583_bank_web.py`. Masaüstü ve mobil gerçek-hoparlör dinleme testi ayrı iştir.

## Eşleme
- `*/*.ogg` · Ashbelow için özgün prosedürel ses, harici kayıt yok
- `*/*.mp3` · Aynı sesin yedek kodlaması, harici kayıt yok
