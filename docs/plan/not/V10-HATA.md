# V10-HATA · Garip hatalar: uzayan üçgen, görünmez düşman, düşük kalan kalite

| Belirti | Kök neden | Çözüm |
|---|---|---|
| Üçgenler ekranı kaplıyor (ölen düşman) | Eski kod uçan kafa için kafa kemiğini iskeletten söküp sahneye atıyordu; 760 gövdesi tek deri, boyun üçgenleri 45 m'ye kadar gerildi | 1015: kemik yerinde kapanır, uçan kafa ayrı ağ |
| Üçgenler uzuyor / patron küçülüyor (canlı) | Kadraj dışında temel animasyon atlanır, saran katmanlar eklemeye devam eder; 971 diz çökme her karede birikirdi (kalça −50 m) | 1015 kapısı + 971 `diz` tekrar yazmaz |
| Kalabalıkta görünmez düşman | three r147 `_maxInstanceCount` ilk bağlamada donar, 8'den fazlası çizilmez | 1011 kapasite büyürken sıfırlar |
| Dövüşten sonra kalite düşük kalıyor | Yöneticiler kademe başına 12–18 sn bekliyordu | 1015 `cabuk`: pay varsa ~2 sn'de iki kademe; yine düşerse 30 sn eski kural |
| Panel arkasında çatlak nokta | Dünya çizilmezken ekran kartı tamponu boş/yarım kalabilir | 1015 son sağlam kareyi ayrı tuvalde tutar |

- Bekçi: ana kemik 3 birimden çok kaçar ya da NaN olursa o karede yerine konur, `__km1015()` sayar. Bot testinde 0 onarım beklenir.
- Kapatma: `?c1015=0`. Test: `tools/tests/saglik1015_web.py mob|pc [kat] [kapali]`; `kapali` kırmızı yanmalı.
- Cihazda ölçülmedi. Panel çatlağı bizde üretilemedi; yalnız olası neden kapatıldı.

## 2. aşama
- 1016 hata defteri: `build.py` boş `catch` bloklarına `KH(hata)` ekler; `__hatalar()` ileti, kaç kez ve ilk yeri verir. Dışarı veri gitmez.
- Defterin ilk bulgusu: 590'ın telefondaki ağır vuruş uyarısı düşman listesi yerine örs eşyasını (`ENS`) geziyordu, her karede sessizce hata veriyordu ve hiç çalışmamıştı. `Z.enemies` oldu.
- 90_flow10: patron ölünce tehlike listesi döngünün ortasında boşaltılmaz, süresi bitirilir.
- 688: portre ekrandaki boyuna yüksek kaliteyle indirilir (PC'de kırık parlak kenar).
- `saglik1015.yml`: main'e her gönderimde bot telefon ve PC kipinde oynar. Android ve web yayın akışları başka oturumun kilidinde: bot kırmızı yanar, yayını kendisi durduramaz.
- 971/860 `temizle`: uyarı listesi (`Z.tele`) kendi döngüsü içinden kısaltılmaz; uyarı susturulur, `after(0)` ile çıkar.
- 98_town10 (FERAH-456 kilidinde) halkı karelere yayıyordu; 1015 dışarıdan sarıp giriş karesinde kurdurur. Kasaba perf kapısı: ısınma takılması 6-8'den kapı sınırına iner; oturmuş kasabada 0.
- İç içe ölümde (ölüm efekti içinden ikinci ölüm) kafa koruması atlanıyordu; kapandı. Kemik başka yoldan sahneye kaçarsa bekçi o karede geri takar.
- Açık: botta bir kez ölü kralda 8,5 m üçgen görüldü, sonra 8 turda çıkmadı; bot artık ağ ve kemik adını yazar.
- Yayından önce yerelde: `km-beta-stage.yml` ilk iki adımı (critical_regression dahil).
