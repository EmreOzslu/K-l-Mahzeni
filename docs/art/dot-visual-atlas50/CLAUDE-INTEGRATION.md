# Claude için uygulama notları · Ashbelow 50

**Bu bir görsel üretim arşividir; canlı oyuna otomatik kurulum değildir.** Emre, tüm 50 alanın ImageGen konseptini istedi ve kullanılır yerlerin etiketlenmesini istedi. Bu dosya görsel–kaynak eşleştirmesidir; aşağıdaki yollar 15db748 tabanında varlığı doğrulanan inceleme girişleridir, otomatik değiştirme izni değildir. Görev alınca güncel main ve kilitleri yeniden kontrol et.

## Ortak kurallar

- Önce merkezî ops/ajan-kilitleri ve sonek rezervasyonu. Sadece kendi alanında küçük bağımsız dal aç; Külsoy 1135 gibi aktif modelleri ve mevcut Claude çalışmalarını ezme. Bu arşivdeki görselleri oyun kaynaklarına doğrudan taşımadan önce hedef tüketiciyi ve gerçek kimlikleri doğrula.
- A = ilk tercih; B = sonraki parti; C = kanon doğrulaması bekler. A, test edilmeden yayın izni anlamına gelmez. İlk paket tavsiyesi: 01, 02, 03, 11, 12, 14, 18, 35, 41, 42, 44, 47. Önce 2B statik görsel; daha ağır 3B değişiklikler sonra.
- 50 pafta ana arşivdir. Atlasları hücreden ayır; yanlış sıra/şekil varsa seçili hücreyi tekrar üret veya düzelt. Portreler 256–384 px, ikonlar 64–128 px; yalnız ayrıntı ekranları için yüksek çözünürlük. WebP/KTX2 gerekirse ve mevcut loader destekliyorsa. Orijinal arşivi koru.
- PBR paftaları albedo referansıdır; gerçek seamless albedo, normal, roughness, metalness ve mip/padding ayrıca üretilip doğrulanmalı. VFX paftaları konsept sprite kaynaklarıdır; alpha extraction, doğru premultiply, texture gutter ve zaman sırası test edilmeli. #43 zeminli tehlike örneğidir, hazır alpha maskesi değildir.
- Yalnız görünür panel/kat için iste; lazy loading, geçişte eski atlası bırak, mevcut 744 görsel karar merkezi ve 1117 doku bütçesini koru. Başlangıçta 28 MB arşiv yüklenmesi yasak; bu klasör runtime asset listelerinde kalmamalı. Tek atlas ve material paylaşımı, yeni gölge/ışık/draw artışı yok.
- PC, Android ve iPad emülasyonunda gerçek öncesi/sonrası aynı kamera, aynı seed, aynı gameplay state. GL/JS hata 0, piksel/kompozisyon inceleme, draw/texture/ GPU–CPU bütçesi, HUD erişilebilirlik ve iki dil, gerçek kullanıcı kayıtlarına yazma yok. Fiziksel cihazda ölçülmedikçe 60 FPS garantisi yok.
- Mevcut hasar, loot, beceri/kademe/sınıf kilidi, save ve online davranışları değişmez. Artbook/portre kanon doğrulaması olmayan önerileri oyun gerçekleri gibi kullanma.

## 50 paftanın etiketleri ve bağlanacağı yerler

### 01 · [24 Ustanın portre atlası](images/01-yirmi-dort-usta.webp)
- Etiket: `NPC / PORTRE` · öncelik **A**.
- Kullanım: Usta talim kartı ve defter portresi.
- Kaynak girişleri: `src/js/x/usta1134/1134a_defter.js`, `src/js/x/usta1134/1134d_yer.js`.
- Hazırlık: 6×4 kırp; 24 kanon ID, 256×256 WebP; tam paftayı açılışta yükleme.
- Kabul: Satır sırasını README ile karşılaştır; model silueti ve diyalog değişmez.

### 02 · [Kansız İniş: altı düşman ailesi](images/02-kansiz-alti-aile.webp)
- Etiket: `BESTİYER / KART` · öncelik **A**.
- Kullanım: Kansız İniş ahit ve takas ekranı.
- Kaynak girişleri: `src/js/x/kansiz1133/1133a_ahit.js`, `src/js/x/kansiz1133/1133c_yer.js`.
- Hazırlık: 3×2 kırp; les, kemik, tas, hayal, cuppe, hayvan; 256×384 kart.
- Kabul: MAL takas döngüsü/ahit/party davranışı değişmez.

