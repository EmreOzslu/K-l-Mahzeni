# Öneriler 1075 · vuruş hissi (20), denge (40), eşya ikonu istemi

Emre'nin isteği, 24 Ara 2026. **Hiçbiri uygulanmadı**, hepsi onay bekler. Kapsam: Kül Şövalyesi ve Fırtına Cadısı.

- **[Ö]** ölçüldü (oyun içi sayım ya da `docs/oto` tablosu)
- **[H]** koddaki sayılardan hesaplandı
- **[Y]** yargı; uygulanınca oynanarak doğrulanmalı

---

## A · Vuruş hissi: 20 öneri

Vuruş anında duraklama, sarsıntı, kıvılcım, itme, kesik izi, uzuv kopması ve yüzeye göre ses zaten var (428, 437, 604, 806, 807, 860, 219). Sünger hissi bence bunların azlığından değil, üç eksikten geliyor: silah düşmanın **içinde** durmuyor, düşmanın bedeni **vurulan yere göre** tepki vermiyor, her vuruş aynı yükseklikte bağırıyor.

### Silah bedende
1. **Silah takılması.** Ağır vuruşta silah düşmanın gövdesinde 60–90 ms durur, sonra çekilir. Bütün oyun değil, yalnız silah kolu ve hedef durur. En yüksek etkili madde bu.
2. **Mızrak saplanması.** Dürtüşün son vuruşunda uç bedene girer, düşman mızrakla yarım adım sürüklenir, çekerken kan gelir.
3. **Balta gömülmesi.** Kritikte balta omuzda kalır; şövalye ayağını dayayıp söker. Yalnız kritik ve bitirişte, yoksa ritmi bozar.
4. **Çekme anı ayrı bir olay.** Giriş ve çıkış iki ayrı ses ve iki ayrı kan yönü alır. Şimdi tek temas var.
5. **Direnç farkı.** Etten silah akıp geçer, kemikte takılır, zırhta geri seker. Ses zaten yüzeyi biliyor, animasyon da bilsin.

### Düşmanın bedeni
6. **Vurulan yere göre bükülme.** Sol omza gelen vuruş sol omzu geri atar; tek kemikte 120 ms'lik itme yeter.
7. **Ağırlık sınıfı.** Hafif düşman savrulur, orta sendeler, ağır yalnız başını çevirir. Golem yerinden oynamaz, taş döker.
8. **Üst üste sersemleme.** Aynı düşmana 1,5 sn içinde üçüncü vuruş diz çöktürür. Kombo karşılığını görür.
9. **Canla değişen duruş.** %50'de topallar, %25'te silahı düşük tutar. Can çubuğuna bakmadan ilerlediğini anlarsın.
10. **Ölüm vuruşu yönü.** Beden son vuruşun yönüne düşer ve duvara çarparsa orada yığılır.

### Büyü bedene işlesin
11. **Ateş içten yanar.** Darbeden sonra vurulan noktadan dışarı doğru kor çatlakları yayılır, 1 sn'de söner.
12. **Buz eklemden tutar.** Önce ayak, sonra diz donar; düşman yavaşlarken buz bedende tırmanır.
13. **Yıldırım iskeleti gösterir.** 80 ms boyunca beden kararır, kemik hattı parlar. Yalnız kritikte.
14. **Buz mızrağı saplı kalır.** Bedende 2 sn durur; o sırada yakın vuruş gelirse kırılıp ek hasar verir. Bu denge değişikliğidir, ayrı onay ister.
15. **Göktaşının ağırlığı.** İnmeden 0,3 sn önce ses kısılır, düşmanlar yukarı bakar, inişte toz dışa kaçar. Parlaklık artmaz.

