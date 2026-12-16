# 60 öneri · 50a — Var olmayan ganimet bonusunu vaat etme

Gece Aynası'ndaki **Kader Gözü**, **Hileli Zar**, **Kül Kedisi**
ve **Altın Meyvesi** açıklamaları artık eşya nadirliğini artırdıklarını
söylemiyor. Kül Kedisi'nin mevcut %8 hareket bonusu görünür kaldı.
Hileli Zar'ın düşen altın vaadi de düzeltildi: bu emanete özgü bir
altın kuralı yok. Mevcut seçimler, ödüller, envanter ve varlıklar değişmedi.
Yeni eşya bulma zorunluluğu ve ganimet bonusu eklenmedi.

Taban `9ae654c`: normal kapalı beta derleyicisinde yalnız dört
mevcut açıklama satırı değişti. Yerel Chromium'da TR Şövalye ve EN
Cadı, gerçek panel şablonları ve Mahzen 2 normal ganimet çağrıları:
0/80/300 ham eski bonus, her seferde 1.800 sabit tohumlu nadirlik
çekilişi ve 420 elit/boss çağrısı, eşya grupları her koşulda eşit.
Gece Aynası, emanet, evcil ve meyve metinleri doğru, Kedi hareket
metni korundu. Bu test doğal 1→5 ekonomi dengesi, gerçek oyun sıklığı
veya tüm görev/mağaza ödülleri değildir. 50. maddenin tam kabulü açık.

Geri alma: yalnız `loot-copy.mjs` ve korumalı derleyici bağlantısı;
oyuncu kaydına, sayılara veya tabloya dokunulmaz.
