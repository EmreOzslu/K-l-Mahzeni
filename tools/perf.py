#!/usr/bin/env python3
"""60 FPS şiarı: performans kapısı. Yazılım çizicide (fragman maliyetini iyi yansıtır) kale ve zindanı 12 sn çizer, kare sayısı ve çizim çağrısını denetler.
Kullanım: python3 tools/perf.py [-v] [--war] [--intro]   (--war: +60 düşmanlı savaş sahnesi; --intro: giriş sinematiği; kale artık sinematik bitince ölçülür. 'oyun JS' = kare başına GL çizimi dışındaki JS; >16 ms JS = kesin kare kaybı, en çok 2; >8 ms bilgi amaçlı (yazılım çizicide gürültülü))   (-v: kare başına JS ve geometri dökümü). Çıkış kodu: eşik altındaysa 1."""
import asyncio, functools, http.server, socketserver, threading, os, sys, glob, json
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT)); threading.Thread(target=s.serve_forever,daemon=True).start()
W,H=851,393
PRE=''
POSTEV='FGOV.grace=Infinity'  # yönetici dondurulur: ham maliyet ölçülür
GATE={'town':35,'dun':60,'war':30,'intro':30}  # war: zindanda +60 düşman (yalnız --war ile); çağrı kapısı 700 = gerileme kapısı (2026-12-03: 627), hedef 420 için düşman instancing gerekir      # yazılım çizicide 12 sn'de asgari kare (orta kalite, DPR 1, 851x393); çok altı = 60 FPS şiarına aykırı
HOOK="""(()=>{const T={},N={};window.__T=T;window.__N=N;
const wrap=(name)=>{try{const f=eval(name);if(typeof f!=='function'||f.__w)return;const g=function(){const t=performance.now();try{return f.apply(this,arguments);}finally{T[name]=(T[name]||0)+performance.now()-t;N[name]=(N[name]||0)+1;}};g.__w=1;eval(name+'=g');}catch(e){}};
['render','updateLabels','hud','updateDN','updateCamera','updatePlayerVisual','updateLights','updateEnemies','updateProj','updateFx','animRigs','stepAnims'].forEach(wrap);
XTICK.forEach((f,i)=>{if(f.__w)return;const k='X'+i+':'+f.toString().replace(/\\s+/g,' ').slice(0,50);XTICK[i]=function(dt){const t=performance.now();try{return f.apply(this,arguments);}finally{T[k]=(T[k]||0)+performance.now()-t;N[k]=(N[k]||0)+1;}};XTICK[i].__w=1;});
try{const um=scene.updateMatrixWorld.bind(scene);scene.updateMatrixWorld=function(f){const t=performance.now();um(f);T['scene.updateMatrixWorld']=(T['scene.updateMatrixWorld']||0)+performance.now()-t;N['scene.updateMatrixWorld']=(N['scene.updateMatrixWorld']||0)+1;};}catch(e){}
try{const r=renderer.render.bind(renderer);renderer.render=function(a,b){const t=performance.now();r(a,b);T['GL.render']=(T['GL.render']||0)+performance.now()-t;N['GL.render']=(N['GL.render']||0)+1;};}catch(e){}
try{const c=composer&&composer.render?composer.render.bind(composer):null;if(c)composer.render=function(){const t=performance.now();c.apply(this,arguments);T['composer']=(T['composer']||0)+performance.now()-t;N['composer']=(N['composer']||0)+1;};}catch(e){}
try{const L0=eval('loop');const g=function(now){const t=performance.now(),g0=T['GL.render']||0;try{return L0.apply(this,arguments);}finally{const d=performance.now()-t-((T['GL.render']||0)-g0);if(d>.08)(window.__J=window.__J||[]).push(d);}};eval('loop=g');}catch(e){}
return 1})()"""
async def one(FLOOR):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0],args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        mob=W<1000
        ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=mob,device_scale_factor=float(os.environ.get('KM_DPR','1')),has_touch=mob,user_agent='Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 Chrome/124.0 Mobile Safari/537.36' if mob else None)
        pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
        await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');"+PRE)
        await pg.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html'+(os.environ.get('KM_Q') and '?'+os.environ['KM_Q'] or ''))  # KM_Q=c1091=0 → modül A/B; await pg.wait_for_timeout(4000)
        ev=lambda c: pg.evaluate('c=>window.__ev(c)',c)
        clean="(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
        await ev(clean); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1500)
        await pg.wait_for_selector('#cName',state='visible',timeout=120000); await pg.fill('#cName','QA')
        await pg.evaluate("()=>document.querySelector('#cGo').click()")
        if FLOOR!='intro': await pg.locator('#shipIntro176 .shipSkip176').click(timeout=60000)
        await pg.wait_for_timeout(5000); await ev(clean)
        if FLOOR!='intro': await ev("(()=>{try{if(typeof KAM1087!=='undefined')KAM1087.S.bek=false;if(typeof IN27!=='undefined'&&IN27.on)end27();}catch(e){}return 1})()"); await pg.wait_for_timeout(1500); await ev(clean)  # kale = gerçek oynanış (giriş sinematiği ayrı senaryo: intro)
        if FLOOR not in('town','intro'):
            await ev("(()=>{enterFloor(2,55);return 1})()"); await pg.wait_for_timeout(1500)
            await pg.wait_for_function("()=>{const k=document.querySelector('#kmWellLoad297');return !k||k.hidden}",timeout=90000); await pg.wait_for_timeout(4500); await ev(clean)  # oyun ölçülür, yükleme kartı değil
        if os.environ.get('KM_EV0'): await ev('(()=>{'+os.environ['KM_EV0']+';return 1})()')  # deney: savaş doğumundan önce (ör. SET.x=false)
        if FLOOR=='war':
            await ev("(()=>{const ks=Object.keys(ENEMY).filter(k=>!ENEMY[k].boss).slice(0,6);for(let i=0;i<60;i++){const a=i*2.4,r=4+(i%6);try{spawnEnemy(Z,ks[i%ks.length],P.x+Math.cos(a)*r,P.z+Math.sin(a)*r,i%9===0?2:0);}catch(e){}}return Z.enemies.length})()"); await pg.wait_for_timeout(2500)
        if POSTEV: await ev('(()=>{'+POSTEV+';return 1})()')
        await ev(HOOK); await pg.wait_for_timeout(2500)
        await ev("(()=>{for(const k in window.__T){window.__T[k]=0;window.__N[k]=0}window.__J=[];return 1})()")
        t0=await pg.evaluate("()=>performance.now()"); await pg.wait_for_timeout(12000); t1=await pg.evaluate("()=>performance.now()")
        r=json.loads(await ev("JSON.stringify({T:window.__T,N:window.__N,q:[typeof QL!=='undefined'?QL:null,TX12&&TX12.q&&TX12.q.value],lv:FGOV.lv,ema:FGOV.ema,en:Z&&Z.enemies?Z.enemies.length:0})"))
        fr=r['N'].get('render',r['N'].get('GL.render',1)); 
        rows=sorted(r['T'].items(),key=lambda kv:-kv[1])
        for k,v in (rows[:16] if '-v' in sys.argv else []):
            n=max(1,r['N'].get(k,1)); print(f'{v/fr:7.2f} ms/kare  ({v/n:6.2f} ms/çağrı ×{n})  {k}')
        J=sorted(json.loads(await ev("JSON.stringify(window.__J||[])")) or [0]); r['J']=(J[len(J)//2],J[int(len(J)*.95)],J[-1],sum(1 for x in J if x>8),sum(1 for x in J if x>16))
        info=json.loads(await ev("JSON.stringify({calls:renderer.info.render.calls,tris:renderer.info.render.triangles,geo:renderer.info.memory.geometries,tex:renderer.info.memory.textures,prog:renderer.info.programs?renderer.info.programs.length:0,shadow:renderer.shadowMap.enabled,pr:renderer.getPixelRatio(),objs:(()=>{let n=0,v=0,m=0,im=0;scene.traverse(o=>{n++;if(o.visible)v++;if(o.isMesh){m++;if(o.isInstancedMesh)im++}});return [n,v,m,im]})(),lights:(()=>{let n=0;scene.traverse(o=>{if(o.isLight)n++});return n})(),post:!!composer})"))
        br=json.loads(await ev("JSON.stringify((()=>{const g=new Map();let cam=null;scene.traverse(o=>{if(!o.isMesh||!o.visible)return;let v=true,p=o.parent;while(p){if(!p.visible){v=false;break}p=p.parent}if(!v)return;const geo=o.geometry;const idx=geo.index?geo.index.count/3:geo.attributes.position.count/3;const inst=o.isInstancedMesh?o.count:1;const k=(geo.type||'')+':'+geo.uuid.slice(0,4)+':'+(o.material.type||'')+(Array.isArray(o.material)?'[]':'');const e=g.get(k)||{tri:0,meshes:0,inst:0,idx};e.tri+=idx*inst;e.meshes++;e.inst+=inst;g.set(k,e)});return [...g.entries()].sort((a,b)=>b[1].tri-a[1].tri).slice(0,14).map(([k,v])=>[k,Math.round(v.tri),v.meshes,v.inst,Math.round(v.idx)])})())"))
        for g_ in (br if '-v' in sys.argv else []): print('  GEO',g_)
        who=json.loads(await ev("JSON.stringify((()=>{const out=[];scene.traverse(o=>{if(!o.isMesh||!o.isInstancedMesh||out.length>8)return;const g=o.geometry;const n=g.index?g.index.count/3:g.attributes.position.count/3;if(n<2500)return;g.computeBoundingBox();const b=g.boundingBox;out.push({n,cnt:o.count,name:o.name,ud:Object.keys(o.userData||{}).slice(0,6),par:o.parent&&o.parent.name,sz:[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z].map(x=>+x.toFixed(1)),col:o.material.color&&o.material.color.getHexString(),map:!!o.material.map})});return out})())"))
        for w_ in (who if '-v' in sys.argv else []): print('  WHO',w_)
        await b.close()
        return fr,r,info
async def main():
    bad=0
    for f in ('town','dun')+(('war',) if '--war' in sys.argv else ())+(('intro',) if '--intro' in sys.argv else ()):
        if os.environ.get('KM_ONLY') and f not in os.environ['KM_ONLY'].split(','): continue  # deney: yalnız seçili senaryolar
        fr,r,info=await one(f)
        ok=fr>=GATE[f] and info['calls']<=(500 if f in('town','intro') else 700 if f=='war' else 260) and r['J'][4]<=2
        print(f"{'✔' if ok else '✘'} perf {f}: {fr} kare/12 sn (asgari {GATE[f]}) · çizim çağrısı {info['calls']} · üçgen {info['tris']//1000}K · JS render {r['T'].get('render',0)/max(1,fr):.1f} ms/kare · oyun JS p50 {r['J'][0]:.1f} / p95 {r['J'][1]:.1f} / en çok {r['J'][2]:.0f} ms · >8 ms {r['J'][3]} · >16 ms takılma {r['J'][4]}")
        bad+=not ok
    sys.exit(1 if bad else 0)
asyncio.run(main())
