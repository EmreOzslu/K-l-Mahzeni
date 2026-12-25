# 1095 · Zırhın hafızası (öneri 95)

Her göçük, kesik, delik, is, kan ve pas eşyanın kendisinde kalır; pencerede kimden ve hangi katta kaldığı yazar. Dosyalar `src/js/x/hafiza1095/1095{a_iz,b_yuzey,c_pencere}.js`, `src/css/1095_hafiza.css`; test `tools/tests/hafiza1095_web.py`.

- **İz:** en yüksek canın %9'unu aşan vuruş (en sık 7 sn'de bir, olasılıkla). Yakın vuruş kesik ya da göçük, uzak vuruş delik, ateş is. Yeri giyili parçanın gerçek yüzeyinden, vuranın yönünden seçilir. Kumaş göçmez, yırtılır.
- **Eşyada durur:** `it.iz95=[tür,x,y,z,açı,sertlik,kim,kat,yama]`, `it.kan95=[ıslak,kuru]`, `it.pas95`. Eşya el değiştirirse izi de gider. Göğüslük 6, ötekiler 2 iz; dolunca en hafif iz silinir, yama silinmez.
- **Etki:** açık göçük ve delik zırhı %1 zayıflatır, yama %1 sağlamlaştırır (uçlar ±%12).
- **Görüntü:** kahramanın deri malzemesine tek eklenti (`onBeforeCompile`, anahtar `|95`). İz listesi dinlenme duruşundaki yere göre okunur; yeni ağ, doku, çizim, ışık yok. Malzeme `clone170` içinde sarılır ki ilk çizimden önce hazır olsun.
- **Pencere:** Çanta başlığındaki "İzler". Portre 688'den, çevrilebilir. Yama ve temizlik yalnız kalede.

Sınırlar: malzeme bütün kahramanlarda ortak olduğu için ortak inişte izler kapalıdır. Portre yalnız 688 duruşu olan iki sınıfta (şövalye, cadı) var; ötekilerde liste görünür, izler oyunda çizilir. Pas ve kan gövdenin tamamında göğüslüğün değerine göre çizilir. Kapatma `?c1095=0`.
