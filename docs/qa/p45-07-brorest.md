# P45-07 · Brorest açık liste ve donanım paketi

Taban `a5c50aeddca8cf3f1e1c171bc726585519ccce93`. Yalnız korumalı beta istemcisi; sunucu, hesap, kural, gerçek kullanıcı, parti içi yetki veya ödül yok.

Gerçek Chromium, yerel sahte soket, `KM_CHROMIUM=… node tools/tests/p45_07_brorest.cjs`: 33 tam roster HTML görüntüsü (Türkçe İngilizce, sorgu, rol, scope, karakter adı/seviye/bölge, uzak üyelerin eklenip silinmesi, yeniden bağlantı ve boş liste) ve 128 tam town wire paketi (tüm ekipman bitleri/başlangıç zırhı biti dahil) birebir.

**İki ölçülmüş ayrı geliştirme**:
- Açık değişmeyen aramasız sosyal liste türetilmiş görünüm önbelleği. 100 redraw: sıralama 100→0, JSON görünüm imzası 100→0, roster iterasyonu 200→0. Roster değişimi, karakter, dil, canlı durum ve menü değişimi önbelleği geçersiz kılar. Arama metni varken eski filtre/sıralama yolu korunur. Son kabul koşusunda 1000 sıcak gerçek JS/DOM redraw için boş/3/12/40 roster medyanları 7,5→1,0; 8,8→0,7; 13,6→0,6; 32,6→0,6 ms (önceki tekrarlarda da tüm dört profil iyileşti). Bu P45-03'teki DOM yazım bastırması değil, sıralama, okuma ve imza işlemlerinin kaldırılmasıdır.
- Town ekipman bit maskesi: 128 paket için 128→0 sabit dizi/reduce çağrısı. Ekipman okuma sırası, başlangıç zırhı ve diğer tüm bitler/JSON tel verisi aynı.

Değişmeyen gelen pose satırını erken eşleme denemesi 400→0 normalize çağrısı sağlasa da aynı tarayıcıdaki sıcak 300.000 çağrıda 3 kişilik roster 44,2→51,1 ms ölçüldüğü için reddedildi; üretim değişikliği ve sayım yok. Son kabulde 400→400 normalize çağrısı, sonuç ve roster birebir.

Brorest 15, recovery, kompakt, sosyal UI ve online-sync 18 testleri geçti. Gerçek cihaz/broker/sunucu/FPS denenmedi.
