# Özellik kapatma anahtarı kayıt koruması

25 Aralık 2026. 1141 Aşağı Şehir dahil dokuz özellik, kapatma anahtarı açıkken PERSIST listesine kayıt alanını eklemiyordu. Bu durumda hem yükleme hem sonraki kayıt sırasında alan yok oluyordu.

Güncel d23ed2d üzerinde yerel Chromium ile sentetik kayıtta gerçek loadSave / __saveNow turu. Normal URL: 9/9 alan aynı, karakter adı korundu. `?c1141=0&c1133=0&c1104=0&c995tempo=0&c721=0&c813=0&c970=0&c971=0&c804=0`: 0/9 alan yüklendi ve 0/9 tekrar yazıldı; JS hata yok. Alanlar: k1141, k1133, k1104, tempo995, kills721, sut813, guc970, bag971, nef804.

Düzeltme yalnız PERSIST kayıt alanı üyeliğini özellik açık/kapalı durumundan ayırır; özellik davranışı, kanca ve ayarlar değişmez. Hiç var olmamış alan yine JSON'da yazılmaz. Geçmişte silinmiş ilerlemeyi otomatik geri getirmez. Gerçek kullanıcı kayıtlarına dokunulmadı. Native test `tools/tests/feature_off_save_web.py` hem açık hem kapalı URL, kayıt alanı tekilliği, kapalı davranış ve aynı karakter kimliği ile gerçek save/load kontrolü yapar.

Düzeltme sonrası native iki URL: 9/9 alan hem yükleme hem yazmada birebir; tüm sorguda kapatılması beklenen sekiz açık API davranış kapısı false, aynı karakter adı, yinelenen kayıt alanı 0 ve JS hata 0. 995 C9 regresyonu önce eski `persist:false` beklentisi yüzünden kırmızıydı; yalnız kalıcı kayıt üyeliği beklentisi düzeltildi. 12 kombinasyon, kapalıyken yeni kayıt/olay oluşmaması, önceden var olan tempo kaydının aynen durması ve bağımsız kalibrasyon yeşil. Tarayıcı testi artık kapatma kontrolü ile PERSIST üyeliğini ayrı okur.
