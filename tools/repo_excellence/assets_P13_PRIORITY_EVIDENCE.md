# P13 · Asset öncelik / yükleme sahipliği (137)
Ölçüm commit'i f1f36f3958750022e9d8a03621b20091c466efe0. Gerçek emitted SURUM sürüm haritası, GORSEL744, DOKUQ/PBR, 170 ve 686 yükleme fonksiyonları. Build 1016 catch instrumentation dahil metinler emitted index içinde doğrulandı. Virtual clock/transport fixture gerçek repo asset path/SHA/byte kimliği kullanır; GPU veya gerçek ağ zamanlama talimatı değildir.

## Baseline gerçek kaynak sırası
- 9 gerçek PBR texture title'da bekler (0 active), salon gate 60ms başarılı/başarısız resim olayı sonrası veya 4s fallback / pointerdown. Atlas sadece sayfa tanımıyla istek yok, 128 hücre çağrısı tek atlas isteği; SVG asset native DOM'a eklenene kadar istek yok.
- Kritik Şövalye 686 yeni+170 eski gövde gate öncesi başlar; iki çağıran iki GLB ile sınırlı ve yalnız iki gövde hazır olunca callback çalışır. Cadı aynı iki GLB yolu 6 PBR active iken de hemen başlar. Bu altı sınır PBR FIFO içindir; **global browser priority veya tüm asset'leri kapsayan concurrency limiti değildir.**
- 9 gerçek PBR FIFO yolu, manager 9 start/9 end/0 error, peak6, kuyruk/active 0, tekrar aynı PBR Texture. Eski kritik loader hata → 1500ms sonra retry, yeni body bir istek, callback yalnız eski de hazır olunca.
- Gözlenen açıklar: 686 yeni body başarısız olunca st3 fallback eski gövde, yeniden online/yeni çağrı ile otomatik retry yok. Eski body tamamlanıp yeni beklerken cancel callback 686 cb listesine geçmişse callback yine çalışıyor; gerçek çağıran rig identity kontrolü olduğundan bu fixture stale attachment kanıtı değildir. Yeni *_yeni GLB doğrudan URL ile isteniyor, emitted content version haritasını atlıyor; cache sürümleme riski, canlı CDN olayı ölçülmedi. Bu açıklar P13 adayında değiştirilmedi.

## Native no-renderer kanıt ve tek dar aday
Intro 1110 GORSEL744.doku ve oyun PBR aynı assets/tex/rough_linen_diff.webp kullanabilir. Baseline lane keys resim:... ve doku:... farklı; aynı raw lane wrappers Source/Image ortak, UV bağımsız. PBR ayrı Image/Source. Native Chromium 151, gerçek r147 ImageLoader, gerçek DOM Image, loopback actual repo bytes, HTTP no-store, **WebGLRenderer oluşturulmadı**. Title gate before active0/queue9, atlas native load ve SVG DOM insertion native load; pointerdown active6 queue3, kalan öğeler FIFO, drain no errors.

Aday: yalnız src/js/dunya/22_assets.js dokuSira() içinde gate açıldıktan sonra aynı resim key'i zaten ready (st2, naturalWidth/naturalHeight>0) ise gerçek Image callback ile aktarılır. PBR Texture ve Source bağımsız kalır. Henüz pending/failed/invalid raw image için promotion/dedup yapılmaz; orijinal PBR ImageLoader ve retry akışı aynen. Yeni transfer/manager slot açılmaz; queue pumping, altı sınır ve FIFO değişmez.

| Native no-store | A1 | A2 | B |
|---|---:|---:|---:|
| HTTP asset request |13|13|12|
| rough_linen aynı URL istek |2|2|1|
| rough_linen response body B |80552|80552|40276|
| rough_linen resource transferSize B |81152|81152|40576|
| PBR manager start/end/error |9/9/0|9/9/0|8/8/0|

A/A/B dokuz gerçek texture tam decoded Canvas RGBA SHA ve sampler flags aynı: profil başına 28.311.552 renk kanalı, aynı encoding/wrap/aniso/mip/dim. Raw RGBA SHA aynı, UV bağımsız, B PBR Image aynı fakat Source ayrı. PBR FIFO kalan sekiz sıra aynı; native errors0, active/queue0. Kazanç: bu cold no-store koşulunda 40.276 B image body (40.576 B resource transfer), bir duplicate Image decode isteği kalktı. Browser production cache bazen transferi zaten paylaşabilir; gerçek CDN, GPU texture allocation, FPS veya fiziksel cihaz ölçümü değildir.

6/6 gerçek kaynak/fixture negatif ve invariant testi, ayrıca mevcut asset_pressure.cjs izole aday 2/2 (40 request+retry, 5000 sync cached drain). Aday source SHA256 6a9348d85523eb410dba23877d7c4e8a8e746a4daa2055e6971c37a9f5d7f790, baseline 3184c10aa876d7af042fe17cf6dbde26817033ca6793fc89c5cc2f0fb81635f5. **Üretim kabulü bu araçta 0**, yalnız temp aday; shared source/files değiştirilmedi. Root full-game/yayın kapısı ayrıca.

Tekrarlama:
    node tools/repo_excellence/assets_priority_runtime.cjs "$PWD" f1f36f3 /tmp/priority-runtime.json
    python3 tools/repo_excellence/assets_priority_candidate.py --root "$PWD" --release f1f36f3 --out /tmp/priority-stage
    node tools/repo_excellence/assets_priority_runtime_test.cjs "$PWD" f1f36f3 /tmp/priority-stage/src/js/dunya/22_assets.js
    python3 tools/repo_excellence/assets_priority_native.py --root "$PWD" --release f1f36f3 --chrome "$CHROME" --json /tmp/priority-a1.json
    python3 tools/repo_excellence/assets_priority_native.py --root "$PWD" --release f1f36f3 --chrome "$CHROME" --json /tmp/priority-a2.json
    python3 tools/repo_excellence/assets_priority_native.py --root "$PWD" --release f1f36f3 --candidate /tmp/priority-stage/src/js/dunya/22_assets.js --chrome "$CHROME" --json /tmp/priority-b.json
    python3 tools/repo_excellence/assets_priority_report.py --virtual /tmp/priority-runtime.json --a1 /tmp/priority-a1.json --a2 /tmp/priority-a2.json --b /tmp/priority-b.json --candidate /tmp/priority-stage/manifest.json --json /tmp/priority-summary.json