### 03 · [Mitik ve ilahi eşya inceleme çizimleri](images/03-mitik-ilahi-esya.webp)
- Etiket: `EŞYA / İNCELEME` · öncelik **A**.
- Kullanım: Mitik/ilahi ayrıntı kartı ve koleksiyon.
- Kaynak girişleri: `src/js/x/744_gorsel_ikon.js`, `src/js/x/548_esya_portre.js`, `src/js/cekirdek/01d_gorsel744.js`.
- Hazırlık: 3×2 kırp; gerçek item ID doğrula, 320–512px büyük görünüm; 64–96px ikon ayrı.
- Kabul: Eşya gerçek GLB ile eşleşmeden mevcut ikonu değiştirme; nadirlik aura rengi korunur.

### 04 · [Beş diyarın atmosfer panoramaları](images/04-diyar-panoramalari.webp)
- Etiket: `DİYAR / PANORAMA` · öncelik **A**.
- Kullanım: Diyar seçimi, atlas ve yükleme alternatifleri.
- Kaynak girişleri: `src/js/oynanis/02b_data.js`, `src/js/x/514_mahzen_atlasi.js`, `src/js/x/755_yukleme_metni.js`.
- Hazırlık: 5 yatay şerit; 960× genişlik, mobil 640 türev; yalnız gerektiğinde yükle.
- Kabul: ACTS sırası ve renkleri eşleştir, yeni coğrafya/kat üretme.

### 05 · [Brorest NPC portreleri](images/05-brorest-npc-portreleri.webp)
- Etiket: `NPC / PORTRE` · öncelik **A**.
- Kullanım: Brorest konuşma kartı, lonca/kişiler defteri.
- Kaynak girişleri: `src/js/x/halk1090/1090b_kadro.js`, `src/js/x/233_npc_diyalog.js`, `src/js/x/kart1096/1096b_portre.js`.
- Hazırlık: 4×3 kırp; 12 portre. Her kimliği gerçek KADRO kaydıyla görsel doğrula; 256px.
- Kabul: Portre yüzü/mesleği kanon değilse konsept olarak kalır; NPC 3B modeli değiştirme.

### 06 · [Patron karşılaşma illüstrasyonları](images/06-patron-karsilasma-hikayeleri.webp)
- Etiket: `PATRON / HİKÂYE` · öncelik **A**.
- Kullanım: Patron defteri, karşılaşma öncesi illüstrasyon.
- Kaynak girişleri: `src/js/oynanis/02b_data.js`, `src/js/x/763_portre_patron.js`, `src/js/x/1025_patron_sahnesi.js`, `ops/cloudflare/account/bestiary-portfolio.mjs`.
- Hazırlık: 5 ayrı kompozisyon kırp; king/nun/kok/smith/bishop eşleştir; 768px.
- Kabul: Boss silüeti ve 3B model birebir değil; gerçek modeli koru, görseli anlatı olarak kullan.

### 07 · [Antik Ostrel dünya haritası](images/07-antik-dunya-haritasi.webp)
- Etiket: `ATLAS / HARİTA` · öncelik **B**.
- Kullanım: Wiki atlası ve Haritacı lore paneli.
- Kaynak girişleri: `src/js/x/514_mahzen_atlasi.js`, `src/js/x/854_kartografya.js`, `src/js/x/453_ostrel_kronigi.js`.
- Hazırlık: Harita/medalyonları ayrı kırp; 1024px sanat görseli.
- Kabul: Tasarım coğrafyası navigasyon gerçeği değildir; oyuncu konumu/keşif üretme.

### 08 · [Bestiyer yaratık portreleri](images/08-bestiyer-portreleri.webp)
- Etiket: `BESTİYER / MODEL` · öncelik **A**.
- Kullanım: Bestiyer konsept ve modelleme referansı.
- Kaynak girişleri: `src/js/x/761_portre_yaratik.js`, `src/js/x/762_portre_hayvan.js`, `ops/cloudflare/account/bestiary-portfolio.mjs`.
- Hazırlık: 6 canavar: gravedog,crawler,knight,drowned,treant,golem; gerçek referans render ile yan yana koy.
- Kabul: Külsoy aktif 1135'e dokunma; konseptler gerçek model yerine geçmez.

