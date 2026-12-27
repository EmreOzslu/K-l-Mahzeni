# P9 · x754 deneme çizimi: gerçek r147 program doğumu ve native sorgular

Snapshot ef7e73f7a003470794dd224babdb40f209f2e3c6, üretilmiş HTML
2c1b93ed52485989e2989b6c4716d73fb3bbcb8b4c71bf00702abc53aad3caba.
P7 ölçümünden sonra runtime değişmiş; bu rapor kendi sürümüne aittir.
Chromium151 ANGLE SwiftShader yazılım GPU'su, aynı yerel 1000×600 DPR1
temiz tarayıcı bağlamı; gerçek menü tıklamaları, dış bağlantılar engelli.
`navigator.webdriver=false` yalnız yerel üretim yolunu test etmek için;
gönderilmiş oyun kaynaklarına değişiklik yok.

## Ölçüm

P7'nin doğrulanmış native GL sarmalayıcısını yeniden kullanır.
`perf_late_program.js` mevcut r147 `renderer.info.programs.push`
metodunu delegate eder; gerçek program/cacheKey, native program kimliği,
native shaderSource fingerprint ve doğuş aşaması kaydedilir. `compile`
ve `renderBufferDirect` çağrıları sırasında public material/mesh
bilgisi okunur. `customProgramCacheKey` ve `onBeforeCompile` ekstra
çağrılmaz, malzeme/state değiştirilmez. SHA değil 32-bit hash olduğu
için aynı kaynak fingerprint yalnız aday ipucu, piksel veya binary
eşitlik kanıtı değildir. `getProgramParameter` mevcut native çağrıları
program kimliği ve pname ile sayılır; ek GL sorgusu oluşturulmaz.

x754 aşama sonlarını doğal sayaçtan sınıflandırır; aşama adı çağrının
zaman bağlamıdır, doğrudan kaynak fonksiyonu değildir. x1014
`tools/build.py` THREE_YAMA'da r147 `uniformsList` kurulumunu
ilk draw'a erteler. Bu yüzden program doğuş zamanı ve ilk
ACTIVE_UNIFORMS / ACTIVE_ATTRIBUTES sorgusu ayrı ölçülmelidir.
Aynı `deneme` fazında yeni oluşturulan programlarla daha önce
`derle` altında doğmuş ancak ilk sorgusu geç gelenler karıştırılmaz.

`perf_late_program_test.cjs` VM: gerçek program soyutlama atfı,
miras alınan GL metodunu iki kez sarmama, negatif LINK_STATUS
dönüşünü koruma, custom key çağrısı eklememe, shaderSource
fingerprint kaydı. P7'nin gerçek negatif shader fixture'ı ayrı
kalır; P9 hiçbir shader error kontrolünü kapatmaz.

```bash
node tools/repo_excellence/perf_late_program_test.cjs
python3 tools/repo_excellence/perf_late_program.py . --html index.html \
 --chrome /path/to/chrome-headless-shell --out /tmp/late-program --runs 2 --production-like
python3 tools/repo_excellence/perf_late_program_report.py \
 /tmp/late-program/run{1,2}-summary.json --out /tmp/late-result.json
```

A/A süreleri karşılaştırmalı hız iyileştirmesi değil; kalite kontrolü
kendi kararını alır, fiziksel cihaz FPS doğrulanmaz.

## Gerçek sonuçlar (iki production-like A/A)

| Ölçüm | A1 | A2 |
|---|---:|---:|
| Kale oynanabilir (kümülatif host sn) | 70.823 | 68.900 |
| x754 hazırlık toplam (sn) | 49.910 | 47.781 |
| x754 deneme (sn) | 8.079 | 21.249 |
| derle: yeni program / ölçüm ms | 40 / 278 | 40 / 605 |
| Sahne fazında doğan kayıtlı program | 69 | 69 |
| Deneme fazında doğan kayıtlı program | 10 | 10 |
| Denemede toplam / native kimliğe bağlı query | 20 / 20 | 20 / 20 |
| Deneme ACTIVE_UNIFORMS | 10 / 3486.1 ms | 10 / 6635.9 ms |
| Deneme ACTIVE_ATTRIBUTES | 10 / 0 ms | 10 / .1 ms |
| Önceki aşamada doğmuş programın deneme sorgusu | 0 | 0 |
| Seçilen kalite / basamak | Yüksek / 1 | Yüksek / 1 |
| Temel tier / DPR / hedef | mid / .92 / 60 | mid / .92 / 60 |

