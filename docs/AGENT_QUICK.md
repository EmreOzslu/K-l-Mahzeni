# AGENT_QUICK · tek okumada başla (≈2K token)

Kül Mahzeni: vanilla JS + three.js **r147**, Türkçe ARPG. Kullanıcı **Emre**, ona **Türkçe**, kısa ve doğal yaz. Test edemediğini açıkça söyle.
Bu kart yeterli; uzun belgeleri **baştan sona okuma**, yalnız gerektiğinde ilgili başlığı oku (aşağıdaki "Nerede ne var").

## ⚡ 60 FPS ŞİARI (kırmızı çizgi; her şeyden önce gelir)
60 FPS altına düşen hiçbir değişiklik kabul edilmez; güzellik, özellik ve detay bütçesi FPS'ten sonra gelir. Hedef cihaz: orta sınıf Android + iPad (MID kalite).
1. **Ölç, tahmin etme.** Shader, efekt, kare başına çalışan kod (XTICK, render sarmalayıcısı), sahneye nesne/ışık/doku ekleyen her iş için `python3 tools/perf.py` (kale + zindan; `-v` ayrıntı). Bitirirken `tools/ship.sh "…" --perf`. Kapı geçmeden commit yok. Kapı kaleyi giriş sinematiği bittikten sonra ölçer (`--intro` sinematik, `--war` 60 düşman); "oyun JS" p50/p95 ve >16 ms takılma (en çok 2) da kapıdadır. Kare hedefi `FGOV.hz` (`x/64_hz.js`): varsayılan 60 kilidi (ısınma → kısma → 60 altı riski); 90/120 yalnız elle, tutmazsa kalite düşmeden 60. `perf.py` "kare/12 sn" yazılım çizici sayısıdır, FPS değildir. Yarı saydam + `DoubleSide` malzeme r147'de karede 2 geçiş + needsUpdate demektir: Basic'te `64_hz` otomatik tek geçişe alır, Phong/Lambert'te kaçın.
2. **Kademeli kalite.** Her pahalı özellik kademeli olsun ve FPS yöneticisine (`69_fps.js` `fgApply`) bağlansın: `TX12.q` 1 tam · .5 hafif · 0 tek örnek; `FX13.max`; DPR. Pahalı yol varsayılan olmasın: MID/LOW varsayılanı hafif kademe.
3. **Bütçe (MID):** kare başına JS < 6 ms (masaüstü ölçümü), çizim çağrısı kalede ≤ 500, zindanda ≤ 260, her yeni piksel-başı doku okuması en çok 2 örnek; yeni dinamik ışık ekleme. Kare başına `new`/büyük dizi yok; DOM'a her karede yazma yok.
4. **Statik şeyleri birleştir/örnekle:** tekrar eden dekor `InstancedMesh`, küçük prop için çokgen sayısı < 1500.
5. **Gerçek cihaz ölçümü** olmadan "60 FPS" deme; yazılım çizici yalnız göreli (regresyon) kapısıdır, gerçek FPS'i garanti etmez. Doğrulanmadıysa açıkça "gerçek cihazda ölçülmedi" yaz.
   **Ölçüm rutini:** cihazda oyunu aç → `?prof` ya da Ayarlar → Performans profili → *Ölç* (10 sn gerçek oyun, zindanda dövüşürken) → *İndir* (`km-olcum-*.txt`). Repoya al: `python3 tools/olcum.py dosya.txt "Cihaz adı" [not]` → `docs/olcum/` + `docs/olcum/README.md` tablosu (✔ ≥58 FPS ve ≤3 uzun kare). Büyük görsel/kale değişikliğinden sonra Emre'den bir ölçüm iste.

