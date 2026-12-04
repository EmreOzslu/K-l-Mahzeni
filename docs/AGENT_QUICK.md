# AGENT_QUICK · tek okumada başla (≈2K token)

Kül Mahzeni: vanilla JS + three.js **r147**, Türkçe ARPG. Kullanıcı **Emre**, ona **Türkçe**, kısa ve doğal yaz. Test edemediğini açıkça söyle.
Bu kart yeterli; uzun belgeleri **baştan sona okuma**, yalnız gerektiğinde ilgili başlığı oku (aşağıdaki "Nerede ne var").

## ⚡ 60 FPS ŞİARI (kırmızı çizgi; her şeyden önce gelir)
60 FPS altına düşen hiçbir değişiklik kabul edilmez; güzellik, özellik ve detay bütçesi FPS'ten sonra gelir. Hedef cihaz: orta sınıf Android + iPad (MID kalite).
1. **Ölç, tahmin etme.** Shader, efekt, kare başına çalışan kod (XTICK, render sarmalayıcısı), sahneye nesne/ışık/doku ekleyen her iş için `python3 tools/perf.py` (kale + zindan; `-v` ayrıntı). Bitirirken `tools/ship.sh "…" --perf`. Kapı geçmeden commit yok.
2. **Kademeli kalite.** Her pahalı özellik kademeli olsun ve FPS yöneticisine (`69_fps.js` `fgApply`) bağlansın: `TX12.q` 1 tam · .5 hafif · 0 tek örnek; `FX13.max`; DPR. Pahalı yol varsayılan olmasın: MID/LOW varsayılanı hafif kademe.
3. **Bütçe (MID):** kare başına JS < 6 ms (masaüstü ölçümü), çizim çağrısı kalede ≤ 500, zindanda ≤ 260, her yeni piksel-başı doku okuması en çok 2 örnek; yeni dinamik ışık ekleme. Kare başına `new`/büyük dizi yok; DOM'a her karede yazma yok.
4. **Statik şeyleri birleştir/örnekle:** tekrar eden dekor `InstancedMesh`, küçük prop için çokgen sayısı < 1500.
5. **Gerçek cihaz ölçümü** olmadan "60 FPS" deme; yazılım çizici yalnız göreli (regresyon) kapısıdır, gerçek FPS'i garanti etmez. Doğrulanmadıysa açıkça "gerçek cihazda ölçülmedi" yaz.
   **Ölçüm rutini:** cihazda oyunu aç → `?prof` ya da Ayarlar → Performans profili → *Ölç* (10 sn gerçek oyun, zindanda dövüşürken) → *İndir* (`km-olcum-*.txt`). Repoya al: `python3 tools/olcum.py dosya.txt "Cihaz adı" [not]` → `docs/olcum/` + `docs/olcum/README.md` tablosu (✔ ≥58 FPS ve ≤3 uzun kare). Büyük görsel/kale değişikliğinden sonra Emre'den bir ölçüm iste.

## Görev nasıl başlar (en ucuz yol)
0. Ne yapılacağı belirsizse: `python3 tools/kx.py plan` → `docs/PLAN.md` (durum, sıradaki iş, bekleyen hatalar; tek plan kaynağı).
1. Kullanıcı bir parça adı verdiyse (önce revize `R1`…`R4`; `K1`…`K14`, eski `H1`, `S2`…): `python3 tools/kx.py pk R1` → paketin tüm görevleri tam metinle. Başka bir şey okumana gerek yok.
2. Tek görev: `python3 tools/kx.py t A12 E6`.
3. Kodu bul: `python3 tools/kx.py d killEnemy` (tanım + tüm sarmalayıcılar), `python3 tools/kx.py g 'desen' [-f dosya] [-w 60]` (kesik bağlamlı arama).
4. Satırı oku: `python3 tools/kx.py s src/js/07_combat.js:204@1500` (satırın o ofsetten 600 karakterlik dilimi, `;` ile bölünmüş).
5. HUD/CSS işinde bitirmeden önce `python3 tools/hud.py` (7 ekran boyutunda çakışma testi; kalıcı çakışma 0 olmalı).
6. Bitir: `tools/ship.sh "Türkçe mesaj"` (derle + kontrol + hızlı QA + commit + main'i al + dala ve main'e push). Belge/araç işinde `--noqa`, büyük işte `--full`.
   Ortak yazar satırı: `KM_COAUTHOR="Claude <Model> <noreply@anthropic.com>" KM_SESSION=<oturum url> tools/ship.sh "…"` (sistemin verdiği satırları kullan).

## Token kuralları
- **Kod satırları çok uzun** (1600+ satır >2 KB). `Read`'i tüm dosyaya, `cat`/düz `grep`'i src/js'e uygulama → `kx.py g` / `kx.py s` kullan.
- `index.html` (3 MB derleme çıktısı) ve gömülü veri modülleri (`01b,01c,03b,09a,49z,58,59,59b`) `.ignore`'da; onları asla okuma.
- `docs/arsiv/` (EKSIKLER 150 KB, YAPILACAKLAR 44 KB) ve `docs/oto/CHANGELOG.md` okunmaz; gerekirse `grep -n` ile tek madde.
- Ekran görüntüsünü yalnız görsel iş gerektiriyorsa al, ölçek 1. Duruş/tutuş yakın çekimi: `python3 tools/pose.py sovalye sword great --dun` (KM_HL=1 silahı pembe boyar, KM_CB=1 savaş duruşu, `--act swing@.5`), şerit: `tools/montage.py`. QA çıktısını kendin okuma, `ship.sh` özetler.
- Bir paketi bitirince durma noktası: kısa Türkçe özet (ne yapıldı / doğrulanmadı) + commit kimliği.

