# Eşya ikon atlası ve miğfer yuvası

Bütün oyun görselleri tek yoldan iner (`src/js/cekirdek/01d_gorsel744.js`): hata olursa 1,5 · 4 · 9 · 20 · 45 saniye arayla en çok beş kez daha denenir, bağlantı dönünce sayaç sıfırlanır. O arada yalnız kül silueti görünür; eski ikon, eski karakter gövdesi veya eski eşya modeli yedek olarak kullanılmaz. Eşya resmini yalnız `src/js/x/744_gorsel_ikon.js` seçer ve tek katman basar. Görsel adresindeki `?v=` derlemede dosya içeriğinden üretilir. Nadirlik, eşya kimliği ve kayıt biçimi değişmez. Kül Şövalyesi için göğüslük miğferi zorla açmaz; miğfer takılıysa görünür. Karakter oluşturma önizlemesi, ayrı zırh ve miğfer yuvaları olduğu gibi kalır.

- Yerel Chromium oyun provasında dört gerçek PNG engellendi. Yeniden açılan Çanta adayda dört atlası da birer tekrar ile yükledi, eski pakette yedek ikonlar kaldı. Hazır sınıflar ve görünür portreler tarayıcıda gözlendi. Kimlik, sunucu veya fiziksel telefon testi değildir.
- `node --test tools/tests/gorsel744.cjs tools/test_knight_helmet_slot.cjs` yükleme ve zırh/miğfer kurallarını doğrular.
- Ana oyun paketi ayrı izlenen açık demoyu otomatik değiştirmez. Android dağıtımı, ana paket değişince mevcut derleme akışına bağlıdır.
