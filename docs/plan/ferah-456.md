# FERAH 4–5–6 · dövüş akışı, denge, tempo (23 Aralık 2026)

Yeni mekanik yok. Ölçüm: otomatik oyuncu (739) gerçek ana döngüyle, tarayıcısız sahnede (`sahne766.cjs`); telefon değil.

| Nokta | Sorun | Çözüm | Dosya |
|---|---|---|---|
| 4 Akış | 20'den çok modül aynı vuruşta duraklama, ağır çekim ve sarsıntı yazıyordu | Ortak bütçe; büyük anlar tam oynar | `x/994_akis.js` |
| 5 Denge | Kritik Fırtınası +%60 yerine çarpana 60 ekliyordu (kritik ×61) | Birim düzeltildi | `x/994_akis.js` (asıl yer `65_combat2.js:14`, KM-527 kilidinde) |
| 5 Denge | Patron, seçkin ve bekçide eski `dealHit` çarpanları 729 tavanının dışındaydı | Bütün fırsatların çarpımı ×4'e kadar aynen, üstünün onda biri, en çok ×8 | `YUM994`, çağıran `14_more.js`, ilk çarpan `99zzzzzz_on.js` |
| 5 Denge | Kızıl Ay ×2,5, anahtar ×3, düello ×5 canı 766'nın ×2,3'üyle çarpılıyordu | Olay çarpanı onun yerine geçer | `kat21`, `21_fun2.js` |
| 6 Tempo | Yedi paket ayrı ayrı meydan ve bahis koyuyordu | Katta en çok iki meydan, iki pazarlık; fazlası borç olur, boş kata gelir | `x/995_tempo.js` |
| 5b Altın | Kül Kasası, Kader Zarı ve Cüzdan Hırsızı kesenin yüzdesiyle oynuyordu: dövüşmeden katlanan altın | Tavan o katın geliri (kasa 1, zar ve hırsız ½); kasa için yürüyerek iniş, zar için dolu kat | `x/996_altin.js`, `80_faz5.js`, `63_innov.js`, `21_fun2.js` |
| 5b Altın | Myrwen'in "yeni kat" görevi aynı kata girmeyi sayıyor, ödül sınırsız artıyordu | Üç ayrı ve derin kat; artış 20. görevde durur | `98_town10.js` |

Görülen, dokunulmayan: 50. katta sıradan bir eşya 2, efsanevi 69, mitik 918 birim eder; bir katın geliri 8670 (100 birim = 1 altın). Satış ve tezgâh bu yüzden gelire neredeyse hiç katkı yapmıyor.

**Kapatma** `?c994=0`, `?c995=0`. **Kayıt** `tempo995` (yeni, eski kayıt etkilenmez). **Sınama** `node tools/tests/ferah994.cjs`.
`denge-15` sayıları değişmedi (Vorh ×0,40 can, ×0,45 hasar aynen).
