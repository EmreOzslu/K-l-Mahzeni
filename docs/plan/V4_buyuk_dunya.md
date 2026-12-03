# V4 · Büyük Dünya (dünya, içerik, birlikte oynama)

**Neden dördüncü:** Görsel (V1), derinlik (V2) ve arayüz (V3) oturunca oyunu büyüten şey dünya ve insanlardır: kesintisiz büyük dünya, olaylar, birlikte oynama, topluluk. Burası en riskli paket: online ve altyapı içerir, gerçek ağda ve iki cihazda denenmedi.

**Kapı:** Online maddeleri iki gerçek cihazda sınanmadan "bitti" yazılmaz. `firestore.rules` değişiklikleri ayrı commit'te ve kural testiyle (V5-14). Büyük dünya maddeleri V1-01 ölçümünden sonra.

**Paralellik:** Dünya hattı {01→02→03} tek oturum · olaylar {04, 05, 07, 08, 09, 12} ayrı modüller, paralel · içerik {10, 11} · sosyal hat {13→14→15, 16, 17} tek oturum (aynı ağ/hesap katmanı) · {18, 19} ağ · {20} en son.

**Boy:** S ≈ bir modül, birkaç saat · M ≈ yarım gün · L ≈ 1–2 gün · XL ≈ birçok oturum.

| Kod | Madde | Kabul ölçütü | Alan | Boy | Bağ | Kaynak |
|---|---|---|---|---|---|---|
| V4-01 | **Parça akışlı açık dünya:** 64×64 parça, kesintisiz büyük dünya | Dünyada yürürken yükleme takılması yok, bellek tavanlı | `25_world.js`, `99t_world10.js` | XL | V1-01 | D59 |
| V4-02 | **Dünya haritası:** gerçek konum, sis keşfi | Harita sahneyle birebir, geziliyor | `09b_hud.js`, `99y_nav11.js` | L | V4-01 | D59 |
| V4-03 | **Zamanlı dünya patronu:** 2 saatte bir, geri sayım, harita işareti | Parti birlikte yener, ödül tablosu | `25_world.js`, `57_bossroom.js` | XL | V4-01 | G19 |
| V4-04 | **Kül Seli olayı:** belirli saatte diyar kızıl kül fırtınasına girer, özel para | Tek renk tonu + mevcut partikül havuzu, FPS kapısı geçer | `50_season.js`, `99zzz_end12.js` | L | — | G6 |
| V4-05 | **Rastgele dünya olayı ve gizli mini zindan:** ateş yağmuru, beliren patron, haritada soru işareti | Olay bildirimi + sayaç, ödül | `99zzz_content12.js` | M | — | I58, I59 |
| V4-06 | **Kale ele geçirme:** düşman kalesi temizlenince köy NPC'si ve kalıcı portal | Temizleme sonrası kalıcı değişiklik | `25_world.js`, `98_town10.js` | L | V4-01 | G13 |
| V4-07 | **Yol kampı tüccarları:** zindan arasında tamir ve satış | Kasabaya dönmeden satış | `99t_world10.js` | M | — | G20 |
| V4-08 | **Lilith sunakları:** haritaya gizli heykeller, bulununca hesap geneli küçük stat | `seeded()` ile deterministik | `99zzz_content12.js` | M | — | G11 |
| V4-09 | **Şöhret (Renown):** diyar başına keşif ve sunak puanı, eşiklerde kalıcı ödül | Bestiyer panelinde | `99zzz_di15f.js` | M | — | G12 |
| V4-10 | **Beş yeni biyom kimliği:** her biyoma 1 özel mekanik ve düşman | Her biyom farklı oynanır | `75_biomes.js`, `24b_regions.js` | XL | V1-12 | PLAN, Paket 2 sonrası |
| V4-11 | **Hikâye perdeleri 5–8:** yeni perde, sinematik, görev zinciri | Her perdede 1 sinematik + 3 görev | `40_wave4.js`, `42_vo.js` | L | — | hikâye |
| V4-12 | **Ritüel sunağı ve yarık eli:** düşman dalgasını yenince haraç; yarıktan el toplama | Haraçla ödül dükkânı; düşman havuzu tavanlı | `99zzz_content12.js` | M | — | G31, G30 |
| V4-13 | **Arkadaş listesi ve çevrimiçi göstergesi** | Liste ve durum | `72_account.js`, `12c_party.js` | M | V5-14 | I70 |
| V4-14 | **Sohbet kanalları:** dünya, parti, yakın | Üç kanal, taşkınlık sınırı | `12b_room.js`, `99h_ntf10.js` | M | V4-13 | I72 |
| V4-15 | **Güvenli takas penceresi** | İki taraf onayı, kopyalama/çift teslim yok | `12_net.js`, `05_items.js` | L | V4-13 | I73 |
| V4-16 | **Mahzen Birliği (klan):** ortak depo, haftalık hedef, üye listesi | Firestore kurallı, sınırlı yetki | `72_account.js`, kurallar | XL | V4-13, V5-14 | I71 |
| V4-17 | **Liderlik tablosu:** kat, hız, hasar (sezonluk) | `52_sefer` ile tek tablo | `52_sefer.js`, `50_season.js` | M | — | I74 |
| V4-18 | **Ayağa kaldırma ve ortak şalter olayı** | Düşen arkadaş birkaç sn basılı tutarak kalkar | `12_net.js`, `99r_coop10.js` | M | — | I78, I79 |
| V4-19 | **Kişisel ganimet ve parti bonusu:** her oyuncuya ayrı üretim; ek oyuncu başına bonus | Ganimet kavgası yok | `12_net.js` | M | — | C44, I75 |
| V4-20 | **Üs baskını:** sur canı Firestore'da, sahibi çevrimdışıyken muhafız savunması | Uçtan uca baskın, kural doğrulaması | `99zzz_base11.js`, kurallar | XL | V5-14, V5-02 | D57 |
