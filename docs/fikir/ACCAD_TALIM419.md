# Gerçek mocap: Kül Şövalyesi kasaba talimi

26 ayrı ACCAD Male1 hareketi, 416'daki 74 özgün/temel hareketin yanına eklenir.
Her birinin kimliği, orijinal dosyası, kaynak ve hedef özetleri ile ölçüm
notları kayıtlıdır. Aynalanmış veya hızlandırılmış kopyalar ayrı sayılmaz.
Toplam 100 **talim hareketidir**, 100 etkin savaş becerisi değildir.

Kaynak: [ACCAD Open Motion Project, Ohio State University](https://accad.osu.edu/research/motion-lab/mocap-system-and-data), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
Kayıtlar yeniden hedeflendi, örneklendi ve kasaba için yerelleştirildi.
Hareketin tüm gövde ritmi korunur; kamera ve oyun konumu sabit kaldığından
uzun yürüyüş yolları yerinde talime uyarlanır (yatay zarf 0,28 m).
Talimdeki yerinde adımlar, oyunda yürüyüşün ayak kilidi kanıtı değildir.

`Ayarlar → Şövalye Talimi → Gerçek mocap (ACCAD)`. Eski dört eylem
durumu ve oynanış ayrı kalır; alınan hasar ve oyuncu girdisi talimi kapatır.

## Yeniden üretim

`python tools/mocap_talim419.py Male1.zip assets/hero/sovalye.glb editor/mocap/index.json town`
JSON çıktısındaki `accad419` listesi çağdaş 416 paketiyle birlikte yüklenir.
Arşiv, oyun indirmesine dahil değildir. `report` kabul/ret ölçülerini,
`proof` gerçek geometri kontrol paftasını verir.
