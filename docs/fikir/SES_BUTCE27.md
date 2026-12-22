# Antigravity 27 · İlk ses paketi

23 kayıtlı Foley sesinin 16'sı başlangıçta hazırlanır; 7 isteğe bağlı
varyant ilk kullanımda bir kez yüklenir. Ana silah ve ilk temas kayıtları
önceden hazır kalır. İsteğe bağlı varyant henüz hazır değilse aynı ses
ailesinden kayıtlı alternatif kullanılır.

Çakışan zemin/oda ambiyansı örnekleri orta kalitede 4, düşükte 2 ile
sınırlanır. Oyuncu vuruşları, seslendirme ve yüksek öncelikli kayıtlar
bu kapağa tabi değildir. Durdurulan/başlatılamayan örnek yerini serbest
bırakır; atlanan düşük öncelik aynı oyun rastgelelik tüketimini korur.

`node tools/tests/foley281.cjs` ve `node tools/tests/ambient_sample_budget.cjs`
ile doğrulandı. Genel mikser, tüm sesler için 24 kanal, kategori kısma
veya fiziksel Safari gecikmesi bu paketin parçası değildir.
