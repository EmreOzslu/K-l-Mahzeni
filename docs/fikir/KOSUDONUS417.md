# 417 · Kül Şövalyesi / koşarken yön değiştirme

Kasabada başlangıç takımı, sırtta kalkan ve Kül Kılıcı ile koşan Şövalye,
analoga veya tuşa gelen yeni yönü göğüs, omuz ve kollarıyla izler.
Dört ayrı **üst beden geçişidir**. Yeni bir koşu döngüsü ya da dört tam beden
hareketi değildir. 379/389 kalça, bacak, taban ve adım saatini yönetmeye devam eder.

| Yön | Atölye kaydı | Örnek aralığı¹ | Süre |
|:--|:--|--:|--:|
| 45° sol | Male1_C12_RunTurnLeft45 | 10–28 | 396 ms |
| 45° sağ | Male1_C15_RunTurnRight45 | 6–24 | 408 ms |
| 90° sol | Male1_C11_RunTurnLeft90 | 11–31 | 502 ms |
| 90° sağ | Male1_C14_RunTurnRight90 | 10–28 | 462 ms |

¹ Sıfırdan sayılan Atölye örnekleri, iki uç dahil. 78 örnek × 11 eklem
(omurganın üç bölümü, boyun, baş, iki köprücük, iki üst kol ve iki ön kol).
Her kayıt ayrıdır; sağ/sol aynalama yok. Koşunun kendi kol ritmi baskındır.
Kaynak eğilmesinin yönü, seyahat hattına göre ölçülür. Dünya konumu ve
dönüş hızı aktarılmaz. Dönüş yarıda kesilirse katkı 112 ms içinde bırakılır.
LOW, azaltılmış hareket, diğer sınıflar, çatışma ve farklı ekipmanda devreye girmez.
Geri dönüş anahtarı: `SET.kosuDonus417=false`.

Kalkan çizilirken 388'in sırt bağlantısını izler. Ana iskeletin eski
`bones7` yumuşatıcısı, dirsek altındaki kalkanın yerel dönüşü büyükse tüm bedeni
yavaşlatır. Bu yüzden sonraki görsel güncellemeden önce yalnız bu hareketin
kalkana verdiği çizim dönüşümü ayrılır. Girdi, kök, kamera, kalkan montajı veya
hareket hızını telafi etmek için ayrı bir yönlendirme kullanılmaz.

**Kaynak:** [The Ohio State University / ACCAD Open Motion Project](https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data),
[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
Değişiklikler: zaman penceresi seçimi, yürüyüş hattı ayrıştırma, Şövalye
iskeletine uyarlama, zaman eşleme, karıştırma ve 16 bit sıkıştırma.
Ham BVH dağıtılmaz. Üretici, dosyaları mevcut Atölye verisiyle karşılaştırır.

## Yeniden sınama

```sh
python3 tools/build.py --check
python3 tools/build.py --check --verify
python3 tools/mocap_kosudonus417.py
# İsteğe bağlı ham kaynak doğrulaması:
python3 tools/mocap_kosudonus417.py --archive /path/to/Male1.zip
node tools/tests/kosudonus417.cjs
python3 tools/tests/game_kosudonus417.py
KM_417_PROFILES=mid KM_417_CUTS=1 python3 tools/tests/game_kosudonus417.py
```

Tarayıcı ölçümü: yerel Chromium, 851×393 dokunmatik ekran benzetimi,
oyunun gerçek başlangıç ekranı, kasaba ve GLB. Yerel test koridorunda
aynı 60 Hz girişle modülsüz ve modüllü sürümler karşılaştırılır.
Kaynakla karşılaştırma 0,55 üzerindeki katkı karelerinde aynı fazdaki
boyun–kalça eğimi ve omuz doğrultusunun mutlak açı hatasıdır.
Fiziksel telefon veya FPS ölçümü değildir.
