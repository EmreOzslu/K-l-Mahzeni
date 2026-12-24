# P45-03 · Girdi yaşam döngüsü

Taban: `5dcf095cf3125657491ef61df9f1f64c0f853bd6`. Yeni tuş, HUD tasarımı, beceri zamanlaması, hasar veya tuş yerleşimi yok. **6 ölçülmüş optimizasyon + 8 ayrı hata düzeltmesi = 14**. Paket 01/02'nin menü, kumanda-harita ve genel zamanlayıcı işlerini tekrar saymadık.

## Ayrık çalışma yükleri

Gerçek Chromium 151 DOM'u, native CDP dokunma ve üretim modülleri; oyun kumandası tarayıcı API fixture'ıdır. Aynı girişlerin sonuçları korunur.

| Darboğaz | Eski → Yeni |
|---|---|
| Boş girdi bekçisinin bağlı olmayan kumandayı sorgulaması | 600 bekçi adımında navigator.getGamepads 600 → 0. Takılı kumanda veya orphan girdisi varsa eski kontrol korunur. |
| Odak değişiminde geçici klavye değer dizisi | 50 focusin işleminde Object.values(INP.keys) 50 → 0. Aynı tuşlar/sıfırlama. |
| Standart olmayan kumanda seçiminin ikinci taraması | 80 sorguda connected alanı 560 → 480; ilk bağlı fallback ve standart kumanda önceliği birebir. |
| İkincil kumanda koparken iki kez tarayıcı API'si | 2 → 1; ilk kumanda, aktiflik ve skill hold aynı. |
| Pasif beceri düğmesi ve gizli padbar sınıfına gereksiz DOM yazımı | Gerçek MutationObserver, 60+120 çağrıda class mutation 420 → 2; son sınıflar ve input state birebir. |
| Aynı iş içinde üst üste boş touchend olaylarının kuyrukları | 20 olayda 0/140 ms callback toplam 40 → 2 (20→1 ve 20→1); ilk temizleme gecikmesi ve son durum aynı. |

## Sekiz gerçek güvenilirlik düzeltmesi

Aşağıdaki fixture'larda eski gerçek modüller hata üretir, yeniler düzeltir:

1. Aynı callback hem pencereye hem metin kutusuna kayıtlıyken kutudan kaldırma, yanlış sarmalayıcı nedeniyle çalışmıyordu. Wrapper artık belirli EventTarget'a ait; kutu dinleyicisi kaldırılır, pencere klavye filtresi değişmez.
2. Eski touchend snapshot'ı yeni parmak başladıktan sonra onun beceri hold'unu ve pointer kaydını kesebiliyordu; ertelenmiş iş yalnız en güncel giriş nesline sahip.
3. Hareketsiz analogla basılı kumanda becerisi Y16 dokunmatik temizleyicide silinebiliyordu; tuş sahipliği artık slot bazında korunur.
4. İlgisiz klavye tuşu basılıyken orphan dokunmatik becerisi hiç temizlenmiyordu; gerçek klavye slotu korunurken orphan bırakılır.
5. Önceki lostpointercapture timer'ı yeniden kullanılan pointer ID'sini yeni girişten silebiliyordu; per-pointer sahiplik korunur.
6. Aynı beceri klavyeden basılıyken eski dokunmatik capture-loss temizliği onu kesebiliyordu; yerel klavye/kumanda sahipliği korunur.
7. Eşzamanlı kalem + dokunmatik iptalinde diğer kalemin aktif pointer kaydı ve hold'u silinebiliyordu; dokunmatik liste kalemi temizlemez.
8. Gerçek fare hareketinde sol düğme serbestken mDown zaten false ise stale forceAtk kalabiliyordu; gerçek buttons bilgisi ikisini de temizler.

Blur/pagehide/ekran değişimi de önceki bekleyen temizlik neslini geçersiz kılar. Cast, skill buffer, input cooldown veya simülasyon kuralları değiştirilmez.

## Kapılar

- `KM_CHROMIUM=/path/chrome-headless-shell node tools/tests/p45_03_input.cjs` — gerçek browser A/B 6 sayaç, 8 eski hata tekrarı, normal CDP touch down/up state birebir, pageerror 0.
- `tools/tests/polish45_controls.cjs` — mevcut 11/11 controller disconnect, neutral rearm, modal/drawer, focus typing ve joystick regresyonu geçti.
- `tools/tests/mobile_touch_qa.py` — taban ve yeni gerçek birleşik oyun, Chromium Android web ve APK emüle profillerde sandık etkileşimi, çoklu dokunma, joystick capture kaybı/yenisi, touch cancel, basılı klavye ve hidden reset geçti; pageerror 0.
- Üretim build.check ve verify_outputs 869 modül/409 ses; korumalı patch-game gerçek çıktı, input-intent 9 politika + emitted 954/008 güvenlik ve discrete priority geçti.
- Fiziksel kumanda, telefon/iPad FPS, gerçek Android APK ve uzun donanım testleri yapılmadı. Bu değişiklikler ölçülen tarayıcı işlem sayıları, genel FPS garantisi değil.