### 09 · [Şövalye ve Cadı zırh koleksiyonu](images/09-sinif-zirh-koleksiyonu.webp)
- Etiket: `ZIRH / MODEL` · öncelik **A**.
- Kullanım: Demirci koleksiyonu, kuşanma inceleme görseli.
- Kaynak girişleri: `src/js/x/529_ekipman_koleksiyonu.js`, `src/js/x/531_koleksiyon_kusan.js`, `src/js/x/548_esya_portre.js`.
- Hazırlık: 3 Şövalye +3 Cadı kırp; Blender için ön/yan/arka teknik model ayrı; 512px kart.
- Kabul: Mevcut GLB, rig, iki elli kılıç grip ve sınıf kilitleri korunur.

### 10 · [Görev başlangıç ve sonuç sahneleri](images/10-gorev-baslangic-sonuc.webp)
- Etiket: `GÖREV / HİKÂYE` · öncelik **B**.
- Kullanım: Görev başlangıç ve sonuç kartları.
- Kaynak girişleri: `src/js/x/96_rehber.js`, `src/js/x/sondaj1136/1136c_bolum.js`, `src/js/x/61_defter.js`.
- Hazırlık: 2×4 kırp; eşleşen gerçekten mevcut görev olayına bağla; 640–768px.
- Kabul: Spoiler ve uydurma görevlerden kaçın; hakiki olay tetikleyicisi dışında açma.

### 11 · [Silah envanter ikonları](images/11-silah-ikonlari.webp)
- Etiket: `İKON / SİLAH` · öncelik **A**.
- Kullanım: Çanta/tezgâh silah ikonları.
- Kaynak girişleri: `src/js/x/744_gorsel_ikon.js`, `src/js/x/541_esya_ikonlari.js`, `src/js/arayuz/09c_icons.js`.
- Hazırlık: 4×4 hücre; gerçek taban silah kimliğine eşleştir; 96 veya 128px, tek atlas/UV.
- Kabul: Mevcut ikon çözümleyicisi tek otorite; 4 ekran aynı eşya resmi.

### 12 · [Yüzük, kolye ve tılsımlar](images/12-mucevherler.webp)
- Etiket: `İKON / TAKI` · öncelik **A**.
- Kullanım: Yüzük kolye tılsım çanta karşılaştırma.
- Kaynak girişleri: `src/js/x/744_gorsel_ikon.js`, `src/js/oynanis/05_items.js`, `src/js/arayuz/09_ui.js`.
- Hazırlık: 3×4 hücre; 96px, kategorileri doğrula; yüzük/kolye ayrı.
- Kabul: İsim, stat, kalite ve satış fiyatı aynı; yanlış takı kategorisi yok.

### 13 · [Para, cevher ve üretim malzemeleri](images/13-malzeme-ikonlari.webp)
- Etiket: `İKON / MALZEME` · öncelik **A**.
- Kullanım: Cevher, para ve zanaat envanteri.
- Kaynak girişleri: `src/js/oynanis/05_items.js`, `src/js/oynanis/54_craft.js`, `src/js/arayuz/09_ui.js`.
- Hazırlık: 4×4 atlas; 64–96px; her gerçek malzeme anahtarıyla eşleştir.
- Kabul: Para/loot/mat sayılarına dokunma.

### 14 · [Beceri ağacı sembolleri](images/14-beceri-agaci-sembolleri.webp)
- Etiket: `İKON / BECERİ` · öncelik **A**.
- Kullanım: Beceri ağacı ve beceri kartı.
- Kaynak girişleri: `src/js/arayuz/09_ui.js`, `src/js/arayuz/09c_icons.js`, `src/js/oynanis/07b_skills.js`.
- Hazırlık: 4×4 64–96px; mevcut skill ID/TREE node eşleştirme, semboller küçük ekranda okunmalı.
- Kabul: Sınıf, kilit, puan ve tooltip değişmez.

### 15 · [Pasif yetenek gravürleri](images/15-pasif-gravurler.webp)
- Etiket: `İKON / PASİF` · öncelik **A**.
- Kullanım: Gelişim ağacı pasif düğümleri.
- Kaynak girişleri: `src/js/arayuz/09_ui.js`, `src/js/oynanis/02b_data.js`.
- Hazırlık: 4×4 64px; TREE anahtarlarıyla eşleştir, düğüm boyutu aynı.
- Kabul: Pasif puanları/bağlantıları, kilitleri ve hover aynı.

