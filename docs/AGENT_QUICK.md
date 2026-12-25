# Kül Mahzeni · İhtiyaca göre ajan rehberi

Kül Mahzeni: vanilla JS + three.js **r147**, Türkçe karanlık fantezi ARPG (mobil + masaüstü + iPad/kumanda). Kullanıcı **Emre**: Türkçe, kısa, doğal yaz; test edemediğini açıkça söyle. Kök giriş dosyaları başlangıç için yeterli. Aşağıdan sadece işinle ilgili bölümü aç.

## Hangi bölümü okumalı?

| İş | Oku |
| --- | --- |
| Düz sözle gelen istek → dosya, kural, test | `python3 tools/is.py "istek"` (rehber açmadan önce) |
| Görev seçme, düzenleme ve test | §2–3 |
| Uzun istek → kısa görev fişi | [Ash Engine Görev Atölyesi](../tools/ash-brief/README.md); çıktı adaydır, ham istek ve bu rehber geçerlidir |
| Kare başı kod, model, ışık, efekt veya doku | §1–3 |
| HUD, panel, mobil görünüm | §2–4 |
| Açıkça istenen fabrika veya uzman akışı | §5 |
| Bir kanca veya belgenin adresi | §6–7 |
| Canlı web linkleri, başvuru, beta ve dağıtım | [Web yayın raporu ve ajan devri](WEB_RELEASE.md) |
| GitHub düzeni, yerel kontrol ve yayın tetikleri | [Depo bakımı](studyo/GITHUB_BAKIM.md) |
| Codex, Opus ve Gemini paralel | §8 |

Terminalde önce `rg -n '^## ' docs/AGENT_QUICK.md` ile sınırları bul; yalnız seçtiğin bölümü aç.

## 1 · 60 FPS şiarı (her şeyden önce)
- FPS düşüren değişiklik kabul edilmez. Hedef: orta sınıf Android + iPad (MID kalite).
- **Ölç:** kare başına kod, efekt, shader, nesne/ışık/doku ekleyen her iş → `python3 tools/perf.py` (`--war` 60 düşmanlı savaş). Yazılım çizicidir, yalnız göreli kapı: kare sayısı tutmazsa origin/main'i aynı makinede kendisi ölçer, yalnız gerçek gerileme kırmızıdır (`--kiyas[=REF]` doğrudan kıyas). `--war` gürültülü (±3 takılma).
- **Yutulan hata:** boş `catch` hatası 1016 defterine düşer → `python3 tools/yutulan.py --kapi`. **Kayıt alanı** eklenince/değişince `node --expose-gc tools/tests/eski_kayit1118.cjs` (beş eski sürümün gerçek kaydı).
- **Bütçe (MID):** kare JS < 6 ms · çizim çağrısı kale ≤ 500, zindan ≤ 260 · yeni dinamik ışık yok · kare başına `new`/DOM yazımı yok · tekrar eden dekor `InstancedMesh`.
- Pahalı özellik kademeli olur ve `fgApply` (`69_fps.js`) / `LOW` ile kapanır. r147'de yarı saydam + `DoubleSide` = 2 geçiş: kaçın.
- Cihazda ölçülmediyse "cihazda ölçülmedi" yaz. Cihaz ölçümü: oyunda `?prof` → Ölç → İndir → `python3 tools/olcum.py dosya.txt "Cihaz"`.

