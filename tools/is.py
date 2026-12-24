#!/usr/bin/env python3
"""is · isteği düz sözle ver, işe başlamak için gereken her şeyi tek kartta al (ağ yok, ~0,3 sn, en çok 2.400 karakter).

  python3 tools/is.py "çantadaki kılıç simgesi yanlış görünüyor"
  python3 tools/is.py "enemy health bar overlaps minimap" -n 8        daha çok dosya
  python3 tools/is.py --dosya src/js/x/744_gorsel_ikon.js             tek dosyanın kartı: konu, testler, kilit, son işler
  python3 tools/is.py --olc [-v]                                      isabet ölçümü: bitmiş plan maddesi → bitiş notundaki dosya (ilk 5 ≥ %80)

Kart: en olası dosyalar (satır@ofset ile), o işe uyan kurallar, testler, başka ajanın kilidi, ilgili plan.
Sıralama dosyanın başlık açıklaması, adı, içindeki metin ve adlar ile git geçmişindeki iletilerden çıkar; aday listesidir, kesin değildir.
Dizin `qa_out/is.db` içinde durur; commit değişince ~3 sn'de yeniden kurulur."""
import collections, functools, glob, json, marshal, math, os, re, sqlite3, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import srcmap

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SURUM = 7
SINIR = 2400
TR = str.maketrans('ıİşŞğĞüÜöÖçÇâÂîÎûÛ', 'iissgguuooccaaiiuu')
DUR = set('''ve ile icin bir bu su o da de ki mi mu ama gibi daha cok en her hic ne nasil neden niye var yok olsun olan olarak sonra once
 sey simdi artik biraz bana beni bunu bunlar onu onlar yap yapar yapalim misin ister istiyorum lutfen hala bile kadar the and for with
 that this not from into when are was its but has have oyun oyunda oyunu game yeni eski son ilk iki uc tum tam icinde uzerinde
 yanlis dogru gorunuyor gorunmuyor oluyor olmuyor calismiyor duzelt duzgun hata sorun bug fix wrong broken cok fazla suruyor ediyor kaliyor geliyor gidiyor
 const let var function return if else true false null this new typeof undefined'''.split())
# Oyuncu dili ↔ kod dili. Yalnız kodda başka adla geçen kavramlar.
ES = {'canta': 'inv envanter canta', 'envanter': 'inv canta', 'inventory': 'inv canta', 'bag': 'inv canta', 'simge': 'ikon icon', 'icon': 'ikon simge',
 'patron': 'boss', 'boss': 'patron', 'dusman': 'enemy enemies', 'enemy': 'dusman', 'beceri': 'skill', 'skill': 'beceri', 'yetenek': 'skill beceri',
 'esya': 'item gear', 'item': 'esya', 'ses': 'sfx audio', 'sound': 'ses sfx', 'muzik': 'music', 'music': 'muzik', 'harita': 'map minimap', 'map': 'harita',
 'kasaba': 'town kale', 'kale': 'town kasaba', 'town': 'kasaba kale', 'mahzen': 'dungeon zindan kat', 'zindan': 'dungeon mahzen', 'dungeon': 'mahzen zindan',
 'kat': 'floor', 'floor': 'kat', 'takla': 'roll', 'roll': 'takla', 'ganimet': 'loot drop', 'loot': 'ganimet', 'kayit': 'save', 'save': 'kayit',
 'zirh': 'armor', 'armor': 'zirh', 'silah': 'weapon', 'weapon': 'silah', 'migfer': 'helm', 'helmet': 'helm migfer', 'pelerin': 'cape cloak',
 'dokunmatik': 'touch mob', 'telefon': 'mob touch', 'mobil': 'mob touch', 'mobile': 'mobil mob', 'kumanda': 'pad gamepad', 'controller': 'pad kumanda',
 'ayar': 'settings', 'menu': 'title', 'yukleme': 'load', 'loading': 'yukleme', 'ceviri': 'i18n lang', 'translation': 'i18n ceviri', 'isik': 'light',
 'light': 'isik', 'golge': 'shadow', 'shadow': 'golge', 'kamera': 'camera', 'camera': 'kamera', 'olum': 'death dead', 'death': 'olum', 'kosu': 'run',
 'yuruyus': 'walk', 'saldiri': 'attack', 'attack': 'saldiri', 'can': 'hp health', 'health': 'hp can', 'ipucu': 'tooltip tip', 'tooltip': 'ipucu tip',
 'sinif': 'class', 'class': 'sinif', 'sovalye': 'knight', 'knight': 'sovalye', 'cadi': 'witch', 'witch': 'cadi', 'avci': 'hunter', 'hunter': 'avci',
 'rahip': 'priest necromancer', 'necromancer': 'rahip', 'nekromant': 'rahip', 'demirci': 'smith forge', 'blacksmith': 'smith demirci', 'parti': 'coop net',
 'cevrimici': 'online net', 'online': 'cevrimici net', 'fps': 'perf', 'kasma': 'perf fps', 'takilma': 'perf fps', 'hizli': 'perf', 'duvar': 'wall',
 'zemin': 'ground floor', 'sandik': 'chest', 'chest': 'sandik', 'gorev': 'quest', 'quest': 'gorev', 'binek': 'mount', 'pasif': 'tree passive',
 'agac': 'tree', 'uyari': 'toast msg', 'bildirim': 'toast msg', 'dukkan': 'shop vendor', 'altin': 'gold'}
