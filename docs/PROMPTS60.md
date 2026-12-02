# 60 görevlik iş listesi · öncelik sırasıyla

Sıralama ölçütü: **önce kritik + basit + az token + düşük model (Haiku) hatasız yapar**, sona doğru **önemi düşük ama güçlü model (Opus) ister**.
Art/doku işleri token yediği için bekletildi (D grubunun sonunda).

| Grup | Aralık | Ne | Model | Tahmini token |
|---|---|---|---|---|
| **A** | 1–20 | Kritik ya da çok faydalı, tek dosya, net kabul ölçütü | Haiku | küçük (≤30K) |
| **B** | 21–35 | Önemli, 1–2 modül, biraz test gerektirir | Haiku/Sonnet | orta (30–80K) |
| **C** | 36–50 | Orta önem, birden çok modül, tasarım kararı içerir | Sonnet | orta-büyük |
| **D** | 51–60 | Büyük/riskli ya da görsel kalite; güçlü model şart | Opus | büyük |

## Her görevde ortak kurallar (prompta eklemeye gerek yok, model önce bunu okusun)
1. `AGENTS.md` ve `docs/HANDOFF.md` oku. Yalnız `src/` düzenle; `index.html` derleme çıktısıdır.
2. Yeni global isimlerde benzersiz sonek kullan (`…14`), eklemeden önce `grep` ile çakışma ara. Fonksiyonu **sar**, üzerine yazma (`{const _x=f;f=function(){…return _x.apply(this,arguments)}}`).
3. Bitince: `python3 tools/build.py --check` → `KM_CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome python3 tools/qa.py` (üç düzen "hata 0") → `python3 tools/hooks.py` ("Silinen sarmalayıcılar" boş kalmalı).
4. Commit, `claude/…` dalına ve `main`e push. Commit mesajı Türkçe.

---

## A · Kritik ve basit (Haiku)