## Altın kurallar
- Yalnız `src/` (ve `tools/`, `docs/`) düzenle; `index.html` derleyici üretir. Şu yolları taşıma: `index.html assets/ sw.js og.jpg s1/ manifest.webmanifest icon-*.png`.
- **Tek kapsam:** tüm `src/js/NN_*.js` ada göre sıralı tek fonksiyonda birleşir. Yeni global = benzersiz sonek (`…14`), önce `kx.py g '\bAD\b'`.
- **Oyun olayına tepki → ON, sarmalama değil:** `ON.add('kill',e=>{…},öncelik,'kimlik')` (olaylar: preHit hit hurt roll skill kill cost die enemies; ayrıntı `src/js/99zzzzzz_on.js` başı, dinleyici listesi `docs/oto/HOOKS.md`). Yeni olay gerekiyorsa ON dosyasına TEK tetikleyici sarmalayıcı ekle.
- **Olay olmayan yerde sarmala, üzerine yazma:** `{const _x=fn;fn=function(){…;return _x.apply(this,arguments)}}`. Baştan `fn=function` önceki sarmalayıcıları siler (ship.sh uyarır).
- **Determinizm:** harita üretimi `seeded()` içinde; online misafir aynı seed'den üretir.
- Materyalleri her karede `new` yapma (dispose işlemsiz; önbellekle). Düşük kalite (`QL`) de kapsanmalı.
- **Düzen:** `docs/` köküne yeni belge açma. Durum/sıra/bitenler/eksikler → yalnız `docs/PLAN.md` (tek kaynak; ikinci yapılacak listesi açma). Yeni fikir/paket ayrıntısı → `docs/fikir/AD.md`. Araç çıktısı → `docs/oto/`. Biten/eskiyen → `docs/arsiv/`. Kök dizine dosya ekleme.
- Emre adına şifre/token girme, hesap açma. PR yalnız istenirse. Sürüm (`KMVER`, `27_v103.js`) yalnız özellik paketinde artar.

## Koordinasyon (birden çok yapay zekâ aynı repoda)
Emre bu repoyu aynı anda birkaç oturum/ajanla geliştiriyor. Çakışma ve kopya iş olmaması için:
1. **Başlarken:** `git fetch origin main && git merge origin/main` (dalın main'in gerisindeyse önce yetiş). Sonra `kx.py plan`.
2. **İşi sahiplen:** `docs/PLAN.md` §1'de satırın "Kim" sütununa dal adını yaz, commit+push et. Başkasının sahiplendiği işe dokunma; §2'de bitmiş bir maddeyi yeniden yapma (önce `kx.py g` ile kodda ara).
3. **Sonek al:** PLAN §5 "Global sonek kaydı"ndaki sıradaki boş numarayı al, oraya yaz. Yeni dosya `99…_adNN.js`, tüm globalleri `…NN` ile biter.
4. **Küçük ve sık gönder:** her bitmiş parça `tools/ship.sh` ile main'e gider. Betik main'i otomatik alır; üretilen dosyalardaki (`index.html`, `docs/oto/`) çakışmayı yeniden derleyerek çözer, kaynakta çakışma varsa durur: çöz, derle, tekrar çalıştır. Saatlerce main'den ayrı kalan dal birleşemez hale gelir.
5. **Üretilen dosyaları elle birleştirme:** `index.html` ve `docs/oto/*` çakışırsa `git checkout --ours` + `python3 tools/build.py` + `python3 tools/hooks.py`.
6. **Bitirince:** PLAN §1 satırını güncelle (durum, "Kim" → —), §2'ye commit kimliğiyle ekle, kalanı açıkça yaz. Gerçek cihazda ölçülmediyse belirt.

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
- Modül → iş: `python3 tools/kx.py m 'anahtar'` (docs/oto/MODULES.md'den satır).
- Sarmalama zinciri: `docs/oto/HOOKS.md` (`python3 tools/hooks.py` üretir) — yalnız ilgili fonksiyon satırını `grep`le.
- Mimari/karar/öğrenilenler: `docs/HANDOFF.md` §4 (kurallar), §7 (kararlar), §8 (bilinen sorunlar), "Öğrenilenler" başlıkları.
- Plan: `docs/PLAN.md`. Görev metinleri: `docs/PROMPTS60.md` (kartı `kx.py pk` verir). Fikir/paket ayrıntısı: `docs/fikir/`.
- Tasarım dili: karanlık fantezi; Cinzel; altın `#ffe0a8`, kahve `#c8b090`, vurgu `#7fe0ff`; mobil HUD sade, öğeler üst üste binmez.

## Model seçimi (Emre'nin bütçesi)
Model ve çaba her parça için `docs/PLAN.md` tablosunda. Kaba kural: Haiku tek dosyalık net düzeltme, Sonnet birkaç modüllü özellik, Opus animasyon/shader/mimari. Görevin ötesine geçme; büyük yeniden yazım sorulmadan yapılmaz.