# Konu → (kural, kapı). Kapı komutları dene.py'nin üstüne eklenir.
KURAL = [
 (r'kare|fps|perf|kasma|takil|shader|efekt|isik|parcacik|xtick|glb|model|doku', 'Kare başına new/DOM yok, yeni dinamik ışık yok; çizim kale ≤500, zindan ≤260 (rehber §1).', 'python3 tools/perf.py'),
 (r'hud|panel|css|dugme|buton|menu|mobil|dokun|telefon|yazi|font|ekran|ipucu|canta|bildirim|arayuz', 'Yeni stil src/css/<NN>_ad.css; yazı tipi değişmez; mobil seçici body:is(.mob,.tch68) (rehber §4).', 'python3 tools/hud.py'),
 (r'beden|model|zirh|migfer|pelerin|animasyon|durus|yuruyus|kosu|npc|halk|binek|glb', 'Beden Anayasası: docs/fikir/BEDEN_ANAYASA.md; Blender hattı tools/blender/kutsal/README.md.', 'python3 tools/beden.py --kapi'),
 (r'kayit|save|bulut|yuva|goc', 'Kalıcı alan PERSIST.push; eski kayıt bozulmaz.', 'node tools/tests/critical_regression.cjs'),
 (r'parti|cevrimici|online|coop|brorest|\bnet\b', 'Harita seeded() içinde; misafirde yetki yok.', None),
 (r'ceviri|ingilizce|i18n|translation|metin', 'Metin T16(tr,en) ile yazılır.', 'python3 tools/i18n_audit.py'),
 (r'asset|varlik|glb|resim|muzik|yayin|beta', 'Yeni varlık: ops/cloudflare/beta.assets ve assets/CREDITS.md.', 'python3 tools/lisans.py'),
 (r'denge|hasar|ekonomi|altin|xp', 'Sayıyı ölçmeden değiştirme.', 'python3 tools/denge.py')]


EK = re.compile('(?:' + '|'.join('larin lerin lari leri lar ler inin unun nin nun sinda sinde inda inde undan inden indan dan den tan ten daki deki da de nda nde ini unu yi yu si su in un i u a e'.split()) + ')$')


@functools.lru_cache(None)
def kok(w):
    """Kaba Türkçe gövde: en az 4 harf kalana dek ek düşer, sonra ilk 6 harf."""
    if w.isdigit(): return w
    for _ in range(3):
        m = EK.search(w, 4)
        if not m: break
        w = w[:m.start()]
    return w[:6]


def sozcuk(s):
    s = re.sub(r'([a-zçğıöşü])([A-ZÇĞİÖŞÜ])', r'\1 \2', s).translate(TR).lower()
    return [w for w in re.findall(r'[a-z]{2,}|\d{2,4}', s) if w not in DUR]


def baslik(s):
    """Dosyanın kendi anlattığı: baştaki yorum bloğu."""
    s = s.lstrip()
    m = re.match(r'/\*.*?\*/', s, re.S) or re.match(r'(?:\s*//[^\n]*\n)+', s)
    return m.group()[:1800] if m else ''


def parcala(s):
    """~900 karakterlik kod parçaları; (satır, ofset, metin). Uzun satır ';' ya da '}' ardından bölünür."""
    out, i, o, t = [], 1, 0, ''
    for n, l in enumerate(s.split('\n'), 1):
        k = 0
        while len(l) - k > 1100:
            j = max(l.rfind(';', k + 500, k + 1000), l.rfind('}', k + 500, k + 1000)); j = j + 1 if j > 0 else k + 1000
            if t: out.append((i, o, t)); t = ''
            out.append((n, k, l[k:j])); k = j
        if not t: i, o = n, k
        t += l[k:] + '\n'
        if len(t) > 900: out.append((i, o, t)); t = ''
    if t.strip(): out.append((i, o, t))
    return out


