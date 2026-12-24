# P45-04 · iPad dönüşünde kayıp doku onarımı

Taban `b512585f8d8863bfd924a645886d96d63821fcc1`. Yalnız `153_ipad.js` görünürlük/bağlam dönüşü onarımında kaynak işi. Çözünürlük, görüntü kalitesi, oyun state, FPS governor ve mevcut geri dönüş süresi kuralları değiştirilmedi. 4 ölçülmüş iş azaltımı + 3 somut hata düzeltmesi.

Native Chromium 151 gerçek Three r147, actual WebP, gerçek Image decode, gerçek WebGL `initTexture` ve aynı 1024 RGBA kanal:

| Ayrı darboğaz | Eski → Yeni |
|---|---|
| 100 ortak materyalli mesh + 1 diğer materyal, iki tarama | materyal alan okumaları 1616 → 32 |
| Aynı başarısız Image'ı paylaşan iki Texture, ilk onarım | Image nesnesi tahsisi 2 → 1 |
| Aynı in-flight kayıp image tekrar taranır | ikinci taramada yeni Image 2 → 0; toplam 4 → 1 |
| 20 ardışık pageshow benzeri dönüş | 500/4000 ms onarım görevleri 40 → 2 (20→1 ve 20→1) |

Tarayıcı ağ önbelleği aynı URL'yi zaten birleştirdiği için gerçek fixture HTTP istekleri 2→2; bu bir HTTP aktarım hızı iddiası değil. Aynı 1024×1024 orijinal WebP ve 16×16 çizilmiş 1024 RGBA kanal birebir; iki texture upload GL0. Aynı Image kaynak kimliği üzerinden birleştirme, ayrı URL veya kaynakları zorla eşleştirmez.

3 eski hatanın gerçek native tekrarı:
1. Bir mesh materyal dizisindeki null slot kalan sahne taramasını kesiyordu; eski onarım 0/başarısız, aday 1/başarılı.
2. Başka kod texture kaynağını yeni 8×8 canvas ile değiştirmişken eski async callback yeniden eski kaynağı yazıyordu; eski yeni canvas korunmadı, aday korudu. Aynı shared Source'taki bütün uygun texture'lar atamadan önce yakalanır.
3. Kullanıcı arka plana yeniden geçtiğinde önceki görünürlük onarım zamanlayıcısı gizli sekmede işlem yapabiliyordu; eski resize 1, aday 0; dönüşte normal onarım yine planlanır.

In-flight iş callback temizliği, src/CORS değişiminde iptal, hata sonrası tekrar mümkün olması, referrer policy taşıma ve 12 saniye kaynak bekleme tavanı korumadır; ayrı sayılmadı. Fiziksel iPad/WebKit FPS, gerçek ağ bant genişliği veya genel FPS kazancı ölçülmedi.

`KM_CHROMIUM=<chrome151> node tools/tests/p45_04_resume_texture.cjs`: üretim kaynak A/B, gerçek browser ve gerçek çıktı `index.html` iPad emüle girişinde kayıp image onarımı 1, boyut 1024×1024, GL0 ve pageerror0. `build.py --check` ve `--verify --check`: 869 modül, 409 bağlantılı ses. Yerel fixture dışında erişim/veri/yayın yok.
