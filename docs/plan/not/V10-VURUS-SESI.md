# V10-VURUS-SESI · "voynk" sesleri yerine sert, gerçekçi vuruş

- İstek (Emre, 26 Ara): dövüş sesleri oyuncak gibi; 5 örnek getir, seçeyim. Durum: beş aday hazır (`tools/ses5_aday.py`), oyuna bağlı değil, seçim bekleniyor.
- Ölçüm (oyundan kayıt): tek şövalye kesiği 15'ten fazla ses başlatıyor; 5-8'i kodla üretilmiş (`tone`, `nz`, 252 `getBuffer`: perdesi kayan sinüs). 1151 kaydı bunların altında kalıyor.
- Ham kayıtta kayan bas ton olan Kenney impactPunch/Soft/Mining (perde payı %53-100) yeni setlerde kullanılmaz; 1151'in `yumruk` ve `gum` katmanları bunlardan.
- Seçimden sonra: seçilen set 1151'in yerine; vuruşta tone/nz/252 ve crit/gib/slam/boom katmanları susar (tehlike uyarıları kalır); vuruş başına 3-4 katman.