def dosyalar(root):
    L = [p for p in srcmap.js_modules(root) if os.sep + 'veri' + os.sep not in p and not p.endswith(('41_thyra.js', '738_ses_ve_dil.js'))]
    return L + srcmap.css_files(root) + [os.path.join(root, 'src', 'template.html')] + sorted(p for p in glob.glob(os.path.join(root, 'tools', '*.py')) if os.path.basename(p) not in ('is.py', 'dene.py')) + \
        sorted(p for p in glob.glob(os.path.join(root, 'ops', 'cloudflare', '**', '*.mjs'), recursive=True) if not re.search(r'test|checks', p))


def git(root, *a):
    return subprocess.run(['git', '-C', root, *a], capture_output=True, text=True).stdout


def gecmis(root, ref):
    """dosya → ona dokunan iletiler; çok dosyaya dokunan commit sayılmaz."""
    H, ad, W = collections.defaultdict(list), '', []
    for l in git(root, 'log', ref, '--no-merges', '-1500', '--format=@@%s', '--name-only', '--', 'src', 'tools', 'ops/cloudflare').split('\n') + ['@@']:
        if l.startswith('@@'):
            if 0 < len(W) <= 12:
                for f in W: H[f].append(ad)
            ad, W = l[2:], []
        elif l: W.append(l)
    return H


# Üç alan: K kimlik (ad + başlık), P kod parçası, G geçmiş iletileri. Her kayıt: (alan, dosya, satır, ofset, uzunluk)
def kur(root, ref, yol):
    H = gecmis(root, ref); P = collections.defaultdict(list); K, F, uz = [], [], [0, 0, 0]
    def ekle(alan, f, i, o, C):
        n = sum(C.values()); uz[alan] += n; r = len(K); K.append((alan, f, i, o, n))
        for w, t in C.items(): P[w].append((r, t))
    for p in dosyalar(root):
        ad = os.path.relpath(p, root); s = open(p, encoding='utf-8', errors='replace').read(); b = baslik(s); f = len(F)
        F.append((ad, re.sub(r'\s+', ' ', re.sub(r'^[/*=\s]+|[*/=]+', ' ', b)).strip()[:170], len(s)))
        C = collections.Counter(map(kok, sozcuk(b)))
        for w in sozcuk(os.path.basename(ad).rsplit('.', 1)[0].replace('_', ' ')): C[kok(w)] += 4
        ekle(0, f, 0, 0, C)
        for i, o, t in parcala(s[:400000]): ekle(1, f, i, o, collections.Counter(map(kok, sozcuk(t))))
        if ad in H: ekle(2, f, 0, 0, collections.Counter(map(kok, sozcuk(' '.join(H[ad])))))
    say = [sum(k[0] == a for k in K) for a in range(3)]
    g = yol + str(os.getpid()); d = sqlite3.connect(g); d.execute('create table p(w text primary key,b blob) without rowid'); d.execute('create table m(k text primary key,b blob)')
    d.executemany('insert into p values(?,?)', ((w, marshal.dumps(x)) for w, x in P.items()))
    d.executemany('insert into m values(?,?)', [('k', marshal.dumps(K)), ('f', marshal.dumps(F)), ('o', marshal.dumps([(n, u / max(1, n)) for n, u in zip(say, uz)])), ('v', damga(root, ref).encode())])
    d.commit(); d.close(); os.replace(g, yol)


def damga(root, ref='HEAD'):
    return f'{SURUM} ' + git(root, 'rev-parse', ref + ':src', ref + ':tools').replace('\n', ' ')


