# HANDOFF · Kül Mahzeni (Alfa 1.0.6)

Yeni oturum bu dosyayı okuyup soru sormadan devam edebilmeli. Kullanıcı: Emre. Ona Türkçe yaz.

Detaylı geliştirme yol haritası: `docs/YAPILACAKLAR.md`

## 1. Özet
Diablo/Path of Exile tarzı izometrik ARPG, tamamen Türkçe. Hedef platformlar: iPad Safari (dokunmatik + kumanda), Android Chrome ve APK (WebView); masaüstü de çalışır. Vanilla JS + three.js r128, framework yok. Çıktı tek, çevrimdışı çalışan bir HTML dosyası. Hesap ve bulut kaydı Firebase REST ile, online oyun MQTT röle + WebRTC P2P ile.

- Canlı: https://emreozslu.github.io/K-l-Mahzeni/
- APK: https://github.com/EmreOzslu/K-l-Mahzeni/releases/download/apk-latest/KulMahzeni.apk
- Claude artifact kopyası (erişim varsa): slug `e823433c-f1fd-4188-b391-482b9deb0034`, `shared_live: "public"`, dosya `index.html`

## 2. Dosya yapısı ve iş akışı
**Depo**
- `src/js/NN_ad.js`: 103 modül. Ada göre sıralı birleşir; yükleme sırası = dosya sırası.
- `src/style.css`, `src/template.html`: `/*CSS*/` ve `/*JS*/` yer tutucuları burada.
- `tools/build.py`: modülleri birleştirir, `vendor/three-r128/` betiklerini gömer, kökteki `index.html`'i yazar, `docs/CHANGELOG.md`'yi `27_v103.js`'ten üretir.
  - Web/APK çıktısında sesler gömülmez: `01b/01c/58/59/59b` modüllerindeki base64 mp3'ler `assets/snd/<sha1>.mp3`'ye yazılır, JS'te `"@assets/snd/…"` olarak kalır; `89_perf10.js` bunları öncelik sırasıyla `fetch`+decode eder. Müzik `assets/dungeon_music.mp3` / `boss_music.mp3`'ten akar.
  - `--check`: `node --check` + style.css parantez dengesi + modüller arası yinelenen üst düzey `const/let` taraması.
  - `--verify`: `index.html` kaynakla aynı mı. `--single YOL`: her şey gömülü tek dosya (artifact için, ~13,5 MB).
- `tools/qa.py`: Playwright duman testi (yatay mobil, dikey mobil, masaüstü): sayfa hatası ve mobil HUD çakışması arar, `qa_out/`'a görüntü yazar. Yerel Chrome için `KM_CHROME=/usr/bin/google-chrome`.
- `index.html`: derleme çıktısı (~2,9 MB). **Elle düzenleme.**
- `assets/`: dokular `tex/`, sesler `vo/`, müzik, `.glb` modeller, sezon görselleri. Çalışma anında göreli yolla yüklenir; taşıma.
- `sw.js`: önbellek `km-v2`, ağ öncelikli, `cache:'no-cache'`.
- `manifest.webmanifest`, `icon-*.png`: PWA dosyaları.
- `og.jpg`: paylaşım görseli. `og.png` eski görsel, kullanılmıyor ama korunuyor.
- `s1/`: 13 MB'lık sayfayı X/Facebook tarayıcısı okuyamadığı için hafif paylaşım sayfası.
- `android/`: Kotlin WebView.
- `.github/workflows/android.yml`: `index.html`, `assets` ya da `android` değişince APK'yı derleyip `apk-latest` sürümüne koyar. İmza anahtarı gizli taslak sürümde (`km-signing`); **silme**, yoksa güncellemeler eski sürümün üstüne kurulamaz.
- `.github/workflows/check.yml`: derleme ve tutarlılık kontrolü.
- `docs/CHANGELOG.md`: oyun içi sürüm notlarının kopyası. Daha eskisi git geçmişinde.

**Her değişiklikte**
1. `src/` içinde düzenle.
2. `python3 tools/build.py --check` ve gerekirse `python3 tools/qa.py`
3. Commit ve push (`index.html`, `assets/snd/`, `docs/CHANGELOG.md` de commit edilir).
4. Erişim varsa artifact'i `python3 tools/build.py --single /tmp/km.html` çıktısıyla güncelle (web `index.html`'i assets'siz çalışmaz).
6. Emre'ye kısa özet + gerekirse APK linki.

