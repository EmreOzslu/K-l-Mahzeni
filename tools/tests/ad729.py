"""V9-B19 · 1–50 zorluk eğrisi: beklenen karakterle (4 sınıf × 3 takım) sıradan düşman ve patronda öldürme süresi ile vuruş başına can payı.
python3 tools/tests/ad729.py [--json DOSYA]  çıkış 1: komşu üç katın ortancasından %30'dan çok sapan kat varsa."""
import json, os, re, sys
from ad710_ortak import kos, ROOT
src = open(os.path.join(ROOT, 'tools/oto.py')).read(); HAZIR = re.search(r'HAZIR = """(.*?)"""', src, re.S).group(1)
OLC = """(async()=>{const f=%d,wait=ms=>new Promise(r=>setTimeout(r,ms));enterFloor(f,91);for(let i=0;i<200&&!(Z.floor===f&&Z.kind==='dungeon');i++)await wait(40);BOON_OPEN=false;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());
const z=Z,A=ACTS[z.act],med=v=>{v=v.slice().sort((a,b)=>a-b);return v.length?v[v.length>>1]:0},N=[];for(const t of ACTS[z.act].mobs.slice(0,18)){const e=spawnEnemy(z,t,z.start.x+30,z.start.z,0,{});if(!e)continue;N.push([e.max,e.dmg,e.res.phys||0]);z.enemies.splice(z.enemies.indexOf(e),1);z.group.remove(e.rig.root);}
let B=null;if(z.boss){const b=spawnEnemy(z,A.boss,z.start.x+30,z.start.z,3,{boss:true});if(b){B=[b.max,b.dmg];z.enemies.splice(z.enemies.indexOf(b),1);z.group.remove(b.rig.root);}}
const G=Object.keys(ELITE).length;const R=[];for(const c of ['sovalye','cadi','avci','rahip'])for(let g=0;g<3;g++){const q=newPlayer(c,'Bot',0),K=P;P=q;try{%s;const D=(P.load.filter(Boolean).map(k=>{const s=skillInst(k);let d=0;for(const el in s.pk)d+=s.pk[el];return s.sk.a==='buff'||!d?0:d*(s.proj>1?1+(Math.min(s.proj,3)-1)*.35:1)*(1+Math.min(1,(ST.crit||5)/100)*((ST.critM||150)/100-1||.5))*(s.sk.cd?.55:1);})),d1=Math.max(...D),sp=1.55*(1+((ST.aspd||0)+(ST.cspd||0))/200);R.push([d1*sp,ST.maxHp+(ST.maxEs||0),drOf?drOf():0]);}finally{P=K;}}
calcStats();return {f,n:N,b:B,r:R}})()"""
async def f(t):
    await t.ev("window.drOf=function(){return 0};1"); out = []
    for k in range(1, 51):
        lv = max(1, round(k * .85)); h = HAZIR % (lv, 'ab'[k % 2], k); h = h.replace('1234567+' + str(k), f'1234567+{k}+g*977')
        js = OLC.replace('%s;const D', '(' + h.strip().rstrip(';') + ');const D') if False else OLC.replace('%s;const D', h + ';const D').replace('%d', str(k), 1)
        r = await t.pg.evaluate("s=>window.__ev(s)", js); med = lambda v: sorted(v)[len(v) // 2]
        dps = med([x[0] for x in r['r']]); hp = med([x[1] for x in r['r']])
        out.append(dict(kat=k, sv=lv, ttk=round(med([n[0] for n in r['n']]) / dps, 2), pay=round(med([n[1] for n in r['n']]) / hp * 100, 1), bttk=round(r['b'][0] / dps, 1) if r['b'] else None, bpay=round(r['b'][1] / hp * 100, 1) if r['b'] else None, dps=round(dps), can=round(hp)))
        print(out[-1], flush=True)
    if '--json' in sys.argv: json.dump(out, open(sys.argv[sys.argv.index('--json') + 1], 'w'))
    # takım şansını ayıkla: karakterin vuruşu ve canı kat boyunca düz bir üs eğrisine oturtulur, düşman eğrisi ona bölünür
    import math
    def uy(a):
        X = [math.log(o['kat'] + 4) for o in out]; Y = [math.log(o[a]) for o in out]; n = len(X); mx, my = sum(X) / n, sum(Y) / n
        k = sum((x - mx) * (y - my) for x, y in zip(X, Y)) / sum((x - mx) ** 2 for x in X); return lambda f: math.exp(my + k * (math.log(f + 4) - mx))
    D, C = uy('dps'), uy('can')
    for o in out: f = o['kat']; o['ttkE'] = round(o['ttk'] * o['dps'] / D(f), 2); o['payE'] = round(o['pay'] * o['can'] / C(f), 1)
    bad = []
    for i, o in enumerate(out):
        for a in ('ttkE', 'payE'):
            v = [q[a] for q in out[max(0, i - 2):i + 3] if q is not o]; m = med(v)
            if m and abs(o[a] / m - 1) > .3: bad.append((o['kat'], a, o[a], m))
    print('ölme süresi (sn):', [o['ttkE'] for o in out]); print('vuruş/can (%):', [o['payE'] for o in out])
    b = out[-1]; t.ok(b['bttk'] is None or 35 <= b['bttk'] <= 110 and b['bpay'] <= 25, f"50. kat patronu: {b['bttk']} sn, vuruş canın %{b['bpay']}'i")
    if '--rapor' in sys.argv:
        with open(os.path.join(ROOT, 'docs/oto/ZORLUK.md'), 'w') as h:
            h.write('# 1–50 zorluk eğrisi\n\n`python3 tools/tests/ad729.py --rapor` üretir; elle düzenleme. Beklenen seviye, 4 sınıf × 3 takım ortancası, sıradan düşman.\n\n| Kat | Sv | Ölme süresi (sn) | Vuruş / can (%) |\n|---|---|---|---|\n' + ''.join(f"| {o['kat']} | {o['sv']} | {o['ttkE']} | {o['payE']} |\n" for o in out) + f"\n50. kat patronu: {b['bttk']} sn, vuruş başına canın %{b['bpay']}'i.\n")
    t.ok(not bad, f'sivri uç yok {bad}')
kos(f, cls='sovalye', q='?lang=tr', raf=400)