class Dizin:
    def __init__(s, root=ROOT, ref='HEAD', yol=None):
        s.root = root; yol = yol or os.path.join(root, 'qa_out', 'is.db'); os.makedirs(os.path.dirname(yol), exist_ok=True)
        try: s.d = sqlite3.connect(yol); eski = s.al('v').decode()
        except Exception: eski = ''
        if eski != damga(root, ref): s.d.close(); kur(root, ref, yol); s.d = sqlite3.connect(yol)
        s.K, s.F, s.O = (marshal.loads(s.al(k)) for k in 'kfo'); s.no = {f[0]: i for i, f in enumerate(s.F)}

    def al(s, k): return s.d.execute('select b from m where k=?', (k,)).fetchone()[0]

    def sirala(s, q, W=None):
        W = W or AGIR; K, O = s.K, s.O; Q = sorgu(q); puan = {}; tek = collections.defaultdict(set)
        for w, a in Q.items():
            r = s.d.execute('select b from p where w=?', (w,)).fetchone()
            if not r: continue
            L = marshal.loads(r[0]); df = [0, 0, 0]
            for i, t in L: df[K[i][0]] += 1
            idf = [math.log(1 + (O[x][0] - df[x] + .5) / (df[x] + .5)) for x in range(3)]
            for i, t in L:
                x = K[i]; al = x[0]; puan[i] = puan.get(i, 0) + a * idf[al] * t * 2.2 / (t + 1.2 * (.4 + .6 * x[4] / O[al][1]))
                tek[x[1]].add(w)
        E = collections.defaultdict(lambda: [0, [], 0])
        for i, v in puan.items():
            x = K[i]
            if x[0] == 1: E[x[1]][1].append((v, x[2], x[3]))
            else: E[x[1]][x[0]] = v
        S = []
        for f, (k, p, g) in E.items():
            p.sort(reverse=True); ad = s.F[f][0]
            v = W[0] * k + W[1] * (p[0][0] if p else 0) + W[2] * sum(x[0] for x in p[1:4]) / 3 + W[3] * g
            if ad.startswith(('tools/', 'ops/')): v *= .75
            S.append((v * (1 + W[4] * len(tek[f]) / max(1, len(Q))), ad, p[:3]))
        S.sort(key=lambda x: -x[0]); return S, Q


AGIR = (1, 1, .5, .6, .5)


def sorgu(q):
    Q = {}
    for w in sozcuk(q):
        Q[kok(w)] = 1
        for a in ES:   # "çantadaki", "patronun": ek almış sözcük
            if w == a or (len(a) > 3 and w.startswith(a)) or (a in ('kat', 'ses', 'can') and w.startswith(a) and len(w) <= 6):
                Q[kok(a)] = 1
                for e in ES[a].split(): Q.setdefault(kok(e), .5)
    return Q


def goster(root, ad, i, o, Q, n=100):
    """Parçanın içindeki en ilgili ifade."""
    try: l = open(os.path.join(root, ad), encoding='utf-8', errors='replace').read().split('\n')[i - 1:i + 25]
    except OSError: return i, o, ''
    en = (.2, i, o, ''); son = next((k for k, t in enumerate(l) if '*/' in t), -1); son = son if son >= 0 and not any('/*' in t for t in l[1:son + 1]) and (i == 1 or l[0].lstrip()[:1] == '*') else -1
    for k, t in enumerate(l):
        if k <= son: continue
        z = o if k == 0 else 0
        for p in re.split(r'(?<=[;{}])', t[z:z + 1100]):
            if re.match(r'\s*(/\*|\*|//)', p): z += len(p); continue
            v = sum(Q.get(w, 0) for w in set(map(kok, sozcuk(p)))) - len(p) / 5000
            if v > en[0] and len(p.strip()) > 8: en = (v, i + k, z, p.strip())
            z += len(p)
        if k * 80 > 900: break
    return en[1], en[2], en[3][:n]


def testler(ad):
    import dene
    return dene.ilgili([ad])


def kilit():
    try: C = json.loads(git(ROOT, 'show', 'origin/ops/ajan-kilitleri:claims.json') or '{}').get('claims', {})
    except ValueError: C = {}
    return [(p, k, c.get('agent', '?')) for k, c in C.items() for p in c.get('paths', [])]


def plan(q):
    """İstekte plan kodu varsa (V9-B07, V10-A2) maddenin kendisi."""
    m = re.search(r'\bV\d+-[A-Z]?\d+\b', q.upper())
    if not m: return None, ''
    r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'plan.py'), 'bak', m.group()], capture_output=True, text=True)
    return m.group(), r.stdout.strip() if r.returncode == 0 else ''


