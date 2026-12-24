# SABAH-830 · Asılı Mahzen

İstek (Emre, 2026-12-23): sabaha on büyük geliştirme, bitmiş ve yayında. Tema: mahzen dipsiz bir uçurumun üstünde asılı duran, ışığı elindeki meşale olan bir katedral.

**Ne var** · `src/js/x/sabah830/`, tek ayar: Ayarlar'daki Asılı Mahzen satırı (`SET.sabah830`), kapatma `?s830=0`, tek tek `?d831=0` … `?d841=0`

| Modül | İş |
|---|---|
| 830 ortak | anahtar, gürültü dokusu, palet, geometri yığını, `boya()` |
| 831 gölge | meşale ve ateşlerin duvar/gövde gölgesi: ışık başına 512 yönlük uzaklık haritası, tek 512×8 doku, ek geçiş yok |
| 832 uçurum | kaya etek, sütun, kemer, zincir, dipteki kor; tek ucuz gölgelendirici (`UCR832.kaya()`) |
| 833 ateş | hacimli alevler, kıvılcım, ruh yoldaşı halesi |
| 834 mimari | vitraylı, kırık ve nöbetçili cepheler, payandalar, ışık huzmesi ve yere düşen renkli desen |
| 835 iz | külde kalan ayak izi, krater, yanık (oyuncuyla kayan 512² doku) |
| 836 uçurma | kenara yakın ağır ölüm düşmanı duvarın üstünden ya da camdan aşağı atar (`ON 'dibe'`) |
| 837 kuyu | kaledeki Kül Kuyusu: derin taş gövde, girdap, sarmal basamak |
| 838 arena | patron canı düştükçe zemin halka halka çöker, ölünce geri yükselir; mühür demir mızraktan çit |
| 839 dipteki | uçurumdan bakan zincirli dev; eli kata uzanır, on kurban hediyesi |
| 840 kül | ölünce gövde küle dağılır, dirilince külden toplanır; ölüm ekranı |
| 841 et | düşman gövdeleri koyu ve doygun, kalkanlar kenarı yanan kabuk |
| 842 okunur | patron dövüşünün dili (aşağıda) |

**Patron dövüşünün renk dili (842, 838, 752)** · Turkuaz oyuncu ve güvenli taraf: ayakta yön uçlu halka, gövde patronun arkasındayken turkuaz silüet, çöken arenada güvenli sınır çizgisi. Kırmızı yalnız sana gelen saldırı: gerçek vuruş alanı kadar tek düz şekil, seni tehdit etmeyenler sönük. Koyu kırmızı dolgu çökecek zemin. Çatlak, rün, kalkan ve şok halkası süstür: sönük, kısa ya da gövde boyunda kalır. Patron başına tek ünlem. Çöküş evre değişiminden 2,9 sn sonra başlar, o sırada ek saldırı gelmez. Yeni patron saldırısı eklerken `PTR752` işaretini kullan, kendi parlak halkanı çizme.

**Kayıt** · Oyun kaydına alan eklenmez; yalnız `SET.sabah830` ayarı yazılır.

**Bağlar** · 832, 34'ün y −2,4 düzlemini, 671'in çizgi sütunlarını ve 75'in sis düzlemini gizler. 767'nin yıldızlı diyarında (`D.c==='s'`) kendi göğü kalır. 834 yan cepheyi, kuzeyinde yürünen yer varsa kurmaz (kamerayı kapatır). 671 taraması için saydam olmayan ShaderMaterial'lara `SB830.boya(m)` şart.

**Model** · `assets/sabah830/dipteki_kaynak.py` (bpy) → `dipteki_bas.bin`, `dipteki_el.bin`. Yayında görünmesi için `ops/cloudflare/beta.assets` listesindeler.

**Test** · `python3 tools/tests/sabah830_web.py index.html qa_out --sahne=kat|savas|patron|arena|ucurma|dipteki|olum|kuyu|kirilim|hiz --kat=N`. CI: `.github/workflows/sabah830.yml` (dal bitti, iş akışı kaldırıldı; gerekirse git geçmişinde), liste `tools/tests/sabah830.json`.

**Yük** · Yazılım çizicide, aynı koşucuda (`--sahne=ab`, `kirilim`). Paketin toplam bedeli kat 4'te yaklaşık %10, en pahalı parça vitraylı cepheler. Patron arenası çit malzemesi ucuzlayınca 4011 ms'den 3018 ms'ye indi. Kare yöneticisi 45 ms karelerde yaklaşık 2 saniyede bu katmanları kapatıyor, 60 kareye dönünce 25-30 saniyede geri açıyor (`--sahne=yonetici`); kata girişte ilk 6,5 saniye ısınma payı var.

**Kalan risk** · Gerçek telefonda denenmedi, hız yalnız yazılım çizicide ölçüldü.
