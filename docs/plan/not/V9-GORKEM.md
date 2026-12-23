# V9-GORKEM · Adlı silahlar (930) ve yücelme (931)

İstek (Emre, 2026-12-23): 16 öneriden 11 ve 12, "yapılmamışsa yap, çakışma istemiyorum".

**Önceden vardı, dokunulmadı** · 695 silah modeli, 258 savuruş izi, 34 düşüş ışığı, 814 kor yay; cls17 zerreleri, yol18 halkası ve tacı, 694 pelerin kumaşı.

**930 · Adlı silahlar** (efsanevi ve üstü) · Sekiz ruh: kor, ayaz, yıldırım, kan, gölge, yıldız, fısıltı, güneş. Ruh sırayla eşsiz adı → öz (`asp`) → en yüksek element → ad karmasından gelir; kayda yazılmaz. Ağız ışığı, savuruş izi, yere düşünce ruhun mührü. Silah ucu üstünde saplanır, eski ışık sütunu inceltilir. Tanınmamış silah elde ışımaz.
**931 · Yücelme** · 10, 25, 50, 75, 100. seviyelerde beş kademe. Sırtta sınıf arması, II'den sonra ayak izi, III'ten sonra pelerin eteğinde rün, kademe geçişinde yerde tören. Duruş değişmedi (cls17'nin işi).

**Kural** · Silah ışığı dünya matrisini `onBeforeRender` içinde `P.rig.weapon`'dan alır; silahın çocuğu değildir, yoksa 258 uç noktasını yanlış ölçer. Işık yok, sıcak fonksiyona sarmalayıcı yok.
**Kapatma** · `?c930=0`, `?c931=0`; efekt kapalıysa (`nf12`, FX13) ikisi de çizilmez; LOW'da savuruş izi ve ayak izi yok.
**Test** · `python3 tools/tests/ad930.py [sinif|kapali]`.
**Kalan risk** · Gerçek telefonda denenmedi. Partide yalnız kendi kahramanında görünür.
**Kanca kapısı** · main'de iki sarmalayıcı fazlaydı (taban aşımı). 770 darbe yönü `ON.add('hurtSon')` oldu (yeni olay: vuruş işlendikten sonra, eksilen can + kalkan), 807 ısınması bölge değişince XTICK'te bir kez. Test: `ad807.py`.
