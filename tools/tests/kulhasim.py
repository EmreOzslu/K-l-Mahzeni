#!/usr/bin/env python3
"""676 Kül Yükü + 677 Hasım: gerçek oyunda uçtan uca. Kullanım: kulhasim.py [çıktı klasörü] [kul|hasim]"""
import functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
OUT=sys.argv[1] if len(sys.argv)>1 and sys.argv[1]!='-' else None;KISIM=sys.argv[2] if len(sys.argv)>2 else '';KOK=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));threading.Thread(target=srv.serve_forever,daemon=True).start()
import time;T0=time.time();hata=[]
def ok(ad,v,ek=''):
    print('✔' if v else '✘',f'{time.time()-T0:4.0f}sn',ad,ek,flush=True)
    if not v: hata.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block')
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]))
    pg.add_init_script("try{localStorage.setItem('km2set',JSON.stringify({q:'"+('low' if KISIM=='hasim' else 'high')+"',sound:false,k21cin:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3')}catch(e){}")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};1");ev("startGame(newPlayer('sovalye','QA',0),false);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+W,timeout=60000)
    ev("FGOV.grace=Infinity;P.lvl=25;calcStats();1")
    def kat(n):
        ev(f"P.atl7={{}};for(let i=0;i<20;i++)P.atl7[i]='katedral';enterFloor({n},55);1")
        pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={n}&&Z.enemies.length>5\")&&"+W,timeout=60000)
    def bek(js_,sn=30):
        try: pg.wait_for_function("s=>window.__ev(s)",arg=js_,timeout=sn*1000);return True
        except Exception: return False
    kat(6);ev("window.__iv=setInterval(()=>{if(!P.dead&&!window.__ol)P.hp=ST.maxHp},50);1")
    if KISIM!='hasim':
        renk="(()=>{let s=0,n=0;P.rig.root.traverse(o=>{if(o.isMesh&&(o.layers.mask&1)&&o.material&&o.material.isMeshStandardMaterial){s+=o.material.color.r+o.material.color.g+o.material.color.b;n++}});return s/n})()"
        ev("P.ash522=0;1");bek("KUL676.S.n===0&&KUL676.S.mats.size===0",10);r0=ev(renk)
        if OUT: pg.screenshot(path=OUT+'/kul0.png')
        ev("P.ash522=9;1");bek("KUL676.S.n===9&&KUL676.S.mats.size>0");pg.wait_for_timeout(1500);r9=ev(renk)
        ok('beden küllendi',r9<r0*.85,f'{r0:.2f}→{r9:.2f}');ok('fener soğudu ve daraldı',ev("LANT.color.r<.95&&LANT.distance<9"))
        if OUT: pg.screenshot(path=OUT+'/kul9.png')
        ev("P.ash522=0;1");bek("KUL676.S.mats.size===0");ok('renk geri geldi',abs(ev(renk)-r0)<.03,f'{ev(renk):.2f}')
        ev("P.ash522=9;KUL676.wake(9);1");ok('Küle Uyanmış düşman var',ev("Z.enemies.filter(e=>e.kul676).length")>0,str(ev("Z.enemies.filter(e=>e.kul676).length")))
    if KISIM!='kul':
        sil=ev("JSON.stringify(P.eq.weapon)")
        def ol(kim):
            ev(f"window.__ol=1;Z.sw=1;HASIM677.S.el.fire=99;P.lastKT={kim};for(let i=0;i<6&&!P.dead;i++){{P.ifr=0;P.hp=0;playerDie()}}1");return bek("P.dead&&P.nem&&!!P.nem.h",15)
        ok('ölünce hasım doğdu',ol("{t:Z.enemies[0].t,n:Z.enemies[0].d.n}"),str(ev("JSON.stringify(P.nem)")));ok('gerçek silah duruyor',sil==ev("JSON.stringify(P.eq.weapon)"))
        def diril(n):
            ev("respawn();window.__ol=0;1");kat(n)
        diril(6);ok('hasım katta bekliyor',bek("Z.enemies.some(e=>e.h677&&e.h677.g.parent)"),str(ev("Z.enemies.find(e=>e.h677)?.name")))
        ev("(()=>{const e=Z.enemies.find(e=>e.h677);for(const o of Z.enemies)if(o!==e){o.dead=o.dead||0;o.x+=0}const q=freeSpot(Z,P.x+2,P.z+1);e.x=q.x;e.z=q.z;return 1})()")
        ok('hasım konuştu',bek("Z.enemies.some(e=>e.h677&&e.h677.said)"));pg.wait_for_timeout(900)
        if OUT: pg.screenshot(path=OUT+'/hasim.png')
        ok('elementini öğrenmiş',ev("(()=>{const e=Z.enemies.find(e=>e.h677),C={m:1,add:0};ON.emit('preHit',e,{sk:{el:'fire'}},C);return C.m})()")==.75)
        ok('kasaba konuşuyor',bool(ev("(HASIM677.lines()||[]).length===3")),str(ev("HASIM677.lines()[0]")))
        ol("(e=>({t:e.t,n:e.name}))(Z.enemies.find(e=>e.h677))");ok('ikinci ölümde büyüdü',ev("P.nem.h&&P.nem.h.k")==2,str(ev("JSON.stringify(P.nem)")))
        diril(7);ok('bir sonraki katta da peşinde',bek("Z.enemies.some(e=>e.h677&&e.h677.k===2)"),str(ev("Z.enemies.find(e=>e.h677)?.name")))
        ev("(()=>{const e=Z.enemies.find(e=>e.h677);e.hp=0;killEnemy(e);return 1})()");ok('hesap kapandı',bek("!P.nem&&P.hsm677&&P.hsm677.k===2",10))
    ok('JS hatası yok',not js,str(js[:2]));b.close()
print('kulhasim:','SORUN '+', '.join(hata) if hata else 'temiz');sys.exit(1 if hata else 0)
