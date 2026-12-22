#!/usr/bin/env python3
"""V9-A28 kat inişi: sahne hazırsa kart kısa sürede kalkar; dokular iniyorsa en çok 3,15 sn bekler; kart açıkken hasar yok."""
import json
from ad710_ortak import kos
KART="!!document.querySelector('#kmWellLoad297')?.getClientRects().length"
async def f(t):
    bad=[]
    def ok(ad,k,ek=''):
        print('✔' if k else '✘',ad,ek,flush=True)
        if not k:bad.append(ad)
    async def in_(k,doku):
        await t.pg.evaluate("([k,d,s])=>{window.__k={a:0,b:0,vur:null};const v=()=>!!document.querySelector('#kmWellLoad297')?.getClientRects().length;const g=()=>{const n=performance.now(),o=__k;if(v()){if(!o.a)o.a=n;if(o.vur==null&&__ev('Z.floor')===k)o.vur=__ev('(()=>{P.ifr=0;P.roll=0;const h=P.hp;enemyHitPlayer(null,8,\"light\");return P.hp===h})()')}else if(o.a&&!o.b){o.b=n;return}setTimeout(g,15)};if(d)__ev('window.__dn=DOKUQ.n;DOKUQ.n=1;1');__ev('enterFloor('+k+',7);1');g()}",[k,doku,''])
        await t.pg.wait_for_function("k=>window.__k.b&&__ev('Z.floor')===k",arg=k,timeout=30000)
        if doku:await t.ev("DOKUQ.n=window.__dn;1")
        return await t.pg.evaluate("()=>[Math.round(__k.b-__k.a),__k.vur]")
    await in_(7,False)  # ilk iniş derleme taşır, sayılmaz
    a=await in_(9,False);b=await in_(12,True)
    ok('hazır sahne en az 0,9 sn örtülür',a[0]>=880,a);ok('dokular iniyorsa eski süre korunur',b[0]>=3100,b)
    ok('hazır sahne belirgin erken açılır',a[0]<b[0]-500,[a[0],b[0]]);ok('kart açıkken hasar yok',a[1] is True and b[1] is True)
    ok('kart kalkınca oyun sürer',await t.fn("P.ifr=0;P.hp=ST.maxHp;P.roll=0;enemyHitPlayer(null,8,'light');return P.hp<ST.maxHp"))
    assert not bad,bad
kos(f,raf=120,q='?c754=0')  # eski yol; yenisi ad754
