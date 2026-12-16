# Devir notu · KM-632-PERF (P101–P150, Opus B)

Dal `claude/perf-p101-p150` · taban main `39ada71` · son SHA: bu dosyanın commit'i (`git log -1 claude/perf-p101-p150`).
Main'e gönderilmedi; APK, web ve PC yayını yenilenmedi (Emre'nin onayını bekler).

## Testi yeniden koşmak
- Birim: `node tools/tests/perf632.cjs` → `perf632: 632 tamam, 633 tamam, 633 süpürme tamam`
- Derleme: `python3 tools/build.py` sonra `python3 tools/kanca_gocu.py --kapi` (geçti)
- Tüm node testleri: dalda kırılan 10 test main tabanında da kırık (aşağıda); yeni kırık yok.
- Benzetim: `.github/workflows/perf101.yml` (dala itince sizinti, rng, cevrim, baglam; elle: rota ve girdi de seçilebilir).
- Bulut sahte denetimleri: `node ops/cloudflare/account/{firebase,online-sync,restore,auto-save,scope}-checks.mjs` (hepsi geçti; gerçek hesap yok).

## Maddeler (şablon)
P101 | 39ada71 / dal | 632_kare_olcum.js, tools/perf101 | kare tezgâhı eklendi, kapalı varsayılan / Önce → sonra: ölçer yoktu → `?kare` ve CI | kale → Mahzen 1 → yoğun Mahzen 5, tohum 101/105, şövalye + cadı, SwiftShader | benzetimde ~1–3 kare/sn, süreler yorumlanamaz / Kabul | donanım gerekli | regresyon yok (kapalıyken sarmalayıcı yok, birimle doğrulandı) / Sürüm | yerel | 632 dosyasını silmek yeter / Bağımlılık | yok | cihazda `?kare` (CIHAZ_KARTI.md)

P102 | 39ada71 / dal | 633_motor_dayanim.js | sekme dönüşünde ilk kare / Önce → sonra: 50 ms tek adım → bir yenileme aralığı (60 Hz 16,7 ms, 120 Hz 8,3 ms) | birim, sahte saat 60/120 Hz | geçti / Kabul | geçti (birim), cihaz doğrulaması yok | normal kareler ve gizlenmesiz duraklama değişmedi (birim) / Sürüm | yerel | 633'ün ilk bloğunu silmek / Bağımlılık | yok | cihazda arka plan → dönüş denemesi

P113 | 39ada71 / dal | 633_motor_dayanim.js | kapanan bölgenin birleşik iskelet geometrileri / Önce → sonra: 20 çevrimde GPU geometri 1701 → 2758 (+1057) → 931 → 982 (+51) | cevrim tohum 700–719, şövalye, SwiftShader | sonra 931 → 982 (+51); sahnedeki geometri düz (695 → 696); bağlam testinde çizim çağrısı artmadı (~209 → ~191) / Kabul | birleşik iskelet kısmı geçti; diğer Mesh (~5/çevrim) ve doku (~50/çevrim) artışı kalıyor | fps17 önbelleği (400) aynı; iskelet birleştirmeden ayrılırsa görüntü aynı, yalnız çizim çağrısı artar / Sürüm | yerel | 633'ün P113 bloğunu silmek / Bağımlılık | 99zzzzzzz_fps17 (dokunulmadı) | doku ve diğer Mesh kaynağını `sizinti` ile kovala

P114 | 39ada71 / dal | yok (yalnız test) | bağlam kaybı / Önce → sonra: önce de geçiyordu | kale, zindan yüklenirken, zindanda; SwiftShader | geçti, döngü/kare 1,0, kip play / Kabul | geçti | yok / Sürüm | yerel | — / Bağımlılık | yok | cihazda arka plan GPU sıfırlaması

P127 | 39ada71 / dal | yok (yalnız test) | tohum eşitliği / Önce → sonra: — | 2 düşük + 2 yüksek oturum, kat 1–5 tohum 9101–9105 | aynı kalitede de kat 3–5 planı ve kat 2+ düşmanlar oturuma göre değişiyor; kat 3'te kaliteye bağlı plan farkı 3 koşunun 2'sinde / Kabul | kalıyor | — / Sürüm | yerel | — / Bağımlılık | kat üretimi (başka ajan) | oturuma bağlı durumu bulmak (genDungeon sarmalayıcıları, 557/499)

Diğer maddelerin durumu `README.md` envanterinde.

## Riskler
- 633 süpürmesi `FPS17.rigs` içindeki, sahnede/kalede/açık zindanda/başka sahnede olmayan iskeletleri birleştirmeden ayırır. Bir sistem iskeleti bölge söküldükten sonra sahneye geri takarsa ayrı parçalarla çizilir (doğru görüntü, daha çok çizim çağrısı).
- Benzetim kare süreleri telefon için kanıt değildir.
- Artifact kotası dolu olduğu için CI sonuçları yalnız iş günlüğünde ve Özet adımında.

## Main'deki bilinen kırık testler (bu işin kırmızısı değil)
android_netlik474, combat_preview, duzen593, el557, etkilesim_mesafe, ganimet418, loadcard297 (IN27 tanımsız), mobil590, staff_hold_smoke, tus_surukleme490.

## Güvenli sonraki adım
Emre onaylarsa koordinatör dalı main'e alır (index.html yeniden derlenir), sonra cihazda `?kare` ile kale → Mahzen 1 → kalabalık ölçümü.
