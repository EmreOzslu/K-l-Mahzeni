# Modül haritası

`tools/build.py` tarafından her modülün ilk yorum satırından üretilir; elle düzenleme. Modüller ada göre sıralı tek kapsamda birleşir: sonra gelen dosya öncekinin fonksiyonlarını sarmalar (bkz. `docs/AGENT_QUICK.md`).

## 01–05 · Temel: yardımcılar, veri, motor, iskelet, eşya

| Dosya | Ne yapar | KB |
|---|---|---:|
| `01_a_zaman700.js` | 700 · Zaman orkestrası: oyundaki 120'den fazla zamanlayıcı (setInterval) artık kare ortasına düşmez. | 3 |
| `01_b_stil703.js` | 703 · Ucuz stil: arayüzde tek sayı değişince bütün sayfanın stili yeniden hesaplanmasın. | 5 |
| `01_c_nokta706.js` | 706a · Noktalar (kıvılcım, toz, kül) piksel cinsinden boyutlanır; 706 sahneyi daha küçük alana çizince ekranda büyürlerdi. | 1 |
| `01_d_program1013.js` | 1013 · Aynı işi yapan gölgelendirici programları tek programda toplanır (V10-A4). Kapatma ?c1013=0 | 3 |
| `01_e_hata1016.js` | 1016 · Hata defteri: kodda 2000 kadar boş catch var; içinde kalan hata kimseye görünmez, bozukluk "garip" diye anlatılır. | 0 |
| `01_util.js` | ÇEKİRDEK YARDIMCILAR: NET durumu, $ seçiciler, matematik, rastgelelik, ses motoru (AU) ve sentez sfx | 18 |
| `01a_keyg28.js` | KEYG28 · Yazı kutusuna yazarken oyun kısayolları çalışmasın | 1 |
| `01b_samples.js` | Samples: ElevenLabs (hit,crit,swing,slam) + Kenney CC0 (Impact Sounds, RPG Audio, Sci-Fi Sounds) + Meta Open Sound CC0 + Kenney Voiceover Fighter CC0 | 22 |
| `01c_eleven.js` | GÖMÜLÜ SES: ElevenLabs özel efektleri (ELSFX, base64 mp3; web derlemesinde assets/snd/ dosyalarına taşınır) | 8 |
| `01d_gorsel744.js` | 744 · Görsel standardı, tek yükleme yolu. | 7 |
| `02_data.js` | VERİ 1: elementler, nadirlik, elit/aura/sunak, para birimleri, eşya tabanları (BASES), özellikler (AFF), benzersizler (UNI/BUNI) | 18 |
| `02b_data.js` | VERİ 2: bölümler (ACTS, kat→bölüm), düşman ve patron tanımları, beceriler (SKILLS), sınıflar (CLASSES), pelerinler, binekler, pasif ağaç | 49 |
| `03_engine.js` | MOTOR: ayarlar (SET), kalite profili, renderer/sahne/kamera, ışıklar, bloom, parçacık sistemi (PA/PN), efekt yardımcıları, kamera takibi | 30 |
| `03b_vfxtex.js` | GÖMÜLÜ GÖRSEL: efekt sprite dokuları (VFXIMG, base64 webp) | 93 |
| `04_rig.js` | İSKELET: prosedürel rig (buildRig), silah modelleri (setWeapon), temel animasyon (animRig), malzeme yardımcıları (mkMat) | 13 |
| `04b_anim.js` | BECERİ ANİMASYON KÜTÜPHANESİ: her beceriye anahtar kareli poz eğrileri (ANIMS) | 10 |
| `04c_glb.js` | GLB karakter modeli yuvası (GLB64 şu an boş: prosedürel rig kullanılıyor) | 0 |
| `04d_models.js` | KayKit (CC0, Kay Lousberg) animated character models | 6 |
| `05_items.js` | EŞYA: özellik atma, isimlendirme, ekipman/benzersiz/tılsım/destek üretimi, ipucu HTML, para birimi uygulama | 19 |

## 06–12 · Dünya, savaş, olaylar, arayüz, ana döngü, girdi, online

| Dosya | Ne yapar | KB |
|---|---|---:|
| `06_world.js` | DÜNYA: bölge (newZone), ızgara çarpışması ve görüş, zindan üretimi (genDungeon), kasaba, karo çizimi (buildTiles), dekor, portal/sandık/sunak | 32 |
| `07_combat.js` | SAVAŞ: mermiler, düşman doğuşu (spawnEnemy/spawnZone), düşman yapay zekâsı, patron kalıpları, durum etkileri, beceri kullanımı (useSkill), vuruş (dealHit) | 59 |
| `07b_skills.js` | SKILL ARCHETYPES / ALLIES / GORE / MOUNTS | 25 |
| `07c_mastery.js` | Ustalık hareketleri — level-gated "cool moves" that make 1→30 feel escalating | 7 |
| `07d_extra.js` | combos · unique green effects · chapter boon cards · enemy variants · item variety | 21 |
| `07e_vfx.js` | Kenney Particle Pack (CC0) sprite VFX | 1 |
| `07f_ilah.js` | Level 100 → İlah I–IX | 3 |
| `07g_mythic.js` | MİTİK EŞYALAR (rar 5) | 5 |
| `08_events.js` | GANİMET VE OLAYLAR: yere düşen eşya/altın/küre, etiketler, toplama, sandık/sunak, lanetli ve yarık olayları, etkileşim | 26 |
| `09_ui.js` | ARAYÜZ: mesajlar, afiş, hasar sayıları, paneller (çanta, beceriler, ayarlar…), envanter ızgarası | 53 |
| `09a_hudimg.js` | GÖMÜLÜ GÖRSEL: HUD çerçeve ve küre görselleri (HUDIMG, base64 webp) | 192 |
| `09b_hud.js` |  | 25 |
| `09c_icons.js` | item icons (vector, rarity-tinted) | 8 |
| `10_main.js` | ANA DÖNGÜ: kayıt yuvaları, oyuncu (P) ve kalıcı alanlar (PERSIST), kayıt/yükleme, görünüm (eqLook), bölge geçişleri (enterFloor/goTown), oyun döngüsü ve render | 47 |
| `10b_click.js` | Diablo-style mouse control: click-to-move / attack / interact | 11 |
| `11_pad.js` | GAMEPAD (DualShock 4 / standard mapping) | 13 |
| `12_net.js` | ONLINE CO-OP (up to 4) — WebRTC P2P, serverless copy-paste invite codes | 23 |
| `12b_room.js` | ODA SİSTEMİ — 5 haneli oda kodu, MQTT (WebSocket) üzerinden röle; sunucu kurulumu yok | 9 |
| `12c_party.js` | PARTİ v2: hazır onayı, ping, yumuşak takip, parti çerçeveleri, harita işaretleri | 10 |

## 13–68 · İçerik ve sistem paketleri (eklendikleri sırayla)

| Dosya | Ne yapar | KB |
|---|---|---:|
| `13_content.js` | İÇERİK PAKETİ: 10 büyük geliştirme | 41 |
| `14_more.js` | GÖRSEL CİLA + 10 YENİ ÖZELLİK | 17 |
| `15_big.js` | BÜYÜK PAKET 2: 10 öneri | 39 |
| `16_fun.js` | EĞLENCE PAKETİ: Hades / PoE / D4 esintili 20 özellik | 28 |
| `17_gfx.js` | GRAFİK 5 + MEKANİK 5 | 14 |
| `18_km2.js` | KÜL MAHZENİ 2 · "Külden Doğan" dev yaması | 46 |
| `19_ascend.js` | YÜCE USTALIKLAR: 40-100 her 10 seviye + İlah 1-9 her seviye, üstel büyüyen | 10 |
| `20_mid.js` | BÖLÜM ORTASI MUHAFIZI (25. kat) + 25 sonrası zorluk rampası | 5 |
| `21_fun2.js` | HATA DÜZELTME + 30 EĞLENCELİ MEKANİK | 21 |
| `22_assets.js` | GERÇEK 3D VARLIKLAR (Poly Haven · CC0) | 13 |
| `23_hero.js` | DETAYLI KAHRAMAN GÖVDESİ | 19 |
| `24_layouts.js` | ZİNDAN ÇEŞİTLİLİĞİ: 8 farklı yerleşim + kat havası | 13 |
| `24b_regions.js` | ALFA 0.9.9 · DİYARLAR: her 5 katta yeni harita, devasa katlar, çok kısımlı patron mahzenleri | 14 |
| `25_world.js` | AÇIK DÜNYA: KÜL BOZKIRI | 18 |
| `26_action.js` | SÜPER AKSİYON HAREKETLERİ: her sınıfa 5 | 9 |
| `27_v103.js` | v1.03 · sürüm etiketi + yenilikler | 40 |
| `28_balance.js` | DENGE: oyun %30 daha zor · kademe arttıkça ganimet üstel artar | 0 |
| `29_godhood.js` | TANRISALLIK: mitik = yarı tanrı, ilahi = tanrı | 8 |
| `30_tex.js` | DOKU DETAY PAKETİ | 3 |
| `31_padnav.js` | KOLLA HER ŞEY | 13 |
| `32_more.js` | PAKET: kol odağı düzeltme · performans · patron huyları · bozkır görevleri · otomatik eritme | 7 |
| `33_android.js` | ANDROID KABUĞU KÖPRÜSÜ | 2 |
| `34_mobclean.js` | TELEFON: SADE EKRAN | 3 |
| `35_sfxhooks.js` | ElevenLabs: süper hareketlere ve olaylara özel tok sesler | 0 |
| `36_auto.js` | Y (Tanrı Çağrısı), V (Kül Mızrağı) ve 5-9 süper hareketler ekrandan kalktı: artık otomatik ve kombo ile tetiklenir | 2 |
| `37_wave1.js` | DALGA 1: kilit odalar · ritim (gerilim→doruk→nefes) · çevre etkileşimi · taktik düşman rolleri · sahnelenmiş patronlar | 11 |
| `38_wave2.js` | DALGA 2: yol gösterme · ödül ritmi · sinematik atmosfer/ses · arayüz cilası + dinamik çözünürlük | 6 |
| `39_wave3.js` | DALGA 3: dikeylik (okçu balkonları, çatlak zemin) · sırlar · build kimliği/sinerji · oyun sonu (mühürler, sezon kuralı, rekorlar) | 10 |
| `40_wave4.js` | DALGA 4: hikâye omurgası (4 perde) · sinematik açılış · ilk 10 dakika | 8 |
| `41_props.js` | ALFA ETİKETİ + 100 YENİ PROP (Poly Haven CC0, GitHub aynası) — temaya göre kümelenmiş yerleşim | 7 |
| `42_vo.js` | SESLİ ANLATIM (ElevenLabs): bariton anlatıcı + karakterler, hafif yankı, yazı sesle senkron akar | 7 |
| `43_world2.js` | KONTROL: K/P/Ayar tuşları + Z kaldırıldı · DÜNYA: çatlaklar, moloz, çukurlar, merdivenli platformlar, yüzlerce küçük ayrıntı · ŞEHİR: canlı sokaklar + 5 yeni NPC | 11 |
| `44_icons.js` | İKONLAR: her beceriye benzersiz amblem · emoji yerine özel çizim glifler | 12 |
| `45_town3.js` | KÜL KALESİ ×3: Çarşı Mahallesi · Kül Bahçeleri & Mezarlık · Kanal Rıhtımı · Kâhin Sigrun'un 10 parçalık görev serisi | 22 |
| `46_lords.js` | KAT LORDLARI: her 5 katta bir (25 ve 50 hariç) · 32 lord · 8 mekanik · her biri özel bir yetenek verir · dünya kademesine göre ödül | 19 |
| `47_fix.js` | Ganimet günlüğü mananın üstünde · kol odağı tıklamadan sonra yerinde kalır | 3 |
| `48_ui2.js` | FERAH EKRAN: tüm bildirimler sağdaki günlük şeridine · küçük kare etkinlik simgeleri · daha küçük büyük yazılar · katlanır günlük görevler · kare hızı koruması | 3 |
| `49_kahya.js` | KÂHYA NEDİM: 1000 altına tüm buildi kurar | 10 |
| `49z_s1img.js` | PAKET GÖRSELİ: Sezon 1 · Kül Yağmurları tanıtım görseli | 0 |
| `50_season.js` | SEZON 1 · KÜL YAĞMURLARI | 8 |
| `51_cloud.js` | BULUT KAYIT · GitHub Gist (oyuncunun kendi hesabı) | 5 |
| `52_sefer.js` | HAFTALIK SEFER · çevrimiçi skor tablosu (GitHub Issues) | 11 |
| `53_design.js` | TASARIM YÖNERGELERİ: ganimet, eşya, build derinliği, akış | 4 |
| `54_craft.js` | ÜRETİM TEZGÂHI · SETLER · KOVALAMACA EŞYALARI · YEMİNLER · GELİŞMİŞ İPUCU | 16 |
| `55_qol.js` | ÖLÜM KAYDI · DONANIM PROFİLLERİ · PATLATMA KOMBOSU · AV ODAĞI · ARAMA | 7 |
| `56_flow.js` | AKIŞ: mobil ergonomi, tempo, vuruş hissi, performans katmanı | 10 |
| `57_bossroom.js` | BOSS MAHZENİ: her lord ve patron ayrı bir odada · giriş kartı · mühürlenen kapı | 8 |
| `58_sfx2.js` | GÖMÜLÜ SES: ek darbe ve arayüz efektleri (base64 mp3; web derlemesinde assets/snd/) | 0 |
| `59_music.js` | GÖMÜLÜ MÜZİK: zindan teması (DMUS64; web derlemesinde assets/dungeon_music.mp3) | 2 |
| `59b_bossmusic.js` | GÖMÜLÜ MÜZİK: patron teması (BMUS64; web derlemesinde assets/boss_music.mp3) | 1 |
| `60_final.js` | v1.4 · ON YÖNERGE | 19 |
| `61_v15.js` | v1.5 · KÜL VE ÖFKE · 20 yönerge | 24 |
| `62_impact.js` | VURUŞ HİSSİ 8× · ağırlık, savrulma, yönlü saçılma, kamera, ses katmanı | 4 |
| `63_innov.js` | YENİLİKÇİ 5: İkinci Nefes · Yankı · Uyum · Zincir · Kader Zarı | 9 |
| `64_anim.js` | v1.6 · 15 OYUNCU + 15 DÜŞMAN ANİMASYONU (anahtar kareli, ANIMS biçiminde) | 7 |
| `65_combat2.js` | v1.6 · combat derinliği: duvara çarptırma, aşırı öldürme, arkadan vuruş, kritik zinciri, ruh emme, Öfke Kalbi, nefes anı | 10 |
| `66_combat3.js` | v1.7 · kalan 10 öneri | 10 |
| `67_balance.js` | DENGE: 50. seviyeye kadar %40 daha az ama %40 daha güçlü düşman; sonrasında yavaşça normale | 3 |
| `68_guard.js` | İSTEMSİZ TIKLAMA KORUMASI | 5 |

## 69–99 · Alfa dönemi: performans, hesap, ön yüz, biyomlar, mobil, online, 1.0 modülleri

