#!/usr/bin/env python3
"""60 FPS şiarı: performans kapısı. Kare sayısı sabit tabanın altında kalırsa kırmızı yakmadan önce origin/main aynı makinede ölçülür; yalnız gerçek gerileme kırmızıdır (--kiyas: doğrudan kıyas). Yazılım çizicide (fragman maliyetini iyi yansıtır) kale ve zindanı 12 sn çizer, kare sayısı ve çizim çağrısını denetler.
Kullanım: python3 tools/perf.py [-v] [--war] [--intro] [--kiyas[=REF]]   (--war: +60 düşmanlı savaş sahnesi; --intro: giriş sinematiği; kale artık sinematik bitince ölçülür. 'oyun JS' = kare başına GL çizimi dışındaki JS; >16 ms JS = kesin kare kaybı, en çok 2; >8 ms bilgi amaçlı (yazılım çizicide gürültülü))   (-v: kare başına JS ve geometri dökümü; --profil: CPU profili). Çıkış kodu: eşik altındaysa 1."""
import asyncio, functools, http.server, socketserver, subprocess, tempfile, threading, os, sys, glob, json
from lib import oyun
from playwright.async_api import async_playwright
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ROOT=os.environ.get('KM_KOK') or REPO  # KM_KOK: kıyasta ölçülen öbür sürümün klasörü
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=socketserver.ThreadingTCPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT)); threading.Thread(target=s.serve_forever,daemon=True).start()
W,H=851,393
PRE=''
POSTEV='FGOV.grace=Infinity'  # yönetici dondurulur: ham maliyet ölçülür
GATE={'town':35,'dun':60,'war':30,'intro':30}  # war: zindanda +60 düşman (yalnız --war ile); çağrı kapısı 700 = gerileme kapısı (2026-12-03: 627), hedef 420 için düşman instancing gerekir      # yazılım çizicide 12 sn'de asgari kare (orta kalite, DPR 1, 851x393); çok altı = 60 FPS şiarına aykırı
HOOK="""(()=>{if(window.__T)return 0;/* aynı sayfada ikinci sahne: sayaçlar takılı */const T={},N={};window.__T=T;window.__N=N;
const wrap=(name)=>{try{const f=eval(name);if(typeof f!=='function'||f.__w)return;const g=function(){const t=performance.now();try{return f.apply(this,arguments);}finally{T[name]=(T[name]||0)+performance.now()-t;N[name]=(N[name]||0)+1;}};g.__w=1;eval(name+'=g');}catch(e){}};
['render','updateLabels','hud','updateDN','updateCamera','updatePlayerVisual','updateLights','updateEnemies','updateProj','updateFx','animRigs','stepAnims'].forEach(wrap);
XTICK.forEach((f,i)=>{if(f.__w)return;const k='X'+i+':'+f.toString().replace(/\\s+/g,' ').slice(0,50);XTICK[i]=function(dt){const t=performance.now();try{return f.apply(this,arguments);}finally{T[k]=(T[k]||0)+performance.now()-t;N[k]=(N[k]||0)+1;}};XTICK[i].__w=1;});
try{const um=scene.updateMatrixWorld.bind(scene);scene.updateMatrixWorld=function(f){const t=performance.now();um(f);T['scene.updateMatrixWorld']=(T['scene.updateMatrixWorld']||0)+performance.now()-t;N['scene.updateMatrixWorld']=(N['scene.updateMatrixWorld']||0)+1;};}catch(e){}
try{const r=renderer.render.bind(renderer);renderer.render=function(a,b){const t=performance.now();r(a,b);T['GL.render']=(T['GL.render']||0)+performance.now()-t;N['GL.render']=(N['GL.render']||0)+1;};}catch(e){}
try{const c=composer&&composer.render?composer.render.bind(composer):null;if(c)composer.render=function(){const t=performance.now();c.apply(this,arguments);T['composer']=(T['composer']||0)+performance.now()-t;N['composer']=(N['composer']||0)+1;};}catch(e){}
try{const L0=eval('loop');if(!L0.__w){const g=function(now){const t=performance.now(),g0=T['GL.render']||0;try{return L0.apply(this,arguments);}finally{const d=performance.now()-t-((T['GL.render']||0)-g0);if(d>.08)(window.__J=window.__J||[]).push(d);}};g.__w=1;eval('loop=g');}}catch(e){}
return 1})()"""
PROF='--profil' in sys.argv
def dokum(d,fr):
    """CPU profili: kare başına kendi süresi ve altındakilerle toplam süresi en yüksek fonksiyonlar (ms/kare)."""
    N={n['id']:n for n in d['nodes']}; ust={c:n['id'] for n in d['nodes'] for c in n.get('children',[])}; K={}; O={}; T={}
    ad=lambda i:(lambda c:(c['functionName'] or '(adsız)')+':'+str(c['lineNumber']+1))(N[i]['callFrame'])
    for i,dt in zip(d['samples'],d['timeDeltas']): K[i]=K.get(i,0)+dt/1000
    for i,t in K.items():
        O[ad(i)]=O.get(ad(i),0)+t; g=set(); j=i
        while j:
            a=ad(j)
            if a not in g: g.add(a); T[a]=T.get(a,0)+t
            j=ust.get(j)
    # tarayıcı/three çağrılarını kim çağırıyor: ilk oyun fonksiyonuna kadar yukarı çık
    C={}
    for i,t in K.items():
        a=N[i]['callFrame']['functionName']; j=i
        if a.split('.')[-1] not in ('querySelector','querySelectorAll','getElementById','traverse','getBoundingClientRect','updateWorldMatrix'): continue
        while j and (N[j]['callFrame']['lineNumber']<1 or N[j]['callFrame']['functionName'].split('.')[-1] in ('traverse','querySelector','querySelectorAll') or '(adsız)' in ad(j) and N[j]['callFrame']['columnNumber']<1 or N[j]['callFrame']['lineNumber']==N[i]['callFrame']['lineNumber']): j=ust.get(j)
        k=a+' < '+(ad(j) if j else '?')+(' < '+ad(ust[j]) if j and j in ust else ''); C[k]=C.get(k,0)+t
    print('  -- çağıranlar, ms/kare'); print('\n'.join(f'  {v/fr:7.2f}  {k}' for k,v in sorted(C.items(),key=lambda x:-x[1])[:18]))
    BOS=('(idle)','(program)','(root)')
    for b,m in (('kendi',O),('toplam',T)):
        print(f'  -- {b} süre, ms/kare'); print('\n'.join(f'  {v/fr:7.2f}  {k}' for k,v in sorted(m.items(),key=lambda x:-x[1])[:40] if not k.startswith(BOS)))
