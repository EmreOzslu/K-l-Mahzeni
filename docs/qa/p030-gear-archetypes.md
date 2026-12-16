# P030 · Karar değiştiren altı ekipman arketipi

Yeni eşya kimliği, düşüş şansı, kayıt alanı, GLB veya ikon eklenmedi. Mevcut silah ailesi, tanımlı gövde zırhı ve botun en düşük eşya seviyesi yapıyı belirliyor. 10'da oyun kuralı açılır; 100'de aynı karar daha etkili olur, silah ipucunda usta simgesi ayrılır ve uygun grafik ayarında yalnız tetiklenince kısa bir mühür görünür. Sadece normal solo oynanış, gerçek beceri ve isabet geçerli; beş saniyede en fazla bir tetiklenme. Temel hasar, başlangıç kaynakları ve ortak oyuncuların sonuçları değişmedi.

| Sınıf / yapı | Oyuncunun kararı |
|---|---|
| Şövalye / Nöbetçi | Kalkan Hücumu isabetinden sonra Ezici Darbe'ye dön. |
| Şövalye / Kül Kasabı | Balta ya da gürzle Ezici'yi iki farklı hedefe oturt; az can geri al. |
| Şövalye / Koru Yaran | Ağır kılıçla Kül Hamlesi'ni isabet ettir, Kasırga'ya daha erken dön. |
| Cadı / Fırtına Dokuyucu | Değnekle Buz Halkası'na iki hedef al; Zincir Şimşek beklemesini kısalt. |
| Cadı / Köz Yazmanı | Asayla Ateş Topu'nun tutuşturmasını değerlendir; az mana geri kazan. |
| Cadı / Kırağı Yörüngesi | Küreyle soğuk durumundaki hedefi zincirle, Işınlanma'yı daha erken aç. |

[Titan Quest II'nin yayıncı brifinden](https://thqnordic.com/news/mastery-mind-titan-quest-ii-shares-details-about-skills-modifiers) alınan tasarım ilkesi: oyuncunun ekipman/beceri kararı yalnız göstergeyi yükseltmemeli, savaşta ne zaman ve nereye hamle yaptığını değiştirmeli.

Doğrulama: `node ops/cloudflare/account/gear-archetypes-checks.mjs`. Birim: yanlış slot/sınıf ve seviyeler, soğuk gereksinimi, aynı tetikleyicinin tekrar tüketilmemesi. Yerel Chromium/SwiftShader: her sınıfta üç aile, Lv9/10/100; normal bedeli ödeyen gerçek beceri çağrısı, kontrollü hedef temasları, aynı hedefi tekrar saymama ve farklı iki hedef gerektiren etkiler. Giyilen ekipman verisi değişmedi ve mevcut ipucunda derece etiketi doğruydu. Tam karşılaşma dengesi, gerçek cihaz kare süreleri ve yeni zırh geometrisi bu işin kanıtı değildir.

Geri alma: `patchGearArchetypes030` importu ve çağrısı kaldırılır. Kayıt göçü olmadığından eski ekipman aynı kalır.

Ek prova: Ezici Darbe ve Buz Halkası'na müdahale etmeden, iki canlı yerel hedef ve mevcut temas zamanlayıcısıyla ilgili davranışlar gerçekten tetiklendi. Lv100 Şövalye iki isabetten sonra can yeniledi; Lv100 Cadı iki isabetten sonra Zincir Şimşek beklemesinden 1,35 sn kazandı.
