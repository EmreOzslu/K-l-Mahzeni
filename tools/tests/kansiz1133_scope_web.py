#!/usr/bin/env python3
"""1133 party scope on registered emitted engine hooks. Local synthetic state, no server writes."""
import argparse,functools,http.server,threading,os,json,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
import p45_reconcile_paired96_web as m
ROOT=Path(__file__).resolve().parents[2]

with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=ROOT)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}/'
    with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
        ctx=b.new_context(viewport={'width':640,'height':360},service_workers='block')
        ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket('**/*',lambda _:None)
        pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.add_init_script(m.START)
        pg.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000);pg.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
        ev=lambda s:pg.evaluate('s=>__ev(s)',s)
        ev(m.SETUP);pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")",timeout=90000)
        pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)\")",timeout=90000)
        ev(m.FLOOR);pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===1\")",timeout=90000)
        pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000);ev(m.FIGHT)
        pg.wait_for_function("()=>__ev('AKICI754.bekleyen()===0')",timeout=90000)
        print('native floor ready',flush=True)
        r=ev(r"""(()=>{
 const A=AHIT1133,E=EL1133,kill=ON._.kill.find(h=>h.id==='kansiz1133').fn,hurt=ON._.hurt.find(h=>h.id==='kansiz1133').fn;
 NET.on=false;P.k1133=null;A.bagla();A.guven(A.rec(),'les',5);A.coz();const e=Z.enemies.find(o=>!o.boss&&A.aile(o)==='les');if(!e)throw Error('fixture needs les');
 const originally=e.s1133;e.s1133=1;const s=JSON.stringify(P.k1133),roles=[];
 const tick=XTICK.find(f=>f.toString().includes('S.tas.length')&&f.toString().includes('S.cd[i]')),priceTick=XTICK.find(f=>f.toString().includes('S.bt')&&f.toString().includes('E.S.pz'));if(!tick||!priceTick)throw Error('actual tick hook missing');
 const m1=new THREE.Group(),m2=new THREE.Group();Z.group.add(m1,m2);E.S.tas.push({m:m1,z:Z,t:0,d:1,x0:P.x,z0:P.z,x:P.x+1,q:P.z});E.S.mal.push({m:m2,k:'tuz',x:P.x+50,z:P.z+50});
 E.S.la=document.createElement('div');document.body.appendChild(E.S.la);E.S.la.hidden=false;
 E.S.pz={z:Z,e:{dead:false},diz:false};const Y=YER1133.S;Y.bt=3;
 for(const host of [true,false]){NET.on=true;NET.host=host;
  const v=[A.rec()===null,A.bagli()===false,A.bagla()===0,A.coz()===0,A.takas('les',0,1).k,A.soz('kemik',1)===0,A.boz('les')===0,YER1133.html().includes('Ortak inişte')||YER1133.html().includes('shared descent')];
  kill(e);const damage=hurt(29,e),panel=PANEL;tick(0);priceTick(.1);roles.push({host,v,damageUnchanged:damage===undefined,byteExact:JSON.stringify(P.k1133)===s,transientsHidden:!m1.visible&&!m2.visible&&E.S.la.hidden,pricePaused:Y.bt===3&&PANEL===panel});
 }
 NET.on=false;NET.host=false;E.S.pz=null;tick(0);const resumed=m1.visible&&m2.visible;E.S.tas.length=E.S.mal.length=0;Z.group.remove(m1,m2);E.S.la.remove();E.S.la=null;const pact=A.ahitli(A.rec(),'les'),soloHurt=hurt(29,e);kill(e);const broken=!A.ahitli(A.rec(),'les');
 A.bagla();const n=A.rec().ka;kill(e);const counted=A.rec().ka===n+1;
 const soloDamage=hurt(1,{boss:false})===Math.max(1,ST.maxHp*.05);
 A.coz();e.s1133=originally;
 return {roles,resumed,pact,soloHurt,broken,counted,soloDamage,errs:ON.err,featureError:E.S.err};
})()""")
        print(json.dumps(r),flush=True)
        for x in r['roles']:
            assert x['v']==[True,True,True,True,'yok',True,True,True] and x['damageUnchanged'] and x['byteExact'] and x['transientsHidden'] and x['pricePaused'],r
        assert r['resumed'] and r['pact'] and r['soloHurt']==0 and r['broken'] and r['counted'] and r['soloDamage'] and not r['featureError'] and not errs,r
        print('actual registered hooks: party host and guest unchanged, solo intact; no external requests',flush=True)
