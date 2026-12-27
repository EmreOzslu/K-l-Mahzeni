# Jet: Artımlı derleme / tek derleme, doğrulanmış çıktı

Depo kökünde Python 3.11+ ve Node ile:

```sh
python3 tools/jet/build_once.py --cache /tmp/ash-build-cache build
python3 tools/jet/build_once.py --cache /tmp/ash-build-cache verify
python3 tools/jet/build_once.py --cache /tmp/ash-build-cache promote /tmp/ash-release-generated
python3 tools/jet/test_build_once.py
```

- Kaynak, vendor, varlık dosyaları (takip edilmeyen gerçek girdiler dahil), derleyici, kaynak haritası, Python ve Node sürümü içerik özetiyle anahtarlanır.
- İlk çalıştırma yalıtılmış kopyada mevcut `tools/build.py --check` derler; mevcut çalışma ağacına yazmaz.
- Aynı girdide gerçek derleyici yeniden çağrılmaz; çıktı dosyalarının tamamı ve SHA256 özeti doğrulanır.
- Girdiler değişmiş veya çıktı bozulmuş/eksik/fazla ise eski paket terfi ettirilmez. Bozuk önbellek için farklı bir temiz önbellek seçilir.
- Terfi yalnızca **üretilen** dosyaları içerir (oyun/editör HTML, editör manifesti, otomatik dokümanlar, katalog, harici ses ve gömülü görseller). Tek başına tam web dağıtımı değildir; mevcut kaynak ağacı ve diğer yayın varlıkları standart yayın hattında kalır.
- Terfi yeniden derleme yapmaz, GitHub veya Cloudflare'a göndermez, var olan hedefi değiştirmez; mevcut yayın/CI kuralları ve kontrol kapıları değiştirilmemiştir.