def kart(q, n=5):
    kod, pl = plan(q); D = Dizin(); S, Q = D.sirala(q + ' ' + pl[:500])
    if not S: return 'Eşleşme yok. Daha somut bir ad ver ya da: python3 tools/kx.py --kisa g DESEN'
    L = ['İŞ · ' + re.sub(r'\s+', ' ', q)[:140]]; K = kilit()
    if pl: L += ['Plan ' + kod, re.sub(r' +', ' ', pl)[:420]]
    L.append('Aday dosyalar (aç: kx.py --kisa s DOSYA:SATIR@OFSET)')
    ust = [x[1] for x in S[:n]]
    for j, (_, ad, P) in enumerate(S[:n]):
        _, oz, boy = D.F[D.no[ad]]; kl = [f'{k}/{a}' for p, k, a in K if ad == p or ad.startswith(p.rstrip('/') + '/')]
        L.append(f"- {ad} · {boy // 1024 or 1} KB{' · KİLİTLİ ' + kl[0] if kl else ''}" + (f'\n  {oz[:110]}' if oz else ''))
        gor = set()
        for _, i, o in P[:2 if j < 3 else 1]:
            i, o, t = goster(ROOT, ad, i, o, Q, 80)
            if t and (i, o) not in gor: gor.add((i, o)); L.append(f'  :{i}@{o} {t}')
    m = ' '.join(sozcuk(q) + [os.path.basename(a) for a in ust[:2]])
    R = [(k, g) for rx, k, g in KURAL if re.search(rx, m)][:3]
    if R: L.append('Kurallar'); L += ['- ' + k for k, _ in R]
    T = list(dict.fromkeys(t for a in ust[:3] for t in testler(a)))[:4]
    L.append('Bitince: python3 tools/dene.py' + ''.join(' · ' + g for _, g in R if g))
    if T: L.append('Yakın testler: ' + ', '.join(os.path.basename(t) for t in T))
    c = '\n'.join(L)
    return c if len(c) <= SINIR else c[:SINIR - 1].rsplit('\n', 1)[0]


def dosya_karti(ad):
    ad = os.path.relpath(os.path.abspath(ad), ROOT); D = Dizin()
    if ad not in D.no: return 'Dizinde yok: ' + ad
    _, oz, boy = D.F[D.no[ad]]; K = [f'{k}/{a}' for p, k, a in kilit() if ad == p or ad.startswith(p.rstrip('/') + '/')]
    return '\n'.join([f'{ad} · {boy // 1024 or 1} KB' + (' · KİLİTLİ ' + K[0] if K else ''), oz or '(açıklama yok)',
        'Testler: ' + (', '.join(testler(ad)[:8]) or 'yok'), 'Son işler:'] + ['- ' + l[:120] for l in git(ROOT, 'log', '-5', '--format=%h %s', '--', ad).strip().split('\n') if l])


def anahtar():
    """Ölçüm kümesi: plan maddesinin metni → işi bitirenin bitiş notunda yazdığı dosyalar (kod adları metinden silinir)."""
    B = {os.path.basename(p): os.path.relpath(p, ROOT) for p in dosyalar(ROOT) if os.sep + 'src' + os.sep in p}; M, S = {}, []
    for f in glob.glob(os.path.join(ROOT, 'docs', 'plan', 'V*.md')):
        for l in open(f, encoding='utf-8'):
            m = re.match(r'\|\s*\**(V\d+-\w+)\**\s*\|([^|]+)', l)
            if m: M.setdefault(m.group(1), re.sub(r'`[^`]*`|\*\*|\w+\.(?:js|css)', '', m.group(2)).strip())
    for k in sorted(M):
        for f in (f'bitti/{k}.md', f'not/{k}.md'):
            y = os.path.join(ROOT, 'docs', 'plan', f)
            if os.path.exists(y):
                G = {B[b] for b in re.findall(r'\w+\.(?:js|css)\b', open(y, encoding='utf-8').read()) if b in B}
                if 0 < len(G) < 9: S.append((k, M[k], G)); break
    return S


def olc():
    D = Dizin(); S = anahtar(); R = []
    for k, q, G in S:
        L = [x[1] for x in D.sirala(q)[0] if x[1].startswith('src/')]; r = min(L.index(g) + 1 if g in L else 999 for g in G); R.append(r)
        if '-v' in sys.argv: print(r, k, q[:80], [os.path.basename(g) for g in G][:2], '←', [os.path.basename(x) for x in L[:3]])
    m = len(S); y = lambda n: 100 * sum(r <= n for r in R) // m
    print(f'{m} bitmiş madde · doğru dosya ilk 1: %{y(1)} · ilk 5: %{y(5)} · ilk 10: %{y(10)} · ortanca sıra {sorted(R)[m // 2]}')
    sys.exit(0 if y(5) >= 80 else 1)


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0] in ('-h', '--help'): print(__doc__)
    elif a[0] == '--olc': olc()
    elif a[0] == '--dosya': print(dosya_karti(a[1]))
    else:
        n = 5
        if '-n' in a: i = a.index('-n'); n = int(a[i + 1]); del a[i:i + 2]
        print(kart(' '.join(a), n))