### Ritim ve ses
16. **Üç vuruş seviyesi.** Hafif, ağır, bitiriş. Bugün hafif vuruş da kıvılcım, parlama ve halka alıyor; her şey bağırınca ağır vuruş duyulmuyor. Hafifi kısmak ağırı bedavaya güçlendirir.
17. **Vuruştan önce boşluk.** Ağır saldırının tepe noktasında 50 ms bekleme ve nefes sesi.
18. **Alt frekans yalnız ağırda.** Tok bas darbesi yalnız ağır vuruş ve bitirişte çalar.
19. **Telefon titreşimi üç kademe.** Kısa, orta, çift. iPhone Safari desteklemez, Android'de çalışır.
20. **Kamera vuruş yönüne eğilir.** Titremek yerine darbe yönüne 2–3 cm kayıp döner. Rastgele sarsıntı yalnız patronda kalır.

**Sıra önerim:** 16, 1, 6, 5, 11. Bu beşi algının çoğunu taşır. Hepsi vuruş anında çalışır, sürekli kare maliyeti eklemez.

---

## B · Denge: 40 öneri

### Bugünkü durum

100 öldürmede üretilen eşya [Ö] (sıradan 300, büyülü 120, seçkin 80 öldürme; kat 3 / 20 / 45). Üretilenin bir kısmı eriyip malzemeye döner:

| | Sıradan | Büyülü | Seçkin |
|---|---|---|---|
| Şövalye, üretilen | 3 / 4 / 6 | 18 / 13 / 13 | 120 / 95 / 151 |
| Cadı, üretilen | 5 / 3 / 3 | 17 / 21 / 20 | 105 / 120 / 118 |
| Bunun efsanevisi (iki sınıf) | 0–0,7 | 0,8–3,3 | 5–12,5 |
| Bunun eşsizi (iki sınıf) | 0–0,3 | 0–1,7 | 0–7,5 |

Kat başına düşman [Ö] (kat 3, 12, 20, 33, 45; üçer tohum): 30–70, bunun 3–5'i seçkin. Çarpınca [H] düşmanlardan kat başına **6–10 eşya üretiliyor, 2–4'ü yere düşüyor**, gerisi malzemeye dönüyor. Yere düşen nadir ~1. Sandık, kat bekçisi ve patron bu sayıya dahil değil, ölçülmedi.

Efsanevi ve eşsizin yere düşeni 0 çıktı, çünkü ölçümde oyun saati ilerlemiyor ve zaman sınırı (efsanevi 2 saatte, eşsiz 10 saatte en çok bir) kapıyı kapalı tutuyor. Gerçek oyunda bu sınır kadar düşer.

Temel vuruşun tek hedefe saniyelik çarpanı [H] (`498_silah_tarzi.js`; "taban" ilk kademe silah hasarı ve hız farkı dahil):

| Şövalye | Çarpan | Taban | | Cadı | Çarpan |
|---|---|---|---|---|---|
| Tek elli kılıç | 1,13 | 6,2 | | Değnek | 1,30 |
| İki elli kılıç | 1,22 | 10,7 | | Asa | 1,26 |
| Balta | 1,14 | 7,6 | | Uzun asa | 1,25 |
| Gürz | 1,07 | 7,5 | | Hükümdar asası | 1,23 |
| Savaş çekici | 1,21 | 10,8 | | Çifte değnek | 1,07 |
| Mızrak | 1,14 | 8,0 | | Kurban hançeri | 1,00 |
| Çifte kılıç | 1,19 | 5,7 | | Büyü kitabı | 0,93 |
| Zincirli topuz | 0,89 | 6,2 | | Küre | 0,80 |

Taban farkı oyunun başında geçerlidir. Seviye başına +1,3 saldırı eklendiği için ileride daralır.