### 16 · [Element büyü kitabı](images/16-buyu-kitabi.webp)
- Etiket: `KİTAP / BÜYÜ` · öncelik **B**.
- Kullanım: Beceri detay folyosu ve wiki lore.
- Kaynak girişleri: `src/js/arayuz/09_ui.js`, `src/js/oynanis/07b_skills.js`.
- Hazırlık: 5 yaprak ayrı 480–640px, element eşleştir; yalnız ayrıntı ekranında.
- Kabul: Büyü formula ve tooltip gerçek değerini kullan.

### 17 · [Eşya ek özellik mikro ikonları](images/17-esya-affix-mikro.webp)
- Etiket: `İKON / AFFİX` · öncelik **A**.
- Kullanım: Eşya ek özellikleri, karşılaştırma küçük ikonları.
- Kaynak girişleri: `src/js/oynanis/05_items.js`, `src/js/oynanis/54_craft.js`, `src/js/arayuz/09_ui.js`.
- Hazırlık: 5×5 48–64px; gerçek affix key listesiyle eşleştir, erişilebilir açıklama.
- Kabul: Hasar, hesap, fiyat, ağırlık hiçbirini değiştirme.

### 18 · [Durum etkisi sembolleri](images/18-durum-etkileri.webp)
- Etiket: `İKON / DURUM` · öncelik **A**.
- Kullanım: Durum etkisi HUD ve tooltip.
- Kaynak girişleri: `src/js/x/268_durum_silueti.js`, `src/js/oynanis/07_combat.js`, `src/js/arayuz/09b_hud.js`.
- Hazırlık: 4×3 64px; gerçek effect enum; renk dışında biçim ayrımı.
- Kabul: Aktif durum için göster, saldırı elementiyle karıştırma; süre/etki aynı.

### 19 · [Ağıl: yumurta ve evcil hayvanlar](images/19-agil-yumurta-evciller.webp)
- Etiket: `AĞIL / KOLEKSİYON` · öncelik **B**.
- Kullanım: Ağıl hayvan kartları ve yumurta kataloğu.
- Kaynak girişleri: `src/js/x/agil1132/1132a_gen.js`, `src/js/x/agil1132/1132d_pencere.js`.
- Hazırlık: 6 çift kırp, mevcut türleri doğrula; 256×384 kart; yeni tür ekleme.
- Kabul: Gen/üreme/ölüm/slot davranışı aynı, öneri türleri ayrı.

### 20 · [Zanaatkâr tarif eskizleri](images/20-zanaat-tarifleri.webp)
- Etiket: `ZANAAT / REHBER` · öncelik **B**.
- Kullanım: Demirci ve üretim tarif açıklaması.
- Kaynak girişleri: `src/js/oynanis/54_craft.js`, `src/js/arayuz/09_ui.js`.
- Hazırlık: 6 sahne kırp, 480px; gerçek tarif varsa ilişkilendir.
- Kabul: Tarif gereksinimi ve ödeme aynı, dekoratif açıklama.

### 21 · [Ostrel tarihi kronikleri](images/21-ostrel-kronikleri.webp)
- Etiket: `LORE / KRONİK` · öncelik **B**.
- Kullanım: Ostrel wiki tarih bölümü ve artbook.
- Kaynak girişleri: `src/js/x/453_ostrel_kronigi.js`, `src/js/x/514_mahzen_atlasi.js`.
- Hazırlık: 4 görsel, 640–768px; doğrulanmış kanonla eşleştir.
- Kabul: İlk bölüm spoiler yok; yeni tarihî olay uydurma.

### 22 · [Eski hükümdar portreleri](images/22-eski-hukumdarlar.webp)
- Etiket: `LORE / PORTRE` · öncelik **C**.
- Kullanım: Eski hükümdar arşivi/kanon doğrulaması sonrası.
- Kaynak girişleri: `src/js/x/453_ostrel_kronigi.js`, `src/js/x/514_mahzen_atlasi.js`.
- Hazırlık: 6 adsız portre, 256–384px; yazar gerçek ad eşleştirmelidir.
- Kabul: Gerçek lore onayı olmadan hükümdar adı veya tarih atama.

