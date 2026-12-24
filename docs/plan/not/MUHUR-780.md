# 780 · Mühür dili (panel ve HUD)

İstek (Emre): paneller uygulama paneli gibi durmasın, ortak sanat dili olsun, her şey ikonla anlatılsın, aynı dil oyun ekranında da geçerli olsun; etkileşim düğmesi %30 daha hızlı ve güçlü belirsin.

**Teşhis.** Bütün paneller aynı 1 px çerçeveli yuvarlak kutuydu; üç ayrı düğme malzemesi vardı; ~25 panelin başlığında aynı boş ◇ duruyordu; para, yuva, statü yazıyla anlatılıyordu; 10–13 yazılı sekme başlığı taşırıyordu.

**Dil.**
1. Elde tutulan şey boyalı resimdir (`assets/ic12`), eylem ve sayı **damga**dır (`781_damga.js`, 83 adet): kemik siluet, koyu kesik, tek kor noktası (`--kr780`). Yeni ikon gerekirse buraya eklenir, başka stil çizilmez.
2. Yüzey tek demirdir: kırık köşe, üstten ince ışık. Seçili = alttan kor. Kilitli = küllü tarama.
3. İkonun yanında yalnız sayı ya da kısa ad olur. Uzun açıklama ilk açılışta görünür, sonra başlıktaki `?` taşının altına girer (`SET.gor780`). İkona dokununca adı çıkar.
4. Yazı tipi Cinzel kalır (MY98, Emre'nin isteği).

**Nerede.** `780_muhur.js` #panel'i MutationObserver ile izler, sıcak fonksiyon sarmaz; HUD yazımı 2 Hz. `780_muhur.css` HUD kuralları `@layer km218` içinde (oradaki !important'ı ancak aynı katman geçer).

**Etkileşim düğmesi.** Belirme 220 → 154 ms, .16 sn CSS geçişi kalktı, .5→1.24→1 vuruş + 420 ms halka. `placeCtx146` görünür olunca yeniden çağrılır (önce çağrılınca düğme portalın üstüne düşüyordu).

**Kapatma.** `SET.muhur780=false` ya da `?m780=0`. **Test.** `tools/tests/muhur780_web.py`, `muhur780.yml` (dal bitti, iş akışı kaldırıldı; gerekirse git geçmişinde).
