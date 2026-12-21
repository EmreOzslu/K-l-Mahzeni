#!/usr/bin/env python3
"""Exercise real keyboard and touch casts against compiled Ashbelow, with player-only WebGL frames.
Fresh isolated profiles, local assets only, no socket forwarding. The test starts a
floor-1 fixture using production factories; it is not a complete gameplay replay."""
import argparse, json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('game',type=Path)
parser.add_argument('chrome')
modes=parser.add_mutually_exclusive_group()
modes.add_argument('--keyboard-only',action='store_true')
modes.add_argument('--touch-only',action='store_true')
args=parser.parse_args()
root=args.game.resolve()
chrome=args.chrome
html = (root / 'index.html').read_text(encoding='utf-8')
i = html.rfind('})();')
assert i >= 0
html = html[:i] + '\nwindow.__ka455=s=>eval(s);window.__qaNoGameLoop=f=>f===loop;\n' + html[i:]

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def copyfile(self,*args):
        try: super().copyfile(*args)
        except (ConnectionError,BrokenPipeError): pass

SETUP = """(fixture => {
 const [cls,skill] = fixture;
 P = newPlayer(cls,'Mocap QA');
 MODE='play'; SET.k21cin=false;
 P.load=[CLASSES[cls].load[0],skill,null,null,null];
 buildPlayerRig();enterFloor(1,101);
 // Static scene: leave all real producers in place but avoid another actor changing the fixture.
 if(Z.group)Z.group.visible=false;
 calcStats();P.hp=ST.maxHp;P.mp=ST.maxMp;
 INP.mv.x=0;INP.mv.z=0;INP.hold.fill(false);
 renderer.setSize(448,252,false);
 MOCAP588.tick(1/60);
 document.body.focus();
 return {cls,kind:Z.kind,skill,mp:P.mp,q:QL};
})"""

TRACE = """(() => {
 const M=MOCAP455,K=P.rig.kg170, trace={draws:[],hits:[]};
 const original=M.draw;
 M.draw=function(k,u){
   const B=this.bones(k), before=B.map(b=>b.quaternion.clone()), key=this.cur?.k;
   const out=original.apply(this,arguments);
   const delta= B.length ? Math.max(...B.map((b,i)=>b.quaternion.angleTo(before[i]))) : 0;
   trace.draws.push({key,u,bones:B.length,delta});
   return out;
 };
 ON.add('skill',idx=>trace.hits.push({idx,key:P.load[idx],clip:M.cur?.k??null,stamp:P.actStamp}),-9999,'qa455');
 const at=P.rig.root.getWorldPosition(new THREE.Vector3());
 const qaCam=new THREE.PerspectiveCamera(37,448/252,.04,12);
 qaCam.position.set(at.x+.8,at.y+1.24,at.z+3.9);
 qaCam.lookAt(at.x,at.y+.96,at.z);qaCam.updateMatrixWorld(true);
 return window.__qaMocap455={trace, render(){renderer.render(scene,qaCam);return renderer.info.render.calls;}},true;
})()"""

