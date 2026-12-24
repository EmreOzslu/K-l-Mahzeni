#!/usr/bin/env python3
"""Real two-context game A/B: native netSnap -> serialized local wire -> netRecv -> puppetStep.

Usage: KM_CHROMIUM=/path/chrome python tools/tests/p45_05b_net_web.py BASE_ROOT CANDIDATE_HTML
BASE_ROOT must contain the matching built game and its local assets. No live network, user account
or persistent data. The deterministic movement drill is not a real-device FPS benchmark.
"""
from functools import partial
from hashlib import sha256
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import os
import sys
import threading
from playwright.sync_api import sync_playwright

base = Path(sys.argv[1]).resolve()
candidate = Path(sys.argv[2]).resolve()
chrome = os.getenv("KM_CHROMIUM") or "/usr/bin/chromium"
INIT = """localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
localStorage.setItem('km_exp77','3');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,k21cin:false,startLoad473:false}));
Element.prototype.requestFullscreen=()=>Promise.reject('fixture');"""
CLEAN = """(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor,#soft64,#hi64').forEach(x=>x.remove());
try{modalClose()}catch(e){};BOON_OPEN=false;PANEL=null;MODE='play';P.dead=false;SET.k21cin=false;return 1;})()"""
SAVE = """JSON.stringify({p:Object.fromEntries(PERSIST.map(k=>[k,P[k]])),raw:localStorage.getItem(SAVEK)})"""

