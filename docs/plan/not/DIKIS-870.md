# Dikişli Beceri (870, 871) · 23 Ara 2026

Emre'nin seçimi: "İki beceriyi ocakta dikip tek yeni beceri yaparsın."

**Kural:** birinci beceri taşır, ikincisi (öz) onun değdiği yerde açılır. Sıra değişince başka beceri çıkar.

| Dosya | İş |
|---|---|
| `x/870_dikis.js` | anahtar, ad, ikon, paket, atış, öz grameri (`OZ`), iki renkli dikiş izi |
| `x/871_dikis_ocak.js` | demircideki levha, Dikiş Ocağı paneli, beceri panelindeki taş ve rün satırları |
| `css/870_dikis.css` | panel |

- **Dikilebilen:** bedeli olan saldırı, büyü, tuzak, kule ve lanetler. Temel saldırı, güçlendirme, çağırma, ceset, nihai ve yol becerileri dikilmez. En çok 3 dikiş, üçü de takılabilir.
- **Bedel:** (180 + 45 × seviye) altın, 5 demir, 2 ruh; eldeki her dikiş için altın +%60, +3 demir, +1 ruh, +1 kor. Sökmek bedelsiz, malzeme dönmez, iki beceri kalır.
- **Atış:** kaynak bedellerinin %85'i; bekleme = uzun olan bekleme (en az 2,4) + 0,6 sn. Kaynakların kendi beklemesi de harcanır.
- **Hasar:** taşıyan tam vurur. Öz ilk açılışta %55–100, sonrakilerde %35–50; en çok 1–4 açılış (`IP`). Ölçü: `node tools/tests/dikis870.cjs cadi 1/7 --denge`.
- **Taş ve rün:** kaynaklarınki işler; dikişin kendi yuvası yok.
- **Atış yolu:** ON `preSkill` yuvayı bir anlığına taşıyana çevirir (poz, ses, 773 biçimi, ortak oyun yayını taşıyandan gelir), ON `skill` sonunda geri alır. `useSkill` ve `renderPanel` sarmalanmadı.
- **Kayıt:** `P.dikis870=[[a,b],…]`. Beceri kaydı ve ikonu anahtardan kurulur, `SKILLS` içinde sayılmaz. Bilinmeyen anahtarı `autoLoad` boşaltır.
- **Kemik Mahkemesi (865):** kullanım dikişe yazılır; kaynağı mühürlü dikiş atılmaz.
- **Kapatma:** `?c870=0`.

Deneme: `tools/tests/dikis870.cjs [sınıf] [i/n]` (DOM'suz, bütün çiftler, kayıt), `tools/tests/dikis870_web.py` (panel, dokunma, dövüş kareleri, hız).
Bakılmadı: gerçek telefonda hız ve his, sesin kulakla dengesi, iki kişilik canlı ortak oyun.
