# Ana istem · Faz 1–5 (2026-12-07)

Referans: Emre'nin Stitch tasarımları (kül taşı · soluk pirinç · kısık turkuaz; Cinzel + Inter).
Modüller: `src/js/x/76_faz1.js` … `80_faz5.js`, stiller `src/css/76_faz1.css`, `77_faz2.css`. Ortak sözlük `T76D` / `T76(k)` (TR/EN).

## Yapılan
| Faz | Ne |
|---|---|
| 1 | Renk belirteçleri (kül/kahve/pirinç/turkuaz/kor), Cinzel+Inter, 4 yazı önayarı (Ayarlar, kalıcı), varsayılan dil EN, kaynakta tüm emoji → tipografik simge, dev patlama yazıları gizli (yan etkiler korunur), şok halkası/parlama küçük, neon → palet, Gizli İn kaldırıldı, katta en çok 3 fıçı, yakındaki 2 nesneye nefes alan altın-bakır dış hat, günlük mühür kilidi, zor→nefes→zor ekonomi (her 5. kat nefes), kat listesi gizli + 37. Singvar hedefi |
| 2 | Pil/saat/gün hapı, ikonlu ve daha saydam menü düğmesi, kademe etiketi taşmaz, parti adı küçük+%60, tek kişilik oda 300 sn'de kapanır, yeniden bağlanma 3 denemeyle sınırlı, kafes sıkışma koruması, sürüklenebilir savaş tuşları (kaydet/sıfırla), mobil diyalog altta, giriş seçimi (Yeni/ARPG deneyimli/Daha önce oynadım), ✕ yarım düğme sola, prolog sağ altta basılı tutarak atla, Bestiyer birleşik, Koleksiyon Yükseliş'te, her düğmede ses |
| 3 | Kuyu ışıması (2 katman paralaks, ışık kaynağı yok), 37. Singvar heykeli, Konsey Sarayı cephesi, Kapakçılar üssü, ilerlemeyle mangallar, NPC gri cümleleri, düşman–taş kayarak çözülme |
| 4 | Pejmürde başlangıç → seviyeyle temizlenen görünüm, Uyanış rengi silahta, avcı D-yayı %30 bükülür + kiriş + ok, patronlara 20 aksesuarlık havuzdan 3 parça |
| 5 | 35+ kat Kefaret Kuyusu, 37. kat Singvar (2 kırılma penceresi, 2 gri seçim, kalıcı sonuç), Kül İvmesi, Kül Kasası (kilitle/riske at), dinlenme ocağı, paylaşım kartı |

## Yapılmayan / kısmi (dürüst liste)
- Meydan +%70, binalar +%60 ölçek: kale düzeni (46×40 ızgara, 6 bina, NPC yolları, çarpışma) baştan üretilmeden güvenle yapılamaz; yapılmadı.
- Malzeme gerçekçiliği (normal/pürüz haritası, aşınma, anti-tiling, AO), UV deri, dört ayaklı yürüyüş, kumaş/zincir/saç ikincil hareket, IK, yüz canlılığı: yapılmadı.
- Gemi/liman sineması, rehberle 10 sn yürüyüş, el yapımı odalar, kaos kapısı yeniden tasarımı, yağ/kül tutuşması, su tepkileri, kırılan sütunlar: yapılmadı.
- Sınıf seçiminde 3/4 kadraj, 3D canlı vitrin (Envanter/Kozmetik), demirci önce→sonra görünümü, Hades tarzı kartlar, iç içe ipuçlu kompakt Yol & Uyanış: yapılmadı.
- Akıllı kurulum→sonuç beceri düğümleri: yapılmadı.
- Gerçek cihazda FPS ölçülmedi.

## Son test kontrol listesi (cihazda)
1. İlk açılış: dil EN, Yeni Oyun → deneyim sorusu çıkıyor; "Daha önce oynadım" prologu atlıyor.
2. Ayarlar → Yazı tipi 4 önayar değişiyor, yeniden açınca kalıyor; Tuşları düzenle → sürükle → Bitti → yeniden yükle → yerinde.
3. Kalede: kuyu ışıması nefes alıyor, heykel ve Konsey cephesi görünüyor, NPC yanında altın dış hat.
4. Zindanda dövüş: dev "Katliam/K.O." yazısı yok, halkalar küçük; düşmanlar taşa gömülmüyor.
5. 5. kat: "Nefes katı" iletisi + Kül Kasası seçimi; riske at → 10. kata in → 2 katı.
6. 37. kat: Singvar çıkıyor, %66 ve %33'te pencere, ölünce iki seçim; seçim kalıcı.
7. Parti: tek başına oda 5 dk sonra kapanıyor; kopunca en çok 3 deneme.
8. Geçit Taşı → Rekabet → Paylaşım kartı iniyor/paylaşılıyor.
9. `?prof` ile 10 sn ölçüm (kale + zindan); ≥58 FPS ve ≤3 uzun kare.

## Ek tur (HUD referansı)
- Yapıldı: menü simgesi (SVG), saat hapı küçük/saydam, kompakt diyalog, sınıf seçimi tüm boy + 3/4 açı, yatay mobilde ince Can/Ruh kümesi (etiket + sayı + 4 px çubuk).
- Bilerek değişmedi: iksirler sağ altta kaldı (başparmak erişimi; BT77 ile taşınabilir).
- Hâlâ yapılmadı: 3D karakter vitrini (envanter), Yol/Uyanış iç içe ipuçları, malzeme gerçekçiliği, dört ayaklı yürüyüş, liman sinematiği, el yapımı odalar, kaos kapısı, kırılabilir sütunlar, meydan/bina büyütme.
