#!/usr/bin/env python3
"""1083 · Soğuk gece: varsayılan kapalı; açılınca gölge laciverte iner, ateş dibi sıcak kalır; kapanınca eski renk aynen döner; zindana sızmaz.
Kullanım: python3 tools/tests/gece1083_web.py [ÇIKTI_KLASÖRÜ]"""
import sys,os,io,functools,http.server,threading
from playwright.sync_api import sync_playwright
from PIL import Image,ImageStat
KOK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');OUT=sys.argv[1] if len(sys.argv)>1 else None;hata=[]
def ok(ad,v,ek=''):
    print('✔' if v else '✘',ad,ek,flush=True)
    if not v:hata.append(ad)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    c=b.new_context(viewport={'width':900,'height':500},service_workers='block');c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1083' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr',wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    YUK="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");pg.wait_for_timeout(3000)
    pg.add_style_tag(content='#hud,.lbl{visibility:hidden!important}')# ölçüm kutusuna beceri çubuğu girmesin
    def otur():# fenerler ve sis oyun saatiyle yerine oturur: yavaş makinede duvar saati yetmez
        t=ev('CEHRE678.S.t');pg.wait_for_function(f"()=>__ev('CEHRE678.S.t')>{t}+3",timeout=120000)
    def renk(ad):
        """ışıksız kenar şeridi ve kahramanın dibi: ortalama kırmızı − mavi"""
        im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB')
        if OUT:os.makedirs(OUT,exist_ok=True);im.save(f'{OUT}/{ad}.png')
        def fark(q):r,_,b=ImageStat.Stat(im.crop(q)).mean;return round(r-b,1)
        return fark((250,400,420,440)),fark((400,255,500,300))
    D="JSON.stringify([CEHRE678.PR.kasaba,CEHRE678.PR.kasaba.T,CEHRE678.D[95]])"
    d0,r0=ev(D),renk('sicak');ok('varsayılan kapalı',d0.endswith(',0]') and ev('GECE1083.ac')is False,r0)
    say=ev("(()=>{const d=document.createElement('div');d.id='t1083';d.innerHTML=setHTML();document.body.appendChild(d);const n=d.querySelectorAll('[data-gece1083]').length;if(n)d.querySelector('[data-gece1083]').click();const a=d.querySelector('[data-gece1083]');const y=a&&a.textContent;d.remove();return JSON.stringify([n,SET.gece1083,y])})()")
    ok('ayar düğmesi açar',say=='[1,1,"Soğuk gece"]',say)
    otur();r1=renk('soguk')
    ok('gölge soğudu',r1[0]<-4 and r1[0]<r0[0]-15,[r0[0],r1[0]]);ok('ateş dibi sıcak kaldı',r1[1]>12,[r0[1],r1[1]])
    ev("SET.gece1083=0;1");otur();r2=renk('geri');ok('kapanınca eski renk döndü',ev(D)==d0 and abs(r2[0]-r0[0])<6,[r0[0],r2[0]])
    ev("SET.gece1083=1;enterFloor(2,7);1");pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'\")&&"+YUK,timeout=240000);pg.wait_for_timeout(1500);ok('zindana sızmaz',ev('CEHRE678.D[95]')==0)
    ok('hata yok',not js and ev('GECE1083.err') is None and ev('CEHRE678.S.err') is None,js[:3]);b.close()
print('gece1083:','SORUN '+', '.join(hata) if hata else 'temiz');sys.exit(1 if hata else 0)
