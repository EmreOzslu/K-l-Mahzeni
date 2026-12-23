# DOT P45-02 · Yerel kayıt / yedek akışı

Taban: `599174ffc434f3cf2d2e5abbb9e458c9422e48b7`. Yalnız yerel kayıt
zamanlayıcısı ve eski/üç kuşak yedek akışı, bulut otoritesi veya veri biçimi
değişmedi. Bu hat **4 ölçülmüş optimizasyon + 10 somut güvenilirlik
düzeltmesi = 14** verir; regresyon testleri ayrıca özellik sayılmadı.

## Dört performans değişikliği

Gerçek Chromium 151 Storage API/DOM, deterministik test saati ve zamanlayıcı
kuyruğu. Eski ve yeni üretim modülleri aynı sentetik kayıt ve akışta çalıştı.
Beş koşulun ham storage anahtarları ve değerleri birebir.

| İş | Eski → Yeni |
|---|---|
| Aynı ham kaydın iki yedek zamanlayıcısında yeniden ayrıştırılması; tek girişli, 262144 karakter sınırlı metadata önbelleği | 140 eşya, 60 değişmeyen yedek turunda JSON.parse 300→181 / 16.185.480→9.972.728 karakter; 60 değişen kayıtta 300→240 / 16.185.450→13.052.980 karakter |
| Mevcut eski yedeğe aynı baytları yeniden senkron yazmama | 60 değişmeyen turda setItem 126→66 / 6.770.004→3.637.524 karakter; 60 ek getItem (başka sekmede silinen yedek yeniden oluşturulabilir), değişen kayıtta yazım 120→120 |
| Çanta özeti için geçici filtre dizisini oluşturma | 60 değişen kayıt, 8400 filtre girdisi→0, çanta sayısı ve ham yedekler aynı |
| Bekleyen idle iş ile ek zamanlayıcıları birleştir; doğrudan okuma/yazma sonrası artık çalışması gerekmeyen işlemi iptal et | 20 ek save çağrısı: timeout 2→1, idle 2→1; bir gerçek yazım, 3773 karakter birebir. Senkron okuma flush'ında eski boşta iş 1→0 çalışır (iptal 0→1). |

1000 eşyali, 262144 karakterden büyük ham kayıt önbelleğe alınmaz. Üç turda
parse 15→15, yazım 6→3, filtre girdileri 3000→0; ham yedekler aynı.
Bu senkron JSON/storage ve kuyruk yüküdür, genel savaş FPS ya da gerçek
telefon/iPad performansı değildir.

## On pürüz ve güvenlik düzeltmesi

1. Aynı ada sahip sessionStorage anahtarı localStorage bekleyen kaydını
   iptal etmez (önce kirli işlem kayboluyordu).
2. Kota/yazma veya kaldırma hatasında bekleyen kayıt yanlışlıkla
   temizlenmez; sonraki normal flush tam kaydı yazar.
3. Arka plan/pagehide ve boşta flush, geri yükleme korumasını atlayan
   eski fonksiyon yerine güncel `__saveNow` sarmalayıcısını kullanır.
4. Önceden iptal edilmiş idle callback yeni kirli kaydı erkenden tüketemez.
5. Hem eski hem üç kuşak otomatik geri yükleme adayının hydration'ı
   başarısızsa orijinal bozuk ham kayıt geri bırakılır; geçerli sonraki
   aday aynı asıl yedekle denenir (önce başarısız aday ana kayıt olabiliyordu).
6. Açık yedek listesi başka slota veya listeden sonra değişen yedeğe
   yanlışlıkla restore onayı vermez.
7. Okunamayan ham yedek manuel restore'a gönderilmez.
8. Bozuk yedek zarfındaki metadata geçerli ham kayıttan yeniden oluşturulur;
   seviye HTML'ye metin olarak çıkar.
9. Bozuk ham A/B daha eski kuşağa dönmez; sağlıklı mevcut kuşak korunur.
10. Prototip alan adları (ör. constructor) oyun sınıfı sayılmaz; bozuk
    kaydı sağlam yedek diye saklamaz.

## Kapılar

`CHROME=/path/chrome-headless-shell P45_GAME=/path/index.html node tools/tests/p45_02_save_runtime.cjs`
gerçek Chromium Storage/DOM ile 5 A/B bayt paritesi, 18 kalite/regresyon
fixture'ı ve 13 eski hata yeniden üretimi, ayrıca derlenmiş oyun modülü
ile native `newPlayer`, `makeGear`, `loadSave` ve `kytTick263`: sağlıklı
lv23 / 8 eşya, eski lv20 boş çanta yedeğine rağmen değişmedi; bozuk A
hydration'ı sonrası geçerli B aynı lv23 / 8 eşya ve birebir ham kaydı
geri getirdi; `_bozuk263` orijinal bozuk kayıt, hata 0.

Ayrıca tam build + verify/check (869 modül, 409 bağlantılı ses), korumalı
`patch-game.mjs` çıktı üretimi; 35 C4 fixture, canonical status, 10 scope
fixture, 423 local epoch (native ve birim), native P45 canonical A/B
(ham server/yerel/revizyon/taslak birebir, 9 güvenilirlik), native
`kayit_ganimet_web.py` bozuk/sağlam slot ve ganimet testi geçti.
Yalnız sentetik fixture; gerçek oyuncu kaydı ve canlı yayın yok.
