#!/usr/bin/env python3
"""C42 · Düşman denge denetimi (en12'nin 20 yeni düşmanı, perde akranlarına göre).

Oyunu headless açar, tüm sarmalayıcılardan sonraki son ENEMY tablosunu okur ve her yeni düşmanı
aynı YZ rolündeki (ai) eski düşmanların ortancasıyla kıyaslar (perde ölçeği zoneMul'dan gelir, taban statlar perdeden bağımsız):
  ehp  = can / (1 - ortalama direnç)        → öldürme süresi (TTK) göstergesi
  tehd = hasar × hız (reach ve menzil dahil kaba tehdit)
  xp/ehp → ödül verimliliği
Aykırı: ehp oranı > 1.6 ya da < 0.6, tehdit oranı > 1.6, xp/ehp oranı > 1.6 ya da < 0.55.

Kullanım: python3 tools/enemy_audit.py [--json]
          python3 tools/enemy_audit.py --rol   perde başına rol dağılımı (V8-07): ön saf / arka / destek / kamikaze; tek rollü perde aykırı
Krom yolu: KM_CHROME ya da /opt/pw-browsers/chromium-*/chrome-linux64/chrome
"""
import asyncio, functools, glob, http.server, json, os, socketserver, statistics, sys, threading

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


JS = r"""()=>{const out={acts:[],mobs:{}};
ACTS.forEach((A,i)=>out.acts.push({i,n:A.n||A.name||('Perde '+(i+1)),mobs:(A.mobs||[]).slice()}));
const nw=new Set((typeof EN12!=='undefined'?EN12:[]).map(r=>r[0]));
for(const k in ENEMY){const d=ENEMY[k];if(!d||!d.hp)continue;const r=d.res||{};const rv=['phys','fire','cold','light'].map(x=>Math.max(-50,Math.min(75,r[x]||0)));
 out.mobs[k]={n:d.n,hp:d.hp,dmg:d.dmg,spd:d.spd,xp:d.xp,ai:d.ai,reach:d.reach||1,res:rv.reduce((a,b)=>a+b,0)/4,nw:nw.has(k),tr:d.tr12||''};}
return out;}"""


async def grab():
    from playwright.async_api import async_playwright
    s = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    exe = os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0]
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=exe, args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'])
        pg = await (await b.new_context(viewport={'width': 640, 'height': 480})).new_page()
        await pg.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html', timeout=180000)
        await pg.wait_for_timeout(3000)
        d = await pg.evaluate('c=>window.__ev(c)', '(' + JS + ')()')
        await b.close()
    s.shutdown()
    return d


def audit(d):
    M = d['mobs']
    act_of = {}
    for A in d['acts']:
        for k in A['mobs']:
            act_of.setdefault(k, A['i'] + 1)
    old = [m for k, m in M.items() if not m['nw'] and k in act_of]

    def ehp(m):
        return m['hp'] / max(.25, 1 - m['res'] / 100)

    def thr(m):
        return m['dmg'] * m['spd']

    rows = []
    for k, m in M.items():
        if not m['nw']:
            continue
        peers = [o for o in old if o['ai'] == m['ai']] or old
        me = statistics.median(ehp(o) for o in peers)
        mt = statistics.median(thr(o) for o in peers)
        mx = statistics.median(o['xp'] / ehp(o) for o in peers)
        re, rt, rx = ehp(m) / me, thr(m) / mt, (m['xp'] / ehp(m)) / mx
        flag = []
        if re > 1.6: flag.append('çok dayanıklı')
        if re < .6: flag.append('çok kırılgan')
        if rt > 1.6: flag.append('çok tehlikeli')
        if rx > 1.6: flag.append('xp fazla')
        if rx < .55: flag.append('xp az')
        rows.append(dict(k=k, n=m['n'], act=act_of.get(k, 0), ai=m['ai'], peers=len(peers), tr=m['tr'], hp=m['hp'], dmg=m['dmg'],
                         ehp=round(re, 2), tehdit=round(rt, 2), xp=round(rx, 2), flag=', '.join(flag)))
    rows.sort(key=lambda r: (r['act'], r['k']))
    return rows


ROL = {'on': ('melee', 'flank', 'slammer', 'charger', 'leaper', 'blink'), 'arka': ('ranged',), 'destek': ('summoner',), 'kamikaze': ('exploder',)}


def roller(d):
    """V8-07: src/js/x/266_rol.js ile aynı eşleme. Paket %35 payını ana türün rolünden farklı rolden seçer; havuzda o rol yoksa seçemez."""
    M = d['mobs']
    rol = lambda k: next((r for r, a in ROL.items() if M.get(k, {}).get('ai') in a), 'on')
    print('| perde | havuz | ön saf | arka | destek | kamikaze | not |')
    print('|---|---:|---:|---:|---:|---:|---|')
    bad = 0
    for A in d['acts']:
        c = {r: sum(1 for k in A['mobs'] if rol(k) == r) for r in ROL}
        n = len(A['mobs'])
        note = []
        if sum(1 for v in c.values() if v) < 2:
            note.append('tek rol'); bad += 1
        if not c['arka'] and not c['destek']:
            note.append('arka/destek yok')
        print(f"| {A['n']} | {n} | {c['on']} | {c['arka']} | {c['destek']} | {c['kamikaze']} | {', '.join(note) or '—'} |")
    print(f"\n{len(d['acts'])} perde, {bad} tek rollü.")
    return bad


def main():
    d = asyncio.run(grab())
    if '--rol' in sys.argv:
        sys.exit(1 if roller(d) else 0)
    rows = audit(d)
    if '--json' in sys.argv:
        print(json.dumps(rows, ensure_ascii=False, indent=1))
        return
    print('| düşman | perde | yz (akran) | özellik | can | hasar | ehp× | tehdit× | xp/ehp× | aykırı |')
    print('|---|---|---|---|---|---|---|---|---|---|')
    for r in rows:
        print(f"| {r['n']} (`{r['k']}`) | {r['act']} | {r['ai']} ({r['peers']}) | {r['tr']} | {r['hp']} | {r['dmg']} | {r['ehp']} | {r['tehdit']} | {r['xp']} | {r['flag'] or '—'} |")
    bad = [r for r in rows if r['flag']]
    print(f"\n{len(rows)} yeni düşman, {len(bad)} aykırı.")


if __name__ == '__main__':
    main()
