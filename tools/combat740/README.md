# AshEngine · Combat Lab 740

Önce depo kökünde `python3 tools/build.py --check`, ardından Playwright kurulu ortamda `KM_CHROMIUM=/usr/bin/chromium python3 tools/combat740/capture.py` çalıştırın. KM_LAB çıktıyı belirler. Varsayılan dosya /tmp/CombatLab740.html. Tarayıcıda açın, sınıfı, beceriyi, silahı ve kamerayı seçin. Dört hız, tek kare ve zaman çubuğu desteklenir. HTML tek dosyadır ve çevrimdışı çalışır.

Araç yalnız yerel bir sunucuda, boş tarayıcı profilinde çalışır. Şövalyeyle karakter oluşturur, ilk kata iner ve aynı odada Cadıyı yalnız bellekte kurar. Save ve dış ağ kapalıdır. Sınıf kilidi, oyun içi ekonomi ve halka açık paket listesi değişmez. Kayıt aracı ve test kancaları yayın paketine girmez.

## Okuma

- Her sınıfta 16 beceri var. Temel saldırılar sekizer silahla, diğerleri tek referans silahıyla çalıştırılır. Toplam 46 kayıt. Test karakteri 29. seviyede tutulur. Böylece otomatik mızrak devreye girmez. Üst seviye beceriler testte doğrudan yuvaya atanır.
- Her karede aynı GLB'nin 15 eklemi, 740 katmanına girmeden önce ve çıktıktan sonra örneklenir. Bu, iskelet karşılaştırmasıdır. Kamera açısı kayıttan sonra değiştirilebilir. Önceki katmanlar, klip seçimi ve mevcut 675 toparlanması bağımsız A/B koşusu değildir.
- Saat 60 Hz sabittir. Bu bir cihaz FPS ölçümü değildir. Alan görünümü gerçek hitArea çağrılarını, isabet sayacı yalnız o anahtardaki hit olaylarını gösterir. Kısa kayıt sonrasına kalan hasar, mermi yolu ve çizgisel çarpışma geometrisi tam olarak kapsanmaz. Düşman bölgesi, beceri yönü ve anatomisinden tahmin edilir. Hasar hesabına etki etmez.
- 740 kademe seçimi kare süresi, FGOV, yakındaki görünür düşman sayısı ve desteklenen WebGL2 bağlamlarında seyrek GPU örnekleri kullanır. Önce dekoratif bağlar, sonra salım izleri ve baş tepkisi azalır. Oyuncu yönü, kayıt ve düşman AI saatine yazılmaz. SET.combat740=false bu katmanı kapatır. LOW ve hareket azaltma da kapatır.
- Saç ve kemer için bağ noktalarından sallanan şerit kullanılır. Mevcut pelerin simülasyonu ve mevcut sesler korunur. Şövalye ve Cadı ön izleme modelleri bu pakete dahil değildir.
