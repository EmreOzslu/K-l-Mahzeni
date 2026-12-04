# docs/plan · 100 maddelik vizyon planı (V1–V5)

Bu klasör oyunun yapılacaklarının **tek kaynağıdır**. Önceki dağınık listeler (D4_POE2, DI50, PAKET_2, K8–K14, ALFA13) buraya süzüldü ve 100 maddeye indi; ayrıntıları kaynak belgelerinde durur (her maddenin son sütunu nereden geldiğini söyler).

| Dosya | İçerik |
|---|---|
| `V1_canli_dunya.md` | görsel ve his devrimi (animasyon, model, duvar/doku, atmosfer) |
| `V2_sonsuz_yapi.md` | build derinliği ve oyun sonu |
| `V3_akici_arayuz.md` | ilk dakika, kontrol, okunabilirlik |
| `V4_buyuk_dunya.md` | dünya, içerik, birlikte oynama |
| `V5_saglam_temel.md` | performans, mühendislik, yayın |
| `sahip/` `bitti/` `sonek/` | madde başına durum dosyaları (aşağıda) |

## Çoklu yapay zekâ için: çakışmayı sıfıra yaklaştıran düzen
Bütün çakışmalar "birden çok kişi aynı dosyanın aynı yerine yazıyor"dan çıkıyordu. Düzen bunu yapısal olarak engeller:

| Eskiden (çakışırdı) | Şimdi |
|---|---|
| Tek PLAN tablosunda "Kim" ve durum sütunu | Madde başına ayrı dosya: `sahip/V1-03.txt`, `bitti/V1-03.md`. Aynı dosyayı iki dal açarsa **uyarı** (add/add), yoksa hiç çakışma yok |
| PLAN'da elle tutulan "sıradaki sonek" | `python3 tools/plan.py sonek <ad>`: sonek ayırır, `sonek/NN.txt` yazar, main ve dallara bakarak boş numarayı seçer |
| `99zzzzzzzz_ad.js` gibi sonsuz uzayan dosya adı | Yeni modül `src/js/x/<NN>_<ad>.js`; eskilerden sonra, NN sırasıyla yüklenir |
| Herkes `src/style.css`'in sonuna ekliyor | Yeni stil `src/css/<NN>_<ad>.css`; `style.css`'e dokunma |
| `docs/oto/MODULES.md`, `HOOKS.md`, `CSS_AUDIT.md` her commit'te değişiyor | İzlenmiyor; yerelde üretiliyor |
| `index.html` (3,5 MB, üretilen) her işte çakışıyor | `.gitattributes: merge=regen` + `tools/sync.sh`: bizimkini tutar, yeniden derler; çakışma çıkmaz |
| Aynı adlı fonksiyon iki dosyada, sonraki sessizce ezer | Derleme (`build.py --check`) bunu hata olarak yakalar |

## Bir madde nasıl alınır ve biter
```bash
tools/sync.sh                              # main'i al (oturum başında ve ship'ten önce)
python3 tools/plan.py siradaki             # alınabilecekler (bağımlılığı bitmiş, kimsede değil)
python3 tools/plan.py al V3-07             # sahiplen (commit + dal push; başkasındaysa durur)
python3 tools/plan.py sonek ekyog          # yeni modül gerekiyorsa: src/js/x/<NN>_ekyog.js
# ... kodla, tools/perf.py, tools/hud.py ...
tools/ship.sh "V3-07: efekt yoğunluğu ayarı" --perf
python3 tools/plan.py bitir V3-07 "Ayarlar > Görsel, 3 kademe; cihazda ölçülmedi"
```
- Aynı anda iki dal aynı maddeyi alırsa ikincisi `plan.py al` sırasında (fetch sonrası) ya da birleştirmede uyarı alır: **durup başka madde seç**.
- Bir maddenin "Alan" sütunu dokunacağı dosyaları söyler. Alanları kesişmeyen maddeler paralel yapılabilir; kesişenleri aynı oturum sırayla yapsın (paket başlığındaki "Paralellik" notuna bak).
- Madde bitince `bitti/` dosyasına **gerçek cihazda ölçüldü mü** bilgisi yazılır; ölçülmediyse öyle kalır.

## İlk hamleler (önerilen sıra)
1. **V1-01** gerçek cihaz kare dökümü (Emre'nin telefonunda). Bu yapılana kadar V1'in ağır işleri ve V4-01 bekler.
2. **Hızlı kazanımlar, paralel, hemen:** `plan.py siradaki --hizli` (V2-01 V2-03 V3-07 V3-09 V3-15 V3-16 V3-20 V5-13 V5-19).
3. **Doku hattı** (Gemini ile): V1-10 araç, sonra V1-09 doku paketi. Emre görsel modelden doku üretir, araç denetler.
4. **Animasyon köprüsü:** V1-02 → V1-03 → V1-04/05 (aynı rig dosyaları, tek oturum).
5. **Duvar kiti** V1-08 (zindan görünümünü en çok değiştiren tek iş).
6. **İlk dakika:** V3-01, V3-02.
7. **Kayıt güvenliği:** V5-02, V5-03, V5-14 (V4 sosyal işlerinin önkoşulu).

## Bilerek 100'e alınmayanlar ve nedenleri
| Aday | Neden dışarıda |
|---|---|
| G9 Cehennem sürüleri, G34/G35 sınavlar | V2-19 Çukur ile örtüşür; çukur bittikten sonra gerekçelendirilir |
| G14 Aşırı Güç | R2 kusursuz kaçış ve DI2 kırılganlıkla örtüşür; önce denge ölçümü |
| G17 Kaynak kimliği | XL denge işi, tüm sınıfları değiştirir; V2'nin geri kalanı oturunca |
| G18 Sezon mekaniği | Sezon 2 kararı Emre'de |
| G23 Ruh kaynağı | V2-04 (destek yuvası) sonrası |
| G32 Sefer patlatma, G33 Delirium sisi | G33 FPS riski yüksek; ikisi de V1-01 ölçümünden sonra |
| D58 TURN | Ücretli hizmet seçimi Emre'de |
| K8 B32 B34 C36 C37 C43 | İkinci dalga: B32/B34 online düzeltmesi, C36–C37 üs ve hayatta kalma |
| DI50 #23 #27 #31–40 #46 | K8 (online sağlamlık) bekliyor; V4 bitince |
| #47 transmog, D51–D54, C38 art | Emre art işini bekletti ⏸ |
| DOVUS_POSE parçalanma, saplı oklar | V1-07 olarak alındı ama ⏸ onay gerekir |
