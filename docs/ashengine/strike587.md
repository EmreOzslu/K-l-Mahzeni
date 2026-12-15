# AshEngine 587 · Kül Şövalyesi

![Yarma kombosunun aynı beş karesi, üstte önceki ve altta yeni hareket](strike587.jpg)

Görüntüler başlangıç karakteriyle, aynı mahzen ve aynı saldırı karelerinden alındı. Test kamerası inceleme için 2,3 kat yakınlaştırıldı. Ağ ve çevre varlıkları kısıtlandığından zemin ve düşman geçici görünümleriyle çizildi.

## Hareket

- Yarma'da kalça omuzlardan önce dönüyor. İkinci kesiş ters yöne açılıyor. Üçüncüde havadaki iki diz farklı miktarda toplanıyor ve ayaklar inişten önce açılıyor.
- Ezici Darbe öne ağırlık aktarımını, Deprem dikey kapanmayı öne çıkarıyor. Gövde, baş ve kalça mevcut klibin üzerine ekleniyor. Tutuş ve iz bundan sonra hesaplanıyor.
- Başlangıçtaki hız, yanal hareket, görüş hattındaki hedefin yönü, uzaklığı, boyutu ve çevredeki hedef sayısı pozu değiştiriyor. Görsel yön düzeltmesi oyuncunun yönünü ve vuruş alanını değiştirmiyor.
- Doğrudan yerel isabette ilk temas gövdede kısa bir tepki başlatıyor. Aynı saldırı birden fazla düşmana değdiğinde tepki tekrarlanmıyor. Deprem'in gecikmeli alan hasarı için yapay bir isabet üretilmiyor.

## Kapsam ve tekrar

Mahzende kılıç ve büyük kılıç kullanan yerel Şövalye için çalışır. Düşük kalite, azaltılmış hareket ve kaçınma sırasında devreden çıkar. Karşılaştırma için SET.momentum587 değerini false yapın.

```sh
python3 tools/build.py --check
KM_CHROMIUM=/usr/bin/chromium KM_PROOF=/tmp/strike python3 tools/tests/ash587.py
```

Test yeni karakter ekranından geçip birinci mahzeni açar. Boşluk tuşuyla Yarma zincirini, beceri yuvasıyla Ezici Darbe ve Deprem'i çalıştırır. Konum, yön, süre, kaynaklar, hedef canı ve isabet sayısını kare kare karşılaştırır. Son koşuda hedef kaldırılır. Kamera yakınlaştırması yalnızca KM_PROOF verildiğinde örnek kareleri kaydetmek için kullanılır.

Bu senaryo başlangıç kılıcını Chromium'da sınar. Büyük kılıç, fiziksel iPad ve Android ayrıca incelenmeli.
