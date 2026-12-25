# Kül Mahzeni · Ajan girişi (tek kaynak)

Türkçe, kısa yaz. Yalnız verilen işi yap. Gizli bilgileri çıktıya veya dış servise koyma. Başlangıçta repo ağacını, README'yi veya rehberin tamamını tarama.

1. **Başla:** `python3 tools/is.py "isteğin kendisi"`. Tek kart: aday dosyalar (satır@ofset), kurallar, kapılar, testler, kilit, plan maddesi. Verilen dosya/işaret varsa doğrudan oradan başla; dosyanın kartı `is.py --dosya YOL`. Adaylar kesin değildir; tutmuyorsa `python3 tools/kx.py --kisa g DESEN -n 8`.
2. **Oku:** yalnız gerekli kesit, `python3 tools/kx.py --kisa s DOSYA:SATIR@OFSET`; tanım `--kisa d SIMGE`. Üretilen `index.html`, gömülü varlıklar, tüm loglar ve arşiv başlangıç girdisi değildir.
3. **Yaz:** önce işine uyan [rehber bölümünü](docs/AGENT_QUICK.md#hangi-bölümü-okumalı) oku. Kaynağı düzenle, üretilen çıktıyı elle değiştirme. Paralel yazmadan önce ayrı dalda `python3 tools/agent.py al KOD --ajan MODEL --yol YOL`. Kilit alınmadıysa düzenleme yok. [Akış](docs/AGENT_QUICK.md#8--token-bütçesi-ve-üç-ajanla-paralel-çalışma).
4. **Dene:** `python3 tools/build.py && python3 tools/dene.py` yalnız değişikliğe dokunan testleri koşar, eskiden kırmızı olanı ayırır. Kartın yazdığı FPS/oynanış kapılarını (`qa.py --quick`, `perf.py`, `hud.py`…) atlama.
5. **Devret:** `agent.py kontrol KOD`; iş kodu, değişen dosyalar, test sonucu ve kalan risk. Tam günlük veya ekran görüntüsü yalnız gerektiğinde. Varsayılan olarak main'e gönderme.

- İş kodu varsa `python3 tools/plan.py bak KOD` (V1–V10); iş seçmen istendiyse `python3 tools/plan.py siradaki -n 3`.
- V8 (20 kritik geliştirme) sırayla yapılıyor: önce `docs/plan/V8_yol_haritasi.md` başındaki kuralları oku. Her maddenin notu yalnız `docs/plan/not/V8-xx.md`'de; başka maddenin notuna yazma.
- Web yayını, giriş, erişim ve CI için önce [yayın raporu ve ajan devrini](docs/WEB_RELEASE.md) oku. Eski GitHub Pages adresini yeniden açma; testçi erişimi repo izni değildir.
- Emre işleri canlı binadan izliyor: kod değiştiren işin başında, takılınca ve bitince dairene kısa durum yaz ([nasıl](docs/studyo/BINA.md)).
