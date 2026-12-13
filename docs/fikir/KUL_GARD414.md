# Kül Hamlesi: gard dönüşü

413 temas düzeltmesi aynen kalır. Başlangıç Kül Kılıcıyla normal
bitirilen Kül Hamlesi'nin son üst gövde ve kılıç yönü, gard pozuna
kısa bir geçişte verilir. Kılıç hedefi iki el çözümünden **önce**
değiştiği için kılıç ve iki avuç aynı hareketi izler.

Düşük ve azaltılmış hareket modları ile başka beceriler, silahlar ve
sınıflar bu geçişi kullanmaz. Takla, yeni animasyon, yara alma, silah veya
bölge değişimi eski pozun taşınmasını engeller. Ayak köküne, hasara,
vuruş karesine, kamera ve ganimete dokunulmaz.

`python3 -B tools/build.py --check` ve
`python3 tools/tests/game_kul_gard414.py`: aynı gerçek karakter, kamera,
hareket ve girdilerle iki kopyayı karşılaştırır. Korunan ayak ve
mekanikleri, tepki alan el tutuşlarını, normal bitişi ve takla
kesintilerini kontrol eder. İsteğe bağlı `KM_414_PROFILES`,
`KM_414_PROOF`, `KM_414_SHOTS` ve `KM_CHROMIUM` kullanılabilir.
Fiziksel cihaz testi yerine geçmez.
