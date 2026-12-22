"""754/755 · yükleme ekranı gerçekten hazırlık yapıyor mu: kart kalkınca derleme ve doku yükü kalmamalı; bilgi metinleri dönmeli; kart kilitlenmemeli."""
import json
from ad710_ortak import kos
KART="()=>{const k=document.querySelector('#kmWellLoad297');return !k||k.hidden}"
SAY="""(()=>{const P=WebGL2RenderingContext.prototype;window.__s={p:0,d:0};const a=P.linkProgram;P.linkProgram=function(){__s.p++;return a.apply(this,arguments)};for(const n of ['texImage2D','texSubImage2D']){const f=P[n];P[n]=function(){const s=arguments[arguments.length-1];if(s&&s.width>16)__s.d+=s.width*s.height;return f.apply(this,arguments)}}return 1})()"""
async def f(t):
    pg=t.pg
    await pg.wait_for_function(KART,timeout=60000);await t.ev(SAY)
    async def in_(k):
        await t.ev(f"(()=>{{window.__m=new Set();window.__p=[];window.__v=setInterval(()=>{{const k=document.querySelector('#kmWellLoad297');if(k&&!k.hidden){{__m.add(k.querySelector('.ipucu755 p').textContent);const y=AKICI754.S.pct;if(__p.at(-1)!==y)__p.push(y)}}}},60);enterFloor({k},7);return 1}})()")
        await pg.wait_for_timeout(700)
        for _ in range(3): await pg.keyboard.press('KeyX');await pg.wait_for_timeout(260)
        await pg.wait_for_function(KART,timeout=60000)
        a=await t.ev("(()=>{clearInterval(__v);const r=[Z.floor,[...__m],__p,AKICI754.S.asama,{...__s},AKICI754.S.hata||P674.err||Z.enemies.filter(e=>e.gecici754).length];__s.p=__s.d=0;return r})()")
        await t.temiz();await pg.wait_for_timeout(5000);b=await t.ev("({...__s})");return a,b
    for k in (7,8):
        a,b=await in_(k)
        t.ok(a[0]==k and not a[5],f'{k}. kat açıldı, hazırlık hatasız {a[3]} {a[5]}')
        t.ok(len(a[1])>=3 and all(len(x)>30 and '{' not in x and 'undefined' not in x for x in a[1]),f'dokununca bilgi değişir ({len(a[1])})')
        t.ok(a[2]==sorted(a[2]) and len(a[2])>4,f'ilerleme gerçek ve geri gitmez {a[2][:14]}')
        t.ok(a[4]['p']>0 and b['p']<=4 and b['d']<4e5,f"iş kartın altında: kart {a[4]['p']} program / {a[4]['d']/1e6:.1f} MP, sonraki 5 sn {b['p']} program / {b['d']/1e6:.2f} MP")
    d=await t.ev("(()=>{const a=Z.enemies.filter(e=>!(e.hp<=e.max)||e.dead).length;return [a,Z.enemies.length,PROJ.length,NET.cosm]})()")
    t.ok(d[0]==0 and not d[3],f'prova düşmana ve kayda dokunmaz {d}')
    r=await t.ev("(()=>{const M=METIN755,k=M.L.map(x=>x[0]);const kotu=M.L.filter(x=>x.length!==7||x.slice(3).some(y=>!y||/—|…/.test(y))||x[5].length>185||x[6].length>205).map(x=>x[0]);return [k.length,new Set(k).size,kotu]})()")
    t.ok(r[0]==r[1] and r[0]>45 and not r[2],f'{r[0]} bilgi, tekrar ve biçim hatası yok {r[2]}')
import sys
kos(f,cls=sys.argv[1] if len(sys.argv)>1 else 'sovalye')
