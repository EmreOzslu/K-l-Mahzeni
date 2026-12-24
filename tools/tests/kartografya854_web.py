#!/usr/bin/env python3
"""Browser acceptance of the real generated game: optional route preview, surveyed itinerary,
landmark directory and unchanged quick map. No results claimed for hardware/mobile GPU."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json, os, threading
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
HTML=(ROOT/'index.html').read_text()
MOD=(ROOT/'src/js/x/854_kartografya.js').read_text().strip()
assert HTML.count(MOD)==1,'rebuild game first'
cut=HTML.rfind('})();')
HTML=HTML[:cut]+'window.qa854=s=>eval(s);'+HTML[cut:]
OUT=Path(os.getenv('KM_854_PROOF','/tmp/cartography854'))
OUT.mkdir(parents=True,exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_):pass
    def copyfile(self,*a):
        try:super().copyfile(*a)
        except (ConnectionError,BrokenPipeError):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=ROOT)) as server,sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{server.server_address[1]}/'
    exe=os.getenv('KM_CHROMIUM') or os.getenv('KM_CHROME') or '/usr/bin/chromium'
    with pw.chromium.launch(executable_path=exe,args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
        for cls,w,h,mobile in [('sovalye',1000,640,False),('cadi',851,393,True),('sovalye',390,844,False)]:
            if os.getenv('KM_854_PROFILE') not in (None,'',str(w)):continue
            print('Start',cls,w,h,flush=True)
            ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,service_workers='block',
                **({'has_touch':True,'is_mobile':True,'user_agent':'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'} if mobile else {}))
            url=origin+'?lang=tr'
            ctx.route('**/*',lambda r:r.fulfill(body=HTML,content_type='text/html; charset=utf-8') if r.request.url==url else (r.continue_() if r.request.url.startswith(origin) else r.abort()))
            ctx.route_web_socket('**/*',lambda _:None)
            p=ctx.new_page();p.set_default_timeout(90000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
            p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
              localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
              const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
              let q=854;window.qaRand854=0;Math.random=()=>{window.qaRand854++;q=(Math.imul(q,1664525)+1013904223)>>>0;return q/4294967296;};
              Element.prototype.requestFullscreen=()=>Promise.reject('fixture');""")
            p.goto(url,wait_until='domcontentloaded',timeout=180000);p.wait_for_function("()=>typeof qa854==='function'",polling=100)
            ev=lambda s:p.evaluate('s=>qa854(s)',s)
            press=lambda loc,**kw:loc.tap(**kw) if mobile else loc.click(**kw)
            ev(f"""SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;intro27Start=d=>{{d?.();return true}};renderer.compile=()=>{{}};
                 window.render854=render;render=()=>{{}};startGame(newPlayer('{cls}','Kartografya QA',0),true);1""")
            p.wait_for_function("()=>qa854(`MODE==='play'&&Z===TOWN&&!!P?.rig`)",polling=100,timeout=90000)
            ev("""document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());P.reh96=1;P.ifr=999;updatePlayer(.016);hud(.016);1""")
            # Actual town map, original quick-walk and optional atlas controls.
            press(p.locator('#mm'))
            assert ev('MAP114.on'),('mini map click',errors)
            assert not ev('CART854.on')
            press(p.locator('.cartToggle854'))
            assert ev('CART854.on&&CART854.zone===Z'),('cartographer toggle',errors)
            assert 'Yol Defteri' in p.locator('.cartPanel854').inner_text()
            town=ev("""(()=>{let r=CART854.rows.find(i=>i.kind==='service'&&i.d>=0);return {count:CART854.rows.length,service:r?.label||null}})()""")
            print('town known',town,flush=True)
            # Long directory must scroll within (not expand) the map card.
            town_layout=p.evaluate("()=>{const a=document.querySelector('.cartList854'),r=document.querySelector('#map114>.m114').getBoundingClientRect();return [a.scrollHeight,a.clientHeight,r.top,r.bottom,innerHeight]}")
            assert town_layout[0]>=town_layout[1] and town_layout[2]>=-1 and town_layout[3]<=town_layout[4]+1,(town_layout,w,h)
            if not mobile:p.locator('#map114>.m114').screenshot(path=str(OUT/f'town-{w}x{h}.png'))
            press(p.locator('[data-m114=x]'));assert not ev('CART854.on||MAP114.on')
            # Real 1st floor with engine-generated layout, enemies and interactables.
            ev('SET.k21cin=false;K21.go=1;HAZIR297.kur(null);enterFloor(1,85401);1');print('floor queued',ev('[MODE,K21.desc?1:0,HAZIR297.is()?.shown||false]'),flush=True)
            p.wait_for_function("()=>qa854(`Z?.kind==='dungeon'&&Z.floor===1`)",polling=100,timeout=90000);print('floor generated',flush=True)
            p.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",polling=100,timeout=90000)
            ev("""document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());
                  P.ifr=999;P.reh96=1;P.dead=0;P.busy=0;P.roll=0;INP.keys={};INP.mDown=false;updatePlayer(.016);
                  window.home854={x:P.x,z:P.z};window.nativeMove854=(x,z)=>{CLK.kind='move';setGoal(x,z);let i=0;while(CLK.kind&&i++<1500)updatePlayer(1/60);return {i,x:P.x,z:P.z,d:Math.hypot(P.x-x,P.z-z)}};1""")
            floor=ev("""(()=>{const g=cartGraph854(Z,P.x,P.z);return {rooms:Z.rooms.length,W:Z.W,H:Z.H,n:Z.enemies.length,points:Z.inter.filter(i=>!i.used&&!i.hidden&&i.label).map(i=>[i.label,i.kind,Math.round(i.x),Math.round(i.z)]),known:cartRows854(Z,g).map(r=>r.label)}})()""")
            print('floor',floor,flush=True)
            assert floor['rooms']>1 and floor['n']>0
            # Survey a real route through native updatePlayer, not by marking unknown tiles.
            survey=ev("""(()=>{const start=window.home854,items=Z.inter.filter(i=>!i.used&&!i.hidden&&i.label&&Math.hypot(i.x-start.x,i.z-start.z)>4).sort((a,b)=>Math.hypot(a.x-start.x,a.z-start.z)-Math.hypot(b.x-start.x,b.z-start.z));
             for(const it of items){const k=Math.floor(it.z)*Z.W+Math.floor(it.x);if(Z.grid[k]!==0)continue;
              if(!astar(P.x,P.z,it.x,it.z))continue;const a=nativeMove854(it.x,it.z);if(a.d>1.1)continue;
              const back=nativeMove854(start.x,start.z);if(back.d>1.1)continue;
              const g=cartGraph854(Z,P.x,P.z),row=cartRows854(Z,g).find(r=>r.it===it);
              if(row?.d>3&&cartRoute854(g,row.k)){window.target854=it;return {label:it.label,d:row.d,forward:a,back};}
             }
             return null})()""")
            assert survey,('native survey could not locate reachable known landmark',floor,errors)
            print('Survey',survey,'CLK',ev('[CLK.kind,CLK.goal]'),flush=True);ev('CLK.kind=null;1')
            # Persisted player state, all native enemy HP/state, loot, access state and raw save.
            p.wait_for_timeout(800)
            snapshot="JSON.stringify({p:Object.fromEntries(PERSIST.map(k=>[k,P[k]])),save:localStorage.getItem(SAVEK),ground:Z.ground.map(o=>[o.x,o.z,o.item]),en:Z.enemies.map(e=>[e.hp,e.dead,e.rar,e.x,e.z]),inter:Z.inter.map(i=>[i.kind,i.used,i.hidden,i.label]),grid:[...Z.grid],seen:[...Z.seen],pos:[P.x,P.z],loot:Z.ev,settings:JSON.stringify(SET),classGate:Object.keys(CLASSES).map(k=>[k,classPlayable406(k)])})"
            # Z.ev may contain circular mesh refs; use the exact relevant inter/enemy and ground counters.
            snapshot=snapshot.replace('loot:Z.ev,','')
            before=ev(snapshot);rng_before=ev('window.qaRand854')
            press(p.locator('#mm'))
            assert not ev('CART854.on')
            p.locator('#map114>.m114').screenshot(path=str(OUT/f'quick-before-{cls}-{w}x{h}.png'))
            press(p.locator('.cartToggle854'))
            baseline_move=ev('JSON.stringify([CLK.kind,CLK.goal,CLK.pi,CLK.path])');print('preview baseline',baseline_move[:200],flush=True)
            row=ev("CART854.rows.find(r=>r.it===window.target854)?.id")
            assert row is not None,('known target missing',survey)
            btn=p.locator(f'[data-cart854="{row}"]')
            assert btn.is_enabled()
            # Arbitrary known map point is an independent route, before using the landmark directory.
            spot=ev("""(()=>{const g=CART854.graph,k=[...g.d].findIndex((d,i)=>d>=4&&d<=6&&!!cartRoute854(g,i));if(k<0)return null;const a=cartPoint854(Z,k),cv=MAP114.cv;return {x:(MAP114.ox+a.x*MAP114.s)/cv.width*cv.clientWidth,y:(MAP114.oy+a.z*MAP114.s)/cv.height*cv.clientHeight,k}})()""")
            assert spot,'no nearby surveyed destination'
            press(p.locator('.m114 canvas'),position={k:v for k,v in spot.items() if k!='k'})
            assert ev('MAP114.on&&CART854.selected?.it===null&&CART854.path?.distance>2') and ev('JSON.stringify([CLK.kind,CLK.goal,CLK.pi,CLK.path])')==baseline_move,'map point preview did not stay read-only'
            press(btn)
            assert ev('CART854.path?.distance>3&&MAP114.on') and ev('JSON.stringify([CLK.kind,CLK.goal,CLK.pi,CLK.path])')==baseline_move,('route preview started/replaced movement',ev('[CART854.path?.distance,CLK.kind,CLK.goal,MAP114.on]'))
            selected=ev("({d:CART854.path.distance,n:CART854.path.points.length,end:CART854.path.end,known:CART854.path.points.every(p=>cartCell854(Z,Math.floor(p.x),Math.floor(p.z)))})")
            assert selected['known'] and selected['d']>3
            fit=ev("({actual:MAP114.s,full:MAP114.cv.width/Math.max(Z.W,Z.H)*.96})")
            print('fit scale',fit,flush=True);assert fit['actual']>fit['full']*1.25
            assert p.locator('.cartStatus854').inner_text().startswith(survey['label'])
            assert ev(snapshot)==before,('preview changed gameplay/record state',cls,w)
            # UI sounds may use existing randomized audio, no game RNG assertion from
            # click events; pure planner graph/paint tested separately with exact RNG.
            calc_rng=ev("(()=>{const before=window.qaRand854;cartRefresh854();cartBase854();cartPaint854();return window.qaRand854-before})()")
            timing=ev("(()=>{const a=[];for(let i=0;i<12;i++){const t=performance.now();cartRefresh854();cartBase854();cartPaint854();a.push(performance.now()-t);}return {mean:a.reduce((s,x)=>s+x,0)/a.length,max:Math.max(...a)}})()")
            print('planner refresh+paint (optional open map, ms)',timing,flush=True)
            assert calc_rng==0,('planner consumed RNG',calc_rng)
            # Filter changes must not remove selected destination or alter known state.
            kind=ev('cartType854(window.target854)')
            pixel=ev("(()=>{const row=CART854.rows.find(r=>r.kind!==cartType854(window.target854));if(!row)return null;const x=Math.round(MAP114.ox+row.it.x*MAP114.s),y=Math.round(MAP114.oy+row.it.z*MAP114.s);window.filterPixel854=[x,y];return [...MAP114.cx.getImageData(x-3,y-3,7,7).data]})()")
            p.locator('.cartHead854 select').select_option(kind)
            if pixel:assert ev("(()=>{const [x,y]=window.filterPixel854;return [...MAP114.cx.getImageData(x-3,y-3,7,7).data]})()")!=pixel,'filter must repaint glyphs immediately'
            assert btn.is_visible() and ev('CART854.selected.it===window.target854')
            # Wait for existing 154ms button press tween before measuring resting hit targets.
            p.wait_for_timeout(220)
            # Panel and actions fit every viewport; scrollable directory interior only.
            layout=p.evaluate("""()=>{const q=s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom,r.width,r.height]};return {card:q('.m114'),canvas:q('.m114 canvas'),panel:q('.cartPanel854'),go:q('.cartGo854'),toggle:q('.cartToggle854'),close:q('[data-m114=x]'),viewport:[innerWidth,innerHeight]}}""")
            print('layout',json.dumps(layout),flush=True)
            for el in ['card','canvas','panel','go','toggle','close']:
                l,t,r,d,ww,hh=layout[el]
                assert l>=-1 and t>=-1 and r<=layout['viewport'][0]+1 and d<=layout['viewport'][1]+1,(el,layout)
                if el in ['go','toggle','close']:assert ww>=43 and hh>=43,(el,layout)
            p.locator('#map114').screenshot(path=str(OUT/f'route-{cls}-{w}x{h}.png'))
            # Click a genuinely unseen tile in bounds. Must not generate a route or move.
            unknown=ev("""(()=>{const k=Z.seen.findIndex((v,i)=>{const a=MAP114.ox+(i%Z.W+.5)*MAP114.s,d=MAP114.oy+(Math.floor(i/Z.W)+.5)*MAP114.s;return !v&&Z.grid[i]===0&&a>2&&d>2&&a<MAP114.cv.width-2&&d<MAP114.cv.height-2});return k<0?null:{x:k%Z.W+.5,z:Math.floor(k/Z.W)+.5}})()""")
            if unknown:
                pos=ev(f"({{x:(MAP114.ox+{unknown['x']}*MAP114.s)/MAP114.cv.width*MAP114.cv.clientWidth,y:(MAP114.oy+{unknown['z']}*MAP114.s)/MAP114.cv.height*MAP114.cv.clientHeight}})")
                press(p.locator('.m114 canvas'),position=pos)
                assert ev('MAP114.on&&!CART854.path') and ev('JSON.stringify([CLK.kind,CLK.goal,CLK.pi,CLK.path])')==baseline_move
                assert p.locator('.cartGo854').is_disabled()
                press(btn)
            # Explicit confirmation feeds the production click mover, no interact is executed.
            press(p.locator('.cartGo854'))
            assert ev("!MAP114.on&&CLK.kind==='move'&&CART854.travel?.goal===CLK.goal")
            dest=ev("({x:CLK.goal.x,z:CLK.goal.z,n:CLK.path.length})")
            assert dest['n']>0
            ev('drawMap();1')
            p.locator('#mm').screenshot(path=str(OUT/f'minimap-{cls}-{w}x{h}.png'))
            result=ev("""(()=>{const g=CLK.goal,old=Z.inter.map(i=>[i.used,i.hidden]),path=CLK.path.map(p=>[p.x,p.z]);let ticks=0;while(CLK.kind&&ticks++<1800)updatePlayer(1/60);drawMap();return {ticks,d:Math.hypot(P.x-g.x,P.z-g.z),kind:CLK.kind,cleared:!CART854.travel,unchanged:JSON.stringify(old)===JSON.stringify(Z.inter.map(i=>[i.used,i.hidden])),path}})()""")
            print('route arrival',result,flush=True)
            assert result['d']<.4 and result['kind'] is None and result['cleared'] and result['unchanged'],result
            # Ordinary map tap still walks immediately; native keyboard cancels.
            ev('mapOpen114();1')
            assert not ev('CART854.on')
            old_goal=ev("(()=>{const g=cartGraph854(Z,P.x,P.z),k=[...g.d].findIndex(d=>d>=3&&d<=5);return k<0?null:cartPoint854(Z,k)})()")
            assert old_goal
            q=ev(f"({{x:(MAP114.ox+{old_goal['x']}*MAP114.s)/MAP114.cv.width*MAP114.cv.clientWidth,y:(MAP114.oy+{old_goal['z']}*MAP114.s)/MAP114.cv.height*MAP114.cv.clientHeight}})")
            press(p.locator('.m114 canvas'),position=q)
            assert ev("!MAP114.on&&CLK.kind==='move'"),'quick walk changed'
            ev('INP.keys.KeyD=true;updatePlayer(1/60);INP.keys.KeyD=false;1')
            assert ev('CLK.kind===null'), 'manual input failed to stop'
            if w==1000:
                # Browser-level simulated standard gamepad (not physical hardware):
                # native overlay A invokes mapGo, optional atlas X enters, shoulder picks.
                pad=ev("""(()=>{const orig=navigator.getGamepads.bind(navigator),prior=OG131.dev,buttons=Array.from({length:18},()=>({pressed:false,value:0})),g={index:0,id:'qa854',connected:true,mapping:'standard',buttons,axes:[0,0,0,0]};
                 Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[g]});try{
                  dev131set('pad');mapOpen114();const tick=XTICK.find(f=>f.toString().includes('last[0]=last[1]=last[2]=true')&&f.toString().includes('cartToggle854')),aTick=XTICK.find(f=>f.toString().includes('MAP114.pb0')&&f.toString().includes('mapGo114'));if(!tick||!aTick)return null;
                  const press=i=>{buttons[i].pressed=true;buttons[i].value=1;tick();buttons[i].pressed=false;buttons[i].value=0;tick();};
                  tick();press(2);const opened=CART854.on;let i=0;do{press(5);}while((!CART854.path||CART854.path.distance<.2)&&i++<CART854.rows.length);const selected=!!CART854.path&&CART854.path.distance>.2;
                  aTick(.016);buttons[0].pressed=true;aTick(.016);buttons[0].pressed=false;aTick(.016);const confirmed=!MAP114.on&&CLK.kind==='move'&&CART854.travel?.goal===CLK.goal;
                  CLK.kind=null;drawMap();return {opened,selected,confirmed};
                 }finally{Object.defineProperty(navigator,'getGamepads',{configurable:true,value:orig});OG131.dev=prior;if(MAP114.on)mapClose114();}})()""")
                assert pad and all(pad.values()),('simulated gamepad atlas',pad)
                print('simulated gamepad X/shoulder/native A',pad,flush=True)
            assert not errors,errors
            print('PASS',cls,w,h,'actual floor, known route, native arrival, no activation, old walk, manual cancel, no page errors',flush=True)
            ctx.close()
