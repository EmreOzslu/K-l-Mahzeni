# P043 — Gerçek ilk karede yükleme doğrulaması

Kozmetik görselin yüklenmesi oyunun hazır olduğu anlamına gelmez.
Mevcut bölge kurulumu ve ısınma çizimi yükleme kartının altında kalır.
İlk gerçek çizim hata verirse kart yanlışlıkla “Bölge hazır” demez. Aynı
kurulumu yeniden yapmadan çizimi en çok iki kez daha dener. Son hata kartı
serbest bırakır ve kullanıcıya grafik ayarını düşürme seçeneğini anlatır.
Gizli sekmeden dönüşte önceki bilet kullanılamaz; giriş/hasar koruması sürer.

[Returnal](https://www.playstation.com/en-us/games/returnal/) referansındaki
deneyim hedefi bölgeye akıcı dönmektir. Bu rapor Returnal'ın yükleme
mimarisi hakkında varsayım yapmaz.

P041 tabanı f07748cc. Chromium/SwiftShader, 851×393: sabit seed 8288,
Mahzen 1 ve Brorest; çizim hatası bir defa ve üç defa oluşturuldu,
gizli sekme olayı ve artbook 404 ile denendi. Bölge bir kez kuruldu;
ilk başarılı kare kart açıkken çizildi; geçiş boyunca giriş ve hasar
engellendi. Üç kalıcı hatada kart serbest kaldı. Fiziksel cihaz FPS
ve gerçek GPU bağlam kaybı bu testte ölçülmedi.

Geri alma: P043 yükleme modülü ve patch-game bağlantısı. Bulut kaydı,
sanat destesi ve mevcut 3–12 saniye pencereleri değiştirilmedi.