**Test**
- Kökte `python3 -m http.server 8765`.
- Playwright + Chrome: `--use-gl=swiftshader --enable-unsafe-swiftshader`.
- Oyun kapsamında kod çalıştırmak için `window.__ev("kod")` var.
- localStorage'a `km_ver_seen=<KMVER>` ve `km_s1_seen=1` yaz ki açılış pencereleri çıkmasın.
- Mobil öykünme: 851x393, Android UA. Test ortamında `#errBox`'ı gizle.
- Yeni karakter: `#bNew` → `#cName` doldur → `#cGo`.
- Test ortamında FPS düşük (~5–10); dokular ve ses yüklenmeyebilir, bu normal.

**Mimari kalıplar**
- **Fonksiyon sarmalama:** `{const _x=fn;fn=function(){…;return _x.apply(this,arguments)}}`. Davranış eklemenin standart yolu bu. Sonra gelen dosya dıştaki sarmalayıcı olur.
- **İsim çakışması:** Tüm modüller tek kapsamda (`(function(){…})()`); çakışma ölümcül. Yeni globallere benzersiz sonek koy: `…5`, `…6`, `…7`, `…8`, `…9`. Önce `grep`.
- **`XTICK.push(dt=>…)`:** Kare başı çalışır, PANEL açıkken durur. `13_content`'te tanımlı, ondan önceki dosyada kullanma.
- **Diğer yardımcılar:** `after(s,fn)` bölgeye bağlı zamanlayıcı. `PERSIST.push('alan')` kayda girer (`10_main`'de tanımlı). `SET.x` + `saveSet()` ayarlar.
- **Determinizm:** Harita üretimi `seeded(seed)` içinde yalnız `Math.random`/`RI`/`chance`/`pick`/`vnoise(…,z.seed)` kullanır; online'da misafir aynı haritayı üretir.

**Önemli modüller**
- `04_rig`, `23_hero`, `74_alpha`: prosedürel karakter.
- `06_world`: `genDungeon`, `buildTiles` (hücre maskeleri `tr9`, `gr9`, `hs9`), `decorate`.
- `07_*`: savaş. `10_main`: döngü, `enterFloor`, `eqLook`, `eqSig`.
- `11_pad`, `31_padnav`, `79_input`: kumanda ve dokunmatik.
- `12_net`: P2P; `ps` paketi `s` sıra no, `as` saldırı damgası, `lk` görünüm, `y`, `w` alanlarını taşır.
- `12b_room`: MQTT oda. `12c_party`: oylama (`rcAsk`, `rcStart`), enterpolasyon.
- `18_km2`: arena, oda sahibi yönetir.
- `24_layouts`: 8 eski yerleşim (`LGEN`).
- `24b_regions`: diyarlar (`THEMES9`, `GEN9`, `bigGen9`, `bossGen9`).
- `27_v103`: `KMVER` ve sürüm notları.
- `57_bossroom`: arena mühürü. `67_balance`: ızgarayı `GSC` 1.3 ile büyütür; `z.noScale9` varsa atlar.
- `68_guard`: ilk 4 dünya kademesi açık. `69_fps`: kare kilidi ve `FGOV`. `70_perf`: LOD, dondurma, gecikmeli kayıt.
- `72_account`: Firebase. Web config `apiKey AIzaSyD109U7u_2I5vkFtG-SUR_k5Z64A0v9nA8`, `projectId kul-mahzeni` (herkese açık web config). Kullanıcı adı `<ad>@kulmahzeni.oyun` olarak saklanır.
- `73_front`: başlık ve yaratma ekranı. `75_biomes`: 10 biyom.
- `76_r1`, `77_r2`, `78_r3`: öneri turları. `77_r2` İniş Dalları'nı (`ATL7`) içerir.
- `80_mobile`: mobil HUD, otomasyon `AU9`. `81_online`: kalıcı oda, yeniden bağlanma, açık oda listesi.
- `84_regions2`: çatılar, patron yolu düşmanları, kısım duyurusu, Ruh Yoldaşı ödülü.
- **1.0 modülleri:** `85_feel` vuruş tokluğu (`impactFeedback10`, silah ağırlığı duraksaması, 240 ms duraksama tavanı, element ölümleri) ve hasar alma (`takenFx10`, yön yayı, ES kırılması, SIYRILDI, kalp atışı). `86_net10` uzak görünüm birleştirme, arena atomik sıfırlama, i-frame "KAÇTI", arena şeridi, ping noktası, ağ hata rozeti, `KMDIAG10` tanı aracı. `87_portrait` yön (body.port/land, `SET.ori10`, `KMAndroid.setOrientation`), dikey kamera, `layoutMobileHud10` (tek HUD otoritesi: başparmak yayı + iksirler), tek el modu (`SET.oneHand10`). `88_look` kahraman oranları, sınıf siluet kiti, kenar ışığı (`rim10`), koşu eğilmesi, düşman doğuşu. `89_perf10` kademeli ses, sıfır tahsisli ışık, devasa kat dalga yedeği (`z.res10`, profil tavanı 90/120/150), ısınma koruması, F3 performans katmanı. `90_flow10` 140 ms girdi tamponu, akış hızı bonusu, patron ölünce mermi/tehlike temizliği, patron arenasında geniş kamera, ses kanal sınırı ve müzik bastırma, ölüm kaydı kopyalama, kısım geçiş kemerleri (`z.gates9`). `91_rig10` insansı iskelet: `splitLimb10` uzuvları diz/dirsekten böler (birleşik kahraman geometrisini üçgen ağırlık merkezine göre ikiye ayırır, `GEO_CACHE10`), takma adlar `thighL/R kneeL/R shinL/R upperArmL/R elbowL/R forearmL/R pelvis waist`; `robePanels10` cübbeli sınıflarda kapalı eteği gizleyip 4 panelli yırtmaçlı etek kurar; `animRig` sarmalayıcısı sönümlü harmanlama (`sm10`), diz/dirsek, kontrapost, sınıf duruşları (`STANCE10`), 3'lü kombo, üst gövde ayrışması ve `clothStep10` (bacak itme çözücüsü + yay-sönümleyici pelerin/etek, uzakta 20 Hz). Kodeks 'Formüller' sekmesi de burada. Dikey kamera `87_portrait`'te `K=1.24` ile uzaklaştırılır.

## 3. Mevcut durum
**Çalışan**
- 5 bölüm × 50 kat. Sınıflar, beceri ve pasif ağacı, eşya, craft, kasaba, sezon S1, kodeks.
- Firebase hesap ve bulut kaydı.
- 4 kişilik parti ve parti oylaması (iniş / arena / herkes kaleye; herkes onaylarsa birlikte geçilir).
- PvP arena, 60 FPS kilidi, mobil HUD, portal 2,5 sn.

**Diyarlar (0.9.9)**
- Diyar = `floor((kat-1)/5)`. Tema = `THEMES9[(ri*5+5)%12]`.
- Her diyarın 5. katı 2–3 kısımlı devasa harita. Boss katı = 2 kısım yaklaşma yolu + r=16 arena.
- Sadece `enterFloor` (`REG9.on`) ve harita (`kind:'map'`) üretiminde devreye girer.
- Pet artık 1. bölüm 25. kat ödülü (`P.petUnl`; `maxFloor≥26` olan eski karakterlerde otomatik açık).

**Doğrulanmamış**
- 0.9.8.4–1.0.x online değişiklikleri iki gerçek cihazla denenmedi (sahte uzak oyuncuyla test edildi).
- Dikey mod ve tek el modu gerçek telefonda denenmedi (393x851 öykünmesiyle test edildi).
- Devasa katlar artık profil tavanıyla (90/120/150) çalışıyor; gerçek cihaz FPS'i ölçülmedi.
- Harici seslerin APK WebViewAssetLoader üzerinden fetch'i cihazda denenmedi.
- Emre Firestore kurallarını konsola yapıştırmalı:
  - `users`: kişi yalnız kendi belgesine erişir.
  - `echoes`: giriş yapan okur, uid + m≤80 ile oluşturur.
  - `rooms`: giriş yapan okur, uid eşleşmesiyle oluşturur ve günceller, sahibi siler.

## 4. Kararlar ve vazgeçilenler
- **Arena:** Raunt ve skor yalnız oda sahibinde (`arenaResolve`). Çift çözümleme çökertiyordu.
- **KayKit GLB karakterleri kapalı** (`GLB64` boş); prosedürel rig kullanılıyor.
- **Dinamik çözünürlük kapalı** (titreme). Kare kilidi + `FGOV` var; `FGOV` 2. seviyede bloom'u kapatır.
- **Bellek:** `Material.prototype.dispose` işlemsiz; shader yeniden derleme takılmasını önlüyor.
- **Mevcut sistem kopyalanmadı:** rün → "Mühür", atlas → "İniş Dalları" adıyla eklendi. İniş Dalları artık biyom değiştirmez; sadece risk/ödül verir.
- **Dokunmatik:** `touch-action:manipulation` Android'de dokunmayı donduruyordu → `none`. `#mmw`'de yalnız `#mm` tıklanabilir.
- **iPad Safari:** `NotAllowedError` (ses/titreşim/tam ekran) yakalanır ve gösterilmez (`__benign`).
- **Kumanda:** Zaman damgası koruması yalnızca damganın değiştiği görülünce (`PAD.tsOk`) devrede.
- **Otomasyon varsayılan kapalı.** Mobil log yavaş akar (~10 sn).
- **Paylaşım:** `/s1/` hafif sayfası, çünkü 13 MB sayfa önizleme vermiyor.
- **Derleme:** `vendor/` gömülü; derleme CDN'e ve internete bağlı değil.
- **Git geçmişi yeniden yazılmadı** (`.git` ~630 MB). Hiçbir şey kaybolmasın diye.

## 5. Bilinen sorunlar
- Uzak oyuncu modeli en fazla 700 ms'de bir yeniden kurulur; hızlı eşya değişiminde bir an eski görünüm kalabilir.
- Devasa katlarda biyom süsü yok; tek kısımlı katlarda var.
- İlk birkaç saniye bazı sesler yedek sentezle çalar (harici sesler arka planda yükleniyor).
- Oylama kumandada LB+RB / LT+RT; ilk 600 ms kilitli.
- Artifact sürümünde indirme linkleri çalışmaz (görüntüleyici izin vermiyor). GitHub sürümü etkilenmez.

## 6. Sıradaki adımlar (öncelik sırasıyla)
1. Gerçek cihazda: iki telefonla online, dikey/tek el modu, harici seslerin APK'da yüklenmesi.
2. 30 maddelik listeden yapılmayanlar (bkz. CHANGELOG 1.0.1–1.0.5 ve aşağı): Voronoi dokunma çözümleyici, sınıfa özel takla animasyonları, düşman/patron yeniden modelleme, zemin chunk'lama ve InstancedMesh dekor birleştirme, hasar sayıları DOM havuzu, eşya kademe/özellik derinliği (P25), üretim olasılık tablosu ve merhamet (P26), antrenman kuklası DPS ölçer genişletmesi (P27), Uber patron kademesi ve antrenman denemesi (P29), patlayan düşmanı dondurup ölüm patlamasını iptal etme (P24), PvP'de CC azalan süresi (oyuncuya CC uygulanmadığı için şu an gereksiz).
3. Emre'den gelecek yeni istekler.

## 7. Emre'nin tercihleri ve kuralları
**İletişim**
- Türkçe, doğal, kısa. Yapay zekâ klişesi yok.
- Test edemediğini açıkça söyle.
- Birden çok soruyu çoktan seçmeli form olarak sor.

**Teslimat ve sürüm**
- Her değişiklik GitHub'a gider (APK otomatik derlenir), artifact güncellenir, kısa özet verilir.
- Özellik paketinde `KMVER` artar ve `27_v103.js`'e not eklenir. Küçük düzeltmede sürüm **artmaz**.

**Platform**
- iPad Safari + kumanda ve Android dokunmatik birinci öncelik.
- Mobil HUD sade olsun; öğeler üst üste binmesin.

**Tasarım dili**
- Karanlık fantezi, Diablo/PoE.
- Cinzel başlıklar; altın/kahve (`#ffe0a8`, `#c8b090`), vurgu turkuaz `#7fe0ff`.
- Mobilde saydam, ince öğeler; sert kırmızı kenar efekti yok.

**Kod stili**
- Mevcut sıkıştırılmış tek satır JS, global sarmalama, benzersiz sonek.
- Framework ya da CDN yok, three r128 API'si.
- Önce `grep`; var olan sistemi kopyalama.

**Yapılmayacaklar**
- Emre adına şifre/token girme ya da hesap açma; GitHub token'ını oyunda kendisi girer.
- Otomasyonu kendiliğinden başlatma.
- Hızlı akan bildirim.
- Sorulmamış büyük yeniden yazım.
- `assets/`, `index.html`, `sw.js`, `og.jpg`, `s1/` yollarını taşıma (site, APK ve paylaşım linkleri kırılır).
