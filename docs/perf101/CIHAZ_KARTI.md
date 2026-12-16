# Taşınabilir cihaz ölçüm kartı (P115, P125, P137)

Bu kart telefonla ölçüm yapan kişi içindir. Doldurulmuş kart yoksa sonuç "cihazda ölçülmedi" yazılır.

## Kayda geçecekler
Cihaz modeli · işletim sistemi · tarayıcı ve sürümü (ya da APK sürümü) · ekran yenileme hızı (60/90/120) · güç tasarrufu açık mı · şarj takılı mı · oyun commit'i (Ayarlar → sürüm) · grafik ayarı (Dengeli varsayılan) · başlangıç pil yüzdesi · oda sıcaklığı (yaklaşık).

## Rota (her ölçümde aynı)
1. Oyunu `?kare` ile aç. Yeni karakter: Şövalye, sonra Cadı (ayrı ölçüm). Gerçek kayıtla ölçme; deneme yuvası kullan.
2. Kalede 15 sn dolaş → Mahzen 1'e in → ilk beceriyi kullan → kalabalık dövüş.
3. Ölçer 15 sn sonra CSV ve JSON'u cihaza indirir. Dosya adında sürüm ve zaman var.

## Sıcak telefon (P115)
- Soğuk ölçüm: cihaz 10 dk boşta bekledikten sonra yukarıdaki rota.
- 15–25 dk sürekli oyna (zindan, dövüş), sonra aynı rotayı yeniden ölç.
- Karşılaştır: p95, p99, en uzun kare, >50 ms kare sayısı, kaçan yenileme dizisi. Çözünürlük yöneticisinin düştüğü kademe JSON'da değil, Ayarlar'daki performans katmanında (F3) görünür; not al.

## Kabul
- Hedef: oynanışta p95 ≤ 16,67 ms, p99 ≤ 25 ms, >50 ms kare yok (60 Hz).
- Hedef garanti değildir. Bir cihazda geçmek "her telefonda düşmez" demek değildir.
- Önce/sonra kıyasında sırayı değiştir, aynı cihazda üç çift ölç.

## İçe aktarma
`python3 tools/olcum.py` (PRF25 dosyaları için) ya da 632 CSV'sini `docs/olcum/` altına cihaz adıyla koy.
