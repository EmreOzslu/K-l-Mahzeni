# 415 · Standart elit ve patron ganimeti

Ölçü: tek bir öldürmede o renkten en az bir görünür ekipman. Değerler birbirini dışlamaz; toplamın %100 olması gerekmez. Düşen eşya adedi veya garantili tek bir seçim değildir.

| Renk | Elit: eski olasılığa çarpan | Patron: eski olasılığa çarpan |
| --- | ---: | ---: |
| Büyülü | 0,95 | 0,95 |
| Nadir | 0,95 | 0,30 ÷ (24.090 / 45.000) |
| Efsanevi | 1 | 0,11 ÷ (16.360 / 45.000) |
| Eşsiz | 0,30 | 0,03 ÷ (25.346 / 45.000) |

Patron hedefleri ilk mahzen, I. kademe, 3. seviye Kül Şövalyesi ve varsayılan Nadir+ filtresindeki önceki örnekten kalibre edildi. Üst kademe, miktar, şans ve filtre etkileri kendi zarlarını korur. Bunlar sabit üst sınır değildir.

- 415, öldürme bağlamını ve iç içe ölümleri ayırır. Yalnız düşman kaynaklı standart paketleri işler; özel dünya patronları, görev ve korumalı ödüller, normal ekipman, mitik ve ilahi eşyalar, malzeme/para ve misafirler için yeni filtre yoktur. Özel patrona bağlı isimli eşsiz, standart paketten ayrı kalır.
- 66 eritme ve bütçeyi, 53 terfiyi ve saçılma sırasını önce hesaplar. Yeni karar son renge göre alınır. Ayrı zamanlayıcılara dağılsa veya mevsimlik ikinci paket gelse bile aynı öldürmenin aynı rengine tek karar düşer. Engellenen renk aşağı kademeye çevrilmez, yeniden atılmaz.
- Karar, oturum başındaki UID ve pakete özel sayaçtan türetilir; ana rastgele sayı üretecinden yeni değer çekmez. Görünmeyen eşyaların görsel efektleri de yaratılmaz.

## Test

`python3 tools/build.py --check`, `node tools/tests/ganimet415.cjs` ve `python3 tools/tests/game_ganimet415.py`.
İkinci test yerel Chromium için `KM_CHROMIUM` yolunu kabul eder. Kontrol ve aday her düşman tipi için 45.000 kez çalışır. Yerel test sayfasında yalnızca ölümün XP, görev ve görsel/ses adımları yalıtılır; gerçek ganimet zinciri, ertelenen çağrılar, eşya kimlikleri ve renk başına sayaç ölçülür. Bu nedenle görsel ve ses efektlerinin çalıştığı tam oyunun bit düzeyinde RNG eşitliği değil, ganimet yolunun eşitliği sınanır.
