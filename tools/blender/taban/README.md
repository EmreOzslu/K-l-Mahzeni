# Gerçekçi taban bedenler (ön izleme, oyuna bağlı değil)
`python taban.py sovalye|cadi` → `t_<ad>.blend` · `python cek.py <ad> yuz,yan,tam,ark 0.95 72` → resimler.
- `KM_MPFB`: github.com/makehumancommunity/mpfb2 `src/mpfb/data` · `KM_CILT`: MH2_Asset_Repository_CCO `legacy-mh_system_CC0.zip` içindeki `skins` (ikisi de CC0) · `KM_OUT`: çıktı.
- Beden oyundaki 53 kemikli iskeletle aynı; T-poz `taban.py` içindeki `ps`.
- `zirh_sovalye.py`: zırh denemesi (çalışır). `elbise_cadi.py`: elbise denemesi, etek simülasyonu yavaş, sonuna kadar koşulmadı.
- Tel saç ve 428 bin üçgen yalnız ön izleme içindir; oyuna girerken düşük poligona pişirilir, saç şeritlere çevrilir.

## `referans/`: referans çizimine göre kıyafetli hâl (ön izleme, oyuna bağlı değil)
`python referans/kur.py sovalye|cadi tam` → `r_<ad>_tam.blend` (yaklaşık 2 dk; `sac` / `kiyafet` yalnız o parçayı kurar) · `python referans/rcek.py <ad>_tam on,yuz,arka,sag,gogus 2200 56` → resimler.
- Aynı üç ortam değişkeni. Ölçüler referans resimlerin pikselinden alınır; dönüşüm sabitleri `govde.py` başında.
- 4,4 milyon (şövalye) ve 5,8 milyon (cadı) üçgen: yalnız çekim içindir, oyuna düşük poligona pişirilerek girer.

## Oyuna giriş (686): `assets/hero/<ad>_yeni.glb`
Sıra (depo kökünden, `KM_OUT` aynı klasör): `oyun_kemik.py <ad>` → `kur.py <ad> tam` → `oyun_dusuk.py <ad>` → `oyun_pisir.py <ad> uv` → `oyun_pisir.py <ad> norm|renk|orm` → `oyun_boya.py <ad>` → `oyun_glb.py <ad> assets/hero/<ad>_yeni.glb`. Toplam yaklaşık 6 dk; numpy, scipy, pillow ister.
- `dusuk`: yaklaşık 37 bin üçgen, ağırlıklar, T-pozdan oyun iskeletinin dinlenme pozuna taşıma (eski GLB'nin iskeleti ve bağları aynen). Etek bacakları izler (`etekw`).
- `pisir`: iki 2048 atlas (A gövde, el, saç, eldiven, çizme; B gövde kıyafeti ve etek). Yüksek parçalar grup başına birleştirilir; birleştirilmezse süre 10 kat uzar. Yüz için özel silindir açılımı var.
- `boya`: saç, kaş, sakal tellerini dokuya işler; ters yüze çarpan pikselleri komşudan doldurur.
