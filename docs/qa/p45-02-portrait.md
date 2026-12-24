# P45-02 · Yontu 760 doku geçişi

Bir kalite hatası (performans sayısına katılmadı). Three.js r147 + WebGL2, ilk 4×4 renkli yer tutucuyu GPU'da immutable olarak ayırdıktan sonra 1024×1024 portre atlasını aynı depoya yüklemeye çalışıyordu. Doğal yükleme zamanına bağlı GL_INVALID_VALUE (1281) ve bozulan atlas. Yükseklik/genişlik değişiminde eski GPU kaynağı bırakılır; aynı Texture nesnesi, kaynak URL, shader, sampler ve materyal kimlikleri korunur.

## Kanıt

`KM_CHROMIUM=<Chromium> python3 tools/tests/p45_02_portrait_web.py <eski-derleme> <yeni-derleme>` gerçek oyun sayfasından YONTU760 materyalini çağırır. Portre WebP yanıtı ilk GPU yüklemesi sonrasına ertelenir. Her iki başlangıç 4×4, iki ortak materyal aynı gerçek texture kimliği, GL0; atlas 1024×1024. Önce: GL1281, eski GPU deposu kalır, bağımsız doğru atlas örneklemesine göre 16.384 RGBA kanalının 12.129'u farklı. Sonra: GL0, eski depo silinmiş/yeni depo canlı, 16.384 kanal birebir, 3.178 referans renk. Chromium 151.0.7922.34 + SwiftShader; gerçek cihaz/FPS iddiası yok.
