# P45-07 LIFE — yaşam döngüsü ve stüdyo

Taban: a5c50aeddca8cf3f1e1c171bc726585519ccce93. Kapsam: x95, x128, x699, yalnız yerel sentetik karakter. Yeni mekanik/ekonomi, grafik ayar veya sunucu değişikliği yok.

Chrome for Testing 159.0.8154.112: gerçek DOM/CSSOM, kaynak fonksiyonlarının kontrollü zaman çizelgesi, aynı görünür 400/250 ms aralıkları. 60 saniye gizli sayfa için ilk adım 150→0, panel sırası 240→0 çağrı; ayrı pagehide 10 s: 25→0 ve 40→0. Aktif etiket, ilk metin, panel önceliği ve geri dönüş işlevi eşit. Bunlar arka plan iş yükü sayıları, FPS değil. Stüdyo güvenli alanı için 60 sabit güncellemede CSSOM ataması 300→5; hesaplanmış satır içi değerler eşit, görüntü kalitesi değişmedi. Stüdyo dışında bu iyileştirmeden FPS beklenmez.

Düzeltmeler:
- F8 ile kapanan Stüdyo'nun tam ekran şeffaf seçim katmanı artık tıklamaları tutmaz.
- Aynı konumda yeniden açılan pinler önbellek nedeniyle kaybolmaz.
- Basılı tutma devre dışı bırakılan köşe/gizli sayfa/odak kaybında iptal edilir; başka parmağın bırakılması ilk parmak zamanlayıcısını değiştirmez.
- Kapandıktan sonra bekleyen pin notu odağı çalmaz; not hedefi gerçek oluşturulan pin.
- İlk adım gizli veya kuyu kaldırılmışken görünmez NPC etiketi sınıfları temizlenir; aynı bölgede yeni kuyu bulunur (14→22 m gerçek fixture mesafesi).

Test: `KM_CHROMIUM=... node tools/tests/p45_07_life.cjs`; taban kaynak için isteğe bağlı `P45_BASE_LIFE`; gerçek derlenmiş oyun için `P45_BASE_HTML_LIFE` ve `P45_NEXT_HTML_LIFE`. Yerel oyun doğrulaması, shader/RAF oyun döngüsünü QA'da durdurur; fiziksel telefon/iPad FPS veya tam oynanış testi değildir. Derleme 882 modül, 407 harici ses, 409 bağlantı doğrulandı.
- Yerel gerçek modal üreten `modal()` yalnız `#rcO` ekliyor, eski `.modal` taraması bu pencereyi kaçırıyordu. Bu gerçek pencere seçime üstün gelir; kapandığı zaman sınıf kalkar. Ek 1 doğrulanmış kalite düzeltmesi.

Derlenmiş yerel gerçek oyun A/B: F8 açılış aynı tek pin ve `dv76c` hit-test; kapanışta eski `dv76c`, adayda gerçek `touch` yüzeyi; tekrar açılış eski 0 / aday 1 pin. Gerçek köşe iptali sonrasında stüdyo kapanmış kalır. Yerel Şövalye kimlik, altın, seviye, can, konum alanları senaryo boyunca aynı, sayfa hatası 0/0. `modal()` aç/kapat ile yaşam döngüsü doğrulandı. Toplam 3 ölçülü optimizasyon + 6 kalite düzeltmesi.
