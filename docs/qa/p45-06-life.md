# DOT P45-06 · Rehber girdi/boş iş yaşam döngüsü

Taban `68351ef218465d3f5251c1ee5ff489553d7b07dc`. Yalnız 131'in
mevcut rehber girdi/ipuçları zamanlaması. Rehber metni, içerik, HUD,
tuş ataması, savaş, kayıt veya ekonomi değişmedi. P45-03 genel hold/
gamepad guard işi ve P45-05B 68/153 yaşam döngüsü tekrar sayılmadı.

## Üç ayrı ölçülmüş optimizasyon

- Rehber görünmüyorken 600 gerçek kaynak tick'inde 25 idle callback
  (boş DOM araması) → 0. Aktif rehberde eski 400 ms zaman eşiği ve
  zaman aşımı 250 ms aynı. Bekleyen tek iş sırasında 100 ek saat
  okuması → 0 (aynı scheduler'ın alt ölçümü, ayrı sayılmadı).
- Rehber yokken 600 updatePad çağrısında yalnız rehber sarmalayıcısının
  fazladan PG131 sorgusu 600 → 0, alttaki girdi çağrıları 600 → 600.
  Kontrollü girdide kimlik araması 50 → 625 (layout okuması yok);
  gerçek Chrome 159 boş Gamepad API ile aynı sırada 11×10000 A/B
  ve ters sıralı ölçüm medyanı 22,9 → 14,6 ms; ek native sorgu
  111000 → 0, alttaki gerçek sorgu 111000 → 111000. Donanım FPS'i değil.
- Var olan rehberde yeni ▲ kenarında görünürlük layout okuması
  2 → 1, aynı native DOM click, ses fonksiyonu çağrısı ve PAD.prev.

## Bir güvenilirlik düzeltmesi

Gizli sekme/pagehide ile bekleyen rehber idle/timeout işi iptal
edilir; cancelIdleCallback olmayan ortamda eski callback teslim
edilse bile token kontrolü DOM'a dokunmasını önler. Gerçek tarayıcı
DOM fixture'ında eski callback gizli durumda Esc kbd ekler/1 layout
okur; aday 0 yazım/0 layout. Dönüşte normal 400 ms eşiğinde aynı
Esc ipucu, pad ▲/dokunma boş ipucu. Timeout fallback ve BFCache
olay benzetimi de aynı.

`KM_CHROMIUM=/path/to/chrome node tools/tests/p45_06_life.cjs`:
üretim kaynak son bölümü, gerçek DOM ve kontrollü timer; gerçek
Gamepad API boş tarayıcı ölçümü; ayrı sentetik controller kenarı.
Rehberin ilk görünme/girdi anı, kart içeriğinin yeniden yazılması,
tut25 (iç içe DOM), yakın etkileşim, panel, diyalog, hold ve tekrar
kenarlarında atlanan aktivasyon yok. 3 başarılı skip ve aynı 3 ses
çağrısı; alttaki girdi ve PAD.prev aynı. Fiziksel controller/iPad/
telefon veya sıfır FPS drop garantisi değildir.

## Birleşik oyun kapıları

- İzole kaynak derlemesi `build.py --check` ve `--verify --check`
  geçti (882 modül/407 dış ses, 409 mevcut bağlantı; üretilen
  dosyalar lane patch'ine dahil değil).
- Mevcut 591 adım/iksir/ayar testleri, Chromium `polish45_controls`
  11/11 ve `polish49_controls` önceden dondurulmuş focus/tele
  hash/bütçe kapıları geçti. Eski 49 testinin "önceki optimizasyon
  tabanından kesin daha az" A/B sayacı zaten optimizasyonu içeren
  68351 tabanıyla eşit olduğundan beklenildiği gibi kırmızı; doğru
  dondurulmuş regresyon kapısı yeşil.
- `P45_BASE_HTML131=... P45_NEXT_HTML131=... KM_CHROMIUM=... node
  tools/tests/p45_06_life.cjs`: gerçek üretilmiş oyunda aynı gerçek
  `rehTick96` ilk adımı, "Walk to the well" metni ve Esc ipucu
  birebir. Gerçek klavye Esc bitirir; sentetik Gamepad API gerçek
  updatePad ile ilk ▲ bitirir, yeniden açılan kartta basılı ▲ tekrar
  bitirmez, bırak/yeni bas bitirir, kuyu yakını normal etkileşime
  öncelik verir ve kapatılan etkileşim bağlamından sonra yeni ▲
  bitirir. Taban/aday tüm reh/on/hidden/prev durumları birebir,
  0 pageerror. Fiziksel kumanda değil.
- Tekrarlanan native boş Gamepad API ölçümü 34,3 → 18,3 ms medyan;
  ortam gürültüsü nedeniyle genel FPS çıkarımı yapılmaz.
