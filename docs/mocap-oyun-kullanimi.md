# Atölye kaynakları ve oyundaki karşılıkları

[Mocap Kütüphanesi](../editor/mocap.html?ek=361) kaynak iskeletiyle oyun bağlantısını birbirinden ayırır. “Oyundaki kullanımı” filtresi bir kaydın ana hareket mi, başka bir harekete katkı mı, kapalı bir sınıfta mı olduğunu gösterir. Listelenmemiş bir kayıt hazır bir oyun klibi sayılmaz.

Ana hareket, oyundaki ilgili pozun ana kaynağıdır. Katkı yalnız omurga, baş veya geçiş gibi bir bölümü besler. Örneğin Haldor'un devriyesinde kaynak yalnız üst gövdededir. Bir kaynak birkaç karakterde veya beceride kullanılsa da katalogda bir kez sayılır. Silah tutuşu, dünya konumu, ayak çözümü ve beceri zamanı gerektiğinde oyunun kendi sistemlerinde kalır.

## Katalog dışındaki beceri kayıtları

455 numaralı Mesh2Motion (CC0) paketi 16 farklı kaydı 27 beceriye eşler (13 Şövalye, 14 Cadı). Bunlar üst gövde katmanıdır; 27 farklı tam beden klibi veya Atölye kataloğundaki 27 kaynak anlamına gelmez. Kaynak özetleri ve dosya adları `src/js/x/455_mocap_beceri.js` içinde bulunur.

Kendi oyunumuz için oluşturulan Dash 561 gibi animasyonlar da burada mocap kaydı diye sayılmaz.
