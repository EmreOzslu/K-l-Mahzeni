# P10 · gerçek body/armor rig sözleşmesi (132, 134)
Ölçüm commit'i 4250221a370c1715575ff2ec950e1b378b871bcc; CPU ve native browser aynı commit. Gerçek emitted index SHA256 a97845735dcd92ad9883850d2fc740cc85d81e3f4ec0cdc08a0703ba5a3e1192. Scope: Kül Şövalyesi / Fırtına Cadısı, iki aktif sınıfın mevcut beden + zırh varlıkları; oyun dosyası değişmedi.

## Sayısal skin ve gerçek 689 geo() CPU kapısı
- Gerçek runtime 183 kayıtları çalıştırılarak 58 paket arasından bu iki sınıfın 15 paketi seçildi. 2 eski class body, 2 yeni 686 body, 2 yeni 689 zırh dosyası dahil 21 GLB. Vendor r147 decoder ile bufferView'lar açıldı; 152 primitive, 326.655 vertex, 1.054.608 indeks. Bütün 21 dosya 53 joint name/order ve sınıf eski body inverseBindMatrices byte eşit; geçersiz joint, weight, position ve index sıfır. Ağırlık toplamı maksimum hata 1,2666e-7 (tol 1e-5). Normalize U8/U16 ağırlık uygun sayısal aralıkta ölçüldü.
- 19/21 joint hierarchy ve rest TRS de aynı. İki 689 armor GLB'sinin export skeleton hierarchy/TRS farklıdır; bu kaydedildi. Runtime 689 zaten bu export skeleton'ı kullanmaz: mesh geometrisini alır, yeni 686 body skeleton/bindMatrix üzerinde bind eder. Aşağıdaki gerçek browser testi bunu doğruladı; export skeleton üzerinden animasyon uygunluğu iddia edilmedi.
- Gerçek kaynak src/js/x/689_zirh_ihtisam.js geo() fonksiyonu çıkarılıp gerçek Three r147 BufferGeometry ve gerçek decoded armor parçaları üzerinde çalıştırıldı: 2 sınıf × 5 slot × 7 rarity × 2 variant = **140/140**. 587.544 merged vertex ziyareti ve 1.857.864 rebased index; raw position/normal/UV/color/skinIndex/skinWeight byte değeri, tür/normalize, index offset, bounding sphere ve tekrarlanan cache geometry identity aynı. Boş veya hatalı kombinasyon yok. Bu CPU yolları gerçek kaynak parçalarıdır; shader/render proof değildir.

## Gerçek emitted oyun / 686–689 iki sınıf × LOW/MID
Yerel Chromium software GL, gerçek emitted game closure, gerçek buildPlayerRig(), eq170(), yüklenen 170/686 body ve 689 armor; synthetic P state, network/socket dışarı kapalı. Yeni oyun/save/server yazımı yapılmadı. Dört mobile emülasyon context'te SET.q low/mid gerçek kontrol edildi. Eski exported zırh skeleton yerine gerçek 686 skeleton kullanıldığı doğrulandı.

| Sınıf / kalite | 5 slot binding | Pose max component hareketi | Görünür pixel aralığı | Hareketli RGBA kanal farkı | Reset |
|---|---|---:|---:|---:|---|
| Şövalye LOW |5/5|0,215094|12.118–12.409|33.437|exact|
| Şövalye MID |5/5|0,215094|12.173–12.640|35.498|exact|
| Cadı LOW |5/5|0,184493|10.733–10.950|29.804|exact|
| Cadı MID |5/5|0,187019|10.750–10.942|30.336|exact|

- 4/4 profile; gerçek 20 slot (armor/helm/gloves/boots/belt) aynı 53-bone skeleton referansı, bindMatrix ve parent. Eski slot layer'ları gizli; yeni body/starter deri-kumaş görünürdür (689 tasarımının parçası). Aynı kuşam tekrarında mesh/geometry/material identity, item JSON değişmez; dispose event 0. Starter'a dönünce bütün yeni zırhlar görünmez ama cache sahipliği korunur.
- Gerçek rig kemiklerinde kontrollü sentetik rest→bend→rest, 12 gerçek render, 191.358 CPU boneTransform vertex ziyareti, nonfinite 0. Şövalye 10 draw / 51.941 triangle, Cadı 12 / 51.196. Hareketli karelerde toplam 129.075 RGBA kanal değişti; dönüş karelerinde tüm RGBA ve CPU vertex bileşenleri başlangıca bit eşit. GL, shader ve page errors sıfır.
- İki fiziksel cihaz değil; Chromium LOW/MID kalite emülasyonu. Tam combat/mocap, IK silah tutuşu, gerçek zırh yüzey kesişimi/clipping ve tüm oyun katlarının görsel taşması ölçülmedi. Bu testte görünürlük/bağlama/poz dönüşü geçti; zırh ile gövde geometrisinin hiç kesişmediği iddiası değildir.

132: sayısal ağırlık/indeks+bone inverse ve canlı 20 slot bağlama kanıtı genişledi. 134: iki kalite × iki sınıf görünürlük ve poz dönüşü doğrulandı; gerçek clipping/oynanış ayrı kalır. 137: yükleme sırasına değişiklik yok. Üretim/file adoptions 0.

Tekrarlama (read-only checkout; çıktılar repo dışında):
    node tools/repo_excellence/assets_rig_contract.cjs "$PWD" /tmp/rig-cpu.json
    node tools/repo_excellence/assets_rig_contract_test.cjs "$PWD"
    python3 tools/repo_excellence/assets_rig_runtime_probe.py --root "$PWD" --chrome "$CHROME" --json /tmp/rig-runtime.json
    python3 tools/repo_excellence/assets_rig_contract_report.py --cpu /tmp/rig-cpu.json --browser /tmp/rig-runtime.json --json /tmp/rig-summary.json

CPU fixture 5/5 (normalizasyon, geçersiz joint/index, ağırlık farkı, gerçek 689 merge); native profile 4/4.
