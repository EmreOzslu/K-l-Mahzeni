# Performans 30d · Beceri bedeli arayüzünde gereksiz metin üretimi

HUD, beceri bedelini göstermek için önceki değerleri karşılaştırırken
her sorguda birleştirilmiş metin oluşturmuyor. Aynı beceri ve
karakter için destek yuvası, rün, eşya, bekleme, mana/can ve kanal
koşulları aynıysa mevcut sonucu kullanıyor. Gerçek kullanım ve hasar
kuralları, düğmenin erişilebilir durumu, destek dizilimi ve kayıt değişmez.

Taban `3628a7d`: gerçek yerel Chromium beceri bedeli işleyicisinde
Kül Şövalyesi ve Fırtına Cadısı, her biri 8 beceri ve 600 değişken
durum: toplam 9.600 bedel/ödenebilirlik karşılaştırması tüm sonuçlarda
eşleşti. Metin imzası 9.600 → 0. Node'da ek 6.400 sorgu ve oyuncu
değişimi, karşılaştırılan 1.123 özgün hesaplama çağrısı aynı kaldı.

Sıcak tarayıcı alt ölçümünde 4.800 arayüz sorgusunun ortanca JS süresi
Şövalye 3,30 → 0,80 ms; Cadı 3,05 → 0,75 ms (12 dönüşümlü örnek).
Bu bütün oyun karesi, fiziksel Android veya 60 FPS ölçümü değildir.
Yeniden üretme: `node tools/qa/hud-economy-perf30d-checks.mjs KORUMALI_TABAN_HTML`.
Geri alma yalnız bu modül/korumalı derleyici bağlantısı.
