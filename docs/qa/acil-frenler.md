# Acil frenler: altı dar kurtarma

| Kilitlenme | Müdahale |
|---|---|
| Portal görseli gecikiyor veya kurulamaz | Eski bölge/karakter/ölüm bağlamındaki çağrı iptal edilir. Görsel katman hata verirse portal kendini kilitlemez. |
| Yükleme kartı ilk kareyi veya geçiş zamanlayıcısını alamıyor | Yalnız o yükleme kartının bekleme kilidi kaldırılır. Eski çağrı sonradan çalışmaz; oyuncu yeniden deneyebilir. |
| Mahzene dönüş konumu artık duvarın içinde | Önce kayıtlı nokta, olmazsa aynı mahzenin orijinal girişi. İkisi de kapalıysa kasabada kalınır. |
| Fare bırakma hareketi tarayıcı dışında kaybolmuş | Sonraki gerçek fare olayı yalnız bırakılmış fare düğmelerini düzeltir. Klavye, dokunma veya kontrolcü temizlenmez. |
| Görünmeyen ruh/kapı menüsü oyunu duraklatıyor | Sadece gerçek seçim görünmüyorsa bayrak temizlenir. Açık seçim veya arka plan sekmesi korunur. |
| Kazanılmış bekçi sandığı duvar içinde veya çift çağrılmış | Yalnız doğacağı hücre kapalıysa en yakın doğrulanmış zemine konur. Aynı sandık ikinci defa anahtar ya da ödül vermez. |

Yeni ödül, ilerleme atlama, otomatik zafer, otomatik kayıt geri sarma veya kast sıfırlama eklenmedi. Hali hazırda görünür yükleme kartlarının süreleri ve normal, geçerli dönüş noktaları değişmez.

`node tools/tests/acil_fren.cjs` (26 denetim); `node tools/tests/loadcard297.cjs` (normal açılış, yatay/dikey, görünür süre, gerçek zaman aşımı ve geç geri çağrı). Mahzen 1 kazanılmış sandığı ve Mahzen 2 geçişi korumalı test paketinde tekrar denendi.