### 23 · [Soy ve tarikat armaları](images/23-soy-tarikat-armalari.webp)
- Etiket: `ARMA / LORE` · öncelik **B**.
- Kullanım: Soy ve lonca kartları, törensel bezemeler.
- Kaynak girişleri: `src/js/x/soy1130`, `src/js/x/1090_evrak.js`, `src/js/x/453_ostrel_kronigi.js`.
- Hazırlık: 4×3 128px armalı ikon; gerçek soy/tarikat eşleşmesi.
- Kabul: Aktif Külsoy 1135 ile çakışma; kanon armaları değiştirme.

### 24 · [Kayıp mektuplar ve günlükler](images/24-mektup-gunluk-cizimleri.webp)
- Etiket: `BELGE / HİKÂYE` · öncelik **B**.
- Kullanım: Lonca evrakı ve hatıra sayfaları.
- Kaynak girişleri: `src/js/x/1090_evrak.js`, `src/js/x/hafiza1095`, `src/js/x/453_ostrel_kronigi.js`.
- Hazırlık: 4 sayfa; 768px; dinamik yazı ayrı DOM, yapay okunaksız metin ekleme.
- Kabul: Yerel dil, mühür, spoiler kuralları korunur.

### 25 · [Gizli oda ve keşif eskizleri](images/25-gizli-oda-eskizleri.webp)
- Etiket: `KEŞİF / ESKİZ` · öncelik **B**.
- Kullanım: Keşif defteri ve haritacı bulguları.
- Kaynak girişleri: `src/js/x/kesif950`, `src/js/x/854_kartografya.js`.
- Hazırlık: 6 kesit, 512px; yalnız gerçekten keşfedilmiş mekânla eşleştir.
- Kabul: Yeni oda oluşturma ve gizli oda spoilerı verme.

### 26 · [Haftalık rekabet madalyonları](images/26-haftalik-madalyonlar.webp)
- Etiket: `REKABET / MADALYA` · öncelik **A**.
- Kullanım: Haftalık rekabet ödül kartı.
- Kaynak girişleri: `src/js/x/732_haftalik_yasa.js`, `src/js/x/61_defter.js`.
- Hazırlık: 4×3 ayrı 96–128px madalyon; gerçek başarı kuralı ile eşleştir.
- Kabul: Puan, ödül, deneme sınırı ve sıralama aynı.

### 27 · [Oyuncu seçimlerinin sonuçları](images/27-oyuncu-secim-sonuclari.webp)
- Etiket: `SEÇİM / HİKÂYE` · öncelik **B**.
- Kullanım: Sondaj ve gerçek son seçim sonuç illüstrasyonları.
- Kaynak girişleri: `src/js/x/sondaj1136/1136c_bolum.js`, `src/js/x/son1140/1140a_defter.js`, `src/js/x/son1140/1140b_songun.js`.
- Hazırlık: 3 çift 512–640px, gerçek seçime göre göster.
- Kabul: Sonuç kayıtlarını ve dört son akışını değiştirme; spoiler yok.

### 28 · [Kül Kuyusu kronolojisi](images/28-kul-kuyusu-kronolojisi.webp)
- Etiket: `KUYU / KRONOLOJİ` · öncelik **B**.
- Kullanım: Kuyunun tarihi, Hollis Sondaj defteri.
- Kaynak girişleri: `src/js/x/sondaj1136/1136a_defter.js`, `src/js/x/kale961/961_kuyu_basi.js`, `src/js/x/453_ostrel_kronigi.js`.
- Hazırlık: 4 aynı bakış sahnesi, 768px; kanon dönemi ve kuyu tasarımına göre.
- Kabul: Sekiz payanda ve taş halka korunur; mevcut 3B kuyuyu değiştirme.

### 29 · [Kayıp kalıntı koleksiyonu](images/29-kayip-kalinti-koleksiyonu.webp)
- Etiket: `KOLEKSİYON / KALINTI` · öncelik **B**.
- Kullanım: Kayıp eşya ve artbook arşivi.
- Kaynak girişleri: `src/js/x/1090_evrak.js`, `src/js/x/514_mahzen_atlasi.js`, `src/js/x/600_kadim_ganimet.js`.
- Hazırlık: 4×3 128px; isim ve item key gerçekse kullan.
- Kabul: Yeni drop veya koleksiyon mekaniği ekleme, loot dengesine dokunma.

### 30 · [Sınıfa özel hatıra gravürleri](images/30-sinif-hatira-gravurleri.webp)
- Etiket: `BAŞARI / GRAVÜR` · öncelik **B**.
- Kullanım: Sınıfa özel sefer sona erme hatırası.
- Kaynak girişleri: `src/js/x/son1140/1140a_defter.js`, `src/js/x/son1140/1140b_songun.js`, `src/js/x/61_defter.js`.
- Hazırlık: 2 ayrı tam portre 640px; metin ayrı DOM.
- Kabul: Son ekran ve kayıt mühürleme değişmez.

