# P10 · Fixed composer pass compile-only prewarm pilot

P9 gerçek 10 geç doğan materyali (8 bloom + 2 fullscreen pass) ayırdı.
P10 başlangıç yerel exact QA snapshot 4250221a370c1715575ff2ec950e1b378b871bcc, exact
baseline HTML a97845735dcd92ad9883850d2fc740cc85d81e3f4ec0cdc08a0703ba5a3e1192.
İzole kaynak ve varlık kopyasının baseline build'i birebir aynı HTML.
İzole aday HTML ac1f4c9139320e76f3818acbe257c539d9d921199e6c15b86ab28549cc223850.
Aday yalnız x754'ün doku aşamasından önce, geçerli yükleme job'ı
altında compile-only yardımcı çağrısı. Main veya canlı oyun değişmedi.

## Koruma

Yalnız r147, ekran çıkışı olan tanınan composer pass listesi:
RenderPass, UnrealBloomPass, ShaderPass. Disabled pass atlanır,
unknown active topology reddedilir. Gerçek material/FS quad ve
actual bloom hedefi veya composer read/write buffer/screen kullanılır.
Horizontal/vertical aynı encoding+screen/target tipi ise tek compile.
Composer read/write pointer'ları simüle edilir ama değiştirilmez.
Mevcut x674 compile wrapper desktop hedefini zorladığı için native
C674 referansı yalnız bu bilinen pass'lerde kullanılır.
Uniform/defines/material ayarları değişmez; gerçek quad materyali
compile süresince geçici atanır ve finally restore edilir. Draw yok;
eski render target, cubeface/mip ve default viewport/scissor geri
yüklenir. Context loss/abort, job, Z, composer kimliği, viewport,
DPR ve enabled pass listesi her yield arasında korunur.
10 materyal en çok 20 iş sınırına bağlı, frame başına bir compile.
Gerçek GL uniform sorgusunu yeni baştan ertelemek değil, mevcut
shader program creation/link komutlarını daha erken çalıştırma
deneyi. Tamamlanma garantisi yok; shader cache patlatma veya
shader error kontrolü kapatma yok.

VM: 5/5 guard, topology reject, no render, state restore, loss/abort.
Gerçek patched r147 fixture (128×96): A/B 49,152 RGBA byte tam
eşit, 10/10 prewarm program key gerçek draw ile aynı, program
sayısı11/11, aynı memory/resource sayıları ve renderer/pass
durumu, GL0, context restore true her iki koşul. Ancak tek fixture
host süre: A draw359ms; B pre32.4+draw505.8ms, hız iddiası yok.
Adayın gerçek runtime ölçümü A/A/B ve kalite kararından önce
kabul edilmez; test fixture gerçek tam oyun pixel parity değildir.

Actual browser runs use P9 diagnostic source and P7 native calls,
local production-like path navigator.webdriver=false only;
static assets copied once, same scene entry trusted controls, no
live accounts/remote endpoints. All timing software SwiftShader
host only. Physical FPS not measured.

## Gerçek A/A/B sonucu: RED

| Ölçüm | A1 | A2 | B aday |
|---|---:|---:|---:|
| Menü göründü (kümülatif host sn) | 8.370 | 11.603 | 15.272 |
| Karakter ekranı | 12.524 | 16.055 | 18.508 |
| Gemi intro | 17.405 | 21.906 | 24.387 |
| Kale kartı kayboldu | 87.124 | 93.642 | 96.899 |
| Kale gözlemi bitti | 99.539 | 109.156 | 109.002 |
| x754 tam hazırlık (sn) | 62.678 | 64.700 | **tamamlanmadı** |
| doku | 7.483 | 7.433 | 22.082 |
| sahne | 9.890 | 11.337 | 33.639 |
| deneme | 31.578 | 14.532 | aşama tamamlanmadı |
| panel | 2.407 | 22.993 | yapılmadı/kayıt yok |
| ayar | 11.207 | 7.793 | yapılmadı/kayıt yok |
| Deneme native getProgramParameter | 20 / 11801 ms | 20 / 9890.9 ms | 20 / 222.7 ms |
| Deneme aşamasında doğan yeni shader | 10 | 10 | 0 |
| En uzun long task ms | 11878 | 21573 | 28159 |
| EventTiming max ms | 784 | 600 | 4680 |

B kendi warmup kaydı ok=true/n=10/ms=160. A1'in 10 fixed pass
materyal shader kaynak fingerprint'lerinin tümü B'de daha erken
doku fazında doğmuş, denemedeki 10 ACTIVE_UNIFORMS ve 10
ACTIVE_ATTRIBUTES sorguları o önceki programlara atfedilmiş.
Bu gerçek native kuyruk/edinim sinyali yaklaşık %97–98 azalma,
ancak **yalnız deneme sorgu elapsed**. Tam hazırlık/oynanış FPS
iyileşmesi olarak kullanılamaz. A1/A2 aynı kalite kararını ölçtü:
High effect step1, base mid, DPR.92, target60. B aynı ilk ayarı
gösterdi fakat kalibrasyon `olcum=[]; sure=0`; ölçülmüş kalite
kararı eşitliği yok. Üç koşuda 3 trusted click, 0 page/GL
error veya dış deneme, final getError0; hata olmaması hazırlığın
tamamlanması anlamına gelmez.

B'de kart kaybolurken ve 12 saniyelik gözlem sonunda x754
`on=0; pct=94; toplam=null`, aşama listesi sahnede bitmiş,
deneme/panel/ayar sonu mevcut değil. x297 watchdog kaynak kodu
`max(0,duration(q)-q.elapsed)+(prep?60000:8500)` sonrasında
`retire(q)` çağırır; `retire` kartı kapatır ve prep.bitti
ile on=0 yapar. Yeni giriş için 4200+60000 ms; B'nin
tamamlanmış aşamalarının toplamı ~62.332s, 94% sınırına gelince
kartın kaybolması watchdog davranışıyla tutarlı. Doğrudan timeout
event/mesajı kaydedilmedi, kesin watchdog teşhisi diye sunulmaz.
B'de başlangıç menü de A1/A2'den daha yavaş; süreç/host yükü
değişkenliği ve eksik hazırlık sebebiyle toplam kazanç ölçülemez.
Watchdog süresini artırmak, yüzdesini değiştirmek veya kalibrasyonu
atlamak bu reddi çözmez ve önerilmemiştir.

### Negatif gerçek fixture

QA shaderDebug=true, bilerek geçersiz fragment/link: hem A hem B
LINK_STATUS=false, native program log mevcut, diagnostics.runnable
false, 1 shader error console; aday warm n=1. Hata saptama
kaldırılmadı. Pixel/resource/context fixture ve 5 VM koruma testleri
geçse de tam oyun hazırlık/kalite paritesi geçmedi.

**Karar:** hiçbir runtime patch main'e önerilmedi. İzole candidate
kaynağı deneye aittir. Bir sonraki güvenli test: gerçek yükleme
watchdog retire nedeni / ticket ve toplam hazırlık completion
kanıtı ayrı diagnostic ölçüm; aynı host yükünde sıralı A/B/A veya
B/A/B, doğal kalibrasyon olcumu ve zorunlu prep 100% + aynı
kalite kararı kapısı. Ancak o durumda precompile toplam etkisi
değerlendirilebilir. Mevcut oyun korundu. Fiziksel FPS yok.
