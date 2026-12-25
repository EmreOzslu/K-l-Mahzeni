# V10-GORSEL2 · Baş ışık, malzeme farkı, patronun gölgesi

20 öneriden 14, 8 ve 4.

| Modül | Ne yapar | Kapatma |
|---|---|---|
| 1021 baş ışık | Oda başına tek baş: ocak (en iyi ateş ×1,5, öbürleri ×0,3), vitray (camdan süzülen ışık), fener (bütün ateşler ×0,24). Yalnız bölge açılırken `Z.lights` yazılır; 904, 833, 678, 1017 aynı listeyi okur. Sandık/sunak ışığı, koridor ve patron arenası değişmez | `?c1021=0` |
| 1022 malzeme | Metal koyu taban + sert ışıltı, deri/kemik geniş ve sönük, kumaş/kürk ışığı emer, et/pul çizgi çizgi parlar. Karo bilgisi 1020'nin `m20`'si, kahramanda metal/pürüz. Blok `encodings_fragment`'ta. Kat lordunun tek renk ışıması .35 → .06 | `?c1022=0`, `__km1022(0..3)` |
| 1023 patron gölgesi | Lord doğmadan 1,6 sn dev gölge oyuncuya uzanır, doğunca ayağına çekilir; faz değişince döner ve biçim değiştirir (2: kol+boynuz, 3: diken taç). Beş hareket türü. 1017 siluetini fazda ×1,2/1,55/1,9 uzatır | `?c1023=0` |

Bilinmesi gerekenler:
- Karanlık arenada çarpan gölge görünmez: önce ince ışık tabanı (toplama), sonra dokuyu açan ışık + gölge (çarpma). Yalnız toplama "kahverengi sis" yapıyordu.
- Kat lordunda `ph2/ph3` baştan 1'dir; faz candan okunur.
- Metalde vurguyu malzemenin koyu rengiyle çarpma: ışıltı kaybolur. Yalnız tonu al.
- Test: `python3 tools/tests/isik1021_web.py mob|pc [kat] [kapali]`. Kıpırtı (alev, toz, yağmur) kapalı→kapalı farkıyla ayrı sayılır.
- "kulsutun" (çağrılan kül sütunu) 1020 ve 1022 sıfırken de simsiyah; bu işten bağımsız, dokunulmadı.
- Cihazda ölçülmedi.
