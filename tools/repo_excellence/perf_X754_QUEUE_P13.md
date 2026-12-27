# P13 · x754 context generation resource ownership (#112)

Gerçek kaynak 9edb486d76bf806befc105b0764c33e775e7c5c3;
src/js/x/754_akici_yukleme.js base SHA256
c241f4b2f1ef52d30acb937ffc51395ff738b4400e8c881c427fabb9b0d88001,
aday 334e9582ce0fb42b90f60242703a987664cc82d9ea525d97f014a58a77ed520a.
SCOPE: yalnız context generation late texture/material queue
ownership. Shader prewarm, watchdog, kalibrasyon, kalite, görsel
ve oyun davranışı değiştirilmez.

## Gerçek teşhis

x754 S.kuy array, kuyTex754 Set, kuyNes754 Map, kuyMat754 Set
scene object/material/texture strong reference'ları tutuyor.
Eski kod context lost sırasında program-pin kuyruğunu bosalt ile
temizler, fakat late queue temizliği yalnız restore callback'inde ve
PIN754 açık ise yapılır. Context hiç dönmezse detached mesh/texture
ref'leri tutulur. c754p=0 QA yolunda context restore olsa bile S.sicak
ve S.gor eski GL nesline ait kabul edilmiş kaynakları hatırlamaya devam
eder. Bunlar WeakMap/WeakSet olduğu için strong ref leak diye
sunulmaz; eski GPU generation sıcaklık durumunun yanlış korunmasıdır.

Aday mevcut kuyTemiz754'i loss event'inde çağırır, PIN'den bağımsız
restore event'inde late queue ve warm WeakMap/WeakSet'i resetler.
Eski PIN bosalt/bindProgram/PSC akışı aynen kalır. Loss sırasında
late async asset-scan yeniden queue oluşturmasın diye artim başında
mevcut GFX69.lost guard'u; normal per-frame drain birIs ve XTICK
byte unchanged. Resource ownership yalnız queue references: nesne,
program, texture veya geometry dispose eklenmez, diğer sahiplerin
kaynaklarına dokunulmaz. Fiziksel FPS/CPU kazancı iddiası yok.

## CPU normal davranış eşitliği

Gerçek r147 Three.Scene/Mesh/DataTexture/ShaderMaterial nesneleri,
x754 gerçek kaynak fonksiyonları ve gerçek event registration
satırları, renderer properties/initTexture/compile gözlem fixture'ı.
PIN on/off × normal, repeat, replace, remove, retry(exception), zone
=12/12 exact queue order, dedup, uploads, compile ordering, set/map
sizes, scene parent identity, warm/seen state. Gözlenen lifecycle
koşusunda baseline 5 queued refs hem PIN açık hem kapalı loss
sonrası tutuluyor; candidate her iki durumda zero, late asset
rescan zero. PIN off baseline restore sonrası 5 refs ve warm=true;
candidate 0, warm=false. PIN on restore sonrası iki taraf reset.

## Gerçek WebGL context lifecycle

Chrome151 patched r147 + gerçek renderer, 96×72 pixel, fixture
x754 queue/listeners unchanged source extraction. Gerçek
WEBGL_lose_context, trusted lost/restored olayları (her 4 koşuda).
Normal scene warm+render, ardından iki late job queue ve mesh detach,
loss, late rescan, restore, normal current scene yeniden warm+render.

| PIN | Sürüm | Loss öncesi | Lost | Late rescan | Restored | Warm |
|---|---|---:|---:|---:|---:|---|
| off | baseline | 2 | 2 | 2 | 2 | true |
| off | candidate | 2 | 0 | 0 | 0 | false |
| on | baseline | 2 | 2 | 2 | 0 | false |
| on | candidate | 2 | 0 | 0 | 0 | false |

4/4 actual context loss/restore başarılı, candidate iki modda
queue drain sonrası n/sets/maps zero, GL0, page error0. Baseline
ve candidate normal piksel karşılaştırması 55296 RGBA byte exact;
candidate normal/restored aynı piksel karşılaştırması yine 55296
RGBA byte exact. Son aktif nesneler yeniden çizildi; fixture
program-pin hook counters gözleniyor, PIN shader algorithm itself
değiştirilmedi. Yalnız strong reference release kanıtı; GC heap
boyutu veya bütün oyun FPS ölçümü değil.

## Reproduce

    git show 9edb486:src/js/x/754_akici_yukleme.js >/tmp/queue-before.js
    node tools/repo_excellence/perf_x754_queue_test.cjs . /tmp/queue-before.js src/js/x/754_akici_yukleme.js /tmp/queue-cpu.json
    python3 tools/repo_excellence/perf_x754_queue_web.py . /tmp/queue-before.js src/js/x/754_akici_yukleme.js --chrome /path/to/chrome-headless-shell --out /tmp/queue-web.json

Aday parent'a isolated source/patch verildi; claim/build/critical
test/release parent tarafından. Bu fixture bütün oyun context recovery
testi değildir; gerçek GL events ve queue ownership kapsamındadır.
