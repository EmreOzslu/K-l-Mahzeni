# 429 · Giyilen her zırh ve miğfer görünür

## Sorun

223'ün sınıf başına 7 zırh ve 7 miğfer kademesi (0–6), yalnız 222'nin adlandırdığı düşüşlerde açılıyordu.

- Bu, zırh/miğferin ~%45'i demek.
- Nadirlik ≤3 şartı vardı; set ve eşsiz eşyalar hariçti.
- İlk katlarda neredeyse yalnız kademe 0–1 çıkıyordu.

Geri kalan her parça aynı varsayılan GLB zırhını gösterdi. Ölçüm: sınıf başına 300 düşüşte zırhın 129'u, miğferin 144'ü tasarımlıydı. Eldiven, çizme ve kemerde 0.

## Çözüm

`x/429_esya_gorunum.js`, `eq170` zincirinde çalışır. Kuşanılan tasarımsız zırh/miğfere bir kez `km222` görünüş etiketi verir (`vis429:1`).

- **Kademe seviyeye göre:** 2/4/7/11/17/24.
- **Nadirlik tavanı:** sıradan 1, büyülü 3, nadir 4, efsanevi 5.
- **Eşsiz/set/nadirlik ≥4:** 24+ seviyede yadigâr (6).
- **Çeşitlilik:** id karmasıyla %22 olasılıkla bir alt kademe; aynı eşya hep aynı görünür.
- **Değişmeyenler:**
  - ad ve temel aynı kalır;
  - `km222.from` eşyanın kendi temelidir, savunma aynı temelden hesaplanır.
- **Dokunulmayanlar:** ilk kıyafet (il 1, 225) ve başka sınıfın parçası.
- **Maliyet:** kare başına yalnız WeakSet bakışı. Kapatma: `SET.gor429=false`.

## Test

`tools/tests/esya429.py`:

- Kül Şövalyesi ve Fırtına Cadısı; il 1 / 3 / 12 / 60.
- Kontroller:
  - görünür dövme zırh;
  - ad, temel ve savunma korunur;
  - tekrar çağrıda iş yok.

## Açık

- Eldiven, çizme ve kemer için kademe tasarımı hiç yok; yalnız GLB parçası aç/kapa.
- Silahlar türe göre çizilir; eşyaya özel silah modeli yok (424 işçilik katmanı hariç).
- Atölyede bu cihazda tasarlanıp `assets/varlik/index.json`'a girmemiş taslaklar repoda değil. Liste boş.
