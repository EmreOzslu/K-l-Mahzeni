# Kafes Yemini · Hareket Atölyesi

Sekiz mevcut Blender sınıf rigine 30'ar yerinde hareket. Oyun modelleri çoğaltılmaz: çalışma zamanı dosyaları assets/hareket/ altındaki sınıf başına bir klip bankasıdır. Blender kaynakları, model paketiyle ayrı tutulur.

## Oyunda

- Kasabada **Ayarlar → Hareket Atölyesi** sekmesinden sınıf ve klip seç; duraklat, çevir veya zaman çizgisinde gezin. Atölye tüm 240 klibi tam iskeletle oynatır; oyun zindanındayken açılmaz.
- **Kafes Yemini hareketi** ayarı yerel kahramanın nöbet, yürüme, koşu ve saldırıda küçük omurga/baş katkısını açar. Düşük grafik profilinde uygulanmaz.
- Yükleme hatasında mevcut prosedürel animasyon devam eder. Ayak, silah tutuşu, hasar, girdi ve karakter kayıt alanları aynı kalır. Görsel klip vurgusu hitbox anı değildir.

## Kaynak ve yenileme

Blender/Three.js üretim paketinin GLB ve animasyonlar.json dosyalarını aynı klasöre aç; tools/hareket_bankasi.py ile assets/hareket klasörünü üret. Banka düzenli zaman adımlarını, quaternion ve kök konum örneklerini 16 bit olarak saklar. Üretim paketi ve bankalar, aynı sekiz 53 kemikli sınıf rigine dayanır.

## Karakter seçimi

- Sınıf seçerken tam zırh vitrini gösterilir; başlangıç ekipmanı değişmez. Hareket menüsünde seçili sınıfın 30 klibi, **İmzayı izle** ile ilk imza hareketi oynar.
- Prova ek WebGL bağlamı veya ikinci model istemez. Yalnız seçili sınıfın hareket bankası indirilir; azaltılmış hareket tercihinde otomatik oynatma durur.
- Sekiz sınıfta ortak kül tonlaması ve sınıfa özel renk dengesi; Kül Şövalyesinde Blender kaynaklı yemin kayışı ve kafes mührü. Temel anatomiler mevcut modellerdir.
