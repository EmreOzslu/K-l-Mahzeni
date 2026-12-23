"""Offline Chromium smoke test against the generated game (KM_CHROME=...)."""
from ad710_ortak import kos
import sys

async def check(t):
    p=t.pg
    p.set_default_timeout(30000)
    async def loaded():
        await p.wait_for_function("()=>!document.querySelector('#kmWellLoad297:not([hidden])')", timeout=120000)
        await t.temiz()
    await loaded()
    # Intro starts offshore. Use the normal town return point for the map test.
    await t.ev("skip27(),end27(),switchZone(TOWN,{x:30,z:32.8}),drawMap(),1")
    result=await t.fn("""const z=Z,x=P.x,y=P.z;try{
      P.x=1.5;P.z=5.5;
      Z={W:14,H:11,grid:new Uint8Array(154),seen:new Uint8Array(154).fill(1),enemies:[{x:6.5,z:5.5}]};
      const g={x:12.5,z:5.5},a=KASIF782.search(g,false),b=KASIF782.search(g,true);
      for(let k=7;k<154;k+=14)Z.seen[k]=0;
      const c=KASIF782.search(g,false);
      return [a.length===11,b.length>0&&b.every(p=>Math.hypot(p.x-6.5,p.z-5.5)>3),!c.length]
    }finally{Z=z;P.x=x;P.z=y}""")
    t.ok(all(result),'düz yol, tehdit çevresi, sis duvarı '+str(result))
    await t.temiz()
    print(await t.ev("[MODE,PANEL,Z.kind,Z.W,Z.H,P.x,P.z,document.querySelector('#mm').getBoundingClientRect().toJSON()]"))
    await t.ev("CLK.kind=null,1")
    await p.locator('#mm').tap()
    t.ok(await t.ev("MAP114.on&&!CLK.kind"),'tek dokunuş yürütmeden haritayı açtı')
    if not await t.ev('MAP114.on'): return
    async def shot(name):
        await p.wait_for_timeout(300)
        await p.screenshot(path='/tmp/kasif782-'+name+'.png')
        r=await p.evaluate("""()=>[...document.querySelectorAll('.atlas782, .atlas782 canvas,.atlas782 button')].filter(b=>b.offsetWidth&&!b.closest('nav')).map(b=>{const r=b.getBoundingClientRect();return [b.tagName+b.textContent.slice(0,10),r.x,r.y,r.width,r.height]}).filter(([n,x,y,w,h])=>x<0||y<0||x+w>innerWidth+1||y+h>innerHeight+1||h<43)""")
        t.ok(not r,'ekran ve dokunma alanı '+name+' '+str(r[:2]))
    await shot('town')
    print(await t.ev("KASIF782.points.map(p=>p.n).slice(0,10)"))
    await p.locator('.tools782 button').first.tap()
    t.ok(await t.ev('MAP114.s>MAP114.cv.width/Math.max(Z.W,Z.H)*1.5'),'yakınlaştırma')
    await p.locator('.tools782 button').nth(1).tap()
    await p.locator('.atlas782 canvas').tap()
    t.ok(await t.ev('KASIF782.book.pins.length===1'),'kasaba işareti')
    await p.locator('[data-m114=x]').tap()
    await t.kat(2)
    await loaded()
    await t.ev('drawMap(),mapOpen114(),1')
    await p.locator('.side782 nav button').first.tap()
    print(await t.ev('[Z.kind,Z.floor,KASIF782.path.length,KASIF782.points.map(p=>p.n),P.x,P.z]'))
    t.ok(await t.ev('KASIF782.book.pins.length===0'),'işaretler katlar arasında taşınmaz')
    await shot('floor')
    t.ok(await t.ev('KASIF782.path.length>0&&KASIF782.path.every(p=>Z.seen[Math.floor(p.z)*Z.W+Math.floor(p.x)])'),'rota sisin dışına çıkmaz')
    if await t.ev('KASIF782.path.length>0'):
        await p.locator('.go782').tap()
        t.ok(await t.ev('!MAP114.on&&CLK.kind==="move"&&CLK.path===KASIF782.active'),'gerçek yürüyüş')
        t.ok(await t.ev("LOW||!!scene.getObjectByName('iz782')?.visible"),'üç boyutlu rota')
        for _ in range(50):
            await t.bekle(150)
            if await t.ev('KASIF782.book.trail.length>1'): break
        print(await t.ev('[P.x,P.z,CLK.pi,CLK.kind,KASIF782.book.trail.length]'))
        t.ok(await t.ev('KASIF782.book.trail.length>1'),'ayak izi')
        await t.ev('KASIF782.stop(),mapOpen114(),1')
        t.ok(await t.ev("!scene.getObjectByName('iz782')?.visible"),'rota temizliği')
    await p.locator('.tools782 button').nth(2).tap()
    t.ok(await p.locator('.tools782 button').nth(2).get_attribute('aria-pressed')=='true','iz tekrarı')
    t.ok(await p.locator('.scroll782 article section').count()>=4,'sefer defteri ve kat nişanları')
    for w,h in [(568,320),(1024,768),(1366,768)]:
        await p.set_viewport_size(dict(width=w,height=h))
        await shot(str(w))
    await p.keyboard.press('Escape')
    t.ok(await t.ev('!MAP114.on'),'Escape')

kos(check,cls=sys.argv[1] if len(sys.argv)>1 else 'sovalye',mob=True,w=844,h=390,raf=33)
