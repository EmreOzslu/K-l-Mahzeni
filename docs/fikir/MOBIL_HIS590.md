# 590 · Mobil his: titreşim, tuş geri bildirimi, HUD (40 madde)

Dosyalar: `src/js/x/590_mobil_his.js`, `android/.../MainActivity.kt` (`haptic`, `hapticCaps`), test `tools/tests/mobil590.cjs`.
Yalnız dokunmatikte ve 584'ün ana anahtarı açıkken çalışır. Ayarlar: Ayarlar → Kontrol → "Titreşim ve tuş hissi".

## Kaynaklar
- Android, Haptics design principles: https://developer.android.com/develop/ui/views/haptics/haptics-principles (net tık, vızıltı yok, önem-güç, tutarlılık)
- Android, Haptics UX design / Composition primitives: https://developer.android.com/develop/ui/views/haptics/haptics-apis
- Apple HIG, Playing haptics: https://developer.apple.com/design/human-interface-guidelines/playing-haptics (az ve anlamlı, tutarlı, kapatılabilir, tek kanal olmasın)
- MDN, Vibration API: https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API (iOS Safari desteklemez, sessiz düşer)
- Xbox Accessibility Guidelines 106/107 (ses ve dokunsal geri bildirime görsel eş, güç ayarı): https://learn.microsoft.com/en-us/gaming/accessibility/guidelines
- Game Accessibility Guidelines (titreşim ayarı, bilgi tek kanalda olmasın): https://gameaccessibilityguidelines.com/
- Material Design 3, dokunma hedefi ve basılma durumu: https://m3.material.io/foundations/interaction/states
- Nielsen Norman Group, görünür sistem durumu: https://www.nngroup.com/articles/visibility-system-status/

## Maddeler
Titreşim motoru: 1 tek kapı (navigator.vibrate ve rumble buradan), 2 kısa desenler (en çok ~260 ms), 3 uzun vızıltı yok (700 ms → 3 azalan atım),
4 önem-güç (tık < tuş < hafif < orta < ağır < uyarı < ölüm), 5 birleştirme (çalan desen bitmeden düşük önemli düşer), 6 saniyede en çok 6 hafif,
7 öncelik, 8 sürekli saldırıda 350 ms seyrelme, 9 güç kaydırıcısı (kapalı, %25..%125; 584'ün 3 kademesi taşınır), 10 tür ayarları
(savaş, oyun tuşları, menü, uyarı, ödül), 11 her türe Dene, 12 arka planda ve panel açıkken (savaş) susma, 13 pil %15 altı ve şarjda değilse yarı güç,
14 desteksiz cihazda (iPhone) mesaj ve sessiz düşüş, 15 uyarılara ekran kenarı görsel eşi.
APK: 16 yerel tık (API30+ hazır parçalar, 29 hazır etkiler, eski cihazda genlikli kısa titreşim), 17 rumble'ın telefonu iki kez titretmesi düzeltildi, 18 tuş titreşimleri APK'da da var.
Tuş: 19 basılma halkası, 20 beceri adı ilk 3 basışta, 21 oyun tuşu ve menü tuşu ayrı his, 22 bekleyen beceride sallanma ve ret,
23 ruh yetmezse ruh çubuğu yanıp söner, 24 iksir içildi (onay) / boş (ret), 25 takla ve takla beklerken ret, 26 kusursuz kaçış deseni,
27 etkileşim tuşu belirince büyüme ve basınca onay, 28 nişan moduna geçiş tıkı, 29 iptal bölgesi tıkı ve iptalde ret, 30 savaşta portal bırakınca açılır.
HUD ve olaylar: 31 tuş saydamlığı, 32 hazır düzenler (Varsayılan, Büyük tuşlar, Sade), 33 bekleme saniyesi (3 sn ve üstü), 34 düşük canda iksir nabzı,
35 ağır hasarda can çubuğu sarsılması, 36 seviye atlama deseni, 37 savaş dışında dokunmasız kısa titreşim susar, 38 ölüm deseni,
39 7 m içinde ağır saldırı uyarısı, 40 kumanda bağlıyken telefon susar (kumandanın rumble yolu aynen kalır).

## Bilinen sınırlar
- Cihazda ölçülmedi. Desen süreleri ve güçleri kaynaklardaki aralıklardan seçildi; telefonda deneyip ayar gerekirse `PAT` ve `BASE` değişir.
- iPhone ve iPad tarayıcısı titreşim vermez (Vibration API yok); görsel işaretler yine çalışır.
