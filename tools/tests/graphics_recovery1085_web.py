#!/usr/bin/env python3
"""Real r147/WebGL2 loss/restore with moving skinned and batched geometry.
Use KM_CHROMIUM for a custom executable. --old-ref SHA replays older source.
No remote assets, live accounts, audio or GPU timer extension required.
"""
import argparse
import functools
import http.server
import json
import threading
import os
from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
ap = argparse.ArgumentParser()
ap.add_argument('--old-ref', help='Optional historical revision for A/B reproduction')
ap.add_argument('--game', choices=['sovalye', 'cadi'], help='Also test actual game entry, GLB rig and dungeon (requires built index and assets)')
args = ap.parse_args()

def source(path):
    if args.old_ref:
        return subprocess.check_output(['git', 'show', f'{args.old_ref}:{path}'], cwd=ROOT, text=True)
    return (ROOT / path).read_text()

with sync_playwright() as p:
    kw = dict(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    if os.getenv('KM_CHROMIUM'):
        kw['executable_path'] = os.environ['KM_CHROMIUM']
    browser = p.chromium.launch(**kw)
    page = browser.new_page()
    errors = []
    invalid = []
    page.on('pageerror', lambda e: errors.append(getattr(e,'stack',None) or str(e)))
    page.on('console', lambda m: invalid.append(m.text) if 'WebGL: INVALID' in m.text else None)
    page.set_content('<canvas id="canvas"></canvas>')
    page.add_script_tag(path=str(ROOT / 'vendor/three-r147/build/three.min.js'))
    page.add_script_tag(content="""var renderer=new THREE.WebGLRenderer({canvas:document.querySelector('#canvas'),antialias:false,preserveDrawingBuffer:true});
    renderer.setSize(96,96,false);
    var scene=new THREE.Scene(),MODE='play',Z={enemies:[],group:new THREE.Group()},camera=new THREE.OrthographicCamera(-2,2,2,-2,.1,10);
    scene.add(Z.group);camera.position.z=5;
    var render=()=>renderer.render(scene,camera),YONTU760={GEO:new Map()},MUREKKEP708;
    var gl=renderer.getContext();if(!renderer.capabilities.isWebGL2||!gl.getExtension('WEBGL_lose_context'))throw Error('WebGL2/context-loss test unavailable');
    function make(x,clr){
      const g=new THREE.BoxGeometry(.65,.65,.65),n=g.attributes.position.count;
      const si=new Uint16Array(n*4),sw=new Float32Array(n*4);
      for(let i=0;i<n;i++)sw[i*4]=1;
      g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));
      const mat=new THREE.MeshStandardMaterial({emissive:clr,color:0});
      const mesh=new THREE.SkinnedMesh(g,mat),bone=new THREE.Bone(),root=new THREE.Group();
      mesh.add(bone);mesh.bind(new THREE.Skeleton([bone]));mesh.frustumCulled=false;root.position.x=x;root.add(mesh);return{mesh,bone,g,root};
    }
    var hero=make(-1,0xff0000),enemy=make(.55,0x00ff00);
    scene.add(hero.root);Z.group.add(enemy.root);Z.enemies=[{rig:{root:enemy.root,y760:enemy.mesh}}];YONTU760.GEO.set('nativeEnemy',{G:enemy.g});
    var oldPR=renderer.properties;
    window.frame=()=>{render();const bytes=new Uint8Array(96*96*4);gl.readPixels(0,0,96,96,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
      let count=[0,0],sum=[0,0];for(let i=0;i<bytes.length;i+=4){for(let k=0;k<2;k++)if(bytes[i+k]>180&&bytes[i+1-k]<40){count[k]++;sum[k]+=(i/4)%96;}}
      return {bytes,center:sum.map((v,i)=>v/count[i]),count,error:gl.getError(),batch:__km1011().n};};
    window.sample=(x)=>{hero.bone.position.x=enemy.bone.position.x=x;const v=frame();
      __km1010(false);__km1011(false);const n=frame();__km1010(true);__km1011(true);
      let diff=0;for(let i=0;i<v.bytes.length;i++)diff+=v.bytes[i]!==n.bytes[i];
      return {center:v.center,count:v.count,error:v.error,nativeError:n.error,diff,batch:v.batch,
        masks:hero.mesh.layers.mask===1&&enemy.mesh.layers.mask===1};
    };
    """)
    for name in ('1010_kalabalik.js','1011_toplu_govde.js'):
        page.add_script_tag(content=source('src/js/x/'+name))

    # Prime the native texture cache; then use consecutive optimized frames,
    # not native fallback on each sample (which could hide a frozen texture).
    page.evaluate("()=>{frame();frame();frame();}")
    checks=[]
    for cycle in range(3):
        if cycle:
            page.evaluate("""()=>{window.testLost=false;window.testRestored=false;oldPR=renderer.properties;
              renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();testLost=true;},{once:true});
              renderer.domElement.addEventListener('webglcontextrestored',()=>{testRestored=true;},{once:true});renderer.forceContextLoss();}""")
            page.wait_for_function('window.testLost',timeout=10000)
            page.wait_for_timeout(250)
            page.evaluate('renderer.forceContextRestore()')
            page.wait_for_function('window.testRestored',timeout=10000)
            assert page.evaluate('renderer.properties!==oldPR'), 'Three property cache was not replaced'
        data=page.evaluate("""()=>[-.15,.05,.25,.4].map(x=>{hero.bone.position.x=enemy.bone.position.x=x;let a=frame();delete a.bytes;return a})""")
        parity=page.evaluate('()=>sample(.4)')
        print(f'generation {cycle}: {data}; native parity: {parity}',flush=True)
        checks.append(all(x['error']==0 and x['batch']==1 and min(x['count'])>100 for x in data))
        checks.append(all(data[-1]['center'][i]-data[0]['center'][i]>10 for i in range(2)))
        checks.append(parity['nativeError']==0 and parity['diff']==0 and parity['masks'])
    assert all(checks), f'graphics recovery or pixel parity failed: {checks}'
    assert not invalid and not errors, f'WebGL/page errors: {invalid[:5]} / {errors[:5]}'
    browser.close()
print('PASS: initial + 2 real restored contexts, moving skins, exact native RGBA parity and zero WebGL errors.')

# An actual r147 link can lose its context before the DOM event. Its debug
# shader log is then null: the historical native .trim() crashes. Healthy
# exceptions must not be hidden by the recovery-only guard.
with sync_playwright() as p:
    browser=p.chromium.launch(**kw)
    for method in ('compile','render'):
        for mode in ('healthy','lost'):
            page=browser.new_page()
            page.set_content('<canvas id="canvas"></canvas>')
            page.add_script_tag(path=str(ROOT/'vendor/three-r147/build/three.min.js'))
            page.add_script_tag(content="""var renderer=new THREE.WebGLRenderer({canvas:document.querySelector('#canvas')});
              renderer.setSize(96,96,false);
              var scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(),gl=renderer.getContext();
              camera.position.z=3;scene.add(new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial()));
              var loop=()=>{},last=0,drsTick=()=>{},updatePad=()=>{},render=()=>renderer.render(scene,camera),resize=()=>{},
              MODE='title',P=null,Z=null,composer=null,NET={on:false},wake10={native:false},SET={lang:'tr'},
              renderSafe03=false,HIGH=false,MID=true,TV10=false,autoMobile03=false;""")
            page.add_script_tag(content=source('src/js/cekirdek/69_fps.js'))
            result=page.evaluate("""([method,mode])=>{let hit=false;const native=gl.getProgramInfoLog;
              gl.getProgramInfoLog=function(pr){hit=true;if(mode==='lost')renderer.forceContextLoss();else throw Error('healthy shader sentinel');return native.call(this,pr);};
              let error=null;try{renderer[method](scene,camera);}catch(e){error=String(e);}return{hit,lost:gl.isContextLost(),error};}""",[method,mode])
            assert result['hit'], (method,mode,'shader log was not reached')
            assert result['lost']==(mode=='lost'),(method,mode,result)
            assert result['error']==(None if mode=='lost' else 'Error: healthy shader sentinel'),(method,mode,result)
            print(f'interrupted {method}/{mode}: {result}',flush=True)
            page.close()
    browser.close()
print('PASS: native interrupted compile/render ignore only actual context loss; healthy shader errors still throw.')

# Optional real game path, intentionally slower than the isolated pixel gate.
if args.game:
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
    srv.handle_error = lambda *a: None
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        browser = p.chromium.launch(**kw)
        ua=('Mozilla/5.0 (iPad; CPU OS 17_6 like Mac OS X) AppleWebKit/605.1.15 CriOS/130.0.0.0 Mobile/15E148 Safari/604.1' if args.game=='cadi' else 'Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36')
        context = browser.new_context(viewport={'width':1024,'height':768} if args.game=='cadi' else {'width':851,'height':393},has_touch=True,is_mobile=True,
                                      user_agent=ua,service_workers='block',device_scale_factor=1)
        # No real account, cloud writes, or remote requests; local test only.
        context.route('**/*',lambda r:r.continue_() if r.request.url.startswith(f'http://127.0.0.1:{srv.server_port}/') and not r.request.url.endswith('.mp3') else r.abort())
        page=context.new_page()
        page_errors=[];gl_errors=[]
        page.on('pageerror',lambda e:page_errors.append(getattr(e,'stack',None) or str(e)))
        page.on('console',lambda m:gl_errors.append(m.text) if 'WebGL: INVALID' in m.text else None)
        page.add_init_script("""window.__actual1085=false;localStorage.setItem('km_t63','5');localStorage.setItem('km2set',JSON.stringify({q:'mid',netlik:'dengeli',sound:false}));
          for(const C of[WebGL2RenderingContext,WebGLRenderingContext])for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){
            const f=C.prototype[k];if(f)C.prototype[k]=function(){if(window.__actual1085)return f.apply(this,arguments);};}""")
        page.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr',wait_until='commit')
        ev=lambda s:page.evaluate('s=>window.__ev(s)',s)
        page.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=90000)
        ev(f"SHIP176.pass=1;intro27Start=d=>{{d&&d();return true}};startGame(newPlayer('{args.game}','QA',0),true);1")
        page.wait_for_function("()=>__ev(\"!!P?.rig?.kg170?.yb686&&MODE==='play'\")",timeout=90000)
        ev("P.maxFloor=1;enterFloor(1,453);1")
        page.wait_for_function("()=>__ev(\"Z.kind==='dungeon'&&MODE==='play'\")",timeout=90000)
        page.wait_for_function("()=>!(document.querySelector('#kmWellLoad297')?.getClientRects().length)",timeout=90000)
        ev("setInterval(()=>{FGOV.grace=Infinity;P.hp=ST.maxHp;P.ifr=9},150);1")
        ev("""window.__GFX1085={lost:0,recovered:0};
          renderer.domElement.addEventListener('webglcontextlost',()=>__GFX1085.lost++);
          renderer.domElement.addEventListener('webglcontextrestored',()=>__GFX1085.recovered++);
          window.__snap1085=()=>{const GL=renderer.getContext(),prior=GL.getError();self.__actual1085=true;
          try{render();const w=GL.drawingBufferWidth,h=GL.drawingBufferHeight,px=new Uint8Array(w*h*4),r=P.rig;
            GL.readPixels(0,0,w,h,GL.RGBA,GL.UNSIGNED_BYTE,px);let non=0,C=new Set(),bodies=0;
            for(let i=0;i<px.length;i+=4){if(px[i]+px[i+1]+px[i+2]>30)non++;if(C.size<256)C.add((px[i]<<16)|(px[i+1]<<8)|px[i+2]);}
            const linked=o=>{for(let n=o;n;n=n.parent){if(!n.visible)return false;if(n===r.root)return true;}return false;};
            r.root.traverse(o=>{if(o.isSkinnedMesh&&o.name==='yg_govde'&&linked(o))bodies++;});
            return {prior,error:GL.getError(),non,colors:C.size,body:bodies,root:r.root.visible,
              weaponEquipped:!!P.eq?.weapon,weaponHeld:!!r.weapon&&linked(r.weapon),partial:__km1010().dok,full:__km1010().tam,
              batch:__km1011().n,cls:P.cls,level:P.lvl,gold:P.gold,floor:Z.floor};
          }finally{self.__actual1085=false;}};1""")
        def sample(label):
            s=json.loads(ev('JSON.stringify(__snap1085())'))
            print(f'{args.game} {label}: {s}',flush=True)
            assert s['prior'] in (0, 37442) and s['error']==0 and s['non']>100 and s['colors']>=32
            assert s['body']>0 and s['root'] and (not s['weaponEquipped'] or s['weaponHeld'])
            return s
        for i in range(2):
            before=sample(f'before loss {i+1}')
            ev("""(()=>{let S=AKICI706.S;S.q={stale:true};S.ex={stale:true};S.acik=1;S.gpu=51;S.bos=10;
              const t=performance.now();while(performance.now()-t<350){};renderer.forceContextLoss();return 1;})()""")
            page.wait_for_function(f"()=>__ev('__GFX1085.lost==={i+1}')",timeout=30000)
            loss=json.loads(ev("JSON.stringify({paused:GFX69.lost,overlay:!!document.querySelector('#gfxRepair69'),q:AKICI706.S.q,ex:AKICI706.S.ex===undefined,active:AKICI706.S.acik,gpu:AKICI706.S.gpu})"))
            assert loss==dict(paused=True,overlay=True,q=None,ex=True,active=0,gpu=0),loss
            page.wait_for_timeout(250)
            ev("self.__actual1085=true;renderer.forceContextRestore();1")
            page.wait_for_function(f"()=>__ev('__GFX1085.recovered==={i+1}&&!GFX69.lost&&!GFX69.recover&&(GFX69.recovered|0)==={i+1}')",timeout=90000)
            assert not page.locator('#gfxRepair69').count()
            after=sample(f'after loss {i+1}')
            assert after['full']>before['full'], 'Native textures did not reinitialize after loss'
            assert all(after[k]==before[k] for k in ('cls','level','gold','floor')), 'Context recovery changed gameplay identity/progress'
        assert not page_errors and not gl_errors,(page_errors[:5],gl_errors[:5])
        browser.close()
    srv.shutdown()
    print(f'PASS: actual {args.game} dungeon, live body/weapon, 2 recoveries, preserved progress and zero WebGL/page errors.')
