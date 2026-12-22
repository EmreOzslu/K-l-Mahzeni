#!/usr/bin/env python3
"""Local structural WebGL probe. This does not measure FPS or GPU time."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

DRAW = r"""(()=> {
  const gl=renderer.getContext(), calls={}, targets={}, restore=[], ids=new Map();
  const target=()=>gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING||gl.FRAMEBUFFER_BINDING);
  let fb=target(), blend=gl.isEnabled(gl.BLEND), swaps=0;
  const hook=(o,k,fn)=>{
    if(typeof o[k]!=='function')return;
    const own=Object.getOwnPropertyDescriptor(o,k), original=o[k];
    o[k]=function(...args){fn(args);return original.apply(this,args);};
    restore.push(()=>own?Object.defineProperty(o,k,own):delete o[k]);
  };
  const draw=(o,k)=>hook(o,k,()=>{
    calls[k]=(calls[k]||0)+1;
    if(!ids.has(fb))ids.set(fb,fb===null?'screen':'offscreen'+ids.size);
    const p=targets[ids.get(fb)]||={draws:0,blend:0};
    p.draws++;p.blend+=Number(blend);
  });
  try {
    for(const k of ['drawArrays','drawElements','drawRangeElements','drawArraysInstanced','drawElementsInstanced'])draw(gl,k);
    if(!gl.drawElementsInstanced){
      const ext=gl.getExtension('ANGLE_instanced_arrays');
      if(ext)for(const k of ['drawArraysInstancedANGLE','drawElementsInstancedANGLE'])draw(ext,k);
    }
    hook(gl,'enable',a=>{if(a[0]===gl.BLEND)blend=true;});
    hook(gl,'disable',a=>{if(a[0]===gl.BLEND)blend=false;});
    hook(gl,'bindFramebuffer',a=>{if(a[0]!==gl.READ_FRAMEBUFFER&&a[1]!==fb){fb=a[1];swaps++;}});
    render();
    const draws=Object.values(calls).reduce((a,b)=>a+b,0);
    const blended=Object.values(targets).reduce((a,b)=>a+b.blend,0);
    return JSON.stringify({draws,blended,calls,targets,swaps,threeCalls:renderer.info.render.calls});
  } finally { for(const undo of restore.reverse())undo(); }
})()"""

SETUP=("P=newPlayer('sovalye','QA');MODE='play';enterFloor(1,101);")
CROWD=("const types=Object.keys(ENEMY).filter(k=>!ENEMY[k].boss).slice(0,6);"
       "for(let i=0;i<40;i++){const a=i*2.4,r=3.5+i%5;"
       "spawnEnemy(Z,types[i%6],P.x+Math.cos(a)*r,P.z+Math.sin(a)*r,i%9===0?2:0);}")
SETTLE="updateCamera(.016);updateLights(.016);updateEnemies(.016);render();"
SPECTOR=r"""(()=>new Promise((resolve,reject)=>{
  let measured;
  const s=new SPECTOR.Spector(), timer=setTimeout(()=>reject(Error('Spector capture timeout')),20000);
  s.onCapture.add(c=>{
    clearTimeout(timer);
    const n=c.commands.filter(x=>/^draw(?:Arrays|Elements|RangeElements)/.test(x.name)).length;
    resolve(JSON.stringify({...measured,spectorDraws:n}));
  });
  s.captureNextFrame(renderer.getContext(),true);
  requestAnimationFrame(()=>{try{measured=JSON.parse(__DRAW__);}catch(e){clearTimeout(timer);reject(e);}});
}))()"""


def asset(path):
    return path == "/index.html" or path.startswith(("/assets/", "/vendor/"))


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        path = self.translate_path(self.path)
        if not asset(urlsplit(self.path).path) or not Path(path).resolve().is_relative_to(self.directory):
            self.send_error(404)
            return
        super().do_GET()

    def log_message(self, *args):
        pass


def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[2])
    ap.add_argument("--chromium", type=Path, required=True)
    ap.add_argument("--spector", type=Path, help="Optional local Spector.js browser bundle (not downloaded by this tool)")
    args=ap.parse_args()
    root=args.root.resolve()
    if not (root/"index.html").is_file():
        ap.error("--root must hold a built index.html")
    with ThreadingHTTPServer(("127.0.0.1",0),partial(Handler,directory=root)) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever,daemon=True).start()
        origin=f"http://127.0.0.1:{server.server_port}"
        with pw.chromium.launch(executable_path=str(args.chromium),args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as br:
            for quality in ("low","mid"):
                with br.new_context(viewport={"width":851,"height":393},device_scale_factor=1,has_touch=True,is_mobile=True,service_workers="block") as ctx:
                    missing=set()
                    errors=[]
                    ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(origin+"/") and asset(urlsplit(r.request.url).path) else r.abort())
                    ctx.route_web_socket("**/*",lambda ws:None)
                    page=ctx.new_page()
                    page.on("response",lambda r:missing.add(urlsplit(r.url).path) if r.status>=400 else None)
                    page.on("pageerror",lambda e:errors.append(str(e)))
                    prefs=json.dumps(json.dumps({"q":quality}))
                    page.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');"
                        "const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);"
                        f"localStorage.setItem('km2set',{prefs});")
                    page.goto(origin+"/index.html",wait_until="domcontentloaded")
                    ev=lambda js:page.evaluate("s=>window.__ev(s)",js)
                    ev(f"(()=>{{{SETUP}return true}})()")
                    if args.spector:
                        page.add_script_tag(path=str(args.spector))
                    page.wait_for_timeout(1500)
                    base=None
                    for label, code in (("entry",""),("crowd",CROWD)):
                        observed,enemies,webgl=json.loads(ev(
                            "(()=>{"+code+SETTLE+"return JSON.stringify([QL,Z.enemies.length,"
                            "renderer.getContext().getParameter(renderer.getContext().VERSION)]);})()"))
                        if observed!=quality or (base is not None and enemies-base!=40):
                            raise RuntimeError(f"invalid fixture: {observed=}, {enemies=}, {base=}")
                        base=enemies
                        report=json.loads(ev(SPECTOR.replace("__DRAW__",DRAW) if args.spector else DRAW))
                        if not report["draws"] or errors:
                            raise RuntimeError(f"invalid frame: {report=}, {errors=}")
                        if args.spector and report["spectorDraws"]!=report["draws"]:
                            raise RuntimeError(f"draw counter mismatch: {report}")
                        if args.spector:
                            # Spector inspection reads/changes GL state between commands.
                            # Only compare real draw commands in this run.
                            report={k:report[k] for k in ("draws","spectorDraws")}
                        print(json.dumps(dict(quality=quality,scene=label,enemies=enemies,webgl=webgl,
                            missing_local=sorted(missing),**report),ensure_ascii=False),flush=True)
    return 0

if __name__=="__main__":
    raise SystemExit(main())
