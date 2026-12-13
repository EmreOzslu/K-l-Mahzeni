# 393 · Düşman üzerindeki vuruş noktası

- Mahzende doğrudan oyuncunun yakın dövüş darbesinde ışık/kıvılcım gövdeye oturur. Uygun silah izi örneği varsa son görünen örnek; yoksa saldıran ile hedef arasındaki güvenli giriş tarafı kullanılır. Bu, mevcut hasar tespitine yazmaz.
- Hayatta kalan düşman darbe yönünden gövdesini/omzunu kısaca geri alır. Oynanış iskeletine birikimli transform yazılmaz. Boss ve lordun gövde tepkisi daha sınırlı.
- Fiziksel bitirici, desteklenen sıradan/büyülü humanoid iskelette gerçek görünen kolu ve varsa üzerindeki silahı; yalnız yüksekteki uygun izde başı ayırabilir. Canlı modelin birleşik parça kopyası da güncellenir. Var olan ateş/buz/yıldırım ölümleri, boss, lord, elit, hayvan ve farklı bağlı GLB gövdelerinin mevcut ölüm akışı korunur.
- Aynı anda düşük/orta/yüksek profilde en fazla 1/2/4 yeni parça; mobilde en fazla 2. 0,77 saniyede kaldırılır. Temas parçacıkları eski efekt sayaçlarından ayrı 32–80 yuvalı tek havuzda. Yeni zemin izi yok. Vuruş hissi kapatılırsa, düşük efekt kapatma tercihinde veya hareketi azalt erişilebilirlik ayarında yeni katman kullanılmaz.
- Kaynak: oyun içindeki kendi iskelet, silah ve parçacık varlıkları. Yeni üçüncü taraf dosyası yok.

`python3 tools/build.py --check`, `python3 tools/tests/game_isabet393.py`. Tarayıcı fixture'ı gerçek spawnEnemy, dealHit ve killFX akışını çalıştırır. Aynı başlangıç tohumuyla A/B; hasar, konum, can, tecrübe ve rastgele sayı tüketimi eşitliği; ters taraftan farklı kol, silahlı kol, ölüm dışı darbe, kalkan bloklaması, ateş ölümü, kısa parça ömrü ve azaltılmış hareket. Fiziksel cihaz veya bütün becerilerle baştan sona oynanış testi değildir.