## Görev nasıl başlar (en ucuz yol)
0. Ne yapılacağı belirsizse: `python3 tools/plan.py durum` ve `siradaki` (100 maddelik plan), `python3 tools/kx.py plan` (FPS kapısı + hatalar + durum).
1. Kullanıcı bir parça adı verdiyse (önce revize `R1`…`R4`; `K1`…`K14`, eski `H1`, `S2`…): `python3 tools/kx.py pk R1` → paketin tüm görevleri tam metinle. Başka bir şey okumana gerek yok.
2. Tek görev: `python3 tools/kx.py t A12 E6`.
3. Kodu bul: `python3 tools/kx.py d killEnemy` (tanım + tüm sarmalayıcılar), `python3 tools/kx.py g 'desen' [-f dosya] [-w 60]` (kesik bağlamlı arama).
4. Satırı oku: `python3 tools/kx.py s src/js/07_combat.js:204@1500` (satırın o ofsetten 600 karakterlik dilimi, `;` ile bölünmüş).
5. HUD/CSS işinde bitirmeden önce `python3 tools/hud.py` (7 ekran boyutunda çakışma testi; kalıcı çakışma 0 olmalı).
   Tuş/dokunma işinde ayrıca `python3 tools/tik.py` (4 ekran × kasaba/zindan/paneller: üstü başka elemanla kapanan tuş 0 olmalı; `TIK_SMALL=1` küçük dokunma hedeflerini listeler). Oyunda `msg()` ekrana değil `llPush` → `#lootlog`a yazar (48_ui2).
   Görünüş işinde: değişiklikten önce `python3 tools/gorsel.py --ref`, sonra `python3 tools/gorsel.py` (arayüz piksel farkı, 3B sahne gizli + V6 arketip siluetleri: boy/en/alan/bant profili, tolerans --ref'in 3 çekiminden; `--ui` / `--beden` tek kısım; fark görüntüsü ~/.cache/km-gorsel). FPS sorunu bildirilirse kullanıcıdan Ayarlar → Oyun → FPS kara kutusu → Kopyala iste (70_kutu).
6. Bitir: `tools/ship.sh "Türkçe mesaj"` (derle + kontrol + hızlı QA + commit + `sync.sh` ile main'i al + dala ve main'e push). Belge/araç işinde `--noqa`, büyük işte `--full`.
   Ortak yazar satırı: `KM_COAUTHOR="Claude <Model> <noreply@anthropic.com>" KM_SESSION=<oturum url> tools/ship.sh "…"` (sistemin verdiği satırları kullan).

## Token kuralları
- **Kod satırları çok uzun** (1600+ satır >2 KB). `Read`'i tüm dosyaya, `cat`/düz `grep`'i src/js'e uygulama → `kx.py g` / `kx.py s` kullan.
- `index.html` (3 MB derleme çıktısı) ve gömülü veri modülleri (`01b,01c,03b,09a,49z,58,59,59b`) `.ignore`'da; onları asla okuma.
- `docs/arsiv/` (EKSIKLER 150 KB, YAPILACAKLAR 44 KB) ve `docs/oto/CHANGELOG.md` okunmaz; gerekirse `grep -n` ile tek madde.
- Ekran görüntüsünü yalnız görsel iş gerektiriyorsa al, ölçek 1. Duruş/tutuş yakın çekimi: `python3 tools/pose.py sovalye sword great --dun` (KM_HL=1 silahı pembe boyar, KM_CB=1 savaş duruşu, `--act swing@.5`), şerit: `tools/montage.py`. QA çıktısını kendin okuma, `ship.sh` özetler.
- Bir paketi bitirince durma noktası: kısa Türkçe özet (ne yapıldı / doğrulanmadı) + commit kimliği.

## Altın kurallar
- Yalnız `src/` (ve `tools/`, `docs/`) düzenle; `index.html` derleyici üretir. Şu yolları taşıma: `index.html assets/ sw.js og.jpg s1/ manifest.webmanifest icon-*.png`.
- **Tek kapsam:** tüm `src/js/NN_*.js`, ardından `src/js/x/NN_*.js` (NN sırasıyla) tek fonksiyonda birleşir. Yeni global = `plan.py sonek` ile ayrılan benzersiz sonek, önce `kx.py g '\bAD\b'`. Aynı üst düzey `function` adı iki dosyada olamaz (derleme hata verir).
- **Oyun olayına tepki → ON, sarmalama değil:** `ON.add('kill',e=>{…},öncelik,'kimlik')` (olaylar: preHit hit hurt roll skill kill cost die enemies; ayrıntı `src/js/99zzzzzz_on.js` başı, dinleyici listesi `python3 tools/hooks.py` çıktısı (docs/oto/HOOKS.md, izlenmez)). Yeni olay gerekiyorsa ON dosyasına TEK tetikleyici sarmalayıcı ekle.
- **Sarmala, üzerine yazma:** `{const _x=fn;fn=function(){…;return _x.apply(this,arguments)}}`. Baştan `fn=function` önceki sarmalayıcıları siler (ship.sh uyarır).
- **Beden (zorunlu):** yeni ya da düzenlenen her insan, NPC, düşman, patron, hayvan `docs/fikir/BEDEN_ANAYASA.md` kontrol listesinden geçer (kutu/küp/düz silindir yok, kontrapost, katman, bağlantı noktası, malzeme, zemin teması, bütçe). Ölçüm/kapı: `python3 tools/beden.py --kapi`, yakın çekim `--foto [ad]`. İşler: `docs/plan/V6_canli_beden.md`.
- **İsimler:** kişi adları dünyanın isim dilinde (kısa, eski Kuzey tınılı: Brann, Wenna, Kethra), unvanlar Türkçe; modern Türkçe ad yok. Kurallar `docs/fikir/ISIMLER.md`, denetim `python3 tools/isim.py --denetle`.
- **Determinizm:** harita üretimi `seeded()` içinde; online misafir aynı seed'den üretir.
- Materyalleri her karede `new` yapma (dispose işlemsiz; önbellekle). Düşük kalite (`QL`) de kapsanmalı.
- **Düzen:** `docs/` köküne yeni belge açma. Yapılacaklar ve durum → yalnız `docs/plan/` (`tools/plan.py`); FPS kapısı, açık hatalar, tarihçe → `docs/PLAN.md`. İkinci yapılacak listesi açma. Yeni fikir ayrıntısı → `docs/fikir/AD.md`. Araç çıktısı → `docs/oto/`. Eskiyen → `docs/arsiv/`. Kök dizine dosya ekleme.
- Emre adına şifre/token girme, hesap açma. PR yalnız istenirse. Sürüm (`KMVER`, `27_v103.js`) yalnız özellik paketinde artar.

## Koordinasyon (birden çok yapay zekâ aynı repoda · çakışmasız düzen)
Emre bu repoyu aynı anda birkaç oturum/yapay zekâyla (Claude, Gemini, …) geliştiriyor. Çakışma, "iki kişi aynı dosyanın aynı yerine yazıyor"dan çıkar; düzen bunu yapısal olarak önler. Ayrıntı: `docs/plan/README.md`.
1. **Başlarken:** `tools/sync.sh` (main'i alır, üretilen dosyaları yeniden derler; push etmez). Sonra `python3 tools/plan.py siradaki`.
2. **İşi sahiplen:** `python3 tools/plan.py al V3-07`. Başkasındaysa durur; başka madde seç. Maddeler `docs/plan/V1…V5` (100 madde); "Alan" sütunu dokunacağın dosyalardır.
3. **Yeni modül:** `python3 tools/plan.py sonek <ad>` → `src/js/x/<NN>_<ad>.js`; global adlar `…NN` ile biter. **`99zzzz…` adlı yeni dosya açma** (x/ eskilerden sonra yüklenir, sıra NN'dir).
4. **Yeni stil:** `src/css/<NN>_<ad>.css`. `src/style.css`'e ekleme yapma (sona iki kişi eklenince çakışır).
5. **Küçük ve sık gönder:** `tools/ship.sh "mesaj" --perf`. Betik main'i alır (`tools/sync.sh`), derler, dala ve main'e iter. `index.html` ve `docs/oto/CHANGELOG.md` çakışmaz (`merge=regen`); kaynakta çakışma varsa durur: çöz, `tools/sync.sh`, tekrar.
6. **Bitirince:** `python3 tools/plan.py bitir V3-07 "not"`. **`docs/PLAN.md`'ye durum yazma** (yalnız Emre'nin hata/karar bildirimleri ve tarihçe orada).
7. **Elle düzenleme yok:** `index.html`, `docs/oto/*` üretilir (MODULES/HOOKS/CSS_AUDIT hiç izlenmez). Gerekirse `python3 tools/build.py`.
8. **Gemini ve diğer ikinci yapay zekâlar:** kod yazma/commit için bu sayfadaki akışı izler; görsel/metin/inceleme çıktısı `docs/fikir/GEMINI_ORTAK.md` kurallarıyla gelir.
9. **Sığ klon:** büyük geçmiş yüzünden `git clone --depth 50` yeter (`.git` ~100 MB; `index.html` her sürümde 3,5 MB).

## Sık kullanılan kancalar
| İş | Nasıl |
|---|---|
| Her kare | `XTICK.push(dt=>…)` (13_content sonrası dosyalarda) |
| Kayıt alanı | `PERSIST.push('alan')`; ayar `SET.x` + `saveSet()`; ayar satırı `setHTML` sarmalayıcısı |
| Pencere, mesaj | `modal(html)` / `modalClose()`; `msg(h)`, `banner(t,s)`, `say(ad,satırlar)`; bildirim `ntfCrit10` / `ntfMid10` |
| Efekt | `addFx(mesh,life,upd)`, `flashFx`, `boltFx`, `spr13(...)`, `decal13` |
| Savaş | `dealHit`, `killEnemy`, `spawnProj` |
| Model | `buildRig(o)` (`r.mats`), kahraman malzemesi `hMat(kind,col)`, doku `pbr(ad,tür)`, `txSet12(m,ad)` |
| Zemin/duvar | `actMats(act|'town')`, shader `wuv12` (99zzz_tex12) |
| Bölge | `switchZone(z,p)`, `inDungeon()`, `Z.act` |
| Test | Playwright'ta `window.__ev("kod")`; açılış pencereleri: localStorage `km_ver_seen=<KMVER>`, `km_s1_seen=1`; yeni karakter `#bNew → #cName → #cGo` |

## Nerede ne var (yalnız gerektiğinde)
- Modül → iş: `python3 tools/kx.py m 'anahtar'` (modül haritası; yerelde üretilir, izlenmez).
- Sarmalama zinciri: `python3 tools/hooks.py` → `docs/oto/HOOKS.md` (izlenmez, yerelde üretilir) — yalnız ilgili fonksiyon satırını `grep`le.
- Mimari/karar/öğrenilenler: `docs/HANDOFF.md` §4 (kurallar), §7 (kararlar), §8 (bilinen sorunlar), "Öğrenilenler" başlıkları.
- Tasarım referansı: `docs/tasarim/` (14 ekran `*/code.html`, görüntüler `png/`). HUD ve paneller buna göre dizilir; zip istenmez, doğrudan oku.
- Plan: `docs/PLAN.md`. Görev metinleri: `docs/PROMPTS60.md` (kartı `kx.py pk` verir). Fikir/paket ayrıntısı: `docs/fikir/`.
- Tasarım dili: karanlık fantezi; Cinzel; altın `#ffe0a8`, kahve `#c8b090`, vurgu `#7fe0ff`; mobil HUD sade, öğeler üst üste binmez.

## Model seçimi (Emre'nin bütçesi)
Model ve çaba her parça için `docs/PLAN.md` tablosunda. Kaba kural: Haiku tek dosyalık net düzeltme, Sonnet birkaç modüllü özellik, Opus animasyon/shader/mimari. Görevin ötesine geçme; büyük yeniden yazım sorulmadan yapılmaz.
