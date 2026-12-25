# Beden Anayasası: anatomi, duruş, kumaş, malzeme ve canlılık

**Durum:** zorunlu standart (Emre, 2026-12-07). Bundan sonra eklenen ya da düzenlenen **her** insan, isimli/prosedürel NPC, düşman, patron ve hayvan bu 6 adımdan geçer. Uygulama işleri: `docs/plan/V6_canli_beden.md`.
**Kısa kural:** hiçbir parça kutu, küp, düz silindir ya da yapıştırılmış kapsül gibi durmaz; her varlık ağırlığı, eklem akışı, kumaş kıvrımı ve canlı duruşu olan bir figürdür. **60 FPS kuralı bunun üstündedir:** detay, bütçeyi aşıyorsa sadeleşir, FPS düşmez.

## Bugünkü durum (neden gerekli)
- Kahraman (`23_hero.js`) kısmen torna (Lathe) ve küre parçalarla kurulu; sınıf duruşu ve nefes `91_rig10.js`'te var.
- Kasaba halkı, ustalar ve düşmanların çoğu `04_rig.js`'teki ortak kutu/silindir parçalardan oluşuyor; kasabada "satranç piyonu" görüntüsü buradan geliyor.
- Kumaş ve zırh çoğunlukla tek renk malzeme; zemin teması ve ayak hizası yok.

## Yönerge (Emre'nin metni, özet ama eksiksiz)
### Adım 1 · Gövde iskeleti ve kütle akışı
- **Omurga ve gövde:** omurga eğrisi esas (hafif S; yorgun ya da savaşçı duruşuna göre öne/arkaya eğim). Göğüs kafesi geniş ve dolgun, bel belirgin dar, kalça oturaklı.
- **Boyun ve kafa:** kafa gövdeye oturtulmuş küp/top değil. Boyun hafif öne eğik, kafa-boyun arasında kas/trapez/kumaş geçişi; kafatası hacmi, kaş kemeri, elmacık/çene hattı, ense eğimi.
- **Kollar:** omuz başı küresel eklem yuvası; üst kol hacimli, dirsekte kırılma payı, ön kol bileğe incelir; el ayalı kütle, parmak/kavrama formu.
- **Bacaklar:** uyluk üstte kalın, dize incelir; diz kapağı boğumu; baldır arka/dışta hacimli, bileğe incelir; ayak topuk ve burunla zemine basar.

### Adım 2 · Ağırlık merkezi, denge, postür
- Kazık gibi cepheden dikilme yok. Ağırlık tek bacakta (kontrapost): kalça eğilir, omurga ters yönde dengeler, omuz hattı eğimli.
- Baş gövdeye kilitli değil, baktığı yöne döner; çene ve göz/maske/kapüşon hattı niyeti gösterir (tetikte, yorgun, temkinli, sert, çökmüş).
- Boşta bile yavaş nefes (göğüs/omuz), hafif ağırlık kayması, ince baş/bilek tepkisi.

### Adım 3 · Giysi, zırh, pelerin, aksesuar katmanları
- İç katman (gömlek, astar) vücuda yakın ve kırışık; orta katman (yelek, tunik, göğüslük, omuzluk, kuşak, kemer) ayrı parçalar ve eklemi kilitlemez; dış katman (pelerin, yırtık etek, şal, askılar) hareket ve rüzgârla ayrı salınır.
- Kemer beli sıkar, toka kayışın üstüne oturur; kın, silah, fener, kese, mühür, zincir **bağlantı noktasından** asılır; havada ya da gövdeye saplı durmaz.

### Adım 4 · Yüzey, ışık, malzeme, yıpranma
- Düz tek renk yok. Kumaş: lif hissi, kıvrım diplerinde koyulaşma. Deri: gözenek, kenar aşınması, mat/yağlı fark. Metal: çizik, kararma, köşe aşınması, pas/kül, yansıma kontrastı. Taş/kemik/organik: oyuk, damar, çatlak, nem/kül birikimi.
- Ayak/pati zemine tam oturur, altında yumuşak temas gölgesi; süzülme ya da gömülme yok.

### Adım 5 · Düşman, patron, hayvan
- Düşman yalnız renk/ölçekle kopyalanmaz; saldırı biçimine uygun beden (ağır: kambur/iri; çevik: eğik/sinsi; menzilli/ritüel: dengeli). Hazırlık, vuruş ve toparlanma pozu net okunur.
- Patronda 20'ye kadar aksesuar (zincir, mühür, kanca, fener, asma kilit, sancak, dişli, şişe, boynuz, pranga, tılsım…) silueti boğmadan, doğru kemiğe ve harekete uyumlu bağlanır.
- Hayvanlarda omurga esnekliği, kürek ve kalça eklemi, çapraz adım fazları, kuyruk/kulak/baş tepkisi.

### Adım 6 · 60 FPS ve uygulama
- Temiz geometri, hafif malzeme/doku, düzenli animasyon. Her yeni ya da iyileştirilen varlıkta 6 adım tek tek kontrol edilir.

