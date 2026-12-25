#!/usr/bin/env python3
"""Kül Mahzeni derleyicisi.

src/js/<alan>/NN_*.js modüllerini ada göre sıralı birleştirir, src/style.css ile
src/template.html içine yerleştirir, three.js r147 betiklerini vendor/ klasöründen
satır içine gömer ve depo kökündeki index.html'i (çevrimdışı tek dosya) üretir.

Kullanım:
  python3 tools/build.py            # index.html üret
  python3 tools/build.py --check    # ayrıca JS sözdizimini node ile denetle
  python3 tools/build.py --verify   # dosya yazmadan index.html ve bağlantılı sesleri doğrula
  python3 tools/build.py --verify --check  # ayrıca oyun ve editör sözdizimini denetle
  python3 tools/build.py --single YOL  # her şey gömülü tek dosya (Claude artifact / çevrimdışı paylaşım)

Web/APK çıktısında (index.html) ses örnekleri ve müzikler gömülmez: assets/snd/ altına
içerik özetiyle adlandırılmış .mp3 olarak yazılır ve oyun bunları "@yol" işaretiyle
arka planda kademeli yükler. --single çıktısı her şeyi base64 olarak içinde taşır.
"""
import glob, hashlib, os, re, subprocess, sys, tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import srcmap

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, VENDOR, OUT = (os.path.join(ROOT, p) for p in ('src', 'vendor/three-r147', 'index.html'))


def read(p):
    with open(p, encoding='utf-8') as f:
        return f.read()


def modules():
    return srcmap.js_modules(ROOT)


# body…:has(…) kuralı ilk stil hesabında bir kez bile denenirse tarayıcı gövdeyi kalıcı ":has çapası" sayar; sonra sayfaya giren
# her öğe bütün arayüzün stilini baştan hesaplatır (V10-A2: karede 40 ms). Kural kilitli yazılır (:not(*) hiçbir şeyle eşleşmez,
# önceliği değiştirmez); 01_b_stil703 açılışta kilidi çözüp sınıfa çevirir.
GOVDE_HAS = re.compile(r'((?:\bbody(?:[.#][\w-]+|:is\([^(){}]*\)|:not\([^(){}]*\)|\[[^\]]*\])*)|(?::is\(\s*body[\w.#-]*(?:\s*,\s*body[\w.#-]*)*\s*\)(?:[.#][\w-]+|:not\([^(){}]*\))*)):has\(')


def css_text():
    return GOVDE_HAS.sub(r'\1:not(*):has(', '\n'.join(read(f) for f in srcmap.css_files(ROOT)))


AUDIO_MODULES = ('01b_samples.js', '01c_eleven.js', '58_sfx2.js', '59_music.js', '59b_bossmusic.js', '41_thyra.js')
SND = os.path.join(ROOT, 'assets', 'snd')
B64_MP3 = re.compile(r'(["\'])((?:SUQz|//[s-u])[A-Za-z0-9+/=]{1500,})\1')


def externalize(name, text, written, *, write=True):
    """Gömülü mp3 base64 dizgilerini assets/snd/<özet>.mp3 dosyalarına taşır, yerine "@yol" koyar."""
    import base64
    if name not in AUDIO_MODULES:
        return text
    known = {}
    for f in ('dungeon_music.mp3', 'boss_music.mp3'):
        fp = os.path.join(ROOT, 'assets', f)
        if os.path.exists(fp):
            with open(fp, 'rb') as fh:
                known[hashlib.sha1(fh.read()).hexdigest()] = 'assets/' + f

    def rep(m):
        raw = base64.b64decode(m.group(2))
        h = hashlib.sha1(raw).hexdigest()
        rel = known.get(h) or 'assets/snd/' + h[:16] + '.mp3'
        if write and rel.startswith('assets/snd/') and rel not in written:
            os.makedirs(SND, exist_ok=True)
            fp = os.path.join(ROOT, rel)
            if not os.path.exists(fp):
                with open(fp, 'wb') as fh:
                    fh.write(raw)
            written.add(rel)
        return m.group(1) + '@' + rel + m.group(1)
    return B64_MP3.sub(rep, text)


GORSEL_MODULES = ('09a_hudimg.js', '03b_vfxtex.js')
B64_WEBP = re.compile(r'(["\'])data:image/webp;base64,([A-Za-z0-9+/=]{200,})\1')


