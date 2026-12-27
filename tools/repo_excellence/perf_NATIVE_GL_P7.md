# P7 · Native WebGL sorgu ve bekleme sayımı

P6 profilinden sonra aynı sahnenin gerçek native çağrı sayısı ve süreleri.
Kaynak: feac9c5806ec714ff229b19e5a504c743a2808a8, HTML SHA256
5c457c8ace47ecb6379ea81fa5c19f8ba88e6dd2135803100543271b682e7203.
Sonraki 0ed1ae5d7efcff079acd849c21847587ae6caa42 ile git ağaç farkı yok.
Chrome headless shell 151, 1000×600 DPR1, ANGLE SwiftShader; donanım FPS testi
değil. Temiz yerel bağlamlar; gerçek Yeni Karakter/Başla/Girişi Atla
tıklamaları, dış bağlantı kapalı, gerçek kayıt ve oyun durumu müdahalesi yok.

## Yöntem

`perf_native_gl.js` WebGL ve canvas prototipinde yalnız var olan native
metotları sarar; aynı `this`, parametreler, dönüş ve hata ile çalışır.
Çağrı başında x754 mevcut doğal hazırlık durumu ve son tamamlanan aşaması
okunur; `halk` doku aşamasının içinde yer alır. Dolayısıyla bir başka
modülün o anda çalışan çağrısı da zaman olarak mevcut hazırlık aşamasına
yazılır (örneğin menü kaybı `load:dosya` sırasında); kaynak çağıran
bilgisi P6 stack profiliyle birlikte değerlendirilir. Aşama başına kesin
çağrı sayısı, eşzamanlı elapsed toplamı ve maksimum süre kaydedilir;
çağrı süresi GPU sürücü beklemesini de kapsar. İç içe native çağrıların
toplamı üst üste binebilir, tüm faz süresi olarak toplanmaz.

Oyun sırasında ek getError/GL sorgusu yok; test bitince "post" fazında
tek gerçek GL hata sorgusu yapılır. Mevcut oyun çağrılarından yakalanan
hata ve negatif shader/link durumu ayrı kaydedilir. Context ID ve
`WEBGL_lose_context` çağrıları/olayları ayrı kaydedilir. Aktif kalite
`__km1112()` ile okunur; eski x995 sayaçlarına dayanılmaz.

Kritik keşif: x64_hz.js:11 normal yayında `renderer.debug.checkShaderErrors=false`
yapar, webdriver QA'da veya ?dbg ile açık bırakır. Bu nedenle P6
GL log beklemelerini doğrudan normal kullanıcı performansı diye
sunmak hatalıdır. x03_engine de webdriver üzerinden otomatik QA
kalite politikasını ayırır. Üçüncü yerel koşu yalnız test bağlamında
navigator.webdriver=false simüle eder; oyun kaynak/politikası değişmez,
gerçek cihaz veya hesabı simüle etmez. Kalite seçimini iki akışta
ayrı raporlar, aynı değilse katı performans A/B çıkarılmaz.

## Kontrol

Gerçek WebGL2 fixture unwrapped/wrapped eşit: RGBA [64,128,191,255].
3 compile, 1 link, 1 readPixels, 3 getError tam sayıldı; kasıtlı
geçersiz shader/link reddedildi, iki hata logu korunmuş, GL1280
doğru görülmüş ve sonraki sorguda temizlenmiş. Context-loss çağrısı
ve güvenilir event korunmuş. Bu fixture, oyun negatif shader regresyon
testleri yerine geçmez; tanılama sarmalayıcısının semantik kontrolüdür.

```bash
python3 tools/repo_excellence/perf_native_gl_test.py --chrome /path/to/chrome-headless-shell
python3 tools/repo_excellence/perf_native_gl.py . --html index.html \
  --chrome /path/to/chrome-headless-shell --out /tmp/gl-aa --runs 2
python3 tools/repo_excellence/perf_native_gl.py . --html index.html \
  --chrome /path/to/chrome-headless-shell --out /tmp/gl-production --runs 1 --production-like
```

## Gerçek sonuç (sayı / toplam ms; post sorgusu hariç)