## Motorumuzdaki karşılığı (teknik çeviri)
| Yönerge | Bizde nasıl | Bilerek yapmadığımız |
|---|---|---|
| Kütle akışı | Ortak, önbellekli anatomik parçalar: torna (Lathe) profilli gövde (göğüs-bel-kalça), konik uzuv, kafatası+çene+kaş kemerli baş, başparmaklı el, topuklu ayak. Örnek başına yeni geometri yok | Yüksek poligon heykel; her karaktere özel model |
| Kontrapost, bakış, nefes | Rig üstünde kemik açısı ofsetleri + her rig'e ayrı faz; sıfır tahsis; kahramandaki nefes herkese yayılır | Tam IK zinciri; yalnız basit ayak/kalça düzeltmesi |
| Katmanlı giysi | İç katman: köşe rengiyle kırışık/koyulaşma. Orta: ayrı kemer/kuşak/omuzluk parçaları. Dış: pelerin ve etek için 2–3 kemikli yay zinciri, rüzgâr; LOW kalitede sabit | Köşe başına kumaş simülasyonu |
| Aksesuar bağlantısı | Adlı bağlantı noktaları (kemer sol/sağ, sırt, omuz askısı, kalça); denetim aracı askıda/saplı parçayı yakalar | — |
| Malzeme | 4–6 ortak malzeme (kumaş, deri, metal, kemik, taş) + küçük tekrarlayan detay dokusu (V1-09/V1-10 doku hattı); aşınma ve kenar koyulaşması köşe rengiyle | Karaktere özel doku, ağır shader |
| Zemin teması | Ayak hizası + örneklenmiş (instanced) tek temas gölgesi | Gerçek zamanlı ambient occlusion |
| Patron aksesuarı | Aksesuarlar kemik başına tek geometriye birleştirilir; yalnız 3–5 sallanan parça ayrı | 20 ayrı çizim çağrısı |
| Hayvan | Prosedürel yürüyüş döngüsü (adım fazı, omurga dalgası, kürek/kalça) ya da V1-02 köprüsüyle dış klip | — |
| 60 FPS | Uzakta sade beden (LOD); bütçe: aşağıdaki tablo; her iş `tools/perf.py` ve yeni `tools/beden.py` kapısından geçer | — |

**Bütçe (V6-01 ile ölçüldü, 2026-12-07; `python3 tools/beden.py`, ayrıntı `docs/oto/BEDEN.md`):**
Çizim çağrısı fps17 birleştirmesinden sonraki gerçek değerdir. İlk tahmin (kahraman ≤ 14 çç / 6K) ölçümle tutmadı: kahramanın zırh/ekipman GLB'leri tek başına ~51K üçgen. Tavan = bundan sonra aşılamaz; hedef = V6 sonunda.
| Varlık | Ölçülen ort. (çç / üçgen / kutu parça) | Tavan (çç / üçgen) | Hedef | Not |
|---|---|---|---|---|
| Kahraman | 62 / 51K / 3 | 64 / 55K | ≤ 40 çç | ekipman dahil; zırh GLB'leri birleştirilecek (V6-14) |
| Kasaba NPC | 13 / 5,8K / 14,6 | 14 / 6K | kutu parça 0; 25 m üstünde ≤ 2 çç | isimli GLB NPC'ler 20–31K üçgen: uzak LOD şart (V6-15) |
| Sıradan düşman | 2 / 6,2K / 0 | 6 / 11K | ayak kusuru 0 | 760 yontma gövde, dış hat dahil; ekranda 30+ olabilir; `lavahound12` (14K) tek aşan |
| Patron | 2 / 25K / 0 | 6 / 28K | aksesuarlar birleştirilmiş | 760 yontma gövde, dış hat dahil |
| Hayvan | 6,5 / 0,3K / 9,5 | 6 / 1,5K | kutu parça 0 | köpek/at bugün tamamen kutu (V6-12) |

