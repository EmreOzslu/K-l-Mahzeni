# 1090/76 · geç yüklenen NPC gövdesi ve eski aura çakışması

Taban `795dfb871ebe22df13dd95ca8af9b505727707c4`. Son Claude değişikliği, kasabadaki görev vurgusunu yalnız Sigrun'da tutuyor; diğer NPC auralarını azaltıyor. Gerçek kasaba henüz 1090 terzi gövdesi gelmeden açılınca, 76 eski mesh üzerinde 25 dış hat çocuğu önbelleğe alıyor. 760 yeni deri gövdesini giydirdiğinde 1090d, eski `it._g76` zaten bulunduğu için yeni malzemenin vurgusunu bağlamıyor. Eski gövdeden en az bir dış hat çocuğu kalıyor; Sigrun ışığı 0,0001 değerinde takılı kalıyor.

Çözüm: 1090c gövde geçişinde, yalnız ilgili NPC köküne ait eski 76 vurgusunu geçersiz kıl; eski 76 çocuklarını ayır, ortak geometri/malzemeyi dispose etme. 760 eski gövdeyi kaldırdıktan sonra mevcut 1090d vurgusunu yeniden bağla ve önceki yakınlık durumunu koru. Başka etkileşimlerin cache'i, çizimi, görevi, hareketi veya yeni aura tasarımı değişmez. Model yüklenemezse önceki gövdenin vurgu yolu tekrar kurulur.

## Gerçek tarayıcı kanıtı

Sigrun gerçek kasabada terzi gövdesinden önce vurgulandı, ardından oyunun kendi HALK1090.giy ile giydirildi.

| | Eski | Düzeltilmiş |
|---|---:|---:|
| Geçiş öncesi eski 76 dış hat çocuğu | 25 | 25 |
| Eski cache tekrar kullanılıyor | evet | hayır |
| Kalan eski dış hat | 1 | 0 |
| Yaklaşırken yeni malzeme gücü | 0,0001 | 6 |
| Uzaklaşınca yeni malzeme gücü | 0,0001 | 2 |

Sabit kamera, gerçek oyun sahnesi: uzak/uzak/yakın/yakın/uzak, 673.904 RGBA baytında farklar 0/0/7.651/7.651/0. Her kare 85 çizim çağrısı ve 212.497 üçgen; GL 0, JS 0. Böylece yeni Sigrun aurası gerçekten görünür oluyor ve durum geri dönüyor, ek geometri çizimi gerekmiyor. Kullanıcı kaydı yok.

`KM_CHROMIUM=/path/to/chrome python3 tools/tests/aura_cache1090_web.py`
