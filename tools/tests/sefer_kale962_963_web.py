#!/usr/bin/env python3
"""Native generated-game acceptance. QA uses a fresh local synthetic character;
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
ROOT=Path(__file__).resolve().parents[2]
HTML=(ROOT/'index.html').read_text()
for f in ['962_sefer_hazirligi.js','963_kale_rehberi.js']:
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
            p=ctx.new_page();p.set_default_timeout(90000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
            p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
              localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
              const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
              const interval=setInterval.bind(window);window.i962=[];window.setInterval=(...a)=>{const id=interval(...a);i962.push(id);return id};
              let q=962;window.qaRNG962=0;Math.random=()=>{window.qaRNG962++;q=(Math.imul(q,1664525)+1013904223)>>>0;return q/4294967296;};
              Element.prototype.requestFullscreen=()=>Promise.reject('fixture');""")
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
            # At freshly started player level, a guide row for gated rune altar is disabled.
            ev("openX('hub26');1")
            guide_btn=p.locator('[data-k963-home], [data-hub26="s:kale963"]')
            guide_btn.wait_for(state='visible',timeout=90000)
            if mobile and guide_btn.get_attribute('data-k963-home') is not None:
                size=guide_btn.bounding_box();assert min(size['width'],size['height'])>=44,size
                print('quick entry touch target',size['width'],size['height'],flush=True)
            print('menu entry',ev("[PANEL,XK,HUB26.find(c=>c[0]==='top')[2].some(i=>i[0]==='s:kale963')]"),flush=True)
            save_state="JSON.stringify({p:Object.fromEntries(PERSIST.map(k=>[k,P[k]])),z:[Z.kind,Z.floor],pos:[P.x,P.z],inter:Z.inter.map(i=>[i.kind,i.npc,i.used,i.hidden,i.label]),grid:[...Z.grid],seen:[...Z.seen],gold:P.gold,tier:P.tier,settings:JSON.stringify(SET),classGate:Object.keys(CLASSES).map(k=>[k,classPlayable406(k)])})"
            before=ev(save_state)
            press(guide_btn)
            assert ev("PANEL==='x'&&XK==='kale963'&&Z===TOWN")
            print('guide',ev("KALE963.catalog(Z,P).map(r=>[r.key,r.lock,r.close,Math.round(r.path?.distance||0)])"),flush=True)
            parity(before,ev(save_state),'guide view')
            assert p.locator('[data-k963-key="xs_rune"]').count()==1
            assert p.locator('[data-k963-key="xs_rune"]').is_disabled(),'locked rune service active'
            calc=ev("(()=>{const n=window.qaRNG962,s=performance.now(),before=JSON.stringify(PERSIST.map(k=>P[k])),a=KALE963.catalog(Z,P);return {rng:window.qaRNG962-n,ms:performance.now()-s,n:a.length,exact:before===JSON.stringify(PERSIST.map(k=>P[k]))}})()")
            print('catalog',calc,flush=True);assert calc['rng']==0 and calc['n']>=8 and calc['exact']
            p.locator('[data-k963-key="stash"]').scroll_into_view_if_needed()
            p.screenshot(path=str(OUT/f'guide-{cls}-{w}x{h}.png'))
            # Choose a genuinely reachable distant native service (stash if possible).
            item=ev("(()=>{const a=KALE963.catalog(Z,P),s=a.find(r=>r.key==='stash'&&r.path&&r.path.distance>2)||a.find(r=>!r.lock&&r.path?.distance>2&&!['wp','device'].includes(r.key));return s&&{key:s.key,d:s.path.distance}})()")
            assert item,('no physical route',ev('KALE963.catalog(Z,P).map(r=>[r.key,r.close,r.path?.distance])'))
            btn=p.locator('[data-k963-key="'+item['key']+'"]')
            assert btn.is_enabled()
            btn.scroll_into_view_if_needed();p.wait_for_timeout(220)
            bb=btn.bounding_box();assert bb['height']>=43
            ev("window.target963=KALE963.live(Z,"+json.dumps(item['key'])+");window.hits963=0;window.orig963=target963.act;target963.act=function(){hits963++;return orig963.apply(this,arguments)};window.state963=JSON.stringify([target963.used,target963.hidden]);1")
            press(btn)
            assert ev("!PANEL&&CLK.kind==='move'&&!!CLK.path?.length&&CART854.travel?.goal===CLK.goal&&Z===TOWN"),'guide did not use native mover'
            result=ev("""(()=>{const goal=CLK.goal,path=CLK.path.map(q=>[q.x,q.z]),old=Z.inter.map(i=>[i.used,i.hidden]);let i=0;while(CLK.kind&&i++<2800)updatePlayer(1/60);drawMap();return {ticks:i,d:Math.hypot(P.x-goal.x,P.z-goal.z),kind:CLK.kind,changed:state963!==JSON.stringify([target963.used,target963.hidden]),hits:hits963,panel:PANEL,path}})()""")
            print('native arrival',item,result,flush=True)
            assert result['ticks']>0 and result['d']<.35 and result['kind'] is None and not result['changed'] and result['hits']==0 and not result['panel']
            assert ev("KALE963.near(KALE963.live(Z,"+json.dumps(item['key'])+"),P)") ,'native destination proximity failed'
            # Now choose that service nearby; the original interaction opens a native panel.
            ev("openX('hub26');1");press(guide_btn)
            btn=p.locator('[data-k963-key="'+item['key']+'"]');assert btn.inner_text()=='Etkileş'
            press(btn);assert ev("PANEL!==null&&!(PANEL==='x'&&XK==='kale963')&&Z===TOWN&&hits963===1"),'native service action did not open'
            print('actual service panel',ev('[PANEL,NPCK,XK]'),flush=True)
            # Synthetic unlocked character for the native well selector only. Never touches user's save.
            ev("""closePanel();P.lvl=18;P.maxFloor=10;P.ckpt={0:10};P.tiersOpen=Math.min(4,TIERS.length);P.tier=1;P.kafes765={l:['deri']};calcStats();P.hp=Math.max(1,Math.floor(ST.maxHp*.72));
                P.fl=[0,P.flMax];save();openNpc('wp');1""")
            p.locator('.sf962').wait_for(state='visible',timeout=60000)
            p.wait_for_timeout(650) # allow native panel input guard to settle
            assert p.locator('[data-w626-f="15"]').is_disabled(),'native checkpoint lock unexpectedly lifted'
            sel=ev("SEFER962.selected(document.getElementById('pBody')).f")
            assert sel==10,sel
            b1=ev(save_state)
            press(p.locator('.sf962>summary'))
            parity(b1,ev(save_state),'opening preparation')
            assert 'Silah '+str(ev('P.eq.weapon.il')) in p.locator('.sf962gear').inner_text()
            assert p.locator('.sf962tier').inner_text().find('×1.05')>=0,'exact native tier multiplier missing'
            b2=ev(save_state)
            press(p.locator('[data-w626-f="5"]'))
            p.wait_for_function("()=>document.querySelector('.sf962top strong')?.textContent?.includes('Mahzen 5')")
            parity(b2,ev(save_state),'floor preview')
            assert p.locator('[data-w626-f="15"]').is_disabled() and p.locator('[data-w626-go]').is_enabled()
            s=ev("SEFER962.snap(P,ST,5,TIERS,MAXFLOOR,floorAlvl)")
            assert s['f']==5 and s['al']==ev('floorAlvl(5)') and s['hp']==ev('TIERS[P.tier].hp') and s['res']==ev("['fire','cold','light'].map(k=>[k,Math.round(ST.res[k]*100)/100])")
            p.locator('.sf962').scroll_into_view_if_needed();p.screenshot(path=str(OUT/f'preview-{cls}-{w}x{h}.png'))
            # Native cage tier control remains original and preview reflects the new real tier.
            press(p.locator('[data-t997="zo"]'));p.wait_for_timeout(250)
            plus=p.locator('[data-k765="t:1"]')
            assert plus.count()==1 and plus.is_enabled(),'native tier increase unavailable'
            if plus.count() and plus.is_enabled():
                old=ev('P.tier');press(plus);p.wait_for_function("()=>qa962('P.tier')==="+str(old+1))
                press(p.locator('[data-t997="in"]'));p.wait_for_timeout(250)
                p.locator('.sf962').wait_for(state='visible')
                if not p.locator('.sf962').evaluate('(e)=>e.open'):press(p.locator('.sf962>summary'))
                assert p.locator('.sf962tier').inner_text().find('×1.55')>=0
                assert p.locator('[data-w626-f="15"]').is_disabled()
                print('tier changed normally',ev('[P.tier,ST.res]'),flush=True)
            # Native selected floor CTA (not implemented by the new module) still enters.
            if not p.locator('[data-w626-f="5"]').evaluate('(e)=>e.getAttribute("aria-pressed")==="true"'):press(p.locator('[data-w626-f="5"]'))
            ev('SET.k21cin=false;K21.go=1;HAZIR297.kur(null);1')
            press(p.locator('[data-w626-go]'))
            p.wait_for_function("()=>qa962(\"Z?.kind==='dungeon'&&Z.floor===5\")",polling=100,timeout=90000)
            assert not errors,errors
            print('PASS',cls,w,h,'guide native movement & interaction, locked service, unchanged preview/save, exact tier stats, native floor entry, no page errors',flush=True)
            ctx.close()
