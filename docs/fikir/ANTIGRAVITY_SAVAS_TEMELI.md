# Antigravity #1–#2 · Savaş denetimi ve saf önizleme temeli

**Taban:** `a52d0078`. Yalnız `tools/` ve `docs/fikir/` değişir; tarayıcı derlemesine yeni modül alınmaz, hasar/ölüm/ganimet/ağ/telemetri değiştirilmez.

## #1: Zincir gerçekte ne yapıyor?

- Şartnamenin `e065eee` HOOKS tablosu **68 dealHit / 74 killEnemy**. Güncel kaynak AST’si ve güncel HOOKS **68 / 75** buluyor. Fark, canlı boss/elit ganimet kararının kapsamını saran `415_ganimet_orani.js`; başlayınca çalıştırılan IIFE içindedir. `36_auto.js` de IIFE içinde kurulan ayrı bir dealHit halkasıdır. Fonksiyon tanımları sayıya dâhil değildir; önceki sürümü çağırmayan atama yok.
- Eski `wrap_map.py` yalnız eski klasörleri ve dar `const _x=fn;fn=function` düzenini tarıyor; **62 / 73** eksik sayımdır. `node --expose-internals tools/combat_wrap_audit.cjs` gerçek yükleme sırası ve AST atamalarını, mevcut `ON` dinleyicileriyle birlikte çıkarır.
- [143 halkanın kaynak ve davranış envanteri](ANTIGRAVITY_SAVAS_ENVANTER.md): dealHit **11 çarpan, 33 savaş durumu, 8 geçit/ağ, 6 sunum, 5 ölçüm, 4 kapsam/köprü, 1 ilerleme**. killEnemy **42 ilerleme/ganimet, 15 savaş durumu, 8 sunum, 6 kapsam/köprü, 2 ölçüm, 2 geçit/ağ**. Kritik paylaşımı, yeniden giriş ve süreli olaylar bu sayılarda gerçek kontrol davranışıdır; saf çarpan değildir.
- Mevcut `ON.preHit` bağlamı `{m,crit,nocrit,add}`; olay listesinde `postHit` yok. `ON.kill` yalnız canlı→ölü geçişinde çalışıyor. Örneğin 415, iç çağrı boyunca ganimet paketinin sahibini tutup `finally` ile geri verir; öldürme sonrası olaya taşımak yanlış olur. Görsel olarak görünen 99zzz_fx13 bile ortak RNG tüketir. Önce ölçülebilir eşdeğerlik kapısı, sonra kademeli göç.
- Şartnamedeki 1,325–1,370 `ST.more` kayması burada yeniden üretildi diye bir iddia yok. Tam stat oluşturucu ve canlı ağ otoritesi bu aşamanın dışında.

## #2: Üretimden ayrı, çalışan çekirdek

`tools/lib/combat_preview.cjs` girdi anlık görüntüsünü kabul eder. Hasar beklenen değeri yuvarlama ve asgari 1 etkisini içerir. İstenirse verilen iki test zarıyla isabet tam sayı, en baskın element ve yuvarlama öncesi element katkıları gelir. DPS ancak girdi gerçek isabet/saniye oranı verdiğinde hesaplanır. Kalkanla bloklanmış hedefin önizlemesi sıfırdır.

Savunma modeli tehdidin türüne göre kaçınmayı, direnç/zırhı, zırh çarpanı için dolu enerji kalkanını ve önce kalkan → enerji kalkanı → can sırasını uygular. EHP sabit hasarlı tehdit için 64 örnekli deterministik beklenen etkin havuz tahminidir; iyileşme, kalkanın zaman aşımı, proc, şebeke ve ölüm kurtarma içermez. Envanter veya ölçüm paneline bağlanmamıştır. Yükleme sırasındaki çarpanları globalden çekmez: oyun dışı çağıran güvenli stat, beceri ve hedef snapshot’ı vermelidir.

**Doğrulama:** `node --expose-internals tools/tests/combat_preview.cjs` referans olarak güncel `07_combat.js` içindeki gerçek üç fonksiyonun AST’den çıkarılan gövdelerini aynı örneklerde çalıştırır. **1.600 saldırı + 1.100 gelen vuruş** (4 element, durumlar, kritik, direnç sınırları, zırh, kaçınma, kalkan bölüşümü) çıktı eşleşmesi. Dondurulmuş girdilerle **1.000** aynı sonuç, **0 RNG**. Bu parite yalnız taban formüle aittir, 143 halkalı canlı zincire veya sekiz sınıfın DPS’sine değil. Fiziksel cihazda ölçülmedi.
