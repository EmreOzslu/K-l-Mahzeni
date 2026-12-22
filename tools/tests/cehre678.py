#!/usr/bin/env python3
"""678 Çehre: gerçek oyunda on parçanın durumu + ekran görüntüsü.
Kullanım: cehre678.py kasaba|KAT [sovalye|cadi] [çıktı ön eki] [ek adres, ör. &c678=0]"""
import functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
yer=sys.argv[1] if len(sys.argv)>1 else '6';cls=sys.argv[2] if len(sys.argv)>2 else 'sovalye';OUT=sys.argv[3] if len(sys.argv)>3 else '';EK=sys.argv[4] if len(sys.argv)>4 else ''
KOK=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));hata=[];acik='c678=0' not in EK
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def ok(ad,v,ek=''):
    print('✔' if v else '✘',yer,ad,ek,flush=True)
    if not v: hata.append(ad)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block')
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];gl=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]))
    pg.on('console',lambda m:gl.append(m.text[:900]) if ('WebGLProgram' in m.text or 'c678' in m.text) else None)
    pg.add_init_script("try{localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3')}catch(e){}")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+EK);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};1");ev(f"startGame(newPlayer('{cls}','QA',0),false);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+W,timeout=60000)
    ev("FGOV.grace=Infinity;P.lvl=25;calcStats();P.hp=ST.maxHp;ON.add('die',()=>true,9999,'qa');1")
    def bek(s,sn=40):
        try: pg.wait_for_function("s=>window.__ev(s)",arg=s,timeout=sn*1000);return True
        except Exception: return False
    if yer!='kasaba':
        ev(f"P.atl7={{}};for(let i=0;i<20;i++)P.atl7[i]='katedral';enterFloor({yer},55);1")
        pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={yer}&&Z.enemies.length>5\")&&"+W,timeout=60000)
    if acik:
        ok('bölge kuruldu',bek("CEHRE678.S.pr&&CEHRE678.S.z===Z&&CEHRE678.S.t>.7"),str(ev("CEHRE678.S.pr&&Object.keys(CEHRE678.PR).find(k=>CEHRE678.PR[k]===CEHRE678.S.pr)")))
        ok('duvar, zemin ve beden malzemeleri kapsamda',ev("CEHRE678.S.n")==5,str(ev("CEHRE678.S.n")));ok('hava açık',ev("CEHRE678.S.hava.visible"))
        ok('CSS süzgeci kapalı',ev("renderer.domElement.style.filter")=='')
    else: pg.wait_for_timeout(5000)
    if OUT: pg.screenshot(path=f'{OUT}_{yer}a.png')
    if yer!='kasaba':
        ev("""(()=>{const R0=Z.rooms&&Z.rooms[Math.min(2,Z.rooms.length-1)],q=R0&&randIn(Z,R0);if(q){P.x=q.x;P.z=q.z}Z.enemies.filter(e=>!e.dead&&!e.boss).slice(0,7).forEach((e,i)=>{const p=freeSpot(Z,P.x+Math.cos(i*.9)*3,P.z+Math.sin(i*.9)*3);e.x=p.x;e.z=p.z;if(i)e.max=e.hp=1e6;if(i==1)e.rar=2});return 1})()""")
        pg.wait_for_timeout(1500)
        if OUT: pg.screenshot(path=f'{OUT}_{yer}b.png')
        if acik:
            ok('fener yansıması ve tehdit silueti besleniyor',bek("CEHRE678.S.lit.some(q=>q.l&&q.w>.3)&&CEHRE678.S.el.length>0",10))
            ev("(()=>{const e=Z.enemies.find(e=>!e.dead&&!e.boss&&Math.hypot(e.x-P.x,e.z-P.z)<9);killEnemy(e);return 1})()");ok('ölüm yerde ışık halkası bırakıyor',ev("CEHRE678.S.imp.some(i=>i.p>0&&i.a<i.l)"))
        ev("P.mp=1e4;useSkill(0);1");pg.wait_for_timeout(300)
        if OUT: pg.screenshot(path=f'{OUT}_{yer}c.png')
        pg.wait_for_timeout(1500)
    if acik: ok('çalışma hatası yok',ev("CEHRE678.S.err")is None,str(ev("CEHRE678.S.err")))
    ok('gölgelendirici ve JS hatası yok',not js and not gl,str((js+gl)[:2]))
    print(yer,'çizim',ev("renderer.info.render.calls"),'katman',ev("CEHRE678.S.g&&CEHRE678.S.g.children.map(o=>o.count).join()"),flush=True);b.close()
print('cehre678:',yer,'SORUN '+', '.join(hata) if hata else 'temiz');sys.exit(1 if hata else 0)