def test(browser, origin, cls, skill, mode, input_kind='keyboard'):
    mobile=cls=='cadi'
    context=browser.new_context(viewport={'width':851,'height':393},is_mobile=mobile,has_touch=mobile,service_workers='block')
    errors=[]
    def route(r):
        url=r.request.url
        if url==origin:
            return r.fulfill(body=html,content_type='text/html; charset=utf-8')
        if url.startswith(origin+'assets/') or url.startswith(origin+'vendor/'):
            return r.continue_()
        return r.abort()
    context.route('**/*',route)
    context.route_web_socket('**/*',lambda _:None)
    page=context.new_page()
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda e:errors.append(e.text[:250]) if 'Shader Error' in e.text else None)
    page.add_init_script("""const f=requestAnimationFrame.bind(window);
      requestAnimationFrame=cb=>(cb.name==='loop'||window.__qaNoGameLoop?.(cb))?0:f(cb);
      let seed=42; Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
      localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));
      localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
      Element.prototype.requestFullscreen=()=>Promise.reject('qa');
    """)
    page.goto(origin,wait_until='domcontentloaded',timeout=45000)
    ev=lambda s: page.evaluate('s=>window.__ka455(s)',s)
    setup=ev(SETUP+'('+json.dumps([cls,skill])+')')
    assert setup['q']=='mid',setup
    page.wait_for_function("()=>window.__ka455(\"Z?.kind==='dungeon' && !!P?.rig?.kg170 && MOCAP588.st>=2\") && (document.querySelector('#kmWellLoad297')?.hidden ?? true)""",polling=100,timeout=40000)
    ev('Z.group.visible=false;calcStats();P.hp=ST.maxHp;P.mp=ST.maxMp;true')
    state=ev("({m588:MOCAP588.st,attached:!!P.rig.kg170?.s.parent})")
    assert state=={'m588':2,'attached':True},(cls,state,errors)
    ev('SET.mocap588='+('true' if mode=='full' else 'false')+';SET.mocap455='+('false' if mode=='off' else 'true')+';MOCAP588.stop();true')
    ev(TRACE)
    if input_kind=='touch':
        ev("""(()=>{for(const q of ['#startO','#s1intro','#dly5','#w4intro','#kmnew','#createO','#mainMenu'])document.querySelector(q)?.classList.add('hide');
           document.querySelector('#hud')?.classList.remove('hide');hud(0);window.__touchMP=P.mp;return true;})()""")
        page.locator('#s1').tap(timeout=10000)
        cast=ev("""(()=>({id:P.load[1],act:P.act,stamp:P.actStamp,skill:P.actSk===SKILLS[P.load[1]],
          cost:window.__touchMP-P.mp,dur:P.actDur,cd:P.cds[P.load[1]]||0,pending:!!P.pend}))()""")
    else:
        page.keyboard.press('Digit1')
        assert ev('!INP.hold[1] && TQ26.i===1'),(cls,mode,'one-shot key was not queued')
        cast=ev("""(()=>{const mp=P.mp;T+=1/60;last+=1000/60;
            const drain=XTICK.find(f=>f.toString().includes('TQ26.i<0'));if(!drain)throw Error('keyboard queue missing');
            drain(1/60);return {
            held:INP.hold[1],id:P.load[1],act:P.act, stamp:P.actStamp,skill:P.actSk===SKILLS[P.load[1]],cost:mp-P.mp,dur:P.actDur,
            cd:P.cds[P.load[1]]||0,pending:!!P.pend};})()""")
        assert ev('!INP.hold[1] && TQ26.i<0'),(cls,mode,'keyboard queue not consumed')
    assert cast['skill'] and cast['cost']>0 and cast['stamp']>=1 and cast['dur']>0,(cls,mode,cast,errors)
    out=ev("""(()=>{const dt=1/60, drawCalls=[];
        for(let f=0;f<84;f++){
            T+=dt;last+=dt*1000;updatePlayer(dt);updatePlayerVisual(dt);MOCAP588.tick(dt);
            if(f%4===0)drawCalls.push(window.__qaMocap455.render());
        }
        const tr=window.__qaMocap455.trace;
        return {tr,drawCalls,mp:P.mp,act:P.act,clip:!!MOCAP455.cur,projection:PROJ.length,skinErr:!!KG170.err};
    })()""")
    t=out['tr']
    assert len(t['hits'])==1 and t['hits'][0]['key']==skill and t['hits'][0]['stamp']==cast['stamp'],(t['hits'],cast)
    assert all(v>0 for v in out['drawCalls']) and not out['skinErr'] and not errors,(out['drawCalls'],errors)
    assert not out['clip'] and not out['act'],(cls,mode,out['clip'],out['act'])
    max_angle=max((r['delta'] for r in t['draws']),default=0)
    if mode=='fallback':
        expected={('sovalye','s_ezici'):'ezici',('cadi','c_atestopu'):'firlat'}[(cls,skill)]
        if t['hits'][0]['clip']!=expected or any(r['key']!=expected for r in t['draws']):
            raise AssertionError((cls,skill,'wrong fallback clip',expected,t['hits'][0]['clip']))
    if mode=='off': assert not t['draws'] and not t['hits'][0]['clip'],t
    else:
        assert t['draws'] and all(r['bones']==13 for r in t['draws']) and max_angle>0.01,t
        assert all(r['key'].startswith('588:')==(mode=='full') for r in t['draws']),t
    result=dict(cls=cls,skill=skill,mode=mode,input=input_kind,cost=cast['cost'],duration=cast['dur'],cooldown=cast['cd'],
        mp_at_end=out['mp'],rendered_frames=len(out['drawCalls']),draw_delta=max_angle,
        motion_samples=len(t['draws']),clip=t['hits'][0]['clip'],gl_calls=max(out['drawCalls']))
    print(json.dumps(result),flush=True)
    context.close()
    return result

with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root)) as srv,sync_playwright() as w:
    Thread(target=srv.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{srv.server_port}/'
    b=w.chromium.launch(executable_path=chrome,args=['--no-sandbox','--disable-crash-reporter','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    if not args.touch_only:
        for cls,skill in [('sovalye','s_ezici'),('cadi','c_atestopu')]:
            outcomes=[test(b,origin,cls,skill,mode) for mode in ['full','fallback','off']]
            for key in ['cost','duration','cooldown','mp_at_end']:
                assert max(r[key] for r in outcomes)-min(r[key] for r in outcomes)<1e-6,(cls,key,outcomes)
    if not args.keyboard_only:
        row=test(b,origin,'cadi','c_atestopu','full',input_kind='touch')
        assert row['cost']==9 and abs(row['duration']-.483)<1e-6,row
    b.close()
