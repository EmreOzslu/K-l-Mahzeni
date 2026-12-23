#!/usr/bin/env python3
"""996 + 997 · ana menü vitrini ve iniş paneli, gerçek fareyle.
python3 tools/tests/ad996.py menu|dusuk|inis|kapali [GENİŞLİK YÜKSEKLİK MOBİL] [GÖRÜNTÜ_KLASÖRÜ]   Çıkış 1: hata."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ad710_ortak import kos
M = sys.argv[1]; W, H, MOB = (int(sys.argv[2]), int(sys.argv[3]), sys.argv[4] == '1') if len(sys.argv) > 4 else (1366, 768, False)
OUT = sys.argv[5] if len(sys.argv) > 5 else ''; A = None
KAYIT = """P.lvl=14;P.maxFloor=17;P.name='Vael';save();const d=JSON.parse(localStorage.getItem(SAVEK)),L=[['Vael','sovalye',14,17,5],['Ilyra','cadi',22,31,3],['Korven','sovalye',9,8,26],['Maren','cadi',5,4,80],['Eski Demir','sovalye',38,50,300],['Sis','cadi',2,1,0]];
L.forEach((a,i)=>{const e=Object.assign({},d,{name:a[0],cls:a[1],lvl:a[2],maxFloor:a[3],_t:Date.now()-a[4]*36e5});if(a[1]!==d.cls){delete e.load;e.eq={}}localStorage.setItem(slotKey(i),JSON.stringify(e))});P.dead=true;MODE='title';save=()=>{};setSlot(0);showTitle(true);return 1"""
async def yaz(t, ad):
    if OUT: await t.pg.screenshot(path=f'{OUT}/{M}-{W}-{ad}.png')
async def kahraman(t, cls):
    for _ in range(70):
        if await t.ev(f"!!(MENU698.S.kh&&MENU698.S.cls==='{cls}')"): break
        await t.bekle(300)
    await t.ev("MENU698.S.t=Math.max(30,MENU698.S.t),MENU698.S.gir=0,1"); await t.bekle(900)
async def f(t):
    for _ in range(100):
        if not await t.ev("typeof AKICI754!=='undefined'&&!!AKICI754.S.on"): break
        await t.bekle(250)
    await t.temiz()
    if M in ('menu', 'dusuk'):
        await t.fn(KAYIT); await t.bekle(2000)
        ad = await t.ev("[...document.querySelectorAll('.v9k b')].map(e=>e.textContent).join()")
        A(ad == 'Sis,Ilyra,Vael,Korven', 'son oynanan dört kahraman sırayla, adlar çevrilmemiş: ' + ad)
        tas = await t.ev("(()=>{const q=[...document.querySelectorAll('.v996 button,.fr5l,#fr5acc')].map(e=>[e.className||e.id,e.getBoundingClientRect()]),r=[];for(const [n,a] of q)if(a.left<0||a.top<0||a.right>innerWidth||a.bottom>innerHeight)r.push('dışarıda '+n);for(let i=0;i<q.length;i++)for(let j=i+1;j<q.length;j++){const a=q[i][1],b=q[j][1];if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2)r.push(q[i][0]+' × '+q[j][0]);}for(const e of document.querySelectorAll('.v996 button'))if(e.getBoundingClientRect().height<43.5)r.push('alçak '+e.textContent+e.getBoundingClientRect().height);return r.join('; ')})()")
        A(not tas, 'menüde taşma, çakışma, küçük düğme yok ' + tas)
        if M == 'dusuk':
            A(await t.ev("!MENU698.S.r&&!document.querySelector('#startO').classList.contains('m698')&&parseFloat(getComputedStyle(document.querySelector('.fr5w'),'::before').width)>80"), 'canlı sahne kapalıyken (düşük kalite yolu) kahraman resmi'); await yaz(t, 'ana'); return
        await kahraman(t, 'sovalye'); await yaz(t, 'ana')
        A(await t.ev("Math.cos(MENU698.S.kh.rotation.y)>.9"), 'kahramanın yüzü ekrana dönük')
        await t.pg.click('[data-v996="1"]'); await kahraman(t, 'cadi')
        A(await t.ev("SLOT===1&&document.querySelector('#bCont b').textContent==='Ilyra'&&document.querySelector('.v9k.on').dataset.v996==='1'"), 'karta basınca kahraman ve Devam et değişti')
        await t.pg.click('.v9a'); await t.bekle(700); A(await t.ev("document.querySelectorAll('.v9k').length===6"), '+ kadronun kalanını açtı'); await yaz(t, 'acik')
        x = await t.ev("(()=>{const a=document.querySelector('.fr5l').getBoundingClientRect(),b=document.querySelector('.v996').getBoundingClientRect();return (a.right+b.left)/2})()"); y = H * .7; m = t.pg.mouse
        await m.move(x, y); await m.down()
        for i in range(1, 7): await m.move(x + i * W * .02, y)
        a = await t.ev("MENU698.S.dn"); await t.bekle(400); await yaz(t, 'cevrik'); await m.up(); A(a > .3, f'sürükleyince döndü {a:.2f}')
        await t.ev("MENU698.S.dv=0,MENU698.S.bek=9,1")
        for _ in range(40):
            if abs(await t.ev("MENU698.S.dn")) < .15: break
            await t.bekle(400)
        A(abs(await t.ev("MENU698.S.dn")) < .15 and not await t.ev("MENU698.S.tut"), 'bırakınca yüzünü döndü')
        await t.pg.click('.v9k.on')
        for _ in range(60):
            if await t.ev("MODE!=='title'"): break
            await t.bekle(400)
        A(await t.ev("MODE!=='title'&&P.name==='Ilyra'"), 'sahnedeki karta basınca oyun o kahramanla sürdü'); A(not await t.ev("MENU698.S.err"), 'sahne hatasız')
    if M == 'inis':
        await t.fn("P.lvl=14;P.tiersOpen=3;P.ckpt=P.ckpt||{};P.ckpt[0]=27;P.maxFloor=27;P.kis499={12:1};P.hp=1e9;calcStats();openNpc('wp');return 1"); await t.bekle(1500)
        A(await t.ev("document.querySelector('#panel').classList.contains('inis997')&&INIS997.S.err===0&&INIS997.U.f===25"), 'panel kuruldu, en derin durak seçili'); await yaz(t, 'inis')
        A(await t.ev("!!document.querySelector('.q4es [data-wp=\"12\"]')&&!!document.querySelector('.q4es #kod499')"), 'kestirme ve kat kodu yerinde')
        for k in ('zo', 'oz', 'sr', 'in'):
            await t.pg.click(f'[data-t997="{k}"]'); await t.bekle(500); await yaz(t, k)
            A(await t.ev(f"INIS997.U.sek==='{k}'&&document.querySelector('.q4ic0').textContent.trim().length>20&&document.querySelector('.q4ic0').scrollWidth<=document.querySelector('.q4ic0').clientWidth+1"), 'sekme ' + k)
        await t.pg.click('[data-w626-f="10"]'); await t.bekle(900); A(await t.ev("INIS997.U.f===10&&/10/.test(document.querySelector('.q4git b').textContent)"), 'pencereye basınca durak değişti')
        A(await t.ev("[...document.querySelectorAll('.q4st.q4ki')].every(b=>b.disabled)&&document.querySelectorAll('.q4st.q4ki').length===5"), 'açılmamış duraklar kilitli')
        await t.pg.click('[data-w626-f="25"]'); await t.bekle(900); await t.pg.click('[data-w626-go]')
        for _ in range(100):
            if await t.ev("Z.floor===25"): break
            await t.bekle(400)
        A(await t.ev("Z.floor===25"), 'patron katına tek basışta inildi')
    if M == 'kapali':
        await t.fn("P.lvl=14;P.tiersOpen=3;P.ckpt[0]=27;P.maxFloor=27;calcStats();openNpc('wp');return 1"); await t.bekle(1200)
        A(await t.ev("!document.querySelector('.k997')&&!!document.querySelector('#panel.well626 .w626')&&!!document.querySelector('.k765as')"), '?c997=0 eski iniş yerleşimi')
        await t.fn("closePanel();" + KAYIT); await t.bekle(800); A(await t.ev("!document.querySelector('.v996')"), '?c996=0 vitrin yok')
async def g(t):
    global A
    A = t.ok
    await f(t)
kos(g, 'sovalye', W, H, {'dusuk': '?c698=0', 'kapali': '?c996=0&c997=0'}.get(M, '?q=high'), mob=MOB, raf=60)
