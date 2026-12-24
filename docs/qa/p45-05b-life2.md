# DOT P45-05B · Koruma bekçisi (68) yaşam döngüsü

Taban `0ede517a443accd5f76739258ee82e80fb9ff080`. Yalnız mevcut
istem dışı tıklama korumasının yaşam döngüsü. 550 ms kuralı, aktif
100 ms işaret/500 ms normal tarama sıklığı, klavye/AT istisnası, portal
onayı, tier/damage/loot ve panel tasarımı değiştirilmedi.

## İki ayrı ölçülmüş optimizasyon

- 60 s sekme gizliyken 100 ms interval callback 600 → 0, görünür panel stili
  okumaları 120 → 0. Pagehide/BFCache benzetimi 10 s: 100 callback ve
  20 stil okuması → 0/0. Geri dönüşte tek interval; pencerede değişiklik
  varsa senkron ilk tarama. Gerçek Chrome 159 native timer ve kontrollü document.hidden ile yaklaşık
  1,25 s hidden: 13 callback / 3 stil okuması → 0/0.
- 11 mevcut modal/koruma düğümü, 120 değişmeyen tarama: GST WeakMap
  yazımları 1320 → 0; aynı 120 görünür stil okuması, aynı son durum.

Aktif normal akış A/B: 99 ms'de ilk tarama yok, 100 ms'de ilk marker,
649 ms'de tıklama yutulur, 650 ms'de serbest; iki sürümde aynı 3 stil
okuması ve aynı 1 başarılı tıklama. Önceki ses/UI/HUD işleri dahil değil.

## İki ayrı güvenilirlik düzeltmesi

1. Panel hızla kapanıp açılırsa önceki 550 ms CSS zamanlayıcısı yeni
   bekleme görünümünü erken kaldıramaz. Doğal koruma süresi değişmez;
   300 ms yeniden açılan panel 650 ve 849 ms'de kilitli göründüğü gibi
   tıklama da yutulur, 850 ms'de görünüm/koruma birlikte kalkar.
2. MutationObserver veya periyodik taramadan önceki ilk gerçek DOM
   tıklaması yeni marker'ı oluşturup **aynı olayda** uygular. Taban
   ilk görülmemiş veya eski marker'ı olan yeniden açılan modala bir
   tıklama geçirir; aday 0/0. Yeniden açılıştan tam 550 ms sonra aday
   tıklama çalışır (taban gecikmeli tarama yüzünden o anda hâlâ
   engelliydi, daha sonra açılır). Gizliyken açılan panel ilk görünür
   dönüşte korunur; 550 ms sonunda normal tıklama çalışır.
   Trusted keyboard/AT inventory filtre istisnası aynen durur.

`KM_CHROMIUM=/path/to/chrome node tools/tests/p45_05b_life2.cjs`:
üretim 68_guard ön kısmı, gerçek Chromium DOM/MutationObserver ve
kontrollü saat, gerçek native interval, gerçek Playwright Enter
tuşu (erken guard aktifken iki tarafta da 1 click, odak değişmez).
Fiziksel cihaz FPS/iPad/Android değildir. Hiçbir canlı kullanıcı kaydı,
sunucu kuralı veya oyun mekaniği değişmedi.

## Birleşik gerçek oyun regresyonu

- İzole birleşik kaynak derlemesi (ilk LIFE yaması da var) `build.py
  --check` ve `--verify --check`: 882 modül, 407 dış ses, 409 mevcut
  ses bağlantısı. Generated dosyalar lane patch'inde değil.
- `inv_key_a8_web.py`: hem taban hem aday 4 gerçek Chromium profili
  (web EN/TR, Android köprü var/yok) geçti; erken pointer bloklu,
  gerçek Enter ve Space ile envanter filtre/sıralama ve odak aynı.
- Aday `mobile_touch_qa.py`: gerçek CDP touch web ve APK emüle
  sandık, joystick ve capture-loss/yeni pointer sahipliği geçti.
  Fiziksel telefon veya yayın değildir.
