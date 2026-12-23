"""807 ısınması ve 770 darbe yönü: sarmalayıcı yerine XTICK / ON.add('hurtSon'). python3 tools/tests/ad807.py"""
from ad710_ortak import kos
async def f(t):
    r = await t.pg.evaluate("s=>window.__ev(s)", """(async()=>{const bek=ms=>new Promise(r=>setTimeout(r,ms));let n=0;const i=KESIK806.isit;KESIK806.isit=function(){n++;return i.apply(this,arguments)};
      enterFloor(3,7);for(let k=0;k<200&&!(Z.floor===3&&Z.netReady);k++)await bek(80);await bek(1200);const a=n;await bek(600);const b=n;KESIK806.isit=i;
      document.querySelectorAll('.modal').forEach(x=>x.remove());MODE='play';Z.enemies.length=0;const D=DVS770,vur=(d,sr)=>{D.S.vuran=0;P.ifr=0;P.dead=false;P.hp=ST.maxHp;P.es=0;P.shield=0;for(let k=0;k<40&&P.hp===ST.maxHp;k++){P.ifr=0;enemyHitPlayer(sr,d,'phys')}return [+((ST.maxHp-P.hp)/ST.maxHp).toFixed(3),+D.S.vuran.toFixed(3)]};
      const s={x:P.x+3,z:P.z,name:'x',lvl:1};const v=vur(ST.maxHp*.3,s);P.ifr=5;D.S.vuran=0;const h=P.hp;enemyHitPlayer(s,ST.maxHp*.3,'phys');return {a,b,v,kacis:[P.hp===h,D.S.vuran],err:Object.keys(ON.err).filter(k=>/hurtSon/.test(k))}})()""")
    t.ok(r['a'] >= 1 and r['b'] == r['a'], f"kat değişince gece paketi bir kez ısınır {r['a']},{r['b']}")
    t.ok(r['v'][0] > .015 and abs(r['v'][0] - r['v'][1]) < .01 and r['kacis'] == [True, 0] and not r['err'], f"darbe yönü gerçek kayıpla yanar, kaçışta yanmaz {r}")
kos(f, 'sovalye', 480, 300, raf=60)