**Tavan değişti (25 Ara 2026, Emre'nin onayıyla):** 760 gövdeleri görünüş için korundu. Düşman 3K → 11K, patron 12K → 28K üçgen; karşılığında çizim çağrısı tavanı 8 → 6 ve 24 → 6 oldu. Telefonda ölçülmedi. Öneri (karar değil): kalabalıkta kare düşerse önce uzaktaki dış hat sadeleşsin, yakın gövde değil. Kahraman, NPC ve hayvan tavanı aynı.

**Kapı:** `python3 tools/beden.py --kapi` tabana (`tools/beden_taban.json`) göre kategori ortalamasında gerileme arar (çç +%8, üçgen +%12, kutu parça +0,6, ayak kusuru). Taban, bilinçli bir iyileştirmeden sonra `--taban` ile yenilenir. Yakın çekim: `--foto [ad…]`, kara siluet: `--foto --siluet`.

## Varlık kontrol listesi (her yeni/düzenlenen varlık için)
- [ ] 1 · Gövde: S omurga, göğüs > bel < kalça; boyun eğik; kafatası/çene/kaş; konik uzuvlar; dirsek ve diz boğumu; el ve topuklu ayak. Kutu/küp/düz silindir yok.
- [ ] 2 · Duruş: tek bacakta ağırlık, eğik kalça/omuz, baş bakışa döner, nefes ve mikro kayma var.
- [ ] 3 · Katmanlar: iç/orta/dış ayrı; dış katman salınır; her aksesuar bağlantı noktasında.
- [ ] 4 · Malzeme: tek renk yüzey yok; malzemeye göre pürüzlülük ve aşınma; ayak zeminde, temas gölgesi var.
- [ ] 5 · Tür: düşmanda arketip beden ve okunur hazırlık/vuruş/toparlanma; patronda aksesuarlar kemikte; hayvanda adım fazı.
- [ ] 6 · Bütçe: `tools/beden.py --kapi` (çizim çağrısı, üçgen, kutu sayısı, ayak teması) ve `tools/perf.py` geçer; `--foto` yakın çekimi bakıldı; LOW kalitede sade.

## Sınıf kimliği: beden değil, eşya (Emre kararı, 2026-12-11)
Sınıflar arası farkı **ağırlıklı olarak eşyadan** al: zırh parçalarının biçimi, malzemesi, süsü, katmanları, silah ve aksesuar. Beden tipi (kas/kilo) yalnız hafif bir taban farkı; asıl iş üstüne giyilende.
- **Taban gövde:** cinsiyet başına ortak, kas/kilo farkı ölçülü (nekromant zayıf, şövalye yapılı yeter; uç değerlere gitme). `tools/blender/mh.py` kas/kilo ızgarası buna yeter.
- **Kimlik eşyada:** her sınıfın yuva parçaları (kg_helm/armor/gloves/boots/belt) kendi dilinde: şövalye plaka + pirinç + tabard; bekçi demir + zincir + turkuaz; nekromant deri korse + kemik + kukuleta. Yeni sınıf = yeni parça seti, aynı gövde boru hattı.
- **Gelecek adım:** parçalar nadirlik/eşya türüne göre çeşitlensin (aynı yuvaya birden çok model ya da renk/süs varyantı); karakter eşya topladıkça görünüşü değişsin (Diablo/PoE yolu).
- **Destek katmanları:** duruş ve yürüyüş (CLS17, 171) silueti tamamlar; beden farkı bunlardan sonra gelir.

## Bekleyen: prosedürel rig mirasını Blender modellerine taşı (Emre notu, 2026-12-11 · yeri sonra kararlaşacak)
Kodla kurulan rig üzerinde yapılan duruş işleri (silah tutuşları, yere basış, sınıf postürleri, dövüş pozları: `DOVUS_POSE.md`, CLS17, 04_rig pozları) Blender GLB'lerine (src/js/x/170_sovalye.js) eksiksiz geçmeli. Görülen sorunlar ve olası nedenler:
- **Baş farklı görünüyor:** GLB yalnız `head` kemiğini izliyor; boyun (`neck_01`) eşlenmemiş, prosedürel başın ölçek/konum ayarları (ör. baş büyütme, baş öne itme) GLB'ye aktarılmıyor.
- **Gövde bükülmesi:** yalnız `pelvis` ve `spine_03` eşli; `spine_01/02` dinlenmede kalıyor → eğilme/kamburda gövde kırık görünebilir (bükülmeyi üç omura dağıt).
- **Tutuşlar:** el grubu GLB avucuna taşınıyor ama parmak kemikleri sabit yumruk; asa/arbalet/yay gibi iki elli tutuşlar ve sol el pozları ayrıca denetlenmeli.
- **Yere basış:** GLB tabanı ilk karedeki ayak yüksekliğine sabit + kalça ofseti; diz bükülmesi/çömelme/süzülmede ayak yerden kopabilir ya da gömülebilir (ayak kemiği ↔ zemin denetimi gerek).
- **Ölçek/oran:** GLB boyu prosedürel boydan ölçekleniyor (×1.08); sınıf oranları (BEDEN_ANAYASA kütle akışı) GLB'de ayrıca doğrulanmalı.
Kontrol: `beden.py --kapi` + yaratma ekranı ve oyunda yan yana (prosedürel ↔ GLB, SET.kg170=false ile) görüntü karşılaştırması.

### Blender kahramanları: sekiz sınıf tamam (2026-12-11)
sovalye, bekci, rahip, cadi, avci, arbalet, rahibe, dansci → `assets/hero/<sınıf>.glb` (32K üçgen, 2048 doku), betikler `tools/blender/<sınıf>.py` (kadın gövde: `mh_build(g='female')`).
Ölçek artık baş kemiğinden: `sc = prosedürel baş yüksekliği / GLB baş yüksekliği × KG170.HK (1.17)`. Eski kutu-boyu ölçeği cadının şapkası yüzünden modeli %30 büyütüyordu.
