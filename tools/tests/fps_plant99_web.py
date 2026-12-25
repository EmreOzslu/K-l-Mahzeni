import sys,os,inspect,json
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import p45_reconcile_paired96_web as p
# Run with KM_CHROME and optional --mobile (Witch); local synthetic account only.
code=inspect.getsource(p.run)
if '--mobile' in sys.argv:
    code=code.replace("viewport={'width':640,'height':360},device_scale_factor=1,service_workers='block'","viewport={'width':851,'height':393},device_scale_factor=1,service_workers='block',has_touch=True,is_mobile=True,user_agent='Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 Chrome/124.0 Mobile Safari/537.36'")
    p.SETUP=p.SETUP.replace("newPlayer('sovalye'","newPlayer('cadi'")
code=code[:code.index('        ev(FLOOR)')]+'''
        page.wait_for_timeout(1000)
        result=ev("""(()=>{const old=eval('('+plant99.toString().replace('const once=footWorld99(r,st)','const once=false')+')');const fast=plant99;const M=THREE.Matrix4.prototype,m=M.multiplyMatrices;let mode=-1,n=[0,0],ms=[0,0],calls=0,exact=0,skips=0;M.multiplyMatrices=function(){if(mode>=0)n[mode]++;return m.apply(this,arguments)};
        const snap=r=>{const s=r.fp99;return [s.o,r.yaw.position.y,...s.S.flatMap(([x,v])=>[...x.matrixWorld.elements,v.x,v.y,v.z]),...r.root.matrixWorld.elements]};plant99=function(r,dt,me){if(!r.fp99?.S)return fast(r,dt,me);const oldO=r.fp99.o,oldY=r.yaw.position.y;let a,b;const snapA=()=>snap(r);const run=(f,i)=>{mode=i;const t=performance.now();f(r,dt,me);ms[i]+=performance.now()-t;mode=-1;return snapA()};
        if(calls++%2){b=run(fast,1);r.fp99.o=oldO;r.yaw.position.y=oldY;a=run(old,0)}else{a=run(old,0);r.fp99.o=oldO;r.yaw.position.y=oldY;b=run(fast,1)}if(a.length!==b.length||!a.every((x,i)=>Object.is(x,b[i])))throw Error('foot parity');exact++;};P.x=30;P.z=40;for(let i=0;i<180;i++){T+=1/60;updateZoneAnim(1/60);updatePlayerVisual(1/60);for(const f of XTICK)try{f(1/60)}catch(e){if(String(e).includes('foot parity'))throw e;}}plant99=fast;M.multiplyMatrices=m;const R=[P.rig,...Z.anim.filter(a=>a.r?.fp99?.S).map(a=>a.r)].filter(r=>r.fp99?.S);const time=f=>{const t=performance.now();for(let j=0;j<1800;j++)for(const r of R){r.legL.rotation.x=.1*Math.sin(j*.01);f(r,1/60,false)}return performance.now()-t};time(old);time(fast);const timings=[];for(let j=0;j<6;j++){let a,b;if(j%2){b=time(fast);a=time(old)}else{a=time(old);b=time(fast)}timings.push([a,b])}return {calls,exact,n,ms,errors:[],active:R.length,timings}})()""")
        print(json.dumps(result),flush=True)
        assert result['calls']>100 and result['exact']==result['calls'] and result['n'][1]<result['n'][0] and not errors,(result,errors)
        ctx.close()
'''
exec(code,p.__dict__)
with p.sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROME'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:p.run(b,Path(__file__).resolve().parents[2])
