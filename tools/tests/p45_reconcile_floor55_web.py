#!/usr/bin/env python3
"""Real browser fixture: local floor 55, native abyss-model requests, no account.
KM_CHROMIUM=/path/chrome python tools/tests/p45_reconcile_floor55_web.py BASE CANDIDATE
"""
import sys,os,functools,http.server,threading,json
from pathlib import Path
from playwright.sync_api import sync_playwright
import pol49_paired_perf as m
def run(b,root):
 with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=root)) as srv:
  threading.Thread(target=srv.serve_forever,daemon=True).start()
  origin=f'http://127.0.0.1:{srv.server_port}/'
  ctx=b.new_context(viewport={'width':640,'height':360},device_scale_factor=1,service_workers='block')
  ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket('**/*',lambda _:None)
  pg=ctx.new_page();pg.set_default_timeout(90000)
  errors=[];responses=[];warnings=[]
  pg.on('pageerror',lambda e:errors.append(str(e)))
  pg.on('response',lambda r:responses.append((r.url.split('/')[-1],r.status)) if 'dipteki_' in r.url else None)
  pg.on('console',lambda msg:warnings.append(msg.text) if msg.type=='warning' and '839' in msg.text else None)
  pg.add_init_script(m.START.replace("q:'low'","q:'mid'"));pg.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000)
  pg.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
  ev=lambda s:pg.evaluate('s=>__ev(s)',s)
  ev(m.SETUP);pg.wait_for_function("()=>__ev(`MODE==='play'&&Z===TOWN&&!!P?.rig`)",timeout=90000)
  pg.wait_for_function("()=>__ev(`!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)`)",timeout=90000)
  ev(m.FLOOR.replace('enterFloor(1,85401)','P.acts=2;P.lvl=60;calcStats();enterFloor(55,7)'));pg.wait_for_function("()=>__ev(`Z?.kind==='dungeon'&&Z.floor===55`)",timeout=90000)
  pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000)
  ev("updatePlayer(.016);1")
  print(root,ev("JSON.stringify({floor:Z.floor,uc:!!Z.uc832,rooms:Z.rooms.length,kind:Z.kind})"),flush=True)
  pg.wait_for_function("()=>__ev('DIP839.hazir')",timeout=30000)
  out=ev("(()=>({floor:Z.floor,ready:DIP839.hazir,modelVertices:DIP839.bas.geometry.attributes.position.count,indices:DIP839.bas.geometry.index.count}))()")
  assert out['ready'] and not warnings and not errors and sorted(responses)==[('dipteki_bas.bin',200),('dipteki_el.bin',200)],(out,responses,errors,warnings)
  print(json.dumps({'native':out,'assets':responses,'warnings':warnings,'pageerrors':errors}),flush=True);ctx.close();return out
with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 a=run(b,Path(sys.argv[1]).resolve());c=run(b,Path(sys.argv[2]).resolve());assert a==c