### 31 · [Taş duvar doku paftası](images/31-tas-duvar-dokulari.webp)
- Etiket: `PBR / DUVAR` · öncelik **A**.
- Kullanım: Diyar duvar materyali referansı.
- Kaynak girişleri: `src/js/dunya/30_tex.js`, `src/js/dunya/99zzz_tex13.js`, `src/js/dunya/22_assets.js`.
- Hazırlık: 3×2 kırp, gerçek seamless/padding ve albedo-normal-roughness üret; 512px tile.
- Kabul: Tüm 6 tile'ı yükleme; diyar başına gereken, aynı ışık/draw ve mip testi.

### 32 · [Mahzen zemin mozaikleri](images/32-zemin-mozaikleri.webp)
- Etiket: `PBR / ZEMİN` · öncelik **A**.
- Kullanım: Diyar zemin kaplaması ve mozaik.
- Kaynak girişleri: `src/js/dunya/30_tex.js`, `src/js/dunya/99zzz_tex13.js`, `src/js/dunya/24_layouts.js`.
- Hazırlık: 3×2 crop, orthogonal albedo ve seam test, 512px tile.
- Kabul: Yürüme/collision/pathfinding ve tehlike okunurluğu değişmez.

### 33 · [Metal yüzey dokuları](images/33-metal-yuzeyleri.webp)
- Etiket: `PBR / METAL` · öncelik **B**.
- Kullanım: Zırh ve prop için metal materyal swatch.
- Kaynak girişleri: `src/js/dunya/99zzz_tex12.js`, `src/js/gorsel/04c_glb.js`, `src/js/x/1117_doku_butce.js`.
- Hazırlık: 4×3 crop; 256–512px atlas; linear metalness/roughness ayrı, normal map gerek.
- Kabul: Doku bileşenlerini paylaş, mip/aniso bütçesi ve GLB görünümü A/B.

### 34 · [Pelerin, deri ve kumaş dokuları](images/34-kumas-deri-dokulari.webp)
- Etiket: `PBR / KUMAŞ` · öncelik **B**.
- Kullanım: Pelerin ve terzi materyal referansı.
- Kaynak girişleri: `src/js/x/538_alt_takim_dokular.js`, `src/js/x/halk1090/1090a_terzi.js`, `src/js/x/1117_doku_butce.js`.
- Hazırlık: 4×3 albedo tile, 256–512px; normal/roughness kalibre, düzgün UV.
- Kabul: Fold/shadow baked görüntüler doğrudan texture olmaz; rig/fizik aynı.

### 35 · [Gotik vitray tasarımları](images/35-gotik-vitray.webp)
- Etiket: `DEKOR / VİTRAY` · öncelik **A**.
- Kullanım: Katedral ve kale vitrayı, ışık maskesi.
- Kaynak girişleri: `src/js/x/kale961/964_vitray_gunlugu.js`, `src/js/dunya/99f_light10.js`.
- Hazırlık: 6 pencere crop, 256–512px; opacity/emissive ayrı; tek material atlas.
- Kabul: Aktif ajan kilidini kontrol et; yeni ışık ekleme, sabit ışık ve GL test.

### 36 · [Heykel ve anıt rölyefleri](images/36-heykel-rolef.webp)
- Etiket: `PBR / RÖLYEF` · öncelik **B**.
- Kullanım: Heykel ve kutsal anıt sculpt referansı.
- Kaynak girişleri: `src/js/dunya/41_props.js`, `src/js/dunya/22_assets.js`.
- Hazırlık: 6 relief crop, gerçek bake normal/height; 256–512px.
- Kabul: Kolay LOD ve geometri bütçesi, boyut/collider aynı.

### 37 · [Kül, nem, yosun ve is maskeleri](images/37-decal-kul-nem-yosun.webp)
- Etiket: `DECAL / MASKE` · öncelik **A**.
- Kullanım: Kül, is ve nem çevre decal atlası.
- Kaynak girişleri: `src/js/veri/03b_vfxtex.js`, `src/js/gorsel/99zzz_fx13.js`, `src/js/dunya/41_props.js`.
- Hazırlık: 4×4 alpha/luma extraction; 512–1024px atlas, padding/mips/threshold.
- Kabul: Siyah alanda halo ve kenar bleed olmasın; ek draw sayısı bütçeli.