## 2 · Bir iş nasıl yapılır
1. Verilmiş iş kodunu `python3 tools/plan.py bak KOD` ile aç. İş seçmen istendiyse `python3 tools/plan.py siradaki -n 3`. Paralel çalışma için önce §8; başkasıyla aynı kodu alma.
2. Nereden başlayacağını `python3 tools/is.py "istek"` söyler (isabet ölçümü: `is.py --olc`). Kodu `python3 tools/kx.py --kisa d AD` veya `python3 tools/kx.py --kisa g 'desen' -n 8 [-f dosya]` ile bul. Kesit için `--kisa s dosya:satır@ofset`; modül için `--kisa m 'anahtar'`.
3. Yeni modül: `plan.py sonek <ad>` → `src/js/x/<NN>_<ad>.js` (globaller `…NN` ile biter). Yeni stil: `src/css/<NN>_<ad>.css`. `99zzz…` dosya açma, `style.css`'e ekleme.
4. Çalışırken `tools/dene.py` (yalnız ilgili testler; `--web` tarayıcılılar, `--hepsi` tümü). Teslim kapıları (işe göre): `tools/build.py` · `qa.py --quick` · `perf.py` · HUD/CSS → `hud.py` (7 ekran, kalıcı çakışma 0) · tuş → `tik.py` · oyuncu deneyimi (HUD/dokunma/NPC/şehir) → `deneyim.py` · yeni varlık → `lisans.py` · görünüş → `gorsel.py --ref` önce, `gorsel.py` sonra · beden/model → `beden.py --kapi`. Yeni tarayıcı aracı girişi elle yazmaz: `tools/lib/oyun.py` (`gir`, `kat`, `hazir`, `durul`; sabit bekleme yok). Uzun test dilimlenir: başa `// parca: N`, argüman `i/N`. `sahne766` tohumludur: başka zar `KM_TOHUM=7`, başka gün `KM_TARIH=2026-12-24`. Kare maliyetini kim yiyor: `perf.py --profil` (200-500 ms'lik zamanlayıcılar yavaş çizicide olduğundan büyük görünür).
5. Yetkilendirilmiş görev dalına göndermek için `tools/ship.sh "Türkçe mesaj" --nomain` kullan. `main` sevkiyatı yalnız Emre'nin görevlendirdiği tek yayıncıya ait. Bitti kaydını kullanıcıya teslim ve birleştirme doğrulanmadan yazma.
6. Emre'ye 3–6 satır: yapılan, doğrulanmayan, commit.

## 3 · Altın kurallar
- **Tek kapsam:** `src/js/<alan>/NN_*.js` (alan klasörü yalnız düzen; sıra dosya adına göre) sonra `src/js/x/NN_*.js` tek fonksiyonda birleşir. Aynı üst düzey ad iki dosyada olamaz → önce `kx.py g '\bAD\b'`.
- **Sarmala, üzerine yazma:** `{const _x=fn;fn=function(){…;return _x.apply(this,arguments)}}`. Baştan `fn=function` öncekileri siler (ship.sh uyarır).
- **Oyun olayına tepki → `ON.add('kill',e=>…)`** (preHit hit hurt roll skill kill cost die enemies; pencere çizilince `panel`; `99zzzzzz_on.js`).
- Düzenlenen yer yalnız `src/`, `tools/`, `docs/`. `index.html` ve `docs/oto/*` üretilir, elle düzenlenmez. Taşınmaz: `index.html assets/ sw.js og.jpg s1/ manifest.webmanifest icon-*.png`.
- Materyal/geometri önbellekle (`dispose` bilerek işlemsiz). Harita üretimi `seeded()` içinde (online misafir aynı seed). Kayıt: `PERSIST.push`, ayar `SET.x`+`saveSet()`; kayıt göçü bozulmaz.
- **Beden:** her insan/NPC/düşman/hayvan `docs/fikir/BEDEN_ANAYASA.md` listesinden geçer (`beden.py --kapi`).
- **İsimler:** kısa, eski Kuzey tınılı (Brann, Kethra), unvan Türkçe (`docs/fikir/ISIMLER.md`, `isim.py --denetle`).
- Emoji yok, slop yok, framework/CDN yok; mevcut sıkıştırılmış tek satır JS stili.
- **Koruma kancası** (`.claude/hooks/koru.py`, `.claude/settings.json`): üretilmiş/gömülü dosya okuma-düzenleme, 40 KB üstü `src/js` dosyasını limitsiz okuma, yeni `99z…`, `docs/oto` elle yazma ve zorla push'u durdurur. Durdurursa mesajdaki yolu izle; kancayı aşma.
- Emre adına şifre/token/hesap yok. PR yalnız istenirse. Sürüm (`KMVER`) yalnız özellik paketinde artar.

## 4 · Tasarım dili
Referans: `docs/tasarim/` (Stitch ekranları `png/`, belirteçler `k_l_mahzeni_tasar_m_sistemi.md`). Kod belirteçleri `src/css/76_faz1.css`:
pirinç `--brs0 #8C734B` `--brs1 #B89B6A` `--brs2 #D4BA8A` · kül-kahve yüzey `#171412`, kenar `--line #3D3731` · kısık turkuaz yalnız mühür/ruh/alt başlık `#6B9494`/`--tq2` · kor kırmızı `--emb1`.
Başlık Cinzel, gövde Inter/Alegreya Sans; köşe 2–3 px; neon, kalın gölge, sert kırmızı kenar yok. Mobil HUD sade, öğeler üst üste binmez. Yalnız transform/opacity animasyonu.

## 5 · Ekip (ana oturum yöneticidir)
Ana oturum işi böler ve kısa raporu doğrular. Paralelde sevkiyat için §8 geçerli. Uzman commit atmaz; 8 satırlık rapor döner (Yapılan · Dosyalar · Kapılar · Önce/sonra · Doğrulanmayan · Devir).
**Fabrika (fordist bant):** Emre "fabrikayı çalıştır" derse `/fabrika` (`.claude/skills/fabrika`). Önce **müdür** (`tools/mudur.py`, baş modül): kuyruk, bütçe, rota, istasyon modeli, parti, sahiplenme; sonra düğme. Her oturum/hesap aynı komutla, çakışmadan çalışır (paralelde ayrı `--hat`). Sabit sıra: planlama → `bulucu` → `teknik` → `gorsel` → `arayuz` (ya da küçük işte `ana`) → `testci` → `kalite`. Damgalar `tools/fabrika.py`'de; bantta sevkiyatı (ship.sh → main + dal push, `plan.py bitir`) yalnız tek yayıncı olarak yetkilendirilmiş `kalite` yapar, red işi sorumlu istasyona geri yollar (en çok 2).
| İş | Ajan |
|---|---|
| FPS, kare döngüsü, kanca çakışması, derleme, CI, Android | `teknik` |
| Model, beden, animasyon, tutuş/postür, doku, efekt, kale/zindan görünüşü | `gorsel` |
| HUD, panel, menü, mobil/kumanda/Safari, yazı tipi | `arayuz` |
| Oyuncu gözüyle deneme: HUD yerleşimi, dokunma kolaylığı, NPC duruşu, şehir kalabalığı (kod değiştirmez, rapor verir) | `testci` (`/testci`, araç `deneyim.py`) |
| Kod nerede? (ucuz) · Ne tutar, hangi model? | `bulucu` · `ekonomi` |
| Bandın son istasyonu: kapılar + kural denetimi, ONAY → ship.sh (yalnız `/fabrika`) | `kalite` |
Oyun tasarımı, anlatı, ses, çeviri: ana oturum (BIRIMLER §2, §4, §6). Küçük iş (tek dosya, < 20 satır) uzmana verilmez.
**İnisiyatif:** Tekrarlı keşif yapma. Uzman yalnız farklı bir doğrulama gerektiğinde veya özellikle istendiğinde devreye girer. Ayrıca kendiliğinden: ship.sh `⚠ HOOKS` ya da perf/qa kırmızı → `teknik` inceler; görünüş değişti → `gorsel` kapılarını; HUD/CSS değişti → `arayuz` kapılarını doğrular; HUD, şehir, NPC ya da etkileşim değişti → gönderimden önce `testci` oyuncu gözüyle dener (`/testci hızlı`). Doğrudan çağrı: `/teknik <görev>`, `/gorsel <görev>`, `/arayuz <görev>`, `/testci [odak]` ya da "teknik ajanına …" cümlesi.

## 6 · Sık kancalar
| İş | Nasıl |
|---|---|
| Her kare | `XTICK.push(dt=>…)` (13_content sonrası) · çizim öncesi `render` sarmalayıcısı |
| Pencere, mesaj | `modal(html)`/`modalClose()` · `msg(h)` (→ `#lootlog`) · `banner(t,s)` · `say(ad,satırlar)` |
| Panel | `openPanel(k)` / `renderPanel` sarmalayıcısı · NPC paneli `openNpc('smith')` |
| Efekt | `addFx`, `flashFx`, `spr13`, `decal13` |
| Savaş | `dealHit`, `killEnemy`, `spawnProj` |
| Model | `buildRig(o)`, `buildPlayerRig`, `hMat`, `pbr`, `txSet12` |
| Bölge | `switchZone`, `enterFloor(n,seed)`, `inDungeon()`, `Z.act` |
| Çeviri | `LANG12==='en'` · yardımcı `T16(tr,en)` |
| Test | Playwright: `window.__ev("kod")`; localStorage `km_ver_seen`, `km_s1_seen=1`; yeni karakter `#bNew → #cName → #cGo` |

## 7 · Belge haritası (yalnız gerekince)
| Yer | Ne | Nasıl |
|---|---|---|
| `docs/plan/` | **Tek iş listesi** V1–V7 + 5 faz sırası (`README.md` başı) | `plan.py durum / siradaki / bak KOD` (V9–V10 kodları ve notları da `bak` ile) |
| `docs/PLAN.md` | FPS durumu, Emre'nin açık hata tablosu, bekleyen kararlar | `kx.py plan` |
| `docs/tasarim/` | HUD/panel tasarım referansı | ilgili PNG'ye bak |
| `docs/fikir/` | yaşayan standartlar: BEDEN_ANAYASA, ISIMLER, HIKAYE_KUYU, DOVUS_POSE, DOKU_PAKET, ARAC_KAYNAKLARI (bedava varlıklar), ATOLYE, STUDYO, GITHUB_ADAYLAR | `grep -n` |
| `docs/studyo/BIRIMLER.md` | 8 alanın dosya sahipliği ve kapıları (uzman ajanlar buradan okur) | gerekirse |
| `docs/oto/` | araç çıktısı (CHANGELOG, BEDEN, MODULES, HOOKS…); `EKONOMI.md` kota kalibrasyonu | araçlar üretir |
| `docs/arsiv/` | eski: HANDOFF (mimari geçmişi), PROMPTS60 (eski R/K/H görev kodları, `kx.py pk/t`), PLAN_TARIHCE, eski fikirler | okunmaz; gerekirse `grep -n` |
Yeni belge yalnız bu klasörlere; kök dizine ve `docs/` köküne dosya açma, ikinci yapılacak listesi açma.

## 8 · Token bütçesi ve üç ajanla paralel çalışma

1. **Önce sahiplik.** Emre veya belirlediği koordinatör her iş için tek sahip atar: `KOD | ajan | dal | yazılacak yollar | kabul testi`. Üç ajana aynı isteği değil, birbirinden ayrılmış görevleri ver. Aynı dosyaya iki iş dokunuyorsa sıraya al. Ayrı checkout/worktree ve dal kullan; aynı klasörde paralel yazma.
2. **Yazmadan önce kilit al.** Güncel `main`den ayrı bir görev dalı aç. Görev kodu ve yazılacak dosya/klasörleri kullan; klasörü ancak tamamı gerekliyse kilitle. Sadece okuyan ajan kilit almaz.

   ```bash
   python3 tools/agent.py durum
   python3 tools/agent.py al V7-04 --ajan codex --yol src/css/76_faz1.css
   python3 tools/agent.py kontrol V7-04
   python3 tools/agent.py birak V7-04
   ```

   `al` aynı görev kodu, dal veya iç içe dosya kapsamı için ikinci bir sahip kabul etmez. Bağlantı/yazma izni yoksa paralel düzenleme yapma. `kontrol` izlenmeyenler dahil değişen yolları denetler; bilinen derleme çıktıları kapsam dışında. Aynı işte yazma kapsamı büyürse koordinatörle sıraya al; sessizce genişletme. `birak`ı birleştirme veya gerçekten vazgeçme sonrasında, kilidin sahibi olan daldan çalıştır. Otomatik süre dolumu yok.

   Kilitler `ops/ajan-kilitleri` dalında tutulur. Bu dalı silme veya birleştirme. Kayıt herkese açıktır: görev kodu, model adı, dal, kapsam ve commit bilgisi yazılır; görev metni, günlük veya gizli bilgi yazılmaz. `plan.py` iş listesi ve bitiş kaydı olarak kalır. Eski oturumlar veya `plan.py al` ile alınmış işler bu kilide tabi değildir; devam eden eski işleri koordinatörle sıraya al. Yeni paralel işlerde tek sahiplik kaydı olarak `agent.py al` kullan.
3. **Küçük bağlam, tam doğrulama.** Ajan başına bir amaç, birkaç ilgili kesit. `kx --kisa` en çok 2.400 karakter çıktı verir; kesilirse aynı aramayı büyütmek yerine dosya veya işareti daralt. `git diff --stat` ve `git diff --name-only` ile başla; sadece işin diff'ini aç. Tam QA logu yerine başarısız satırları ve ilk ilgili hatayı oku. Görsel yalnız görüntünün değerlendirildiği işte. Token tasarrufu için test kapılarını kaldırma.
4. **Tek yayıncı.** Ajanlar kendi dalında teslim eder; paralel çalışırken `main`e push yok. Koordinatör bir yayıncı belirler. Yayıncı dalları birleştirir, üretilen dosyaları birleşmiş kaynaktan yeniden oluşturur ve birleşik değişikliğin kapılarını çalıştırır. Ajanlar birbirlerinin çalışmalarını baştan incelemez; bağımsız inceleme gerekiyorsa aynı kısa görev kartı ve ilgili diff yeterli.
5. **Rolleri işe göre dağıt.** Varsayılan: Codex sınırları belirli uygulama/test; Opus mimari karar veya zor hata; Gemini bağımsız inceleme ya da farklı dosyalardaki iş. Aynı araştırma üç kez yapılmaz. Son rapor dört alan: `KOD | dosyalar/commit | test ve sonuç | doğrulanmayan`.
6. **Ölç.** Aynı tür görevlerde başlangıç belgesi ve ilk arama çıktısı boyutunu, tur sayısını, tekrar çalıştırılan testleri ve platformun gösterdiği kullanım farkını karşılaştır. Karakter sayısı gerçek token/kota ölçümü değildir; sağlayıcıların kotasını birbirine çevirmeye çalışma.