### Ne kadar eşya düşsün
1. **Tek düşüş bütçesi.** Bugün beş ayrı kesinti (26, 44, 66, 415, 418) üst üste biniyor; bir sayıyı değiştirince sonucu kimse kestiremiyor. Katın toplamı tek tabloda dursun. Önce bu yapılmalı.
2. **Yerde görünen hedef.** Sandık ve bekçi dahil kat başına 5–7 eşya: 1–2 nadir, 3–4 büyülü, en çok 1 sade. Düşmandan gelen 2–4 bugün doğru aralıkta; sayıyı artırma, sadeyi azalt. [Y]
3. **Sıradan düşman eşya düşürmesin.** 100 öldürmede 3–6 eşya zaten yok sayılır. Onun yerine altın ve malzeme versin, eşya seçkinden beklensin.
4. **Seçkin eşyası ayıklansın.** Seçkin başına ~1 eşya iyi, ama yarıya yakını büyülü, beşte biri sade. Kat 20'den sonra %35 nadir, %45 büyülü, gerisi malzeme.
5. **Efsanevi için saat yerine sayaç.** "2 saatte en çok bir" kuralı şanslı düşüşü sessizce siliyor. Yerine artan şans: her seçkin şansı +%0,03 artırır, düşünce sıfırlanır. Ortalama ~70 seçkin, yani ~17 kat; kat başına 7 dakika varsayımıyla yine ~2 saat. Ortalama aynı kalır, hiçbir düşüş silinmez.
6. **Eşsiz patrona bağlansın.** 10 saatlik sınır yerine her bölge patronunun kendi eşsizi: ilk öldürüşte %15, her denemede +%5.
7. **İlk 5 katta garanti.** Kat 2'de silah, kat 3'te zırh, kat 5'te ilk nadir. Kötü başlangıç şansı oyuncu kaybettirir.
8. **Akıllı düşüş oranı.** Eşyanın %70'i kendi sınıfına, %35'i en zayıf yuvana. İki kural bir arada tek zarda çözülsün.

### Eşya türüne göre
Yuva payı önerisi, 100 kuşanılabilir eşyada [Y]:

| Yuva | Pay | Ayırt edici rol |
|---|---|---|
| Silah | 16 | hasar; dövüş tarzını seçer |
| Zırh | 12 | en çok can |
| Miğfer | 11 | bekleme süresi, büyü |
| Eldiven | 12 | saldırı hızı, kritik |
| Çizme | 12 | hareket hızı (ana kaynak) |
| Kemer | 10 | iksir, tılsım yuvası |
| Kolye | 9 | yüzde hasar, yapı kurucu |
| Yüzük (iki yuva) | 18 | direnç, düz hasar |

9. **Tek elli kılıç** (6,2): kalkanlı kaldığı için hasarı değil savunması artsın; üçüncü vuruş 1 sn %15 hasar azaltsın.
10. **İki elli kılıç** (10,7) ve **çekiç** (10,8): kılıç alan, çekiç sersem silahı olsun. Kılıca +%10 yay, çekice −%5 hasar.
11. **Balta** (7,6): kritik kimliği +5 ile zayıf. Kritikte kanama eklensin; düz hasar artmasın.
12. **Gürz** (7,5): sersemletme ×2 iyi. Son vuruşu hedefi 4 sn savunmasız bırakıyor (+%20 hasar). Bunu patronda 6 sn'ye çıkar; hasarına dokunma.
13. **Mızrak** (8,0): en güvenli menzil, orta hasar. Artırma; dar yay bedelini koru.
14. **Çifte kılıç** (5,7): başta en zayıf ve vuruş başına öfkesi az. İlk kademe taban 3–6 yerine 4–7.
15. **Zincirli topuz** (0,89): dört yanı süpürdüğü için tek hedefte düşük kalmalı. Üç ve üstü düşmanda +%10.
16. **Değnek** (1,30): hem en kolay hem en yüksek çarpan. 1,30 → 1,20; delme aynı.
17. **Küre** (0,80) ve **kitap** (0,93): alan silahı oldukları için bu normal, ama patronda çok geride kalıyorlar. Küreye patronda çift değme, kitabın zincirine tek hedefte geri sekme.
18. **Kurban hançeri** (1,00): yakın dövüş riski var, ödül yalnız mana (değneğin üç katı). Vuruş başına %1 enerji kalkanı versin.
19. **Zırh türleri.** Zırh, kaçınma ve enerji kalkanı aynı seviyede ±%10 eş dayanıklılık vermeli; `denge.py` bunu ölçsün.
20. **Yüzük ve kolye.** Altı yüzükten üçü yalnız tek direnç veriyor. Direnç yüzüklerine küçük eş element hasarı (+%6) eklensin.
21. **Eşya gücü satırı.** Her eşyada tek satır: "Hasarın +%8, dayanıklılığın −%3". Karşılaştırma okumadan yapılsın.

