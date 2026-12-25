# Ashbelow · Kalabalık savaş çizim havuzu · 25 Aralık 2026

## Kök neden
- 17'nin ortak gölge/can çubuğu InstancedMesh havuzu bir kare içinde 64 kapasitesinden büyürken önceki örnekleri atıyordu. 67 aynı geometri ve malzeme gölgesiyle gerçek three.js r147 host testinde ilk kare **3/67**, ikinci kare 67/67. Can çubuklarında da aynı yol kullanılır.
- Büyütülen havuz önce o karede yazılmış instance matrislerini ve sayacı koruyor. Geometri, malzeme, renk, görünürlük, sıra ve oyun durumu değişmez.
- Aynı düşmanın doğrudan kardeş gölgesi ve can çubuğu görünürse kökün ve ebeveynlerinin matrisleri önce gölge için zaten güncel. Yalnız standart, doğrudan kardeş/alt düğümü olmayan gölge ve değişmemiş havuz yolunda ikinci ebeveyn zinciri yeniden hesaplanmaz. İç içe yerleşim, özel matris yöntemi, yeni/yeniden büyüyen havuz tam yolu kullanır.

## Kanıt
- `node tools/tests/fps_bars17.cjs`: 1/64/65/67/130/250 gerçek Three örneği, aynı referans matrisleri ve çizim sırası; hareket eden ebeveyn, dönen çubuk, gizli/ölü düşman ve özel/nested matris yolu. İlk büyüme 3→67. 67 düşman ve görünür çubukta matris zinciri çağrısı **670→469** (%30 daha az). Sıcak 300 karelik küçük host ölçümlerinde çoğunlukla ~29–30 ms→27–29 ms (yalnız bu işlem, fiziksel FPS değil). Ayrı tarayıcı gerçek sahne doğrulaması aşağıda.
- Gerçek 67 düşmanlı / 70×88 tohumlu sahne, 1. mahzen: PC LOW ve Android profilinde soğuk ve ikinci havuz matrislerinin tümü birebir. Gölge ve iki ana çubuk grubunda ilk kare 67/67; kahraman görünür; PC 223.610 aydınlık piksel, Android 1.288.204; WebGL ve JS hatası 0. Bu yazılım çizici doğrulamasıdır, gerçek cihaz FPS'i değildir.
- Ayrı bir önceki 1015 iğne denemesinde kemik güvenlik denetiminin veri biçimi değiştirildi. 100 arıza senaryosu eşit olsa da gerçek tarayıcıda hız kazancı tutarlı olmadı; üstelik iki koşunun çizim sayısı eşleşmedi. Bu aday **yayınlanmadı**.
- 62/62 kritik host paketi, build --verify ve 473 belge bağlantısı geçti. Bu paket çözünürlük, ışık, animasyon, düşman sayısı ve oyun kurallarına dokunmaz.
