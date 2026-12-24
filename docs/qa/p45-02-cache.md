# P45-02 · DOT · GPU aralıkları ve kaynak ömrü

Temel: `599174ffc434f3cf2d2e5abbb9e458c9422e48b7` (P45-01). Yalnız bu dalın
dört kaynak dosyası + testleri; üretilen dosyalar birleşik dalda yeniden oluşturulur.
**5 ölçülen optimizasyon + 5 kalite düzeltmesi**. Yeni mekanik, gölge/ışık
kompozisyonu, hasar, eşya, para, yetki veya kayıt şeması değişikliği yok.

## Ölçüm

| # | Değişiklik | Önce → sonra |
|---|---|---|
| P1 | 904 ışık havuzu/kor: yalnız aktif GPU tampon aralığı | 369.600 → 20.592 bayt (%94,43 azalma) |
| P2 | 691 gölge: yalnız aktif örnek aralığı | 44.800 → 13.920 bayt (%68,93 azalma) |
| P3 | 633 aynı bölge geçiş dizisinin iskelet/önbellek süpürmesi | 20 anlık kapatma → 20 yerine 1 tarama/zamanlayıcı; dağınık son iki kapatma ayrıca iki aralığa yayılır |
| P4 | 633 geçici efekt temizliğinde zaten ziyaret edilmiş sahne alt ağacını tekrar gezme, tekil materyal için dizi üretme | 407 → 306 düğüm ziyareti; bırakılan materyal aynı 1, canlı/park edilmiş paylaşılan materyal aynı kalır |
| P5 | 13 artık kapanmış bölgelerin su haritasını her XTICK'te hareket ettirmeme, GPU sahipliğini bırakma | 28 bölge testinde 40 → 5 hareketli harita; 83 artık harita bırakıldı, paylaşılan son harita ve kale korunur |

P1/P2 gerçek r147, Chromium 131 ve 151, WebGL 1 ve 2 + SwiftShader. 35
adımlı testin 29 çizilmiş karesi/model/sürüm; 5.701.632 RGBA kanalında 0 fark,
çizim/üçgen/ilk GPU ayırma değerleri, RNG ve örnek durumları eşit. Işık ve
gölge gerçekten görünür/değişken. GL hatası 0. Tampon gönderim miktarı fiziksel
FPS değildir. P3/P4 aynı işlem/aynı girdiyle çağrı ve düğüm sayımı, zaman
ölçümü iddiası yok. P5 gerçek oyun kaynak ömrü testi de aşağıda.

## Kalite

- Q1 904: NaN z ışığı artık örnek matrisine NaN yazmıyor.
- Q2 691: 0,2 saniyelik aday listesi içinde rig sökülürse tek gölge grubu kapanmıyor.
- Q3 633: geometri dispose olayı istisna verirse sahiplik kaydı silinmiyor;
  sonraki süpürmede yeniden deneniyor ve bırakılıyor.
- Q4 Su: 40 kayıt sınırının eski ama hâlâ park edilmiş kale suyunu dondurması
  giderildi. 28 bölgedeki aynı kale x offset 0,0192 yerine 0,043008: doğru
  kare adımları korunuyor, olağan üç bölgelik senaryoda renk/UV ve hareket tam eşit.
- Q5 Su: eşleme çağrısı istisna verirse "uygulandı" işareti kalmıyor; sonraki
  bölge girişinde başarılı şekilde yeniden uygulanıyor (önce false, sonra true).

## Tekrar

```sh
KM_CHROMIUM=/path/chrome KM_GIT_BASE=599174ffc434f3cf2d2e5abbb9e458c9422e48b7 node tools/tests/p45_02_cache.cjs
node tools/tests/perf632.cjs
python3 tools/build.py --check
python3 tools/build.py --verify --check
KM_CHROMIUM=/path/chrome python3 tools/tests/p45_02_cache_web.py BASE CANDIDATE
```

Native test yalnız yerel iki ayrı tarayıcı bağlamı, yapay Şövalye ve birinci
kat gerçek oyun girişinden. Test amaçlı bir küçük su düzlemi gerçek sahneye
konur; oyun kaynaklarındaki goTown/switchZone/disposeZone çağrıları işletilir.
Çevrimiçi sunucuya erişim yok. Tam turda RGBA renk değeri 10273984,
repeat [2,1], ilk offset [0.001344,0.000784], park offset [0.002304,0.001344],
dönüş [0.003072,0.001792] iki sürümde birebir. Kapanınca eski sürüm referansı
tutuyor, sonraki tick'te hareket ediyor ve dispose 0; yeni sürüm referansı
bırakıyor, hareket yok ve dispose tam 1. Bölge kapanışı, kale ve 633
süpürme sayısı 1 her iki sürümde aynı. Gerçek oyuncu verisi kullanılmadı.
İlk ikinci-kat denemesi sentetik erişim engeline takıldığı için kat açılmış
sayılmadı; gerçek kaynak kapanış yoluna geçildi. Fiziksel telefon/iPad/PC
FPS, uzun savaş termal ölçümü, multi-telefon testi yapılmadı.
