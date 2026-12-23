# DOT P45-C · Kayıt güvenilirliği
Temel: 4a0cb231; yalnız sentetik pilot hesabı ve gerçek Chromium localStorage/DOM; fiziksel cihaz FPS ölçümü değildir.

## 3 ölçülen işlem azaltımı
Aynı 140 eşyadan oluşan sentetik kayıt, 60 çalışma bildirimi, 1 flush.
1. Modül ömrüyle sınırlı, en çok dört kayıt ve kayıt başına 256 Ki karakter, değişmez ham dizgi anahtarıyla ayrıştırma/normalleştirme: parse 246→2, stringify 124→1.
2. Başarıyla yazılmış aynı oturum taslağını tekrar yazmama: native setItem 61→1. Kota hatası sonrası yeniden deneme ve ACK sonrası silme korunur.
3. Depolama proxy descriptor erişimindeki çift getItem kaldırıldı: 120 ayar üzerinde keys + descriptors 480→240. Taslak sayacı geçici dizi üretmeden aynı kapsamı tarar (ek kazanç olarak sayılmadı).

A/B tarayıcıda sunucu ham verisi, revizyon, çalışma ham verisi, checkpoint, taslak adedi, storage anahtarları ve descriptor değerleri birebir aynı. Native API çağrı sayıları ölçüldü; süre/fps iddiası yok.

## 6 güvenilirlik pürüzü
- Geçersiz/bozuk yuva komutu varsayılan karakteri açmaz.
- Başka cihazda silinen karttan eski silme talebi, doğrulanmış mevcut kartı gösterir; boş yuva yeniden etkinleşir.
- Oluşturma öncesi dolan yuva yeniden gösterilir ve işlem yapılmaz.
- Doğrulanamayan yuva kartı kaldırılıp işlem engellenir, açıklayıcı uyarı çıkar; doğrulanmış yenileme onu tekrar kullanılabilir kılar.
- Online/görünürlük eşzamanlı doğrulaması birleştirilir; geç kalan sayfa yanıtı artık katalog güncellemez.
- Bulut işlemi sürerken arşiv açma kilitlenir; aktif katalog doğrulaması sırasında eski karttan işlem yapılmaz.

Test: CHROME_PATH=/tmp/v10-chrome/chrome-headless-shell-linux64/chrome-headless-shell node ops/cloudflare/account/v10-p45-save-runtime.test.mjs
Native browser modül + gerçek storage/DOM, sentetik native game interface/transport; canlı hesap veya gerçek kayıt kullanılmadı.
Mevcut canonical-status-checks, scope-checks (10 VM), v10-c4-save-conflict-checks (35) yeşil.
