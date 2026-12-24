#!/usr/bin/env python3
"""999 · V9-MESALE · becerilerin ışığı, gerçek girdiyle.
python3 tools/tests/ad999.py cadi|dokunma|sovalye|kapali [GÖRÜNTÜ_KLASÖRÜ]   Çıkış 1: hata."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ad710_ortak import kos
M = sys.argv[1]; OUT = sys.argv[2] if len(sys.argv) > 2 else ''; A = None; MOB = M == 'dokunma'
# ortalama parlaklık (ekranın tamamı, oyuncudan uzak halka): aynı karede kapalı / sönük / yanık
PAR = """const F=()=>{const g=renderer.getContext(),c=renderer.domElement,W=c.width,H=c.height;(window.__ciz||render)();const b=new Uint8Array(W*H*4);g.readPixels(0,0,W,H,g.RGBA,g.UNSIGNED_BYTE,b);
let s=0,n=0,u=0,m=0;for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4){const i=(y*W+x)*4,v=(b[i]*.21+b[i+1]*.72+b[i+2]*.07),d=Math.hypot((x-W/2)/H,(y-H/2)/H);s+=v;n++;if(d>.3&&d<.5){u+=v;m++;}}return [s/n,u/m];},M=MES999.S,k0=M.k,h=hemi.intensity,d=dirL.intensity,o=[];
const ol=k=>{M.k=k;updatePlayerVisual(0);F();const a=F(),b=F();o.push([(a[0]+b[0])/2,(a[1]+b[1])/2])};
ol(0);ol(1);M.k=0;updatePlayerVisual(0);hemi.intensity=h/M.ky;dirL.intensity=d/M.ky;torch.intensity/=M.ky;LANT.intensity=M.lr;SIN900.U.ex.value=M.xr;F();o.push(F());hemi.intensity=h;dirL.intensity=d;M.k=k0;updatePlayerVisual(0);return o;"""
async def isik(t):  # ışıklardan en uzak yerde ölçülür
    await t.fn("let b=null,bd=0;for(let y=2;y<Z.H-2;y++)for(let x=2;x<Z.W-2;x++){if(cellAt(Z,x,y)!==0)continue;let d=99;for(const l of Z.lights)d=Math.min(d,dist(l.x,l.z,x+.5,y+.5));if(d>bd){bd=d;b=[x+.5,y+.5]}}P.x=b[0];P.z=b[1];return 1"); await t.bekle(1500)
    s, y, e = await t.fn(PAR); print('  parlaklık [ekran, halka] sönük/yanık/eski', [[round(v, 1) for v in q] for q in (s, y, e)])
    A(.74 < s[0] / e[0] < .87, f'sönükken mahzen %{100-100*s[0]/e[0]:.0f} daha karanlık'); A(y[1] > e[1] * 1.12, f'yanınca çevre eskisinden de aydınlık: {e[1]:.1f} → {y[1]:.1f}')
SAY = "PROJ.filter(p=>p.own==='p'&&p.kind==='fireball').length"
async def yaz(t, ad):
    if not OUT: return
    await t.ev('render=window.__ciz,1'); await t.bekle(700); await t.pg.screenshot(path=f'{OUT}/{M}-{ad}.png'); await t.ev('render=()=>{},1')
async def dokun(t):  # kısa basış: yazılım çizici yavaş, tuş en az bir kare görülünce kalkar
    await t.pg.evaluate("()=>new Promise(r=>{const q=requestAnimationFrame;dispatchEvent(new KeyboardEvent('keydown',{code:'Digit1',key:'1',bubbles:true}));let n=0;const f=()=>++n>1?(dispatchEvent(new KeyboardEvent('keyup',{code:'Digit1',key:'1',bubbles:true})),r()):q(f);q(f)})")
async def kur(t):
    await t.kat(3)
    for _ in range(120):  # yükleme kartı kalkmadan oyun akmaz
        if await t.ev("(()=>{const k=document.querySelector('#kmWellLoad297');return (!k||k.hidden)&&LANT.intensity>.5})()"): break
        await t.bekle(250)
    await t.temiz()
    await t.fn("P.lvl=20;calcStats();P.hp=ST.maxHp;P.mp=ST.maxMp;for(const e of Z.enemies)e.dead||(e.rig&&(e.rig.root.visible=false),e.dead=true);Z.enemies.length=0;window.__at=0;const o=spawnProj;spawnProj=function(p){if(p&&p.kind==='fireball')window.__at++;return o.apply(this,arguments)};window.__ses=0;const n=nz;nz=function(){window.__ses++;return n.apply(this,arguments)};return 1")
async def f(t):
    await kur(t); at = lambda: t.ev('window.__at')
    if M in ('cadi', 'kapali'):
        await t.fn("P.load[1]='c_atestopu';return 1"); await t.bekle(500)
        await yaz(t, 'karanlik')
        await dokun(t); await t.bekle(700)
        if M == 'kapali':
            A(await at() == 1 and not await t.ev("P.buff.mesale>0"), 'kapalıyken dokunuş eskisi gibi atar'); return
        A(await at() == 0 and await t.ev("P.buff.mesale>20"), 'tek dokunuş atmaz, meşaleyi yakar'); A(await t.ev('window.__ses>=6'), 'kibrit sesi çaldı')
        await t.bekle(900); await yaz(t, 'yanan')
        for _ in range(4):
            await dokun(t); await t.bekle(150)
        A(await at() == 0, 'art arda basmak atış yapmaz')
        m0 = await t.ev('P.mp'); await t.pg.keyboard.down('Digit1'); await t.bekle(1500); await yaz(t, 'sarj'); c = await t.ev('CHG10.c'); await t.pg.keyboard.up('Digit1'); await t.bekle(900)
        A(await at() >= 1 and c >= .9, f'basılı tutup bırakınca atar (şarj {c:.2f})'); n = await at()
        await t.pg.mouse.move(700, 200); await t.pg.mouse.down(button='right'); await t.bekle(700); await t.pg.mouse.up(button='right'); await t.bekle(900); A(await at() > n, 'sağ tık da şarj eder')
        await t.fn("P.buff.mesale=.1;return 1"); await t.bekle(1800); A(await t.ev("!P.buff.mesale&&!MES999.S.f.visible&&MES999.S.k<.1"), 'süre bitince alev söner, ışık çekilir')
        L = await t.ev("LANT.intensity"); await t.bekle(1500); A(abs(await t.ev("LANT.intensity") - L) < .05, 'fener şiddeti birikmiyor'); await isik(t)
    elif M == 'dokunma':
        await t.fn("P.load[1]='c_atestopu';return 1"); await t.bekle(600); b = await t.ev("(()=>{const r=document.querySelector('#s1').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()")
        cd = await t.pg.context.new_cdp_session(t.pg); yer = lambda x, y: [{'x': x, 'y': y, 'id': 1}]
        async def bas(ms, dx=0, dy=0):
            await cd.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': yer(*b)}); await t.bekle(ms)
            if dx or dy: await cd.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': yer(b[0] + dx, b[1] + dy)}); await t.bekle(120)
            await cd.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); await t.bekle(900)
        await bas(80); A(await at() == 0 and await t.ev("P.buff.mesale>20"), 'telefonda dokunuş meşaleyi yakar'); await yaz(t, 'yanan')
        await bas(1300); A(await at() >= 1, 'telefonda basılı tutup bırakınca atar'); n = await at()
        await bas(700, -50, 0); A(await at() > n and await t.ev("!CHG10.on&&!AIMO.grab"), 'nişan alarak bırakınca atar'); print('  yön', await t.ev('P.face'))
    else:
        i = await t.fn("P.load[1]='s_nara';P.cds={};return 1"); await t.bekle(500); await yaz(t, 'karanlik')
        await t.pg.keyboard.down('Digit1'); await t.bekle(120); await t.pg.keyboard.up('Digit1'); await t.bekle(2600); await yaz(t, 'yanan')
        A(await t.ev("P.buff.nara>0&&MES999.yanan()"), 'Köz Öfkesi yanan kılıcı meşale yaptı')
        await t.fn("P.buff.nara=.05;return 1"); await t.bekle(600); A(await t.ev("!(P.buff.nara>0)&&MES999.yanan()"), 'güç bitince kılıç meşale kalır')
        await t.fn("P.buff.mesale=.05;return 1"); await t.bekle(2000); A(await t.ev("MES999.S.k<.1"), 'öfke bitince ışık çekilir'); await isik(t)
async def g(t):
    global A
    A = t.ok; await f(t)
kos(g, cls='sovalye' if M == 'sovalye' else 'cadi', w=851 if MOB else 1000, h=393 if MOB else 560, q='?c999=0' if M == 'kapali' else '', mob=MOB, raf=33)
