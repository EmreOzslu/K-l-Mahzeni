# 25 Aralık · 772 düşman işareti aktarımı

Kapsam yalnız görsel ayak işareti, yeni mekanik ya da kalite ayarı yok. Önceki
sahne gerçek 67 düşmanlı döngüsünde 772 kancası ölçülen en yüksek toplam XTICK
işlerinden biriydi. Her görünür işaretin 16 floats matrisi her kare tekrar
yazılıyor ve tamamı GPU'ya aktarılıyordu. r147 InstancedMesh başlangıçta
birim matris sağlar; bu özel mesh'in yalnız ölçek ve konum elemanları değişir.
Float32 olarak aynı değerlerde hiçbir yazma/aktarım yok; değişen yuvaların
en küçük birleşik aralığı PSys üzerinden, atlanan çizimlerde önceki bekleyen
aralıklar korunarak aktarılır. İşaretin renk/desen kodu, sıra, görünürlük,
adet, zemin yüksekliği ve shader değişmedi.

- Gerçek mahzen yüklemesi: 67 düşman, 14 gerçek yakın işaret; yerinde durma,
  tek işaret hareketi, toplu hareket, gizleme/yeniden gösterme ve çizim
  atlama. 45 çizim boyunca 2.949.120 RGBA ve 184.320 matris baytı birebir.
  PC ve mobil benzetimlerinde ayrı ayrı matris GPU aktarımı 37.568 → 16.128 bayt (%57 azalma);
  43 → 33 aktarım, sabit 7 karede 896 → 0 bayt/kare. Mobil ilk iki
  karşılaştırmada RNG sayaç farkı 8 idi; kanca girişinden ÖNCE oluştuğu
  ayrı ölçümde kanıtlandı (2514/2506 giriş, aynı çıkış; render hedefi
  hazırlığı her ikisinde +16). Kanca hazırlığı sonrası aynı tohumla 48
  adımda bütün durum, RNG, matris ve piksel verisi eşit.
- WebGL 1/2 bağımsız eski sürüm karşılaştırması: 83 çizim, değişken adet (KM_BASE_SOURCE=önceki-kaynak KM_MATRIX_ONLY=1),
  atlanan çizimler ve durumlar; toplam 772 alt-buffer aktarımı
  249.232 → 226.832 bayt, piksel farkı 0. 908 yağmur sistemi değişmedi.
  Tarihsel tam aktarım regresyonu da geçti.
- 67 düşmanlı 96 sabit oyun adımı: oyuncu/hasar/düşman/RNG, çizim çağrıları,
  üçgen sayıları ve ilk çizilen nesne tipleri eşit; GL/JS hata 0.
- 62/62 kritik host paketi, derleme doğrulaması, 473 bağlantı, özel paket
  1532 varlık, açık paket preflight, kapalı beta PC/iPhone yerel tarayıcı
  giriş/oyun kontrolü geçti. Gerçek hesap ve kayıt yazımı yok.

Tarayıcılar yazılım çizicisi kullanır; bu sonuç yalnız ölçülen GPU veri
aktarımındaki kazançtır, fiziksel iPad/Android/PC FPS artışı değildir.
