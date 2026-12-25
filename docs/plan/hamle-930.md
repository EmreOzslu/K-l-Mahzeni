# Yedi dövüş hamlesi (özgün 25, 1–7)

Dal: `claude/hamle-930`. Numaralar 980–987 (930–932 main'de dolduğu için taşındı). Modüller `src/js/x/hamle980/`, stil `src/css/980_hamle.css`, testler `tools/tests/hamle980/`.

| No | Hamle | Nasıl | Kapatma |
|---|---|---|---|
| 980 | Ortak düğme ve çark | Dokun: seçili hamle. Basılı tut: çark | `?c980=0`, Ayarlar satırı |
| 981 | Silahını çağır | Sapla, yumrukla dövüş, yine bas | `?c981=0` |
| 982 | Canlı siper | Zayıf düşmanı yakala, yine bas: fırlat | `?c982=0` |
| 983 | Külü savur | Ölülerin külü dolunca savur | `?c983=0` |
| 984 | Feneri fırlat | Işık fenerle gider, yine bas: erken çağır | `?c984=0` |
| 985 | Kül ikizi | Son dört saniyeni yineler | `?c985=0` |
| 986 | Ölünün yüzü | Seçkin cesedindeki miğferi al (etkileşim) | `?c986=0` |
| 987 | Ruhunla dön | Ölünce kendiliğinden, kat başına bir kez | `?c987=0` |

Kontrol: telefonda kılıç simgeli düğme, klavyede `"`/`` ` `` (Esc altı) ya da orta fare tuşu, kumandada yön tuşu yukarı. Çark açıkken 1–5 doğrudan seçer.

- Kayıt: yalnız `P.hm980 = {s: seçili, g: görülen ipuçları}`. Eski kayıtlar etkilenmez.
- Ağda, kasabada, düelloda, talimde ve giriş sahnesinde kapalıdır.
- Yeni ışık yok. 984 oyuncunun ışığını taşır; 831 gölge tablosu `HAMLE980.isikYer` değerini okur.
- Fener ve maske yalnız oyuncunun kendi vuruşuyla bozulur; `call` taşıyan zincir hasarları (764 gibi) saymaz.
- 987, eski İkinci Nefes'in (`Z.sw`) kat başına hakkını kullanır; uygun beden yoksa eskisi çalışır. Tek Can'da da işler; başaramazsan ölüm aynen geçerlidir.

Sına: `node tools/tests/hamle980/hamle980.cjs sovalye|cadi [silah,siper,kul,fener,ikiz,yuz,ruh]`. Görüntü: `.github/workflows/hamle980.yml` (dal bitti, iş akışı kaldırıldı; gerekirse git geçmişinde), senaryolar `goz.json` (çekmek için senaryodaki `kapali` alanını sil).

Denenmedi: gerçek telefon, gerçek kumanda, cihazda kare hızı.
