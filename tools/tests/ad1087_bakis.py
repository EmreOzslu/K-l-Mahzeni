"""1087 ilk bakış çekimi: yön levhası ve gerçek kasabalılar çekimde gizli, "Geç" sonrası her şey geri gelir. python3 tools/tests/ad1087_bakis.py  ~25 sn"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ad710_ortak import kos
async def f(t):
    await t.fn("SET.ara940=false;HAZIR297.kur(null);SHIP176.pass=1;setSlot(0);const p=newPlayer('cadi','Emin',0);startGame(p,true);return 1")
    for i in range(400):
        await t.bekle(100)
        if await t.ev("IN27.on&&IN27.bt>1"):break
    D="JSON.stringify([IN27.on,!!KAM1087.S.yeni,TOWN.group.getObjectByName('kuyu-isaret220').visible,TOWN.anim.filter(a=>a.ip93).length,TOWN.anim.filter(a=>a.r&&a.r.root.layers.mask===0).length])"
    d=await t.ev(D);t.ok(d.startswith('[true,true,false,4,'),'çekimde sıradakiler var, levha ve kasabalılar gizli '+d);await t.fn("[...document.querySelectorAll('button')].find(b=>/Geç/.test(b.textContent)&&b.getClientRects().length).click();return 1")
    for i in range(80):
        await t.bekle(200)
        if not await t.ev("IN27.on"):break
    await t.bekle(800);d=await t.ev(D);t.ok(d=='[false,false,true,0,0]','geçince her şey geri geldi')
kos(f,q='?lang=tr')
