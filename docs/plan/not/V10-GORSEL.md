# V10-GORSEL · Gölge ve malzeme paketi (öneri 1, 2, 5, 7, 13)

- **1017 siluet** (`?c1017=0`, `SET.siluet1017=false`, `__km1017()`): gövdeler 1011'in kemik dokusuyla tek hedefe (704/448 px) düz siluet olarak basılır; en güçlü iki ateş. Zemine çarpma karışımıyla iner, boyalı ışık havuzlarını (904) keser. Kademe: FGOV lv≥3 tek ışık ve 5 gövde, lv≥5 yalnız kahraman; mobil 8, PC 14 gövde. Uyarı, tehlike ve ayak halkaları `renderOrder` 2.6 üstüne alınır: **zemine yeni uyarı çizen modül ≥2.6 kullanmalı**, yoksa gölge altında kalır.
- **1018 temas** (`?c1018=0`): eşyaların ayak izinden tek örnekli leke; bölge açılınca kareye bölünerek ölçülür. LOW'da yok.
- **1019 ön duvar** (`?c1019=0`, `__km1019(ışık, kesit)`): 990 duvar malzemesine `Material.onBuild` bloğu. Işık `encodings_fragment`'te eklenir, çünkü 671'in parlaklık tavanı ve 678'in karanlık adımı daha önce konanı yutuyor. Kahramanın önündeki duvar tepe noktasında alçalır; ızgara ve çarpışma değişmez.
- **1020 tür malzemesi** (`?c1020=0`, `__km1020(güç)`): 760 atlasının karosu malzemeyi söyler (kemik, et, demir, deri, kumaş, pul). Mobil .75, PC 1.
- 1011 yalnız `GR` ve `U`'yu dışa verdi.
- Test: `golge1017_web.py mob|pc` gerçek çizim yapar; sahnenin kendi oynaması aynı yöntemle ölçülüp düşülür.
- Cihazda ölçülmedi.
- Sağlık botu: ilk yayında PC 8 kırmızı yandı. (a) Test gölge kopyalarını da düşman sayıyordu (39 = 13×3), artık yalnız gövde çizimini sayar. (b) Bir düşmanın gövdesi bir an 6,9 m geride görüldü; yerelde tekrarlanmadı. Test artık en az 3 oyun karesi süren ayrılığı hata sayar ve kimin, hangi eylemde koptuğunu yazar.
