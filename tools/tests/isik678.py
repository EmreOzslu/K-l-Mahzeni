#!/usr/bin/env python3
"""678 ışık: ekranda mavi baskınlık yok, ışıkla karanlık belirgin ayrık, karanlıkta ayrıntı kaybolmaz. Kullanım: isik678.py [resim ön eki] [yer,yer…]"""
import io,sys
from PIL import Image
s=open(__file__.replace('isik678','dalga3')).read();s=s[:s.index('    ev("openPanel(')].replace("'width':915,'height':422","'width':732,'height':338")
s+='''    yer=(sys.argv[2] if len(sys.argv)>2 else 'kasaba,6').split(',')
    for y in yer:
        if y!='kasaba':
            ev(f"P.atl7={{}};for(let i=0;i<60;i++)P.atl7[i]='katedral';P.lvl=25;calcStats();P.hp=ST.maxHp;enterFloor({y},55);1");pg.wait_for_function(f"()=>__ev(\\"Z?.kind==='dungeon'&&Z.floor==={y}\\")&&"+W,timeout=60000)
            ev("(()=>{for(const e of Z.enemies)e.aggro=0;const l=Z.lights.filter(l=>!blocked(l.x,l.z+1.5,.4))[0];if(l){P.x=l.x;P.z=l.z+1.5}const L=Z.enemies.filter(e=>!e.boss).slice(0,3);L.forEach((e,i)=>{const p=freeSpot(Z,P.x+2.4*Math.cos(i*2),P.z+2.4*Math.sin(i*2));e.x=p.x;e.z=p.z;e.stun=99});P.ifr=1e4;return 1})()")
        pg.wait_for_function("()=>__ev('CEHRE678.S.z===Z&&CEHRE678.S.pr&&CEHRE678.S.t>.5')",timeout=120000);pg.wait_for_timeout(2500)
        if y=='kasaba':pg.wait_for_timeout(1500);ev("(()=>{if(IN27.on)end27();return 1})()")  # 1087 ilk bakış çekimi: ölçülen yer kasabanın kendisi, sinematik değil
        pg.wait_for_timeout(5000)
        pg.add_style_tag(content='.qa678 body *{visibility:hidden!important}.qa678 [data-qa678]{visibility:visible!important}');resim(y);ev("renderer.domElement.dataset.qa678=1");pg.evaluate("document.documentElement.classList.add('qa678')")
        im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((183,84));pg.evaluate("document.documentElement.classList.remove('qa678')")
        px=[im.getpixel((a,b_)) for a in range(183) for b_ in range(84)];gor=[q for q in px if max(q)>14];Yl=sorted(.21*r+.72*g+.07*b_ for r,g,b_ in gor);n=len(Yl);mavi=sum(1 for r,g,b_ in gor if b_>r*1.12+4)/n
        o=[sum(q[i] for q in gor)/n for i in range(3)];p10,p50,p95=Yl[n//10],Yl[n//2],Yl[n*95//100];print(y,'ort',[round(v) for v in o],'mavi %.2f'%mavi,'p10/50/95',round(p10),round(p50),round(p95),J("[CEHRE678.S.err,CEHRE678.S.lit.filter(q=>q.w>.3).length,Object.keys(CEHRE678.PR).find(k=>CEHRE678.PR[k]===CEHRE678.S.pr)]"),flush=True)
        ok(y+(' kurşun, mavi değil' if y=='kasaba' else ' sıcak, mavi baskın değil'),(o[0]>=o[2]*.97 if y=='kasaba' else o[0]>o[2]*1.05) and mavi<.12);ok(y+' ışık karanlıktan ayrık',p95>p50*2);ok(y+' karanlık okunur',p50>=14)
    ok('sayfa hatası yok',not js,js[:3]);b.close()
print('SONUÇ:','temiz' if not bad else 'HATA '+', '.join(bad));sys.exit(bool(bad))'''
exec(compile(s,__file__,'exec'))
