# V11 DOT / Ağ aktarımı (4a0cb231)
Kapsam: yalnız ağ anlık görüntüsü, MQTT aktarım sınırı ve soket yaşam döngüsü. Hasar, ganimet, otorite, gönderim frekansı, kalıcı kayıt ve P2P seçimi değişmez.

## Performans
- Açık alıcı yoksa yayın için JSON serileştirmesi yapılmaz; 1.000 örnekte 1.000 → 0. Açık alıcı varsa tek serileştirme, hariç tutulan alıcı ve gönderim sırası korunur.
- Konum paketinde zaten hesaplanmış ekipman imzası kullanılır; örnekte 2 → 1 imza çağrısı.
- Düşman görüntüsünde her aday için geçici closure ve tuple destructuring yerine aynı strict <30 karşılaştırması ile indeksli döngü. 1.002 düşman, 841 aday taraması: 841 → 0 closure oluşturma; 150 tuple, tüm wire içeriği birebir eşit. Node VM mikroölçümü 100 snapshot medyanı eski 86,04 ms / yeni 84,91 ms (gürültü içinde; FPS iddiası değildir).

## Güvenilirlik
1. MQTT Remaining Length en çok 4 bayt; oyun rölesi için 2 MiB üst sınır. Geçersiz sınırda soket kapanır, belirsiz sınırdan ayrıştırmaya devam edilmez.
2. Eksik topic/packet identifier veya boş topic, çerçeve sınırları dışına okumadan atlanır; sonraki düzgün paket işlenir.
3. Desteklenmeyen QoS 2/3 atlanır; geçerli QoS 1 paketi PUBACK ile onaylanır (abonelik hâlâ QoS 0).
4. Başarısız/geçersiz CONNACK bağlantıyı başarılı göstermez.
5. Kapatılmış/eski soketten gelen mesaj/açılma/kapanma yeni bağlantıyı etkileyemez.
6. Bağlantı onaydan önce kapanırsa ya da iptal edilirse bekleyen promise ve zamanlayıcı temizlenir; iptal edilen deneme eski broker listesinde yeniden bağlanmaz. Parçalı çerçeve tamponu kapanırken sıfırlanır.

## Doğrulama
`node tools/tests/v11_net_transport.cjs`: birebir paket A/B, 11 MQTT senaryosu (yerel sahte WebSocket; canlı broker değildir), eski/yeni ayrıştırıcıda 1.400.000 bayt UTF-8 içerik ve devam paketi birebir aynı; parçalı, birleşik çerçeveler aynı. Cihaz FPS ölçümü yapılmamıştır.

`KM_CHROMIUM=... python tools/tests/v10_c7_party_web.py`: bağımsız gerçek oyun bağlamları, masaüstü Şövalye ve mobil Cadı, yerel serileştirilmiş paket köprüsü. Mahzen 2/5/12 zemin, kapı, su, testi, çıkış ve tekrar katılma eşit; misafir yetki ve mükerrer ganimet korumaları yeşil. Canlı broker, fiziksel telefon ve gerçek FPS ölçümü değildir.