def externalize_images(name, text):
    """V9-A27: gömülü arayüz ve efekt resimleri assets/ui/gomulu/<özet>.webp olur; oyun metniyle yarışmadan iner, önbellekte kalır."""
    import base64
    if name not in GORSEL_MODULES:
        return text

    def rep(m):
        raw = base64.b64decode(m.group(2))
        rel = 'assets/ui/gomulu/' + hashlib.sha1(raw).hexdigest()[:16] + '.webp'
        fp = os.path.join(ROOT, rel)
        if not os.path.exists(fp):
            os.makedirs(os.path.dirname(fp), exist_ok=True)
            with open(fp, 'wb') as fh:
                fh.write(raw)
        return m.group(1) + rel + m.group(1)
    return B64_WEBP.sub(rep, text)


def inline_audio(name, text):
    """Restore original MP3 bytes only for standalone offline exports."""
    import base64
    if name not in AUDIO_MODULES:
        return text
    ref = re.compile(r"([\"'])@(assets/(?:snd/[0-9a-f]{16}|(?:boss|dungeon)_music)\.mp3)\1")

    def rep(m):
        with open(os.path.join(ROOT, m.group(2)), 'rb') as fh:
            payload = base64.b64encode(fh.read()).decode('ascii')
        return m.group(1) + payload + m.group(1)

    return ref.sub(rep, text)


def inline_season(text):
    """Single-file exports carry the exact four WebP payloads again."""
    import base64
    pattern = re.compile(r"assets/season/packed/s1_[a-z]+-[0-9a-f]{12}\.webp")

    def rep(m):
        with open(os.path.join(ROOT, m.group(0)), 'rb') as fh:
            raw = fh.read()
        if hashlib.sha256(raw).hexdigest()[:12] != m.group(0).rsplit('-', 1)[1][:-5]:
            sys.exit('hata: görsel özeti uyuşmuyor: ' + m.group(0))
        return 'data:image/webp;base64,' + base64.b64encode(raw).decode('ascii')

    return pattern.sub(rep, text)


GORSEL_KLASOR = ('', 'hero', 'equip547', 'ic12', 'ui12', 'fx13', 'tex', 'baski1090')   # '' = assets/*.glb
GORSEL_IM = '{}/*GORSEL_SURUM*/'


def gorsel_surum(name, text):
    """744: görsel adreslerine içerik özeti (?v=). Dosya değişince adres değişir; önbellekteki eski tasarım yeni oyunda açılamaz."""
    import json
    if name != '01d_gorsel744.js':
        return text
    if text.count(GORSEL_IM) != 1:
        sys.exit('hata: 01d_gorsel744.js içinde sürüm işareti yok')
    A, surum = os.path.join(ROOT, 'assets'), {}
    for k in GORSEL_KLASOR:
        for f in sorted(glob.glob(os.path.join(A, k, '*.*'))):
            if f.endswith('.glb' if not k else ('.glb', '.webp', '.png')):
                with open(f, 'rb') as fh:
                    surum[os.path.relpath(f, ROOT).replace(os.sep, '/')] = hashlib.sha1(fh.read()).hexdigest()[:7]
    return text.replace(GORSEL_IM, json.dumps(surum, separators=(',', ':')))


# 01_d_program1013 three.js'e üç noktadan bağlanır: program anahtarı hesaplanmadan önce ve değerler malzemeye bağlanırken.
THREE_YAMA = (
    ('o=rt.getParameters(t,r.state,s,e,i)', 'o=self.KM1013(t,rt.getParameters(t,r.state,s,e,i))'),
    ('function Bt(t,e){const i=K.get(t);', 'function Bt(t,e){const i=K.get(t);void 0!==e.opak1013&&i.uniforms&&i.uniforms.opak1013&&(i.uniforms.opak1013.value=e.opak1013),void 0!==e.ton1013&&i.uniforms&&i.uniforms.ton1013&&(i.uniforms.ton1013.value=e.ton1013,i.uniforms.sis1013.value=e.sis1013);'),
    ('i.vertexTangents=e.vertexTangents,i.toneMapping=e.toneMapping}', 'i.vertexTangents=e.vertexTangents,i.toneMapping=e.toneMapping,e.asil1013&&(i.toneMapping=e.asil1013[0],i.outputEncoding=e.asil1013[1])}'),
    # 1014: program hazır değilse parça bu karede çizilmez; uniform listesi ilk çizimde kurulur, derleme beklenmez
    ('const p=h.getUniforms(),m=ss.seqWithValue(p.seq,u);return n.currentProgram=h,n.uniformsList=m,h}', 'return n.currentProgram=h,n.uniformsList=null,h}'),
    ('let b=_.currentProgram;!0===M&&(b=Ut(n,e,r));', 'let b=_.currentProgram;const b14=b;!0===M&&(b=Ut(n,e,r));if(!b.h1014&&self.KM1014(b,b14,e))return null;_.uniformsList||(_.uniformsList=ss.seqWithValue(b.getUniforms().seq,_.uniforms));'),
    ('return b}(t,e,i,n,r);Z.setMaterial(n,a);', 'return b}(t,e,i,n,r);if(null===o)return;Z.setMaterial(n,a);'),
)