| Dosya | Ne yapar | KB |
|---|---|---:|
| `69_fps.js` | 60 FPS kilidi: kare sınırlayıcı + uyarlanır kalite yöneticisi (sekme dönüşünde kademeli bozulma yok: sabit DPR tabanı, ısınma koruması, histerezisli geri yükselme) | 12 |
| `70_perf.js` | v1.8.4 Performans çekirdeği: shader ısınması, efekt havuzu, düşman LOD, ekran dışı dondurma | 8 |
| `72_account.js` | HESAP · Firebase (Auth + Firestore REST) — tüm cihazlarda aynı kayıt | 9 |
| `73_front.js` | v1.9 Ön yüz: başlangıç ekranı, hesap paneli, karakter yaratma sahnesi | 9 |
| `74_alpha.js` | ALFA 0.9.3 · ince işçilik: kahraman detayları, Android web, kodeks eşya seviyesi rehberi, arayüz cilası | 8 |
| `75_biomes.js` | ALFA 0.9.3 · BİYOMLAR: her katta başka bir dünya | 29 |
| `76_r1.js` | ALFA 0.9.4 · TUR 1: performans + rahatlık | 15 |
| `77_r2.js` | ALFA 0.9.4 · TUR 2: içerik + akıcılık | 27 |
| `78_r3.js` | ALFA 0.9.4 · TUR 3: eğlence + online | 17 |
| `79_input.js` | KONTROL SAĞLAMLAŞTIRMA: takılı kalan tuş/joystick/beceri yok | 8 |
| `80_mobile.js` | MOBİL RAHATLIK: sade HUD + bağımsız otomatik kuşanma | 7 |
| `81_online.js` | 0.9.8 ONLINE: kalıcı oda oturumu, otomatik yeniden bağlanma, açık oda listesi, sağlam bulut kaydı | 10 |
| `84_regions2.js` | ALFA 0.9.9 · Diyarlar (çalışma zamanı): çatılar, patron yolu, kısım geçişleri, Ruh Yoldaşı ödülü | 2 |
| `85_feel.js` | ALFA 1.0 · Faz 1a: Vuruş tokluğu (PvE+PvP tek boru hattı) ve hasar alma geri bildirimi | 9 |
| `86_net10.js` | ALFA 1.0 · Faz 1b: Uzak oyuncu görünümü, arena akışı, ağ dayanıklılığı | 6 |
| `87_portrait.js` | 87 · Telefon ve tablet yatay oynanır. Dikeyde yalnız döndürme bildirimi. | 7 |
| `88_look.js` | ALFA 1.0 · Faz 3: Karakter estetiği — oranlar, sınıf siluetleri, kenar ışığı, duruş; düşman doğuşu | 5 |
| `89_perf10.js` | ALFA 1.0 · Faz 4: Performans — kademeli ses, harici varlık, sıfır tahsisli ışık, devasa kat dalga yedeği, ısınma koruması | 7 |
| `90_flow10.js` | ALFA 1.0 · Faz 5: Akıcılık, adil ölüm, boss, ses miksajı, geçiş kemerleri | 4 |
| `91_rig10.js` | ALFA 1.0.6 · İnsansı iskelet: diz/dirsek eklemleri, yırtmaçlı çok panelli cübbe + bacak itme çözücüsü, | 14 |
| `92_fix10.js` | 1.0.6+ · Düzeltmeler: panel açıkken mobil düğme kilidi (pırpır), Safari/iOS müzik kilidi ve kesinti sonrası ses | 0 |
| `93_anim10.js` | 1.0.6+ · Animasyon: kırbaç zinciri (kalça → göğüs → kol → dirsek faz kayması) ve sınıfa özel takla | 3 |
| `94_grip10.js` | 1.0.6+ · Silah tutuşları: dik asa, yay çekişi/bırakış, iki elli arbalet nişanı + geri tepme + kurma, iki elli silahta sol el sapta; Ateş Topu şarjı | 7 |
| `95_col10.js` | 1.0.6+ · Çarpışma: katı dekor daireleri (kapı/koridor ağzında asla), oyuncu–düşman yumuşak ayırma, duvar arkasına vuruş yok | 7 |
| `97_net10.js` | 1.0.6+ · Ağ: hızlı kanaldan ping (EMA + sarsıntı), uyarlanır enterpolasyon gecikmesi, P2P geçici kopmada sabır + yeniden deneme, yol göstergesi, PvP takla gecikme telafisi | 4 |
| `98_town10.js` | 1.0.6+ · Yaşayan Kül Kalesi: NPC iş döngüleri + oyuncuya dönme, 3 görev veren (Vardek/Edrun/Mira), 18→30 canlı aktör (muhafız, işçi, sığınmacı, köpek, at, fare, kuzgun), bark balonları, konumsal ses, patron sancakları | 23 |
| `99_vfx10.js` | 1.0.6+ · VFX disiplini (anti-"Çin pavyonu"): erken seviyede az, sade, koyu efekt; güç arttıkça görkem. Telgraf halkaları/uyarılar ölçeklenmez | 2 |
| `99b_capstone10.js` | 1.0.6+ · Süper hareketler → yüksek bedelli nihai sınıf becerileri (Lv 24/28/32/36/40). #sabar çubuğu, kumanda süper çarkı (#sarad), | 3 |
| `99c_wpboss10.js` | 1.0.6+ · Kontrol noktası ekranı: 25. kat kehribar, 50. kat kızıl parıltı; tıklayınca doğrudan inmek yerine patron önizleme kartı ve "Mahzene Gir". | 2 |
| `99d_tv10.js` | 1.0.7+ · Android TV profili (UA "KulMahzeniTV"): telefon düzeni ve dokunmatik HUD kapalı, %4 ekran kenarı güvenli alanı, düşük parçacık bütçesi | 0 |
| `99e_fix10.js` | 1.0.7+ · Hata düzeltmeleri: arenada rakibin üstüne yapışık görünen "Rakip" vekil zombisi; görünmez pencere yüzünden takılı kalan oyun duraklatması | 2 |
| `99f_light10.js` | 1.0.7+ · Işık: bölge/kısım geçişinde sis, gök, yönlü ışık 1,5 sn harmanlanır (sıçrama yok); oyuncu çevresinde sıcak kor, ortamda soğuk ay dolgusu | 2 |
| `99g_port10.js` | 1.0.7+ · Dikey mobil: büyük can/kaynak küreleri yerine profil kartı ile harita arasında ince şerit; harita küçülür → üst HUD ekranın ~%10'u | 1 |
| `99h_ntf10.js` | 1.0.7+ · Üç katmanlı bildirim + Parti toplanma işareti (Rally Ping) | 5 |
| `99i_safe10.js` | 1.0.7+ · Güvenlik ağı: cihazdaki hataları yakala (Ayarlar → "Hata kaydını kopyala"), kayıt bozulursa son sağlam yedekten yükle | 3 |
| `99j_terrain10.js` | 1.0.7+ · Engebeli arazi: zindan katlarında deterministik yükseklik alanı (yükseltilmiş odalar, tapınak platformları, koridora inen basamaklar). | 7 |
| `99k_prolog10.js` | 1.0.7+ · Oynanabilir prolog (~2 dk): yeni karakter Kül Yolu geçidinde başlar → tek yavaş düşman → telgraflı ağır düşmana takla → kale kapısı → kesintisiz Kül Kalesi. | 4 |
| `99l_ilahgate10.js` | 1.0.7+ · İlah kapısı: Sv 100'den İlah'a geçmek için En zor kademede (IV · İşkence) 5. bölgenin 50. kat patronunu (250. kat) yenmek gerekir | 0 |
| `99m_taper10.js` | 1.0.7+ · Uzuv incelmesi: kahraman iskeletinde ön kol ve baldır uca doğru incelir ("kutu/sopa" uzuv siluetini kırar) | 0 |
| `99n_drawer10.js` | 1.0.7+ · Mobil menü çekmecesi: tek ☰ düğmesi → Çanta, Beceriler, Pasif, Parti, Ayarlar, Kale Portalı | 2 |
| `99o_gfx10.js` | 1.0.7+ · Grafik: zemin/duvar/PBR dokularında 8× anizotropik filtre; Yüksek profilde bloom yoluna FXAA kenar yumuşatma | 3 |
| `99p_sfx10.js` | 1.0.7+ · Yeni sesler (WebAudio sentezi, dosya gerektirmez): yay çekişi/bırakışı, arbalet kurma, görev al/teslim, kapı, köpek, kuzgun, at, toplanma, çekmece | 2 |
| `99q_netfx10.js` | 1.0.7+ · Online görünürlük: şarj pozu ('ch' alanı) ve nihai beceri efekti ('sa10' paketi) uzak oyunculara gider (yalnız görsel) | 3 |
| `99r_coop10.js` | 1.0.7+ · Co-op etkinlikleri: Lanetli Sunak (çemberde kalan oyuncu sayısıyla hızlanan savunma) ve Kül Yarığı (30 sn gölge akını); | 5 |
| `99s_mig10.js` | 1.0.7+ · Oda sahibi göçü: oda sahibi ayrılıp geri gelmezse en küçük oyuncu numaralı konuk aynı oda koduyla odayı devralır, diğerleri ona bağlanır. | 1 |
| `99t_world10.js` | 1.0.7+ · Açık dünya: Kül Kalesi'nden 4 yöne çıkış (her yön ayrı seed + bölge paleti) ve her açık dünyada Büyük Mahzen girişi | 2 |
| `99u_train10.js` | 1.0.7+ · Antrenman alanı: 3 kukla (tek hedef, 4'lü grup, zırhlı patron) + canlı 5 sn DPS sayacı. Kaledeki "Talim Alanı" taşından girilir, kale portalıyla çıkılır | 4 |
| `99v_vol10.js` | 1.0.7+ · Ses ayarı: müzik ve efekt kanalları ayrı; varsayılan müzik %60, efekt %80 (Ayarlar'dan değişir, kalıcı) | 2 |
| `99w_cls10.js` | Alfa 1.1 · Sınıflar: Kül Rahibesi → Kül Mızrakçısı (mızrak), Zincir Bekçisi'ne özgü zincirli gürz seti, yeni sınıf Ayna Dansçısı (çift hilal bıçak). | 12 |
| `99x_bal11.js` | Alfa 1.1 · Denge: ilk 30 seviyede yetersizlik hissi; 15. kata kadar mahzen temposu yarı; 25. kata kadar eşya düşüşü yarı; | 4 |
| `99y_nav11.js` | Ana mahzen yönü: kalede Kül Kuyusu simgesi; yalnız mahzende çıkışa ışık sütunu. | 5 |
| `99yk_kasaba148.js` | KASABA148 · Kül Kalesi malzeme çeşitliliği: (1) 17 dış ev: tohumlu 6 duvar + 4 çatı + üst kat (cumba) + taş taban/köşe taşı, (2) 6 ana bina: koyu taş taban, köşe taşları, üst kat kaplaması, iç zemin dokusu, (3) zemin: meydan arnavut kaldırımı, kuyu döşemesi, bina önleri/avlular, dış mahalle toprak-kül, kenarlarda ağır kenar geçişi. | 21 |
| `99z_boss11.js` | Alfa 1.1 · Destansı patron savaşları: sinematik giriş (sinema bantları, ağır çekim, isim kartı), 3–4 faz, faz geçişinde şok halkaları, | 2 |
| `99zz_econ11.js` | Alfa 1.1 · Para deflasyonu %99: iç ekonomi (gelir/gider oranları, denge) aynen korunur, oyuncunun gördüğü her altın miktarı 100'e bölünür. | 2 |
| `99zz_items11.js` | Alfa 1.1 · Eşya çeşitliliği ×4: her taban eşyanın 3 üst kademe türevi (Kadim / Kararmış / Külden Dövülme) ve her benzersizin 3 "yankı" türevi | 1 |
| `99zz_perf11.js` | Alfa 1.1 · 60 FPS korumaları: mobilde etiket güncellemesi 30 Hz; patron kül yağmurunda en fazla 14 uyarı halkası; co-op dalgaları eşzamanlı düşman tavanını aşmaz | 1 |
| `99zzz_a11y12.js` | Alfa 1.2 · Erişilebilirlik, tuş atama, dokunmatik ergonomi, bölüm kontrol noktası, kayıt şeması göçü, destekçi düşman rolü | 10 |
| `99zzz_bal12.js` | Alfa 1.2 · Denge düzeltmeleri (denetim betiğiyle ölçüldü) | 1 |
| `99zzz_base11.js` | Alfa 1.2 · ÜS (Ocak) · 1. aşama — yalnız açık dünyada, zindanda yok | 24 |
| `99zzz_body12.js` | Alfa 1.2+ · Karakter detayı: gerçek pelerin fiziği, doğal duruş (contrapposto + nefes + ağırlık aktarımı), anatomik yüz/boyun katmanı | 13 |
| `99zzz_content12.js` | Alfa 1.2 · İçerik | 5 |
| `99zzz_di15.js` | DI · Diablo Immortal esinli özellikler (docs/arsiv/fikir/DI50.md) | 5 |
| `99zzz_di15b.js` | DI2 · savaş akışı (docs/arsiv/fikir/DI50.md) | 5 |
| `99zzz_di15c.js` | DI3 · eşya ve build derinliği (docs/arsiv/fikir/DI50.md) | 10 |
| `99zzz_di15d.js` | DI4 · zindan/etkinlik akışı (docs/arsiv/fikir/DI50.md) | 9 |
| `99zzz_di15e.js` | DI5 · beceri ve build gücü (docs/arsiv/fikir/DI50.md) | 10 |
| `99zzz_di15f.js` | DI6 · uzun ömür (docs/arsiv/fikir/DI50.md) | 14 |
| `99zzz_en12.js` | Alfa 1.2 · 20 yeni düşman türü — her biri kendi portresiyle (assets/ic12/en.webp), mevcut iskelet/YZ üstüne | 5 |
| `99zzz_end12.js` | Alfa 1.2 · Oyun sonu döngüsü | 4 |
| `99zzz_fx13.js` | Alfa 1.2+ · Efekt dokuları (assets/fx13, Emre'nin efekt sayfalarından saydam sprite'lar) | 9 |
| `99zzz_i18n12.js` | Alfa 1.2+ · English / İngilizce (Ayarlar → Dil · başlık ekranında TR/EN) | 40 |
| `99zzz_ic12.js` | Alfa 1.2 · İkonografi: Emre'nin çizdiği görsel paketler (assets/ic12 atlasları, assets/ui12 arayüz parçaları) | 15 |
| `99zzz_net12.js` | Alfa 1.2 · Çevrimiçi | 5 |
| `99zzz_perf12.js` | Alfa 1.2 · Performans | 19 |
| `99zzz_rk17.js` | RK17 · Derinlik rekabeti + Geçit Taşı sekmeleri + çözünürlük bütçesi | 9 |
| `99zzz_snd12.js` | Alfa 1.2+ · Açık kaynak ses (CC0, assets/sfx12/CREDITS.md): Kenney kayıtları mevcut ses havuzlarına ek varyant olarak girer | 3 |
| `99zzz_tex12.js` | Alfa 1.2+ · Emre'nin doku paketleri (assets/tex/em_*: renk + türetilmiş normal + pürüzlülük, döşenebilir) | 23 |
| `99zzz_tex13.js` | Alfa 1.2+ · Doku yayılımı (Emre'nin son 10 sayfası: assets/tex/n*_*, fx_*) | 4 |
| `99zzz_v12.js` | Alfa 1.2 · His ve arayüz düzeltmeleri | 11 |
| `99zzzz_set14.js` | K2 · Ayarlar düzeni: "Görsel" alt başlığı (A7), tek ekran sarsıntısı kontrolü (E5), Kasaba turu + Profiller Ayarlar'da (P5), yeni satırların İngilizcesi (A8). | 5 |
| `99zzzzz_en15.js` | K6 · B29: banner/bigMsg başlıkları İngilizce (EN12D.ui, anahtar = kırpılmış metin) | 3 |
| `99zzzzz_grip15.js` | K7 · E3: Silah tutuşu ve duruş 3. tur | 8 |
| `99zzzzz_inv14.js` | K4a · Envanter sadeleşmesi (E6 P2 P3 P4 I20 I29) | 5 |
| `99zzzzz_nav14.js` | K3 · Kalede yön bulma + NPC başlıkları | 4 |
| `99zzzzz_set15.js` | K4b · Ayarlar sekmeli (E7 P13): Oyun · Görsel · Ses · Kontrol · Erişilebilirlik · Hesap | 3 |
| `99zzzzzz_dov16.js` | Paket 1 · Dövüş, düşman ve zindan oynanışı (dov16) | 14 |
| `99zzzzzz_fix16.js` | R1 · Hata avı (Y1 Y2 Y3 Y4 Y6 Y9 F19) | 15 |
| `99zzzzzz_on.js` | ON · Alfa 1.4 · Öncelikli olay sistemi (sarmalama zincirinin yerini alır) | 6 |
| `99zzzzzz_r2.js` | R2 · Dövüş hissi | 14 |
| `99zzzzzz_r3.js` | R3 · Arayüz cilası | 18 |
| `99zzzzzz_r4a.js` | R4 ön iş · Kullanılmayan CC0 modelleri oda süslemesine bağla | 0 |
| `99zzzzzz_r4b.js` | R4 · Zindan atmosferi + içerik + denge (busy-clarke e2f7a4d'den) | 5 |
| `99zzzzzz_r5k8.js` | K8 · Kayıt/online sağlamlık + oynanış (kalanlar; B31 B33 B34 → R1, C41 C46 → R4, C44 zaten vardı) | 13 |
| `99zzzzzz_up19.js` | UP19 · Alfa 1.4 · Dokuya dokunmayan iki his iyileştirmesi (GITHUB_ADAYLAR / ALFA13 çekme planından ayıklandı) | 3 |
| `99zzzzzz_y16.js` | Y16 · R1 tamamlayıcısı (main'deki 99zzzzzz_fix16.js'in üstüne, ondan sonra sıralanır). | 3 |
| `99zzzzzz_yol18.js` | Yükseliş Yolları (48 yol): her sınıfa 6 yol · Sv 50'de 2 yoldan biri, Sv 100'de seçilen yola bağlı 2 ilahlıktan biri | 49 |
| `99zzzzzz_yolk20.js` | YOLK20 · Alfa 1.5 · Yol kuralları: 48 yükseliş yolunun her biri oynanışın bir kuralını değiştirir (yüzde bonus değil). | 24 |
| `99zzzzzz_zkdx19.js` | KDX19 · Kodex'te Uyanış (Sv 50 yol) ve İlahi Uyanış (Sv 100 ilahlık) | 2 |
| `99zzzzzzz_cls17.js` | Sınıf kimliği (CLS17): her sınıf uzaktan, siluetinden tanınsın | 19 |
| `99zzzzzzz_dus35.js` | V1-06 · Düşman gövdeleri: kutu piyon yerine prosedürel anatomi | 15 |
| `99zzzzzzz_fps17.js` | FPS17 · 60 FPS: çizim çağrısı ve ilk çizim takılması | 36 |
| `99zzzzzzz_hud16.js` | V7-35: HUD16 yerleşim iticisi (hudLay16, inline translate) kaldırıldı; HUD tek sabit düzen. Aşağıda yalnız Hata 9 (odak işareti). | 1 |
| `99zzzzzzz_mmic16.js` | MMIC16 · Tek atlas: Hud, kasaba etiketleri ve mini haritada yazı tipinden bağımsız çizgi simgeleri. | 4 |
| `99zzzzzzzz_en21.js` | EN21 · İngilizce modda kalan Türkçe metinler (tools/i18n_audit.py, 2026-12-03: 37 metin) | 4 |
| `99zzzzzzzz_fx18.js` | Alfa 1.8 · (1) yerdeki ateşler: düz turuncu koniler → repo dokusu (fx_ember_0), toplamsal karışım | 4 |
| `99zzzzzzzz_rot21.js` | ROT21 · Dokunmatikte (Android) karakterin hedefler arasında fırıl fırıl dönmesi | 1 |
| `99zzzzzzzz_ui20.js` | UI20 · Panel düğmeleri: basış kesin işlesin, etkisi görünsün; HUD geri gelsin | 3 |
| `99zzzzzzzzz_cmb23.js` | CMB23 · Kombatta yön sabitliği | 0 |
| `99zzzzzzzzz_ui18.js` | Alfa 1.8 · "İki Kapı" ödül seçimi: kata girerken değil, katı temizleyince sorulur; | 1 |
| `99zzzzzzzzzz_net18.js` | Alfa 1.8 · AĞ AKICILIĞI: uzak oyuncular ve düşmanlar oyunun kendi parçası gibi aksın | 6 |
| `99zzzzzzzzzz_pose24.js` | POSE24 · Karakter yan yatma koruması | 2 |
| `99zzzzzzzzzzz_cmb25.js` | CMB25 · Part 3 (dövüş ve build derinliği) | 18 |
| `99zzzzzzzzzzz_cnt25.js` | CNT25 · Part 4 (içerik, endgame, dünya) | 25 |
| `99zzzzzzzzzzz_net25.js` | NET25 · Part 5 (online / altyapı) | 12 |
| `99zzzzzzzzzzz_prf25.js` | PRF25 · Part 1 (FPS ve ölçüm) | 9 |
| `99zzzzzzzzzzz_rk18.js` | Alfa 1.8 · DERİNLİK İTİBARI: "o adam o kadar derine inmiş" hissi | 19 |
| `99zzzzzzzzzzz_ui25.js` | UI25 · Part 2 (R3/R4 kalanı) | 6 |
| `99zzzzzzzzzzzz_fix26.js` | FIX26 · Emre'nin bildirdikleri (oynanış hissi) | 11 |
| `99zzzzzzzzzzzz_ux26.js` | UX26 · Kullanım kolaylığı (8 büyük iyileştirme) | 17 |
| `99zzzzzzzzzzzzz_kale21.js` | KALE21 · Alfa 1.5 · Kül Kalesi yeni düzen: ortada Kül Kuyusu (taş ağız = mahzene iniş), çevresinde | 79 |
| `99zzzzzzzzzzzzzz_gate27.js` | GATE27 · Alfa 1.4 · İlk 30 dakika: sistemler seviyeyle açılır | 8 |
| `99zzzzzzzzzzzzzz_intro27.js` | INTRO27 · Alfa 1.4 → yönetmen kurgusu · oyun içi giriş sinematiği | 47 |
| `99zzzzzzzzzzzzzz_olcum27.js` | OLCUM27 · Alfa 1.4 · Gerçek cihaz ölçüm rutini | 1 |
| `99zzzzzzzzzzzzzzz_fix28.js` | FIX28 · Online parti mahzene inemiyordu | 3 |

## 1000–1000 · Yeni modüller: src/js/x/ (sonek numarasına göre, eskilerden sonra yüklenir)

| Dosya | Ne yapar | KB |
|---|---|---:|
| `x/28_kayd.js` | x28 · Dikey mobil karakter yaratma: sahnede sağa/sola kaydırarak sınıf seçimi, yatay sınıf şeridi, ok düğmeleri | 1 |
| `x/28_sakin.js` | x28 · Sakin savaş (mobil): yer halkaları ince ve yarı saydam, ekranı kapatmasın | 0 |
| `x/28_soz.js` | x28 · Kasabanın sesi (motor): halk birbiriyle konuşur, yan hikâyeler ziyaret ziyaret ilerler; okuma süresi metin uzunluğuna göre | 7 |
| `x/28_soz_veri.js` | x28 · Kasabanın sesi: yan hikâyeler, sohbetler, replikler (yalnız veri; motor 28_soz.js) | 28 |
| `x/29_halk.js` | x29 · Kale halkı (motor): 71 sakin, evleri, kale saatine bağlı günlük program, anlamlı işler, Han müdavimleri, konuşma kartı | 39 |
| `x/29_halk_veri.js` | x29 · Kale halkı: veri (motor 29_halk.js). Arka plan: docs/fikir/HIKAYE_KUYU.md | 46 |
| `x/30_son.js` | SON30 · açık kalan küçük işler | 2 |
| `x/31_net.js` | NET31 · Netlik: ekranın kendi çözünürlüğüne kadar çık, 60 FPS'i bırakmadan | 4 |
| `x/32_kumanda.js` | KUMANDA32 · Start = menü çekmecesi (envanter değil), çekmece kumandayla da gezilir. | 1 |
| `x/33_ayar.js` | AYAR33 · Ayarlar: sık kullanılanlar açık, seyrek olanlar her sekmede "Gelişmiş ayarlar" altında; üstte Ana menü düğmesi. | 3 |
| `x/34_v1.js` | V1 · Canlı Dünya: yaratma vitrini, kamera dili, efsanevi/mitik düşüş imzası | 8 |
| `x/35_anim.js` | V1-04/05/07 · Animasyon paketi (prosedürel, hazır klip yok) | 6 |
| `x/35_gear.js` | V1-03/17 · Ekipman görünür: kuşanılan parça nadirliğine göre kahraman siluetini değiştirir | 3 |
| `x/35_town.js` | V1-14 · Kasaba sakinleri: piyon yerine insan silueti + iş döngüleri (prosedürel) | 2 |
| `x/36_denge.js` | DENGE36 · Güç ölçekleme (oyuncu "OP" olmasın) + tecrübe donması onarımı | 6 |
| `x/36_zirh.js` | ZIRH36 · Miğfer ve zırh çeşitliliği ×10 (prosedürel) + üstten görünen miğfer dokusu | 16 |
| `x/37_imza.js` | IMZA37 · Sınıf imzaları: her sınıfa en az 8 fiziksel imza (renkten ve silahtan bağımsız siluet ayrımı) | 20 |
| `x/38_suslem.js` | SÜSLEM38 · Eşya süslemeleri ×6: eşya × sınıf × 48 yükseliş yolu, nadirlikle destanlaşır (prosedürel) | 12 |
| `x/39_arena.js` | ARENA39 · Alfa 1.5 · çok oyunculu kararlılık | 3 |
| `x/40_dyz.js` | DYZ40 · Düşman yapay zekâsı, vuruş stilleri ve nekromant minyonları | 14 |
| `x/41_thyra.js` | GÖMÜLÜ SES: Rehber Thyra (ElevenLabs eleven_v4, ses "Kardelen"; giriş sinematiği 99zzz…_intro27). Web derlemesinde assets/snd/ dosyalarına taşınır | 4 |
| `x/42_yuks.js` | YUKS42 · Yükseliş: tüm güç ilerlemesi tek çatı altında | 10 |
| `x/43_bolum.js` | BOLUM43 · Bölüm kilidi: sonraki bölüm, bu bölümün 25. kat muhafızı yenilince açılır | 3 |
| `x/44_akis.js` | AKIŞ44 · Gelişim akışı: dünya kademesi süresi, ganimet ekonomisi, mitik/ilahi, rütbe + itibar | 8 |
| `x/45_duzelt.js` | DUZ45 · Hata düzeltmeleri (Aralık 2026 turu) | 2 |
| `x/46_genis.js` | GENIS46 · Geniş mahzenler: dar koridor ve labirent hissi azaltılır | 4 |
| `x/47_cimri.js` | CIMRI47 · Daha cimri ekonomi (altın ve para birimi akışı) | 2 |
| `x/60_ilk.js` | ILK60 · Kapalı Beta 1 · İlk 15 dakika: tek seferde tek pencere, sinematik ve dövüşte sessizlik | 4 |
| `x/61_defter.js` | DEFTER61 · Kapalı Beta 1 · Kale Defteri: menü kompakt ve hızlı | 2 |
| `x/62_dovus.js` | DOVUS62 · Kapalı Beta 1 · Dövüşte beceri ifadesi | 3 |
| `x/63_inis.js` | INIS63 · Kapalı Beta 1 · İniş sözleşmesi + Sigvald'ın izi | 13 |
| `x/64_hz.js` | 64 · Yüksek yenileme (90/120 Hz) + derleme takılması önlemi | 8 |
| `x/65_arazi.js` | ARAZI65 · Yumuşak engebe: zindan zemini basamaklı teraslar yerine sürekli, yumuşak bir yükseklik alanı | 9 |
| `x/66_ganimet.js` | 66 · Daha az, daha iyi ganimet | 5 |
| `x/67_okunur.js` | 67 · Savaş okunabilirliği | 6 |
| `x/68_katman.js` | 68 · Katmanlar, dokunma alanları, savaşta bildirim kuyruğu | 4 |
| `x/69_erisim.js` | 69 · Panel sekme belleği + renk körlüğünde ikon işareti | 1 |
| `x/70_kutu.js` | 70 · FPS kara kutusu | 6 |
| `x/71_suru.js` | 71 · Sürü çizici (kalabalıkta düşman parçalarını tek çizimde topla) | 5 |
| `x/72_varlik.js` | VARLIK72 · Atölye varlıkları: oyun içi kayıt defteri (Varlık Atölyesi · 73_atolye ile tasarlanan .kmvarlik.json) | 16 |
| `x/73_atolye.js` | ATOLYE73 · Varlık Atölyesi: oyunun içinde parça birleştirme + heykel + boya editörü (geliştirici aracı) | 82 |
| `x/74_rivayet.js` | 74 · Rivayetler: aynı olayı herkes başka anlatır (motor; veri 74_rv_*.js) | 5 |
| `x/74_rv_a.js` | 74 · Rivayet verisi A: sondaj · mavi fener · ilk kül · Büyük Kapak | 17 |
| `x/74_rv_b.js` | 74 · Rivayet verisi B: Konsey · Sigvald'ın inişi · Sigvald'dan sonra · Varnholm | 19 |
| `x/74_rv_c.js` | 74 · Rivayet verisi C: fazla çıkanlar · son halka · Vali Efendi · kül çukuru | 16 |
| `x/74_rv_d.js` | 74 · Rivayet verisi D (ikinci tur): sondaj · mavi fener · ilk kül · Büyük Kapak · Konsey · Sigvald | 22 |
| `x/74_rv_e.js` | 74 · Rivayet verisi E (ikinci tur): Sigvald'dan sonra · Varnholm · fazla çıkanlar · son halka · Vali · kül çukuru | 21 |
| `x/74_rv_f.js` | 74 · Rivayet verisi F: yeni olaylar — kırmızı çiçek · yirmi ikinin mektupları · onuncu katın kazmaları · doğudaki kapı | 14 |
| `x/74_soz_h1.js` | 74 · Kasabanın sesi: yeni yan hikâyeler 1 (28_soz motoru oynatır; kadro 29_halk sakinleri, rol ve ad birebir) | 20 |
| `x/74_soz_h2.js` | 74 · Kasabanın sesi: yeni yan hikâyeler 2 | 19 |
| `x/74_soz_h3.js` | 74 · Kasabanın sesi: yeni yan hikâyeler 3 (kadro 29_halk sakinleri, rol ve ad birebir) | 14 |
| `x/74_soz_h4.js` | 74 · Kasabanın sesi: yeni yan hikâyeler 4 (kadro 29_halk sakinleri, rol ve ad birebir) | 14 |
| `x/74_soz_m1.js` | 74 · Mekân sohbetleri (29_halk: iki sakin yan yana; oyuncu yakınsa balon) | 17 |
| `x/74_soz_m2.js` | 74 · Mekân sohbetleri 2 (29_halk: iki sakin yan yana; oyuncu yakınsa balon) | 10 |
| `x/74_soz_n1.js` | 74 · Haberler, konular, tarih, replikler (29_halk havuzlarına ek) | 21 |
| `x/74_soz_t1.js` | 74 · Kasabanın sesi: tek seferlik sohbetler 1 (c: rol çifti ya da null) | 20 |
| `x/74_soz_t2.js` | 74 · Kasabanın sesi: ikili sohbetler 2 (SOZ28_TEK; c=[rolA,rolB] ya da null) | 18 |
| `x/74_soz_t3.js` | 74 · Kasabanın sesi: meslek sohbetleri (SOZ28_TEK; j:[işA,işB] 75_soz_j süzgeciyle) | 17 |
| `x/75_soz_j.js` | 75 · TEK meslek süzgeci | 0 |
| `x/76_faz1.js` | x76 · FAZ 1 · Sanat dili ve temizlik | 9 |
| `x/77_faz2.js` | x77 · FAZ 2 · HUD, panel, mobil kontroller | 12 |
| `x/78_faz3.js` | x78 · FAZ 3 · Kasaba ve dünya | 10 |
| `x/79_faz4.js` | x79 · FAZ 4 · Karakter ilerlemesi, yay, patron aksesuarları | 7 |
| `x/80_faz5.js` | x80 · FAZ 5 · Kefaret Kuyusu, 37. Singvar, Kül İvmesi, Kül Kasası, paylaşım kartı | 9 |
| `x/81_hud.js` | x81 · HUD · Emre'nin "mobil yatay/dikey HUD" tasarımına göre düzen | 3 |
| `x/82_ortam.js` | x82 · Ortam etkileşimi + kurulum→sonuç becerileri + Hades tarzı ruh kartları | 3 |
| `x/83_vitrin.js` | x83 · Demirci önce→sonra (tasarım: "Demirci Ocağı") | 1 |
| `x/95_studyo.js` | DV95 · Geliştirici Stüdyosu (iPad için sade, oyunun içinde, edilgen katman) | 55 |
| `x/96_rehber.js` | Thyra: one live objective at a time. No camera takeover, control lock, or mandatory town errands. | 11 |
| `x/97_studyo.js` | STUDYO97 · İlk stüdyo denetimi düzeltmeleri (docs/studyo/BIRIMLER.md, tools/studyo.py) | 0 |
| `x/98_mobilyay.js` | MY98 · Mobil başparmak yayı (Emre, 2026-12-07) | 4 |
| `x/99_beden.js` | x99 · Canlı Beden: anatomik parça kütüphanesi (V6-02) + kasaba halkının bedeni (V6-03) | 24 |
| `x/99_canli.js` | V6-04/05 · Canlı duruş ve yüz: kontrapost, nefes, bakış, göz kırpma | 13 |
| `x/99_donat.js` | V6-07 · Aksesuar bağlantı noktaları (soket) ve donatı | 7 |
| `x/99_patron.js` | V6-11 · Patron aksesuar sistemi | 16 |
| `x/100_deri.js` | DR100 · Emre'nin deri atlaslarından türetilen döşenebilir deri (tools/deri.py, assets/tex/nc_skin_e0..e3) | 3 |
| `x/101_malzeme.js` | V6-08 · Malzeme seti ve yıpranma (N05 · Anayasa adım 4) | 7 |
| `x/102_dusman.js` | V6-10 · Düşman morfolojisi: üç arketip beden (Anayasa adım 5) | 15 |
| `x/103_dort.js` | V6-12 · Dört ayaklı beden ve yürüyüş (N06 · Anayasa adım 5) | 19 |
| `x/104_anatomi.js` | V6-13 · Anatomi sekmesi ve beden kontrol listesi (Beden Anayasası adım 6) | 29 |
| `x/105_kahraman.js` | V6-14 · Kahramana Beden Anayasası: biçim, bağlantı noktası, bakış, birleştirme (8 sınıf) | 11 |
| `x/106_hudmob.js` | N01 · Mobil HUD durum sınıfları. CSS'te :has([style*=…]) kullanmak, oyunun her karede değiştirdiği | 0 |
| `x/107_panel.js` | N02 · Paneller tasarım diline (docs/tasarim: envanter, demirci, ayarlar, ana menü) uyarlandı. | 2 |
| `x/109_okunur.js` | x109 · N15 + V3-14 · Okunurluk 2. tur: küçük yazı netliği, 3 renk körü paleti, sade hasar sayısı | 6 |
| `x/110_efekt.js` | x110 · V3-07 · Efekt yoğunluğu ve ekran sarsıntısı: iki üç kademeli kaydırıcı (Ayarlar → Görsel) | 3 |
| `x/111_ceviri.js` | x111 · N18 · İngilizce modda kalan Türkçe arayüz metinleri (tools/i18n_audit.py, 2026-12-07: 41 metin → 0) | 7 |
| `x/112_yolipucu.js` | x112 · N04 · Yol & Uyanış ekranında iç içe ipuçları | 5 |
| `x/113_okyon.js` | x113 · V3-10 · Ekran kenarı yön okları: patron, elit, görev hedefi | 3 |
| `x/114_harita.js` | x114 · V3-11 · Mini harita etkileşimi: dokun → büyük harita, haritaya dokun → otomatik yürü | 9 |
| `x/115_takip.js` | x115 · V3-12 · Görev takibi: sağ üstte en çok 3 satır, satıra dokun → hedefe otomatik yol | 5 |
| `x/116_istasyon.js` | x116 · V3-06 kalanı · İstasyon panelleri ortak şablon: sol liste · sağ önizleme · tek eylem | 7 |
| `x/117_ganimet.js` | x117 · Hata 5 + V2-02 + V3-17 · Para-eşya ipucu · kural listeli ganimet filtresi · etiket havuzu ve tavanı | 8 |
| `x/118_kacis.js` | x118 · V3-09 · Kaçış şarjları: takla düğmesinde ince dolum halkası + şarj noktaları | 1 |
| `x/119_padmenu.js` | x119 · V3-18 · Kumanda: radyal panel menüsü + harita açıkken hareket kilidi | 5 |
| `x/120_arama.js` | x120 · V3-15 · Panellerde tek arama kutusu: yazılana uyan eşya vurgulanır | 6 |
| `x/121_ozet.js` | x121 · V3-02 · Oturum sonu özet kartı | 5 |
| `x/122_mesaj.js` | x122 · V3-13 · Hızlı mesaj çarkı: Buraya · Yardım · İksirim yok · Patron | 6 |
| `x/123_kure.js` | 123 · Küre ipucu tablosu (V7-05, V2-03) | 0 |
| `x/124_surum.js` | 124 · Yeni sürüm bildirimi (V5-19) | 2 |
| `x/125_klip.js` | V1-03 · Hazır animasyon: tools/retarget.py klipleri (assets/anim/q_idle,q_walk,q_run.json) oyuncunun rig'ine duruma bağlı bağlanır | 8 |
| `x/126_cila.js` | x126 · Testçi cilası (2026-12-08, testci ajanı · qa_out/deneyim/degerlendirme.md hızlı kazanımlar) | 9 |
| `x/127_odak.js` | 127 · Girdi katmanı: diyalog / seçim / modal / panel açıkken dövüş tuşları girdiyi bırakır (body.km-odak) | 1 |
| `x/128_ilkadim.js` | V7-18 · yeni oyuncu kasabada: tek yönlendirme ("Sıradaki adım" hapı); kalabalık duyurular ilk inişe kadar susar | 2 |
| `x/129_kisa.js` | V7-19 · panel düğmeleri: kısa etiket (≤2 kelime) + tek renk simge + ipucu (title, mobilde uzun basış). Yalnız panel çizilince çalışır, kare başına iş yok. | 6 |
| `x/130_klipayar.js` | V1-03 · Ayarlar → Oyun: "Hazır animasyon" aç/kapa (SET.klip). 125_klip.js her karede SET.klip===false'a bakar; ek kanca gerekmez. | 1 |
| `x/131_odak.js` | 131 · Odak gezgini: her pencere klavye (ok/Tab/Enter/Space/Esc) ve kumandayla gezilir; diyalogda saldırı tuşu atlatmaz (A/Enter/Space ileri, B/Esc atla) | 11 |
| `x/132_netlik.js` | NET132 · Netlik seçeneği: Ultra (yerel DPR, en çok 3) · Dengeli (en çok 2) · Pil (eski profil tavanı). 31_net'in tavan/uyarlanır inişini kullanır: | 3 |
| `x/134_kk.js` | V1-08 · KayKit Dungeon Remastered (CC0) modüler duvar kiti. Zindan/harita duvarı: kutu duvar önce kurulur (çarpışma/görüş/LOW yedeği), parçalar yüklüyse kutular gizlenip | 5 |
| `x/138_kilit.js` | KILIT138 · Ultra = çözünürlük kilidi + tek geçişte keskinlik (CAS benzeri) ve netlik (orta ton yerel kontrast) | 10 |
| `x/141_hudtek.js` | V7-35 · tek sabit HUD (baglayici). Konum/boyut: src/css/99_n141_hudtek.css (body.hud-pc / body.hud-mob). Burada: eski yerlesim yazicilari etkisiz, | 2 |
| `x/142_zarif.js` | V7-39 · Merkez-üst bildirim kuyruğu: .tst5 .ph5 .ach5 #w1title aynı anda en çok 1; bekleyen ≤3, aynı anahtar birleşir, taşarsa en az önemli düşer. Kare başına iş yok (yalnız setTimeout). | 1 |
| `x/144_npcyaw.js` | V7-33 · NPC dönüşü: konuşma/etkileşimde anlık yaw atamak yerine hedefe yumuşak dön (açı sarması angDiff ile ±π doğru). Kare başına tahsis yok. | 0 |
| `x/145_sehir.js` | x145 · Şehir Dengesi, Asker Kafesçi Devriyesi, NPC Çakışma Engeli & FPS Optimizasyonu | 14 |
| `x/146_kuyu.js` | x146 · Sağ Kenar İkon Etkileşim Düğmesi (#ctx) & Mahzen Savaş-Kesmez İnce Paneller | 12 |
| `x/149_npccol.js` | x149 · Kasabada içinden geçme yok (Emre 2026-12-10): (1) oyuncu kasaba NPC'lerinin içinden geçmez (yumuşak itme); | 15 |
| `x/150_karakter.js` | x150 · V7-12 karakter yaratma: tek sabit kamera (tam boy, hafif 3/4), serbest alana göre ortalanır; ekran kapanınca önizleme rig'i serbest | 2 |
| `x/151_kuyu2.js` | x151 · Kuyu 2 · derinlik yanılsaması, kuyunun saati, karşı ağırlık + zincir, iniş töreni | 13 |
| `x/152_decal.js` | x152 · Yer çıkartması ve çevresel hikâye (V1-15) | 5 |
| `x/153_ipad.js` | IPAD153 · iPad/büyük dokunmatik ekran: piksel bütçesi + arka plandan dönüş onarımı | 6 |
| `x/154_isik.js` | x154 · Hacimsel ışık ve toz (V1-16) | 16 |
| `x/155_yuva.js` | x155 · Beceri destek yuvası (V2-04): Sv1-19:2 · 20-39:3 · 40-59:4 · 60+:5; tek kaynak supN155 | 1 |
| `x/156_mucevher.js` | x156 · Mücevher yuvaları (V2-06): tavan 3, doğal yuva, sök, kayıt göçü | 2 |
| `x/157_kuyu3.js` | x157 · Kuyu 3 · zindan girişi kalite denemesi: kuyunun taşı ve demiri kendi PBR malzemesine geçer (normal haritalı kesme taş + paslı demir), çevresine CC0 Poly Haven donatısı (sandık, fıçı, kova, alet) | 6 |
| `x/158_tierikon.js` | x158 · Dünya Kademesi ikonografisi (Emre 2026-12-11) | 3 |
| `x/159_efsmuc.js` |  | 4 |
| `x/160_guclendir.js` | V2-08 Esya guclendirme +1..+10 | 6 |
| `x/161_ceviri2.js` | 161 · İngilizce modda kalan kısa arayüz metinleri (gece testi: ustalık, ilah yolu, set/etiket, zindan bildirimleri) | 11 |
| `x/162_etiket.js` | Şehir ve zindan adları için 126'nın mevcut 300 ms ölçüm turunu kullan. | 1 |
| `x/163_secerek.js` | V2-09 Seçerek yeniden at: tek özelliği yeniler, sıra ve kilitliler korunur | 1 |
| `x/164_set6.js` | V2-13 Set bonusları 2/4/6: yeni 6 parçalı setler, sayım önbelleği (SC164), ipucu ve ekipman silueti | 3 |
| `x/165_glif.js` | V2-15 · Glif yuvaları: 6 glif türü, seviye glife ait (P.par25.gl165={tür:{gx}}), panoya takılır, tek panoda. | 2 |
| `x/168_duru.js` | x168 · Duruş: kukla hissini gidermek (kahraman + kasaba halkı; düşmanlar dokunulmaz) | 16 |
| `x/169_ceviri3.js` | 169 · İngilizce modda kalan metinler: NPC panelleri ve sekmeleri (demirci, simyacı, okültist, geçit, harita cihazı), Yükseliş özeti, savunma dökümü. Kaynak: tools/i18n_audit.py (NPC + sekme taraması) | 13 |
| `x/170_sovalye.js` | 170 · Blender kahramanları (Kül Şövalyesi, Zincir Bekçisi) GLB: Blender'da kurulan zırhlı model (assets/hero/sovalye.glb · MakeHuman CC0 gövde + elde modellenen zırh, tools/blender/sovalye.py). | 24 |
| `x/171_yuruyus.js` | 171 · Sınıfa özel yürüyüş: aynı adım fazı (r.ph) üstüne sınıfın beden diliyle omuz-kalça burulması, kol açıklığı, salınım ölçeği, öne eğilme, baş sallanması, ağır basış. | 5 |
| `x/172_boy.js` | 172 · Okunur boy: oyuncu %17, kasaba/şehir NPC'leri %10 büyük (Emre, 2026-12-11: "karakter net belli olmuyor"). | 5 |
| `x/173_hareket.js` | 173 · Kafes Yemini: 8 sınıf × 30 yerinde klip. Oynanışta yalnız görsel omurga/baş katkısı, | 13 |
| `x/174_secim_resim.js` | 174 · 2D creator folios. The form is the source of truth, including keyboard and translated class cards. | 2 |
| `x/175_gemi_sahne.js` | 175 · Kül Denizi: gezilebilir ölçekte gemi seti, 3D dalga/köpük ve uzak mat resimler. | 40 |
| `x/176_gemi_acilis.js` | GEMI-ACILIS: yeni karakterde 8 sn öneri → ambar → güverte → Kül Limanı. | 12 |
| `x/178_yolcu_kaydi.js` | 178 · Yolcu kaydı: kural ve kayıt koduna dokunmadan portreyi ve seçim akışını öne çıkarır. | 4 |
| `x/180_oyun_hareket.js` | 180 · Oyun hareketi: temas fazı ve ayak tutuşu sadece yerel oyuncunun görsel modelinde. | 11 |
| `x/181_web_yenile.js` | 181 · Site dosyaları yenilenir; kayıt/ayar/hesap depolarına dokunulmaz. | 1 |
| `x/182_yedinci_kor.js` | 182 · Yedinci Kor. Eşya kimliği n_kor; Kül Palası'nın sıradan sürümü, ganimet ve yedinci vuruş kuralı değişmez. | 5 |
| `x/183_kiyamet.js` | Tekli ve çift ekipman · tek giydirme kancası. İsim, özellik ve kayıt üretilmez. | 11 |
| `x/184_mezar_yer.js` | 184 · Mezar Gürzü ve Yer Kıran. Geometri kuşanınca bir kez üretilir. | 5 |
| `x/185_bekci_zincir.js` | 185 · Zincir Bekçisi. İki ayrı sarkaç: dövme demir damla ve açık kafeste mühür. | 4 |
| `x/186_kiyamet_asasi.js` | 186 · Kıyamet Asası: iki kanat arasında eğik bir tutulma halkası. | 3 |
| `x/187_kiyamet_arbaleti.js` | 187 · Kıyamet Arbaleti: parçalı tutulma, iki tunç kanat, kehribar göz. | 4 |
| `x/188_kiyamet_tirpani.js` | 188 · Kıyamet Tırpanı. Bakır pası üzerinde kırık kemik ay; boşlukta üç ruh taşı. | 3 |
| `x/189_ejder_mizragi.js` | 189 · Ejder Mızrağı. Fırınlanmış mine, bakır pullar, nadir örneklerde çift kuyruklu sancak. | 4 |
| `x/190_golge_yayi.js` | 190 · Gölge Yayı. İki kara yaprak arasında yosun damlaları; nadir örnekte oyuk defne kanatları. | 4 |
| `x/191_tutulma_ciftesi.js` | 191 · Tutulma Çiftesi. İki gümüş ayın kırık yansımaları; nadirde dışarıda ikinci, açık bir taç. | 3 |
| `x/192_ejder_kilici.js` | 192 · Ejder Kılıcı. İki kara mine kıvrımı arasında yüzen seladon pullar. | 3 |
| `x/193_demir_salkim.js` | 193 · Demir Salkım. Üç mühür yaprağı altında asılı arma damlaları; | 3 |
| `x/194_ruh_kuresi.js` | 194 · Ruh Küresi: bronz meridyenlerde sıkışmış bir fırtına. | 3 |
| `x/195_kan_degnegi.js` | 195 · Kan Değneği. Kemik halkalarda nar taneleri, nadirde yana açılan oyma taç. | 4 |
| `x/196_agir_arbalet.js` | 196 · Ağır Arbalet: yıpranmış ahşap ve kesik köşeli demir bir lonca arması. | 4 |
| `x/197_kiyamet_disi.js` | 197 · Kıyamet Dişi. Dumanlı camda iki fay, arada asılı ayaz mührü. | 4 |
| `x/198_falanks_kargisi.js` | 198 · Falanks Kargısı. Kat kat tunç tören arması, iki kül kurdelesi; | 4 |
| `x/199_hilal_bicaklari.js` | 199 · Hilal Bıçakları: isli talim ayları, çentikli kalay ve hardal sargı. | 3 |
| `x/200_kul_kilici.js` | 200 · Kül Kılıcı. Ocak isi, kör perçinler ve parçalı kül şeridi. | 3 |
| `x/201_kuzgun_yayi.js` | 201 · Kuzgun Yayı. Alacakaranlık ağacında biri uyanık, biri uyuyan iki baş; | 3 |
| `x/202_firtina_degnegi.js` | 202 · Fırtına Değneği. Kıyıya vurmuş dal, bronz bulutlar ve katlı kuvars. | 3 |
| `x/203_olum_tirpani.js` | 203 · Ölüm Tırpanı. Yıkanmış ahşap, yarım fosil ve çentikli yas halkası. | 3 |
| `x/204_kul_mizragi.js` | 204 · Kül Mızrağı. Geçit alayının küt damgası; kül ağacı, yıpranmış tunç | 3 |
| `x/205_ay_kanatlari.js` | 205 · Ay Kanatları. Biri öbürünün yansıması olan iki mat cam yelpaze; | 4 |
| `x/206_cifte_arbalet.js` | 206 · Çifte Arbalet. Karşılıklı iki tılsım levhası, pirinç telkâri ve | 3 |
| `x/207_kizil_gonder.js` | 207 · Kızıl Gönder. Tören bayrağı: katlanmış al kumaş üzerine boyalı | 4 |
| `x/208_km20_silah_a.js` | 208 · Mahzen alametleri. Yedi eski tabanın yalnız eldeki görünüşü; | 9 |
| `x/209_km20_silah_b.js` | 209 · Dört sınıfın tılsımları. Yalnız kayıtlı tabanlar, 182'nin kimlik ve temas süzgeci. | 13 |
| `x/210_sunum.js` | Ön yüz ve yolcu kaydı: olayla çalışır, oyun döngüsüne iş eklemez. | 3 |
| `x/211_ux_baslangic.js` | 211 · Başlangıç: tek can yalnız bilinçli seçimdir. Olay bazlı, kayıt biçimini değiştirmez. | 3 |
| `x/212_ux_canta.js` | 212 · Çanta ve demircide nadirliğe göre toplu satış: kilitli eşyayı koru. | 1 |
| `x/213_pelerin_akisi.js` | 213 · GLB'de ayrı pelerin kemiği yok. Sırt yüzeyini skinning'den önce | 15 |
| `x/214_silah_tutus.js` | 214 • İki elle taşıma. Prosedürel pozun ardından görünen GLB'nin avuçları | 20 |
| `x/215_savas_pozu.js` | 215 · Zindan gardı ve sekiz temel saldırı. Oyun saati / girdi değişmez. | 34 |
| `x/216_savas_imzasi.js` | 216 · İlk doğrulanmış temasta sınıf izi. 182'nin silah motifinden ayrı, | 9 |
| `x/217_tehlike_isareti.js` | 217 · Düşman yer uyarıları. Sabit sınır = tehlike alanı, dolan bölüm = süre. | 5 |
| `x/219_darbe_sesi.js` | 219 · Teyitli temasta 8 silah ailesi × 3 ses yüzeyi. | 4 |
| `x/220_kuyu_isaret.js` | x220 · Kül Kuyusu / meydan yön bulma. Tek mat atlas; ışık, çarpışma ve kare kancası yok. | 5 |
| `x/221_mahzen_odagi.js` | x221 · Mahzen odağı: yan bölgelerin yeni seferlerini kapat, kayıtlarına/aktif seferlerine dokunma. | 4 |
| `x/222_yeni_ganimet.js` | 222 · Yol kıyafetinden mahzen ustalığına: sekiz sınıf için 160 yeni ekipman. | 7 |
| `x/223_yeni_zirh.js` | 223 · Kül İşliği: eight Blender bind poses, six distinct signed silhouettes per armor and head slot. | 29 |
| `x/224_yeni_silahlar.js` | 224 · Yeni ocak silahları: sekiz silüet ailesi, 64 ayrı profil. Temas ve donanım 182'yi kullanır. | 22 |
| `x/225_ilk_kiyafet.js` | 225 · İlk kıyafet: yeni oyunun ödünç göğüslüğü ve gemideki aynı silüet. | 6 |
| `x/233_npc_diyalog.js` | 233 · Canonical illustrated NPC roster. Game/saves keep their existing internal IDs. | 2 |
| `x/235_ilk_yukseltme.js` | First-floor equipment coaching follows actual pickup/equip; never selects or equips an item. | 2 |
| `x/238_ilah_kusagi.js` | 238 · İlahlıkta dövülmüş sırt kuşağı: bir opak ağ, parçacık/ışık yok. Karakterin teçhizatı değişmez. | 4 |
| `x/251_kumas_esneme.js` | 251 · Legendary cloth by class. The metal and normal cape do not share these morphs. | 6 |
| `x/252_hareket_sesi.js` | 252 · Gerçek beceri olaylarına bağlı, özgün savaş sesleri. | 9 |
| `x/253_darbe_yuzeyi.js` | 253 · Malzeme geri bildirimi: zırhlı isabet, rakip kalkanı ve emilim. | 4 |
| `x/254_agir_bitis.js` | 254 · Ağır tutuş ve doğrulanmış bitiriş. Sadece yerel çizim/ses; | 6 |
| `x/255_govde_ivmesi.js` | 255 · Kalça, diz, gövde, omuz ve baş aynı darbeyi taşır. | 10 |
| `x/256_esnek_darbe.js` | 256 · Sadece animasyon: kesintisiz tempo ve eklemlere yayılan ağırlık. | 2 |
| `x/257_dusman_darbe_tepkisi.js` | 257 · Ağır darbe omuz/başta devam eder; hafif darbe kısa geri sekme. | 2 |
| `x/258_silah_izi.js` | 258 · Görünen silahın gerçek hareketi: tutuş/IK SONRASI yerel iz. | 13 |
| `x/259_temas.js` | Animasyon saati ayrı tutulur. Hasar, yapay zekâ ve bekleme süreleri ilerler. | 2 |
| `x/260_efor_sesi.js` | 260 · Özgün, kısa itiş nefesleri. Karakter gövdesine uygun ses; | 3 |
| `x/260_rota.js` | ROTA260 · V8-01 · Sabit ölçüm rotası ve kare süresi yüzdelikleri | 7 |
| `x/261_dogal_postur.js` | 261 · Ağırlık taşıyan kol da yürür. Kök, kemik uzunluğu, oyun saati | 8 |
| `x/261_kanca.js` | KANCA261 · V8-02 · Kanca göçü ve 'floor' olayı | 3 |
| `x/262_beceri_poz_baglari.js` | 262 · Ayrı sağ/sol el ve gövde pozları asıl becerilere bağlanır. | 11 |
| `x/262_hasar.js` | HASAR262 · V8-03 · Gerçek hasar dökümü | 4 |
| `x/263_kayit.js` | KAYIT263 · V8-04 · Üç kuşak kayıt yedeği ve elle geri yükleme | 5 |
| `x/263_menzilli_beceri_pozlari.js` | 263 · Dört sınıfın ikincil becerileri. Yalnız yüklenirken poz verisi kurar. | 9 |
| `x/264_donus.js` | DONUS264 · V8-05 · Gövde öncülüklü dönüş ve kalkış/duruş eğilmesi (yalnız yerel oyuncunun GLB iskeletinde, görsel) | 2 |
| `x/264_nihai_beden_pozlari.js` | 264 · Nihai / Yol becerisinin gerçekleşen aşamasına takılan görsel poz. | 4 |
| `x/265_kayitli_darbe_sesi.js` | 265 · CC0 recordings at true projectile and contact events. Recorded impacts have distinct surface and body layers. No gameplay state changes. | 7 |
| `x/265_uyari.js` | UYARI265 · V8-06 · Ortak uyarı dili: element rengi + tehlikeli yakın dövüş hazırlık parıltısı | 2 |
| `x/266_akrobatik_inis.js` | 266 · Geri sıçrama ve yansıma adımı: görünür sıkışma, havada taşıma, iniş. | 1 |
| `x/266_rol.js` | ROL266 · V8-07 · Düşman rolleri ve grup kompozisyonu | 1 |
| `x/267_buyu_silueti.js` | Three distinct readings at the gameplay camera: rising flame, angular ice, | 5 |
| `x/267_derinlik.js` | DERINLIK267 · V8-08 · Derinlik serisi: "bir kat daha mı, kaleye mi?" kararına gerçek bedel | 2 |
| `x/268_donum.js` | DONUM268 · V8-09 · 250 katın ritmi: her diyarda (5 kat) bir dönüm katı ve bir güvenli oda | 6 |
| `x/268_durum_silueti.js` | An effect on the enemy means the status is active, not merely that the attack used | 4 |
| `x/269_para.js` | PARA269 · V8-10 · Para akışı defteri: altın nereden geliyor, nereye gidiyor? | 5 |
| `x/269_savas_sahnesi.js` | Let decorative fog and moss recede in combat. Keep all walls and pillars | 1 |
| `x/270_ilk15.js` | ILK270 · V8-12 · İlk dakikalarda yazı yağmurunu azaltma (ölçüm: tools/ilk15.py) | 1 |
| `x/270_patron_hamle_silueti.js` | Boss tell artwork. Attack ownership, telegraphs, movement and damage remain | 3 |
| `x/273_esya_imzasi.js` | 273 · Eşsiz silahların oynanış imzaları. Öz, ruh, görünüm ve aynı tabandaki | 3 |
| `x/274_kul_sapagi.js` | 274 · İlk mahzende külün rüzgârı, var olan isteğe bağlı bir çatlak duvarı işaretler. | 2 |
| `x/297_yukleme.js` | 297 · Solo bölge geçişi: sahneyi kart altında kur, ısıt ve çiz. | 15 |
| `x/300_ref_cekirdek.js` | REF800 · Edit authored posture accents only. Native contact, action clock, | 0 |
| `x/301_ref_sovalye.js` | 301 · Kül Şövalyesi: on özgün vuruş aksanı. Aktör kökü, kılıç/avuçlar, | 5 |
| `x/302_ref_bekci.js` | Zincir Bekçisi · Orta nokta gürzün; ağırlık hazırlık ve toparlanışta okunur. | 1 |
| `x/303_ref_avci.js` | 303 · Gölge Avcısı, on ayrı görsel vurgu. | 3 |
| `x/304_ref_arbalet.js` | Demir Arbaletçi: toparlanma vurgusu. Temas, kurulum ve tutuş aynı. | 1 |
| `x/305_ref_mizrak.js` | 305 · Kül Mızrakçısı: hazırlık, bırakış sonrası yük boşaltma ve gard dönüşü. | 1 |
| `x/306_ref_dansci.js` | Ayna Dansçısı: omuz yükü ve ters takip; temas pozu ve ayak IK değişmez. | 4 |
| `x/307_ref_cadi.js` | 307 · Cadı. Yalnız kayıtlı üst gövde pozlarını yükleme anında işler. | 2 |
| `x/308_ref_rahip.js` | Kan Rahibi · Çağrıda bakış sabit; sıçrayan ritim yalnız isteyen büyüde. | 0 |
| `x/310_savas_yon_gecisi.js` | 310 · Toparlanma adımı: saldırının savaş yönü ile bedenin sonraki adımı ayrı. | 5 |
| `x/314_bekci_zincir_hatti.js` | 314 · Zincir Bekçisi: üçüncü Zincir Savuruşu, tek bağımsız hareket pilotu. | 7 |
| `x/318_cadi_salim.js` | 318 · Üç ayrı salım. 307'nin 13 pozu, giriş, hedef, mana ve temas saati korunur. | 8 |
| `x/319_sovalye_durus.js` | 319 · Şövalyenin duruş geçişi: öndeki uygun ayak ağırlığı kısa süre taşır; | 2 |
| `x/320_avci_toparlanma.js` | 320 · Gölge Avcısı: koşu kesildiğinde alt/üst sırt sırayla sakinleşir, | 1 |
| `x/321_rahip_cagri.js` | 321 · İskelet çağrıları aynı omuz vuruşunu paylaşmaz. Tırpanın iki eli, | 2 |
| `x/322_arbalet_yuk.js` | 322 · Demir Arbaletçi. Cıvata'nın kısa tepkisi ve Saçma'nın daha ağır | 2 |
| `x/323_mizrak_destek.js` | 323 · Kül Mızrakçısı. Sabit basışın uygun arka ayağını vuruş çevresinde | 2 |
| `x/324_sovalye_iska.js` | 324 · Orijinal boş hamle dönüşü: Yarma'nın üçüncü hareketi gerçek bir | 2 |
| `x/325_ayna_yay.js` | 325 · Duran Ayna Dansçısı'nın Ay Yayı dönüşü: önce gövde ve | 2 |
| `x/326_avci_inis.js` | 326 · Geri Takla Atışı tamamlanınca omurga sırayla yük alır ve | 1 |
| `x/327_kan_dalgasi.js` | 327 · Kan Dalgası: çabuk yayılan, alçak ve içi açık bir sırt. | 3 |
| `x/328_buz_taci.js` | 328 · Buz Halkası alçak ve hızlı; Mutlak Sıfır kırık kristal taç. | 3 |
| `x/329_supurge_gardi.js` | 329 · Kül Süpürgesi: açık gardda vuruşu omuzlar karşılar, bakış | 1 |
| `x/330_barut_yolu.js` | 330 · Barut Bombası: gerçek hedef göstergesinin saati ve merkezi takip edilir. | 1 |
| `x/331_zincir_gardi.js` | 331 · Zincir Zırh: sol taraf önce kapanır, gövde ağırlığı alır, | 1 |
| `x/332_ayna_yansima.js` | 332 · Ayna Adımı: gidilen yeri değil iki gerçek ucu göster. | 1 |
| `x/333_yorunge_kuresi.js` | 333 · Yörünge Küreleri: kapalı kristal çekirdek ve kısa elektrik damarları. | 2 |
| `x/335_hud_sure.js` | 335 · Otomatik kartlar 15 saniyeyi aşmaz. Oyuncunun açtığı menü, | 2 |
| `x/336_ana_darbe_sesi.js` | 336 · Özgün temel darbe gövdesi. Gerçek temas dışında tetiklenmez. | 4 |
| `x/337_kivilcim_durusu.js` | 337 · Kıvılcım Oku. El savuruşu yerine gövdeden yükselen kısa yük, | 3 |
| `x/338_kare_tampon.js` | 338 · Same logical size, exact DPR/drawing buffer and viewport => raw | 2 |
| `x/341_avci_geris.js` | 341 · Hızlı Ok: yay alçaktan kalkar, gövde karşı açılır ve çekiş | 2 |
| `x/342_avci_basisi.js` | Hızlı Ok: sabit atışta açık, çapraz iki basış ve alçalan kalça. | 3 |
| `x/348_mocap_kasaba.js` | 348 · Town upper-body accents from Female1 A02/B03/C03 at ACCAD, | 4 |
| `x/349_avci_mocap_pickup.js` | 349 · Yalnız güvenliyken yerdeki eşyayı elle alma: Avcı'nın görsel çömelmesi. | 8 |
| `x/350_zipkin_salim.js` | 350 · Zıpkın. Kısa bir toplanış, .30'daki gerçek salım ve tek omuz yankısı. | 1 |
| `x/352_ejder_nefesi.js` | 352 · Ejder Nefesi, asa. Baş hedefi önce yakalar, omuzlar nefes | 1 |
| `x/353_ezici_darbe.js` | 353 · Ezici Darbe, kılıç/büyük kılıç. Sahneye özel siluet: ağırlığı topla, | 1 |
| `x/354_npc_mocap.js` | 354 · Vardek: sur nöbetinde ayak sabit, görünüşe yönelik asimetrik çevre taraması. | 3 |
| `x/356_hilal_ritmi.js` | 356 · Hilal Kesiği / Hilal Bıçakları. dovus_y_kesik_cift provasında | 2 |
| `x/357_npc_myrwen.js` | 357 · Yaralı İzci Myrwen: bir yana hafif göğüs yükü, baş ters yönde dengeler. | 2 |
| `x/362_npc_devriye.js` | 362 · Haldor: hız/rota/ayak çözümü aynı; yürürken yalnız üst gövde ritmi. | 2 |
| `x/363_oyuncu_ritmi.js` | 363 · Natural, unladen town arms — 100STYLE / Ian Mason, Sebastian Starke, | 6 |
| `x/369_sovalye_durus_kosu.js` | 369 · Armored knight, unarmed right side only. The default shield and its | 2 |
| `x/370_sovalye_yuruyus.js` | 370 · Kül Şövalyesi: 100STYLE Neutral_FW, kasabada doğal yürüyüş kol ritmi. | 3 |
| `x/371_kul_gecis.js` | 371 · Kül Hamlesi · mevcut "dovus_s_hamle_toparlan" 355 provası. | 2 |
| `x/375_sovalye_tam_durus.js` | 375 · Kül Şövalyesi, başlangıç takımıyla kasaba duruşu. | 24 |
| `x/377_sovalye_yuruyus_klip.js` | 377 · Kül Şövalyesi için bütün ana yürüyüş parçalarının mocap kaydı. | 12 |
| `x/379_sovalye_tam_kosu.js` | 379 · Kül Şövalyesi · 100STYLE Neutral_FR, frame 490:537 at 60 Hz. | 13 |
| `x/380_sovalye_elden_alma.js` | 380 · Kül Şövalyesi: yerdeki eşyayı elle alırken eğilme ve toparlanma. | 17 |
| `x/381_sovalye_gecis.js` | 381 · Kül Şövalyesi · ACCAD Open Motion Project, The Ohio State University. | 13 |
| `x/382_sovalye_bakin.js` | 382 · Durağan Kül Şövalyesi çevreye bakış. | 11 |
| `x/383_sovalye_agir_kosu.js` | 383 · Kül Şövalyesi: daha ağır ileri koşu. | 13 |
| `x/384_sovalye_yon_gecisi.js` | 384 · Walking corner transitions. ACCAD Open Motion Project, Ohio State. | 27 |
| `x/385_sovalye_omuz_yuruyus.js` | 385 · Omuzlu yürüyüş. swagger.bvh, frame 250–374, original ACCAD. | 15 |
| `x/386_sovalye_yurukosu.js` | 386 · Knight walk to run. ACCAD / The Ohio State University. | 20 |
| `x/387_sovalye_kosu_fren.js` | 387 · ACCAD Male1_C02_RunToStand.bvh (59–87), CC BY 3.0. | 9 |
| `x/388_sovalye_sirt_kalkani.js` | 388 · Kül Şövalyesi kalkanını şehirde, mahzende ise kılıcı iki elle tuttuğu sürece sırtında taşır. | 3 |
| `x/389_sovalye_uzun_kosu.js` | 389 · Aynı Heavyset_FR (826–883) kaydının adım kalibrasyonu, CC BY 4.0. | 13 |
| `x/393_isabet.js` | 393 · Düşman üzerinde temas: yaşayan hedefte yönlü darbe, ölümde tek | 7 |
| `x/396_sovalye_yarma.js` | 396 · Kül Şövalyesi, Yarma'nın doğrulanmış son vuruşundan geri dönüş. | 5 |
| `x/398_sovalye_kosudan_yuruyuse.js` | 398 · ACCAD Male1_C04_RunToWalk.bvh (32–61), CC BY 3.0. | 9 |
| `x/399_sovalye_durustan_kosu.js` | 399 · ACCAD Male1_C01_StandToRun.bvh (41–71), CC BY 3.0. | 10 |
| `x/402_sovalye_dikdonus.js` | 402 · ACCAD: B9 WalkToTurnLeft90 and B12 WalkTurnRight90. | 20 |
| `x/405_sovalye_yarma_acilis.js` | 405 · Kül Şövalyesi, Yarma'nın ikinci temas sonrası dönüşü. | 7 |
| `x/407_sovalye_pelerin.js` |  | 8 |
| `x/410_sovalye_ezici.js` | 410 · Kül Şövalyesi, yalnız başlangıç Kül Kılıcı + 353 Ezici Darbe. | 10 |
| `x/413_kul_hamlesi_inis.js` | 413 · Kül Hamlesi. Başlangıç Kül Kılıcı: prova 355 / 371'in iniş yayı. | 2 |
| `x/414_kul_hamlesi_gard.js` | 414 · Kül Hamlesi normal bitişi. Son çizilen üst gövdeyi ve kılıç | 2 |
| `x/415_ganimet_orani.js` | 415 · Standart patron/elit paketinde renk başına tek ortak karar. | 1 |
| `x/416_sovalye_talim.js` | 416 · Kül Şövalyesi Varlık Atölyesi hareketleri, kasabada gerçek oyun | 8 |
| `x/417_sovalye_kosu_donus.js` | 417 · Kül Şövalyesi · Atölyedeki dört ayrı koşu dönüşü. | 14 |
| `x/418_ganimet_temposu.js` | 418 · Karakter başına etkin oyun süresi. Birikmiş zar yok: süre dolunca | 2 |
| `x/420_sovalye_nara.js` | 420 · Savaş Narası, Atölye 358 özgün duruş eğrisi. | 5 |
| `x/422_sovalye_kalkan.js` | 422 · Kalkan Hücumu — örtülü çıkış (Atölye 358, özgün elle yazılmış prova). | 6 |
| `x/423_kayit_donemi.js` | 423 · Pause legacy save sync in the new local-only epoch. Existing | 0 |
| `x/424_esya_kademesi.js` | İşçilik, mevcut eşya modeli üzerinde ayrı katmandır. Kalıp, iskelet, | 6 |
| `x/426_omuz_kusagi.js` | 426 · Omuz kuşağı: GLB kahramanda köprücük kemikleri kolu izler (kürek-kol ritmi). | 3 |
| `x/427_cadi_durus.js` | 427 · Fırtına Cadısı tam duruşu: atölyedeki gerçek mocap (şövalyenin 375 duruşunun cadı karşılığı). | 27 |
| `x/428_vurus_agirligi.js` | 428 · Vuruş ağırlığı: Kül Şövalyesi ve Fırtına Cadısı (web sürümündeki iki sınıf). | 5 |
| `x/429_mobil_online.js` | 429 · Online: diğer oyuncu yerel oyuncuyla aynı güncel kahraman modelini kullanır (Emre, 2026-12-13: "karşı karakter eski tasarımla duruyor"). | 4 |
| `x/430_masaustu_hud.js` | 430 · Emre 2026-12-13: masaüstü/iPad HUD'u eğri büğrü. | 1 |
| `x/431_kadin_sesi.js` | 431 · Kadın sınıfların sesi. Cadı, Rahibe ve Dansçı hasar alınca, ölünce ve savaş naralarında | 4 |
| `x/432_cadi_yuruyus.js` | 432 · Fırtına Cadısı yürüyüş ve koşusu: atölyedeki gerçek mocap (şövalyenin 377/379 karşılığı). | 24 |
| `x/433_fare_kilit.js` | 433 · Fare boştayken en yakın düşmana kilitlenme. | 2 |
| `x/434_akrobatik_vurgu.js` | 434 · Atölyedeki "Akrobatik Dövüş" provaları oyunda (editor/akrobatik361.js, elle işlenmiş özgün vurgular). | 10 |
| `x/435_guclu_beceri.js` | 435 · Beceri çıkışı: Kül Şövalyesi ve Fırtına Cadısı becerileri ses, ışık ve gövdeyle "güç toplar". | 4 |
| `x/436_ofke_zinciri.js` | 436 · Öfke zinciri ve dövüş zevki (Emre, 13 Ara: "temel vuruş 3 kombolu ya onu kesilmeden 8 kere ard arda yapınca | 14 |
| `x/437_dusman_tepkisi.js` | 437 · Düşman tepkisi ve ses tasarımı (Emre, 13 Ara: "düşman reaksiyonu da çok önemli: uzuvları parçalanıp bedenleri | 14 |
| `x/438_hareket_canlisi.js` | 438 · Hareket canlılığı (Emre, 13 Ara, animasyon önerileri 6, 8 ve 10). | 4 |
| `x/439_akici_dovus.js` | 439 · Akıcı dövüş: düşmandan düşmana kısa atılma (Emre, 13 Ara: "Spider-Man ve Batman'deki gibi çoklu düşmanda | 7 |
| `x/441_ozgun_beceri.js` | 441 · Beceri hareketleri, özgün: Kül Şövalyesi ve Fırtına Cadısı için elle yazılmış üst gövde eğrileri. | 4 |
| `x/446_sovalye_donus.js` | 446 · Şövalye: Yarma'nın son temasından beklemeye geçerken tabanları | 2 |
| `x/451_sovalye_ocak.js` | 451 · Kül Şövalyesi / Beş Ocak. Independent of hero level, rolls, saves and | 14 |
| `x/452_cadi_gok_isligi.js` | 452 · Fırtına Cadısı / gök işliği. Yalnız yeni, adsız 0–3 çekilişleri. | 17 |
| `x/453_ostrel_kronigi.js` | 492 (slop #26): v492 = aynı bilgiler, rıhtımdan birinin yeni gelene anlatışı gibi; SET.slop492=false eski metni gösterir. | 6 |
| `x/454_kivilcim_temasi.js` | 454 · Kıvılcım Oku; kısa ve yönlü şimşek kırığı. Gerçek temas, görsel katman. | 2 |
| `x/455_mocap_beceri.js` | 455 · Beceri hareketleri, gerçek hareket kaydından: Kül Şövalyesi ve Fırtına Cadısı. | 33 |
| `x/456_ates_topu.js` | 456 · Ateş Topu: uçuştaki akkor çekirdek ve temastaki yükselen alev. | 4 |
| `x/457_dinlenme_tasi.js` | 457 · Dinlenme taşı: güvenli odada ateşin yanında rünlü dikili taş, bağdaş kurup dinlenme. | 44 |
| `x/458_buz_halkasi.js` | 458 · Buz Halkası'nın alçak kırağı dalgası ve doğrulanmış donma işareti. | 3 |
| `x/459_zincir_simsek.js` | 459 · Zincir Şimşek, fiili hedef sırası üzerinden ilerleyen tek görsel ağ. | 3 |
| `x/460_ezici_yarik.js` | 460 · Ezici Darbe. Kısa bir temas parlaması, ardından ileri yürüyen çatlak. | 3 |
| `x/461_deprem_artci.js` | 461 · Deprem: ilk darbeye dik kaya dişleri, gerçek artçıya alçak kırık çember. | 4 |
| `x/465_sovalye_taban.js` | 465 · Şövalyenin dört mevcut becerisinde taban, diz ve ağırlık desteği. | 9 |
| `x/466_cadi_agirlik.js` | 466 · Fırtına Cadısı: büyüyü taşıyan bacaklar. | 5 |
| `x/467_sovalye_garda_gecis.js` | 467 · Ezici Darbe ve Deprem: alt gövdeyi tek karede bekleme pozuna kapatma. | 1 |
| `x/472_apk_panel.js` | 472 • Native automatic tips, smaller grave/altar signals, no obsolete floor-resume prompt. | 2 |
| `x/474_android_netlik.js` | 474 · Android otomatik netlik: tam ekran keskinleştirme yerine doğrudan MSAA ve kare hızına uyarlanan piksel bütçesi. | 2 |
| `x/474_telefon_hud.js` | Eski telefon kayıtlarının piksel kaymaları eski yerleşime aittir. | 0 |
| `x/485_bolum1.js` | 485 · Açık bölüm sınırı: 1. ve 2. Bölüm (1–100. kat) oynanır | 5 |
| `x/486_fps60.js` | FPS486 · Zayıf telefon GPU'su: 474 Android otomatik netliğinin üstüne 60 FPS başlangıcı | 2 |
| `x/487_hud_odak.js` | Telefon HUD'u: son etkin hareket ve dövüş penceresi, bir tek sınıf. | 0 |
| `x/488_slop.js` | 488 · Slop temizliği C1: Kat Lordlarına imza silüet | 6 |
| `x/489_slop2.js` | x489 · Slop temizliği C2: arayüz (slop #11, #14, #15, #16, #17) | 2 |
| `x/490_gece.js` | 490 · Gece turu 1: iyileştirme, hata temizliği, kolaylık | 1 |
| `x/491_slop5.js` | x491 · Slop temizliği C5: nişan geri bildirimi (slop #39) | 0 |
| `x/493_yemin.js` | 493 · Yeminli eşsizler · birinci bölüm (ilk 50 mahzen) | 41 |
| `x/494_kadin_ses.js` | 494 · Kadın sınıfların kayıtlı sesi. 431 Cadı, Rahibe ve Dansçı için hasar, ölüm ve nara seslerini sentezliyordu; | 1 |
| `x/495_konsept_isligi.js` | Konsept işliği — yirmi kuşanılabilir damga. Orijinal taban ve animasyon | 16 |
| `x/496_temasin_iki_izi.js` | İki küçük temas imzası. Yalnız gerçek isabette, eldeki parçacık havuzunda. | 1 |
| `x/497_isci_rotasi.js` | 497 · Eşyayı inceleyene işçilik eşikleri ve kuşanılan parçayla görünüş kademesi. | 2 |
| `x/498_silah_tarzi.js` | 498 · Silah türü dövüş tarzını belirler: Kül Şövalyesi ve Fırtına Cadısı için 8'er silah sınıfı. | 20 |
| `x/499_kat_tasarimi.js` | KAT499 · Kat tasarımı: 30 önerinin eksik kalanları | 44 |
| `x/502_kilic_ejder_temasi.js` | Kılıcın çapraz sıçraması, Ejder Nefesi'nin yükselen közü. | 1 |
| `x/508_hamle_yorunge_temasi.js` | Kül Hamlesi ile Yörünge Küreleri'nin birbirinden farklı ilk isabetleri. | 1 |
| `x/510_yarik_firtina_temasi.js` | İlk hedefe bağlı kısa isabet imzaları; yeni geometri, ses veya RNG yok. | 1 |
| `x/513_kasirga_isin_temasi.js` | İlk canlı temas: dönerek sürtünen metal ve soğuk varışın kısa, ayrı izleri. | 1 |
| `x/514_mahzen_atlasi.js` | Resmî dünya vikisi, Külün On Mührü: ilk dokuz spoiler içermeyen Artbook levhası. | 3 |
| `x/516_gok_kar_temasi.js` | Gök Gürültüsü / Kar Fırtınası: ilk canlı temasta kısa hedef imzası. | 1 |
| `x/517_ezici_atestopu_temasi.js` | İlk temas: Ezici Darbe'de kırılan demir, Ateş Topu'nda köz çatlağı. | 1 |
| `x/518_buyuk_gelistirme.js` | 518 · Büyük geliştirme: lordların sesi, silahın anısı, adlı seçkinler, intikamcının rütbesi, Kül Günlüğü | 18 |
| `x/519_kasaba_hikaye.js` | 519 · Kasaba: fener dizileri, Han'da lord kupaları, Ölü Defteri künyeleri, halkın dilinde sen, sakinlerin bakışı | 13 |
| `x/520_bes_emanet.js` | 520 · Beş Emanet / session cosmetics. They dress the equipped item. | 11 |
| `x/521_darbe_ritmi.js` | Ayrı hazırlık ve toparlanma siluetleri. Gard, temas anahtarı ve süre sabit. | 1 |
| `x/522_slop_gelistirme.js` | 522 · Görev 1 (5 Büyük Geliştirme & AI-Slop Temizliği): | 20 |
| `x/523_item_uretim.js` | 523 · Görev 1 (5 İtem Üretim Geliştirmesi — XP.tezgah / TZA devamı): | 12 |
| `x/524_ocak_isigi.js` | 524 · Bake only the stone in the main crypt. No surface overlays, lights, | 3 |
| `x/527_bugfix_opt.js` | 527 · Görev 2 (5 Detaylı Bugfix + 5 Büyük Optimizasyon): | 8 |
| `x/529_ekipman_koleksiyonu.js` | 529 · Demirci: 260 yeni 3B model ile Şövalye ve Cadının önceki 300 işlik deseninin tembel yüklenen arşivi. | 37 |
| `x/530_demirci_katalog.js` | 530 · Read-only equipment discovery at the actual town smith. No rolls, equipment or inventory writes. | 13 |
| `x/531_koleksiyon_kusan.js` | 531 · Koleksiyon görünümleri: yerel oturum, gerçek donanım üstünde, güç ve tutuş değişmez. | 6 |
| `x/537_ayarlar_paneli.js` | 537: improve the existing settings UI without replacing setting controls or saving code. | 1 |
| `x/538_alt_takim_dokular.js` | 538 · Anatomical full-set silhouettes and original reusable procedural surfaces. | 8 |
| `x/539_zirh_oturusu.js` | 539 · Catalogue cuirass families re-cut on authentic GLB topology. | 9 |
| `x/540_migfer_uyumu.js` | 540 · Koleksiyon başlıkları gerçek baş kemiğine oturur; kuşanılan yuvanın gücüne dokunmaz. | 6 |
| `x/541_esya_ikonlari.js` | 541: shared equipment iconography, no gameplay state. | 7 |
| `x/542_kalip_dengesi.js` | 542 · Ortak kalıp dengesi: yalnız yeni, sıradan Şövalye/Cadı tabanları. | 2 |
| `x/544_mahzen_yaratiklari.js` | 544 – original Kül Mahzeni creature silhouettes; purely visual, stock rig drives every joint. | 8 |
| `x/545_mahzen_yaratiklari.js` | 545 · Mahzen yaratıkları: regular pack substitutions, never extra spawns. | 7 |
| `x/546_alt_kusanis.js` | 546 · 538's original lower-equipment families on the stock animated GLB. | 9 |
| `x/548_esya_portre.js` | 548 · 3D item portraits: seçici. Çizim ve yükleme tek yerde: 744_gorsel_ikon.js + 01d_gorsel744.js. | 38 |
| `x/550_mucevher_tuketim.js` | 550 · Exact source crops for stock jewelry and left-over UI icons; no world models or drop changes. | 4 |
| `x/552_kategori_portre.js` | 552 · Existing 2D item-category portraits cover unmapped inventory and station icons. | 8 |
| `x/553_kusanilan_gorunum.js` | 553 · Default equipped gear finish. Only the local playable rig; no item, | 7 |
| `x/554_boyali_esya.js` | 554 · Approved illustrated equipment families. Exact equipped looks/unique items take precedence. | 5 |
| `x/556_yeni_esya_resimleri.js` | 556 · Painted item families: stable public base/stage art, independent of exact selected appearances. | 21 |
| `x/557_el_mahzen.js` | EL557 · Elle yapılmış ilk iki mahzen: 1. kat Kafes Ağzı, 2. kat Çıkrık Kuyusu | 50 |
| `x/566_cadi_bakis.js` | 566 · Fırtına Cadısı / beklerken bakış ve tek eşya alırken eğilme. | 7 |
| `x/572_sovalye_nobet.js` | 572 · Kül Şövalyesi: açık ve güvenli mahzen bekleyişlerinde çevreyi süzme, | 6 |
| `x/576_cadi_gecis.js` | 576 · Fırtına Cadısı, harekette yük değişimi. Üç omur, boyun ve baş. | 6 |
| `x/577_sovalye_gecit.js` | 577 · Kül Şövalyesi: açık sandığa eğil, kutsamayı karşıla, iki portalın | 12 |
| `x/578_kasaba_kayitlari.js` | 578 · Six independent town motion sources, additive only. | 6 |
| `x/579_kor_ofkesi.js` | 579 · Köz Öfkesi ve iki sınıfın beceri oyunculuğu. Zaman kaynağı oyun saati. | 16 |
| `x/580_ashbelow_ses.js` | 580 · Ashbelow. Contact sounds use the already-resolved local combat callbacks. | 17 |
| `x/581_mobil_olcum.js` | 580 · Device pairs via the existing opt-in profiler. No animation or graphics changes. | 3 |
| `x/583_canli_ses.js` | 583 · Ashbelow: decisions, field Foley and spatial town sounds. | 27 |
| `x/584_mobil_rahat.js` | 584 · Dokunmatik rahatlık: telefonda 50 küçük iyileştirme (Emre, 14 Ara: "mobil oyun deneyimini ekran açısından geliştirecek, rahatlatacak 50 öneri"). | 21 |
| `x/585_ashengine.js` | AshEngine · oyun ve 3B prova aynı yerel eklem geçişini kullanır. | 2 |
| `x/586_duello.js` | 586 · Düello. Yalnız yerel, tek oyunculu mahzen. Kayıt ve düşman şeması değişmez. | 9 |
| `x/587_momentum.js` | AshEngine · yük aktarımı. Son GLB pozu ile el/iz örneklemesi arasında. | 5 |
| `x/588_mocap_yuz.js` | 588 · Kül Şövalyesi ve Fırtına Cadısı için 100'er hareket kaydı: 70 dövüş, 30 diğer. | 27 |
| `x/589_storm.js` | 589 · Asa salımı: yükü elde değil odak ucunda göster. Görsel salım konumu | 19 |
| `x/590_mobil_his.js` | 590 · Mobil his: titreşim, tuş geri bildirimi ve HUD rahatlığı (40 madde, yalnız dokunmatik). | 21 |
| `x/591_ilk3.js` | 591 · İlk üç dakika: Thyra rehberi (96) numaralı tek adım gösterir: "Adım 3/6 · Düşmana yaklaş." Can yarının altına düşünce | 2 |
| `x/592_ses_miks.js` | 592 · Ses miksi (V8-18): eşzamanlı ses bütçesi + önem sırası, konuşmada müzik/efekt kısma. | 5 |
| `x/593_duzen.js` | 593 · Panel düzeni: body.duz593 sınıfı (CSS 593_duzen.css), çanta ayrıntısına kapat düğmesi, sosyal rozeti minimap'e çakışmasız bağlama. | 3 |
| `x/594_ashfive.js` | AshEngine III. Presentation is disposable. Conditions use the current dungeon | 16 |
| `x/596_kafes_isciligi.js` | 596 · Kafes Ağzı: soğuk demir inişi ve Bekçi'nin sıcak fırın eşiği. | 15 |
| `x/597_hask_odulu.js` | 597 · Kafes Ağzı: sandık ipucu ve açık iniş izi. Sunum dışında durum değiştirmez. | 4 |
| `x/598_kafes_ritmi.js` | Kafes Ağzı · önce yürü, sonra karşılaş: ilk inişte rastgele pusu yok. | 1 |
| `x/599_karsi_durus.js` | 599 · Karşı Duruş + Kül İnfazı (Opus · 5 büyük gelişim, 1/5) | 8 |
| `x/600_kadim_ganimet.js` | 600 · Kadim ganimet: yapıya bakan düşüş + Hatıralı özellik (Opus · 5 büyük gelişim, 2/5) | 6 |
| `x/601_kul_unutus.js` | 601 · Kül Yükü: unutan arayüz (Opus · 5 büyük gelişim, 3/5) | 3 |
| `x/602_tepkili_patron.js` | 602 · Tepkili patronlar: dövüşte konuşan ve seni hatırlayan patronlar (Opus · 5 büyük gelişim, 4/5) | 6 |
| `x/603_katmanli_muzik.js` | 603 · Katmanlı dinamik zindan müziği (Opus · 5 büyük gelişim, 5/5) | 6 |
| `x/604_darbe_yarasi.js` | 604 · Enemy reaction direction, material and wound recovery. Presentation only. | 10 |
| `x/605_koz_arsivi.js` | 605 · Köz Arşivi: group optional mechanics without changing saved preferences. | 1 |
| `x/606_fener_hud.js` | 606 · Sağ başparmak yayı; gerçek dokunma alanları ve kişisel düzen korunur. | 7 |
| `x/607_su_rotasi.js` | 607 · Su rotası: noktalı mini harita ve tek uçlu şeffaf yön halkası. | 4 |
| `x/608_touch_sprint.js` | 608 · Mobil Takla: kısa dokunma eski kaçış, tutunca joystick ile koşu. | 2 |
| `x/609_social_top.js` | 609 · Üst şeritte küçük Sosyal; yazısız Menü ve görülmemiş bildirim noktası. | 7 |
| `x/611_mobile_combat_read.js` | Mobile only: visual combat grammar. No changes to target selection or hit geometry. | 5 |
| `x/612_mobile_selection.js` | 612 · Dokunmatik oyun alanında ganimet ve dünya isimleri. Savaş ve toplama kuralları değişmez. | 5 |
| `x/613_mobile_skill_shades.js` | 613 · Mobile skill states and optional in-scene stone-shadow comparison. | 5 |
| `x/614_desktop_workspace.js` | 614 · Masaüstü çalışma alanı: sabit başlık, görünür sekmeler, tek ana kaydırma. | 3 |
| `x/615_inventory_clarity.js` | 615 · Envanter: kuşanılanlar, çanta ve karşılaştırma; seyrek işlemler tek açılır bölümde. | 3 |
| `x/616_settings_quick_start.js` | 616 · Ayarlar: three direct actions, six destinations and a searchable index. | 23 |
| `x/617_clear_game_home.js` | 617 · Oyun menüsü: bir sonraki hedef ve dört doğrudan iş, tam katalog ikinci görünümde. | 6 |
| `x/618_skill_panel_layers.js` | 618 · Önce takılı beceriler, destekler ve açılmamış seçenekler gerektiğinde. | 3 |
| `x/619_mobile_prop_focus.js` | 619 · Identify unopened loot by the lid and its catch, not a floating glow. | 4 |
| `x/620_mobile_scene_grade.js` | 620 · All-device scene grade. Work in post-ACES linear light before sRGB | 3 |
| `x/621_yz_temel.js` | 621 · Düşman YZ temeli (Emre, 15 Ara: "düşman yapay zekasını 20 büyük gelişmede uçur") | 8 |
| `x/622_yz_taktik.js` | 622 · Düşman YZ taktikleri (621 Grup Beyni üstüne) | 11 |
| `x/623_yz_algi.js` | 623 · Düşman algısı, pusu ve ortam | 6 |
| `x/624_yz_uyum.js` | 624 · Oyuncuya uyum: alışkanlık, sahte hamle, savunma, sinerji | 8 |
| `x/625_yz_patron.js` | 625 · Öğrenen patron, faz kuralları, zekâ bütçesi | 6 |
| `x/626_ash_well_route.js` | 626 · Kül Kuyusu: taş mühürlerle iniş, dünya kademesi ve haftalık Rekabet. | 60 |
| `x/626_panel_sade.js` | 626 · Panel sadeliği: sekme şeridi taşmaz, telefonda okunur yazı, düzgün ayar satırları, | 6 |
| `x/627_fps_kokten.js` | 627 · FPS kökten: yerinden oynamayan nesnenin matrisi her kare yeniden kurulmaz. | 2 |
| `x/628_sanat.js` | 628 · Opus A sanat/ses dilimleri (brif P092, P057, P056, P060, P059, P061, P094, P088, P087, P084, P077, P064, P053) | 33 |
| `x/629_mahzen_adim.js` | Mahzen ayak sesi: eski kayıt ve zemin sesi, aynı gerçek adımda. | 1 |
| `x/632_kare_olcum.js` | 632 · Kare süresi tezgâhı (P101, P103, P108, P113, P119, P123, P124, P144) | 20 |
| `x/633_motor_dayanim.js` | 633 motor dayanımı (P102): sekmeye ya da uygulamaya dönüşte ilk karenin süresini tek yenileme aralığına indirir. | 5 |
| `x/634_darbe_boyut.js` | Düşman tepkisinde root/body ölçeği dövüşe ait kalır; yalnız eski sıkışma zamanlayıcısı atlanır. | 0 |
| `x/635_bestiyar_modelleri.js` | Bestiyar prototipi: yalnız üç normal türün görünümü. Mevcut iskelet/animasyon korunur. | 96 |
| `x/636_hud_panel_atolye.js` | 636 · Mobile surface polish only. Protected HUD and touch inputs are not queried or mutated. | 1 |
| `x/637_canta_karar.js` | 637 · Mobil çantada karar özeti ve kuşanma şeridi; mevcut stat/işlem motorunu kullanır. | 5 |
| `x/638_mobil_bildirim.js` | 638 · Rutin mobil bildirim kuyruğu, bilinmeyen/önemli mesajlar anında. Kare döngüsüne girmez. | 2 |
| `x/670_kor_baskisi.js` | 670 · Hostile PvE impact +35%; no change to drops, HP pools, warning windows or save schema. | 2 |
| `x/671_gorsel.js` | 671 · Dünya görünüşü tek elden (20 maddelik görsel paket: 6, 9–17, 20) | 18 |
| `x/672_gorsel_beden.js` | 672 · Kahraman bedeni (20 maddelik görsel paket: 1, 2, 3, 5, 6, 7, 8) · yalnız yerel oyuncunun GLB iskeleti, görsel | 10 |
| `x/673_yatay_ui.js` | 673 · Panel dili ve yatay telefon düzeni. Heybe (çanta), yanık kitap (beceriler), demir pano (ayarlar): malzeme 673_yatay_ui.css'te. | 6 |
| `x/674_perf_akis.js` | 674 · Savaşta takılma: gölgelendirici savaşın ortasında derlenmez, ekran boyu her karede yerleşim hesaplatmaz. Kapatma: ?p674=0 | 17 |
| `x/675_motionstudy.js` | AshEngine · contact-relative visual motion, evaluated after the body layers. | 5 |
| `x/676_kul_yuku.js` | 676 · Kül Yükü görünür (522 sayacı üstüne) | 4 |
| `x/677_hasim.js` | 677 · Hasım (61'deki intikamcı P.nem üstüne) | 4 |
| `x/678_cehre.js` | 678 · Çehre: oyunun görüntüsü tek elden, on büyük parça | 27 |
| `x/679_ikon.js` | x679 · Çıkışı tek ok gösterir | 0 |
| `x/680_diyar.js` | 680 · Dünya dokunuşları (V9-A04, A05, A08) · tek sahip: Z.group içindeki var olan örnekli çizimler | 5 |
| `x/681_his.js` | 681 · Dövüş hissi (V9-A09, A10, A14, A15, A16) · sarmalama yok: yalnız XTICK ve ON | 3 |
| `x/682_hud.js` | 682 · HUD trafiği (V9-A17, A18, A19, A22): ekranın üst orta bandı tek yerden sıralanır. | 1 |
| `x/684_panel.js` | 684 · Paneller (V9-A20, A21, A24) · panel açılınca bir kez çalışır, kare başına iş yok | 6 |
| `x/685_akis.js` | V9-A30 · KENDİNİ ONARAN DÖNGÜ: bir adım hata verirse kare devam eder, bozuk düşman ayıklanır | 2 |
| `x/686_yeni_beden.js` | 686 · Referans bedenler (Kül Şövalyesi, Fırtına Cadısı): 170'in modeli yerinde kalır, yeni gövde ve başlangıç kıyafeti aynı kemiklere takılan | 5 |
| `x/687_sovalye_yuruyus.js` | 687 · Kül Şövalyesi kasabada rahat yürür. 377/379'un doğal kaydı yalnız başlangıç takımıyla çalışıyordu; eşya giyilince | 24 |
| `x/688_canta_poz.js` | 688 · Çanta portresi: kahraman oyundaki o anki hareketiyle değil, kendi vitrin duruşuyla çizilir. Şövalye kılıcı yana indirip dikilir, | 13 |
| `x/689_zirh_ihtisam.js` | 689 · Zırh ihtişamı: şövalye ile cadının giydiği zırh, miğfer, eldiven, çizme ve kemer yeni bedene oturan plaka takımlarıyla çizilir. | 13 |
| `x/690_netlik.js` | 690 · Karakter hiçbir durumda beyazlamaz ya da saydamlaşmaz (Emre: karanlık sahnede küçük karakter seçilmiyor). | 5 |
| `x/691_golge.js` | 691 · Fener gölgesi: kahraman, düşman ve yoldaşlar en yakın fenerlerden uzayan yumuşak beden gölgesi düşürür. | 5 |
| `x/692_ucurum.js` | 692 · Uçurum şehri: mahzen boşlukta asılı durur, altında yaşayan gotik bir şehir uzanır. | 13 |
| `x/693_derindeki.js` | 693 · Derindeki: uçurum şehrinin sokakları arasında dolaşan, mahzenden büyük bir varlık. | 7 |
| `x/694_pelerin.js` | 694 · Canlı pelerin: şövalye ile cadının sırtında gerçek kumaş (verlet) dalgalanır; koşunca savrulur, dönünce sarılır, takla atınca havalanır. | 12 |
| `x/695_silah_ocagi.js` | 695 · Silah ocağı: şövalye ile cadının elindeki silah baştan dövülür. Yedi tür (kılıç, iki elli, balta, gürz, asa, değnek, küre) × | 18 |
| `x/696_suret.js` | 696 · Suret: Tanrı Çağrısı ölçeri dolunca şövalye Kül Devi'ne, cadı Fırtına Ecesi'ne dönüşür (12 sn). | 15 |
| `x/697_islak_tas.js` | 697 · Islak taş ve yaşayan Kül Kuyusu. | 9 |
| `x/698_canli_menu.js` | 698 · Canlı menü: Mahzen Salonu. Arkada ışığı önceden hesaplanmış durağan bir tablo (assets/ui/salon698.webp: tonozlu taş salon, bordo sancaklar, loş fenerler), | 34 |
| `x/699_panel_sira.js` | 699 · Panel sırası: aynı anda iki seçim penceresi üst üste binmez. Üstte bir pencere (.modal) varken ruh seçimi sırasını bekler. | 1 |
| `x/701_yenilik.js` | 701 · V9-A paketinin yenilikler notu: sürüm rozetindeki listeye "Kül ve Taç" bölümü eklenir (920 ile aynı yol). | 4 |
| `x/702_tarama.js` | 702 · Birleştirme taraması: 17'nin 2,5 saniyede bir yaptığı tam sahne taraması (kasabada ~13 ms) yalnız sahneye yeni kök parça | 4 |
| `x/704_parca.js` | 704 · Parça kır: patronların ve seçkin düşmanların gövdesi parça parça kırılır. | 14 |
| `x/705_nisan.js` | 705 · Patronu giy: kırıp kopardığın patron parçası nişan olur, zırhının üstüne dikilir ve huyunu taşır. | 15 |
| `x/706_akicilik.js` | 706 · Akıcı çözünürlük: ekran kartı yetişemeyince 3B sahne aynı hedefin daha küçük bir köşesine çizilir, son geçişte keskin süzgeçle | 16 |
| `x/708_murekkep.js` | 708 · Mürekkep çizgisi ve karakter önceliği. Karakterin dışındaki renkli kenar parıltısının yerini, çizgi film dış hattının hafif hali aldı: | 7 |
| `x/710_golge_avcisi.js` | 710 · V9-B01 · Gölge Avcısı. Yay + tuzak: 5 çekirdek beceri (Hızlı Ok, Çoklu Atış, Diken Tuzağı, Geri Takla, Ok Yağmuru) ilk 4 seviyede açılır. | 5 |
| `x/711_kan_rahibi.js` | 711 · V9-B02 · Kan Rahibi. Büyüyü canıyla öder: | 4 |
| `x/712_diyar_yasalari.js` | 712 · V9-B03 · Diyar yasaları: beş diyarın her birinde oynayışı değiştiren TEK kural (3. kattan başlar, patron katında yok). | 8 |
| `x/713_on_kat.js` | 713 · V9-B04 · On kat elle: birinci bölümün 5, 10, 15 … 50. katları. Her katın planı elle yazıldı, her katta tek unutulmaz sahne var. | 37 |
| `x/714_gizli_patron.js` | 714 · V9-B05 · Üç gizli patron. Haritada yok, defterde yok: dokuz iz okunur, ne yapılacağı oradan çıkarılır. | 16 |
| `x/715_ikinci_perde.js` | 715 · V9-B06 · Bölge patronlarında ikinci perde: can yarıya inince meydan değişir. | 6 |
| `x/716_uc_soy.js` | 716 · V9-B07 · Üç yeni düşman soyu, her biri üç üye. | 8 |
| `x/717_dusman_kavgasi.js` | 717 · V9-B08 · Birbirine düşman iki grup. 11–50 arası her üç katta en az bir oda. | 5 |
| `x/718_kirilan_mahzen.js` | 718 · V9-B09 · Kırılan mahzen: her odada silaha dönen en az bir parça. | 10 |
| `x/719_iki_kotu.js` | 719 · V9-B10 · İki kötü seçenek: 15 karşılaşma, sonucu üç kat sonra döner. | 20 |
| `x/720_kale_insa.js` | 720 · V9-B11 · Kaleyi büyütme: mahzenden kurtardığın işçiler altı yapıyı üç katta yükseltir, kale gözle değişir. | 13 |
| `x/721_yasayan_halk.js` | 721 · V9-B12 · Yaşayan halk: 29'un kadrosu (71 sakin, günlük program) hatırlamaya başlar. | 7 |
| `x/722_kapiyi_tutan.js` | 722 · V9-B13 · Birinci bölümün hikâyesi: Kapıyı Tutan. Var olan dört durak (1, 25, 50 öncesi ve sonrası) arasına üç dönüm sahnesi ve iki son. | 12 |
| `x/723_yoldas.js` | 723 · V9-B14 · Yoldaş artık kaybedilebilir. Canı bitince yere düşer: 20 sn içinde yanında 2,5 sn durursan kalkar. Kalkmazsa ya da onu bırakıp gidersen o katta kalır; | 7 |
| `x/724_miras.js` | 724 · V9-B15 · Miras: Tek Can karakteri ölünce geriye tek iz bırakır; aynı cihazdaki sonraki karakter onu taşır. Güç değil, oynayış değiştirir (artısı kadar eksisi var): | 6 |
| `x/725_guc_muhru.js` | 725 · V9-B16 · Güç mührü: Efsun Masası'nın "Öz Aktarma" sekmesi bedelli ve geri dönüşsüz oldu. | 5 |
| `x/726_oynayis_esyasi.js` | 726 · V9-B17 · Oynayışı değiştiren eşyalar. Yüzde değil davranış; her birinin bedeli var. | 12 |
| `x/727_fotograf.js` | 727 · V9-B29 · Fotoğraf modu ve koşu kartı. | 14 |
| `x/728_okunur_para.js` | 728 · V9-B18 · Okunur para, gerçek gider, enflasyon raporu. | 6 |
| `x/729_zorluk_egrisi.js` | 729 · V9-B19 · Birinci bölümün zorluk eğrisi. tools/tests/ad729.py ile ölçüldü (beklenen seviye, 4 sınıf × 3 takım). | 2 |
| `x/730_sonsuz_inis.js` | 730 · V9-B20 · Sonsuz iniş: 50. kat bitince mahzen dibe doğru sürer. Her 5 katta üç lanetten biri seçilir, koşu bitene kadar kalır. | 13 |
| `x/731_hiz_kosusu.js` | 731 · V9-B21 · Hız koşusu: beş katlık parkur, günün tohumu herkeste aynı. Yanında kendi en iyi koşunun hayaleti koşar. | 6 |
| `x/732_haftalik_yasa.js` | 732 · V9-B22 · Haftalık yasa: hafta boyunca herkes için aynı üç kat, aynı iki lanet, tek deneme, tek ödül. | 9 |
| `x/733_saglam_parti.js` | 733 · V9-B23 · Sağlam parti. | 17 |
| `x/734_pazar.js` | 734 · V9-B24 · Pazar: oyuncular arası ilan. Hesap gerekir; işlem Firestore'da bölünmez (tek commit, koşullu yazma). | 10 |
| `x/735_kayit_guvenligi.js` | 735 · V9-B25 · Kayıt güvenliği ve bulut çakışması. | 13 |
| `x/736_diyar_muzigi.js` | 736 · V9-B26 · Diyar müziği: beş diyarın kendi tonu ve temposu, her birinde üç katman (sakin, gerilim, dövüş); Vorh, bölüm muhafızı ve lordlar için ayrı tema. | 5 |
| `x/737_mahzenin_sesi.js` | 737 · V9-B27 · Mahzenin sesi. | 8 |
| `x/738_ses_ve_dil.js` | 738 · V9-B28 · Ana hikâyenin sesi ve eksik çeviriler. | 464 |
| `x/739_oto_oyuncu.js` | 739 · V9-B30 · Otomatik oyuncu. Zindanı kendi oynar: yol bulur, uyarıdan kaçar, beceri ve iksir kullanır, eşya kuşanır, çıkışa iner. | 12 |
| `x/740_combat.js` | AshEngine · combat direction. Visual poses only, before equipment sampling. | 17 |
| `x/744_gorsel_ikon.js` | 744 · Eşya resmi, tek karar yeri. Aynı eşya çanta, tezgah, yer bildirimi ve HUD'da aynı resmi alır. | 2 |
| `x/750_cumbus.js` | 750 · Cümbüş 21 · çekirdek ve vuruş (Emre, 22 Ara: 21 öneri, "en güzel halde yap") | 11 |
| `x/751_cumbus_olum.js` | 751 · Cümbüş 21 · ölüm ve kalabalık | 12 |
| `x/752_cumbus_patron.js` | 752 · Cümbüş 21 · patron, ganimet, uyarı ve çevre | 22 |
| `x/753_cumbus_ses.js` | 753 · Cümbüş 21 · ses ve müzik | 11 |
| `x/754_akici_yukleme.js` | 754 · Yükleme ekranı gerçek hazırlık yapar (Emre, 22 Ara: "boş bir yükleme ekranı değil, oyunu akıcı hale getirmenin yolu"). | 30 |
| `x/755_yukleme_metni.js` | 755 · Yükleme ekranının sözleri: nasıl oynanır, dövüş, düşman, eşya, Ostrel. 754'ın hazırlığı sürerken döner; dokununca sıradaki gelir. | 19 |
| `x/760_yontu.js` | 760 · Yontu: düşman ve patron gövdeleri bestiyar portresinden yontulur. | 42 |
| `x/761_portre_yaratik.js` | 761 · Bestiyar portrelerinden insansı düşman tarifleri (760 yontusu). Ölçüler dinlenme pozunda: kollar sarkık, metre; −x bakana göre sol. | 110 |
| `x/762_portre_hayvan.js` | 762 · Bestiyar portrelerinden dört ayaklı ve sürüngen tarifleri (760). Ölçüler gövde uzayında; bacak eklemleri 103_dort iskeletinden okunur. | 38 |
| `x/763_portre_patron.js` | 763 · Yedi patronun bestiyar portresinden yontulan gövdesi (760). Ölçü ve yön kuralları 761 ile aynı; patronlar daha sık örgülü. | 24 |
| `x/764_tepkime.js` | 764 · Tepkime: elementler mahzenle konuşur (82'nin birikintileri yerine; Emre, 23 Ara: "4'ü yap, ilk 25 kat kusursuz"). | 23 |
| `x/765_kafes.js` | 765 · Kafese as (Emre, 23 Ara). Zorluk menüden değil kuyunun başında seçilir: Kademe taşı, Mühür (sözleşme), Kâbus taşı ve Lanet taşları | 22 |
| `x/766_az_dusman.js` | 766 · Az düşman, gerçek kavga (Emre, 23 Ara). 1–49 arası katlarda oda başına 10 kişilik yığın yerine 3–5 kişilik manga (1–30. katlarda 26 Ara'dan beri hiç kalabalık oda yok; dalga temizleme geç oyunda kalır). | 15 |
| `x/767_desen.js` | 767 · V9-DESEN · Taş Dili: katların tasarım dili. | 73 |
| `x/770_dovus_kural.js` | 770 · Dövüş kuralı ve can uyarısı (Emre, 23 Ara 2026) | 6 |
| `x/771_dovus_cikis.js` | 771 · Atış silahın ucundan çıkar. Mermi, zincir ve nefes göğüs hizasından (x,1.1,z) doğuyordu. | 4 |
| `x/772_dovus_okunur.js` | 772 · Dövüş okunurluğu: önem sırası = tehlike > düşman > kendi becerin > sayı > yazı. | 8 |
| `x/773_beceri_dili.js` | 773 · Beceri dili (Emre, 23 Ara 2026: "skillerin anlamı ve etkisi tarzı daha büyük olmalı buna iyi çalış") | 23 |
| `x/774_dovus_ses.js` | 774 · Cadının temel saldırısı için ağır ses (Emre, 23 Ara 2026: "büyücünün temel saldırsının sesi oyuncak gibi geliyor daha güçlü bir ses seçer misin?") | 3 |
| `x/780_muhur.js` | 780 · Mühür dili: paneller ve HUD tek dil konuşur (damga seti: 781_damga.js, görünüş: src/css/780_muhur.css). | 27 |
| `x/781_damga.js` | 781 · Damga seti: oyunun tek ikon dili. Kural: eldeki şey boyalıdır (assets/ic12), eylem ve sayı damgadır. | 16 |
| `x/782_kasif.js` | Kâşif defteri · keşif yalnız o oturum ve bölge içindir. | 25 |
| `x/786_forge_appraisal.js` | 786 · Demirci gözü: yalnız tanımlanan eşyanın ÖZELLİKLERİNİ taban işçilik aralığına karşı gösterir. | 8 |
| `x/787_combat_atlas.js` | 787 · Savaş Atlası: sınıfa özgü beceri keşfi ve hazırlık. Mevcut native yuvaya bağlanır. | 16 |
| `x/800_goz.js` | 800 · Göz: gece turunun ortak gölgelendirici eki. 678'in tek bloğuna (GOV) ve renk aşamasına parça takar; yeni geçiş, yeni gerçek ışık yok. | 4 |
| `x/804_kuyunun_nefesi.js` | 804 · Kuyunun Nefesi: kasabada "aşağıdaki nefes" diye anlatılan şey artık mahzende duyulur ve görülür. | 11 |
| `x/806_kesik.js` | 806 · Kesik: ağır, kritik ya da zincir bitirişiyle ölen düşman kılıcın geçtiği düzlemden gerçekten ikiye ayrılır. | 15 |
| `x/807_son_darbe.js` | 807 · Son Darbe: patronu düşüren vuruş kendi sahnesine döner. | 5 |
| `x/810_inis.js` | 810 · İniş: katlar arasındaki yükleme artık bekleme değil, iniş. Kafesin içindesin; kuyunun taş duvarları, kemerli pencereleri, zinciri ve şamdanları yukarı akar, | 6 |
| `x/811_kul_hatirasi.js` | 811 · Kül Hatırası: kuyu unutmaz. Katta tenha bir anda yerdeki kül ayağa kalkar, eski inişlerden bir an kendini yeniden oynar, sonra tepeden aşağı dökülür. | 17 |
| `x/812_kul_bocekleri.js` | 812 · Kül Böcekleri: karanlık boş değildir. Duvar diplerinde sırtı kor çizgili böcek sürüsü yaşar; ışığın yaklaşınca dalga dalga kaçışıp çatlaklara dolar. | 8 |
| `x/813_devrilen_sutun.js` | 813 · Devrilen Sütun: mahzeni ayakta tutan taş da düşer. Serbest duran sütuna vur: ilk vuruşta toz döker, ikincide yan yatar, üçüncüde senden öteye devrilir, | 9 |
| `x/814_kor_yay.js` | 814 · Kor Yay: silahın geçtiği yer külde kalır. Her savuruş yerde gerçek boyunda bir yay açar: kül kenara süpürülür, taş kararır. | 5 |
| `x/815_adi_yere.js` | 815 · Adı Yere Yazılır: patron ve kat bekçisi dövüşe girince salonun ışıkları çekilir, adı taşın üstüne harf harf damgalanır. | 3 |
| `x/816_kendi_kulun.js` | 816 · Kendi Külün: öldüğün yerde artık taş mezar değil, kendi külden heykelin bekler: sınıfının bedeni, başı önde, elleri kabzada, içinde hâlâ kor var. | 4 |
| `x/817_saglam_konum.js` | 817 · Sağlam konum: tek bir geçersiz sayı (0/0) oyuncunun ya da bir düşmanın konumuna girerse kamera ona kilitlenip bütün sahneyi boş bırakıyordu | 1 |
| `x/830_ortak.js` | 830 · Sabah paketi ortak çekirdeği (23 Ara 2026): Mahzen artık bir uçurumun üstünde asılı. | 5 |
| `x/831_golge.js` | 831 · Gerçek gölge: elindeki meşale ve yanındaki ateşler duvarları, sütunları, düşmanları ve seni aydınlatır; arkaları karanlık kalır, gölgeler sen yürüdükçe döner. | 10 |
| `x/832_ucurum.js` | 832 · Uçurum: mahzen boşlukta asılı durur. Duvarların dışı aşağı iner, kırık kayaya dönüşür; dipte bölgenin rengiyle akan kor/su/kül denizi, | 13 |
| `x/833_ates.js` | 833 · Canlı ateş: koni ve top alevlerin yerine kıvrılan, dili kopan alev; çevresinde ısı halesi, yerde titreyen ışık gölü. | 5 |
| `x/834_mimari.js` | 834 · Mahzen mimarisi: boşluğa bakan kuzey ve yan duvarlar 5 metrelik gotik cepheye döner. Payanda, sivri kemerli kurşunlu cam, kör nişte kukuletalı nöbetçi, uzun duvarda gül pencere, kırık tepe. | 12 |
| `x/835_iz.js` | 835 · Zemin hatırlar: yerdeki kül örtüsü ayağının altında ezilir, takla ve devrilen beden kürer, patlama yerinde kızgın çatlaklı krater bırakıp soğur. | 8 |
| `x/836_ucurma.js` | 836 · Uçuruma at: boşluğa yakın düşmana ağır vur ya da takla atıp göm: duvarın üstünden, pencereyse camı kırarak uçurumdan düşer. | 6 |
| `x/837_kuyu.js` | 837 · Kül Kuyusu: kaledeki pembe tabak yerine gerçek bir ağız. Taş örgü boğaz karanlığa iner, duvarına dolanan basamaklar ve fenerler derinliği söyler, | 7 |
| `x/838_arena.js` | 838 · Çöken arena: patronun her fazında arenanın dış halkası kızarır, titrer ve uçuruma dökülür. Savaş alanı gerçekten daralır (%62, sonra %45). | 14 |
| `x/839_dipteki.js` | 839 · Dipteki: mahzeni sırtında taşıyan kül devi. Başına kırık sütunlar saplı, ağzı demir mühürle kapalı. Arada bir kor denizinden doğrulur, gözleri seni izler; | 11 |
| `x/840_kul.js` | 840 · Külden küle: ölünce beden kor çizgisiyle aşağı doğru küle döner, rüzgârla savrulur; ekran kararıp mühür çatlar, kart sonra gelir. Dirilince aynı kül yerden toplanıp bedeni kurar. | 5 |
| `x/841_et.js` | 841 · Et ve kumaş: düşman gövdeleri alçı gibi soluk durmasın. Dokunun açık grisi koyulaşır, köşe renginin kendi tonu (kan, küf, kor, is) öne çıkar; | 5 |
| `x/842_okunur.js` | 842 · Patron dövüşü okunur: dört şey tek bakışta ayrılır. | 5 |
| `x/850_hamle_ongorusu.js` | 850 · Gerçek dövüş saatiyle hamle öngörüsü ve savunma geri bildirimi. | 8 |
| `x/852_hareket_yuku.js` | 852 · Son pozda hareket teması ve ivme karşılığı (Kül Şövalyesi / Fırtına Cadısı). | 12 |
| `x/854_kartografya.js` | x854 · Haritacı: optional surveyed route planning and discovered landmark directory. | 21 |
| `x/856_savas_tamponu.js` | 856 · Can çubuğu, temas gölgesi ve sürü ağları: GPU'ya yalnız çizilen örneklerin değişmiş matris aralığı gider. | 2 |
| `x/860_kopan_uzuv.js` | 860 · Kopan Uzuv: patronun kolunu koparırsın, o kolun saldırısı dövüşten çıkar, kol birkaç vuruşluk silahın olur (silah yarısı 861). | 29 |
| `x/861_uzuv_silah.js` | 861 · Kopan Uzuv, silah yarısı: yerdeki uzva yürüyünce kendi silahının yerine onu tutarsın. Temel saldırı ağır, geniş bir savuruşa döner. | 8 |
| `x/865_mahkeme.js` | 865 · Kemik Mahkemesi: öldürdüklerin seni yargılar, en çok kullandığın beceri bir kat susar. | 20 |
| `x/866_mahkeme_sahne.js` | 866 · Kemik Mahkemesi'nin sahnesi (kuralları: 865) | 19 |
| `x/870_dikis.js` | 870 · Dikişli Beceri (Emre, 23 Ara 2026: "iki beceriyi ocakta dikip tek yeni beceri yaparsın") | 26 |
| `x/871_dikis_ocak.js` | 871 · Dikiş ocağı: demircide iki beceriyi tek beceriye diken tezgâh (kural 870'te). | 9 |
| `x/875_kivilcim.js` | 875 · Kıvılcım Oku: çatırtılı, yankılı, epik (Emre, 23 Ara 2026: "cadının temel saldırısı daha elemental çıtırtı yankılı ve epik gerekli") | 12 |
| `x/900_sinema.js` | 900 · Sinematik görüntü (gece 1/10): mevcut tek son işlem geçişine (138 keskinlik/netlik) eklenen renk derecelendirmesi. | 3 |
| `x/902_gok.js` | 902 · Gök ve hava 2.0 (gece 2/10): yağmur, kar ve kül/kor yağışı tek çizim çağrısında, tamamen köşe gölgelendiricide. | 7 |
| `x/904_isik_havuzu.js` | 904 · Işık havuzları ve kor (gece 3/10): her meşale, mangal ve mum (Z.lights) zemine titreyen sıcak bir ışık havuzu bırakır, | 6 |
| `x/906_kaos.js` | 906 · Kaos Kapısı yeniden (V7-09, gece 4/10): dönen mor halka yerine taş kemerli, içinde girdap dönen gerçek bir kapı. | 5 |
| `x/908_islak.js` | 908 · Islak ve karlı dünya (gece 5/10): 902'nin havasına zemin karşılığı. | 6 |
| `x/910_rituel.js` | 910 · Kül Ritüeli sunağı (V4-12, gece 6/10): bazı katlarda dört mangallı taş sunak çıkar. Dokununca ritüel başlar: | 6 |
| `x/912_kamp.js` | 912 · Yol Kampı (V4-07, gece 7/10): zindanın ortasında terk edilmiş bir gezgin kampı. Taş halkalı ateş, çadır, yatak rulosu, sandıklar, örs. | 4 |
| `x/914_atmosfer.js` | 914 · Atmosfer: bulut gölgeleri ve havanın sesi (gece 8/10). | 4 |
| `x/916_gok_olay.js` | 916 · V4-05'in eksik iki parçası (gece 9/10). | 6 |
| `x/918_gece_gunduz.js` | 918 · Kasabada gece ve gündüz (gece 10/10): halkın günlük programını süren saat (clk29, 24 dk'lık gün) artık gökte de görünür. | 2 |
| `x/920_yenilik.js` | 920 · Gece paketinin yenilikler notu: sürüm rozetine dokununca açılan listeye en üste "Gök ve Kor" bölümü eklenir (27_v103'e dokunmadan). | 2 |
| `x/930_adli_silah.js` | 930 · Adlı Silahlar: efsanevi ve üstü her silahın içinde bir ruh yaşar. Kor, Ayaz, Yıldırım, Kan, Gölge, Yıldız, Fısıltı, Güneş: | 17 |
| `x/931_yucelme.js` | 931 · Yücelme: kahraman güçlendikçe görünüşü yücelir. Beş kademe: 10, 25, 50, 75, 100. seviye. | 12 |
| `x/932_konfor.js` | Konfor: local presentation only. Preserve combat callbacks and existing player settings. | 8 |
| `x/940_ara_kat.js` | 940 · Ara katlar: iki katın arasında kalan, numarası olmayan yerler. Aşağı inerken yol bazen kesilir ve olay orada geçer: | 9 |
| `x/941_kafes_pususu.js` | 941 · Kafes Pususu: büyük yük kafesi iki katın arasında durur. Kuyunun duvarı akmayı keser, zincirler gerilir, aşağıdan tırmananlar gelir. | 14 |
| `x/942_zifiri.js` | 942 · Zifiri Kat: fenerin burada yanmaz, hiçbir şey görünmez. Yol boyunca asılı çanlara vurdukça ses dalgası yayılır; geçtiği yerde duvarların | 12 |
| `x/943_coken.js` | 943 · Çöken Kat: uçurumun üstünde ince bir geçit. Ayağını bastığın andan az sonra arkandaki taşlar dökülmeye başlar; çıkışa koşarsın. | 12 |
| `x/944_vagon.js` | 944 · Maden Vagonu: raylı iniş. İki vagon uçurumun üstünde hızla akar; yan rayda yaklaşan vagonlardan üstüne atlarlar. | 20 |
| `x/950_mobil_savas_hudu.js` | 950 · Mobilde savaş odaklı göstergeler. Kontrol konumları, vuruşlar ve kayıtlar değişmez. | 1 |
| `x/950a_ortak.js` | 950 · Keşif paketi ortağı (12 kanarya, 13 büyük av, 14 külden önceki kat, 15 feneri kıs): ayar satırı, kat uygunluğu, yürüme uzaklığı alanı | 8 |
| `x/950b_kanarya.js` | 950 · Kanarya (Emre'nin 12. seçimi). Eski madencinin kafesli kuşu omuzdaki sırıkta taşınır. | 19 |
| `x/951_savas_renk_dili.js` | 951 · Renkten bağımsız isteğe bağlı işaretler. Mevcut palet/842 dili varsayılan kalır. | 2 |
| `x/952_akilli_etkilesim.js` | 952 · Yakın bağlarda oyuncunun baktığı ulaşılabilir eşyayı seç. | 2 |
| `x/952_fener_kis.js` | 952 · Feneri kıs (Emre'nin 15. seçimi). Işığını kısarsın; mahzen seni görmez, sen uyuyanların ensesine yürürsün. | 12 |
| `x/954_buyuk_av.js` | 954 · Büyük av (Emre'nin 13. seçimi). Dev bir yaratık üç kat boyunca kovalanır. | 18 |
| `x/955_eski_kat.js` | 955 · Külden önceki kat (Emre'nin 14. seçimi). Taşın içinde tertemiz bir kapı: mahzenin yandığı günden önceki, ışıklı hâline açılır. | 20 |
| `x/956_gizemli_isaret.js` | 956 · Gizemli İşaretler. 916'nın zaten oluşturduğu tek çatlak üzerindeki | 4 |
| `x/957_yasayan_kalintilar.js` | 957 · Yaşayan Kalıntılar: keşfedilmiş, halen var olan dünya nesnelerinin | 10 |
| `x/958_ekipman_setleri.js` | 958 · Ekipman setleri. İki yerel şablon; yalnız eldeki tanımlı native eşya, | 15 |
| `x/959_gelisim_gunlugu.js` | 959 · Gerçek karakter gelişim günlüğü: yalnız ölçülmüş native stat ve kuşanılan | 8 |
| `x/960_demirci_onizleme.js` | 960 · Gerçek güçlendirme önizlemesi. Native 160 bedeli/şansı ve gerçek | 7 |
| `x/961_kuyu_basi.js` | 961 · Kuyu başı: kuyunun ağzındaki ip çıkrığı ve ondan açılan tek panel. Kuyuyla ilgili bütün işler (olta, dilek, duyu takası) buraya bölüm olarak takılır; ayrı ayrı istem çıkmaz. | 7 |
| `x/962_kuyu_oltasi.js` | 962 · Kuyu oltası: çıkrıktan kuyuya ip salınır. Basılı tut iner, bırak bekle; ip kıpırdadığında asıl. Kıpırtının ritmi ne geldiğini söyler: ağır ağır (eser), iki kısa tık (mektup), delice (yaratık). | 23 |
| `x/962_sefer_hazirligi.js` | 962 · Sefer Hazırlığı: mevcut Kül Kuyusu kat seçiminin salt okunur hazırlık levhası. | 7 |
| `x/963_kale_rehberi.js` | 963 · Kale Rehberi: sık kullanılan gerçek kale hizmetlerini bul. Menü kartı, | 8 |
| `x/963_orste_ritim.js` | 963 · Örste ritim: Demirhane'deki örste eşyanı kendin döversin. Notalar soldaki kor çizgiye gelince vur; çekiç de vuruştan önce kalkar, yani ses kapalıyken de gözle çalınır. | 15 |
| `x/964_ozellik_avcisi.js` | 964 · Özellik Avcısı. Sınıfa göre üç kesin özellik hedefi, bilinen eşyaya | 10 |
| `x/964_vitray_gunlugu.js` | 964 · Vitray günlüğü: kuyunun doğusundaki yıkık şapel duvarında beş sivri kemerli pencere. Devrilen her bölüm patronu kendi cam sahnesini, her Kat Lordu kendi küçük camını yakar. | 21 |
| `x/965_huysuz_silah.js` | 965 · Huysuz silah: elindeki silahla yeterince düşman devirince uyanır, adını söyler ve bir şeyler istemeye başlar. | 19 |
| `x/965_ses_yonu.js` | 965 · Sesin yönü. Gerçek düşman telegraph alanı oyuncuya artık temas | 4 |
| `x/966_yanlis_kuyu.js` | 966 · Yanlış duyan kuyu: Kuyu Başı'nda bir dilek fısılda. Üç kat sonra kabul olur, ama kuyu yanlış duymuştur. | 15 |
| `x/967_duyu_takasi.js` | 967 · Duyunu takas et: kuyuya bir duyunu bırak, beş kat büyük güç al; beş kat sonra duyun geri gelir. | 5 |
| `x/968_kendi_tezgah.js` | 968 · Kendi tezgâhın: Çarşı'nın önünde altı eşyalık bir tezgâh kurarsın; alıcılar tek tek gelir, pazarlığı sen yaparsın. | 17 |
| `x/970_guc_damari.js` | 970 · Güç Damarı: her beşinci kattaki patronun üç gücü, ondan önceki üç kata gömülü birer kalpten beslenir. Kalpten çıkan kor damar taşın üstünde atar ve seni ona götürür. | 17 |
| `x/971_bagisla.js` | 971 · Bağışla ya da Bitir: bölge patronu, kat lordu ve bölüm muhafızı son darbede düşmez, diz çöker. Dövüş susar, söz senin. | 14 |
| `x/972_dev_sirti.js` | 972 · Derindekinin Sırtı: uçurumda dolaşan devin (693) sırtına atlar, o yüzerken üstünde dövüşürsün. | 26 |
| `x/977_esya_islem_guvenligi.js` | 977 · Existing inventory transaction guards. | 8 |
| `x/979_ozgun25_haber.js` | 979 · Yirmi beşlik paketin yenilikler notu: sürüm rozetinden açılan listeye en üste "Kuyunun Dibinden" bölümü eklenir. | 5 |
| `x/980_hamle.js` | 980 · Hamle: yedi yeni dövüş hamlesinin ortak çekirdeği (23 Ara 2026). | 21 |
| `x/981_silah_cagir.js` | 981 · Silahını çağır: silahını yere saplar, yumrukla dövüşürsün. Çağırınca silah sana döner ve yolundaki herkesi keser. | 10 |
| `x/982_canli_siper.js` | 982 · Canlı siper: zayıf bir düşmanı ensesinden yakalar, önünde tutarsın. Önden gelen ok ve vuruş ona saplanır; sonra sürünün üstüne fırlatırsın. | 7 |
| `x/983_kul_savur.js` | 983 · Külü savur: öldürdüklerinin külü avcunda toplanır; savurunca önünde yuvarlanan bir kül dalgası olur, düşmanı kör eder. | 7 |
| `x/984_fener_firlat.js` | 984 · Feneri fırlat: fener elinden uçar, düştüğü yer yanar. Kahramanın ışığı fenerle gider: düşman ışığa koşar, sen karanlıkta kalırsın. | 7 |
| `x/985_kul_ikizi.js` | 985 · Kül ikizi: yerden külden bir kopyan kalkar, son dört saniyede yaptıklarını yanında baştan tekrarlar: aynı adımlar, aynı takla, aynı beceriler. | 8 |
| `x/986_olunun_yuzu.js` | 986 · Ölünün yüzü: ölen seçkinin (sarı isimli, bekçi) miğferi düştüğü yerde kalır. Takınca düşman seni kendinden sanır, ilk vuruşuna kadar. | 6 |
| `x/987_ruhunla_don.js` | 987 · Ruhunla dön: ölünce ruhun yakındaki bir düşmanın bedenine girer. 14 saniyen var: katilini o bedenle öldürürsen kendi bedeninde dirilirsin (%50 can). | 9 |
| `x/990_iscilik.js` | 990 · İşçilik: mahzende birim küp, silindir ve küreden kurulu kalan ne varsa taş ustasının elinden geçer. | 20 |
| `x/991_ganimet_yuz.js` | 991 · Ganimetin yüzü: sandık, yerdeki eşya, kurumaya başlayan kan ve kat sonu özeti. | 12 |
| `x/992_arayuz_ince.js` | 992 · Arayüzde ince işçilik. | 8 |
| `x/993_sahne.js` | 993 · Sahne tasarrufu: görüntü aynı, işlemci işi az. Yavaş telefonda kare süresinin yarısı, ekranda olmayan ya da hiç kımıldamayan | 6 |
| `x/994_akis.js` | 994 · Akış: zaman, sarsıntı ve çarpanlar için ortak bütçe (Emre, 23 Ara: "ekstra mekanik yok, daha akan daha rahat"). | 3 |
| `x/994_ferah.js` | 994 · Ferah ekran (23 Ara 2026): yeni mekanik yok, dövüşte ekranı boşaltır ve çakışan tuşları ayırır. | 4 |
| `x/994_ipek.js` | 994 · Idle HUD and effect hierarchy. Never write combat, telegraph or save state. | 5 |
| `x/995_kalibrasyon.js` | 995 · Kalibrasyon: oyun cihazı yükleme kartının altında ölçer, soru sormaz. | 6 |
| `x/995_panel.js` | 995 · Panel akışı: çanta, beceri ve ayar takılmadan açılır. | 4 |
| `x/995_tempo.js` | 995 · Tempo: kat olaylarının ortak takvimi (Emre, 23 Ara). Yedi ayrı paket kendi meydan sunağını, on paket kendi bahsini koyuyordu; birbirlerini | 3 |
| `x/996_altin.js` | 996 · Bedava altın döngüleri (FERAH 5b, 23 Ara). Yeni gelir ya da gider yok; kesenin yüzdesiyle oynanan bahisler o katın gelirine bağlanır (728). | 2 |
| `x/996_vitrin.js` | 996 · Vitrin: ana menünün sağında son oynanan dört kahraman, altında + ile açılan geri kalanı. | 3 |
| `x/997_inis_paneli.js` | 997 · İniş paneli: kuyunun kendisi menüdür. Solda duvar, zincir ve seçilen kata inen kafes; kontrol noktaları kuyunun ışıklı pencereleri. | 16 |
| `x/997_sovalye_vurus.js` | 997 · Şövalyenin tam vücut vuruşları (Emre, 26 Ara: "daha güçlü, daha epik, çok insansı"; 39 hareketin hepsi videodan onaylandı). | 12 |
| `x/998_ferah_sahne.js` | 998 · Ferah: görüntüyü değiştirmeyen küçük tasarruflar ve yer düzeltmeleri (yeni mekanik yok). | 2 |
| `x/999_mesale.js` | 999 · V9-MESALE · Meşale: beceriler ışık kaynağı olur, mahzen %20 daha karanlık. | 5 |
| `x/1005_perf45_ses.js` | 1005 · Arka plan ses örneklerinde sınırlı, sıralı yükleme/çözme. | 0 |
| `x/1010_kalabalik.js` | 1010 · Kalabalıkta işlemci yükü (V10-A1). Görüntü ve oynanış değişmez; yalnız aynı sonucu veren gereksiz iş kalkar. | 3 |
| `x/1011_toplu_govde.js` | 1011 · Sıradan düşmanı toplu çizme (V10-A3). 760 gövdesi ve 708 dış hattı tür başına birer çizim: 60 düşmanda ~120 yerine tür sayısının iki katı. | 9 |
| `x/1012_sade_sayfa.js` | 1012 · Dövüşte sayfa işi (V10-A2). Hasar sayısı WebGL'de çizilir (99zzz_perf12 drawDn12); 09_ui yine de her vuruşta sayfaya görünmez bir .dn ekleyip siliyordu. | 1 |
| `x/1014_kare_bekcisi.js` | 1014 · Kare bekçisi: oyun hiçbir karede ekran kartını, sayfayı ya da saatini beklemez. | 3 |
| `x/1015_saglik.js` | 1015 · Sağlık: bozulan kareyi oyuncu görmeden düzelten bekçi (V10-HATA). | 7 |
| `x/1017_siluet.js` | 1017 · Siluet gölgesi (V10-GORSEL 1, 2, 5): kahramanın, düşmanın ve patronun kendi gövdesi, silahı ve pelerini en yakın iki ateşten yere yatar; | 15 |
| `x/1018_temas.js` | 1018 · Eşyanın temas gölgesi (V10-GORSEL 5): yerde duran her şeyin (sandık dışında kalan fıçı, kitaplık, heykel, fener ayağı, moloz) dibine yumuşak koyuluk iner; eşya zeminde yüzmez. | 4 |
| `x/1019_on_duvar.js` | 1019 · Ön duvar (V10-GORSEL 13): kameraya yakın duvarın üstü simsiyah bir banttı, çünkü duvarın tepesi bütün ateşlerden yukarıda kalır ve hiç ışık almaz. | 4 |
| `x/1020_tur_malzeme.js` | 1020 · Tür malzemesi (V10-GORSEL 7): düşman gövdesi zeminle aynı kahverengiydi. 760'ın doku karosu zaten neyin ne olduğunu biliyor (kemik, et, demir, deri, kumaş, pul); | 3 |
| `x/1021_bas_isik.js` | 1021 · Her odaya tek baş ışık (V10-GORSEL2 14): odalarda birbirinin aynı 2–9 ateş yanıyordu, her köşe eşit aydınlıktı. Artık odanın bir baş ışığı var, gerisi loş: | 3 |
| `x/1022_malzeme_isik.js` | 1022 · Malzeme farkı (V10-GORSEL2 8): metal, deri, kumaş, ıslak et ateşe aynı cevabı veriyordu, hepsi tek kilden gibiydi. | 3 |
| `x/1023_patron_golge.js` | 1023 · Patronun gölgesi önce gelir (V10-GORSEL2 4): mühürlü mahzende patron doğmadan 1,6 sn boyunca gölgesi karşı duvardan sana doğru uzanıp arenayı kaplar; patron belirince gölge ayağına çekilir. | 9 |
| `x/1024_muhur_sutunu.js` | 1024 · Mühür Sütunu gerçekten sütun: patronu koruyan "kulsutun" eski kutu golem gövdesiyle, neredeyse siyah (#2a2a34) çiziliyordu; ekranda biçimsiz kara leke gibiydi. | 3 |
| `x/1025_patron_sahnesi.js` | 1025 · Patron sahnesi: dövüşte aynı anda tek söz. Öncelik: içinde durduğun tehlike alanı (850) > görev ve faz (142 kuyruğu) > kritik haber (ntc10) > patronun lafı (602). | 5 |
| `x/1026_ses_bekcisi.js` | 1026 · Ses bekçisi: ses motoru oyuncunun ilk dokunuşuyla açılır. Ondan önce istenen ton ve gürültü 'currentTime' hatası yazıyor, hata defterini | 0 |
| `x/1030_deger.js` | 1030 · V10-B1 · Ganimetin değeri: efsanevi ve üstü eşya, düştüğü katın gelirine göre para eder ve sıradan nadirden belirgin güçlü düşer. | 2 |
| `x/1031_patron.js` | 1031 · V10-B5 · Bölüm sonu patronunun dövüş süresi dar aralıkta kalır. | 2 |
| `x/1032_egri.js` | 1032 · V10-B4 · Komşu katlar arasında zorluk sıçramasın. | 1 |
| `x/1033_on_kat2.js` | 1033 · V10-B3 · İkinci bölümün on katı elle: 55, 60 … 100. Planı ve sahneyi 713'ün kalıbına ekler; her katta birinci bölümde olmayan tek bir oyun var. | 33 |
| `x/1034_yonetici.js` | 1034 · Yönetici sınama kahramanları. Yalnız sunucunun yönetici dediği hesapta (kapalı beta, /api/account → isAdmin) görünür; başka hesapta hiçbir şey eklenmez. | 8 |
| `x/1035_gorunum.js` | 1035 · Görünüm: kasaba ve mahzen için beşer ışık dili. 678'in bölge profilini ve yüzeylerin son adımındaki kontrast/pozlama/ikili tonu değiştirir; telefon ve bilgisayarda aynı yol, HUD etkilenmez. | 6 |
| `x/1036_netlik.js` | 1036 · Netlik: göz neye bakacağını bilsin (Emre, 26 Ara: "nesneleri ayırt etmek zor, göz yoruyor"; efektler %60 kısık, cümbüş ancak ileri oyunda). | 5 |
| `x/1036b_isabet.js` | 1036b · İsabet parıltısı ve ayak gölgesi (Emre, 27 Ara: "vurduğumuz yerde hafif efekt çıksın, aldığımız darbede de"). | 4 |
| `x/1050_cihaz_raporu.js` | V10 C1 — opt-in 15 s device report. X632 is the sole sampler; no frame hook, | 9 |
| `x/1070_sefer.js` | D1 · One tutor, real contacts, optional practice. No simulated input or progress. | 3 |
| `x/1071_dinle.js` | D2–4. 738 owns local narration, 965 owns spatial alerts. No remote speech. | 3 |
| `x/1072_dil.js` | D5/6/9/10 · Read the already computed comparison. No preview or equip side effects. | 6 |
| `x/1073_kontrol.js` | Keep the native control nodes, gesture IDs, and pad mappings. | 5 |
| `x/1074_kutsal.js` | 1074 · Kutsal kuşam: Mitik ve İlahi gövde zırhı ile başlık, 36 özgün modelden biriyle görünür (şövalye ve cadı). | 21 |
| `x/1075_alan.js` | 1075 · Sakin alan efekti (Emre, 24 Ara: "her yerde patlama çatlama çok oluyor, %30 saydamlaştır"). | 1 |
| `x/1076_ipucu.js` | 1076 · Üstüne gelince açıklama (Emre, 24 Ara: "mouse'la skill'in üzerinde bir saniye bekleyince ne işe yaradığı gözüksün"). | 12 |
| `x/1077_seckin_duellosu.js` | 1077 · Seçkin düellosu (Emre, 24 Ara: "savaşlar yeterince zorlayıcı ve epik değil; animasyon ve davranış olarak epikleştir"). | 9 |
| `x/1078a_cekirdek.js` | 1078 · Canlı Kuyu, çekirdek. Kuyu ve kale tek bir küçük dünya olarak yaşar; ekoloji, kül, mevsim, ambar, Konsey, kazı ekipleri, grev, inişçiler, dirilenin müritleri, | 4 |
| `x/1078b_ekoloji.js` | 1078b · Ekoloji: düşmanlar tükenen, göçen, birbirini yiyen üç takımdır. Kuyu 25 katmandır (10'ar kat); her katmanda sürü, avcı ve leşçil ayrı sayılır (1 = olağan). | 10 |
| `x/1078c_kale.js` | 1078c · Kalenin nabzı: mevsim, kül, ambar, kül öksürüğü ve kafesçilerin öfkesi. Hepsi birbirini besler. | 11 |
| `x/1078d_konsey.js` | 1078d · Konsey: yedi sandalye, sekiz günde bir oylama, on altı gün süren gerçek kararlar. | 9 |
| `x/1078e_ekip.js` | 1078e · Kazı ekipleri: kendi ekibini kurar, ustasını seçer, indiği en derin yere kadar herhangi bir katmana yollarsın. | 8 |
| `x/1078f_inisci.js` | 1078f · Rakip inişçiler: kuyuya yalnız sen inmiyorsun. Kırk adlı inişçiden on ikisi her an yaşıyor; kendi hızlarıyla iner, yorulunca çıkar, rekor kırar, ölür. Ölenin yerini yenisi alır, adı defterde kalır. | 15 |
| `x/1078g_murit.js` | 1078g · Dirilenin müritleri: ölüp geri dönen tek kişi sensin ve bunu gören insanlar var. Her ölümün kuyunun başına birkaç kişi daha diz çöktürür; onları kalede mumlarıyla görürsün. | 8 |
| `x/1078h_tore.js` | 1078h · Düşman töresi: beş bölümün halkı seni tanır. Nasıl öldürdüğün sayılır; bir alışkanlık baskınlaşınca o bölümün düşmanı buna karşı töre edinir ve on iki gün taşır. | 6 |
| `x/1078i_kesit.js` | 1078i · Kuyunun kesiti: 250 katın tamamı tek canlı maket. Üstte kale (mevsim, kül yığını, mumlar, grev), altta her kat bir oda; her bölümün mimarisi ayrı. | 18 |
| `x/1078j_panel.js` | 1078j · Kuyu Defteri: Canlı Kuyu'nun tek penceresi. Yedi bölüm: Kesit (canlı maket + katman kartı), Konsey, Ekipler, İnişçiler, Kale, Yüzey (1091b), Olaylar. | 20 |
| `x/1078k_icses.js` | 1078k · İç sesler: karakterin içinde altı ses var. Sınıftan değil, oynayışından büyürler: öldürdükçe El, kazandıkça Tartı, birini geride bıraktıkça Utanç, | 11 |
| `x/1078l_esya.js` | 1078l · Eşya biyografisi: silah nerede ilk kan akıttığını, kaç can aldığını, en çok neyi öldürdüğünü ve hangi lordları bitirdiğini taşır; başka bir inişçiden kaldıysa onun adını da. | 2 |
| `x/1079a_ortak.js` | 1079 · Patron bedenleri baştan (öneri 84). 763'ün beş patronu kartındaki kişiye benzemiyordu: hepsi aynı kahverengi kumaş şeritleriydi. | 8 |
| `x/1079b_vorh.js` | 1079b · Mezar Kralı Vorh. Omuzlarının arkasında zincirli mezar taşları taşır: gömdüklerinin ağırlığı. Turkuaz gözlü kurukafa, dişli demir taç, cellat kılıcı. | 7 |
| `x/1079c_ilse.js` | 1079c · Boğulmuş Rahibe Ilse. Yere basmaz; hâlâ suyun içindeymiş gibi süzülür, eteği akıntıya kapılmış, ayağının altında kendi suyu döner. Elinde zincirli buhurdan. | 8 |
| `x/1079d_verdra.js` | 1079d · Kök Ana Verdra. Geyik kafatası giymiş kök yığını: yosunlu dallanan boynuz, kök kaburgaların arasında atan tohum yürek, yere değen pençeler. | 8 |
| `x/1079e_kethra.js` | 1079e · Demirci Ana Kethra. Kendini ocağa çeviren usta: zırhın içi kor, sırtında perçinli kazan ve iki baca, elinde yüzü erimiş örs çekiç. | 10 |
| `x/1079f_aurel.js` | 1079f · Kül Piskoposu Aurel. Katedralin kendisini giyer: sırtında yelpaze gibi açılan org boruları, elinde fener kulesi biçimli asa, kafasında demir kaburgalı uzun başlık. | 9 |
| `x/1080_kanca_goc.js` | KANCA1080 · V8-02 · Kanca göçü, ikinci parti: 13 killEnemy sarmalayıcısı tek 'kill' olayına taşındı. Gövdeler aynıdır. | 1 |
| `x/1081_seckin_dayaniklilik.js` | 1081 · Seçkin dayanıklılığı ve seçkine özel çarpan tavanı (Emre, 24 Ara: "çarpanlara tavan koy ve seçkinleri dayanıklı yap"). | 4 |
| `x/1083_soguk_gece.js` | 1083 · Soğuk gece: Kül Kalesi'nin ikinci renk dili (öneri 86). Süzgeç değildir, ekranın tamamını boyamaz: gölge, ıslak taş ve uzaklık lacivert-turkuaza iner, | 2 |
| `x/1084_nobet.js` | 1084 · Tarama nöbeti: sahneyi baştan sona gezen dönemsel işler (fix16 görünürlük, kale21 yerleşim, 671 malzeme, 674 ısıtma, 678 geç sis) kendi saatleriyle | 0 |
| `x/1086_renk_anayasasi.js` | 1086 · Renk anayasası (docs/plan/sunum_1089.md, karar 2) | 2 |
| `x/1087_kamera_yonetmen.js` | 1087 · Kamera yönetmen (sunum_1089, 7. madde · Emre 24 Ara: "lan hepsini yap bitir"). Kural: kamera nedensiz kıpırdamaz, her çekim tek bilgi verir. | 7 |
| `x/1089_guverte_vitrini.js` | 1089 · Güverte vitrini (Emre, 24 Ara: "şövalye ve cadı dediğin gibi olsun, yakında olacak olanların portresi kalsın"). | 8 |
| `x/1090_evrak.js` | 1090 · Lonca evrakı ve baskı defteri (sunum_1083, 3. ve 5. madde · Emre 24 Ara: "lan hepsini yap bitir"). | 4 |
| `x/1090a_terzi.js` | 1090a · Terzi: kale halkının bedeni baştan (öneri 83). Eski sakin: yüzü iki nokta, eli tahta, giysisi düz kapsül; eşyası kutu ve silindir. | 19 |
| `x/1090b_kadro.js` | 1090b · Kadro: kim ne giyer, elinde ne taşır, nasıl durur. Aynı işten iki kişi aynı kılıkta değildir (renk, saç, boy, kilo, yaş kişiden gelir); aynı işin insanı uzaktan aynı meslekten okunur. | 31 |
| `x/1090c_giydir.js` | 1090c · Giydirme ve duruş. 29'un sakini aynı kalır (program, yol, konuşma, etkileşim); yalnız bedeni 1090a/b'den gelir ve bütün hareketler dirseği, bileği, eşyasıyla yeniden pozlanır. | 9 |
| `x/1090d_esnaf.js` | 1090d · İsimli kale sakinleri: beden, konuşma penceresinde görülen portredeki kişidir (assets/ui/npc-dialog-arc1). Saçı, sakalı, yaşı, başlığı, şalının rengi oradan okundu. | 12 |
| `x/1091_anit.js` | 1091 · Kuyu anıt (sunum_1083, 6. madde). Dünyayı temsil eden tek nesne elle kurulur: well21 (kale21) taşlarını buradan alır. | 14 |
| `x/1091a_ortu.js` | 1091a · Kül örtüsü: kalenin külü (1078c, 0–100) ve gömülen köyler (1091b) kasabanın yüzeyinde görünür. Yukarı bakan her yüz (çatı, tente, varil, duvar başı) lekeler hâlinde kül tutar, | 5 |
| `x/1091b_koyler.js` | 1091b · Yüzeyin bedeli (öneri 10): kuyuyu derinleştirdikçe çevredeki köyler sırayla küle gömülür. Varnholm yandı, Kazan boşaldı; kalan altısı burada. | 15 |
| `x/1092a_et.js` | 1092a · Dikiş (öneri 50): patrondan kopardığın uzuv (860) artık yalnız sekiz vuruşluk silah değildir. Patron ölürse uzvu sarıp yukarı çıkarırsın; Mühürhane'deki masada Morwen onu sana diker. | 13 |
| `x/1092b_govde.js` | 1092b · Dikilen uzvun bedeni. Patronun 760 derisinden kopan kol (860'ın seçtiği üçgenler) kahramanın iskeletine yeniden bağlanır: üst kol, dirsek ve bilek ayrı ayrı kahramanın ölçüsüne oturur, | 13 |
| `x/1092c_masa.js` | 1092c · Morwen'in masası: Mühürhane'nin güney duvarında kayışlı bir masa. Sarılı uzuvların, dikilenlerin ve bedelin göründüğü pencere; iki adımlı onay ve ameliyat perdesi. | 10 |
| `x/1093_ilk_yarim.js` | 1093 · İlk yarım saat: "Önündeki" (sunum evresi). Ana hikâye 12. katta açılır (722); bu ip 1–5. katları ve ilk kale dönüşünü tek çizgide taşır. | 21 |
| `x/1093a_dil.js` | 1093 · Kuyunun dili (öneri 18): Fırtına Cadısı büyüsünü seçmez, cümlesini kurar. "Vurulursam, vuran donar." | 16 |
| `x/1093b_halka.js` | 1093b · Sözün halkası: söylenen cümle, söyleyenin ayağının dibinde kendi harfleriyle bir halka olur, döner ve söner. Bozuk cümlenin harfleri sıradan çıkmıştır. | 3 |
| `x/1093c_panel.js` | 1093c · Dil penceresi: Beceriler'in yanındaki sekme. Cümle büyük yazılır, her kelimesi düğmedir; dokununca altında o yere gelebilecek kelimeler açılır. | 6 |
| `x/1094a_vaka.js` | 1094 · Kaledeki katil (öneri 39): her kayıtta başka kurulan bir soruşturma. Yanlış kişiyi astırabilirsin; oyun bunu söylemez. | 13 |
| `x/1094b_yer.js` | 1094b · Olay yeri ve darağacı. Vaka açılınca kasabanın bir köşesinde üstü örtülü ceset, dört kazık ve ip durur; başında incelenir. | 6 |
| `x/1094c_defter.js` | 1094c · Soruşturma defteri: solda kurban, süre ve bulgular; sağda altı kişi ve söyledikleri. Oyun çelişkiyi işaretlemez, işareti oyuncu koyar. | 6 |
| `x/1095a_iz.js` | 1095 · Zırhın hafızası (öneri 95): her göçük, kesik, delik, is, pas ve kan eşyanın kendisinde kalır; kimin açtığı ve hangi katta açıldığı yazar. | 5 |
| `x/1095b_yuzey.js` | 1095b · İzlerin yüzeyi. Kahramanın deri ağlarının (kg_, yg_) malzemesine tek eklenti: iz listesi gövdenin dinlenme duruşundaki yere göre okunur, bu yüzden her pozda aynı yerde kalır ve doku dikişinde bölünmez. | 6 |
| `x/1095c_pencere.js` | 1095c · Zırhın hafızası penceresi: solda kahramanın kendi bedeni (688 portresi, çevrilebilir), sağda kuşanılan her parçanın izleri ve kimden kaldığı. | 5 |
| `x/1096a_motor.js` | 1096a · Kuyu Başı: Han'ın kart oyunu (öneri 73). Burada yalnız kural var; ekran 1096c, portreler 1096b. | 11 |
| `x/1096b_portre.js` | 1096b · Kart yüzleri. Yaratık oyundaki gerçek modeliyle kurulur, küçük bir hedefe bir kez çizilir ve bellekte tuval olarak kalır; model hemen sökülür. | 6 |
| `x/1096c_masa.js` | 1096c · Kuyu Başı masası: Taverna'daki "Kuyu Başı" sekmesi ve oynayan sakinlerin konuşma kartındaki "Bir el oynayalım" düğmesi buraya açılır. | 19 |
| `x/1097a_ag.js` | 1097a · İlişki ağı (öneri 38): kalenin yetişkinleri arasında dostluk, aşk, borç ve kin. Burada yalnız hesap var; kalede görünen yüzü 1097b, penceresi 1097c. | 10 |
| `x/1097b_yer.js` | 1097b · İlişkiler kalede: evliler aynı eve taşınır ve akşamı birlikte geçirir, iflas eden çadırlara iner, dul kalan akşam anma yerinde durur. | 9 |
| `x/1097c_pencere.js` | 1097c · "Kim kiminle" penceresi: ortada bir sakin, çevresinde oyuncunun bildiği bağları. Bilinmeyen bağ yazılmaz, yalnız sayısı sezdirilir. | 9 |
| `x/1098a_dil.js` | 1098a · Taş Dili (öneri 45): çözülebilir ölü dil. Sözlük yoktur; oyun hiçbir kelimenin anlamını yazmaz, hiçbir tahmini de onaylamaz. | 7 |
| `x/1098b_tas.js` | 1098b · Taş Dili zindanda. Anlam yalnız kullanımdan öğrenilir: | 27 |
| `x/1098c_defter.js` | 1098c · Taş Defteri: görülen her söz, nerede görüldüğüyle durur. Kelimeye dokununca geçtiği bütün yerler yan yana gelir; anlamı oyuncu yazar. | 6 |
| `x/1099a_dava.js` | 1099a · Divan (öneri 35): suç, dava ve hüküm. Yargıçlar uzman değildir: kaledeki yetişkinlerden kurayla çekilen üç kişi. Oyları kanıttan, huylarından ve 1097'deki dostluklarından çıkar. | 3 |
| `x/1099b_divan.js` | 1099b · Divan'ın işleyişi ve kaledeki yüzü. | 14 |
| `x/1099c_pencere.js` | 1099c · Divan'ın penceresi: kanıt, üç yargıç, iki hamle, oy taşları. Yargıcın sanıkla arası yalnız oyuncu biliyorsa yazılır (1097); bilmiyorsa yüzünden okuduğu kadarı. | 12 |
| `x/1100a_yasa.js` | 1100a · Eser bilimi (öneri 31), yasalar. Kuyunun eserleri rastgele değildir ama kuralı yazılı da değildir; her kayıtta kural başkadır ve hepsi aynı kurala uyar. | 2 |
| `x/1100b_eser.js` | 1100b · Eserler: zindanda bulunur, kaledeki deney taşında sınanır, kemere takılıp kuyuda çalışır. | 19 |
| `x/1100c_pencere.js` | 1100c · Deney taşının penceresi. Taş: eser, gerilim, sekiz uyaran. Defter: bütün denemeler tek çizelgede; sütunları oyuncu dizer. Doğru dizilişte lekeler her satırda bir tepe çizer, yanlışta dağılır; oyun söylemez. | 6 |
| `x/1101a_ortak.js` | 1101a · Kaçakçılık (öneri 30), ortağın hesabı. Kimin satacağı zar değildir: kişinin huyundan, geçmişinden, verdiğin paydan, yükün büyüklüğünden ve aranızda geçenden çıkar. | 1 |
| `x/1101b_yol.js` | 1101b · Kaçak yük. Dürüst satışta Konsey beşte birini alır; liman almaz ve o hafta aradığına fazla verir. Yük oraya iki yoldan gider: | 11 |
| `x/1101c_pencere.js` | 1101c · Liman yolu penceresi: solda yük ve limanın aradığı, sağda yol. Ortağın yüzü yazıyla verilir, sayı verilmez. | 8 |
| `x/1102a_celik.js` | 1102a · Gerçek dövme (öneri 51), çelik ve biçim hesabı. Zar yoktur: aynı maden, aynı ısı, aynı çizim hep aynı namluyu verir; oyuncu öğrenir. | 4 |
| `x/1102b_namlu.js` | 1102b · Dövülen namlu: taslak, eşya, desen dokusu, eldeki model, çanta resmi. | 12 |
| `x/1102c_tezgah.js` | 1102c · Dövme tezgâhı. Dört durak: biçim (namlu elle çizilir), ocak (ısı renginden okunur), meneviş (renk koşar, sen çekersin), iş. | 14 |
| `x/1103a_anlati.js` | 1103a · Kapağın çatladığı gece: beş ağız, beş ayrı gece. Yıl 7'de Büyük Kapak çatladı; kalede beş kişi o geceyi anlatır, beşi de ötekini yalanlar. | 10 |
| `x/1103b_gece.js` | 1103b · O gece. Kuyu başı, Yıl 7: kapak, dört mangal, iskele, tahta perde. Aynı yer beş kez kurulur, her seferinde başkasının hatırladığı gibi. | 32 |
| `x/1103c_defter.js` | 1103c · Ölü Defteri, Yıl 7 sayfası. Kuyu başında boş bir levha durur; defter oradan açılır. Beş sütun beş ağızdır, satırlar aynı sorulardır; hiçbir satırda iki cevap aynı çıkmaz. | 6 |
| `x/1104a_akil.js` | 1104a · Han'da bir gece: akıl. Yolu kar kapatmış, içeride on iki kişi var, biri yoldan değil kuyudan gelmiş. | 21 |
| `x/1104b_salon.js` | 1104b · Yol Hanı. Tek salon, ahır ve karlı avlu; on iki kişi kasabanın bedenleriyle ayakta durur, saat ilerledikçe yer değiştirir. | 18 |
| `x/1104c_konus.js` | 1104c · Konuşma, not defteri ve karar. Defter söyleneni yazar, neyin çeliştiğini göstermez; iki notu yan yana koymak oyuncunun işidir. | 10 |
| `x/1105a_iz.js` | 1105a · Kalıcı mahzen. Her kat bir kez kazılır ve öyle kalır: aynı plan, aynı salonlar, gezdiğin yer haritada açık durur. | 6 |
| `x/1105b_kiraci.js` | 1105b · Dönünce bulduğun: iz dekoru tek birleşik ağ (kemik, kırık, devrik sütun, boş sandık), boşalan salonların yeni kiracıları ve yuvaları. | 14 |
| `x/1105c_katlar.js` | 1105c · Kuyu Defteri'nde "Katların": indiğin katların, gezdiğin yer kadar bilinen gerçek planı; kiracılar, kemiklerin, bıraktığın eşya. | 6 |
| `x/1106a_akil.js` | 1106a · Öbür taraf: akıl. On bölüm boyunca kuyunun halkısın; yukarıdan inen zırhlı şey senin kendi kahramanındır, ona Demir derler. | 10 |
| `x/1106b_sahne.js` | 1106b · Öbür taraf: sahne. Oyuncu bir yaratığın bedeninde yürür; inen Demir, oyuncunun kendi kahramanının birebir kopyasıdır (sınıf, zırh, silah). | 34 |
| `x/1106c_son.js` | 1106c · Öbür taraf: sekizinci bölümün konuşması, onuncu bölümün dövüşü, sonuç penceresi, kaledeki maske ve asıl oyunda kalan izi. | 16 |
| `x/1110_a_oyuncu.js` | 1110 · Açılış oyuncuları: assets/kisi/*.glb (MakeHuman CC0 bedenler) + ACCAD yürüyüşleri (CC BY 3.0). | 21 |
| `x/1110_b_gemi.js` | 1110 · Gemi sahnesi: ambar → güverte → kıyı. Kendi THREE.Scene'i, ışıkları ve kaynakları vardır; bitince hepsi atılır. | 14 |
| `x/1110_c_gemisahne.js` | 1110 · Gemi sahnesinin kurgusu. Süreler SURE1110'de; seslendirme gelince her satırın `ses` kimliği kayda bağlanır. | 31 |
| `x/1110_d_sehir.js` | 1110 · Kül Kalesi'nin yeni omurgası: Liman → Şehir Kapısı → Ana Yokuş → Kuyu Meydanı → kuzey tepede Konsey sarayı. | 27 |
| `x/1110_e_liman.js` | 1110 · Liman, senet ve şehre yürüyüş. Kasaba sahnesinin içinde oynar: kesme ve yükleme olmadan oyuna bağlanır. | 63 |
| `x/1110_f_senet.js` | 1110 · Açılış arayüzü (altyazı, başlık, perde) ve iniş senedi | 11 |
| `x/1110_g_akis.js` | 1110 · Akış: karakter seçimi → kasaba perde altında hazırlanır → gemi → liman → senet → yürüyüş → oyun. | 6 |
| `x/1112_kalite.js` | 1112 · Görüntü tek elden: oyuncu 30 ya da 60 FPS seçer, görüntüyü oyun ayarlar. | 17 |
| `x/1113_silah_ocagi2.js` | 1113 · Silah ocağı, ikinci tezgâh: 498'in getirdiği dokuz tür (savaş çekici, mızrak, çifte kılıç, zincirli topuz, uzun asa, çift değnek, | 13 |
| `x/1114_tus_ac_kapa.js` | 1114 · Pencere tuşları. (1) Açan tuş kapatır: M L N'de eksikti; I K C P O U B zaten böyleydi, Esc değişmez. | 1 |
| `x/1115_kale_etiket.js` | 1115 · Kale etiketleri: en çok 2 yazılı ad görünür (en yakınlar), çakışan çiftte uzaktaki gizlenir. | 1 |
| `x/1116_dil_kalinti.js` | 1116 · İngilizce ekranda kalan Türkçe metinler (tools/i18n_audit.py --kapi bunları sıfırda tutar). | 11 |
| `x/1117_doku_butce.js` | 1117 · Eşya modellerinin doku bütçesi. Gezilen her kat yeni modeller getirir; kütüphane (GLBW) hiçbirini | 1 |
| `x/1118_saglam.js` | 1118 · Sağlam kayıt: save() yazamazsa (tarayıcı deposu dolu ya da kapalı, bozuk alan) hata yutuluyor, oyuncu ilerlemesinin gittiğini bilmiyordu. | 2 |
| `x/1119_panel_olayi.js` | 1119 · 'panel' olayı: pencere çizildikten sonra tepki verenler için tek sarmalayıcı. 626 ve 1093–1102'nin on bir ayrı renderPanel halkası buraya bağlandı; | 0 |
| `x/1130a_soy.js` | 1130 · Üç kuşak: kahraman yaşlanır, çırak yetiştirir, kaleyi devreder. Çırak yalnız senin gerçekten yaptığın şeyi öğrenir: iş (oyunda olan) → ders (kalıcı). | 14 |
| `x/1130b_kale.js` | 1130b · Üç kuşak: kaledeki kapı pervazı, çırak, eski kahramanlar, yanında inen çırak ve atalarının katlarda bıraktığı işaret. | 12 |
| `x/1130c_pencere.js` | 1130c · Üç kuşak penceresi: solda çentikli pervaz (soyun gerçek kaydı), sağda sen, çırağın, dersler ve devir. | 10 |
| `x/1131_kul_ortusu.js` | 1131 · Hacimli kül: zindanda yere çöken kül bir madde gibi davranır. Yürüyen, yuvarlanan, vurulan ve düşen her beden onu iter; yarılır, döner, yavaşça geri kapanır. | 10 |
| `x/1132a_gen.js` | 1132 · Ağıl: kuyudan yumurta, soy ve melezleme. Her hayvan iki takım gen taşır; bedeni bu genlerden örülür, gücü bedeninden gelir. | 10 |
| `x/1132b_beden.js` | 1132b · Ağıl: genden beden. Gövde, boyun, baş, bacak, kuyruk ve boynuz kesitlerden örülür, yirmi bir kemiğe yumuşak bağlanır; hayvan başına tek çizim. | 16 |
| `x/1132c_yer.js` | 1132c · Ağıl: kaledeki açık ağıl, katlardaki yuva ve anne, sırttaki yumurta, yanında inen hayvan, heybe ve kaçaklar. | 17 |
| `x/1132d_pencere.js` | 1132d · Ağıl penceresi: solda hayvanlar ve yumurtalar, sağda seçili hayvan. Yalnız gerçekten görülen ya da soy ağacından bilinen yazılır. | 8 |
| `x/1133a_ahit.js` | 1133 · Kansız iniş (öneri 23): kuyunun ağzında kılıcını bağlarsın, elli katı kimseyi öldürmeden inersin. | 4 |
| `x/1133b_eller.js` | 1133b · Eller: kılıç bağlıyken beş tuş başka iş görür. Taş at, uzat, sin, kül serp, söz ver. Patron öldürülmez, dinlenir: her hamlesinden sonra soluklanır, yanında durursan konuşur. | 21 |
| `x/1133c_yer.js` | 1133c · Kuyunun ağzındaki düğüm direği, torba ve ahit penceresi, patronun bedeli, ellinci kattan sonraki son. | 11 |
| `x/1134a_defter.js` | 1134 · Ustalar (öneri 53): kuyuya dağılmış yirmi dört usta. Her biri bir işin adamı, her biri tek bir usul bilir. Usul menüden açılmaz: | 17 |
| `x/1134b_usul.js` | 1134b · Usullerin dövüşteki karşılığı ve ders. Takılı usul ya da o an öğretilen usul çalışır; koşul her gerçekleştiğinde olur(u) sayar. | 9 |
| `x/1134c_beden.js` | 1134c · Ustaların bedeni: 1090 terzisi diker (yüz, el, meslek giysisi). Her ustanın kendi aleti vardır; vuruşu 1090'ın talim pozudur ama dövüşün saatine bağlıdır. | 2 |
| `x/1134d_yer.js` | 1134d · Kattaki usta, geç kalınan ustanın işareti, kaledeki talim yeri ve pencere. | 9 |
| `x/1135a_iskelet.js` | 1135 · Kül Soyu: 18 yaratık ve 9 patron, elle modellenmiş gövdeleriyle (assets/kulsoy1135, üretici tools/blender/oyun). | 12 |
| `x/1135b_canlandirma.js` | 1135b · Canlandırma: yürüyüş, saldırı ve isabet pozu oyunun animRig'inden gelir; burada modelin kendi duruşuna karıştırılır. | 6 |
| `x/1135c_kopma.js` | 1135c · Kopma ve ceset. Ölen gövde kukla gibi düşmez, dağılır: her kemik kendi kütlesiyle bir katı cisimdir, eklemler nokta bağıdır, dönmeleri sınırlıdır. | 12 |
| `x/1135d_yaratiklar.js` | 1135d · On sekiz yaratık. Her diyarın havuzuna üçer tane girer, son altısı Katedral'dedir. Yapay zekâ ve denge oyunun kendi alanlarıdır (ENEMY); gövde gelene kadar temel türün gövdesi durur. | 6 |
| `x/1135e_patronlar.js` | 1135e · Dokuz patron, dokuz Kat Lordu. Her biri kendi katında bekler; hamleleri BOSS havuzundan, kopan kolları 860'ın defterinden gelir. | 10 |
| `x/1136a_defter.js` | 1136a · Yıl 0: Sondaj. Hollis Dede'nin on beş yaşı: su arayan ekibin ip çocuğu. Beş bölüm, dövüş ve ölüm yok. | 7 |
| `x/1136b_sahne.js` | 1136b · Sahne: kuru tarla, delik, üç ayaklı kule, altı kollu çark, ateş, karakol, değirmen. Bir kez boyanır; yalnız çark ve ip döner. | 18 |
| `x/1136c_bolum.js` | 1136c · Beş bölüm. Her bölüm sıralı adımlar: {k başlangıç, t(a,dt) biter mi, h ekran satırı}. Yanlış yapınca ölünmez; zincir atlar, asker gelir, ip kayar ve bölüm uzar. | 24 |
| `x/1136d_tas.js` | 1136d · Kalede: Hollis'in konuşma kartında "Sondaj günü" ve anlatı bitince kuyu yanında altıncı tas. | 4 |
| `x/1140a_defter.js` | 1140a · Gerçek son (öneri 48): hikâye kapanır, kayıt mühürlenir, yeni oyun aynı kalenin otuz yıl sonrasında başlar. | 13 |
| `x/1140b_songun.js` | 1140b · Son gün: veda sözleri, kuyu başındaki son taş, dört akıbetin sahnesi, defterin son sayfası ve mühür. | 10 |
| `x/1140c_otuz.js` | 1140c · Otuz yıl sonra: mirasla açılan yeni oyun. Eski kahramanın heykeli, yadigâr silahı, seçiminin kuyu başındaki izi ve kalenin onu hatırlayışı. | 14 |
| `x/1141a_defter.js` | 1141a · Aşağı Şehir (öneri 7): mahzenin altındaki şehre inilir. Yaratıklar o şehrin tavanını tutan vardiyadır. | 10 |
| `x/1141b_sehir.js` | 1141b · Şehrin kendisi: ip sahanlığı, köprü, çarşı, sokak, iki çıkmaz, duvar meydanı. Bir kez kurulur, taş tek ağ, ışıklar tek ağ. | 10 |
| `x/1141c_sokak.js` | 1141c · Sokak: aynı kişi iki bedenle durur. Silah eldeyken yaratık (gerçek düşman, vurulur ve ölür), inince insan (konuşulur). | 17 |
| `x/1141d_iz.js` | 1141d · Kuyu ağzındaki ip, saymanın penceresi (duvardaki liste, üç karar), Asger'e giden sayfa ve kararın mahzendeki izi. | 10 |
| `x/1142a_defter.js` | 1142a · Sigvald'ın kırk günü (öneri 42): yıl 14, üç kişi. Kimin döneceği baştan belli; nasıl dönemeyecekleri oynanışından çıkar. | 14 |
| `x/1142b_inis.js` | 1142b · İniş. Tek kural: yalnız fenerin aydınlattığı yere vurulur. Feneri Kolbein taşır, nerede duracağını sen söylersin; Brenna yalnız ışıktakine ok atar. | 28 |
| `x/1142c_son.js` | 1142c · Eksilenler, kapı ve dönüş. Kolbein yirmi beşte, Brenna otuzda kalır: nasıl olacağını kaç yara aldıkları, onlarla konuşup konuşmadığın belirler. | 13 |
| `x/1147a_kopma.js` | 1147a · Mob kopması: ölen düşman kendi gövdesinden parçalanır (küp yok, eski kopya kol yok). | 11 |
| `x/1147b_klipler.js` | 1147b · Mob hareket kitaplığı. Satır: 'zaman eklem x,y,z …/zaman …' (zaman yüzde, açı radyanın yüzde biri). Vuruş hep 55'te: oyunun hasar anına eşlenir. | 27 |
| `x/1147c_oynat.js` | 1147c · Mob hareketleri: her türün kendi saldırı takımı, özel hareketi, bekleme tiki ve ölümü var (Emre, 26 Ara: "bütün mobların kendine özgü animasyonları olsun"). | 20 |
| `x/1148_cadi_buyu.js` | 1148 · Fırtına Cadısı'nın tam vücut büyü ve silah hareketleri (Emre, 26 Ara: "her biri epic, çok güçlü hissettirsin"). | 2 |
| `x/1149_darbe_izi.js` | 1149 · Darbe gövdeye işler (Emre, 26 Ara: "kılıç vücudunda izler bırakmalı, büyü vücuduna etki etmeli, parçalar uçmalı, kopmalı"). | 19 |
| `x/1150_dovus_sahnesi.js` | 1150 · Dövüş sahnesi (Emre, 26 Ara: "animasyonların kendini göstermesi lazım, daha belirgin, ne olduğu belli olsun"). | 13 |
| `x/1151_vurus_sesi.js` | 1151 · Gerçekçi vuruş sesleri (Emre, 26 Ara 2026: "aşırı değiştirme, ekleme yap, güçlü olsun, oyuncak olmasın; yeni kesme biçme çarpma sesleri, baya gerçekçi"). | 6 |
| `x/1152_agir_denge.js` | 1152 · Ağır denge (Emre, 26 Ara: "ağır güçlü bir oyun; Path of Exile zorluğu, Dark Souls'a %35 yakın; keyif bozan ani can düşüşü değil, mücadele"). | 14 |
| `x/1154_boss_dovusu.js` | 1154 · Boss dövüşü (Emre, 26 Ara: "gerçekten bir bossla dövüştüğümüzü hissettirmiyor… Dark Souls'taki düşmanlar gibi"). | 18 |
| `x/1155_kuyu_icinde.js` | 1155 · Kuyunun içinde (Emre, 26 Ara: "bir kuyu içerisinde olduğumuzu, iniş yapacağımızı hissettiren, daha ferah") | 9 |
| `x/1155_sessiz_serit.js` | 1155 · Sessiz şerit (Emre, 26 Ara: "savaşta çok fazla panel geliyor… yukarıda ikonografik minimal saydam; üstüne dokununca ne oldukları gözüksün"). | 7 |
| `x/1156_secilir_nesne.js` | 1156 · Seçilir nesne (Emre, 26 Ara: "mahzende obje varlıkları ayırt etmek zor oluyor"). Yakındaki işe yarar nesne ince bir dış çizgi alır; süs eşyası almaz. | 5 |
| `x/1157_patron_kadraj.js` | 1157 · Patron kadrajı (Emre, 26 Ara: "bosslarla savaşırken dinamik kamera, zoom out yap, bossları görebilelim"). | 2 |
