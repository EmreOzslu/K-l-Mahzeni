#!/usr/bin/env python3
"""Real local HUD: layout metrics, repeated native CSS animation, audio count.
Run KM_CHROME=/path/chrome python3 tools/tests/fps_ready09_web.py [--mobile] [--reduce].
No real account, external requests or save writes.
"""
import os,sys,json,inspect
from pathlib import Path
import p45_reconcile_paired96_web as p

code=inspect.getsource(p.run)
if '--mobile' in sys.argv:
    code=code.replace("viewport={'width':640,'height':360},device_scale_factor=1,service_workers='block'","viewport={'width':851,'height':393},device_scale_factor=1,service_workers='block',has_touch=True,is_mobile=True,user_agent='Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 Chrome/124.0 Mobile Safari/537.36'")
    p.SETUP=p.SETUP.replace("newPlayer('sovalye'","newPlayer('cadi'")
code=code[:code.index('        ev(FLOOR)')]+'''
        if '--reduce' in sys.argv: page.emulate_media(reduced_motion='reduce')
        ev(FLOOR)
        page.wait_for_function("()=>__ev(`Z?.kind==='dungeon'&&Z.floor===1`)",timeout=90000)
        page.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000)
        ev("document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());FGOV.grace=Infinity;1")
        cdp=ctx.new_cdp_session(page);cdp.send("Performance.enable")
        ev("""window.qaReadyFast=readyFlash09;window.qaReadySlow=el=>{el.classList.remove('ready');void el.offsetWidth;el.classList.add('ready')};window.qaSfx=sfx;window.qaSfxCount=0;sfx=function(k){if(k==='ready')qaSfxCount++;return qaSfx.apply(this,arguments)};1""")
        def meter(mode):
            ev("readyFlash09=window.qaReady"+mode+";for(let i=0;i<5;i++){const e=document.getElementById('s'+i);e.classList.remove('ready','ready-alt09');delete e._readyT09;}qaSfxCount=0;document.body.offsetWidth;1")
            a=cdp.send("Performance.getMetrics")
            v=ev("""(()=>{const desc=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'offsetWidth');let reads=0;Object.defineProperty(HTMLElement.prototype,'offsetWidth',{...desc,get(){if(this.id&&/^s[0-4]$/.test(this.id))reads++;return desc.get.call(this)}});const t=performance.now();for(let j=0;j<20;j++){T+=1/60;for(const k of P.load)if(k)P.cds[k]=.01;hud(.016);if(document.body.classList.contains('mob'))hud(.016);T+=1/60;for(const k of P.load)if(k)P.cds[k]=0;hud(.016);if(document.body.classList.contains('mob'))hud(.016);}Object.defineProperty(HTMLElement.prototype,'offsetWidth',desc);return {reads,ms:performance.now()-t,sfx:qaSfxCount,slots:P.load.map((k,i)=>{const e=document.getElementById('s'+i);return [k,e.className.replace(/ ready-alt09/g,''),e.innerHTML,e.title,e.getAttribute('aria-label'),e.style.cssText]}),state:[P.hp,P.mp,P.gold,P.xp]}})()""")
            z=cdp.send("Performance.getMetrics")
            d={m['name']:m['value'] for m in z['metrics']};f={m['name']:m['value'] for m in a['metrics']}
            return {'v':v,'metrics':{k:d[k]-f[k] for k in ['LayoutCount','RecalcStyleCount','LayoutDuration','RecalcStyleDuration']}}
        samples=[]
        for j in range(4):
            if j%2: b,a=meter('Fast'),meter('Slow')
            else: a,b=meter('Slow'),meter('Fast')
            assert a['v']['sfx']>0 and a['v']['sfx']==b['v']['sfx'] and a['v']['slots']==b['v']['slots'] and a['v']['state']==b['v']['state'],(a,b)
            assert a['v']['reads']==a['v']['sfx'] and b['v']['reads']==0 and b['metrics']['LayoutCount']<a['metrics']['LayoutCount'],(a,b)
            samples.append([[q['v']['ms'],q['v']['reads'],q['v']['sfx'],q['metrics']] for q in (a,b)])
        # Actual HUD slots, comparison of both keyframes including restart
        # while previous flash is active or finished. Native animations paused
        # at fixed times and sampled; CSS animation name intentionally differs.
        visual=ev("""(()=>{readyFlash09=qaReadyFast;const slot=document.getElementById(document.body.classList.contains('mob')?'s1':'s0'),legacy=document.createElement('button');legacy.className='sk';legacy.style.cssText='position:absolute;left:20px;top:20px;width:40px;height:40px';document.body.appendChild(legacy);let count=0,checks=[];function reset(e){e.classList.remove('ready','ready-alt09');delete e._readyT09;void e.offsetWidth;void getComputedStyle(e,e===slot?'::after':null).animationName;document.getAnimations();}function anim(e){const sty=getComputedStyle(e,e===slot?'::after':null);void sty.opacity;const q=document.getAnimations().filter(a=>a.effect?.target===e&&/^(rdy|hsr)(09)?$/.test(a.animationName));if(q.length!==1)throw Error('ready anim count '+q.length+' '+e.className+' '+JSON.stringify([sty.animationName,sty.animationDuration,sty.animationPlayState,sty.visibility,sty.opacity,document.getAnimations().map(a=>[a.animationName,a.effect?.target?.id]).filter(a=>a[0]==='hsr'||a[0]==='hsr09')]));return q[0]}function sample(e,a){a.pause();const z=[];for(const t of [0,75,150,300,500,550]){a.currentTime=t;const s=getComputedStyle(e,e===slot?'::after':null);z.push([s.opacity,s.transform,s.boxShadow,s.animationDuration,s.animationTimingFunction,s.animationFillMode,s.pointerEvents,s.borderRadius,s.inset]);}return z;}for(const e of [slot,legacy]){reset(e);qaReadySlow(e);const ref=sample(e,anim(e));reset(e);T+=1/60;readyFlash09(e);let a=anim(e);for(let j=0;j<6;j++){const s=sample(e,a);if(JSON.stringify(s)!==JSON.stringify(ref))throw Error('visual mismatch '+e.className+' '+JSON.stringify([s,ref]));count++;const previous=a;T+=1/60;readyFlash09(e);a=anim(e);if(a===previous)throw Error('not restarted');checks.push(a.animationName);}const prev=a;readyFlash09(e);a=anim(e);if(a===prev)throw Error('same-frame restart failed');if(JSON.stringify(sample(e,a))!==JSON.stringify(ref))throw Error('same-frame visual mismatch');count++;}legacy.remove();sfx=qaSfx;return {count,checks,slot:slot.className,state:[P.hp,P.mp,P.gold,P.xp]}})()""")
        assert visual['count']==14 and not errors,(visual,errors)
        # Same real CSS and skill artwork in an isolated fixed test layer:
        # full HUD/canvas can have unrelated clock/compositor changes.
        ev("""(()=>{const e=document.getElementById(document.body.classList.contains('mob')?'s1':'s0');const h=document.createElement('div');h.id='qaReadyLayer';h.style.cssText='position:fixed;z-index:2147483647;left:20px;top:20px;width:160px;height:160px;background:#191513;display:grid;place-items:center;pointer-events:none';const b=e.cloneNode(true);b.id='qaReadySlot';b.classList.remove('ready','ready-alt09');b.style.cssText+=';position:relative!important;left:auto!important;top:auto!important;right:auto!important;bottom:auto!important;transform:none!important;transition:none!important';h.appendChild(b);document.body.appendChild(h);for(const a of document.getAnimations())a.pause();return 1})()""")
        clip=page.locator('#qaReadyLayer').bounding_box();assert clip and clip['width']>0
        pixels=[]
        import io
        from PIL import Image
        for t in (75,75,150,300,500):
            frames=[]
            for mode in ('Slow','Fast'):
                ev("(()=>{const e=document.getElementById('qaReadySlot');e.classList.remove('ready','ready-alt09');delete e._readyT09;void e.offsetWidth;void getComputedStyle(e,'::after').animationName;document.getAnimations();T+=1/60;qaReady"+mode+"(e);if('"+mode+"'==='Fast'){void e.offsetWidth;void getComputedStyle(e,'::after').opacity;T+=1/60;qaReadyFast(e);}void getComputedStyle(e,'::after').opacity;const a=document.getAnimations().find(a=>a.effect?.target===e&&/^(hsr)(09)?$/.test(a.animationName));if(!a)throw Error('flash missing');a.pause();a.currentTime="+str(t)+";return a.animationName})()")
                page.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
                data=page.screenshot(clip=clip)
                frames.append(Image.open(io.BytesIO(data)).convert('RGBA').tobytes())
            if not pixels: pixels.append(0) # first capture warms compositor
            else:
                assert frames[0]==frames[1],('ready pixels differ',t)
                pixels.append(len(frames[0]))
        ev("document.getElementById('qaReadyLayer').remove();1")
        visual['pixelBytes']=pixels
        print(json.dumps({'samples':samples,'visual':visual,'errors':errors}),flush=True)
        ctx.close()
'''
p.sys=sys
exec(code,p.__dict__)
with p.sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ.get('KM_CHROME') or os.environ.get('KM_CHROMIUM'),args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
    p.run(b,Path(__file__).resolve().parents[2])