### Şövalye
22. **Yarma sonrası boşluk.** Kısa beklemeli Ezici (×2,0, 16 öfke) çoğu durumda diğerlerini eziyor. Ezici ×1,8; Alev Yarması ×1,65. [H]
23. **Kan Yarığı ucuz ve can emiyor** (12 öfke, ×1,6, %3). Can emme yalnız %50 canın altında tam çalışsın.
24. **Savaş Narası** 30 sn sürüyor, beklemesi 48; zamanın %62'sinde açık. Bu sürede saldırı hasarı ×3, diğer hasar +%30: şövalyenin gücünün çoğu tek tuşta. **En büyük denge sorunu bence bu.** Süre 30 → 12 sn, çarpan ×3 → ×1,8; aradaki güç Yarma'ya ve silah tabanına dağıtılsın ki şövalye toplamda zayıflamasın.
    - ✅ **Yapıldı (1078, 24 Ara).** Güç 30 → 12 sn, ×3 → ×1,8, bekleme 48 → 30 sn. Meşale ışığı 30 sn kaldı. Nara'nın rotasyona katkısı 4. katta +%45 → +%16, 22. katta +%99 → +%30 (48 sn, tek hedef, becerinin kendi hasarı). **Yarma'ya güç dağıtılmadı:** Nara'sız şövalye zaten düşük çıkmadı.
    - **Asıl sorun başka yerde:** seviyesine uygun tam takım giyen oyuncu taze seçkini Nara'sız 0,8 sn'de, 2–3 vuruşta öldürüyor (4. ve 22. kat, 10'ar deneme). `dealHit` 69 kat sarmalı; duruma bağlı çarpanlar (zayıf nokta ×3, sersem ×1,5, arkadan ×1,4, seri vuruş…) çarpışarak birikiyor. ✅ **Yapıldı (1079, 24 Ara):** seçkin ve kapı bekçisinde çarpan ×2'ye kadar aynen, en çok ×2,7 (düelloda açıktayken ×3 / ×4,5); can 5. katta tabanın 7,5, 22. katta 14 katı; kesintisiz sersem en çok 1,8 sn, sonra 4,5 sn direnç; 9 sn'den sonra yorgunluk. Kaçıp vuran bot, 3 yandaşla, 8'er kavga (ortanca): şövalye 4/22/40. kat 8,1 / 5,1 / 7,0 sn (önce yaklaşık 1–2), cadı 8,5 / 11,7 / 14,2 sn (botu yalnız birkaç beceri kullanır, gerçekte daha kısa olmalı). Sıradan düşman değişmedi (0,48 / 0,12 sn).
25. **Deprem** (28 öfke, 7 sn) artçısıyla iyi. Dokunma; diğerlerini buna göre ayarla.
26. **Demir Duruş** 6 sn %40 azaltma ve %15 iyileşme, 18 sn bekleme. Doğru anda basana ödül: ilk 0,4 sn'de gelen darbe tam bloklansın, iyileşme %15 → %8.
27. **Öfke savaş dışında erisin ama sıfırlanmasın.** 30'da dursun; her odaya boş başlamak yavaşlatıyor.

### Cadı
28. **Göktaşı** (×4,4, 26 mana, 6 sn) patrona fazla iyi, kalabalığa yavaş. ×4,4 → ×3,9, yarıçap +%15.
29. **Mutlak Sıfır** ×4,5, 12 sn. Patron yalnız 0,7 sn donuyor (sıradan düşman 1,7), beceri değerinin yarısı kayboluyor. Patrona +%25 hasar, kalabalıkta aynı.
30. **Buz Kalkanı** 16 sn'de 8 sn açık, yani zamanın yarısı %30 ek can. Süre 8 → 5 sn, kırılınca çevreyi dondursun.
31. **Işınlanma** 3,5 sn ve ×0,9 hasar. İki hak, hak başı 6 sn: kaçış güçlenir, sürekli kullanım azalır.
32. **Yıldırım fırtınası ve ateş yağmuru** sabit alana yağıyor, yürüyen düşman çıkıp gidiyor. Alan hedefi yavaşça izlesin (2 m/sn). Kaybın boyu ölçülmedi. [Y]
33. **Mana dar boğazı.** Temel ok 3 mana veriyor, büyüler 9–32. Kat 1–10'da vuruş başı 4 olsun, sonra 3'e insin.

### Dövüş
34. **Öldürme süresi hedefi.** Sıradan 0,8–1,2 sn, büyülü 2–3, seçkin 6–9, kat bekçisi 35–50, bölge patronu 90–150. Düşman canı bu tabloya bağlansın.
35. **Gizli zorlaşmayı azalt.** Çabuk öldürünce düşman canı ×3,2'ye kadar çıkıyor; güçlenmek boşa gidiyor. Tavan ×1,6'ya insin, farkı kat eğrisi taşısın.
36. **Tek vuruşta ölme yok.** Uyarısız vuruş canın en çok %25'i, uyarılı en çok %60'ı. Üstü yalnız Dünya Kademesi III ve IV'te.

### Mahzen
37. **Altı sivri kat.** 3, 5, 23, 25, 34 ve 43 hâlâ komşularından zor (V10-B4). Her birine en az 8 koşu; sapma %15'i geçerse can değil düşman sayısı düşürülsün.
38. **Kat ritmi.** Beş katlık döngü: rahat, yoğun, seçkinli, ödül katı, bekçi. Düz artan eğri yorar.
39. **Para eğrisi.** Kat 1'de ihtiyaç gelirin 2,4 katı, kat 33'te 0,77'si [Ö]. İlk 8 katta gelir +%40; 25'ten sonra yeni para yakan iş (üst kademe işçilik).
40. **Risk seçimi.** Her üç katta bir sunak: düşman canı +%20, karşılığında sonraki seçkin kesin nadir. Zorluğu oyuncu seçsin.

**Sıra önerim:** 1 → 34 → 35 → 24 → 5. Düşüş bütçesi ve öldürme süresi oturmadan silah ya da beceri ayarı yapmak, kayan zemine duvar örmek olur.

**Nasıl uygulanır:** her pakette en çok beş madde, önce ve sonra bot koşusu, sonra Emre'nin onayı.

---

## C · Eşya ikonu istemi (ChatGPT görsel)

İkonları bu belge üretmez; istemi Emre kullanır. Önce tek görsel üretip beğen, sonra **onu her istemde örnek olarak ekle**. Tutarlılığı sağlayan asıl şey budur.

### Ana istem

```
Create a single inventory icon for a dark fantasy action RPG.

ITEM: [ITEM]
MATERIAL: [MATERIAL]
RARITY: [RARITY]

Composition: one object only, centered, filling about 80% of a square canvas, clear margin on all sides, nothing cropped. Three-quarter view, tilted slightly toward the viewer. Weapons lie diagonally from bottom-left (grip) to top-right (tip). Rings are shown large, with the stone facing the viewer. Armor pieces are empty, with no body or mannequin inside.

Style: hand-painted realistic game art, heavy and worn, believable metalwork. Strong readable silhouette that is still recognizable at 64x64 pixels. Few large shapes, slightly exaggerated proportions, thick edges. Fine detail only at the focal point.

Light: warm key light from the upper left, dim cool rim light from the lower right, deep but readable shadows. Matte blackened steel, aged brass, scorched leather, ash-grey cloth. Muted palette with ONE accent color taken from the rarity.

Background: fully transparent PNG. No frame, no border, no floor, no cast shadow, no glow outside the object.

Do not include: text, letters, numbers, watermark, hands, characters, extra objects, sparkles, smoke, lens flare. Original design; do not copy items from any existing game.

Output: 1024x1024, transparent background.
```

### Nadirlik satırı (`[RARITY]` yerine)

- **Sade:** `common: plain worn iron and leather, no ornament, no glow, accent dull grey`
- **Büyülü:** `magic: cleaner metal, one thin engraved line, accent cold blue`
- **Nadir:** `rare: brass inlay, one small gem, accent old gold`
- **Efsanevi:** `legendary: ornate silhouette, ember light inside cracks of the metal, accent burnt orange`
- **Eşsiz:** `unique: one unmistakable odd shape that tells a story, accent dark crimson`

### Eşya satırı (`[ITEM]` ve `[MATERIAL]` yerine)

| Eşya | ITEM | MATERIAL |
|---|---|---|
| Tek elli kılıç | one-handed knight sword, straight blade | ash-darkened steel, leather grip |
| İki elli kılıç | massive two-handed greatsword | heavy blackened steel, long grip |
| Balta | single-bladed war axe | forged iron head, oak haft |
| Gürz | flanged mace | iron flanges, brass collar |
| Savaş çekici | two-handed war hammer | square iron head, banded haft |
| Mızrak | long war spear, broad leaf-shaped tip | steel tip, dark ash wood |
| Çifte kılıç | matched pair of short swords, crossed | thin dark steel |
| Zincirli topuz | flail with one spiked ball on a chain | iron ball, thick chain |
| Değnek | short storm wand | charred wood, blue crystal tip |
| Çifte değnek | matched pair of wands, crossed | charred wood, brass caps |
| Asa | sorceress staff, upper half shown | twisted wood, caged ember |
| Uzun asa | very long staff with a tall crescent head, upper half shown | dark wood, aged brass |
| Küre | crystal orb held in a claw mount | smoky crystal, brass claw |
| Büyü kitabı | closed spellbook, three-quarter view | cracked leather, iron clasps |
| Hükümdar asası | short royal scepter | brass and black iron, violet stone |
| Kurban hançeri | curved ritual dagger | black steel, bone grip |
| Miğfer | closed knight helm with narrow visor | blackened steel, brass trim |
| Cadı kukuletası | deep pointed hood with a metal circlet | ash-blue cloth, brass |
| Zırh | knight breastplate with pauldrons | layered plate over chainmail |
| Cadı cübbesi | fitted sorceress robe, upper half | heavy dark blue cloth, brass clasps |
| Eldiven | pair of gauntlets | articulated plate, leather palm |
| Çizme | pair of armored boots | steel shin plates, worn leather |
| Kemer | wide war belt, coiled, buckle facing the viewer | thick leather, iron buckle |
| Kolye | amulet with a short chain, pendant facing the viewer | aged brass, single stone |
| Yüzük | thick signet ring, large stone | heavy brass band, cut gemstone |

### Uygulama
- Küçük boy sınavı: görseli 64 piksele indir. Ne olduğu bir saniyede anlaşılmıyorsa yeniden üret.
- İlk parti: 25 tür × nadir. Beğenilirse efsanevi ve eşsiz. Sade ve büyülü nadirden türetilebilir.
- Dosya adı: `ikon_<tür>_<nadirlik>.png` (ör. `ikon_yuzuk_nadir.png`). Oyuna `744_gorsel_ikon.js` üzerinden tek yerden bağlanır.
- ChatGPT bazen saydam yerine kareli desen çizer. O zaman `solid flat magenta background` iste; arka plan sonradan silinir.