class Server(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass
    def copyfile(self, *a):
        try:
            super().copyfile(*a)
        except (BrokenPipeError, ConnectionResetError):
            pass

def run(browser, url, html, tag):
    contexts, pages, errors = [], [], []
    try:
        for name, cls, width, height, mobile in [("Host", "sovalye", 1000, 640, False), ("Guest", "cadi", 851, 393, True)]:
            ctx = browser.new_context(viewport={"width": width, "height": height}, has_touch=mobile, is_mobile=mobile, service_workers="block")
            contexts.append(ctx)
            ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith(url) else r.abort())
            ctx.route_web_socket("**/*", lambda _: None)
            page = ctx.new_page()
            pages.append(page)
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.add_init_script(INIT)
            page.route(url + "index.html?lang=tr&c754=0", lambda r: r.fulfill(body=html, content_type="text/html; charset=utf-8"))
            page.goto(url + "index.html?lang=tr&c754=0", wait_until="domcontentloaded", timeout=150000)
            page.wait_for_function("()=>!!window.__ev&&typeof document.querySelector('#bNew')?.onclick==='function'", timeout=120000)
            ev = lambda s: page.evaluate("s=>__ev(s)", s)
            ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};warm17=()=>{};warmRig17=()=>{};isit674=()=>{};renderer.compile=()=>{};render=()=>{};FGOV.grace=Infinity;SET.startLoad473=false;1")
            ev(f"startGame(newPlayer('{cls}','Net AB {name}',0),false);1")
            page.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P.rig\")", timeout=120000)
            ev("FGOV.grace=Infinity;P.lvl=12;calcStats();SET.k21cin=false;K21.go=1;HAZIR297.kur(null);loop=()=>{};1")
            ev(CLEAN)
            ishost = name == "Host"
            ev(f"""window.q7=[];sendP=(peer,m)=>q7.push(typeof m==='string'?m:JSON.stringify(m));
              NET.on=true;NET.host={str(ishost).lower()};NET.pid={0 if ishost else 1};NET.room='QAAA';NET.code='QAAA1';
              NET.peers=[];NET.remote={{}};window.peer7={{mq:1,open:true,pid:{1 if ishost else 0},cid:'qaGuest'}};1""")
            print(tag, name, "native entry ready", flush=True)

        host, guest = pages
        def ev(page, code):
            return page.evaluate("s=>__ev(s)", code)
        def ready(page):
            page.wait_for_function("()=>__ev(\"Z.kind==='dungeon'&&Z.floor===2\")", timeout=120000)
            page.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}", timeout=120000)
            ev(page,CLEAN)
        ev(host, "NET.peers=[];NET.lock=1;enterFloor(2,4242);NET.lock=0;1")
        ready(host)
        ev(guest, "NET.peers=[peer7];1")
        ev(host, "NET.peers=[peer7];onPeerOpen(peer7);1")
        for payload in ev(host,"q7.splice(0)"):
            ev(guest,"netRecv(peer7,JSON.parse("+json.dumps(payload)+"));1")
        ready(guest)
        assert ev(guest, "NET.pid===1&&!!Z.partySync764&&!Z.lord"), "native welcome/authority gate failed"
        layout = ev(host, "JSON.stringify([Z.floor,Z.seed,Z.W,Z.H,Array.from(Z.grid)])")
        assert layout == ev(guest, "JSON.stringify([Z.floor,Z.seed,Z.W,Z.H,Array.from(Z.grid)])")
        hostids = ev(host, "Z.enemies.filter(e=>e.nid!=null&&!e.dead).map(e=>e.nid)")
        guestids = ev(guest, "Z.enemies.filter(e=>e.nid!=null&&!e.dead).map(e=>e.nid)")
        common = set(hostids) & set(guestids)
        assert len(common) >= 20, len(common)
        # Both actual scene populations use the common zone IDs, not fabricated
        # enemy instances. Fix a small motion drill and deterministic time.
        ids = json.dumps(sorted(common))
        ev(host, f"""window.netIds7=new Set({ids});window.netNow7=10000;
          Object.defineProperty(performance,'now',{{value:()=>netNow7,configurable:true}});
          window.netOrigin7=[P.x,P.z];q7.length=0;
          for(const e of Z.enemies)if(netIds7.has(e.nid)){{e.dead=0;e.hp=e.max;e.act=null;e.aggro=true;}}
          1""")
        ev(guest, f"""window.netIds7=new Set({ids});window.netNow7=10000;
          Object.defineProperty(performance,'now',{{value:()=>netNow7,configurable:true}});NET.es18=null;
          for(const e of Z.enemies)if(netIds7.has(e.nid)){{e.dead=0;e.hp=e.max;e.act=null;e.aggro=true;e.nb18=[];e.miss=0;}}
          1""")
        wire, state = [], []
        for t in range(96):
            payloads = ev(host, f"""(()=>{{let ti={t};netNow7=10000+ti*50;const before={SAVE};
              for(const e of Z.enemies)if(netIds7.has(e.nid)){{const j=e.nid;
                e.x=netOrigin7[0]+((j%8)-4)*.7+ti*.015;e.z=netOrigin7[1]+((j%9)-4)*.72-ti*.01;e.face=(j*.19+ti*.02)%6.28;
                e.hp=e.max*(1-Math.min(.45,ti*.003));e.act=ti%12<6?'swing':null;e.actDur=.6;
              }}
              netSnap();if(before!=={SAVE})throw Error('host snapshot changed persisted data');return q7.splice(0).filter(s=>JSON.parse(s).k==='es');
            }})()""")
            assert len(payloads) == 1, (t,len(payloads))
            msg = json.loads(payloads[0])
            # ALL common entries must be sent in the native host snapshot.
            assert common <= {r[0] for r in msg["e"]}, (t,len(msg["e"]),len(common))
            wire.append(payloads[0])
            # Receiver time is deterministic, including the existing adaptive
            # playback clock; exercise the actual full netRecv wrapper chain.
            out = ev(guest, f"""(()=>{{netNow7=10013+{t}*50;const before={SAVE};netRecv(peer7,JSON.parse({json.dumps(payloads[0])}));
              const a=[];for(const e of Z.enemies)if(netIds7.has(e.nid)){{const sp=puppetStep(e,1/60);a.push([e.nid,e.hp/e.max,e.nx,e.nz,e.nf,e.dead,e.miss,e.act,e.actT,e.x,e.z,e.face,sp,e.nb18]);}}
              if(before!=={SAVE})throw Error('guest snapshot changed persisted data');return JSON.stringify(a);
            }})()""")
            assert all(len(r[-1]) >= 1 for r in json.loads(out)), t
            state.append(out)
        assert not errors,errors
        trace = {"layout":layout,"ids":sorted(common),"wire":wire,"state":state}
        print(tag,"native snapshots",len(wire),"common enemies",len(common),"wire/state checksum",sha256(json.dumps(trace,separators=(",",":")).encode()).hexdigest(),flush=True)
        return trace
    finally:
        for context in contexts:
            context.close()

with ThreadingHTTPServer(("127.0.0.1",0), partial(Server,directory=base)) as server, sync_playwright() as p:
    server.handle_error=lambda *a:None
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f"http://127.0.0.1:{server.server_port}/"
    with p.chromium.launch(executable_path=chrome,args=["--no-sandbox","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        a=run(browser,url,(base/"index.html").read_text(),"base")
        b=run(browser,url,candidate.read_text(),"candidate")
    # Compare the entire 96-packet byte trace and per-tick native enemy state,
    # not just a digest or final result.
    for k in ("layout","ids","wire","state"):
        assert a[k]==b[k], f"native A/B mismatch: {k}"
    print(f"PASS exact 96 native packet/state steps, {len(a['ids'])} common enemies, no persisted-state change, no external requests.")
