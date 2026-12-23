"""V9-PARLAT (980 işçilik · 981 ganimetin yüzü · 982 arayüzde ince işçilik). Kullanım: ad980.py mahzen|kasaba|kapali  (her biri ~1 dk, ayrı ayrı koşulur)"""
import json, sys
from ad710_ortak import kos
B = sys.argv[1] if len(sys.argv) > 1 else 'mahzen'
async def bek(t, js, n=60, ms=250):
    for _ in range(n):
        if await t.ev(js): return True
        await t.bekle(ms)
    return False
async def kat(t, f):
    await t.ev(f"P.yol18={{a:0,g:-1,q:0}},yolOpen18=()=>{{}},enterFloor({f},7),1")
    ok = await bek(t, f"Z.floor==={f}&&Z.netReady&&!(typeof AKICI754!=='undefined'&&AKICI754.S.on)"); await t.temiz(); return ok
async def f(t):
    kap = B == 'kapali'
    if B in ('mahzen', 'kapali'):
        t.ok(await kat(t, 14), '14. kat açıldı')
        await t.fn("P.ifr=999;P.hp=ST.maxHp;Z.enemies.length=0;const X=P.x,Y=P.z;EV.altar10(Z,X-2.6,Y);propMesh('statue',Z,X+2.6,Y,0,1);addChest(Z,X-1.4,Y+1.4,false);window.c1=Z.inter[Z.inter.length-1];addChest(Z,X+1.4,Y+1.4,true);window.c2=Z.inter[Z.inter.length-1];return 1")
        if kap:
            await t.bekle(2500)
            t.ok(await t.fn("return ISCILIK980.S.n===0&&GANIMET981.S.say===0&&!c1.g.userData.s981&&!document.querySelector('.gl982')"), 'kapalıyken hiçbir şeye dokunulmaz'); return
        t.ok(await bek(t, "c1.g.userData.s981&&c2.g.userData.s981&&(ISCILIK980.S.say.sunak||0)>=1&&(ISCILIK980.S.say.heykel||0)>=1"), 'sunak, heykel ve sandık yeni biçimini aldı')
        r = json.loads(await t.fn("return JSON.stringify([c1.g.children.filter(c=>c.isMesh&&c.visible).length,c1.g.children.filter(c=>c.isMesh&&c.geometry===RG.box&&c.visible).length,ISCILIK980.S.err,GANIMET981.S.err])"))
        t.ok(r[0] == 2 and r[1] == 0 and r[2] == 0 and r[3] == 0, f'sandıkta kaba kutu kalmadı {r}')
        await t.fn("openChest(c1);return 1")
        t.ok(await bek(t, "GANIMET981.S.L.some(o=>o.it===c1&&o.a===1)&&GANIMET981.S.L.every(o=>o.it===c1||o.a!==1)"), 'açılan sandığın kilidi düşer, ötekininki durur')
        t.ok(await t.fn("const g=makeGear(12,3);g.slot;const O=['weapon','helm','armor','boots','gloves','belt','ring','amulet'];return O.every(s=>GANIMET981.BIC[GANIMET981.bicim({kind:'gear',slot:s,rar:1,base:g.base})])"), 'her yuvanın yerde kendi biçimi var')
        await t.fn("GANIMET981.S.K.t=65;GANIMET981.S.K.ol=9;GANIMET981.S.K.mx=321;P.inv.push(makeGear(10,2));enterFloor(16,7);return 1")
        t.ok(await bek(t, "!!document.querySelector('#ozet981.on')"), 'kattan çıkınca özet gelir')
        y = await t.fn("return document.querySelector('#ozet981').textContent")
        t.ok('1:05' in y and '321' in y and '9' in y, 'özette süre, vuruş, düşman: ' + y[:90])
        t.ok(await t.fn("return getComputedStyle(document.querySelector('#ozet981')).pointerEvents==='none'"), 'özet dokunmayı engellemez')
        t.ok(await bek(t, "!document.querySelector('#ozet981.on')", 90), 'özet kendiliğinden kapanır')
        t.ok(await t.fn("const n=new Set(),y=new Set();let c=0;for(let f=26;f<50;f++){if(f%5===0)continue;const k=DESEN767.cumle(f);c++;n.add(k.n[0]);y.add(k.y[2]);}return c===20&&n.size===20&&y.size===20"), '26–49: her katın adı ve yazıtı yalnız kendisinin')
        await t.fn("const g=window.gE=ISCILIK980.engel([{x:P.x,y:P.z-3,n:2,ox:0}]);Z.group.add(g);return 1")
        t.ok(await bek(t, "ISCILIK980.S.engel&&ISCILIK980.S.engel.t===1&&gE.position.y===0"), 'parmaklık iner')
        await t.fn("Z.group.remove(gE);return 1")
        t.ok(await bek(t, "!!gE.parent&&gE.position.y>.2") and await bek(t, "!gE.parent&&ISCILIK980.S.engel===null") and await t.ev("ISCILIK980.S.err===0"), 'açılınca tavana çekilir, iz bırakmaz')
        t.ok(await t.fn("const g=ISCILIK980.engel([{x:P.x,y:P.z,n:2,ox:0},{x:P.x+3,y:P.z,n:2,ox:1}]);const b=new THREE.Box3().setFromObject(g);let n=0;g.traverse(o=>{if(o.isMesh)n++});ISCILIK980.S.engel=null;return b.max.x-b.min.x>3&&n<=8"), 'parmaklık açıklığı kapatır, az parçadır')
    else:
        await bek(t, "!(typeof AKICI754!=='undefined'&&AKICI754.S.on)")
        t.ok(await bek(t, "Z.group.children.filter(o=>o.name==='dukkan980').length===6"), 'altı dükkânda mesleğin eşyası var')
        r = json.loads(await t.fn("const L=HK29.list.filter(o=>o.kind!=='guard').slice(0,30);const im=new Set(),b0=buildRig;let son=null;buildRig=function(s){son=s;return b0.apply(this,arguments)};let ayri=0;try{for(const o of L){son=null;const yeni=!o.rig;rig29(o);if(yeni)ayri++;im.add([son&&son.col,son&&son.beltC,son&&son.cloak,son&&son.hood,son&&son.skin,o.rig.root.scale.x.toFixed(2)].join('|'))}}finally{buildRig=b0}return JSON.stringify([im.size,L.length,ayri])"))
        t.ok(r[0] >= r[1] * .9, f'halk: {r[1]} kişide {r[0]} ayrı kılık ve beden')
        await t.bekle(600)
        t.ok(await bek(t, "document.querySelectorAll('#slots .gl982 svg').length>=1"), 'kilitli yuvada beceri gölgesi')
        await t.fn("P.lvl=9;calcStats();autoLoad();openPanel('skills');SKSEL=0;renderPanel();return 1")
        t.ok(await bek(t, "INCE982.S.n>=3&&INCE982.S.err===0"), 'beceriyi kahraman gösterir')
        t.ok(await t.fn("const c=document.querySelector('canvas.gs982'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=16)if(d[i]>20)n++;return n>400&&P.rig.root.parent===scene"), 'tuval dolu, kahraman oyundaki yerinde')
        await t.fn("closePanel();return 1"); await t.bekle(700)
        t.ok(await t.fn("return !P.act&&INCE982.S.sk===null"), 'panel kapanınca gösteri biter')
q = '?q=low' + ('&c980=0&c981=0&c982=0' if B == 'kapali' else '')
kos(f, 'cadi' if B == 'kasaba' else 'sovalye', 960, 540, q, raf=60)
