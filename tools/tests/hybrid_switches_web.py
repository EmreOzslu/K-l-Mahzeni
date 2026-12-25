#!/usr/bin/env python3
"""Six live feature gates in the emitted game, no account/network writes.
KM_CHROMIUM=/path/chrome python3 tools/tests/hybrid_switches_web.py [old_checkout]
"""
from pathlib import Path
import functools, http.server, os, sys, threading
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[2]
Q="""[HALK1090.AK, ORTU1091.AK, DIL1093.AK, DEFTER1090.AK,
acik1091(), IPL1093.AK, !GORSEL744.yol('assets/ic12/sk1.webp').includes('baski1090')]"""
NUM=['c1090=0','c1091=0','c1093=0']
NAMED=['c1090evrak=0','c1091anit=0','c1093ip=0']
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
    def copyfile(self,*a):
        try: super().copyfile(*a)
        except (BrokenPipeError,ConnectionResetError): pass
def run(b,root,cases,mobile):
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=root)) as srv:
        threading.Thread(target=srv.serve_forever,daemon=True).start()
        url=f'http://127.0.0.1:{srv.server_port}/'
        for qs,expected in cases:
            ctx=b.new_context(viewport={'width':640,'height':360},is_mobile=mobile,has_touch=mobile,service_workers='block')
            ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
            ctx.route_web_socket('**/*',lambda _:None)
            pg=ctx.new_page();errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
            pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));")
            pg.goto(url+'index.html?'+qs,wait_until='domcontentloaded',timeout=180000)
            pg.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
            got=pg.evaluate('q=>__ev(q)',Q)
            assert got==expected,(qs,got,expected)
            assert not errors,errors
            print('mobile' if mobile else 'desktop',qs or 'default',got,flush=True)
            ctx.close()
def cases():
    all_on=[True]*7
    out=[('',all_on)]
    for i,key in enumerate(NUM+NAMED):
        a=all_on.copy();a[i]=False
        out.append((key,a))
    out.append(('&'.join(NUM+NAMED),[False]*6+[True]))  # 7: simgeler hep renkli asıl
    out.append(('c1090evrak=00&c1091anit=01&c1093ip=0x',[True]*7))
    return out
with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ.get('KM_CHROMIUM'),args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
    if len(sys.argv)>1:run(b,Path(sys.argv[1]),[('&'.join(NUM),[False]*7)],False)
    run(b,ROOT,cases(),False)
    run(b,ROOT,[cases()[0],cases()[1],cases()[4],cases()[7]],True)
