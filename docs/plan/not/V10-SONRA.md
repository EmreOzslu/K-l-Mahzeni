# V10-SONRA · Daha sonra yapılabilecekler (Opus 1)

Emre 2026-12-24'te "şimdilik kalsın" dedi. Hiçbiri onaylı iş değildir; başlamadan önce Emre'ye sor.

## Bilinen kusurlar
1. ~~Kuyu iniş ekranı~~ çözüldü (2026-12-25): oyunda kusur yoktu. `4f6cebfd` mühür dokusunu taşla aynı katmana aldı, `derleme995_web.py` eski katmana bakıyordu; test güncellendi.
2. **Yerdeki dev patron adı:** dövüşte tehlike çizgilerinin üstüne düşüyor. Dövüş başlayınca solmalı ya da alanın dışında kalmalı.
3. **HUD testi:** `tools/hud.py` 15–16 kalıcı sorun yazıyor (main'de de var). Hangileri gerçek kusur, ayıklanmadı.
4. **Kasaba perf kapısı sınırda:** aynı kod farklı koşularda 0–3 takılma veriyor (sınır 2).

## Konuşulan sıradaki işler
5. **Patron ekranının kalanı:** tehlike alanı açıkken süs efektleri soluklaşsın.
6. **Gizli ölçüm turu:** Emre'nin telefonunda gerçek FPS ve takılma kaydı.
7. **Sistem tablosu:** hangi sistem kalsın, birleşsin, gitsin; Emre ile birlikte.
8. **Sarmalama sadeleştirme:** üst üste sarılan fonksiyonlar yavaş yavaş `ON` olaylarına taşınsın.

## Seçilmemiş görsel öneriler
Duvara tırmanan gölge · titreyen gölge · ışık geçiren kumaş · dövüştükçe yıpranan karakter · oyuncak duran figürler · ağırlık hissi · vitray ışığı · kırılan mimari · kan dili · kükürt-turkuaz imza · sinema anları · derinliğin renk hikâyesi
