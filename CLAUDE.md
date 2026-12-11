# Kül Mahzeni · Claude

Türkçe, kısa yaz. Yalnız verilen işi yap. Gizli bilgileri çıktıya veya dış servise koyma. Başlangıçta repo ağacını, README'yi veya rehberin tamamını tarama.

- İş kodu varsa `python3 tools/plan.py bak KOD`; iş seçmen istendiyse `python3 tools/plan.py siradaki -n 3`. Verilen dosya/işaret varsa doğrudan oradan başla.
- Kod ararken önce `python3 tools/kx.py --kisa d SIMGE` veya `python3 tools/kx.py --kisa g DESEN -n 8`; yalnız gerekli kesiti `--kisa s DOSYA:SATIR@OFSET` ile aç. Üretilen `index.html`, gömülü varlıklar, tüm loglar ve arşiv başlangıç girdisi değildir.
- Kod yazmadan önce işine uyan [rehber bölümünü](docs/AGENT_QUICK.md#hangi-bölümü-okumalı) oku. Kaynağı düzenle, üretilen çıktıyı elle değiştirme. FPS/oynanış kapılarını atlama.
- Paralelde bir iş kodu ve yazma alanı yalnız bir ajana ait. Ayrı dal/çalışma kopyası kullan; ortak dosya veya sahiplik belirsizse düzenlemeye başlama. Varsayılan olarak main'e gönderme.
- Devir: iş kodu, değişen dosyalar, test sonucu ve kalan risk. Tam günlük veya ekran görüntüsü yalnız gerektiğinde.

Emre açıkça fabrikayı isterse `/fabrika`; paralel işlerde tek yayıncı kuralı geçerli. Akış için rehber §5.
