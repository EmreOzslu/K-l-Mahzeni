# KIVILCIM-875 · Cadının temel saldırısı (23 Ara 2026)

İstek (Emre): "cadının temel saldırısı daha elemental çıtırtı yankılı ve epik gerekli".

- **Teşhis:** 774 kayıtları sürekli hışırtıydı. Açık web demosu eski kopyadan paketlenir ve 774'ü içermez, orada 336'nın .22 saniyelik sentezi çalıyordu. `15_big` kusursuz ritim ödülü de neredeyse her atışta genel `crit` yığınını (kafatası, yumruk) ekliyordu.
- **Ses:** `tools/ses875.py` → `assets/kivilcim875` (14 stereo kayıt, 249 KB, yalnız CC0 + sentez). `a` atış, `i` isabet, `g` üçüncü vuruş, `y` yankı. Tek yankı kuyruğu yaşar, seri atışta alçalır.
- **Görüntü:** `875_kivilcim.js`, tek örgü ve tek çizim, 32 damarlık havuz (LOW 16). Yankı halkaları sesin yankı vuruşlarıyla aynı anda çakar. Titreşim azaltmada damar oynamaz, gök çakmaz.
- **Demo:** `demo_combat.py` LAYERS içinde. Kayıtlar demoda yasak olan `assets/snd` dışında.
- **Kapatma:** `SET.ses875=false`, `SET.kiv875=false`, `?k875=0`.
- **Test:** `tools/tests/kivilcim875_web.py --mod=ses|goruntu|hiz [--kok=demo paketi]`.
- **Doğrulanmayan:** kulakla denge, gerçek telefonda FPS.
- **Ölçüm:** oyunun kendi ses çıkışında en yüksek anlık yükseklik öncekiyle eş (−11,3 / −11,4 LUFS), demoda −21,4 → −16,8. Kare başına JS yaklaşık 0,004 ms, bir ek çizim.
