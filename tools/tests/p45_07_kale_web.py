#!/usr/bin/env python3
"""P45-07 native town route regression, real game loop in fixed clock steps. QA uses a fresh local synthetic character;
no accounts or stored real player records. Renderer warmup bypass and paused
interval timers isolate native input/updatePlayer actions from unrelated auto-save
and daily initialization races; production is untouched."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import json, os, threading
from playwright.sync_api import sync_playwright
def parity(before,after,label):
    a,b=json.loads(before),json.loads(after)
    # Native delayed housekeeping can materialize/remove empty defaults. Only
    # these two precisely observed empty records are semantically equivalent;
    # nonempty build/curse state and every other persisted field stay strict.
    for path,value in [('par25.gl165',{}),('kafes765',{'l':[]})]:
        for o in (a,b):
            q=o['p']
            keys=path.split('.')
            for k in keys[:-1]:q=q.get(k,{})
            if q.get(keys[-1])==value:q.pop(keys[-1])
    if a!=b:
        diffs={k:(a[k],b[k]) for k in a if a[k]!=b[k] and k!='p'}
        diffs['PERSIST']={k:(a['p'].get(k),b['p'].get(k)) for k in a['p'].keys()|b['p'].keys() if a['p'].get(k)!=b['p'].get(k)}
        raise AssertionError((label,diffs))
    if before!=after:print('Native empty defaults only normalized in parity:',label,flush=True)
ROOT=Path(os.getenv("KM_KALE_WEB_ROOT",Path(__file__).resolve().parents[2]))
HTML=(ROOT/'index.html').read_text()
for f in ['854_kartografya.js','962_sefer_hazirligi.js','963_kale_rehberi.js']:
    assert HTML.count((ROOT/'src/js/x'/f).read_text().strip())==1,'build first'
cut=HTML.rfind('})();')
HTML=HTML[:cut]+'window.qa962=s=>eval(s);'+HTML[cut:]
OUT=Path(os.getenv('KM_962_PROOF','/tmp/qa962_963'));OUT.mkdir(parents=True,exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_):pass
    def copyfile(self,*a):
        try:super().copyfile(*a)
        except (ConnectionError,BrokenPipeError):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=ROOT)) as server,sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{server.server_address[1]}/'
    exe=os.getenv('KM_CHROME') or os.getenv('KM_CHROMIUM') or '/usr/bin/chromium'
    with pw.chromium.launch(executable_path=exe,args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
        for cls,w,h,mobile in [('sovalye',1000,640,False),('cadi',851,393,True)]:
            if os.getenv('KM_962_PROFILE') not in (None,'',str(w)):continue
            print('Start',cls,w,h,flush=True)
            ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,service_workers='block',
                **({'has_touch':True,'is_mobile':True,'user_agent':'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36'} if mobile else {}))
            url=origin+'?lang=tr'
            ctx.route('**/*',lambda r:r.fulfill(body=HTML,content_type='text/html; charset=utf-8') if r.request.url==url else (r.continue_() if r.request.url.startswith(origin) else r.abort()))
            ctx.route_web_socket('**/*',lambda _:None)
            p=ctx.new_page();p.set_default_timeout(90000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('console',lambda m:errors.append(m.text) if m.type=='error' and 'Error:' in m.text else None)
            p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
              localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
              const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
              const interval=setInterval.bind(window);window.i962=[];window.setInterval=(...a)=>{const id=interval(...a);i962.push(id);return id};
              let q=962;window.qaRNG962=0;Math.random=()=>{window.qaRNG962++;q=(Math.imul(q,1664525)+1013904223)>>>0;return q/4294967296;};
              Element.prototype.requestFullscreen=()=>Promise.reject('fixture');""".replace("q:'low'","q:"+json.dumps(os.getenv("KM_KALE_QUALITY","low"))))
            p.goto(url,wait_until='domcontentloaded',timeout=180000)
            p.wait_for_function("()=>typeof qa962==='function'")
            ev=lambda s:p.evaluate('s=>qa962(s)',s)
            def press(loc,**kw):
                # Native 68_guard suppresses taps on a just-opened panel for 550ms.
                # Let the existing guard expire before simulating an intentional tap.
                ev('gScan();1') # initialize the native guard scan even with fixture intervals paused
                p.wait_for_function("()=>qa962(\"(()=>{const el=document.getElementById('panel'),t=GSHOW.get(el);return !el||el.classList.contains('hide')||(typeof t==='number'&&performance.now()-t>=GUARD_MS)})()\")")
                return loc.tap(**kw) if mobile else loc.click(**kw)
            ev(f"""SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;intro27Start=d=>{{d?.();return true}};renderer.compile=()=>{{}};
              window.nativeRender962=render;render=()=>{{}};startGame(newPlayer('{cls}','Sefer QA',0),true);1""")
            p.wait_for_function("()=>qa962(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")",polling=100,timeout=90000);print('town ready',flush=True)
            ev("""document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());
              P.reh96=1;P.prolog10=1;P.intro27=1;P.ifr=999;P.busy=0;P.dead=false;P.roll=0;CLK.kind=null;INP.keys={};INP.mDown=false;
              updatePlayer(.016);hud(.016);for(const k in QC8)qs8(k);P.tiersOpen=Math.min(4,TIERS.length);
              i962.forEach(clearInterval);i962.length=0;1""")
            expected_old=os.getenv('KM_KALE_EXPECT_OLD')=='1'
            # Same normal start as the original native guide test. No position or
            # collision override: run the full production loop with a 60 Hz clock.
            # Sequential routes begin wherever the previous native walk ended.
            keys=['stash'] if expected_old else ['stash','npc:smith','npc:alch','npc:occ','xs_board','wp']
            for key in keys:
                ev("openX('kale963');1")
                btn=p.locator('[data-k963-key="'+key+'"]');btn.wait_for(state='visible')
                before=ev("(()=>{const r=KALE963.catalog(Z,P).find(i=>i.key==="+json.dumps(key)+");return {p:[P.x,P.z],t:T,q:SET.q,effective:QL,lock:r?.lock,path:r?.path,close:r?.close}})()")
                assert before['path'] and not before['close'] and not before['lock'],(key,before)
                assert before['q']==os.getenv('KM_KALE_QUALITY','low') and before['effective']==before['q'],before
                btn.scroll_into_view_if_needed()
                ev("window.target963=KALE963.live(Z,"+json.dumps(key)+");window.hits963=0;window.orig963=target963.act;target963.act=function(){hits963++;return orig963.apply(this,arguments)};window.state963=JSON.stringify([target963.used,target963.hidden]);1")
                press(btn)
                assert ev("!PANEL&&CLK.kind==='move'&&!!CLK.path?.length&&CART854.travel?.goal===CLK.goal&&Z===TOWN")
                result=ev("""(()=>{const goal=CLK.goal,path=CLK.path.map(q=>[q.x,q.z]),start=[P.x,P.z],t=T,inventory=JSON.stringify([P.gold,P.eq,P.bag,P.lvl]),inter=Z.inter.map(i=>[i.kind,i.npc,i.label,i.used,i.hidden]);let i=0,maxStep=0;while(CLK.kind&&i++<2800){const x=P.x,z=P.z;loop(last+1000/60);maxStep=Math.max(maxStep,Math.hypot(P.x-x,P.z-z));}return {ticks:i,start,end:[P.x,P.z],time:T-t,d:Math.hypot(P.x-goal.x,P.z-goal.z),kind:CLK.kind,changed:state963!==JSON.stringify([target963.used,target963.hidden]),hits:hits963,panel:PANEL,path,maxStep,inventory:inventory===JSON.stringify([P.gold,P.eq,P.bag,P.lvl]),interDiff:Z.inter.map((v,i)=>[v.kind,v.npc,v.label,v.used,v.hidden]).map((v,i)=>JSON.stringify(v)===JSON.stringify(inter[i])?null:[i,inter[i],v]).filter(Boolean)}})()""")
                print('route',cls,key,before,result,flush=True)
                assert result['time']>0 and result['maxStep']<1 and not result['changed'] and result['hits']==0 and not result['panel'] and result['inventory'],result
                # Full native ticks lazily create town scenery/NPC rows and
                # toggle moving NPC visibility. Neither may consume an action.
                for _,old,new in result['interDiff']:
                    if old is None:
                        assert new[0] in {'npc3','levha732','kb961','vit964','ors963','tez968'} and new[3] is None,(old,new)
                    else:
                        assert old[:4]==new[:4] and old[0]=='npc3',(old,new)
                if expected_old:
                    assert result['kind']=='move' and result['ticks']>=2800 and result['d']>5,result
                    break
                assert result['ticks']>0 and result['d']<.35 and result['kind'] is None,result
                assert ev("KALE963.near(KALE963.live(Z,"+json.dumps(key)+"),P)"),key
                # Only restore test instrumentation, don't alter position/goal.
                ev('target963.act=orig963;1')
            assert not errors,errors
            print('PASS',cls,w,h,'baseline stall' if expected_old else 'six sequential services, full native loop and collision, no teleport/auto-action',flush=True)
            ctx.close()