| # | Görev (prompt) | Dosya | Kabul |
|---|---|---|---|
| 1 | `99c_wpboss10.js` her açılışta olmayan `assets/bosses/actN_25.webp` / `actN_50.webp` ister (konsolda 2× 404). Portre yolunu `assets/ui12/boss_*.webp` dosyalarına bağla (bölge → `BP12` eşlemesi `99zzz_ic12.js`te var); dosya yoksa hiç istek atma. | `99c_wpboss10.js` | Açılışta 404 yok |
| 2 | `99zzz_fx13.js` içindeki `FX13.live` sayacı hem `addFx` güncellemesinde hem `setInterval` ile değişiyor. Yalnız `setInterval` sayımı kalsın, güncellemedeki azaltmayı sil. | `99zzz_fx13.js` | Uzun savaşta efekt sayısı 70'te takılı kalmıyor |
| 3 | `assets/tex/sx_*` (150 dosya, kullanılmayanlar) içinden kodda (`grep "sx_"`) geçmeyenleri sil; geçenleri bırak. | `assets/tex` | Derleme ve oyun hatasız, depo küçüldü |
| 4 | `assets/tex/em_*` ve `n*_*` arasında kodda hiç geçmeyenleri listele ve sil (`n13_avg.json` hariç). | `assets/tex` | Aynı |
| 5 | `docs/YAPILACAKLAR.md` üst özetine "Doku ve efekt katmanı" ve "PROMPTS60" bağlantısını ekle; Kalanlar bölümünü bu listeye yönlendir. | docs | Belge güncel |
| 6 | `docs/EKSIKLER.md` durum tablosunda madde 9 (three.js) "✅ r147" yap; madde 38 (ses) "✅ CC0 Kenney + açık dünya müziği", madde 40 (yerelleştirme) "🟡 İngilizce arayüz/veri; hikâye metinleri TR" yap. | docs | Tablo doğru |
| 7 | Ayarlar paneline eklenen tüm "Açık/Kapalı" satırlarını (`99zzz_*` setHTML sarmalayıcıları) tek bir "Görsel" alt başlığı altında topla (yalnız HTML sıralaması; davranış değişmez). | `99zzz_*` setHTML | Ayarlar düzenli |
| 8 | İngilizce modda Ayarlar'daki yeni satırların Türkçe kalan metinlerini `EN12D.ui` sözlüğüne ekle (Çizim dokular, Efekt dokuları, Karakter fiziği, Klasik can/mana çubuğu…). | `99zzz_i18n12.js` | `?lang=en` Ayarlar tamamen İngilizce |
| 9 | `tools/qa.py` sonunda `ERR10` içeriğini ve konsol hata sayısını yazdır; 0 değilse çıkış kodu 1 olsun. | `tools/qa.py` | Hata varsa QA kırmızı |
| 10 | `tools/qa.py`ye `--quick` seçeneği ekle: yalnız masaüstü düzeni, ekran görüntüsü yok (Haiku testleri için hızlı). | `tools/qa.py` | `qa.py --quick` < 2 dk |
| 11 | Kül Fırtınası (`99zzz_v12.js` ST12) açık dünyaya girişte açılan seçim penceresi yüzünden test edilemedi. Fırtına sayacının yalnız `MODE==='play'` ve panel kapalıyken ilerlediğini doğrula; bir Playwright betiğiyle başlamasını test et. | `99zzz_v12.js` | Fırtına 4 dk sonra başlıyor, 60 sn sürüyor |
| 12 | Üs (`99zzz_base11.js`) "Üssü buraya taşı" `confirm()` kullanıyor; mobilde/TV'de kötü. Oyunun `modal()` onay kutusuna çevir. | `99zzz_base11.js` | Onay oyun içi pencere |
| 13 | Hesap silme (`99zzz_net12.js`) `confirm`+`prompt` kullanıyor; tek bir `modal()` içinde kullanıcı adı yazma alanıyla yap. | `99zzz_net12.js` | Aynı davranış, oyun içi pencere |
| 14 | `99zzz_i18n12.js` başlık ekranındaki TR/EN düğmesi kumandayla odaklanamıyor; `31_padnav.js` odak listesine ekle. | i18n12, padnav | Kumandayla dil değişiyor |
| 15 | Dünya haritası (M) kumandada açılmıyor; ⬥ çark menüsüne "Harita" ekle (`31_padnav.js` komut listesi). | padnav, ic12 | Kumandayla harita |
| 16 | Bestiyer'de (Kodeks) öldürme sayısı kayda yazılıyor ama kayıt şeması göçünde (`MIG12`) `kills12` doğrulanmıyor; nesne değilse `{}` yap. | `99zzz_a11y12.js` | Bozuk kayıt açılıyor |
| 17 | `99zzz_en12.js` "Yansıma" çağrısı `wraith`; 2. aşama `e.mir12` yalnız bir kez. Çağrılan yansımanın ganimet/tecrübe vermemesini sağla (`e.xpm=0`, eşya düşmesin). | `99zzz_en12.js` | Yansıma öldürünce ganimet yok |
| 18 | Haftanın patronu ödülü (`99zzz_end12.js`) partide her oyuncuya mı yalnız lidere mi? Yalnız yerel oyuncu alsın, konukta tekrar tetiklenmesin (`NET.host` kontrolü). | end12 | Çift ödül yok |
| 19 | Talim alanında (`99u_train10`) WebGL hasar sayıları (`DN12`) DPS ölçerle çakışıyor mu kontrol et; sayılar kuklada görünsün. | perf12 | Kuklada sayılar görünür |
| 20 | `README.md` sürüm notu: Alfa 1.2 özellik listesini (Ocak, Uber, İngilizce, efektler, dokular) 8 maddede güncelle. | README | Güncel |

## B · Önemli, orta (Haiku/Sonnet)

