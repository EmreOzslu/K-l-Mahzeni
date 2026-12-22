# Fırtına Cadısı: asa salımı

- Mobilde Kıvılcım Oku ve Ateş Topu, beceri hazırsa düğmeye ilk dokunuşta ateşleme hareketine girer. Basılı kaldığında sıradaki atışlar mevcut tempo ve mana kurallarını izler. Bırakma veya iptal, yeni atış başlatmaz; kabul edilmiş atışın kısa animasyonunu kesmez.
- İki büyünün birikimi farklı renkte asa ucunda görünür. Birikim yaklaşık bir saniyede dolar ve bir sonraki hazır atışın çıkış etkisini güçlendirir. Şövalye, diğer beceriler ve yerleştirme kontrolleri değişmedi.
- Atışın görüntüsü eldeki silahın ucundan çıkar ve oyun fiziğinin izine katılır. Hasar, menzil, gerçek çarpışma, mana ve bekleme süresi değişmedi. Masaüstü Ateş Topu’nun mevcut şarjı korunur.

Doğrulama: 844×390 Chromium dokunmatik girdide iki büyüyle ilk dokunuş, tekrarlama ve bırakma, ayrıca 640×360 görüntü ve silah ucu testi. Bunlar fiziksel telefon testleri değildir. `node tools/tests/staff_hold_smoke.cjs src/js/paket/60_final.js` ile girdi durum makinesinin sekiz senaryosu yeniden çalıştırılabilir.

Takip kontrolü: Ateş Topu’nun eski avuç parıltısı çift görünüyordu; asa ucu etkin olduğunda kaldırıldı. Yerel 640×360 GLB A/B testinde eski avuç efekti 27 kareden sıfıra indi; Buz Halkası’nın mevcut parıltısı korundu.
