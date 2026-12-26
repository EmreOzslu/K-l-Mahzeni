#!/usr/bin/env python3
"""1155 · Kuyunun içinde: duvar, gökyüzü ışığı, iniş boşluğu kurulur; yürüme ve kapatma bozulmaz. python3 tools/tests/kuyu1155.py"""
import json
from ad710_ortak import kos
async def gir(t, k):
    await t.fn(f"SET.ara940=false;SET.q='high';HAZIR297.kur(null);BOT739.gir({k});return 1"); n = 0
    for _ in range(140):
        await t.bekle(250); await t.temiz(); n = n + 1 if await t.ev(f"Z.floor==={k}&&MODE==='play'&&!HAZIR297.is()") else 0
        if n > 3: break
async def f(t):
    R = []
    for k in (3, 34):
        await gir(t, k)
        r = json.loads(await t.fn("""const K=KUYU1155,S=K.S,E=Z.exitIt,W=Z.W,seen=new Uint8Array(W*Z.H),q=[Math.floor(Z.start.z)*W+Math.floor(Z.start.x)];while(q.length){const i=q.pop();if(seen[i]||Z.grid[i]!==0)continue;seen[i]=1;q.push(i+1,i-1,i+W,i-W);}
          return JSON.stringify({err:S.err,low:LOW,n:S.g&&S.g.children.length,r:S.r,ayni:S.z===Z,yol:!E||!!seen[Math.floor(E.z)*W+Math.floor(E.x)],sus:S.sus,grup:Z.group.children.filter(o=>o.name==='kuyu1155').length})"""))
        R.append(r); t.ok(r['err'] is None and r['ayni'] and r['grup'] == 1 and (r['low'] or r['n'] >= 3), f"{k}. kat kuruldu: {r['n']} çizim, hata {r['err']}"); t.ok(r['yol'], 'girişten inişe yol açık')
    t.ok(R[1]['r'] < R[0]['r'], f"gökyüzü ışığı derinde daralır {R[0]['r']:.2f} → {R[1]['r']:.2f}"); t.ok(R[1]['sus'] > 0, f"{R[1]['sus']} süs eksildi")
kos(f, cls='sovalye', q='?lang=tr', raf=400)
