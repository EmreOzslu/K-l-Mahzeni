# P6 · kalan Khronos NORMAL tanısı
Ölçüm commit'i: `a52627189157a286293404573b1640ea957df03a`. Gerçek Git HEAD blobları çalışma ağacıyla eşit; iki varlık SHA önceki P4 ile aynı. Resmi gltf-validator 2.0.0-dev.3.10: iki dosya, 16 `ACCESSOR_VECTOR3_NON_UNIT`, başka error kodu yok.

| Varlık | Sıfır normal | Indeksle kullanılan | Kullanılmayan | Ters sarımlı çakışan, sayısal olarak sıfır olmayan üçgenlerde |
|---|---:|---:|---:|---:|
| cadi_yeni.glb | 10 | 10 | 0 | 10 |
| sovalye_yeni.glb | 6 | 6 | 0 | 6 |

- Cadı saç 4172/4173; topuz 1561/1562, 2607/2608; eldiven 668/669, 1295/1296. Şövalye eldiven 552/553, 1217/1218, 1251/1252. Her nokta tam bir indeks üçgeninde. Her çiftte üçgen konumları bit eşit, sarım ters; normal yön kosinüsü yaklaşık -1. Alan aralığı cadı 1,03586e-7–3,32309e-6, şövalye 2,65955e-6–5,23168e-6. Malzemeler tek taraflı; bir yüzü gereksiz varsaymak doğru değil.
- Sıfır normal taşıyan dört accessor'un her biri yalnız kendi primitive NORMAL tüketicisine sahip; başka accessor bufferView aralığıyla çakışma yok. Kullanılmadığı varsayılan nokta düzeltmesi kesin reddedildi.
- Kaynak metadata `kul-mahzeni referans.py`, gerçek üretici `tools/blender/taban/referans/oyun_glb.py`, SHA256 `66d5863ce43772a480331ffff2ae868212e5fa676be2aa03b7638d67e999a462`, son kaynak commit'i `48e230a2be32f1f824fa978ef92a98ae91c42477`. Bu kaynak sürümde açı ağırlıklı normal toplamı, UV split'ten önce ortak Blender vertex'lerinde yapılıyor; tam ters yüzlerin toplamı sıfırlanabiliyor, epsilon bölmesi sıfırı koruyor. Geometri kanıtı bu hata yoluyla uyumlu. Orijinal Blender mesh vertex eşlemesi bulunmadan asıl kaynakta hangi kararın amaçlandığı doğrulanamaz.
- Üretici, `u_<ad>.blend` UV ara dosyaları, `l_<ad>.json` kemik eşlemesi ve pişirilmiş atlasları ister. Bu çalışma ağacında orijinal ara dosyalar yoktur, `git ls-files` dört gerekli Blender/JSON ara dosyası için boştur. README'deki MPFB ve CC0 skin dış girdileri için burada orijinal hash/sürüm kanıtı bulunamadı; yeniden oluşturulan gövdenin eski kaynakla özdeşliği varsayılamaz. Rastgele normal, mevcut üçgen yüz normali atama, üçgen silme veya yeni mesh üretimi yapılmadı. Bunlar görünüm/shading değişikliği riski taşır.
- **Onarım bloklu; runtime kabul 0.** Orijinal `u_*.blend` ve ilgili kaynak girdileri sağlanırsa kaynak-level normal/sert kenar kararı yeniden yapılmalı, tam geometri/UV/skin/atlas ölçümü, resmi validator ve gerçek r147 poz/piksel testleri ile doğrulanmalıdır. Bu çalışmada aday olmadığından görsel parity testi yapılmadı.

Tekrarlama (çıktı klon dışında olmalı):
```sh
python3 tools/repo_excellence/assets_normal_audit.py --root "$PWD" --json /tmp/zero-normal-proof.json
python3 tools/repo_excellence/assets_normal_audit_test.py
node tools/repo_excellence/assets_khronos_diagnostic.cjs --root "$PWD" --kit "$VALIDATOR_KIT" assets/hero/cadi_yeni.glb assets/hero/sovalye_yeni.glb
```
7/7 fixture: ters sarım, kullanılmayan nokta, dejenere yüz, accessor alias, geçersiz indeks, eksik üçgen, kesik dosya. Audit üretim değişikliğine izin vermeyen tanı aracıdır; sparse/target/compressed/unsupported veri yolunda fail closed.
