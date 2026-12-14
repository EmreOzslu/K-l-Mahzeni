# Kül Mahzeni · Codex

Türkçe, kısa yaz. Yalnız verilen işi yap. Gizli bilgileri çıktıya veya dış servise koyma. Başlangıçta repo ağacını, README'yi veya rehberin tamamını tarama.

- İş kodu varsa `python3 tools/plan.py bak KOD`; iş seçmen istendiyse `python3 tools/plan.py siradaki -n 3`. Verilen dosya/işaret varsa doğrudan oradan başla.
- Kod ararken önce `python3 tools/kx.py --kisa d SIMGE` veya `python3 tools/kx.py --kisa g DESEN -n 8`; yalnız gerekli kesiti `--kisa s DOSYA:SATIR@OFSET` ile aç. Üretilen `index.html`, gömülü varlıklar, tüm loglar ve arşiv başlangıç girdisi değildir.
- Kod yazmadan önce işine uyan [rehber bölümünü](docs/AGENT_QUICK.md#hangi-bölümü-okumalı) oku. Kaynağı düzenle, üretilen çıktıyı elle değiştirme. FPS/oynanış kapılarını atlama.
- Paralel yazmadan önce ayrı dalda `python3 tools/agent.py al KOD --ajan MODEL --yol YOL`. Kilit alınmadıysa düzenleme yok. Teslimden önce `agent.py kontrol KOD`. [Akış](docs/AGENT_QUICK.md#8--token-bütçesi-ve-üç-ajanla-paralel-çalışma). Varsayılan olarak main'e gönderme.
- V8 (20 kritik geliştirme) sırayla yapılıyor: önce `docs/plan/V8_yol_haritasi.md` başındaki kuralları oku. Her maddenin notu yalnız `docs/plan/not/V8-xx.md`'de; başka maddenin notuna yazma.
- Web yayını, giriş, erişim ve CI için önce [yayın raporu ve ajan devrini](docs/WEB_RELEASE.md) oku. Eski GitHub Pages adresini yeniden açma; testçi erişimi repo izni değildir.
- Devir: iş kodu, değişen dosyalar, test sonucu ve kalan risk. Tam günlük veya ekran görüntüsü yalnız gerektiğinde.
