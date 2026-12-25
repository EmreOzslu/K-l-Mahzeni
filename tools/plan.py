#!/usr/bin/env python3
"""Plan aracı · docs/plan/V1…V5 (100 madde) için çakışmasız durum takibi.

Neden böyle: tek bir PLAN tablosunu birkaç yapay zekâ aynı anda düzenleyince her seferinde satır çakışması çıkıyordu.
Burada paket dosyaları (V*.md) neredeyse hiç değişmez; durum madde başına ayrı küçük dosyalarda tutulur:
  docs/plan/sahip/<KOD>.txt   madde sahiplenildi (kim, hangi dal, ne zaman)
  docs/plan/bitti/<KOD>.md    madde bitti (commit, not)
  docs/plan/sonek/<NN>.txt    modül soneki ayrıldı
Aynı dosyayı iki dal oluşturursa birleştirmede "add/add" çakışması çıkar: bu istenen bir uyarıdır, düzenlenmesi gereken satır yoktur.

Kullanım:
  python3 tools/plan.py durum                 paket başına özet, sahiplenilenler
  python3 tools/plan.py siradaki [-n 8] [--hizli]   şimdi alınabilecek maddeler (bağımlılığı bitmiş, kimsede değil)
  python3 tools/plan.py liste [V1]            açık maddeler (paket süzülebilir)
  python3 tools/plan.py bak V1-03             tek maddenin tam satırı
  python3 tools/plan.py al V1-03 [--yerel]    sahiplen: dosya yaz, commit + dal push (best-effort); başkasındaysa durur
  python3 tools/plan.py birak V1-03           sahipliği bırak
  python3 tools/plan.py bitir V1-03 "not" [--commit SHA]   bitti kaydı yaz, sahipliği kaldır
  python3 tools/plan.py sonek [ad]            sıradaki boş modül sonekini ayır (yeni modül: src/js/x/<NN>_<ad>.js)
"""
import datetime, glob, json, os, re, subprocess, sys, uuid

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLAN = os.path.join(ROOT, 'docs', 'plan')
SAHIP, BITTI, SONEK = (os.path.join(PLAN, d) for d in ('sahip', 'bitti', 'sonek'))
ROW = re.compile(r'^\|\s*(V\d-\d{2})\s*\|(.+)\|\s*$')
DEP = re.compile(r'V\d-\d{2}')


def git(*a, check=False):
    r = subprocess.run(['git', '-C', ROOT, *a], capture_output=True, text=True)
    if check and r.returncode:
        raise RuntimeError(r.stderr.strip())
    return r.stdout.strip() if r.returncode == 0 else ''


def branch():
    return git('rev-parse', '--abbrev-ref', 'HEAD') or '?'


def items():
    out = {}
    for f in sorted(glob.glob(os.path.join(PLAN, 'V[0-9]_*.md'))):
        pk = os.path.basename(f)[:2]
        title = ''
        for ln in open(f, encoding='utf-8'):
            if ln.startswith('# ') and not title:
                title = ln[2:].strip()
            m = ROW.match(ln.rstrip('\n'))
            if not m:
                continue
            c = [x.strip() for x in m.group(2).split('|')]
            if len(c) < 6:
                continue
            out[m.group(1)] = dict(kod=m.group(1), pk=pk, pkad=title, madde=c[0], kabul=c[1], alan=c[2], boy=c[3],
                                   bag=DEP.findall(c[4]), kaynak=c[5])
    return out


def names(d, ext):
    return {os.path.basename(p)[:-len(ext)] for p in glob.glob(os.path.join(d, '*' + ext))}


def remote_claims():
    """Diğer dallarda (push edilmiş) sahiplenmeler: {kod: dal}. Ağ yoksa boş döner."""
    res = {}
    for br in git('branch', '-r', '--format=%(refname:short)').split('\n'):
        if not br or br.endswith('/HEAD'):
            continue
        for p in git('ls-tree', '--name-only', br, 'docs/plan/sahip/').split('\n'):
            if p.endswith('.txt'):
                res.setdefault(os.path.basename(p)[:-4], br)
        for p in git('ls-tree', '--name-only', br, 'docs/plan/bitti/').split('\n'):
            if p.endswith('.md'):
                res.setdefault(os.path.basename(p)[:-3], br + ' (bitti)')
    return res


def state(it):
    done, mine = names(BITTI, '.md'), names(SAHIP, '.txt')
    rc = remote_claims()
    st = {}
    for k in it:
        if k in done:
            st[k] = ('bitti', '')
        elif k in mine:
            who = open(os.path.join(SAHIP, k + '.txt'), encoding='utf-8').read().split('\n')[0].replace('dal: ', '')
            st[k] = ('sahip', who)
        elif k in rc:
            st[k] = ('bitti' if rc[k].endswith('(bitti)') else 'sahip', rc[k])
        else:
            st[k] = ('acik', '')
    return st


