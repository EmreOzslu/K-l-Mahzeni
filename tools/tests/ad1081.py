#!/usr/bin/env python3
"""1081 · Seçkin dayanıklılığı, çarpan tavanı, sersem direnci.
python3 tools/tests/ad1081.py [kapali]   Çıkış 1: hata."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ad710_ortak import kos
KAPALI = 'kapali' in sys.argv; A = None
CAN = """(()=>{for(const e of Z.enemies)Z.group.remove(e.rig.root);Z.enemies.length=0;const f=freeSpot(Z,P.x+2,P.z+2);const y=(t,r,o)=>{const e=spawnEnemy(Z,t,f.x,f.z,r,o||{});return e};
         const a=y('cultist',2),m0=a.max;a.aggro=true;const m=y('mimic',2)||y('brute',2);m.max*=30;m.hp=m.max;const mm=m.max;m.aggro=true;const g=y('goblin',2)||y('archer',2);g.gob=25;const gm=g.max;g.aggro=true;const s=y('zombie',0),sm=s.max;s.aggro=true;const c=y('cultist',2,{summon:1}),cm=c.max;c.aggro=true;
         const h=y('cultist',2);h.hp=h.max*.5;h.aggro=true;ON.emit('enemies',.3);window.__a=a;
         return JSON.stringify({a:a.max/m0,m:m.max/mm,g:g.max/gm,s:s.max/sm,c:c.max/cm,h:h.hp/h.max,sifa:DAY1081.sifa(a)})})()"""
KURAL = """(()=>{const e=window.__a,o=[];SET.sert1077=1;e.r1081=0;e.k1081=0;let ust=0,ar=0;for(let i=0;i<60*7;i++){e.ail.stunned=2;ON.emit('enemies',1/60);if(e.ail.stunned>0){ar+=1/60;ust=Math.max(ust,ar)}else ar=0;}
         e.a1077=performance.now()+9e3;e.ail.stunned=2;ON.emit('enemies',1/60);const acik=e.ail.stunned;e.a1077=0;SET.sert1077=0;e.r1081=0;let r=0;for(let i=0;i<300;i++){e.ail.stunned=2;ON.emit('enemies',1/60);if(e.ail.stunned>0)r++;}SET.sert1077=1;
         const s={key:'x',pk:{phys:1}},T9=(m,t)=>{ON.yd=1;ON.yE[0]=e;ON.yS[0]=s;ON.yM[0]=1;e.ail.stunned=e.ail.vuln=e.ail.shock=0;e.s1081=t||0;const v=YUM994(e,s,m);ON.yd=0;return v;};
         const q=[T9(1.5),T9(4),T9(30)];e.a1077=performance.now()+5e3;q.push(T9(3),T9(30));e.a1077=0;q.push(T9(1.5,20));e.s1081=0;return JSON.stringify({ust,acik,r,q})})()"""
async def g(t):
    global A; A = t.ok
    await t.kat(4); await t.temiz(); await t.ev("(()=>{ON.add('die',()=>1,9999,'t1081');return 1})()")
    n = json.loads(await t.ev(CAN)); print('  ', n)
    if KAPALI:
        A(n['a'] == 1 and n['sifa'] == 1, 'kapalıyken can değişmez'); A(await t.ev('BEDEN1079.AK'), 'seçkini kapatmak patron görünümünü kapatmaz'); return
    A(n['a'] > 2, 'seçkinin canı büyür'); A(abs(n['m'] - 1) < .001, 'zaten dayanıklı olana eklenmez')
    A(n['g'] == 1 and n['s'] == 1 and n['c'] == 1, 'kaçan, sıradan, çağrılan değişmez'); A(abs(n['h'] - .5) < .001, 'can oranı korunur'); A(n['sifa'] < 1, 'yüzdeli iyileşme küçülür')
    k = json.loads(await t.ev(KURAL)); q = k['q']; print('  ', k)
    A(1.7 < k['ust'] < 1.95, 'kesintisiz sersem en çok 1,8 sn'); A(k['acik'] == 2, 'açıkta direnç yok'); A(k['r'] == 300, 'Rahat sertlikte direnç yok')
    A(max(abs(x - y) for x, y in zip(q, [1.5, 2.3, 2.7, 3, 4.5, 3.3])) < .01, 'tavan 2 / 2,7 · açıkta 3 / 4,5 · yorgunluk ×2,2')
    scope = json.loads(await t.ev("(()=>{const e=window.__a,n=NET.on;try{NET.on=true;return JSON.stringify([DAY1081.tavan(e),DAY1081.sifa(e),DAY1081.yorgun(e)])}finally{NET.on=n}})()"))
    A(scope == [None, 1, 1], 'partide seçkin çarpanı, iyileşme ve yorgunluk eski kurala döner')
kos(g, cls='sovalye', w=700, h=394, q='?c1081=0' if KAPALI else '')
