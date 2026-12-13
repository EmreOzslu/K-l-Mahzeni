#!/usr/bin/env python3
"""Compare Android camera/HUD against a pre-change HTML bundle (localhost only)."""
import argparse
import functools
import http.server
import math
import os
from pathlib import Path
import threading
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
PHONES = ((568, 280), (667, 300), (851, 393), (1024, 600))
ANDROID = "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36"
IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"
BOXES = ["s0", "s1", "s2", "s3", "s4", "sR", "sT", "ctx", "bSet", "mmw"]


class Local(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def copyfile(self, source, sink):
        try:
            super().copyfile(source, sink)
        except (BrokenPipeError, ConnectionResetError):
            pass


def measure(browser, server, page_html, ua, sizes):
    mobile = bool(ua)
    initial = sizes[0]
    ctx = browser.new_context(viewport={"width": initial[0], "height": initial[1]},
                              is_mobile=mobile, has_touch=mobile, user_agent=ua,
                              service_workers="block")
    origin = f"http://127.0.0.1:{server.server_port}"

    def route_http(route):
        parts = urlsplit(route.request.url)
        if (parts.scheme, parts.hostname, parts.port) != ("http", "127.0.0.1", server.server_port):
            route.abort()
        elif parts.path == "/":
            route.fulfill(content_type="text/html; charset=utf-8", body=page_html)
        else:
            route.continue_()

    ctx.route("**/*", route_http)
    ctx.route_web_socket("**/*", lambda sock: sock.close())
    pg = ctx.new_page()
    pg.set_default_timeout(20000)
    errs = []
    pg.on("pageerror", lambda err: errs.append(getattr(err,'stack',str(err))))
    pg.add_init_script("""localStorage.setItem('km2set', JSON.stringify({q:'low',sound:false}));
      localStorage.setItem('km_s1_seen','1'); localStorage.setItem('km_ver_seen','qa');""")
    pg.goto(f"{origin}/?lang=tr", wait_until="domcontentloaded")
    pg.wait_for_function("() => typeof window.androidTest296 === 'function' && window.__km?.Z?.kind==='town'",
                         polling=100).dispose()
    pg.evaluate("""() => androidTest296(`
       loop=()=>{};
       for(const a of document.querySelectorAll('#kmnew,#s1intro,#dly5'))a.remove();
       P=newPlayer(Object.keys(CLASSES)[0],'Yayın Botu',0);P.x=30;P.z=32.8;Z=TOWN;MODE='play';
       IN27.on=false;REH96.on=false;K21.desc=null;
       $('#hud').classList.remove('hide');
       document.querySelector('#cmbfx').innerHTML='<small>KOMBO</small><b>MÜKEMMEL</b>';
       if(!$('#pd62')){const el=document.createElement('div');el.id='pd62';document.body.appendChild(el);}
       true
    `)""")
    result = []
    for width, height in sizes:
        pg.set_viewport_size({"width": width, "height": height})
        pg.wait_for_function(f"() => innerWidth==={width} && innerHeight==={height}", polling=100).dispose()
        result.append(pg.evaluate("""({ids,mobile}) => {
          document.body.classList.toggle('hud-mob',mobile);
          document.body.classList.toggle('hud-pc',!mobile);
          const pos = androidTest296(`(()=>{
            cam.zoom=1; IN27.on=false; REH96.on=false; K21.desc=null; cam.shake=cam.px=cam.pz=CLA.x=CLA.z=0;
            updateCamera(0,true);
            const h=camera.position.y,b=camera.position.z-cam.z;
            const dist=Math.hypot(h,b), pitch=Math.atan2(h,b); const state=[MODE,!!gameView03(),IN27.on,SHIP176.active!=null,REH96.on,REH96.st,document.documentElement.classList.contains('android296')];
            const lastMode=MODE;MODE='create';updateCamera(0,true);MODE=lastMode;
            const menu=Math.hypot(camera.position.y,camera.position.z-cam.z);
            return {dist,pitch,menu,state};
          })()`);
          const fonts = ['#cmbfx b','#cmbfx small','#pd62','#ctx'].map(sel=>parseFloat(getComputedStyle(document.querySelector(sel)).fontSize));
          const boxes = ids.map(id=>{
            const el=document.getElementById(id), r=el.getBoundingClientRect();
            return {x:r.left,y:r.top,w:r.width,h:r.height};
          });
          return {pos,fonts,boxes};
        }""", {"ids": BOXES,"mobile": mobile}))
    assert not errs, errs
    ctx.close()
    return result


def add_probe(path):
    html = path.read_text()
    end = html.rfind("})();")
    assert end > 0, "bundle IIFE not found"
    probe = ";window.androidTest296=(s)=>eval(s);"
    return html[:end] + probe + html[end:]


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--baseline", type=Path, required=True)
    ap.add_argument("--root", type=Path, default=ROOT)
    args = ap.parse_args()
    old, new = add_probe(args.baseline), add_probe(args.root / "index.html")
    with http.server.ThreadingHTTPServer(("127.0.0.1", 0),
                                         functools.partial(Local, directory=str(args.root))) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM"),
                                        args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader",
                                              "--disable-dev-shm-usage", "--disable-background-networking", "--disable-sync",
                                              "--disable-component-update", "--no-first-run",
                                              "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"])
            for label, ua, sizes, factor in [("Android Chrome", ANDROID, PHONES[:3], 1.18),
                                             ("Android APK", ANDROID+" KulMahzeniAndroid", PHONES[2:], 1.18),
                                             ("iPhone profile", IPHONE, PHONES[2:3], 1),
                                             ("desktop", None, ((1100, 650),), 1)]:
                before, after = (measure(browser, server, payload, ua, sizes) for payload in (old, new))
                for (w, h), a, b in zip(sizes, before, after):
                    ratio = b["pos"]["dist"] / a["pos"]["dist"]
                    assert abs(ratio - factor) < .00001, (label, w, ratio,a["pos"],b["pos"])
                    assert abs(b["pos"]["pitch"] - a["pos"]["pitch"]) < .00001, (label, w, a["pos"], b["pos"])
                    assert abs(b["pos"]["menu"] - a["pos"]["menu"]) < .00001, (label, w, a["pos"], b["pos"])
                    for i, (j, k) in enumerate(zip(a["boxes"], b["boxes"])):
                        if j["w"] > 1:
                            assert abs(k["w"] - j["w"] * (factor if i < 5 else 1)) <= .15, (label, w, BOXES[i], j, k)
                            assert abs(k["h"] - j["h"] * (factor if i < 5 else 1)) <= .15, (label, w, BOXES[i], j, k)
                    if factor > 1 and w <= 851:
                        assert all(u <= v for u,v in zip(b["fonts"],a["fonts"])), (b["fonts"],a["fonts"])
                        assert b["fonts"][0] < a["fonts"][0], (b["fonts"],a["fonts"])
                        for i,x in enumerate(b["boxes"][:7]):
                            assert x["x"] >= 0 and x["y"] >= 0 and x["x"]+x["w"] <= w and x["y"]+x["h"] <= h, (w,h,BOXES[i],x)
                            for j,y in enumerate(b["boxes"][:7][i+1:],start=i+1):
                                if min(x["w"], y["w"]) < 1: continue
                                dx=x["x"]+x["w"]/2-y["x"]-y["w"]/2
                                dy=x["y"]+x["h"]/2-y["y"]-y["h"]/2
                                assert math.hypot(dx, dy) >= (x["w"]+y["w"])/2, (w,h,BOXES[i],BOXES[j],dx,dy)
                    if factor == 1:
                        assert a["fonts"] == b["fonts"], (label,a["fonts"],b["fonts"])
                    print(label, f"{w}×{h}", f"camera {ratio:.3f}x, pitch {math.degrees(b['pos']['pitch']):.3f}°, widths",
                          [round(k["w"], 2) for k in b["boxes"]], "fonts", b["fonts"], flush=True)
            browser.close()


if __name__ == "__main__":
    main()
