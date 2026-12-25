# Açılış: gemi, liman, senet, yürüyüş (1102)

Yeni karakterin ilk dakikaları. Ad seçim ekranında sorulmaz; limandaki **İniş Senedi**'ne yazılır.

| Bölüm | Nerede | Atlanır mı | Kayıt durumu (`P.s1102.st`) |
|---|---|---|---|
| Gemi | kendi sahnesi (`REP1102`) | Evet; doğrudan masaya | `gemi` |
| Liman: yanaşma, iniş, nöbet, izin, defter | kasaba sahnesi (`REP2_1102`, `yanas`…`jorunn3`) | Evet; doğrudan masaya | `gemi` |
| Senet, 5 altın, silah, defter | `siradaki`…`kapi` | Hayır | imzada `yol` |
| Limandan kaleye yürüyüş, Thyra'nın tanıtımı | `yuru`…`hazir` | Cihazda ilk karakterde hayır, sonrakilerde evet (`km_1102_gor`) | `yol` → `bitti` |

Yarıda kapanırsa kaldığı bölümün başından sürer. `s1102` taşımayan eski kayıtlar bu akışı görmez.

## Dosyalar
- `src/js/x/acilis1102/1102_a_oyuncu.js` `OY1102`: oyuncu motoru. Klip temeldir; ayak kilidi, denge, nefes, bakış, el hedefi ve kavrama her kare üstüne kurulur.
- `1102_b_gemi.js`, `1102_c_gemisahne.js`: geminin içi, mürettebat ve plan listesi.
- `1102_d_sehir.js` `KENT1102`: kalenin evleri, rıhtım, kuzey tepesi ve Konsey sarayı.
- `1102_e_liman.js` `LIMAN1102`: rıhtım, senet masası, kafile, kameralar. Sinema ışığı yalnız çizim süresince ayarlanır, geri konur; yeni ışık yok.
- `1102_f_senet.js` `UI1102`, `SENET1102`: altyazı, perde, senet ekranı (klavye, dokunma, oyun kolu).
- `1102_g_akis.js` `AKIS1102`: hangi bölümün ne zaman oynayacağı, `kurtar()` (hata olursa imza varsayılır, oyun açılır).
- Kaynak modeller `tools/blender/acilis/*.py`; küçültme `sikistir.mjs`.

## Ses
Seslendirme sonraya kaldı. Her satırda `ses` kimliği var; `SES1102` tablosuna kimlik → dosya yazmak yeter. Ses yokken ağız altyazı uzunluğuna göre oynar.

## Dene
`python3 tools/tests/acilis1102_web.py` gerçek akışı atlayarak koşar: adsız başla → gemi → masa → imza → yürüyüşten sürdürme.
Kapatma: `?c1102a=0`. `#cName`'e önceden ad yazan testler eski kısa yolla açılır (senet imzalanmış sayılır, 5 altın verilir).