| Native çağrı | A1 QA | A2 QA | Production-like |
|---|---:|---:|---:|
| getProgramInfoLog | 109 / 11157.7 | 116 / 11343.8 | 0 / 0 |
| getShaderInfoLog | 218 / 5176.6 | 232 / 8253.7 | 0 / 0 |
| getProgramParameter | 293 / 1283.0 | 324 / 4934.1 | 208 / 11798.5 |
| compileShader | 220 / .4 | 244 / 3.2 | 246 / 2.6 |
| linkProgram | 110 / 1.3 | 122 / .5 | 123 / 9.2 |
| readPixels | 4 / 5057.7 | 4 / 5966.6 | 4 / 5864.2 |
| loseContext | 1 / 1731.2 | 1 / 1175.9 | 2 / 3404 |
| texSubImage2D | 701 / 6137.7 | 698 / 3098.7 | 719 / 4189.5 |
| getActiveUniform | 2490 / 3.3 | 2548 / 12.5 | 2546 / 5.2 |

| Sahne / durum | A1 QA | A2 QA | Production-like |
|---|---:|---:|---:|
| Kaleye hazır (host sn) | 63.634 | 78.209 | 71.669 |
| x754 hazırlık (sn) | 44.039 | 58.160 | 47.759 |
| x754 deneme (sn) | 13.801 | 32.025 | 24.394 |
| x1112 kalibrasyon (sn) | 5.206 | 6.438 | 5.919 |
| x1112 seçilen efekt / basamak | Orta / 3 | Yüksek / 1 | Yüksek / 1 |
| Temel doku tier / DPR / hedef | mid / .92 / 60 | mid / .92 / 60 | mid / .92 / 60 |
| Context (oluşturulan) | 2 | 2 | 3 |
| En uzun long task (ms) | 8416 | 14247 | 8450 |

Üç koşuda 3 trusted click, 0 sayfa hatası, 0 dış istek denemesi,
0 gözlenen GL hatası ve 0 negatif shader/link sorgu sonucu. Final GL
getError=0. Production-like koşuda tüm fazlarda webdriver=false ve
ana renderer.debug.checkShaderErrors=false doğrulandı. Production-like
yolunda shader log kontrolünün kapalı olması nedeniyle negatif shader
durumunun saptanmadığı yorumlanamaz; bunun için QA fixture geçerli.
A1 ve A2 arasında doğal kalite farkı olduğundan doğrudan A/B hız
kazancı çıkarılmaz. A2 ile production-like temel tier, seçilen
efekt kademesi, DPR ve hedef eşittir; yine de tek koşu karşılaştırması
ve farklı QA başlangıç politikası sebebiyle performans üstünlüğü
kanıtlanmaz.

**P6'daki log beklemeleri normal kullanıcı darboğazı olarak raporlanamaz.**
Production-like çağrılar tamamen yok, ancak asıl GPU senkronizasyon
beklemesi getProgramParameter'a kayıyor: x754 sahne 148 / 1329 ms,
deneme 20 / 8391 ms, panel 16 / 570 ms, kale gözlemi 6 / 323 ms.
x1112 ayar fazında tam 2 readPixels (5057.7/5966.6/5864.2 ms);
paneldeki 2 ek okuma neredeyse sıfır süre. Production-like ek context
gerçek cihaz adı sorgusunun WebGL context'i (tek kayıp 325 ms), menü
WebGL2 context kaybı 3079 ms ve kayıp olayı gözlendi. Menüyü
kapatma/bağlam temizleme kaldırılmadı.

Son fixture genişletildi: hem unwrapped hem wrapped gerçek context
restore başarılı, lose/restore birer çağrı ve iki güvenilir lifecycle
olayı görüldü. Oyun kaynağında değişiklik yok. Bir sonraki kontrollü
aday x1112 readPixels öncesi asenkron fenceSync / clientWaitSync ile
GPU tamamlanmasını beklemek olabilir; ölçüm süresi, seçilen kalite,
piksel eşitliği, context restore ve gerçek cihaz davranışı korunmadan
uygulanmamalı. Kayıp bağlamın zorunlu temizliği aynen kalır.