| # | Görev (prompt) | Dosya | Kabul |
|---|---|---|---|
| 21 | Zemin shader'ı (`wuv12`) ilk açılışta yazılımsal GPU'da 36 sn derleniyor. Yükleme ekranında `renderer.compile(scene,camera)` ile kale ve ilk zindan malzemelerini önceden derle (takılma oyuna girmeden olsun). | tex12, 10_main | İlk sahne geçişinde takılma yok |
| 22 | Orta kalite için zemin shader'ında 2. leke dokusunu kapatan bir kademe ekle (`TX12.q` 0/1/2): Düşük tek örnek, Orta stokastik tek katman, Yüksek tümü. | tex12 | Orta kalitede FPS ↑ |
| 23 | `FGOV` kalite düşürünce (`69_fps.js`) `TX12.q.value` da düşsün; yükselince geri gelsin. | fps, tex12 | Ağır sahnede otomatik hafifleme |
| 24 | Efekt sprite'ları (`fx13`) Düşük kalitede yarı sayıda (max 35) ve yer lekeleri 24 ile sınırlansın. | fx13 | Mobilde efekt yükü yarı |
| 25 | `99zzz_tex13.js` düşman gövde dokusu birleşik (merged) iskelette bazı parçalarda UV 0 → düz renk. `mergeGeos6` UV'yi taşıyor; hangi parçaların UV'siz olduğunu bul, onlara kutu-UV üret. | tex13, 76_r1 | Düşman gövdesinde doku her parçada |
| 26 | Hasar sayısı (`DN12`) İngilizce modda sayı biçimi (`1.234` / `1,234`) dil ayarına uysun. | perf12, i18n12 | EN'de virgüllü binlik |
| 27 | Üs deposu panelinde (`baseOpen11`) 120+ eşyada DOM yavaş; ızgarayı sayfalara böl (40'ar). | base11 | Büyük depoda akıcı |
| 28 | İngilizce: `say()` diyalogları için `EN12D.say` sözlüğü ekle (prolog + 6 görev veren, ~40 satır). | i18n12, 98_town10, content12 | Prolog İngilizce |
| 29 | İngilizce: banner/bigMsg başlıkları (KÜL FIRTINASI, UBER KADEME, OCAK YAKILDI…) sözlüğe. | i18n12 | Başlıklar İngilizce |
| 30 | `tools/i18n_audit.py`: `?lang=en` ile tüm panelleri açıp DOM'da kalan Türkçe karakterli metinleri listeleyen betik. | tools | Eksik çeviri raporu |
| 31 | Hata kaydı (ERR10) için Ayarlar'da varsayılan kapalı "Hata raporu gönder" seçeneği: açıksa Firestore `errors/{gün}` koleksiyonuna tekilleştirilmiş kayıt. Kuralı `firestore.rules`a ekle. | safe10, rules | Seçenek açıkken kayıt düşüyor |
| 32 | Sefer/Kül Kuyusu/Uber girişlerinde parti konuklarının açık dünyadaki gibi lideri takip etmesi (`w12` örneği). | net12 | Partide üç mod senkron |
| 33 | Kayıt yedeği (`_bak10`) tek kopya; son 3 yedeği döngüsel tut, Ayarlar'da "Yedekten geri yükle" listesi. | safe10 | 3 yedek seçilebilir |
| 34 | Üs işçilerinin çevrimdışı üretimini bulut eşitlemesiyle (accSync) uyumlu yap: iki cihazda çift üretim olmasın (`wt` en yenisi kazanır). | base11, 72_account | Çift üretim yok |
| 35 | Klasik can/mana çubuğu (`#hb12`) dikey modda ince şeritle çakışıyor mu, kumanda bağlıyken kontrol et; çakışıyorsa konumu `layoutMobileHud10`'a bağla. | v12 | Çakışma 0 |

## C · Orta önem, tasarım içerir (Sonnet)

| # | Görev (prompt) | Dosya | Kabul |
|---|---|---|---|
| 36 | Üs 2. aşama (sunucusuz kısım): ocak yanına Tezgâh + Örs; odun/taş/demirle iksir, bileme taşı, sur onarım kiti üretimi. | base11 | 3 tarif çalışıyor |
| 37 | Açık dünyada hafif hayatta kalma: soğuk göstergesi (gece artar, ocak/meşale yanında azalır), sıfırda yavaş can kaybı; zindanda kapalı. | v12, base11 | Gösterge + etki |
| 38 | Arka plan kasaba halkı (30 aktör) için ucuz "orta detay" gövde: kahraman gövdesinin yarı parçalı sürümü (yalnız Orta/Yüksek). Çizim çağrısı artışı ≤ %20. | body12, 98_town10 | Kutu görünüm gitti |
| 39 | Ateş/buz/şimşek mermi çekirdeklerini (`fx13`) oyun içinde doğrula; patlama küreleriyle çakışıyorsa küre opaklığını düşür. | fx13 | Çekirdekler görünür |
| 40 | Kan lekelerini zemin arazisine (`gY10`) göre eğimle hizala (basamakta havada kalmasın). | fx13, terrain10 | Leke zemine yapışık |
| 41 | Düşman YZ: menzilliler oyuncuya çok yaklaşınca geri çekilsin (kite), ezici türler telgraflı ağır vuruşla 1.2 sn kilitlensin. | 07_combat sarmalayıcı | Rol farkı hissediliyor |
| 42 | 20 yeni düşmanın özellik dengesini Talim/denetim betiğiyle ölç (`audit2.py` benzeri): öldürme süresi, hasar; aykırıları ayarla. | en12 | Rapor + ayar |
| 43 | Uber kademe sonrası "Uber Nişanı" bir şeye harcanabilsin: 5 nişan → seçili mitik eşyayı yeniden at. | end12 | Nişan harcanıyor |
| 44 | Partide ganimet modeli: kişisel ganimet (oda sahibi her oyuncuya ayrı üretir) ve parti panelinde arkadaş can/seviye. | 12_net sarmalayıcı | Kişisel düşüş |
| 45 | Hızlı mesaj tekerleği (kumanda/mobil): "Buraya", "Yardım", "İksir yok", "Patron" — 4 sn bekleme. | ntf10 | Mesajlar arkadaşta görünüyor |
| 46 | Ölüm ekranına "ölüm nedeni" grafiği (son 5 sn hasar kaynakları) ve öneri satırı. | 55_qol sarmalayıcı | Ekran bilgilendirici |
| 47 | Kodeks → Beceri gücü tablosuna "alan becerisi 5 hedefte" sütunu ve sınıflar arası karşılaştırma. | content12 | Tablo genişledi |
| 48 | Haftalık sezon görevleri: her hafta 3 görev (öldür/kat/patron), ödül sezon puanı. | end12, 50_season | Görevler dönüyor |
| 49 | CSS `!important` (189 adet) azaltma: `docs/CSS_AUDIT.md` en çok tekrarlanan 10 seçiciyi tek bloğa topla. | style.css | Sayı ↓, QA 0 |
| 50 | `docs/HOOKS.md` "üzerine yazma" 14 kaydı: bilinçli olanlara yorum ekle, gereksizleri sarmalayıcıya çevir. | çeşitli | Rapor temiz |

## D · Büyük/riskli ya da görsel kalite (Opus)

| # | Görev (prompt) | Dosya | Kabul |
|---|---|---|---|
| 51 | Zemin/duvar shader'ını tek bir `ShaderMaterial` sınıfına taşı (onBeforeCompile kırılganlığı bitti), stokastik + leke + AO + detay tek yerde, kalite kademeli. | tex12 | Aynı görüntü, daha hızlı derleme |
| 52 | Gerçek dokulu duvar biçimleri: biyom duvarlarına (kaya/sütun/kristal) triplanar doku + kenar aşınması. | tex12, 75_biomes | Duvarlar doğal |
| 53 | Merdiven ve kapı dokularını (`assets/tex`, Emre'nin sayfaları) arazi basamaklarına ve kale kapılarına bağla. | terrain10, world | Basamaklar taş merdiven |
| 54 | Kahraman gövdesi derin anatomi 2. tur: el parmakları, kas katmanı, yüz ifadesi (göz kırpma), saçta kumaş fiziği. | body12, 23_hero | Yakın çekim kalitesi |
| 55 | Silahlara özel saldırı animasyonu 2. tur: her silah türüne hazırlık–darbe–takip eğrileri, ağır silahta ağırlık aktarımı. | 93_anim10, 94_grip10 | Animasyonlar ayrışıyor |
| 56 | three.js r147 → r160+ (ES modül) geçiş planı ve uygulaması: `examples/js` kalktığı için yükleyici/composer yeniden yazımı, renk uzayı ve ışık birimi ayarı. | vendor, build.py, tüm ışıklar | Görüntü eşdeğer |
| 57 | Üs baskını (çok oyunculu): Firestore'da sur canı, sahibi çevrimdışıyken muhafız savunması, kural doğrulaması. | base11, rules | Baskın uçtan uca |
| 58 | TURN sunucusu entegrasyonu (ücretli hizmet seçimi Emre'de): ICE aday türü ölçümü, röle yerine TURN. | 12_net, 97_net10 | Simetrik NAT'ta P2P |
| 59 | Açık dünya parça akışı (64×64 chunk) + dünya haritası gerçek konum, kesintisiz büyük dünya. | 25_world, t10 | Büyük dünya akıcı |
| 60 | Mağaza/iOS hazırlığı: Capacitor ya da PWA→App Store sarmalı, ikon/ekran görüntüleri, gizlilik metni. | android/, yeni ios/ | Derleme alınabiliyor |

---
**Emre'nin elle yapacakları (model yapamaz):** `firestore.rules`ı konsola yapıştırıp Publish · TURN/mağaza hesapları · gerçek cihaz testleri (iPad+kumanda, Android, 3 cihaz oda göçü).
