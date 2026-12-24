# P45-02-NET · Parti ve oda istemcisi

Taban: `599174ffc434f3cf2d2e5abbb9e458c9422e48b7` (ilk birleşik P45 paketi). Yalnız `12c_party.js` ve `81_online.js` içindeki oda/oylama/parti yolları; C7 su/kapı, 12_net/12b_room, sunucu kuralı, gerçek kayıt ve pazar işlemi değişmedi.

## 8 farklı ölçülmüş iş

Chromium 151 gerçek DOM ve localStorage, kontrollü taşıma/saati kullanan A/B: `CHROME=/path/to/chrome-headless-shell node tools/tests/p45_02_net_reliability.cjs`.

| İş | Önce → sonra |
| --- | --- |
| Parti kare döngüsünde boşluk kontrolü | Object.keys(NET.remote) 600 → 0 |
| Aynı görünürlükte sınıf yazmama | classList add/remove 720 → 1 |
| Her oyuncu için aynı bağlantıyı iki kez aramama | NET.peers.find 228 → 114 |
| Bir oylama kontrolünde aynı üye listesini iki kere kurmama | rcAll çağrısı 3 → 2 (gösterim dahil) |
| Değişmeyen oylama geri sayımını yazmama | span textContent 38 → 19 |
| Aynı oturum verisini tekrar JSON çözmeme | 100 → 1 parse; 100 ham okuma korunuyor |
| Oda otomatik dönüş koşulu gerçekleşmeden saklama okumama | bağlıyken 100 → 0 localStorage okuması |
| Eşzamanlı açık oda yenilemelerini birleştirme | 10 → 1 istek |

A/B: 600 DOM HTML dizisi, 38 gerçek çizim zamanlaması, geri sayımın 38 görünümü, geçerli oylama paketleri ve kat geçişi, 100 ham oturum değeri, geçerli Firestore istek gövdesi/sonuçları birebir. Oyunun gerçek C7 su/kapı ve puanlama verisi değişmedi. Bunlar iş sayacı/istek azalması, tüm sahnenin FPS ölçümü değildir.

## 10 güvenilirlik maddesi

1. Aynı kimlikli yinelenen davet oyları ve süreyi sıfırlamaz.
2. Bozuk onay dizisi çökmeye veya geçersiz üye kimliğini işleme sokmaya yol açmaz.
3. Sahte oyuncu kimliği, eski bağlantı nesnesi veya bozuk oy kabul edilmez; gerçek 3 konuk onayı geçer.
4. Bozuk/eskimiş kayıtlı oda değeri açılmaz; aynı ham değer önbelleği başka sekme yazısı/sona erme durumunda doğru davranır.
5. Açıkça ayrılınan oda zamanlayıcısı iptal edilir; göç sarmalayıcısı erken dönse de zamanlayıcı serbest kalır.
6. Bağlanamayan misafirde sayaç 1,2... ilerler; onay gelmeden sıfırlanmaz, bekleme sırasında ayrılma yeniden denemeyi kapatır.
7. Oda listesi paylaşılmış kullanıcı hesabına göre ayrılır; eski isteğin geç cevabı yeni hesabı değiştiremez, çıkış önbelleği siler.
8. Bozuk ağ cevabında daha sonra yeniden deneme mümkün; bozuk oda satırının sayısal alanı arayüze HTML olarak girmez.
9. Konuk oda sahibinin ilanını silmez; oda sahibi ayrılırken token gecikse de sadece odayı kapattığı kodu hedefler.
10. Oda sahibi değişti/ayrıldıysa token bekleyen ilan eski odayı yayınlamaz, normal yayın doğru kodu korur.

Canlı broker, gerçek Firestore, kullanıcı oturumu, iPad/Android donanım FPS testi yapılmadı; yayın veya main işlemi bu dalın işi değil.

## Gerçek oyun regresyonu

Aday yalnız bu iki oyun kaynağıyla yeniden derlendi (`build.py --check`, `--verify --check`: 869 modül ve 409 ses bağlantısı geçti). `party-readiness-checks.mjs index.html`: gerçek oylama işlevleri + korumalı hazırlık sarmalayıcısı, giden/katılan/değişmiş bağlantı ve tekrar oylar geçti. `v10_c7_party_web.py`: iki ayrı Chromium bağlamında şövalye/ Cadı ile 2, 5 ve 12. katlar, aynı yerleşim/çıkış/başlangıç/su/küp/kapı, aynı oyuncu numarasıyla yeniden bağlanma, konuk kapısının salt görünüm olması ve geçersiz paket korumaları geçti; POOL_APPLY_AUDIT 3 gerçek uygulama, REACTION_APPLY_AUDIT 7 gerçek uygulama, MATCHING_FAILURES []. 12_net.js ve 12b_room.js tabanla SHA256 birebir.
