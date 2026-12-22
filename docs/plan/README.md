# docs/plan · tek iş listesi (V1–V7)

Oyunun yapılacaklarının **tek kaynağı** burası. Eski listeler (D4_POE2, DI50, PAKET_2, ALFA13, PLAN §1b N01–N20) buraya süzüldü; kaynak belgeler `docs/arsiv/`'de, her maddenin son sütunu nereden geldiğini söyler. Durum: `python3 tools/plan.py durum` · sıradaki: `plan.py siradaki [--hizli]` · tek madde: `plan.py bak V7-04`.

| Dosya | İçerik |
|---|---|
| `V1_canli_dunya.md` | animasyon, model, duvar/doku, atmosfer |
| `V2_sonsuz_yapi.md` | build derinliği, oyun sonu |
| `V3_akici_arayuz.md` | ilk dakika, kontrol, okunabilirlik |
| `V4_buyuk_dunya.md` | dünya, içerik, birlikte oynama |
| `V5_saglam_temel.md` | performans, mühendislik, yayın |
| `V6_canli_beden.md` | anatomi, duruş, giysi, malzeme (✅ tamam) |
| `V7_istekler.md` | Emre'nin istekleri (eski N kodları + açık hata istekleri; eşleme tablosu dosyanın başında) |
| `V8_yol_haritasi.md` | 20 kritik geliştirme (2026-12-12 denetimi); sırayla yapılır, ChatGPT/Codex kuralları dosya başında |
| `sahip/` `bitti/` `sonek/` | madde başına durum dosyaları (elle düzenleme; `plan.py` yazar) |

## 5 faz · önerilen çalışma sırası (2026-12-07)
Her faz **yeni oturumda**: planı Opus çıkarır, uygulamayı Sonnet yapar, çeviri/belge Haiku. Faz sonunda gerçek harcamayı `docs/oto/EKONOMI.md`'ye yaz. Tahminler kaba (Pro 5 saatlik pencere).

| Sıra | Faz | Maddeler | Tahmin |
|---|---|---|---|
| 1 | **Arayüz ve kontrol** (ucuz, görünür) | V7-04 V3-14 V3-07 · V7-03 · V7-02 V3-10 V3-11 V3-12 · V3-06 (demirci akışı) V3-15 · V7-05 V2-02 V3-17 · V3-09 V3-18 V3-19 · V3-02 V3-13 | 6–10 sa · ~1–1,5 pencere |
| 2 | **Beden ve animasyon** (en büyük şikâyet) | V1-02 → V1-03 → V7-11 · V7-12 | 6,5–10 sa · ~2 pencere |
| 3 | **Mekân cilası** | V1-08 + V7-07 · V1-09 V1-15 V1-16 · V7-08 V7-09 V7-06 · V7-10 (en sona) | 9–13 sa · ~2 pencere |
| 4 | **Build ve oyun sonu** | V2-04 V2-06 V2-07 · V2-08 V2-09 V2-03 V2-13 · V2-16 V2-17 · V2-15 V2-18 | 14–20 sa |
| 5 | **Temel ve yayın** | V1-01 (Emre'nin cihazı) · V7-13 V5-04 V5-03 V5-15 V5-14 · V5-07…V5-11 V5-20 · V5-05 V5-06 · V5-12 V5-13 V5-16…V5-19 | 18–28 sa |
| sonra | **Büyük ve riskli** (Emre "başla" deyince) | Açık dünya V4-01 V4-02 V4-10 V4-06 · olaylar V4-05 V4-07 V4-12 V4-11 · çok oyunculu V4-13…V4-20 · three.js geçişi V5-01 | toplam kotanın yarısı |

## Çoklu oturum düzeni (neden çakışmaz)
Madde durumu ayrı küçük dosyalarda (`sahip/`, `bitti/`); yeni modül `src/js/x/<NN>_<ad>.js` (`plan.py sonek`), yeni stil `src/css/<NN>_<ad>.css`; `index.html` ve `docs/oto/*` üretilir (`merge=regen`, `tools/sync.sh`); aynı adlı fonksiyon derlemede hata verir. İki dal aynı maddeyi alırsa ikincisi uyarı alır: başka madde seç. "Alan" sütunu kesişmeyen maddeler paralel yapılabilir.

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