def vendor_script(m):
    url = m.group(1)
    rel = 'build/three.min.js' if url.endswith('three.min.js') else re.split(r'three@[\d.]+/', url)[1]
    js = read(os.path.join(VENDOR, rel))
    if rel == 'build/three.min.js':
        for eski, yeni in THREE_YAMA:
            if js.count(eski) != 1:
                raise SystemExit('three.min.js yaması tutmadı: ' + eski)
            js = js.replace(eski, yeni)
        js = 'self.KM1013=self.KM1013||function(m,p){return p};self.KM1014=self.KM1014||function(p){p.h1014=1;return!1};\n' + js
    return '<script>' + js.replace('</script', '<\\/script') + '</script>'


# 1016: boş catch bloğu hatayı yutar; derlemede sayacı çağırır. İşçi ya da defter yoksa KH tanımsızdır, çağrı atlanır.
BOS_CATCH = re.compile(r'\bcatch\s*(?:\(\s*([A-Za-z_$][\w$]*)\s*\))?\s*\{\s*\}')


# web paketleyicisi (ops/cloudflare/account) bu modüllerde boş catch'li satırları harfi harfine arar: metinleri değişmez
CAPALI = {'99zzzzzzzzzzzzzz_gate27.js', '99zzzzzzzzzzzz_ux26.js', '99zzz_a11y12.js', '56_flow.js', '55_qol.js', '70_perf.js', '09b_hud.js', '10_main.js', '149_npccol.js', '41_thyra.js'}


def hata_defteri(path, text):
    if os.path.basename(path) in CAPALI:
        return text
    return BOS_CATCH.sub(lambda m: 'catch(%s){self.KH&&KH(%s)}' % ((m.group(1) or '_h',) * 2), text)


def build(single=False, *, write_audio=True):
    written = set()
    def module(path):
        name, text = os.path.basename(path), read(path)
        if not single:
            return gorsel_surum(name, externalize_images(name, externalize(name, text, written, write=write_audio)))
        if name == '49z_s1img.js':
            return inline_season(text)
        if name == '265_kayitli_darbe_sesi.js':
            import base64
            def wave(match):
                with open(os.path.join(ROOT, match.group(0)), 'rb') as fh:
                    return 'data:audio/mpeg;base64,' + base64.b64encode(fh.read()).decode('ascii')
            return re.sub(r'assets/combat-audio/[a-z0-9]+\.mp3', wave, text)
        return inline_audio(name, text)

    js = '\n'.join(hata_defteri(f, module(f)) for f in modules())
    html = read(os.path.join(SRC, 'template.html')).replace('/*CSS*/', css_text()).replace('/*JS*/', js)
    html = re.sub(r'<script src="([^"]+)"[^>]*></script>', vendor_script, html)
    if 'src="https' in html:
        sys.exit('hata: gömülmemiş harici betik kaldı')
    return js, html