### 38 · [Kapı, kemer ve mühür oymaları](images/38-kapi-kemer-muhur.webp)
- Etiket: `DEKOR / GEÇİT` · öncelik **B**.
- Kullanım: Kapı, kemer ve mühür taşı model referansı.
- Kaynak girişleri: `src/js/dunya/41_props.js`, `src/js/dunya/24_layouts.js`, `src/js/dunya/22_assets.js`.
- Hazırlık: 6 ortho panel, parçalı UV/texture atlas; Blender blockout ve LOD.
- Kabul: Kapı açıklığı, hitbox ve navigasyon değişmez; shader sayısı artmaz.

### 39 · [Kasaba tabela ve flamaları](images/39-kasaba-tabela-flama.webp)
- Etiket: `DEKOR / TABELA` · öncelik **B**.
- Kullanım: Kale dükkânı ve lonca tabelaları.
- Kaynak girişleri: `src/js/x/halk1090/1090d_esnaf.js`, `src/js/dunya/98_town10.js`.
- Hazırlık: 4×3 128–256px atlas, kavram odaklı; yazı ayrı yerel dilde.
- Kabul: Esnaf etkileşim alanı aynı; yeni mesh/texture gereksiz değil.

### 40 · [Sunak, mezar ve tabut bezemeleri](images/40-sunak-mezar-tabut-bezeme.webp)
- Etiket: `DEKOR / BEZEME` · öncelik **B**.
- Kullanım: Sunak, tabut, mezar props model rehberi.
- Kaynak girişleri: `src/js/dunya/41_props.js`, `src/js/x/910_rituel.js`.
- Hazırlık: 6 obje referansı, bake/LOD, 256px ayrı kaplama.
- Kabul: Collision ve görev tetikleyicisi, nav ve gölgeler aynı.

### 41 · [Element VFX sprite atlası](images/41-element-vfx-sprite-atlasi.webp)
- Etiket: `VFX / SPRITE` · öncelik **A**.
- Kullanım: Element parçacık animasyonları.
- Kaynak girişleri: `src/js/veri/03b_vfxtex.js`, `src/js/gorsel/07e_vfx.js`, `src/js/gorsel/99zzz_fx13.js`.
- Hazırlık: 4×4 satır başına animasyon; 512–1024px additive atlas, premultiply ve gutter; tek texture.
- Kabul: Eski efekt bağları ve vuruş zamanı aynı; GL0/JS0, şeffaf draw/mip bütçesi.

### 42 · [Mitik ve ilahi aura maskeleri](images/42-mitik-ilahi-aura-maskeleri.webp)
- Etiket: `VFX / AURA` · öncelik **A**.
- Kullanım: Mitik ve ilahi aura animasyon kaynakları.
- Kaynak girişleri: `src/js/gorsel/07e_vfx.js`, `src/js/x/273_esya_imzasi.js`, `src/js/x/744_gorsel_ikon.js`.
- Hazırlık: 3×4 atlas: 6 mitik, 6 ilahi; siyahı maskele, 128–256px hücre; tek emitter.
- Kabul: Mitik yeşilimsi, ilahi beyaz/kırmızı uç; auralar sadece doğru rarity ve kalite katmanı.

### 43 · [Patron tehlike işaretleri](images/43-boss-tehlike-isaretleri.webp)
- Etiket: `VFX / TEHLİKE` · öncelik **A**.
- Kullanım: Patron saldırı şekillerinin sanat referansı.
- Kaynak girişleri: `src/js/x/217_tehlike_isareti.js`, `src/js/oynanis/07_combat.js`, `src/js/oynanis/57_bossroom.js`.
- Hazırlık: 4×3 örnekler zeminli: yeniden temiz alfa/grafik maskesi hazırla; şekil+renk ayrı okunur.
- Kabul: Gerçek tehlike hitbox/timer sınırı, ağ verisi birebir; direkt görseli taban kaplama yapma.