İki koşuda da 3 trusted click, 0 page error, 0 dış deneme,
0 gözlenen GL hata, final getError=0, native shaderDebug=false.
Dış GL sarmalayıcı ile iç P9 query elapsed farkı ölçüm sarmalayıcı
maliyeti / timer çözünürlüğü sebebiyle küçük (3485.9 vs 3486.1,
6635.0 vs 6636.0 ms); çağrı sayısı 20/20 tam. A1/A2 program
kimlikleri farklı fakat 10 material ID'leri ve native vertex+
fragment kaynak fingerprint'leri eşleşiyor. Aynı koşu içinde
10 programdan hiçbiri daha önce doğmuş aynı key/source fingerprint
ile eşleşmedi. CacheKey context-içi sayısal shader ID içerdiği için
farklı tarayıcılar arasında key hash eşitliği beklenmez.

### Ayrı gerçek aynı-HTML title inventory ile tam alan eşlemesi

| Material ID | Gerçek composer alanı |
|---|---|
| 15 | passes[1].materialHighPassFilter (UnrealBloomPass) |
| 16–20 | passes[1].separableBlurMaterials[0..4] |
| 21 | passes[1].compositeMaterial |
| 22 | passes[1].materialCopy |
| 24 | passes[2].material (ShaderPass, setupComposer'daki Gamma) |
| 333 | passes[4].material (etkin son ShaderPass) |

İki blur fingerprint cache prefix'i KERNEL_RADIUS 3/5/7/9/11,
bloom composite NUM_MIPS=5 doğrulandı. Title inventory üçüncü kısa
yerel oturum: aynı HTML, shaderDebug=false, gerçek composer pass
listesi, 0 page error / dış istek. ID253 passes[3] disabled,
ID14 copyPass; ikisi deneme doğum listesinde değil. Pass4'ün tam
sınıf alias'ı inventory'de ayrıca istenmedi, bu yüzden yalnız gerçek
alan kimliği raporlanır. Pass material IDs iki gerçek profil ve
üçüncü title inventory'de eşleşti.

**Neden:** x754 `derleListe754` sahne ağacını tarar, ShaderMaterial'ları
özellikle hariç tutar. `warm17` doğrudan sahneye küçük scissor ile
çizer, composer zincirini kurmaz. İki koşuda da deneme aşamasındaki
ACTIVE_UNIFORMS beklemelerinin tamamı 10 gerçek yeni postprocess
programına aitti; eski programın gecikmiş uniform listesi hipotezi
bu sahne için desteklenmedi. Aktif shader'ların 8'i bloom zinciri,
2'si sonraki fullscreen pass; doğrudan aynı programı tekrar derleten
kanıtlanmış duplicate key yok.

**Uygulanmayan aday:** Composer pass'lerini yalnız material objesi
alıp rastgele hedefte compile eden bir prewarm (hatta 1x1 target bile)
çıkış encoding, toneMapping, defines/texture varyantları ve gerçek
fullscreen pass durumu farklı olduğunda yararsız ikinci program
üretebilir. Ayrıca beklemeyi deneme aşamasından daha erken karta
taşımak tek başına toplam hız veya oynanış FPS artışı değildir.
Böyle bir adayı main için hazırlamadık: gerçek hedef/defines
ile aynı kaynak/cache key, native RGBA, shader failure, resource
dispose/context lifecycle, gerçek kalite kararı ve eşleştirilmiş
host timing kanıtı henüz yok. P8 fence reddi geçerli.

Kaynak güncelliği: ölçüm sırasında uzak main cb0e885 oldu ve yerel P9 aday ba934cec oluşturuldu; index ve JS uzak main ile değişti. Bu kanıt eski sabit ef7e73f
HTML'ine aittir; servis edilen assets/vendor/s1/sw.js aynı kalmıştır.
Oyun kodu değişmedi, fiziksel cihaz FPS sonucu yok.
