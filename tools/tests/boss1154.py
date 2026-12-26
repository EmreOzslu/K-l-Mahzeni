#!/usr/bin/env python3
"""1154 · Boss dövüşü: dizi, açık pencere, alışma ve kabuk, gölge adımı, bekçi beyni, oda başına en çok 5. python3 tools/tests/boss1154.py"""
import json
from ad710_ortak import kos
async def gir(t, k):
    await t.fn(f"SET.ara940=false;HAZIR297.kur(null);BOT739.gir({k});return 1"); bos = 0
    for _ in range(200):
        await t.bekle(250); bos = bos + 1 if await t.ev(f"Z.floor==={k}&&MODE==='play'&&!HAZIR297.is()") else 0
        if bos > 3: break
    await t.temiz()
async def f(t):
    await t.bekle(1200); await gir(t, 4); await t.bekle(5000)
    r = json.loads(await t.fn("""const R=[...new Set(Z.rooms)].slice(1),n=R.map(r=>Z.enemies.filter(e=>!e.dead&&!e.neutral&&!e.summon&&!e.aggro&&e.x>=r.x&&e.x<r.x+r.w&&e.z>=r.y&&e.z<r.y+r.h).length),g=Z.enemies.find(e=>e.guard);
      return JSON.stringify({n,g:!!g,mini:!!g&&BOSS1154.mini(g),kit:[25,50].map(()=>1)})"""))
    t.ok(max(r['n']) <= 5, f"4. kat: oda başına düşman {r['n']}"); t.ok(r['g'] and r['mini'], '4. kat sonunda mini boss var ve yeni beyni kullanıyor')
    # gerçek patron: temiz alanda, oyuncu durur; dizi başlar, uyarı çizer, açık pencere gelir
    r = json.loads(await t.fn("""BOON_OPEN=false;const z=Z;z.enemies=[];z.tele.length=0;P.dead=false;Z.sw=1;const e=spawnEnemy(z,'king',P.x+4,P.z,0,{boss:true,aggro:1}),m={},o={};e.boss=true;e.max=e.hp=1e7;let u=0;
      for(let i=0;i<1500;i++){P.hp=ST.maxHp;P.dead=false;loop.length;stepEnt(1/60);const b=e.b54;if(b)m[b.m]=(m[b.m]||0)+1;if(z.tele.some(q=>q.b54))u++;if(i>300&&m.dizi&&m.acik&&u)break;}
      o.m=m;o.u=u;o.err=BOSS1154.S.err;return JSON.stringify(o)""".replace('loop.length;stepEnt(1/60)', 'BOT739.sim(1/60)')))
    t.ok(r['m'].get('dizi') and r['m'].get('acik'), f"dizi ve açık pencere {r['m']}"); t.ok(r['u'] > 0, 'vuruş uyarısı çiziliyor'); t.ok(r['err'] is None, f"modül hatası {r['err']}")
    r = json.loads(await t.fn("""const e=Z.enemies.find(e=>e.boss),b=e.b54,o={};b.s0=1e3;for(let i=0;i<60&&!(b.dr&&Object.keys(b.dr).length);i++){const s={pk:{fire:1}};ON.emit('preHit',e,s,{m:1,crit:0,nocrit:0,add:0});ON.emit('hit',e,s,e.max*.05);}
      o.dr=Object.assign({},b.dr);e.brkT=(e.brkT||0)+5;BOT739.sim(.1);o.son=Object.keys(b.dr).length;const c=BOSS1154.carpan;o.c=[c(.9,2,60),c(.5,30,60),c(.05,55,60)].map(x=>+x.toFixed(2));o.kit=['vorh','vorh2'].map(k=>BOSS1154.TK[k].every(q=>q[1].split(' ').every(v=>BOSS1154.V[v]&&ANIMS[BOSS1154.V[v][0]])));return JSON.stringify(o)"""))
    t.ok(len(r['dr']) > 0 and r['son'] == 0, f"alışma {r['dr']} → duruş kırılınca {r['son']}"); t.ok(r['c'][0] == .35 and r['c'][1] == 1 and r['c'][2] > 1, f"süre dengesi {r['c']}"); t.ok(all(r['kit']), 'Vorh hamlelerinin hepsinin klibi var')
kos(f, cls='sovalye', q='?lang=tr', raf=400)
