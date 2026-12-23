# V10-AKIS · Mahzende takılma ve panel donması

**Kök neden:** oyun ortasında ilk kez görülen malzeme three.js'te eşzamanlı derleniyor, bütün oyun onu bekliyordu; üstüne çanta açılışı bütün sayfayı zorla ölçtürüyor, ölümler aynı karede kesiliyor, olay düşmanları hazırlıksız kuruluyordu.

- `1014_kare_bekcisi` (kapatma `?c1014=0`) ve `tools/build.py` THREE_YAMA: hazır olmayan program beklenmez, yalnız o parça birkaç kare çizilmez. Daha önce çizilmiş malzeme atlanmaz. `uniformsList` ilk çizimde kurulur (`null` = henüz çizilmedi).
- Aynı dosya: kare damgası ekran aralığına yuvarlanır; panelin kurulduğu iki karede dünya çizilmez; kartta kurulmamış düşman türü bir sonraki karta yazılır (`km_tur1014`).
- `754`: olay düşmanları (goblin, mimik, 716 soyları…) kartta bir kez hazırlanır.
- `637`, `626`: yeni kurulan çantada kaydırma okunmaz/yazılmaz; önce yazılar düzeltilir, sonra ölçülür.
- `806`: ölüm karesinde kesim yok; duruş toplama ve kesme sonraki iki kareye, sırayla.

**Kurallar:** `renderPanel` içinde `scrollTop/scrollWidth/getBoundingClientRect` okuma ya da yazma. Yeni bir olay `ACTS.mobs` dışında tür çağırıyorsa `KARE1014.turler` listesine ekle.
**Test:** `tools/tests/akis1014_web.py mob|pc [kat]`, `derleme995_web.py`. Cihazda ölçülmedi.
