# FERAH 4–5–6 · dövüş akışı, denge, tempo (23 Aralık 2026)

Yeni mekanik yok. Ölçüm: otomatik oyuncu (739) gerçek ana döngüyle, tarayıcısız sahnede (`sahne766.cjs`); telefon değil.

| Nokta | Sorun | Çözüm | Dosya |
|---|---|---|---|
| 4 Akış | 20'den çok modül aynı vuruşta duraklama, ağır çekim ve sarsıntı yazıyordu | Ortak bütçe; büyük anlar tam oynar | `x/994_akis.js` |
| 5 Denge | Kritik Fırtınası +%60 yerine çarpana 60 ekliyordu (kritik ×61) | Birim düzeltildi | `x/994_akis.js` (asıl yer `65_combat2.js:14`, KM-527 kilidinde) |
| 5 Denge | Patron, seçkin ve bekçide eski `dealHit` çarpanları 729 tavanının dışındaydı | Bütün fırsatların çarpımı ×4'e kadar aynen, üstünün onda biri, en çok ×8 | `YUM994`, çağıran `14_more.js`, ilk çarpan `99zzzzzz_on.js` |
| 5 Denge | Kızıl Ay ×2,5, anahtar ×3, düello ×5 canı 766'nın ×2,3'üyle çarpılıyordu | Olay çarpanı onun yerine geçer | `kat21`, `21_fun2.js` |
| 6 Tempo | Yedi paket ayrı ayrı meydan ve bahis koyuyordu | Katta en çok iki meydan, iki pazarlık; fazlası borç olur, boş kata gelir | `x/995_tempo.js` |

**Kapatma** `?c994=0`, `?c995=0`. **Kayıt** `tempo995` (yeni, eski kayıt etkilenmez). **Sınama** `node tools/tests/ferah994.cjs`.
`denge-15` sayıları değişmedi (Vorh ×0,40 can, ×0,45 hasar aynen).