def cmd_durum(a):
    it = items(); st = state(it)
    print(f'{len(it)} madde · ' + ' · '.join(f'{n} {sum(1 for k in it if st[k][0] == s)}' for s, n in (('bitti', '✅ bitti'), ('sahip', '🔧 sahipli'), ('acik', '⬜ açık'))))
    for pk in sorted({v['pk'] for v in it.values()}):
        ks = [k for k in it if it[k]['pk'] == pk]
        b = sum(1 for k in ks if st[k][0] == 'bitti'); s = sum(1 for k in ks if st[k][0] == 'sahip')
        print(f'  {pk} {it[ks[0]]["pkad"].split("·")[-1].strip():28} ✅{b:2} 🔧{s:2} ⬜{len(ks) - b - s:2}')
    for k, (s, who) in st.items():
        if s == 'sahip':
            print(f'  🔧 {k} {it[k]["madde"][:52]} → {who}')


def unmet(it, st, k):
    return [d for d in it[k]['bag'] if d in it and st[d][0] != 'bitti']


def cmd_siradaki(a):
    n = int(a[a.index('-n') + 1]) if '-n' in a else 8
    it = items(); st = state(it); shown = 0
    for k in it:
        if st[k][0] != 'acik':
            continue
        if '--hizli' in a and it[k]['boy'] not in ('S',):
            continue
        um = unmet(it, st, k)
        if um and um != ['V1-01']:
            continue
        print(f'{k} [{it[k]["boy"]}] {it[k]["madde"][:90]}' + ('   (kapı: V1-01 bekliyor)' if um else '') + f'\n      alan: {it[k]["alan"]}')
        shown += 1
        if shown >= n:
            break
    if not shown:
        print('alınabilecek açık madde yok (hepsi sahipli, bitti ya da bağımlılık bekliyor)')


def cmd_liste(a):
    it = items(); st = state(it); pk = a[0].upper() if a else ''
    for k in it:
        if st[k][0] == 'bitti' or (pk and it[k]['pk'] != pk):
            continue
        um = unmet(it, st, k)
        print(f'{"🔧" if st[k][0] == "sahip" else "⬜"} {k} [{it[k]["boy"]}] {it[k]["madde"][:80]}' + (f'  ⛓ {",".join(um)}' if um else '') + (f'  → {st[k][1]}' if st[k][1] else ''))


def serbest(k):
    """V9-B07, V10-A2 gibi tablo düzeni farklı kodlar: madde satırı ve varsa not dosyaları."""
    rx = re.compile(r'(?<![\w-])' + re.escape(k) + r'(?![\w-])', re.I); S = []
    for f in sorted(glob.glob(os.path.join(PLAN, '*.md'))):
        for n, l in enumerate(open(f, encoding='utf-8'), 1):
            if l.lstrip()[:1] in ('|', '#', '-', '*') and rx.search(l[:len(k) + 12]):
                S.append((l.lstrip()[:1] != '|', f, n, l.strip()))
    N = [f for f in sorted(glob.glob(os.path.join(PLAN, 'not', k + '*.md'))) if not re.match(r'\w', os.path.basename(f)[len(k):])]
    if not S and not N:
        sys.exit('böyle bir madde yok: ' + k)
    print(f'kod     {k}')
    for _, f, n, l in sorted(S)[:3]:
        print(f'madde   {l[:420]}\n  yer   {os.path.relpath(f, ROOT)}:{n}')
    for f in N[:6]:
        ilk = next((x.strip('# \n') for x in open(f, encoding='utf-8') if x.strip()), '')
        print(f'not     {os.path.relpath(f, ROOT)} · {ilk[:110]}')


def cmd_bak(a):
    it = items(); k = a[0].upper()
    if k not in it:
        return serbest(k)
    for f, v in it[k].items():
        print(f'{f:7} {v}')


def commit_path(path, msg):
    git('add', '--', path)
    git('commit', '-q', '-m', msg + '\n\nCo-Authored-By: Claude <noreply@anthropic.com>', '--', path)
    if git('rev-parse', '--abbrev-ref', '--symbolic-full-name', '@{u}'):
        git('push', '-q')