### 44 · [Darbe ve kıvılcım parçacıkları](images/44-darbe-kivilcim-atlasi.webp)
- Etiket: `VFX / DARBE` · öncelik **A**.
- Kullanım: Darbe ve metal kıvılcım sprite atlası.
- Kaynak girişleri: `src/js/veri/03b_vfxtex.js`, `src/js/gorsel/07e_vfx.js`, `src/js/gorsel/99zzz_fx13.js`.
- Hazırlık: 4×4 atlas additive; 128px hücre, 512px–1024px atlas; eski emitter'ı yeniden kullan.
- Kabul: Hit-stop ve hasar senkronu, parçacık sayısı ve draw çağrıları artmaz.

### 45 · [Sezon ana sanat görselleri](images/45-sezon-ana-gorselleri.webp)
- Etiket: `SEZON / KEYART` · öncelik **A**.
- Kullanım: Sezon seçim ve banner görseli.
- Kaynak girişleri: `src/js/veri/49z_s1img.js`, `src/js/arayuz/73_front.js`, `assets/season`.
- Hazırlık: 3 panoyu ayır; mevcut Sezon 1 ilk, diğerleri konsept; 1280/768px WebP.
- Kabul: Mevcut logo/cinzel ve sezon kilitleri korunur, her açılışta üçü de yüklenmez.

### 46 · [Ana menü diyar fonları](images/46-ana-menu-fonlari.webp)
- Etiket: `MENÜ / FON` · öncelik **A**.
- Kullanım: Menü statik fallback / diyar kartı.
- Kaynak girişleri: `src/js/x/698_canli_menu.js`, `src/js/x/996_vitrin.js`, `src/js/arayuz/73_front.js`.
- Hazırlık: 5 yatay fonu ayrı optimize; 960px 120–180KB kaliteye göre; preload yalnız seçili.
- Kabul: Canlı 3B menüyü ezme, statik düşük kalite/reduced-motion fallback; kaydırma ve giriş hızlı.

### 47 · [Karakter oluşturma illüstrasyonları](images/47-karakter-olusturma.webp)
- Etiket: `SINIF / GİRİŞ` · öncelik **A**.
- Kullanım: Karakter oluşturma sınıf sanat kartı.
- Kaynak girişleri: `src/js/x/174_secim_resim.js`, `src/js/arayuz/73_front.js`.
- Hazırlık: 2 portre, 512–768px, mobil ayrı crop; doğru sınıf ID.
- Kabul: Şövalye/Cadı ve kilitli sınıflar aynı; seçim formu, erişim ve kayıt kontrolü değişmez.

### 48 · [Resimli yeni oyuncu rehberi](images/48-resimli-yeni-oyuncu-rehberi.webp)
- Etiket: `REHBER / İLK DAKİKA` · öncelik **A**.
- Kullanım: Thyra'nın mevcut öğretici aşamaları.
- Kaynak girişleri: `src/js/x/96_rehber.js`, `src/js/x/1070_sefer.js`, `src/js/x/755_yukleme_metni.js`.
- Hazırlık: 6 kart 320–480px; gerçek öğretici adımlarına göre, tek kart yükle.
- Kabul: Kontrol kilitleme/otomatik input yok; Türkçe/İngilizce ve dokunma test.

### 49 · [Yükleme hikâye illüstrasyonları](images/49-yukleme-hikaye-illust.webp)
- Etiket: `YÜKLEME / LORE` · öncelik **A**.
- Kullanım: Kat geçişinde spoiler içermeyen hikâye illüstrasyonu.
- Kaynak girişleri: `src/js/x/755_yukleme_metni.js`, `src/js/x/810_inis.js`, `src/js/x/754_akici_yukleme.js`.
- Hazırlık: 6 ayrı 768px, 100–170KB yaklaşık; tek görsel, geçiş boyunca yükle, sonra bırak.
- Kabul: Önceki tek istek, loading hazır gate, reduced-motion ve fade korunur; gecikme artmaz.

### 50 · [Koleksiyon nadirlik çerçeveleri](images/50-koleksiyon-nadirlik-cerceveleri.webp)
- Etiket: `UI / ÇERÇEVE` · öncelik **A**.
- Kullanım: Koleksiyon nadirlik çerçeveleri.
- Kaynak girişleri: `src/js/x/529_ekipman_koleksiyonu.js`, `src/js/x/1090_evrak.js`, `src/js/arayuz/09_ui.js`.
- Hazırlık: 5 çerçeveyi temiz alpha ile ayır; nine-slice kenarlar, 128–256px; siyah içi şeffaflaştır.
- Kabul: Nadirlik sırası, kontrast ve dokunma erişilebilirliği aynı; görüntü UI üstüne taşmaz.

