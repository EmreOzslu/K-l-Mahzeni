#!/usr/bin/env python3
"""1093 · ilk yarım saat "Önündeki": düğümler, kesik ip dönüşü, Aldrek, kamp, Solveig ve iki karar.
python3 tools/tests/ad1093.py [kes|birak] [GÖRÜNTÜ_KLASÖRÜ]   ~2,5 dk · çıkış 1: hata"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
KR = next((a for a in sys.argv[1:] if a in ('kes', 'birak')), 'kes'); OUT = next((a for a in sys.argv[1:] if '/' in a), ''); sys.argv = sys.argv[:1]
from ad710_ortak import kos
async def f(t):
    async def bek(js, sn=60):
        for _ in range(sn * 4):
            if await t.ev(js): return True
            await t.bekle(250)
        return False
    async def kat(n):
        await t.fn(f"HAZIR297.kur(null);if(Z===TOWN||Z.floor!=={n})enterFloor({n},{7*n+3});return 1")
        ok = await bek(f"MODE==='play'&&Z!==TOWN&&Z.floor==={n}&&!HAZIR297.is()", 120); await t.temiz()
        await t.fn("for(const e of Z.enemies){e.aggro=false;e.x=2;e.z=2;}P.hp=ST.maxHp;return 1"); return ok
    async def foto(ad):
        if OUT: await t.pg.screenshot(path=f'{OUT}/ip_{ad}.png')
    async def yak(i=0):   # i. durağa git, sahnesi çalışsın
        await t.fn(f"IPL1093.SZ.q.length=0;IPL1093.SZ.t=0;const d=IPL1093.D()[{i}];P.x=d.x+.9;P.z=d.z+1.4;return 1"); await t.bekle(1300)
        await bek("IPL1093.SZ.t>0", 6)
        return await t.ev("[document.querySelector('#ip93c.on')?.textContent||'',IPL1093.SZ.q.map(q=>q[1])].flat().join(' ')")
    sus = "IPL1093.SZ.q.length=0;IPL1093.gec();DLG.q.length=0;for(let i=0;i<9&&DLG.on;i++)dlgNext();return 1"
    await t.fn("SET.ara940=false;SET.tut25=true;SHIP176.pass=1;setSlot(0);const p=newPlayer('sovalye','Emin',0);p.intro27=1;p.prolog10=1;startGame(p,true);return 1"); await bek("MODE==='play'&&Z===TOWN"); await t.temiz()
    t.ok(await kat(1), '1. kat açıldı'); t.ok(await t.ev("P.ip1093.a===1&&IPL1093.D().length===1"), 'ip başladı')
    m = await yak(); t.ok('Tek düğüm' in m, 'tek düğüm görüldü'); await foto('1'); await t.fn(sus)
    if KR == 'kes': await t.fn("Z.inter.find(i=>i.kind==='ip1093').act();return 1"); await t.fn(sus); t.ok(await t.ev('P.ip1093.o===1'), 'cetvel okundu')
    await kat(2); m = await yak(0); t.ok(('dur, bak' if KR == 'kes' else 'Yine o ip') in m, 'iki düğümün anlamı yalnız cetveli okuyana söyleniyor'); await t.fn(sus)
    m = await yak(0); await foto('2'); t.ok(await t.ev('P.ip1093.a===2'), 'kesik ip görüldü'); await t.fn(sus)
    await t.fn("for(const e of Z.enemies.slice())if(e===(Z.g557&&Z.g557.e))killEnemy(e);HAZIR297.kur(null);descend();return 1")
    t.ok(await bek("Z===TOWN&&P.ip1093.a===3&&MODE==='play'&&!HAZIR297.is()", 60), 'kesik iple aşağı inilmedi, yukarı çekildi'); await t.temiz(); await t.bekle(2600); await foto('kale'); await t.fn(sus)
    t.ok(await bek("P.ret===null&&P.maxFloor===3", 6), 'dönüş kapısı kapandı, 3. kat açık'); h = await t.ev("(IPL1093.hedef()||[])[0]"); t.ok(h == 'demir', f'hedef Aldrek: {h}')
    await t.bekle(1500); await foto('hedef')
    await t.fn("openNpc('smith');return 1"); t.ok(await bek("P.ip1093.a===4", 12), 'Aldrek kancayı verdi'); await t.fn("closePanel();return 1")
    t.ok(await t.ev("(IPL1093.hedef()||[])[0]==='kuyu'"), 'hedef kuyu'); await t.fn("HAZIR297.kur(null);K21.go=1;TOWN.wellEntry21.act();K21.go=0;return 1")
    t.ok(await bek("Z.floor===3&&Z!==TOWN&&!HAZIR297.is()", 120), 'kuyu 3. kata indirdi'); await t.temiz(); await t.fn("for(const e of Z.enemies){e.aggro=false;e.x=2;e.z=2;}return 1")
    t.ok(await t.ev("!!Z.kamp1093"), 'kamp yeri bulundu')
    if await t.ev("!!Z.kamp1093"): m = await yak(); await t.bekle(1500); await foto('3'); t.ok(await t.ev('P.ip1093.a===5'), 'kamp okundu'); await t.fn(sus)
    await kat(4); await yak(); await t.fn(sus)
    await kat(5); await t.fn("P.x=Z.sol1093.x-1.2;P.z=Z.sol1093.z+1.6;return 1"); await t.bekle(1500); await foto('5')
    await t.fn("Z.inter.find(i=>i.kind==='ip1093'&&!i.used).act();return 1"); await t.bekle(900); await foto('soz'); await t.fn(sus); await bek("!!document.querySelector('[data-ip93]')", 40); await foto('karar')
    t.ok(await t.ev("document.querySelectorAll('[data-ip93]').length===2"), 'karar penceresi'); await t.fn("modalClose();BOON_OPEN=false;return 1"); await t.bekle(500)
    t.ok(await bek("(()=>{P.hp=ST.maxHp;if(BOON_OPEN)document.querySelector('#boonO:not(.hide) [data-bc]')?.click();return !document.querySelector('#rcO').classList.contains('hide')&&!!document.querySelector('[data-ip93]')})()", 40), 'geri tuşuyla kapanan karar yeniden soruluyor'); await t.bekle(900); await t.fn(f"document.querySelector('[data-ip93={KR}]').click();return 1"); await t.bekle(600); await t.fn(sus)
    ruh = "(()=>{P.hp=ST.maxHp;if(BOON_OPEN)document.querySelector('#boonO [data-bc]')?.click();return !!document.querySelector('[data-kap93]')})()"
    t.ok(await bek(ruh, 90), 'gece kapanış kaydı'); print(await t.ev("JSON.stringify([P.ip1093,BOON_OPEN,PANEL,MODE,DLG.on,IPL1093.SZ.t,document.querySelector('.modal')?.className,Z.floor])")); await foto('kapanis'); await t.bekle(700); await t.fn("document.querySelector('[data-kap93]').click();return 1"); await t.bekle(300)
    t.ok(await t.ev(f"P.ip1093.k==='{KR}'&&!BOON_OPEN&&document.querySelector('#rcO').classList.contains('hide')"), 'karar kaydedildi, oyun sürüyor')
    await t.fn("HAZIR297.kur(null);Z.lordClear=1;goTown();return 1"); await bek("Z===TOWN&&!HAZIR297.is()", 60); await t.bekle(1500)
    if KR == 'kes': t.ok(await t.ev("Z.inter.some(i=>i.kind==='sol93')"), 'Solveig kalede'); await t.fn("P.x=24.6;P.z=30.6;return 1"); await t.bekle(1500); await foto('son')
    else:
        await kat(6); t.ok(await t.ev("Z.inter.some(i=>i.kind==='ip1093')"), '6. katta Solveig’in erzağı')
        await t.fn("P.hp=ST.maxHp*.5;const i=Z.inter.find(i=>i.kind==='ip1093');P.x=i.x;P.z=i.z+1;i.act();return 1"); await t.bekle(900); await foto('son')
kos(f, q='?lang=tr')
