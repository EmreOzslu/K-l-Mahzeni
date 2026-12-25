import functools,http.server,threading,sys,os,json,hashlib
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(sys.argv[1]).resolve()
sys.path.insert(0,str(ROOT/'tools/tests'))
import p45_reconcile_paired96_web as m
mobile=sys.argv[3:] == ['mobile']
def run(b,root,fixture=None):
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=root)) as srv:
        threading.Thread(target=srv.serve_forever,daemon=True).start()
        origin=f'http://127.0.0.1:{srv.server_port}/'
        ctx=b.new_context(viewport={'width':640,'height':360},device_scale_factor=2 if mobile else 1,is_mobile=mobile,has_touch=mobile,service_workers='block')
        ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
        ctx.route_web_socket('**/*',lambda _:None);pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.add_init_script(m.START)
        pg.goto(origin+'index.html?c995=0&c1110=0',wait_until='domcontentloaded',timeout=180000);pg.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
        ev=lambda s:pg.evaluate('s=>__ev(s)',s)
        ev(m.SETUP);pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")",timeout=90000)
        pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)\")",timeout=90000)
        ev(m.FLOOR);pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===1\")",timeout=90000)
        pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000)
        f=ev(m.FIGHT)
        if fixture:
            for k in ('floor','layout','camera','en','spawned'):assert f[k]==fixture[k],k
        else:fixture=f
        ev('Object.assign(P,JSON.parse('+json.dumps(fixture['gear'])+'));calcStats();ST=JSON.parse('+json.dumps(fixture['stats'])+');P.hp=80;P.mp=ST.maxMp;P.es=ST.maxEs;1')
        ev("renderer.compile=qa49Compile;render=qa49Render;FGOV.grace=Infinity;render();renderer.getContext().finish();1")
        pg.wait_for_timeout(4000)
        pg.wait_for_function("()=>__ev('AKICI754.bekleyen()===0')",timeout=90000)
        r=ev(r"""(()=>{renderer.compile=qa49Compile;render=qa49Render;FGOV.grace=Infinity;document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());render();const gl=renderer.getContext();gl.finish();
let records=[],expected=[],i=0;for(const e of Z.enemies){const L=e.rig?.b1015;if(!L||!L.length)continue;
const o=L[0];if(o.parent!==L[8])continue;const s=o.scale;const mode=i++%3;s.set(mode===0?NaN:mode===1?Infinity:1e9,1,1);records.push(o);expected.push([L[4],L[5],L[6]]);}
const before=__km1015(),state=()=>JSON.stringify([P.x,P.z,P.hp,P.mp,P.gold,Z.enemies.map(e=>[e.t,e.x,e.z,e.hp,e.dead])]),s0=state();render();gl.finish();const after=__km1015(),sc=records.map(o=>[o.scale.x,o.scale.y,o.scale.z]);
return {enemies:Z.enemies.length,checked:records.length,restored:sc.filter((a,j)=>a.every((v,k)=>v===expected[j][k])).length,repairs:after.onarim-before.onarim,rest:sc,expected,stateEqual:s0===state(),err:after.err,gl:gl.getError(),draws:renderer.info.render.calls,tris:renderer.info.render.triangles};})()""")
        assert r['checked']>=40 and r['restored']==r['checked'] and r['repairs']>=r['checked'] and r['gl']==0 and not r['err'] and not errs and r['stateEqual'],(r,errs)
        print(root.name, {k:v for k,v in r.items() if k not in ('expected','rest')},flush=True);ctx.close()
        return fixture,r
with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
    fixture,a=run(b,ROOT);_,aa=run(b,ROOT,fixture);_,c=run(b,Path(sys.argv[2]).resolve(),fixture)
    # Asynchronous asset visibility can change one draw even on A/A. Every
    # repaired scale, expected scale, state and GL result must be exact.
    fields=lambda r:{k:v for k,v in r.items() if k not in ('draws','tris')}
    assert fields(a)==fields(aa)==fields(c)
    assert (c['draws'],c['tris']) in [(a['draws'],a['tris']),(aa['draws'],aa['tris'])],(a['draws'],aa['draws'],c['draws'],a['tris'],aa['tris'],c['tris'])
    print('exact repaired bones and state; candidate draw count matches a baseline repeat',flush=True)