async def sahneler(L):
    """Kale → zindan → savaş tek sayfada, oyuncunun gerçek sırasıyla: giriş ve ısınma bir kez ödenir. Sayaçlar her sahnede sıfırlanır."""
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0],args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        mob=W<1000
        ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=mob,device_scale_factor=float(os.environ.get('KM_DPR','1')),has_touch=mob,user_agent='Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 Chrome/124.0 Mobile Safari/537.36' if mob else None)
        pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
        await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');"+PRE)
        U=f'http://127.0.0.1:{s.server_address[1]}/index.html'+(os.environ.get('KM_Q') and '?'+os.environ['KM_Q'] or ''); clean=oyun.TEMIZ
        if L==['intro']: ev=await oyun.menu(pg,U); await ev("(()=>{SHIP176.pass=true;startGame(newPlayer('sovalye','QA',0),true);return 1})()"); await oyun.hazir(pg,'giriş',"MODE==='play'&&IN27.on"); await ev('(()=>{SHIP176.pass=false;return 1})()')
        else: ev=await oyun.gir(pg,U,isinma=True)   # kale = yükleme kartı kalkmış gerçek oynanış (kart açıkken ölçüm yükleme ekranını ölçer)
        zindan=False
        for FLOOR in L:
            if FLOOR not in('town','intro') and not zindan: await oyun.kat(pg,2,55); zindan=True
            if os.environ.get('KM_EV0'): await ev('(()=>{'+os.environ['KM_EV0']+';return 1})()')  # deney: savaş doğumundan önce (ör. SET.x=false)
            if FLOOR=='war':
                await ev("(()=>{const ks=Object.keys(ENEMY).filter(k=>!ENEMY[k].boss).slice(0,6);for(let i=0;i<60;i++){const a=i*2.4,r=4+(i%6);try{spawnEnemy(Z,ks[i%ks.length],P.x+Math.cos(a)*r,P.z+Math.sin(a)*r,i%9===0?2:0);}catch(e){}}return Z.enemies.length})()"); await pg.wait_for_timeout(2500)
            if POSTEV: await ev('(()=>{'+POSTEV+';return 1})()')
            await ev(HOOK); await oyun.durul(pg)
            await ev("(()=>{for(const k in window.__T){window.__T[k]=0;window.__N[k]=0}window.__J=[];return 1})()")
            if PROF: cdp=await ctx.new_cdp_session(pg); await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval',{'interval':250}); await cdp.send('Profiler.start')
            t0=await pg.evaluate("()=>performance.now()"); await pg.wait_for_timeout(12000); t1=await pg.evaluate("()=>performance.now()")
            prof=(await cdp.send('Profiler.stop'))['profile'] if PROF else None
            r=json.loads(await ev("JSON.stringify({T:window.__T,N:window.__N,q:[typeof QL!=='undefined'?QL:null,TX12&&TX12.q&&TX12.q.value],lv:FGOV.lv,ema:FGOV.ema,en:Z&&Z.enemies?Z.enemies.length:0})"))
            fr=r['N'].get('render',r['N'].get('GL.render',1));
            rows=sorted(r['T'].items(),key=lambda kv:-kv[1])
            for k,v in (rows[:16] if '-v' in sys.argv else []):
                n=max(1,r['N'].get(k,1)); print(f'{v/fr:7.2f} ms/kare  ({v/n:6.2f} ms/çağrı ×{n})  {k}')
            if prof: dokum(prof,fr)
            J=sorted(json.loads(await ev("JSON.stringify(window.__J||[])")) or [0]); r['J']=(J[len(J)//2],J[int(len(J)*.95)],J[-1],sum(1 for x in J if x>8),sum(1 for x in J if x>16))
            info=json.loads(await ev("JSON.stringify({calls:renderer.info.render.calls,tris:renderer.info.render.triangles,geo:renderer.info.memory.geometries,tex:renderer.info.memory.textures,prog:renderer.info.programs?renderer.info.programs.length:0,shadow:renderer.shadowMap.enabled,pr:renderer.getPixelRatio(),objs:(()=>{let n=0,v=0,m=0,im=0;scene.traverse(o=>{n++;if(o.visible)v++;if(o.isMesh){m++;if(o.isInstancedMesh)im++}});return [n,v,m,im]})(),lights:(()=>{let n=0;scene.traverse(o=>{if(o.isLight)n++});return n})(),post:!!composer})"))
            br=json.loads(await ev("JSON.stringify((()=>{const g=new Map();let cam=null;scene.traverse(o=>{if(!o.isMesh||!o.visible)return;let v=true,p=o.parent;while(p){if(!p.visible){v=false;break}p=p.parent}if(!v)return;const geo=o.geometry;const idx=geo.index?geo.index.count/3:geo.attributes.position.count/3;const inst=o.isInstancedMesh?o.count:1;const k=(geo.type||'')+':'+geo.uuid.slice(0,4)+':'+(o.material.type||'')+(Array.isArray(o.material)?'[]':'');const e=g.get(k)||{tri:0,meshes:0,inst:0,idx};e.tri+=idx*inst;e.meshes++;e.inst+=inst;g.set(k,e)});return [...g.entries()].sort((a,b)=>b[1].tri-a[1].tri).slice(0,14).map(([k,v])=>[k,Math.round(v.tri),v.meshes,v.inst,Math.round(v.idx)])})())"))
            for g_ in (br if '-v' in sys.argv else []): print('  GEO',g_)
            who=json.loads(await ev("JSON.stringify((()=>{const out=[];scene.traverse(o=>{if(!o.isMesh||!o.isInstancedMesh||out.length>8)return;const g=o.geometry;const n=g.index?g.index.count/3:g.attributes.position.count/3;if(n<2500)return;g.computeBoundingBox();const b=g.boundingBox;out.push({n,cnt:o.count,name:o.name,ud:Object.keys(o.userData||{}).slice(0,6),par:o.parent&&o.parent.name,sz:[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z].map(x=>+x.toFixed(1)),col:o.material.color&&o.material.color.getHexString(),map:!!o.material.map})});return out})())"))
            for w_ in (who if '-v' in sys.argv else []): print('  WHO',w_)
            yield FLOOR,fr,r,info
        await b.close()
def olc(kok,L):
    """Başka bir klasördeki derlemeyi aynı araçla, ayrı süreçte ölçer → {sahne: {ms, js, cagri}}"""
    r=subprocess.run([sys.executable,os.path.abspath(__file__),'--ham'],env={**os.environ,'KM_KOK':kok,'KM_ONLY':','.join(L)},capture_output=True,text=True,timeout=400)
    return {q['s']:q for q in (json.loads(x[4:]) for x in r.stdout.splitlines() if x.startswith('HAM '))}
def kiyas(L,ref):
    """Aynı makinede yeni ↔ önceki sürüm. Kare süresi, oyun JS'i ve çizim çağrısı kıyaslanır; sonuç kötüyse ikinci çift ölçülür ve iki ölçümün iyisi alınır
    (gürültü yalnız yavaşlatır). Dönüş: gerileyen sahneler; ölçülemezse None."""
    if subprocess.run(['git','-C',REPO,'rev-parse','-q','--verify',ref],capture_output=True).returncode: print(f'  kıyas yok: {ref} bulunamadı'); return None
    T=tempfile.mkdtemp(prefix='km-perf-'); E=os.path.join(T,'eski')
    try:
        if subprocess.run(['git','-C',REPO,'worktree','add','-q','--detach',E,ref],capture_output=True).returncode: print('  kıyas yok: çalışma ağacı açılmadı'); return None
        A,B={},{}
        for tur in (1,2):
            for D,k in ((B,E),(A,ROOT)):
                for f,q in olc(k,L).items(): D[f]={m:min(q[m],D[f][m]) if f in D else q[m] for m in ('ms','js','cagri')}
            if any(f not in A or f not in B for f in L): print('  kıyas ölçülemedi'); return None
            kotu=[f for f in L if A[f]['ms']>B[f]['ms']*1.12+2 or A[f]['js']>B[f]['js']*1.2+.6 or A[f]['cagri']>B[f]['cagri']*1.12+8]
            if not kotu: break
        for f in L: print(f"  {'✘' if f in kotu else '✔'} {f} · {ref} → bu sürüm: kare {B[f]['ms']:.0f} → {A[f]['ms']:.0f} ms · oyun JS {B[f]['js']:.1f} → {A[f]['js']:.1f} ms · çizim çağrısı {B[f]['cagri']} → {A[f]['cagri']}")
        return kotu
    finally:
        subprocess.run(['git','-C',REPO,'worktree','remove','--force',E],capture_output=True); subprocess.run(['rm','-rf',T])
async def main():
    bad=0; yavas=[]; ref=next((a.split('=',1)[1] for a in sys.argv if a.startswith('--kiyas=')),'origin/main'); ham='--ham' in sys.argv
    L=[f for f in ('town','dun')+(('war',) if '--war' in sys.argv else ()) if not os.environ.get('KM_ONLY') or f in os.environ['KM_ONLY'].split(',')]
    if '--kiyas' in sys.argv or any(a.startswith('--kiyas=') for a in sys.argv): sys.exit(1 if kiyas(L,ref)!=[] else 0)
    G=[L] if L else []
    if '--intro' in sys.argv: G.append(['intro'])
    for f,fr,r,info in [x for g in G for x in [y async for y in sahneler(g)]]:
        if ham: print('HAM '+json.dumps({'s':f,'ms':12000/max(1,fr),'js':r['J'][0],'cagri':info['calls']}),flush=True); continue
        hizli=fr>=GATE[f]; ok=info['calls']<=(500 if f in('town','intro') else 700 if f=='war' else 260) and r['J'][4]<=2
        print(f"{'✘' if not ok else '✔' if hizli else '~'} perf {f}: {fr} kare/12 sn (asgari {GATE[f]}) · çizim çağrısı {info['calls']} · üçgen {info['tris']//1000}K · JS render {r['T'].get('render',0)/max(1,fr):.1f} ms/kare · oyun JS p50 {r['J'][0]:.1f} / p95 {r['J'][1]:.1f} / en çok {r['J'][2]:.0f} ms · >8 ms {r['J'][3]} · >16 ms takılma {r['J'][4]}")
        bad+=not ok
        if not hizli and f!='intro': yavas.append(f)
        elif not hizli: bad+=1
    if yavas and not ham:   # sabit sayı makineyi de ölçer: gerileme mi, yavaş makine mi, önceki sürümle aynı koşulda bakılır
        print(f"  {', '.join(yavas)} sabit sayının altında; {ref} ile aynı makinede kıyaslanıyor…",flush=True); k=kiyas(yavas,ref); bad+=1 if k is None else len(k)
        if k==[]: print('✔ gerileme yok: makine yavaş, sürüm değil')
    sys.exit(1 if bad else 0)
asyncio.run(main())
