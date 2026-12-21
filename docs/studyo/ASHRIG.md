# AshRig · Kapalı web beta ilk entegrasyonu

Görüntüsel katman; var olan modelleri, ekipmanı, beceri saatini ve oyun verisini kullanır. Açık demo ve Android kaynak derlemesi bu katmanı almaz.

| Modül | İlk kapsam | Yerel kabul |
|---|---|---|
| Şövalye | Yarma provası ve 14 beceride ikinci el desteği | efd47fb tabanlı beta, 15 beceri × 22 poz; ikinci el kabza hedefi medyan sapması %62 azaldı. Kök konumu, temas saati, harcama ve cooldown eşit. Tek elli silah ve azaltılmış hareket eski yolda. |
| Cadı | Asa ile Kıvılcım ve Ateş Topu | Güncel beta mobil Kıvılcım A/B’de atışlar ve iptal eşit; iki beceri mobil ve Ateş Topu klavyede ayrıca yerel denendi. |
| Köpekgiller | Mezar Köpeği, kurt, tazı | Doğal yürüyüş koşullarında dikey pati temas hatası %38–85 azaldı. Darbe/saldırı/bekleme/azaltılmış hareket/uzak LOD korunuyor. En çok 10 yakın yaratık/kare. |
| Kethra | Balyozun temas sonrası toparlanışı | Gerçek hasar olayı değişmedi; başlangıç uyarısı, alan ve geometri aynı. |

Birleşik yerel beta Mahzen 1’de açıldı ve Yarma/Ezici Darbe modülü çalıştı. Diğer kapsamlar ayrı modül kabulüne dayanır. Fiziksel FPS, Brorest çok oyunculu ve tüm zırh/kumaş çarpışmaları doğrulanmadı. Sonraki kapsam: zırh deformasyonu, kalan sınıf ve boss aileleri.

Geri alma: [beta bağlayıcısındaki](../../ops/cloudflare/account/patch-game.mjs) AshRig çağrısını çıkarıp normal beta paketini yeniden üret. Bir kayıt göçü veya veri değişikliği gerekmiyor.
