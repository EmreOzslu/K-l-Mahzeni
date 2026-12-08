# PLAN · canlı durum sayfası

Kısa tutulur: FPS durumu, Emre'nin açık hataları, bekleyen kararlar. **Yapılacaklar burada değil, `docs/plan/`'da** (`python3 tools/plan.py durum`). Eski tarihçe, bitenler ve N01–N20 tablosu: `docs/arsiv/PLAN_TARIHCE.md`.
Son düzenleme: 2026-12-07 · Sürüm **Alfa 1.4** · Hiçbir FPS sayısı gerçek cihazda ölçülmedi.

## 0 · FPS (kırmızı çizgi)
Kural: oyun her yerde 60 FPS üstünde sabit; FPS düşüren commit yok. Kurallar ve bütçe: `docs/AGENT_QUICK.md` §1.
Son yazılım çizici ölçümü (göreli): kale ~64 çağrı, zindan ~110–120 çağrı, savaş (`--war`) 430–500 çağrı · 57–66 kare/12 sn, takılma 1–7 (gürültülü).
Kalan büyük paylar: tekil dekor atlası (V5-09), saydam zemin lekeleri (V5-10), DOM yazımları (V5-08). Gerçek cihaz ölçümü: V1-01 (Emre).

## 1 · Yapılacaklar
`docs/plan/README.md` başındaki **5 faz** tablosu (sıra) ve `python3 tools/plan.py siradaki`.
**Eski N01–N20 kodları artık V7'de** (eşleme: `docs/plan/V7_istekler.md` başı). N durumu buraya yazılmaz: `plan.py bitir V7-xx`. V7-04 (N15) 🟡: `x/109_okunur.js` + `tools/okunur.py` (≤9 px Cinzel 70→0, aea8052). Emre'nin isteğiyle düzeltildi: oyunun yazı tipi (KMCinzel) her yerde korunur, küçük yazı kendi boyu oranında 10 px'e büyütülür; sistem fontu yalnız isteğe bağlı "Küçük yazıda sade yazı tipi" ayarında. Cihazda gözle bakılmadı.

## 2 · Açık hatalar (Emre bildirdi)
| # | Sorun | Durum |
|---|---|---|
| 1 | Kafa bazen yamuluyor | ✅ kök neden bulundu (z dönüşü birikiyordu), `y16` her kare sıfırlar. Cihazda bakılmalı |
| 2 | Safari'de tetik/beceri tuşları donuyor | 🟡 R1 odak koruması + `y16` dokunmatik uzlaştırma; cihazda doğrulanacak |
| 5 | Orb/Kaos/İlahi/Vaal ipucu | 🟡 R3 Y5 + x117: tüm küre/parşömen metinleri gerçek davranıştan yazıldı (Vaal olasılıkları dahil), yerdeki para etiketi de ipucu verir; cihazda ölçülmedi |
| 6 | Safari tam ekrandan çıkıyor, "medya" sanılıyor | 🟡 R1 Media Session + ⛶ dönüş; cihazda doğrulanacak |
| 7 | Fontlar ve karakter yaratma ekranı sönük | 🟡 R3 Y7; Emre'nin gözüyle bakılmalı |
| 8 | Postür kukla gibi (en büyük sorun) | 🟡 K7 + R2; büyücü/sınıf duruşları gerçek cihazda bakılmalı |
| 9 | Menüde tıklama çalışıyor ama odak görünmüyor | 🟡 H15: odak işareti tıklanan düğmeye taşınıyor; iPad + DualShock'ta doğrulanacak |
| 11 | Android'de karakter dönme (rotasyon) sorunu sürüyor | 🟡 Yeniden üretilemedi (Android dokunmatik öykünmesi, halka/dağınık düşman, basılı saldırı ve oto-savaş: 6 sn'de en çok 1 büyük dönüş). Dokunmatiğe özgü fark otomatik nişan zinciri: `di15b` öncelik katmanı 3 birimden uzak yapışkan hedefi değiştirebiliyordu, oto-savaş `au9Pick` yapışkansızdı → `rot21` tek yapışkan hedef (1,5 sn; yalnız 2,5 birim yakın ya da patron hedefe geçer). Gövde burkulması (göğüs ~60°, kalça ~40°) masaüstüyle aynı. **Emre'den:** ne zaman oluyor (koşarken mi, vururken mi, oto-savaşta mı, dururken mi), tüm gövde mi dönüyor yoksa kafa/gövde mi burkuluyor? |

Kapananlar: 3 (canlanınca görünmezlik), 4 (kumanda odağı), 10 (çift can çubuğu, `5f8589b`). Ek (KEYG28, FIX28): harf tuşuyla yanlış panelin açılması, yazı kutusu dokunuşu yutma, online'da mahzene inememe, kale görev ünlemleri havada kalması.

## 3 · Bekleyen kararlar
(1) karakter yaratmada sınıf önizlemesi tek kamera açısı mı (öneri: evet) · (2) F2 fener havuzu LOW'da tamamen kapalı mı (öneri: evet) · (3) F4 yalnız Kül biyomu pilotu mu · (4) B28 İngilizce: yalnız prolog/görev diyalogları mı, tüm `say()` mı · (5) dış varlık lisansları (Meshy, Tripo, Mixamo, Hunyuan3D ticari kullanım) kontrol edilmedi.

## 4 · Doğrulanmayanlar
- Gerçek cihaz: hiçbir iş Chrome/Safari cihazda ölçülmedi; Safari düzeltmeleri (hata 2, 6) denenmedi.
- Yayın: Android APK (`android.yml`) ve GitHub Pages güncelliği Actions sekmesinden bakılmalı.
- Online: gerçek ağda ölçülmedi (uzak oyuncu ~41 çağrı/kişi).
