# HANDOFF · Kül Mahzeni

Bu belge projeyi devralan kişi ya da yapay zekâ içindir: okuduktan sonra soru sormadan çalışmaya başlayabilmelisin.
Sürüm: **Alfa 1.2** (+ sürüm numarası artırılmadan yapılan düzeltmeler, §9). Kullanıcı: **Emre**. Ona **Türkçe** yaz.

| Belge | Ne için |
|---|---|
| `docs/HANDOFF.md` | (bu dosya) mimari, iş akışı, kurallar, kararlar |
| `docs/arsiv/YAPILACAKLAR.md` | öncelikli yol haritası (P0–P3), kabul ölçütleri, ✅/🟡/⬜ durumları |
| `docs/arsiv/EKSIKLER.md` | 50 maddelik eksik analizi (mimari, performans, görsel, denge, içerik, mobil, online) |
| `docs/oto/MODULES.md` | modüllerin tek satırlık haritası (otomatik üretilir) |
| `docs/oto/CHANGELOG.md` | sürüm notları (oyun içi "Yenilikler"den otomatik üretilir) |
| `docs/FIRESTORE_RULES.md` | Firebase güvenlik kuralları, kopyala-yapıştır |

---

## 1. Proje bir bakışta
Diablo / Path of Exile tarzı izometrik aksiyon RPG; tamamen Türkçe. **Vanilla JS + three.js r147** (r128'den yükseltildi; `examples/js` biçimini taşıyan son sürüm), framework yok, sunucu yok.
Çıktı tek bir `index.html`; GitHub Pages'te yayınlanır, Android'de WebView kabuğuyla APK olur, iPad'de Safari'den "Ana Ekrana Ekle" ile oynanır.

- Canlı: https://emreozslu.github.io/K-l-Mahzeni/
- APK: https://github.com/EmreOzslu/K-l-Mahzeni/releases/download/apk-latest/KulMahzeni.apk
- Hedef cihazlar (öncelik sırası): **iPad Safari + DualShock kumanda**, **Android telefon** (Chrome ve APK, yatay ve dikey), masaüstü.
- İçerik: 5 bölüm × 50 kat = 250 kat, 50 diyar; 5 sınıf; eşya/üretim/pasif ağaç; kasaba (Kül Kalesi); 4 kişilik online parti; PvP arena; Firebase hesap ve bulut kaydı; sezon (Kül Yağmurları S1).

## 2. Depo düzeni
```
src/js/NN_ad.js     144 modül; ada göre sıralı birleşir (yükleme sırası = dosya sırası)
src/style.css       tüm stiller (tek dosya)
src/template.html   sayfa iskeleti: /*CSS*/ ve /*JS*/ yer tutucuları
tools/build.py      derleyici (aşağıda)
tools/qa.py         Playwright duman testi
vendor/three-r147/  three.js ve kullanılan eklentiler; derlemede satır içine gömülür
assets/             dokular (tex/), sesler (snd/: derleyici üretir), müzik, .glb modeller, seslendirme (vo/)
android/            Kotlin WebView kabuğu (MainActivity.kt: KMAndroid köprüsü)
docs/               belgeler (yukarıdaki tablo)
s1/, og.jpg         sosyal medya paylaşım sayfası ve önizleme görseli
index.html          DERLEME ÇIKTISI — elle düzenleme
sw.js               service worker: kabuk önce-ağ, assets/ önce-önbellek
```
**Taşınmaması gerekenler:** `index.html`, `assets/`, `sw.js`, `og.jpg`, `s1/`, `manifest.webmanifest`, `icon-*.png` (site, APK ve paylaşılmış linkler bu yollara bağlı).

## 3. İş akışı
```bash
python3 tools/build.py --check            # derle + node sözdizimi + CSS parantez + yinelenen const/let taraması
python3 tools/build.py --verify           # index.html kaynakla aynı mı (CI de bunu yapar)
python3 tools/build.py --single out.html  # her şey gömülü tek dosya (~13,5 MB; Claude artifact için)
KM_CHROME=/usr/bin/google-chrome python3 tools/qa.py   # 3 görünüm: hata + mobil HUD çakışması
```
Derleyici ayrıca `docs/oto/CHANGELOG.md` ve `docs/oto/MODULES.md`'yi üretir. Web çıktısında ses/müzik gömülmez: `01b/01c/58/59/59b` modüllerindeki base64 mp3'ler `assets/snd/<sha1>.mp3`'ye yazılır ve JS'te `"@assets/snd/…"` olarak kalır (`89_perf10.js` öncelik sırasıyla yükler).

**Her değişiklik:** `src/`'de düzenle → `build.py --check` (gerekirse `qa.py`) → `index.html`, `assets/snd/`, `docs/` ile birlikte commit → `main`'e push.
Push sonrası otomatik: GitHub Pages yayını, **Android APK** iş akışı (`apk-latest` sürümü), **Derleme kontrolü** iş akışı.
Claude artifact'e erişim varsa (slug `e823433c-f1fd-4188-b391-482b9deb0034`, `shared_live: "public"`) `--single` çıktısını yayınla; web `index.html`'i `assets/` olmadan sessiz kalır.

**Test ipuçları:** `python3 -m http.server` kökte; Playwright'ta `window.__ev("kod")` oyun kapsamında kod çalıştırır; açılış pencereleri için localStorage `km_ver_seen=<KMVER>` ve `km_s1_seen=1`; yeni karakter: `#bNew` → `#cName` → `#cGo`; tanı aracı `KMDIAG10.fake('cadi')` sahte uzak oyuncu ekler. Yazılım GL'de kare hızı çok düşüktür, zamanlamaya bağlı kontroller yanıltır.

## 4. Mimarinin kuralları
1. **Tek kapsam.** Tüm modüller tek bir fonksiyon kapsamında birleşir. Aynı adlı iki üst düzey `const/let` derlemeyi kırar → yeni globallere benzersiz sonek ver (`…5`, `…9`, `…10`) ve önce `grep`.
2. **Sarmalama ile genişletme.** Davranış eklemenin standart yolu: `{const _x=fn;fn=function(){…;return _x.apply(this,arguments)}}`. Sonra gelen dosya dıştaki sarmalayıcıdır. Bir fonksiyonu baştan atamak (`fn=function…`) önceki sarmalayıcıları siler — yapmadan önce `grep "fn=function"`.
3. **Kare kancaları.** `XTICK.push(dt=>…)` her oyun karesi (panel açıkken durur; `13_content.js`'te tanımlı, ondan önceki dosyalarda kullanma). `render` sarmalayıcıları animasyondan sonra, çizimden önce çalışır. `after(s,fn)` bölgeye bağlı zamanlayıcı.
4. **Kalıcılık.** Oyuncu alanı kayda girsin diye `PERSIST.push('alan')`; ayarlar `SET.x` + `saveSet()`.
5. **Determinizm.** Harita üretimi `seeded(seed)` içinde yalnız `Math.random`/`RI`/`chance`/`pick`/`vnoise(…,z.seed)` kullanır; online'da misafir aynı haritayı aynı seed'den üretir.
6. **Bellek.** `Material.prototype.dispose` bilerek işlemsiz (shader yeniden derleme takılmasını önler) → materyalleri havuzla/önbellekle (`fadeMat`, `DMP10`, `MAT_CACHE10`); her karede `new` yapma.
7. **Kalite profili.** `QL` = low/mid/high (`03_engine.js`); `HIGH` PBR + bloom (yalnız masaüstü), `MID` Lambert, `LOW` sade. Mobil ve APK otomatikte `mid`.

## 5. Sistem haritası (tam liste: `docs/oto/MODULES.md`)
| Alan | Dosyalar |
|---|---|
| Motor, kamera, ışık, sis, parçacık | `03_engine`, `69_fps` (60 FPS kilidi, `FGOV`), `70_perf` (LOD, ısınma), `89_perf10` |
| İskelet, animasyon, görünüm | `04_rig`, `04b_anim`, `64_anim`, `23_hero` (detaylı kahraman), `88_look` (oranlar, sınıf siluetleri), `91_rig10` (diz/dirsek, cübbe panelleri, kumaş, harmanlama, kombo) |
| Dünya, harita üretimi | `06_world`, `24_layouts`, `24b_regions` (diyarlar), `84_regions2`, `75_biomes`, `57_bossroom` |
| Savaş, vuruş hissi | `07_combat`, `07b–07g`, `62_impact`, `65/66_combat`, `85_feel` (tokluk, hasar alma), `90_flow10` (girdi tamponu, akış) |
| Veri, eşya, denge | `02_data`, `02b_data`, `05_items`, `54_craft`, `67_balance`, `28_balance` |
| Arayüz, HUD | `09_ui`, `09b_hud`, `48_ui2`, `56_flow`, `80_mobile`, `87_portrait` (dikey, tek el, `layoutMobileHud10`) |
| Girdi | `11_pad`, `31_padnav`, `79_input`, `10b_click` |
| Online | `12_net` (P2P, `ps` paketi), `12b_room` (MQTT oda), `12c_party` (oylama `rcAsk`, enterpolasyon), `18_km2` (arena), `81_online`, `86_net10` |
| Hesap, kayıt | `10_main` (kayıt), `72_account` (Firebase), `51_cloud` (Gist) |
| Ön yüz, sürüm | `73_front` (başlık, yaratma), `27_v103` (`KMVER` + sürüm notları) |
| 1.1 modülleri | `99w_cls10` (Mızrakçı/Bekçi/Dansçı becerileri, silah modelleri `spear/flail/blades`), `99x_bal11` (erken oyun, tempo, düşüş, son 5 kat, silah sırtta), `99y_nav11` (ışık sütunu, mini harita hedefi, dikili taşlar), `99z_boss11` (fazlar, sinematik), `99zz_items11` (eşya ×4), `99zz_perf11`. |
| 1.0.7 modülleri | `92_fix10` (panel kilidi, iOS müzik kilidi), `93_anim10` (kırbaç, sınıf taklası), `94_grip10` (silah tutuşları, Ateş Topu şarjı `CHGSK10`), `95_col10` (dekor çarpışması + `colFix10` ulaşılabilirlik güvencesi, duvar arkası vuruş), `97_net10` (ping, uyarlanır enterpolasyon, P2P sabır/yeniden deneme, PvP gecikme telafisi), `98_town10` (yaşayan kale, görev verenler `tq10`), `99_vfx10` (seviyeye bağlı VFX), `99b_capstone10` (nihai beceriler), `99c_wpboss10` (25/50 patron kartı). Sekme dönüşü: `69_fps` (`dprBase10`, ısınma, histerezis). |

## 6. Online ve hesap
- **Bağlantı:** MQTT genel röle (oda kodu) + WebRTC P2P. Oda sahibi otoritedir (düşmanlar, arena skoru `arenaResolve`). Oyuncu durumu `ps` paketi: `s` sıra no (eskiler atılır), `as` saldırı damgası, `lk` görünüm (değişince ve 4 sn'de bir), `iv` takla dokunulmazlığı, `y`/`w` sıçrama/fırıldak. Paket hızı arenada 20 Hz, zindanda 12–15 Hz.
- **Parti oylaması:** iniş / arena / "herkes kaleye"; herkes onaylarsa birlikte geçilir. Kumanda LB+RB kabul, LT+RT red, ilk 600 ms kilitli, 20 sn'de iptal.
- **Firebase:** web config `apiKey AIzaSyD109U7u_2I5vkFtG-SUR_k5Z64A0v9nA8`, `projectId kul-mahzeni` (herkese açık web anahtarı). Kullanıcı adı `<ad>@kulmahzeni.oyun`. Kayıt `users/{uid}/slots/{i}` (gzip+base64). Kurallar `docs/FIRESTORE_RULES.md`.

## 7. Kararlar ve vazgeçilenler
- KayKit GLB karakterleri kapalı (`GLB64` boş); prosedürel rig + `23_hero` detayları kullanılıyor.
- Dinamik çözünürlük kapalı (titreme yapıyordu); yerine kare kilidi + kademeli kalite yöneticisi.
- Mobilde tam ekran bloom kapalı (ekranı puslu yapıyordu); sis kamera mesafesine bağlı.
- Var olan sistem kopyalanmaz: rün → "Mühür", atlas → "İniş Dalları" adıyla eklendi; İniş Dalları biyom değiştirmez.
- `touch-action:manipulation` Android'de dokunmayı donduruyordu → `none`.
- iPad Safari'nin `NotAllowedError`'ları yakalanır, hata kutusu açmaz (`__benign`); ağ hataları köşede rozet olur.
- Savaş otomasyonu varsayılan **kapalı** (Emre istemedi).
- 13 MB sayfa sosyal önizleme vermediği için `/s1/` hafif sayfası var.
- Git geçmişi yeniden yazılmadı (`.git` büyük) — hiçbir şey kaybolmasın diye.

## 8. Bilinen sorunlar ve doğrulanmamışlar
- Online (iki gerçek cihaz), dikey/tek el modu, APK'da harici seslerin yüklenmesi, devasa katlarda mobil FPS gerçek cihazda **denenmedi**.
- Uzak oyuncu modeli en fazla 700 ms'de bir yeniden kurulur.
- Devasa (çok kısımlı) katlarda biyom süsü yok.
- İlk birkaç saniye bazı sesler yedek sentezle çalar.
- Artifact görüntüleyicisinde indirme linkleri çalışmaz (GitHub sürümü etkilenmez).
- **Safari'de müzik sesi sorunu bildirildi** (belirti belirsiz; `76_r1.js` MediaElementSource zinciri şüpheli) → `docs/arsiv/YAPILACAKLAR.md` B maddesi. Mobil HUD düğmelerinin panel üstünde pırpırı → A maddesi.

## 9. Sürüm numarası artırılmadan yapılanlar (1.0.7 sonrası)
- 1.0.7 notlarına sonradan eklenenler: kumanda donması, arena vekil zombisi, bildirim katmanları/Rally Ping (`99h_ntf10`), ışık harmanlaması (`99f_light10`), dikey şerit (`99g_port10`), TV (`99d_tv10`), hata düzeltmeleri (`99e_fix10`), genişletilmiş STUN.
- Güncel durum, sıradaki iş ve bekleyen hatalar: `docs/PLAN.md` (tek plan kaynağı).

### 1.0.7'de öğrenilenler (sonraki yapay zekâ için)
- **Kalite yöneticisi tuzağı:** `FGOV.base`'i renderer'dan okumak, düşük kademede her `resize`'da DPR'ı üst üste küçültüyordu. Taban hep `dprBase10()`.
- **Aynı sınıfı iki modül açıp kapatmasın:** `calm` sınıfı `34_mobclean` ve `56_flow`'da farklı yarıçapla toggle ediliyordu → pırpır. Bir sınıfın tek sahibi olsun.
- **`dealHit` `fx/fz` = itme kaynağı, saldırgan konumu değil:** mermide `p.x-p.vx` (bir saniye geri). Görüş kontrolünü yalnız `fx===P.x` vuruşlarına uygula.
- **Dekor çarpışması koyarken mutlaka ulaşılabilirlik taraması** (`colFix10`): kapı ağzındaki tek bir sandık bölüm kesebilir.
- **iOS Safari:** `<audio>.play()` dokunuş dışında reddedilir ve `.catch(()=>{})` bunu gizler; AudioContext `interrupted` durumunda kalabilir.
- **Kumanda bekçisi tuzağı:** Safari kumanda `timestamp`'ı yalnız değişince ilerler; "zaman damgası durdu = donmuş" varsayımı basılı tutmayı öldürür.
- **Arena vekili (`ENEMY.pvpd`):** `07_combat` her kare düşman görünürlüğünü açar; gizlenecek modeli sahneden ayır, `visible=false` yetmez.
- **Playwright testinde:** `BOON_OPEN`, sürüm notu (`#kmnew`) ve günlük mühür pencereleri oyunu duraklatır/örter; `79_input` bekçisi gerçek parmak yokken basılı tuşu bırakır (`IN9.ptr.add(99)`). İsim en az 2 harf.
- **Bilinen aralıklı hata:** uzun oturumda nadiren tek karelik `isInterleavedBufferAttribute of null` (çizimde null geometri özelliği; sahne taramasında yakalanamadı, büyük olasılıkla eşzamansız GLB). Hata kaydında görülürse kaynağı bulunmalı.
- **Yeni sabah modülleri:** `99o_gfx10` (anizotropi, FXAA), `99p_sfx10` (sentez sesler `SYN10`), `99q_netfx10`, `99r_coop10` (`EV.altar10/breach10`), `99s_mig10`, `99t_world10` (`enterDir10`), `99u_train10` (`enterTrain10`, `practiceBoss10`).
- Yazılım GL'de iki sekme ~3–5 FPS çizer: ping/FPS ölçümleri burada anlamsız, gerçek cihazda ölç.

## 10. Emre'nin tercihleri ve kuralları
- **İletişim:** Türkçe, doğal, kısa; yapay zekâ klişesi yok. Test edemediğini açıkça söyle. Birden çok soru varsa çoktan seçmeli form.
- **Teslimat:** her değişiklik GitHub'a (APK otomatik) + artifact; sonunda kısa özet ve gerekirse APK linki.
- **Sürüm:** özellik paketinde `KMVER` artar ve `27_v103.js`'e not eklenir; küçük düzeltmede **artmaz**.
- **Platform:** iPad + kumanda ve Android dokunmatik birinci sınıf. Mobil HUD sade; öğeler üst üste binmez.
- **Tasarım dili:** karanlık fantezi (Diablo/PoE); Cinzel başlıklar; altın/kahve `#ffe0a8` `#c8b090`, vurgu turkuaz `#7fe0ff`; mobilde saydam ince öğeler; sert kırmızı kenar efekti yok; erken oyunda abartılı renkli efekt yok.
- **Kod stili:** mevcut sıkıştırılmış tek satır JS, sarmalama, benzersiz sonek; framework/CDN yok; three r147 API'si (sRGBEncoding ve eski ışık modeli hâlâ geçerli; r152+ colorSpace, r155+ fiziksel ışık değişir).
- **Yapma:** Emre adına şifre/token girme, hesap açma (GitHub token'ını oyunda kendisi girer); otomasyonu kendiliğinden başlatma; hızlı akan bildirim; sorulmamış büyük yeniden yazım.

## Alfa 1.2 · modüller ve öğrenilenler
| Modül | İş |
|---|---|
| `99zzz_base11` | Ocak (üs): arsa, 4 kademeli sur, depo + öneri, hizmetkâr/muhafız/işçi, kaynak, ısınma |
| `99zzz_bal12` | Kat zorluğu kesintisiz (bölge testere dişi kalktı; patron katları eski çarpanla) |
| `99zzz_end12` | Uber Sunağı, haftanın patronu, kademe kırpması, üretim olasılık tablosu |
| `99zzz_perf12` | Parçalı InstancedMesh + elle kamera elemesi (`CUL12`), dekor örnekleme, `freeZone12`, kumaş önbelleği, WebGL hasar sayıları, `icFix12` |
| `99zzz_net12` | Partiyle açık dünya (`w12`/`w12ok`), dm tavanı, hesap kurtarma/silme |
| `99zzz_a11y12` | Erişilebilirlik, tuş atama (`KB12`), kontrol noktası, `MIG12` göçleri, Şifacı rolü |
| `99zzz_content12` | Düşman çeşitliliği, müzik tonu, sinematik prolog, Beceri gücü, 3 görev veren |
| `99zzz_en12` | 20 yeni düşman (`EN12` tablosu, `tr12` özellikleri) |
| `99zzz_ic12` | İkon atlasları (`IC12`, `ic12Svg`, `itemIc12`, `SKP12`), patron kartı, Bestiyer, dünya haritası (`openMap12`), sancaklar |
| `99zzz_v12` | Sarsıntı ayarı, iPad klavye, aç-kapa koruması, klasik çubuk (`#hb12`), rozet, çatı saydamlığı, prolog metni, Kül Fırtınası |

**Öğrenilenler:**
- three.js r128: aynı malzemeyi paylaşan iki InstancedMesh'ten biri `instanceColor` taşıyıp diğeri taşımazsa "isInterleavedBufferAttribute of null" ile çizim çöker. Artık her InstancedMesh beyaz renk tamponuyla doğar (`perf12`).
- r128 InstancedMesh'te sınır küresi yok; kamera elemesi yanlış çalışır. Parçalara `sph12` ile elle küre ver, `frustumCulled=false`.
- SVG `<image>` atlasına CSS filtresi verme: filtre atlasın tamamına uygulanır, her ikon dev ara bellek açar ve sayfa çöker. Filtre dış küçük `<svg>` üstünde.
- Kodun aynı anda yaptığı `closePanel(); openX()` geçişini engelleyen koruma yazma; dokunmatik çift tetik koruması 30–450 ms ve son dokunuşla sınırlı.
- Yeni sarmalayıcı eklemeden önce `python3 tools/hooks.py` çalıştır; "Silinen sarmalayıcılar" sütunu boş kalmalı.
- **Alan otoriteleri:** mobil düzen `layoutMobileHud10`, vuruş hissi `99zzz_v12` (sarsıntı tavanı), iskelet harmanlama `sm10`, ikonlar `IC12`, zemin çizimi `perf12`.

## Alfa 1.2+ ek modüller
| Modül | İş |
|---|---|
| `99zzz_body12` | Verlet pelerin (`clothStep12`), doğal duruş (`stance12`, `off12` = taban değere **ofset** ekler — ölçek için 1+x değil x ver), anatomik yüz katmanı, adlı NPC'lere kahraman gövdesi (Orta/Yüksek) |
| `99zzz_snd12` | CC0 Kenney sesleri varyant olarak, açık dünya müziği; `assets/sfx12/CREDITS.md` |
| `99zzz_i18n12` | İngilizce: veri çevirisi + DOM gözlemcisi; `?lang=en` |
| `99zzz_tex12` | Emre'nin doku paketleri `assets/tex/em_*` (renk+normal+pürüzlülük); her kalitede renk haritası |

**Öğrenilen:** `pbr()`/`hMat` dokuları eskiden yalnız Orta/Yüksek kalitede yükleniyordu; telefonlar Düşük'e düştüğünden hiç doku görmüyordu. Yeni malzeme işi Düşük kaliteyi de kapsamalı.

## Doku sistemi (sx_*)
- Kaynak: Emre'nin fotoğraf sayfaları → `gensx.py` (karo kesme, etiket/gökyüzü filtresi, dikişsiz, çukur + kavite AO, normal/pürüzlülük). Seçim listesi: `sx_pick.json` (scratchpad; gerekirse yeniden üret).
- Kategoriler (22): floor_flag/cobble/moss/ash/soil, wall_block/stone, dun_wall, castle_wall, brick_ruin, cave, cliff, rock_face, bark, wood, leather, cloth_dark, knit, linen, drape, burlap, plate, iron, scratch. Her biri `_0` / `_1` varyant.
- `99zzz_tex12`: `TX12.dun` (bölge/kat → zemin, zemin2, duvar), `TX12.kind` (kahraman malzemesi), `TX12.props` (sahne eşyaları). Shader: `wuv12` (stokastik döşeme, yükseklik tabanlı AO, mikro çukur).
- Öğrenilen: r147 `ShaderMaterial` dışındaki `onBeforeCompile` yerinde değişiklikte uniform nesnelerini paylaşılan `userData.u12` üzerinden güncelle; aksi halde zemin değişince eski değer kalır.

## Doku ve efekt katmanı (son durum)
- `99zzz_tex12`: zemin/duvar ana katmanı 1K gerçek PBR (Poly Haven), lekeler em_/nf_/sx_ (ton eşlemeli `tone13`, `TX12.avg` = tüm dokuların ortalama rengi). Shader: stokastik döşeme, yakın detay katmanı, harita AO (`gao13`: duvar ızgarası bulanık doku → zemin duvar dibinde koyulaşır), duvar tabanı gölgesi, duvarda örnek renginden sonra doygunluk kısma.
- `99zzz_tex13`: eşya, düşman/NPC gövdesi (iskelet türüne göre), silah, su dokuları.
- `99zzz_fx13`: `assets/fx13` sprite'ları — kan (vuruş + yer lekesi), mermi çekirdeği (elemente göre), patlama (renk tonuna göre), rün çemberi (büyü), donma/şok/tutuşma katmanı, donmuş ölümde kırılma. Ayarlar → "Efekt dokuları".
- Kaynak sayfaların kareleri ~200 px: bu yüzden zemin ana katmanı olarak değil, leke/ikincil olarak kullanılır.

## Alfa 1.3 · Yükseliş Yolları (`99zzzzzz_yol18.js`)
- Veri: `YOLD18[sınıf][0..5]` (ad, renk, element, beceri, SA_ARCH kombosu, açıklama, imza türü, eşya, ana hasar anahtarı); İngilizce `YEN18`. Yol 1 → ilah 3/4, yol 2 → ilah 5/6. Kartlar `assets/ui/paths/<sınıf>_<n>.webp` (`tools/slice_paths.py` 4 sayfadan keser).
- Kayıt `P.yol18={a,g,q,qg,c}`; beceriler `SKILLS['y18_<sınıf>_<n>']` (a:'yol18'), `yolSync18()` sınıf listesine yalnız seçili olanları koyar. Eşyalar `BUNI` 'y18_…' (yalnız görev ödülü/patron düşüşü).
- Aura: oyuncuda tek halka(+ilahta ikinci halka, taç, hâle) kalıcı ağ; online `netLook().yc/yg` → `netBuildRemote` sarmalayıcısı. `vfxLv10` sarmalayıcısı: Sv<50 ≤ .85, yol 1.1, ilah 1.45; Sv<50 `shake` ×.75.
- Seçim penceresi 1,5 sn'lik denetimle güvenli anda (kasaba ya da 12 m'de düşman yok) bir kez açılır; Gelişim → Yükseliş'ten de seçilir. Sıfırlama altınla (`yolRsCost18`).
- Görünüm: `eqLook` sarmalayıcısı pelerin/omuzluk/kemer/gövdeyi yol rengine çeker, ilahta miğfer boynuzlu + yol renginde parlar (rig kurulurken; kare maliyeti 0). İmza hareketleri `yolMove18` (yüksel-çakıl, gölge sıçrayışı, girdap, kan girdabı, dalga) yalnız `after()` zamanlayıcılarıyla.
- FPS: taç + hâle tek ağ (oyuncu 3, uzak ilah 2 çizim çağrısı). `yolLite18()` (LOW ya da FGOV ≥ 2) ikinci halkayı ve final sütunlarını keser. Stres ölçümü (yazılım çizici): ilah + 3 ilah auralı uzak oyuncu + 3 sn'de bir nihai → zindan 221 / kale 369 çağrı. 3 uzak oyuncunun kendisi ~+120 çağrı getirir (oyunun mevcut maliyeti); 4 kişilik partide zindan bütçesi dar.