def cmd_al(a):
    k = a[0].upper(); it = items()
    if k not in it:
        sys.exit('böyle bir madde yok: ' + k)
    git('fetch', '-q', 'origin')
    st = state(it)
    if st[k][0] != 'acik':
        sys.exit(f'{k} zaten {"bitti" if st[k][0] == "bitti" else "sahipli: " + st[k][1]}; başka madde seç (python3 tools/plan.py siradaki)')
    um = unmet(it, st, k)
    if um and um != ['V1-01']:
        print(f'⚠ bağımlılık bitmedi: {", ".join(um)} (yine de alındı)')
    os.makedirs(SAHIP, exist_ok=True)
    p = os.path.join(SAHIP, k + '.txt')
    open(p, 'w', encoding='utf-8').write(f'dal: {branch()}\ntarih: {datetime.date.today()}\nmadde: {it[k]["madde"]}\n')
    if '--yerel' not in a:
        commit_path(p, f'plan: {k} sahiplenildi')
    print(f'🔧 {k} sahiplendi → {branch()}  (alan: {it[k]["alan"]})')


def cmd_birak(a):
    k = a[0].upper(); p = os.path.join(SAHIP, k + '.txt')
    if not os.path.exists(p):
        sys.exit(k + ' bu dalda sahipli değil')
    git('rm', '-q', '-f', '--', p)
    if os.path.exists(p):
        os.remove(p)
    git('commit', '-q', '-m', f'plan: {k} bırakıldı', '--', p)
    print('bırakıldı: ' + k)


def cmd_bitir(a):
    k = a[0].upper(); it = items()
    if k not in it:
        sys.exit('böyle bir madde yok: ' + k)
    not_ = next((x for x in a[1:] if not x.startswith('--')), '')
    sha = a[a.index('--commit') + 1] if '--commit' in a else git('rev-parse', '--short', 'HEAD')
    os.makedirs(BITTI, exist_ok=True)
    p = os.path.join(BITTI, k + '.md')
    open(p, 'w', encoding='utf-8').write(f'# {k} · {it[k]["madde"]}\n\n- commit: `{sha}`\n- dal: {branch()}\n- tarih: {datetime.date.today()}\n'
                                         f'- not: {not_ or "—"}\n- gerçek cihazda ölçüldü mü: hayır (ölçüldüyse buraya yaz)\n')
    sp = os.path.join(SAHIP, k + '.txt')
    if os.path.exists(sp):
        git('rm', '-q', '-f', '--', sp)
        if os.path.exists(sp):
            os.remove(sp)
    git('add', '--', p)
    print(f'✅ {k} bitti kaydı yazıldı: docs/plan/bitti/{k}.md (commit etmeyi unutma; ship.sh yapar)')


SONEK_REF = 'refs/heads/ops/sonek-rezervasyonlari'


def git_result(*args, input_=None):
    return subprocess.run(['git', '-C', ROOT, *args], input=input_, capture_output=True, text=True)


def git_strict(*args, input_=None):
    r = git_result(*args, input_=input_)
    if r.returncode:
        raise RuntimeError(r.stderr.strip() or 'Git komutu başarısız: ' + args[0])
    return r.stdout.strip()


def number_paths(paths):
    nums = set()
    for path in paths:
        f = os.path.basename(path)
        m = re.match(r'(\d+)[a-zA-Z]*_.*\.(?:js|css)$', f) or re.match(r'(\d+)\.txt$', f) or re.search(r'[A-Za-z_](\d{2})\.js$', f)
        if m:
            nums.add(int(m.group(1)))
    return nums


def used_suffixes():
    # Bütün sunucu dallarını açıkça getir: tek-dal clone refspec'i diğer
    # oturumların numaralarını gizlemesin. Erişim hatasında numara verme.
    git_strict('fetch', '-q', '--no-tags', 'origin', '+refs/heads/*:refs/remotes/origin/*')
    paths = glob.glob(os.path.join(ROOT, 'src', 'js', '**', '*.js'), recursive=True)
    paths += glob.glob(os.path.join(ROOT, 'src', 'css', '**', '*.css'), recursive=True)
    paths += glob.glob(os.path.join(SONEK, '*.txt'))
    refs = git_strict('for-each-ref', '--format=%(objectname)', 'refs/remotes/origin').splitlines()
    refs.append(git_strict('rev-parse', 'HEAD'))
    for sha in set(refs):
        paths += git_strict('ls-tree', '-r', '--name-only', sha, 'src/js/', 'src/css/', 'docs/plan/sonek/').splitlines()
    return number_paths(paths)


