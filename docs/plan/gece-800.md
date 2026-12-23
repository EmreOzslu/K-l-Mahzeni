# Gece 800 · on büyük geliştirme (23 Aralık 2026)

Dal: `claude/gece-800`. Emre aynı gece birkaç modele aynı isteği verdi. Uçurum, gölge, kül izi, dipteki dev, dev el ve canlı kapak başka oturumlarda (sabah830, V9-A) da yapılıp önce ana dala girdi; bu paketteki eşleri çıkarıldı, yerlerine yenileri kondu.

| Modül | Ad | Kapsam |
|---|---|---|
| 804 | Kuyunun Nefesi | Bütün katın birlikte nefes alması: lambalar kısılır, karanlık çöker, kül çıkışa doğru akar |
| 806 | Kesik | Ağır darbede düşman o anki duruşunda gerçekten ikiye bölünür |
| 807 | Son Darbe | Patronu ve kat bekçisini bitiren vuruşun sahnesi |
| 810 | İniş | Yükleme kartı kafesle iniş (kasabaya dönerken çıkış) olur |
| 811 | Kül Hatırası | Küllerden ayağa kalkan figürler eski inişlerden bir an oynar, söz yere yazılır |
| 812 | Kül Böcekleri | Işıktan kaçan, nefeste sokulan, ölüye toplanan sürü |
| 813 | Devrilen Sütun | Serbest sütun üç vuruşta düşmanın üstüne devrilir |
| 814 | Kor Yay | Savuruşun yerde bıraktığı, öfke zinciriyle ısınan yay (835'in dokusu) |
| 815 | Adı Yere Yazılır | Patron adı taşa damgalanır, dövüş boyunca iz olarak kalır |
| 816 | Kendi Külün | Mezar taşı yerine ölen kahramanın külden heykeli (altın kuralı 14_more'daki gibi) |

800 ortak gölgelendirici eki ve sabah830 köprüsüdür (`KG800.iz` 835'e, `KG800.dip` 832'ye, `KG800.isik` 833 ve 834'e bağlanır).

**Kapatma** `?c8NN=0`, hepsi için `?c800=0` (806, 810, 813 ayrı kapanır). **Kayıt** alanları: `nef804`, `sut813` (ipucu bir kez gösterildi); eski kayıt etkilenmez.
**Deneme** `.github/workflows/gece800.yml` + `tools/tests/gece800.json` (Actions'ta ekran görüntüsü). **Kalan risk** gerçek telefonda denenmedi, hız yalnız yazılım çizicide ölçüldü.
