# Fiziksel dövüş, parçalanma ve sınıf postürü · fikir kaydı

**Durum: BEKLİYOR.** (3 Aralık: §2 sınıf postürünün bir kısmı R2 `89db983` ile yapıldı: asa/değnek/yay/arbalet duruşları, rahip kitabı, 2H'de kalkan gizleme. §1 parçalanma ve saplı oklar başlanmadı.) Bu iş, `docs/PLAN.md` içindeki 🔴 KIRMIZI FPS işi (Chrome'da 15 FPS'e kadar düşüş) bitmeden başlamaz. Bu bölüm çok sayıda yeni mesh, kalıcı kan izi, havuzlu parçalar ve her karede çalışan animasyon içeriyor; FPS kapısı geçmeden eklenmez.

**Doğrulanmamış varsayım:** Girişteki "mevcut altyapı 60 FPS'i bozmadan kaldırır" iddiası henüz ölçülmedi. Mevcut sistem, düşüş yaşanan sistemin parçası olabilir.

**Kaynak modüller (var olduğu kontrol edildi):** `91_rig10`, `94_grip10`, `99zzz_body12` (rig, tutuş, vücut); `62_impact`, `85_feel`, `99zzz_v12`, `99zzz_fx13` (vuruş hissi, efekt).

## FPS risk özeti

| Madde | Risk | Neden |
|---|---|---|
| Parçalanma havuzu (32 parça) | orta | Her parça için sekme ve yerçekimi hesabı, kare başına |
| Kalıcı kan/kopmuş uzuv izleri (24–32) | orta–yüksek | Sahnede kalıcı mesh/decal birikimi; draw call artışı |
| Saplı ok (28) | düşük–orta | Kemik grubuna bağlı; düşman hareketiyle her karede güncelleme |
| Kafa uçurma, ikiye yarma | orta | Gövde ayırma, ek mesh ve animasyon |
| Zehir erimesi, kömürleşme, buz parçalanması | orta | Ölçek ve materyal değişimi; materyaller önbellekten gelmeli |
| Sınıf postürü (`99zzz_pose14`) | yüksek | Her karede ek kemik hesabı ve sarmalama; yalnız aktif karakterde çalışmalı |
| Yıldırım spazmı, duman | düşük | Kısa süreli, havuzlu efekt |
| Oyuncu ve AI tepki animasyonları | düşük | Mantık; kare maliyeti düşük |

**Kural:** Her madde ayrı açılır, FPS kapısı (`tools/perf.py`) ve gerçek cihaz ölçümü geçmeden birleştirilmez. Kalıcı izler ve parçalar kalite kademesine bağlanır (LOW'da kapalı ya da sınırlı).

## 1. Fiziksel dövüş, hasar ve parçalanma (20 varyasyon)

1. **Kılıç / Balta ile İkiye Yarma (Bisection):** Ağır veya kritik kesici darbeyle ölen düşmanın üst gövdesi alt gövdeden ayrılır; üst parça 15–20° yana kayıp yuvarlanır, alt parça bir an dikilip yere çöker.
2. **Kol ve Bacak Kopması (Dismemberment):** Kritik veya yüksek hasarlı kesiklerde bir uzuv havuzlanmış 3D parça olarak fırlar, zeminde 1–2 kez sekip kan izi bırakarak durur.
3. **Kafa Uçurma (Decapitation):** Bitirici kritik vuruşta kafa gövdeden ayrılıp darbe yönünde yuvarlanır; gövde kısa bir kan fışkırmasıyla arkaya devrilir.
4. **Ok ve Arbalet Saplanması (Stuck Projectiles):** Mermi yok olmaz; düşmanın gövde veya omuz kemiğine bağlanır, düşman yürürken ve ölünce onunla birlikte hareket eder.
5. **Ağır Gürz / Çekiç ile Geri Savurma ve Sekme:** Ezici vuruş düşmanı havalandırıp geriye fırlatır; zemine çarpınca toz kaldırarak bir kez seker.
6. **Duvara Çarpma (Wall-Splat):** Savrulan düşman duvara ya da sütuna çarparsa ekstra tok ses, taş tozu ve kısa sersemleme tetiklenir.
7. **Mızrakla Şişleme ve İtme (Impale):** Saplama düşmanı geriye sürükler; ölümcül vuruşta düşman mızrak ucunda kısa bir an savrulup düşer.
8. **Çift Orakla Çapraz Biçme (Ayna Dansçısı):** Hızlı ardışık kesiklerde düşman üzerinde X biçiminde kan/cam parlaması ve çoklu küçük parça sıçraması oluşur.
9. **Ateşle Kömürleştirme (Char & Ash):** Ateşle ölen düşman koyu kömür tonuna bürünür, yüzeyinde sönmekte olan kor çatlakları belirir ve küle dağılır.
10. **Buzla Paramparça Etme (Shatter):** Donmuş düşman yere düşmek yerine 6–8 yarı saydam buz/kemik parçasına bölünüp saçılır.
11. **Yıldırımla Kavurma ve Spazm:** Yıldırım darbesinde düşman 120 ms titrer, hafif duman çıkarır, ardından yığılır.
12. **Kan Büyüsüyle İçten Patlatma:** Kan Rahibi'nin patlamalarında düşman koyu kırmızı sis ve küçük kemik/et parçalarına ayrılır.
13. **Zehir / Çürüme ile Erime:** Zehirle ölen düşman Y ekseninde hızla büzülüp koyu yeşil-siyah bir çürüme birikintisine çöker.
14. **Materyale Göre Darbe Tepkisi:** Zırhlı/taş düşmanda parlak kıvılcım ve çınlama; etli düşmanda koyu kan spreyi ve tok et sesi; iskelette kemik kıymığı ve çatırtı.
15. **Mikro Vuruş Direnci (Hit-Drag):** Darbe anında (25–45 ms) silah animasyonu milisaniyelik ağırlaşır; "havayı değil eti kesme" hissi verir.
16. **Oyuncunun Hasar Alma Tepkisi:** Hafif darbede omuz/baş darbenin tersine irkilir; ağır darbede gövde bükülür, zırhtan kıvılcım veya kan sıçrar, kısa bir denge adımı atılır.
17. **Düşman Acı ve Sendeleme:** Ağır darbe yiyen düşmanın saldırısı kesilir, gövde geriye yaslanır ve 0,3 sn sendeleyerek toparlanır.
18. **Düşman Can Kaybı Paniği:** Canı %25'in altına inen veya ağır darbe yiyen küçük düşmanlar kısa süreliğine geri adım atıp mesafe açmaya çalışır.
19. **Zemin Çatlağı ve Taş Sıçraması:** Ağır balta, çekiç veya sıçrama darbelerinde vuruş noktasından taş ve toprak parçaları fırlayıp seker.
20. **Kalıcı Savaş Alanı İzi (Havuzlu):** Kan gölleri, kopmuş uzuvlar ve saplı oklar son 24–32 parça kadar sahnede kalır; savaş sonunda odada gerçek bir çarpışma izi görünür.

## 2. Sınıf bazlı postür, silah tutuşu ve davranış

- **Okçu (Avcı):** Havada düz duran "yarım D" yok. Sol el yayı 25–35° çapraz ve öne uzatır; sağ el kirişi çene hizasına kadar gerer, gövde hafifçe yan döner. Bırakışta yay kolunda geri tepme olur; sağ el hemen sadağa uzanıp yeni oku kirişe oturtur.
- **Kan Rahibi (Nekromanser):** Omuzlar dar ve hafif öne çökük, baş hafif eğik, adımlar ağır ve sürüklenen. Asa veya buhurdanı soluk ve kemikli bir tutuşla eğik taşır; boş el pençe gibi kıvrık ve koyu kan/kül enerjisiyle titrer. Büyüde gövde öne eğilir, kollar ritüel açısıyla açılır, bitince nefes nefese geri çekilir.
- **Savaşçı (Kılıç / İki Elli / Balta):** Geniş ve sağlam duruş. İki elli silahta gövde yan, silah omuz hizasında ya da çapraz aşağıda; vuruşta kalça ve omuz önce döner, silah ağırlığıyla arkadan gelir (anticipation → snap → follow-through).
- **Mızrakçı:** Bir ayak önde, ağırlık merkezi alçak, mızrak iki elle gövde hizasında çapraz. Saplamada arka ayak yere basar, gövde öne uzanır; süpürmede geniş omuz dönüşü.
- **Ayna Dansçısı (Çift Orak):** Alçak, çevik ve gergin suikastçı duruşu. Oraklar ters/çapraz açıyla vücuda yakın; koşuda gövde öne yatar, saldırıda bilek ve bel dönüşleriyle çapraz biçme.
- **Büyücü:** Dik ama gergin; bir el asayı dengeler, diğeri havada rün çizer veya enerji toplar. Büyü atışında bilekten itiş ve hafif geri adım.
- **Arbaletçi:** Arbaleti omuza ya da göğse yaslayıp iki elle nişan alır; atışta belirgin omuz geri tepmesi, sonra hızlı kurma hareketi.

## 3. Uygulama promptu (taslak, FPS işi bittikten sonra)

> Önce `docs/AGENT_QUICK.md` ve `docs/arsiv/HANDOFF.md` (ilgili başlıklar) oku; `python3 tools/hooks.py` ile mevcut sarmalayıcı zincirini kontrol et.
>
> Kural: 60 FPS şiarı önce gelir. Kare içinde `new THREE.Mesh` veya `new THREE.Material` yok; her şey havuzlanır. Yeni globallerde `14` soneki kullan, mevcut fonksiyonları ezme, sarmala.
>
> Yeni modüller: `src/js/99zzz_gore14.js` (parçalanma, saplı oklar, tepkiler) ve `src/js/99zzz_pose14.js` (sınıf postürü, tutuş). Bunları `91_rig10`, `94_grip10`, `99zzz_body12`, `62_impact`, `85_feel`, `99zzz_fx13` üzerine sarmalayarak kur.
>
> **Parçalanma havuzu (`LIMB_POOL14`, en fazla 32 aktif parça):** Kritik veya yüksek hasarlı kesici ölümlerde uzuv ya da kafa yerçekimi ve dönüş hızıyla fırlasın, zeminde en çok 2 kez sekip kan izi bıraksın. Havuz dolunca en eski parça geri dönüştürülsün. Elemental varyasyonlar: ateşte kömürleşme, buzda shatter, yıldırımda 120 ms spazm, kan büyüsünde içten patlama, zehirde erime, gürz/çekiçte geri savurma ve duvar çarpması.
>
> **Saplı oklar (`STUCK_PROJ14`, en fazla 28 aktif):** İsabet eden mermi, düşmanın gövde veya omuz grubuna (`parent`) bağlanır.
>
> **Tepki sistemi:** Materyal bazlı darbe efekti (zırh kıvılcımı, et kan spreyi, iskelet kemik kıymığı). Ağır kesikte 25–45 ms mikro vuruş direnci. Oyuncu tepkisi: hafif darbede irkilme, ağır darbede gövde bükülmesi. AI: ağır darbede saldırı kesilir, 0,3 sn sendeleme; canı %25 altındaki küçük düşman geri çekilir.
>
> **Sınıf postürü (`99zzz_pose14.js`):** Okçu (yay 25–35°, geri tepme, sadağa uzanma), Kan Rahibi (kambur, eğik asa, pençe el, büyüde öne eğilme), Savaşçı (anticipation → snap → follow-through), Mızrakçı (çapraz denge, saplama, süpürme), Ayna Dansçısı (alçak duruş, çapraz biçme), Büyücü ve Arbaletçi (nişan, geri tepme, kurma).
>
> **Performans koşulları:** Kalıcı izler ve parçalar kalite kademesine bağlansın (LOW'da kapalı ya da sınırlı). Postür sarmalaması yalnız aktif karakterde çalışsın. Her özellik için `tools/perf.py` kapısı ve `tools/ship.sh "…" --perf` geçmeden commit yok.
>
> **Doğrulama:** `python3 tools/build.py --check` ve `python3 tools/hooks.py` çalıştır; sarmalayıcı silinmesin, yinelenen `const/let` olmasın. Gerçek cihazda ölçülmediyse açıkça yaz.
