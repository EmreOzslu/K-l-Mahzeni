# P45-02 · Zamanlayıcı ömrü ve boş kareler (700)

Taban: doğrulanmış P45-01, `599174ffc434f3cf2d2e5abbb9e458c9422e48b7`.
Yalnız mevcut zaman orkestrasyonunun kaynak kodu. Görünüş, oyunun
mekanik formülleri, arayüz ve ses değiştirilmedi.

## 3 ayrı ölçülmüş optimizasyon

| İş | Önce | Sonra | Korunan |
|---|---:|---:|---|
| Boş RAF'te MessageChannel işi | 600 | 19 | viewport getter 42→42, 600 kare |
| Bekleyen gönderiyi birleştirme, 30 gecikmiş RAF | 30 mesaj | 1 mesaj | 80 callback, kuyruk 0 |
| İptal edilen zamanlayıcıyı kuyruktan anında çıkarma | 1000 canlı kuyruk referansı | 0 | iptal callback 0→0 |

Viewport getter'ları takılamayan tarayıcı senaryosunda boş gönderi 600→0
(okuma 2→2). Bu ilk maddenin alt durumu, ayrı sayılmadı. Gerçek Chromium
151'de 1,8 saniye boş sahne: 108→3 mesaj, 109→109 RAF, aynı 1280×720.
Bunlar frame başına gereksiz iş ve canlı referans sayısıdır; fiziksel
cihazda FPS veya tüm oyun savaş süresi iddiası değildir.

## 6 güvenilirlik düzeltmesi

- Ortak native timer ID alanında `clearTimeout(interval)` kuyruktaki
  callback'i de engeller (önce çalışıyordu).
- ID'nin sayısal dize dönüşümü native davranışa uygun; `clearInterval(String(id))`
  artık kuyruğa sızmıyor.
- Strict callback'in native `this===window` bağlamı ve argümanları korunur;
  önce false, sonra true; argümanlar iki tarafta aynıdır.
- RAF >250 ms durduğunda daha önce kuyruğa düşmüş interval yeniden
  native fallback'te işlenir. Önce sonraki frame'i bekliyordu; sonra
  frame dönmeden tamamlandı, yeniden çalışmadı.
- Sekme gizlendiğinde bekleyen işleri bir sonraki RAF'a bağımlı bırakma;
  frame bütçesi dolarsa ayrı MessageChannel görevi kalanları yürütür.
- Bir callback hata atınca normal browser error bildirimi yapılır, diğer
  callback aynı mesajda devam eder. Önce sonraki frame'e kalıyordu.

## Tekrar

`node tools/tests/p45_02_timer.cjs` — kontrollü saat, RAF, MessageChannel,
80 callback paritesi, 1000 iptal, 1,5ms frame bütçesi, gizli kuyruk,
hızlı timer (<60ms) ve ?c700=0 bypass, resize.

`CHROME_BIN=/path/to/chromium node tools/tests/p45_02_timer.cjs --web` —
gerçek Playwright Chromium timer, DOM, native MessageChannel; strict
callback bağlamı, iki native iptal türü, stall ve hata. Yalnız bu
lifecycle senaryolarında RAF test tarafından kontrol edilir. Tam
oyun savaş/oynanış kapısı birleşik paket koordinatörüne aittir.
