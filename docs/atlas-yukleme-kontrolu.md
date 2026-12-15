# Eşya ikon atlası yükleme provası

Bu dal yalnız test adayıdır; main veya yayın değildir. İlk ağ hatası aynı oyun oturumunda atlası yeniden denemeye kapatıyordu. Değişiklik, sonraki uygun envanter çiziminde ve en az 1,5 sn sonra bir kez daha dener. Başarılı sprite, normal yerleşim, eski yedek ikon, özgün eşsizler, model kimliği ve kayıtlar değişmez.

`node --test tools/test_item_atlas_retry.cjs`: dört sentetik yükleme/gerileme provası. Birleştirmeden önce güncel main üzerine al, `python3 tools/build.py` ile paketleri yenile, açık demo ve kapalı betada kontrollü bir ağ kesintisinden sonra envanteri yeniden açıp görseli tarayıcıda doğrula. APK veya Google Play yayını yapma.