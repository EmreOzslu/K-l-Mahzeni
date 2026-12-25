# V10-KANSIZ-1133 · Kansız iniş (öneri 23)

**Ne:** Kuyunun ağzındaki düğüm direğine kılıcını bağlarsın, elli katı kimseyi öldürmeden inersin. Bağlıyken kimse senden ya da yanındakinden yara almaz.

**Beş tuş değişir:** taş at (ses fark etmemiş olanları oraya çeker), uzat (malı ver), sin (görülme menzili yarıya iner, yavaşlarsın), kül serp (çevrendekiler izini kaybeder), söz ver (malın yoksa borçlanırsın).

**Altı aile**, gövde türüne göre: Leşler, Kemikler, Taşlar, Soluklar, Cüppeliler, Hayvanlar. Her biri bir mal ister, karşılığında bir sonrakinin istediğini verir; döngü kapalıdır. Seçkinler iki mal ister. Alan aile üyesi ve dokuz karo içindeki soydaşları o katta bir daha saldırmaz.

**Ahit:** beş takas. O aile kalıcı olarak saldırmaz. Aileler üç rakip çifttir (Leş ile Hayvan, Kemik ile Taş, Soluk ile Cüppe): biriyle ahit kurarsan rakibi seni daha uzaktan fark eder ve mal almaz. En çok üç ahit olur.

**Söz:** en çok iki borç, vadesi üç kat. Tutulmazsa o ailenin güveni sıfırlanır, üç kat iz sürer.

**Patron:** her hamlesinden sonra soluklanır; o sırada yanında durursan konuşur. Lord üç, 25 ve 50. kat patronu dört söz söyler. Sonunda bir bedel ister: lord üç mal, 25. kat direkteki silahın, 50. kat adın (karakterin adı Adsız olur). İlk ikisinde yerine canın %6'sı verilebilir, düğüm çözülene kadar geri gelmez. Vermezsen düğüm çözülür. Çıkış ve kat kaydı 971'in bağışlama akışından geçer, ganimet yoktur.

**Sayım:** katlar sırayla sayılır. Düğümü çözünce sayı son onluğa iner, ahitler kalır. Ölmek sayıyı bozmaz. 50'den sonra ahitler kılıç elindeyken de sürer; o aileden birini öldürürsen bozulur.

**Güçlü oyuncu:** bağlıyken her darbe en az canının %5'ini ister (patronda %7), yoksa üst seviye ilk katları yürüyerek geçerdi.

**Dosyalar:** `src/js/x/kansiz1133/1133a_ahit.js` (kurallar), `1133b_eller.js` (tuşlar, algı, takas, patron), `1133c_yer.js` (direk, pencereler), `src/css/1133_kansiz.css`, `tools/tests/kansiz1133_web.py`. Kayıt `P.k1133`. Yeni sarmalayıcı yok; `skillYerine`, `preHit`, `hit`, `hurt`, `kill`, `bolge`, `XTICK`, `HAMLE980.gorsel` kullanıldı.

**Bilinen sınır:** Elli katın baştan sona geçilebildiği insanla denenmedi; kurallar, bir lord ve 50. kat patronu otomatik testle geçildi. Kendi kendine ölen düşmanlar (tuzak, birbirleriyle kavga) pencerede ayrı yazılır, sayıyı bozmaz. Ortak oyunda işlemez. Kapatma: `?c1133=0`.