def reservation_head():
    r = git_result('ls-remote', '--exit-code', 'origin', SONEK_REF)
    if r.returncode == 2:
        return None, {}
    if r.returncode:
        raise RuntimeError(r.stderr.strip() or 'Sonek kaydı okunamadı')
    head = r.stdout.split()[0]
    # SHA'yı oku: başka worktree'nin FETCH_HEAD'ine bağımlı kalma.
    git_strict('fetch', '-q', '--no-tags', 'origin', SONEK_REF)
    d = json.loads(git_strict('show', head + ':reservations.json'))
    if not isinstance(d, dict) or d.get('version') != 1 or not isinstance(d.get('numbers'), dict):
        raise RuntimeError('Sonek kayıt biçimi geçersiz')
    nums = d['numbers']
    if any(not k.isascii() or not k.isdecimal() or str(int(k)) != k or
           not isinstance(v, dict) or not isinstance(v.get('token'), str)
           for k, v in nums.items()):
        raise RuntimeError('Sonek kayıt girdisi geçersiz')
    return head, nums


def reserve_suffix(ad):
    if not re.fullmatch(r'[a-zA-Z0-9_]+', ad):
        raise RuntimeError('Modül adı yalnız harf, sayı ve alt çizgi içerebilir')
    dal = branch()
    if dal in ('HEAD', '?', 'main', 'master') or not dal:
        raise RuntimeError('Önce ayrı görev dalına geç')
    floor = max(used_suffixes() | {24})
    token = uuid.uuid4().hex
    for _ in range(8):
        head, nums = reservation_head()
        # Push başarıyla ulaşıp yanıt kaybolursa aynı kaydı tekrar bul.
        for k, v in nums.items():
            if v['token'] == token:
                return int(k)
        n = max([floor, *map(int, nums)]) + 1
        nums[str(n)] = {'token': token, 'branch': dal, 'module': ad}
        blob = git_strict('hash-object', '-w', '--stdin', input_=json.dumps({'version': 1, 'numbers': nums}, sort_keys=True) + '\n')
        tree = git_strict('mktree', input_=f'100644 blob {blob}\treservations.json\n')
        parent = ['-p', head] if head else []
        commit = git_strict('commit-tree', tree, *parent, '-m', f'ops: sonek {n} ayrıldı')
        # Normal fast-forward: iki adayın aynı parent'ı varsa yalnız biri
        # kabul edilir; kaybeden yeni head'den yeniden numaralandırır.
        r = git_result('push', '-q', 'origin', f'{commit}:{SONEK_REF}')
        new_head, published = reservation_head()
        if published.get(str(n), {}).get('token') == token:
            return n
        if new_head == head:
            raise RuntimeError(r.stderr.strip() or 'Sonek kaydı yayımlanmadı')
    raise RuntimeError('Sonek kaydı yoğun; yeniden dene')


def cmd_sonek(a):
    ad = a[0] if a else 'ad'
    try:
        n = reserve_suffix(ad)
    except (RuntimeError, ValueError) as e:
        sys.exit('Dur: ' + str(e))
    os.makedirs(SONEK, exist_ok=True)
    p = os.path.join(SONEK, f'{n}.txt')
    # Merkezde ayrılan numara, yerel commit/push başarısız olsa dahi geri
    # dönüştürülmez. Mevcut çalışma ağacı ve index'e başka dosya ekleme.
    with open(p, 'x', encoding='utf-8') as f:
        f.write(f'dal: {branch()}\ntarih: {datetime.date.today()}\nmodül: src/js/x/{n}_{ad}.js\n')
    try:
        git_strict('add', '--', p)
        git_strict('commit', '-q', '-m', f'plan: sonek {n} ayrıldı ({ad})', '--', p)
        if git('rev-parse', '--abbrev-ref', '--symbolic-full-name', '@{u}'):
            git_strict('push', '-q')
    except RuntimeError as e:
        sys.exit(f'Dur: {n} merkezde ayrıldı, yerel dal teslimi tamamlanmadı: {e}')
    print(f'sonek {n} ayrıldı → yeni modül: src/js/x/{n}_{ad}.js · global adların sonu "{n}" (örn. fn{n}, CFG{n})')
    print(f'{SONEK_REF}: merkezde doğrulandı; docs/plan/sonek/{n}.txt commit edildi')


CMDS = {'durum': cmd_durum, 'siradaki': cmd_siradaki, 'liste': cmd_liste, 'bak': cmd_bak, 'al': cmd_al, 'birak': cmd_birak,
        'bitir': cmd_bitir, 'sonek': cmd_sonek}

if __name__ == '__main__':
    if len(sys.argv) < 2 or sys.argv[1] not in CMDS:
        print(__doc__); sys.exit(0 if len(sys.argv) < 2 else 2)
    CMDS[sys.argv[1]](sys.argv[2:])
