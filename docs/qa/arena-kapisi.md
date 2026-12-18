# Arena kapıları: yanlış tarafta kalma

Tek oyunculu boss kapısı, kapanacak hücreleri önce geçici bir engel olarak değerlendirir. Oyuncu tamamen içeri geçmediyse veya kapalı şekilden sonra patrona ya da zorunlu Lord totemine yürüyüş yolu kalmıyorsa mühürlenmez. Karşılaşma devam eder, hasar ve ödül kuralları değişmez. Sonradan bir ayırma oluşursa yalnız geçici geçit açılır; oyuncu ve düşmanın konumu korunur. Ağ partisinde zamanlaması eşitlenmeyen geçici fiziksel mühür kullanılmaz.

Dalga odası, oyuncuyu duvar hücresine veya uzaktan odaya zorlamaz. Zorunlu hedef odadan çıkarsa veya yol kapanırsa geçit açılır ama dalga atlanmaz. Süre dolması, kayıp hedef veya başarısız doğuş ödül oluşturmaz. Boss ve Lord çıkışı yalnızca gerçek zaferle açılır.

## Doğrulama
- Eski sürümde kontrol edilen Mahzen 5 düzeni, dışarıdaki patrona rağmen 99 hücreyi kapattı.
- Yeni korumalı web paketi: aynı düzende Kül Şövalyesi ve Fırtına Cadısı ile ilk kapanma engellendi. İki taraf içerideyken normal mühür çalıştı. Oyuncu sonradan dışarı alındığında mühür kalktı, oyuncu yerinde ve patron canlı kaldı.
- Korumalı pakette Hask uyarısı, gerçek ganimet sandığı ve ikinci mahzene geçiş yeniden doğrulandı.
- `node tools/tests/arena_kapisi.cjs`: 16 kapı, yol, Lord, parti, dalga ve ödül koşulu. `boss_gecis464.cjs`: kasaba dönüşü ve çift kapı etkileşimi.
- Gerçek eşzamanlı iki cihaz oturumu test edilmedi; parti koşulu otomatik senaryoda doğrulandı.
