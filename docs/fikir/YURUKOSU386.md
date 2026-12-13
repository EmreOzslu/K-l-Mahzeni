# 386 · Kül Şövalyesi: yürüyüşten koşuya

Yalnız sakin kasabada başlangıç ekipmanlı oyuncunun yerleşmiş Omuzlu yürüyüşten (1,64–2,23) bir sonraki karede aynı yönde koşuya (3,85–5,40) geçişi. Yavaş gaz verme, sıfırdan koşu, fren, dönüş, diğer sınıflar ve NPC’ler bu klibe sayılmaz. Düşük grafik, azaltılmış hareket veya `SET.yurukosu386=false` eski yolu korur.

## Kaynak ve uyarlama

[ACCAD Open Motion Project, The Ohio State University](https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). `Male1_C05_WalkToRun.bvh` SHA-256: `91eeb473862d4eb1fb02a545b32fac14b422bfabb56abf1d6509b2f449f01cb4`. 30 Hz, sıfırdan sayılmış 27–56 aralığı. Ön örnekler giriş payıdır. Son kare başa sarmaz.

Kayıt düzleştirildi, filtrelendi, oyun iskeletine uyarlandı ve sıkıştırıldı. Bir önceki görünen adımın alçak bileğine göre kaynak veya yansısı seçilir. **Tek geçiş**: iki başlangıç ayağı ayrı hareket değildir. 20 kemik ve görsel yükseklik, 156 ms giriş ve 177 ms çıkış dahil 510 ms sürer. Önceki bilek dünya uzayında tutulur; ikinci ayağın basışı kaynak parmak hızından ve yerden yüksekliğinden çıkarılır. Kısa gaz kesildiğinde ilk destek ayağı ve salınan ayak sıradaki basışa zorlanmadan güncel poza döner. Yer ve ekipman sınırları en son uygulanır. Yön veya hız kesilirse en çok 168 ms içinde alttaki güncel harekete dönülür; eylem, durum ve erişilebilirlik engelleri hemen devralır. Oynanış köküne hareket yazılmaz.

## Tekrar üretme ve sınama

```sh
export KM_386_ARCHIVE=/path/to/Male1.zip
python3 -B tools/mocap_yurukosu386.py --archive "$KM_386_ARCHIVE"
python3 -B tools/build.py --check
node tools/tests/yurukosu386.cjs
python3 -B tools/tests/game_yurukosu386.py
KM_386_ALTERNATE=1 python3 -B tools/tests/game_yurukosu386.py
KM_386_CUTS=1 python3 -B tools/tests/game_yurukosu386.py
KM_386_EARLY=1 python3 -B tools/tests/game_yurukosu386.py
KM_386_SHOTS=1 KM_386_PROOF=/tmp/c05 python3 -B tools/tests/game_yurukosu386.py
```

Python: NumPy, SciPy, Playwright ve Chromium. `KM_CHROMIUM` farklı tarayıcı yolunu seçer. Arşiv olmadan tarayıcı testi çalışır fakat BVH ile faz kıyasını atlar.

## Ölçüm

851×393 Chromium, yeni oyun → Şövalye → kasaba. Standart yol ve kesme denemeleri engelsiz test hattında; görüntüler gerçek kasaba yolunda. Anlık 60 Hz adımlar, fiziksel cihaz veya FPS testi değil. Destek göstergesi aynı ayak alçakta kaldığı ardışık örneklerin XZ mesafesi; basış değişimi ve yukarıdaki ayak sayılmaz.

388 sırt kalkanı ve 389 koşusuyla standart 35 karede destek göstergesi p95 0,0914 → 0,0504; tepe 0,3405 → 0,0952; en yüksek eklem değişimi 42,51° → 20,96°. Tam ağırlıktaki 10 karede baş, omuz, dirsek ve iki dizin göreli derinlik serileri kaynakla r ≥ 0,996. Üç ek giriş ve üç hız kesmesinde aynı göstergelerin her biri iyileşti. Kalkanın sırt bağlantısı, oyun konumu, hız, kamera ve yürüyüş/koşu saatleri karşılaştırılır. Dirsek üstündeki eşit olmayan ölçek nedeniyle kalkanın dünya dönüşü eski pozla aynı sayılmaz: bağlantı noktası, hedef açıdan sapma, ardışık dönüş ve ölçek sıçraması ayrı sınanır. C05 etkinken mevcut yerel matrisin kutupsal dönüşüne klip ağırlığıyla yaklaşılır. Sırt yuvası, ebeveyn, ölçek ve 388’in geri alma yolu korunur. 3, 4 ve 6 karelik gaz kesmelerinde kalkanın en büyük ardışık dönüşü 3,52° → 1,05° oldu.
