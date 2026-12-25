# Ashbelow · GitHub bakım rehberi

[Açık repo örnekleri, Ash Engine ve bakım raporu](GITHUB_UC_HAT.md).

| Yapmak istediğin | Başlangıç |
| --- | --- |
| Oyunu düzenlemek | [Ajan rehberi](../AGENT_QUICK.md), sonra ilgili kaynak ve test |
| Yerelde hızlı kontrol | `python3 tools/build.py --verify --check` |
| Kaynaktan güncel oyun ve atölye çıktılarını üretmek | `python3 tools/build.py --check` |
| Beta, demo ve Android yayın durumunu anlamak | [Yayın rehberi](../WEB_RELEASE.md) |
| Başlangıç ve yayın belgelerinin yerel bağlantılarını kontrol etmek | `python3 tools/repo_links.py` |
| Aracın doğrulama kurallarını test etmek | `python3 tools/tests/build_verify_test.py` |

## Doğrulama ve yayın

- **Doğrulama dosya yazmaz.** Oyun ve editör JavaScript sözdizimini, oyun CSS kurallarını, izlenen oyun HTML’inin kaynakla eşleşmesini ve HTML’deki 399 harici sesin mevcut ve boş olmamasını kontrol eder. Ses sayısı sürümle değişir. Eksik bir ses sessizce üretilip hata gizlenmez. Cihazda oynanış, ses lisansı, ses kalitesi ve fiziksel FPS bu kontrole dahil değildir.
- **Gereksiz web dağıtımını önle.** Yalnız `README.md`, `README.tr.md`, `AGENTS.md`, `docs/AGENT_QUICK.md` veya bu bakım/üç hat rehberi değişirse web yayın işi açılmaz. Bu belgeler açık ve kapalı oyun paketine girmiyor. `docs/**` topluca hariç tutulmaz: paketlenebilen sanat ve hikâye içeriği var. Oyun ve dağıtım dosyaları hâlâ mevcut yayın hattına girer; elle çalıştırma korunur.
- **Hızlı otomatik kontrol yazma yetkisi istemez.** Aynı dal ya da PR’da eski derleme kontrolü yeni koşu geldiğinde iptal edilebilir. APK yayın koşusu yarıda kesilmez ve yayın yalnız `main` üzerinden çalışır.
- **APK imzası değişmez.** Mevcut imza okunamazsa yayın durur; aynı uygulama kimliğine yeni bir anahtar üretilmez. İmza dosyasını ve parolayı sohbet, issue, PR, log veya Git geçmişine koyma. Uzun vadede mevcut anahtarı ve parolayı korumalı Actions ortam sırlarına taşı; anahtarın parmak izini doğrula, taşıma tamamlanmadan eski kaynağı kaldırma. Bu bakım sır taşımaz ve gerçek APK yayını yapmaz.

## Temizlik kararları

17 Aralık 2026 tabanı: `158581c` · 3.869 izlenen dosya, 177.475.484 ham bayt. `assets/` 112.552.621 bayt, `docs/` 31.283.631 bayt. Bu, Git geçmişi, klon indirmesi veya oyuncunun indirdiği paket boyutu değildir.

- APK/AAB, yerel imza ve ortam dosyaları Git dışında; örnek ortam dosyaları izlenebilir.
- Büyük model, sanat ve türetilen HTML dosyaları silinmedi ya da taşınmadı. Özellikle bağımsız demo, editör ve oyun çıktılarının tüketicileri aynı değil. Git LFS veya geçmişi yeniden yazma bu turda uygulanmadı.
- Yedi canlı kullanılan ses dosyasının içeriği, eski dosya adındaki özete eşleşmiyor. Mevcut sesleri değiştirmeden önce köken, lisans, kullanım ve yeniden paketleme etkisini ayrı incele. Eksik/boş dosya kontrolü, bu sesleri değiştirmez veya onaylamaz.
- Android’in sabit `apk-latest` etiketi hâlâ mevcut yayın akışını kullanır. Tamamen kesintisiz yayın değiştirme ve gerçek Android yükseltme ayrı doğrulama işidir.

Tetik ve yetki davranışı: [GitHub Actions iş akışı sözdizimi](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax).

## İki ajan dalını güvenle bir araya getirme

1. Önce güncel main'i, incelenecek dalı ve `ops/ajan-kilitleri` dalını fetch et.
   Kilit dalı yalnız koordinasyon metadatasıdır, oyuna merge edilmez.
2. Kaynağa yazmadan önce `python3 tools/hybrid_guard.py origin/claude/DAL`
   çalıştır. Birden çok dal aynı komuta verilebilir; `--json` bütün yolları
   gösterir. Ortak ata bulunmazsa daha fazla geçmiş al, zorla birleştirme.
3. `already_in_main` veya `no_distinct_source` yeniden uygulama gerektirmez.
   `review_required`: canlı kilit, aynı dosyanın iki farklı düzenlemesi,
   sonek rezervasyonu, yeni modülün eski soneki kullanması veya büyük/küçük
   harf eşleşmesi. Sonek incelemesi tek başına hata değildir; genişletilen
   çok parçalı modülleri kontrol et. Yalnız rezervasyon henüz teslim değildir.
   Üretilen HTML ve modül haritasını kaynak değişiklikleriyle karıştırma:
   birleşmiş kaynaklardan yeniden üret.
4. `candidate_requires_tests` sadece ön incelemedir, merge izni değildir.
   Semantik kanca/özellik etiketlerinin çakışmadığını, kaynak/ağaç ve
   oynanış testlerinin eşleştiğini doğrula. Tam yayın öncesi main'i tekrar
   al; main ilerlediyse değişikliği yeni main üzerinde yeniden dene.
5. Derleme kontrolü artık kaynak JS, CSS ve şablonda kalan Git birleştirme
   işaretini dosya/satırla reddeder. Ham işaretleri saklamak yerine çöz;
   istemeden geçerli bir kuralı silme.

### Paralel modül numarası: merkezî rezervasyon

Yeni iş için önce güncel `main` ile görev dalını eşitle, sonra `python3 tools/plan.py sonek modul_adi` kullan.
Komut bütün görünür kaynak ve rezervasyon numaralarını tarar, `ops/sonek-rezervasyonlari` dalındaki
`reservations.json` kaydına normal fast-forward ile ekler. İki eşzamanlı işlem aynı üst commit'ten
numara alırsa yalnız biri kabul edilir; diğer işlem güncel kaydı tekrar okur ve yeni numara alır.
Kayıt ağ hatasında kapalı kalır; yanıt kaybolursa kendi kimliğini merkezden doğrular.
Atanan numara görev dalı yazılamasa bile tekrar dağıtılmaz. Bu ops dalını silme veya main'e birleştirme.
Eski betiği kullanan oturumlar merkezî rezervasyonu atlayabilir; herkes betiği güncellemeli.
Birleşmeden önce `tools/hybrid_guard.py` ve kaynak/kanca kontrolleri de uygulanmaya devam eder.
Yerel doğrulama: `python3 tools/tests/test_suffix_reservation.py`.
