# FPS · dekor gruplarının hazırlık yükü (25 Aralık 2026)

Kapsam: yalnız `decBuild17`. Aynı malzeme, renk, indeks/üçgen sırası, konum,
normal, UV ve küre; model, efekt, gölge veya kalite seviyesi düşürülmedi.
Ortak indeksli köşeler bir kez dönüştürülüp nihai tamponlara açılıyor;
standart Float32 dışı öznitelikler önceki Three.js yolunu kullanıyor.
İşlem bölge geçişleri, keşif ve dekor grubu yenilemesinde oluşan CPU/GC
yükünü hedefler; her sabit savaş karesinin FPS'ini artırma iddiası değildir.

- Node / gerçek Three r147: 150 parça, 7.413.120 bayt konum, normal, UV,
  vertex rengi ve sınır küresi birebir. 3 ek parça, normalized/interleaved,
  UV'siz ve indekssiz yol ile mevcut mesh üzerinde yeniden kurulum geçti.
  6 dönüşümlü dörtlü hazırlık ölçümü: önce 95.0–128.8 ms, sonra 19.4–32.7 ms.
- Gerçek oyun mahzeni: 67 düşman, 25 asıl dekor grubu / 88 parça,
  460.944 bayt birebir. Altı ardışık A/B ölçümünde önce 1.3–3.6 ms,
  sonra 1.1–3.1 ms. İkinci koşuda önce 3.3–5.8 ms, sonra 2.3–3.8 ms.
  Aynı gerçek grup geometrilerinin izole WebGL2 normal-malzeme görüntüsü
  A/B/A: 230.400 RGBA baytı ve 5 çizim/420 üçgen birebir. Tam sahnede
  A/A da zamanla değişen 243 kanal üretmişti; tam sahne piksel eşliği iddiası yok.
- 96 sabit savaş adımı: oyuncu, düşmanlar ve RNG birebir, GL/JS hata yok.
  Ayrı oturumlarda 2 çağrı/264 üçgen farkı bulundu; A/A kurulumları da
  değişken olduğundan toplam FPS karşılaştırması yapılmadı.
- Eski P45-03 testi, önceki gölge havuzu düzeltmesi nedeniyle hem eski
  hem yeni kaynakta aynı 66 != 2 beklentisinde duruyor; yeni regresyon değil.
- 62/62 kritik test; kaynak derleme/verify, 473 bağlantı, 1507 özel paket
  varlığı, açık paket ve paket preflight geçti. Gerçek telefon/iPad
  FPS ölçümü yok.

Tekrarlanabilir host kontrolü: `node tools/tests/fps_decor_build.cjs`.
