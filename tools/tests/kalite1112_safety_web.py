#!/usr/bin/env python3
"""Real emitted game, synthetic pressure, native WebGL render and context recovery.
KM_CHROMIUM=/path/chrome python3 tools/tests/kalite1112_safety_web.py [pc|mobile]
Software renderer only; no live requests or accounts.
"""
import functools, http.server, os, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
import p45_reconcile_paired96_web as m
ROOT=Path(__file__).resolve().parents[2]
MOBILE=sys.argv[1:] == ['mobile']
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=ROOT)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{srv.server_port}/'
    with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ.get('KM_CHROMIUM'),args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
        ctx=b.new_context(viewport={'width':640,'height':360},device_scale_factor=2 if MOBILE else 1,is_mobile=MOBILE,has_touch=MOBILE,service_workers='block')
        ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
        ctx.route_web_socket('**/*',lambda _:None)
        pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.add_init_script(m.START)
        pg.goto(origin+'index.html?c995=0&c1110=0',wait_until='domcontentloaded',timeout=180000)
        pg.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
        ev=lambda s:pg.evaluate('s=>__ev(s)',s)
        ev(m.SETUP);pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")",timeout=90000)
        pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)\")",timeout=90000)
        ev(m.FLOOR);pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===1\")",timeout=90000)
        pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000)
        ev(m.FIGHT)
        pg.wait_for_function("()=>__ev('AKICI754.bekleyen()===0')",timeout=90000)
        # Suppressed RAF during fixture prep. Bring back the actual render pipeline.
        r=ev("""(()=>{renderer.compile=qa49Compile;render=qa49Render;FGOV.grace=Infinity;
          document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());
          const Q=KALITE1112,S=Q.S,gl=renderer.getContext();
          const snap=()=>JSON.stringify({p:[P.x,P.z,P.hp,P.mp,P.gold],e:Z.enemies.map(e=>[e.t,e.x,e.z,e.hp,e.dead])});
          const before=snap();S.i=Q.M.length-1;S.y=0;S.tut=0;S.yD=null;S.yBek=0;Q.uygula();
          for(let j=0;j<20;j++)if(Q.karar(S,{now:performance.now()+j*3000,H:1000/60,a:33.3,g:1,c:26,k:j%2?0:30,sakin:true}))Q.uygula();
          const floor=[S.i,S.y,FGOV.lv,TX12.q.value];for(let j=0;j<3;j++)render();
          gl.finish();const errors=[];let e;while((e=gl.getError())!==gl.NO_ERROR){errors.push(e);if(errors.length>20)break;}
          const visible=visibleGfx69({pixels:new Uint8Array(64)}),draws=renderer.info.render.calls;
          S.gpu=30;S.gpuAt=performance.now()-2000;S.gpuI=S.i;S.gpuLv=FGOV.lv;
          const stale=__km1112().kart;
          S.gpuAt=performance.now();const fresh=__km1112().kart;
          S.gpuI=0;const oldTier=__km1112().kart;
          S.gpuI=S.i;window.qa1112Ext=gl.getExtension('WEBGL_lose_context');
          return{floor,errors,visible,draws,stateEqual:before===snap(),stale,fresh,oldTier,ext:!!qa1112Ext,enemies:Z.enemies.length};})()""")
        assert r['floor'][:3]==[11,0,5] and r['floor'][3] is not None,r
        assert r['errors']==[] and r['visible'] and r['draws']>0 and r['stateEqual'],r
        assert r['stale']==0 and r['fresh']==30 and r['oldTier']==0 and r['ext'],r
        print('native floor and fresh/stale',r,flush=True)
        ev('qa1112Ext.loseContext();1')
        pg.wait_for_function("()=>__ev('GFX69.lost&&renderer.getContext().isContextLost()')",timeout=30000)
        assert ev('[KALITE1112.S.gpu,KALITE1112.S.gpuAt,KALITE1112.S.q===null,__km1112().kart]')==[0,-1,True,0]
        pg.wait_for_timeout(100)
        ev('qa1112Ext.restoreContext();1')
        pg.wait_for_function("()=>__ev('!GFX69.lost&&!renderer.getContext().isContextLost()')",timeout=30000)
        assert ev('[KALITE1112.S.gpu,KALITE1112.S.gpuAt,KALITE1112.S.q===null,__km1112().kart]')==[0,-1,True,0]
        # Restore triggers real asynchronous shader/texture preparation. RAF is
        # suppressed in this fixture, so give the native two-phase repair
        # actual time between render attempts rather than spending all 8 at once.
        pg.wait_for_function("()=>__ev('AKICI754.bekleyen()===0')",timeout=90000)
        for i in range(8):
            pg.wait_for_timeout(650)
            row=ev("""(()=>{render();const gl=renderer.getContext();gl.finish();return{q:GFX69.recover&&{phase:GFX69.recover.phase,tries:GFX69.recover.tries,error:GFX69.recover.error||null},visible:visibleGfx69({pixels:new Uint8Array(64)}),draws:renderer.info.render.calls,gl:gl.getError()};})()""")
            print('native recover step',i,row,flush=True)
            if row['q'] is None: break
        z=ev("""(()=>{render();const gl=renderer.getContext();gl.finish();return{recovered:!GFX69.recover&&!GFX69.lost,visible:visibleGfx69({pixels:new Uint8Array(64)}),quality:FGOV.lv,texture:TX12.q.value,gl:gl.getError(),draws:renderer.info.render.calls};})()""")
        assert z['recovered'] and z['visible'] and z['quality']==5 and z['texture'] is not None and z['gl']==0 and z['draws']>0,z
        assert not errs,errs
        print('native context restored',z,flush=True)
        ctx.close()