def changelog():
    """docs/oto/CHANGELOG.md'yi oyun içi sürüm notlarından (27_v103.js) üretir: tek kaynak."""
    import html as H
    src = read(srcmap.find(ROOT, '27_v103.js'))
    out = ['# Sürüm Notları', '', 'Bu dosya `tools/build.py` tarafından `src/js/cekirdek/27_v103.js` içindeki oyun içi notlardan üretilir; elle düzenleme. Daha eskisi git geçmişinde.', '']
    for t, ul in re.findall(r'<div class="s">(.*?)</div>\s*<ul>(.*?)</ul>', src, re.S):
        out += ['## ' + H.unescape(re.sub('<[^>]+>', '', t)).strip(), '']
        for li in re.findall(r'<li>(.*?)</li>', ul, re.S):
            li = re.sub(r'<b>(.*?)</b>', r'**\1**', li).replace("\\'", "'")
            out.append('- ' + H.unescape(re.sub('<[^>]+>', '', li)).strip())
        out.append('')
    with open(os.path.join(ROOT, 'docs', 'oto', 'CHANGELOG.md'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(out))


# Merge delimiters are not CSS syntax: a lone ======= silently swallows the next rule.
MERGE_MARKER = re.compile(r'^(?:<{7,}(?:[ \t].*)?|={7,}[ \t]*|>{7,}(?:[ \t].*)?|\|{7,}(?:[ \t].*)?)$', re.M)


def merge_markers_check(files):
    for f in files:
        content = read(f)
        match = MERGE_MARKER.search(content)
        if match:
            line = content.count('\n', 0, match.start()) + 1
            sys.exit(f'hata: çözülmemiş birleştirme işareti {os.path.relpath(f, ROOT)}:{line}')


def css_check():
    css = css_text()
    body = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    depth = 0
    for ch in body:
        depth += (ch == '{') - (ch == '}')
        if depth < 0:
            sys.exit('hata: CSS (style.css + src/css) içinde fazladan }')
    if depth:
        sys.exit(f'hata: CSS (style.css + src/css) içinde {depth} kapanmamış {{')


def dup_check(js):
    """Aynı ada sahip üst düzey const/let iki kez tanımlanırsa derleme kırılır; erkenden yakala."""
    seen = {}
    for f in modules():
        for m in re.finditer(r'^(?:const|let) ([A-Za-z_$][\w$]*)\s*=', read(f), re.M):
            n = m.group(1)
            if n in seen and seen[n] != os.path.basename(f):
                sys.exit(f'hata: {n} hem {seen[n]} hem {os.path.basename(f)} içinde tanımlı')
            seen[n] = os.path.basename(f)
    # Aynı üst düzey function adı iki dosyada: sonraki sessizce öncekini ezer. Eski iki kayıt bilinen/kabul edilmiş.
    LEGACY = {'pay', 'fmtN'}
    fseen = {}
    for f in modules():
        if os.path.basename(f) in AUDIO_MODULES:
            continue
        for m in re.finditer(r'^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(', read(f), re.M):
            n = m.group(1)
            if n in fseen and fseen[n] != f and n not in LEGACY:
                sys.exit(f'hata: function {n} hem {os.path.relpath(fseen[n], SRC)} hem {os.path.relpath(f, SRC)} içinde tanımlı (sonraki sessizce ezer; yeniden adlandır ya da sarmala)')
            fseen.setdefault(n, f)


GROUPS = [
    (1, 5, 'Temel: yardımcılar, veri, motor, iskelet, eşya'),
    (6, 12, 'Dünya, savaş, olaylar, arayüz, ana döngü, girdi, online'),
    (13, 68, 'İçerik ve sistem paketleri (eklendikleri sırayla)'),
    (69, 99, 'Alfa dönemi: performans, hesap, ön yüz, biyomlar, mobil, online, 1.0 modülleri'),
    (1000, 1000, 'Yeni modüller: src/js/x/ (sonek numarasına göre, eskilerden sonra yüklenir)'),
]


def modules_doc():
    """docs/oto/MODULES.md: her modülün ilk yorum satırından otomatik modül haritası."""
    rows = {g: [] for g in GROUPS}
    for f in modules():
        name = os.path.basename(f)
        head = read(f)[:1200]
        m = re.search(r'/\*+\s*=*\s*(.*?)\s*=*\s*(?:\*/|\n)', head, re.S)
        title = re.sub(r'\s+', ' ', m.group(1)).strip(' =·') if m else ''
        num = int(re.match(r'\d+', name).group())
        kb = os.path.getsize(f) // 1024
        if srcmap.is_new(f):
            name = 'x/' + name
            num = 1000
        g = next(g for g in GROUPS if g[0] <= num <= g[1])
        rows[g].append(f'| `{name}` | {title.replace("|", "/")} | {kb} |')
    out = ['# Modül haritası', '',
           '`tools/build.py` tarafından her modülün ilk yorum satırından üretilir; elle düzenleme. '
           'Modüller ada göre sıralı tek kapsamda birleşir: sonra gelen dosya öncekinin fonksiyonlarını sarmalar (bkz. `docs/AGENT_QUICK.md`).', '']
    for g in GROUPS:
        out += [f'## {g[0]:02d}–{g[1]:02d} · {g[2]}', '', '| Dosya | Ne yapar | KB |', '|---|---|---:|'] + rows[g] + ['']
    with open(os.path.join(ROOT, 'docs', 'oto', 'MODULES.md'), 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(out))


def check(js):
    merge_markers_check([*srcmap.css_files(ROOT), *modules(), os.path.join(SRC, 'template.html')])
    css_check()
    dup_check(js)
    node_check('(function(){' + js + '})();')


def node_check(text):
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as t:
        t.write(text)
    try:
        subprocess.run(['node', '--check', t.name], check=True)
    finally:
        os.unlink(t.name)


ED = os.path.join(SRC, 'editor')
ED_OUT = os.path.join(ROOT, 'editor')


def editor_data():
    """Atölye sayfası için sınıf ve bölüm adları (oyun kaynağından; elle liste tutulmaz)."""
    import json
    d = read(srcmap.find(ROOT, '02b_data.js'))
    i = d.index('const CLASSES=')
    cls = dict(re.findall(r"[{,\s](\w+):\{n:'([^']+)',res:", d[i:i + 20000]))
    alls = '\n'.join(read(f) for f in modules() if os.path.basename(f) not in AUDIO_MODULES)
    cls.update(re.findall(r"CLASSES\.(\w+)\s*=\s*\{n:'([^']+)'", alls))
    cls.update(re.findall(r"Object\.assign\(CLASSES\.(\w+),\{n:'([^']+)'", alls))
    j = d.index('const ACTS=')
    acts = [a or b for a, b in re.findall(r"\{n:'([^']+)',outdoor|\{n:'([^']+)',floor", d[j:j + 6000])][:5]
    return (json.dumps([{'n': a} for a in acts], ensure_ascii=False),
            json.dumps({k: {'n': v} for k, v in cls.items()}, ensure_ascii=False))


def build_katalog():
    """assets/varlik/katalog.json: atölyenin "Oyundan al" listesi (tüm GLB'ler + oyunda nerede/ne boyda kullanıldıkları)."""
    import json, re
    A = os.path.join(ROOT, 'assets')
    names = sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(A, '*.glb')))
    if not names:
        return
    js = '\n'.join(read(f) for f in sorted(glob.glob(os.path.join(SRC, 'js', '**', '*.js'), recursive=True)))
    info = {}
    def block(name):
        m = re.search(r'const ' + name + r'=\{(.*?)\};', js, re.S)
        return m.group(1) if m else ''
    for key, body in re.findall(r"(\w+):\[((?:\['[^']+',[^\]]*\],?)+)\]", block('WGLB')):
        for n, ln, gt in re.findall(r"\['([^']+)',([\d.]+),([\d.]+)\]", body):
            info.setdefault(n, {'tip': 'silah', 'len': float(ln), 'gt': float(gt), 'wm': key, 'yer': 'silah: ' + key})
    for key, body in re.findall(r"(\w+):\[((?:\['[^']+',[^\]]*\],?)+)\]", block('PGLB')):
        for n, h in re.findall(r"\['([^']+)',([\d.]+)", body):
            info.setdefault(n, {'tip': 'dekor', 'h': float(h), 'yer': 'eşya: ' + key})
    for key, body in re.findall(r"(\w+):\[((?:\['[^']+',[^\]]*\],?)+)\]", block('DRESS')):
        for n, h, mode in re.findall(r"\['([^']+)',([\d.]+),'(\w+)'\]", body):
            info.setdefault(n, {'tip': 'dekor', 'h': float(h), 'yer': 'oda süsü: ' + key})
    for n, h in re.findall(r"placeGLB\([^,()]+,'([^']+)',\{[^}]*?\bh:([\d.]+)", js):
        info.setdefault(n, {'tip': 'diger', 'h': float(h), 'yer': 'oyunda'})
    out = []
    for n in names:
        e = {'n': n, 'kb': round(os.path.getsize(os.path.join(A, n + '.glb')) / 1024)}
        e.update(info.get(n, {'tip': 'diger', 'yer': 'oyunda' if ("'" + n + "'") in js else 'depoda (kullanılmıyor)'}))
        out.append(e)
    os.makedirs(os.path.join(A, 'varlik'), exist_ok=True)
    txt = json.dumps({'v': 1, 'glb': out}, ensure_ascii=False, separators=(',', ':'))
    f = os.path.join(A, 'varlik', 'katalog.json')
    if not os.path.exists(f) or read(f) != txt:
        with open(f, 'w', encoding='utf-8') as fh:
            fh.write(txt)


