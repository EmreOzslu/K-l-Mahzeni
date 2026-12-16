# 626 · Panel sadeliği

Modül: `src/js/x/626_panel_sade.js`. Oyun döngüsüne girmez; panel çizildikten sonra bir kare içinde bir kez çalışır.

- Üst sekme şeridi: sekmeler sığmazsa ortalanmaz, soldan dizilir, yana kayar; seçili sekme görünür alana gelir; kenarlar solar. Ev ve kapat düğmelerinin altına girmez.
- Telefonda okunur yazı: panel `zoom:.75` içinde 13 pikselin altındaki yazılar 13'e çekilir (ekranda ~10 px). Simge, hücre, ağaç, giriş kutuları hariç.
- Ayarlar: tüm satırlar tam genişlik, etiket solda, düğmeler sağda; çerçevesiz satır (İlk adımlar rehberi) kart görünümü alır.
- Menü kataloğu: seviyeyle açılan (kilitli) araçlar varsayılan katlı; sondaki "Seviyeyle açılanlar (N)" düğmesi gösterir. Aramada hepsi görünür.
- Ayarlar: geri, kategori, arama ve grup başlığı tıklaması "✓ ..." onay balonu çıkarmaz; ayar dışı panelde balon kapanır.
- Boş liste yazısı ızgarada tek sütuna sıkışmaz.

Sınama: `node tools/tests/panel626.cjs`; görsel: `.github/workflows/panel626.yml` (önce/sonra ekran görüntüleri günlükte).
