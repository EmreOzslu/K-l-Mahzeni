"""V9-B01/B02 · Gölge Avcısı ve Kan Rahibi: seçilebilir, 5 beceri, tuzak zinciri, can bedeli, iki yol, kayıt. ?c71x=0 kapatır.
Kat 1–10 oynanışı: python3 tools/oto.py --kat 1-10 --sinif avci,rahip"""
from ad710_ortak import kos
D = "for(const e of Z.enemies)e.dead||(e.x=2,e.z=2);const mk=(dx,dz)=>{const e=spawnEnemy(Z,'zombie',P.x+dx,P.z+dz,0);e.hp=e.max=1e6;return e;};"
async def f(t):
    t.ok(await t.fn("return Object.keys(CLASSES).filter(c=>classPlayable406(c)).sort().join()==='cadi,sovalye'"), 'yalnız şövalye ve cadı açık; avcı ve rahip çok yakında')
    await t.ev("classPlayable406=c=>!!CLASSES[c],1")  # kuralları denemek için yalnız testte açılır
    for c in ('avci', 'rahip'):
        await t.fn(f"SHIP176.pass=1;setSlot(1);startGame(newPlayer('{c}','Vael',0),true);return 1"); await t.bekle(1500); await t.temiz()
        lv = await t.fn(f"return CLASSES.{c}.sk.slice(0,5).map(k=>SKILLS[k].lvl)"); t.ok(max(lv) <= 4, f'{c}: ilk 5 beceri 4. seviyeye dek açılıyor {lv}')
        await t.kat(3)
        if c == 'avci':
            r = await t.fn(D + "P.lvl=5;P.path='b';calcStats();const e=mk(4,0);Z.allies.length=0;const s=skillInst('a_tuzak');for(let i=0;i<7;i++)addAlly({kind:'trap',x:P.x+4+i*.1,z:P.z+6,t:12,arm:0,s,r:.3});return Z.allies.filter(a=>a.kind==='trap').length")
            t.ok(r == 5, f'tuzak sınırı 5 ({r})')
            r = await t.fn("const a=Z.allies.filter(a=>a.kind==='trap');killAlly(a[0]);for(let i=0;i<60;i++)updateTimers(1/30);return Z.allies.filter(a=>a.kind==='trap').length")
            t.ok(r == 0, f'zincir bütün tuzakları patlattı ({r} kaldı)')
            r = await t.fn("P.path='a';P.rollCd=0;P.roll=0;P.ifr=0;const e=Z.enemies.find(e=>e.hp===1e6)||Z.enemies.find(e=>!e.dead);doRoll();const s1=AVCI710.S.first;dealHit(e,skillInst('a_hizli'),1,{});return [s1,AVCI710.S.first]")
            t.ok(r == [1, 0], f'gölge vuruşu bir kez kullanıldı {r}')
        else:
            r = await t.fn("const S=RAHIP711.S;P.hp=ST.maxHp;S.ruh=0;const h=P.hp;const ok=payCost(14);return [ok,h-P.hp,S.debt,S.ruh]")
            t.ok(r[0] and r[1] > 0 and abs(r[1] - r[2]) < 1e-6 and r[3] > 0, f'bedel candan, borca yazıldı {r}')
            r = await t.fn("P.hp=ST.maxHp*.09;RAHIP711.S.ruh=0;const h=P.hp,ok=payCost(20);return [ok,P.hp===h]"); t.ok(r == [False, True], 'az canda kendini öldüremez')
            r = await t.fn("const S=RAHIP711.S;P.hp=ST.maxHp*.5;S.ruh=0;payCost(20);const h=P.hp;const e=Z.enemies.find(e=>!e.dead);e.hp=1;dealHit(e,skillInst('r_kesik'),5,{});return [P.hp>h,!!e.dead]"); t.ok(r == [True, True], f'biçince can geri geldi {r}')
            r = await t.fn("P.hp=ST.maxHp;RAHIP711.S.ruh=100;const h=P.hp;payCost(20);return [P.hp===h,RAHIP711.S.ruh,RAHIP711.S.surge>0]"); t.ok(r == [True, 0, True], f'dolu Ruh: bedava ve güçlü {r}')
        r = await t.fn("P.hp=ST.maxHp;P.path=null;P.yol710=0;P.lvl=5;for(const e of Z.enemies)e.aggro=false,e.x=1;YOL710.ask();const n=document.querySelectorAll('[data-yol710]').length;document.querySelector('[data-yol710=b]').onclick();return [n,P.path,$('#rcO').classList.contains('hide')]")
        t.ok(r == [2, 'b', True], f'{c}: yol seçimi {r}')
        r = await t.fn("save();const p=loadSave();return [p.cls,p.path]"); t.ok(r == [c, 'b'], f'kayıt {r}')
kos(f, raf=120)