def build_editor(*, write=True):
    """editor/index.html: bağımsız Varlık Atölyesi sayfası (three.js + 72_varlik + 73_atolye + stil)."""
    if not os.path.isdir(ED):
        return None
    import json
    pick = lambda pat: sorted(glob.glob(os.path.join(SRC, pat)))
    jsf = pick('js/x/*_varlik.js') + pick('js/x/*_atolye.js') + pick('js/x/*_anatomi.js')  # V6-13 anatomi sekmesi atölyeyi sarar (sonra yüklenmeli)
    acts, cls = editor_data()
    shim = read(os.path.join(ED, 'shim.js')).replace('/*ACTS*/', acts).replace('/*CLASSES*/', cls)
    js = '(function(){' + '\n'.join([shim] + [read(f) for f in jsf]) + '\n})();'
    css = '\n'.join(read(f) for f in pick('css/*_atolye.css'))
    three = read(os.path.join(VENDOR, 'build/three.min.js'))
    html = read(os.path.join(ED, 'template.html')).replace('/*CSS*/', css).replace('/*JS*/', js.replace('</script', '<\\/script')).replace('/*THREE*/', three.replace('</script', '<\\/script'))
    if not write:
        return js
    os.makedirs(ED_OUT, exist_ok=True)
    with open(os.path.join(ED_OUT, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(html)
    man = {'name': 'Kül Mahzeni · Varlık Atölyesi', 'short_name': 'KM Atölye', 'start_url': './', 'scope': './', 'display': 'fullscreen',
           'orientation': 'any', 'background_color': '#15110e', 'theme_color': '#15110e',
           'icons': [{'src': '../icon-192.png', 'sizes': '192x192', 'type': 'image/png'}, {'src': '../icon-512.png', 'sizes': '512x512', 'type': 'image/png'}]}
    with open(os.path.join(ED_OUT, 'manifest.webmanifest'), 'w', encoding='utf-8') as f:
        json.dump(man, f, ensure_ascii=False, indent=1)
    return js


def verify_outputs(html):
    """Check without recreating files: CI must detect missing outputs, not hide them."""
    refs = set(re.findall(r'@(assets/(?:snd/[0-9a-f]{16}|(?:boss|dungeon)_music)\.mp3)', html))
    missing = []
    for rel in sorted(refs):
        path = os.path.join(ROOT, rel)
        if not os.path.isfile(path) or os.path.getsize(path) == 0:
            missing.append(rel)
    stale = not os.path.isfile(OUT) or read(OUT) != html
    if stale:
        print('index.html kaynakla uyuşmuyor: python3 tools/build.py çalıştır', file=sys.stderr)
    if missing:
        print(f'Eksik veya boş ses dosyası: {len(missing)}', file=sys.stderr)
        for rel in missing[:20]:
            print(f'  {rel}', file=sys.stderr)
    if stale or missing:
        sys.exit(1)
    print(f'index.html güncel · {len(refs)} bağlantılı ses mevcut')


def main():
    if '--single' in sys.argv and '--verify' in sys.argv:
        sys.exit('--single and --verify cannot be combined; --verify does not write output.')
    if '--single' in sys.argv:
        pos = sys.argv.index('--single') + 1
        if pos >= len(sys.argv) or sys.argv[pos].startswith('-'):
            sys.exit('--single requires an output path.')
        out = sys.argv[pos]
        js, html = build(single=True)
        if '--check' in sys.argv:
            check(js)
        with open(out, 'w', encoding='utf-8') as f:
            f.write(html)
        print(f'{out} · {len(html)/1e6:.1f} MB (tek dosya, her şey gömülü)')
        return
    verify = '--verify' in sys.argv
    syntax = '--check' in sys.argv
    js, html = build(write_audio=not verify)
    if syntax:
        check(js)
        if (ejs := build_editor(write=False)):
            node_check(ejs)
    if verify:
        verify_outputs(html)
        return
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write(html)
    changelog()
    modules_doc()
    build_katalog()
    build_editor()
    snd = len(glob.glob(os.path.join(SND, '*.mp3')))
    print(f'index.html · {len(html)/1e6:.1f} MB · {len(modules())} modül · {snd} harici ses')


if __name__ == '__main__':
    main()
