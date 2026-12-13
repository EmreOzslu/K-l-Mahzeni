"""Actual hero GLBs through the live game's town visual update; no desktop API required."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import json,os,threading
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
html=(root/'index.html').read_text();i=html.rfind('})();');assert i>0
html=html[:i]+'window.__a348=s=>eval(s);'+html[i:]
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*_):pass
    def copyfile(self,*a):
        try:super().copyfile(*a)
        except (ConnectionError,BrokenPipeError):pass
ids='avci sovalye bekci arbalet rahibe dansci cadi rahip'.split()
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=root))as s,sync_playwright()as w:
    threading.Thread(target=s.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{s.server_port}/'
    path=os.environ.get('KM_CHROMIUM')
    opts={'args':['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
    if path:opts['executable_path']=path
    b=w.chromium.launch(**opts);c=b.new_context(viewport={'width':900,'height':430},has_touch=True,is_mobile=True,service_workers='block')
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
    c.route_web_socket('**/*',lambda u:u.close())
    p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)))
    p.add_init_script("""const rf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:rf(cb);
    localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_exp77','3');localStorage.setItem('km_ver_seen','qa');""")
    p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
    p.goto(origin+'?lang=tr',wait_until='domcontentloaded')
    ev=lambda code:p.evaluate('s=>__a348(s)',code)
    p.wait_for_function("""()=>!!window.__a348 && __a348("!!TOWN && typeof newPlayer==='function'")""")
    ev("""(()=>{
     renderer.compile=()=>{};SET.k21cin=false;SET.motion180=true;SET.kafes173=true;SET.nf12=false;
     window.test348=(()=>{
      let called=0,delta=0,lower=0,changed=0;const control=WALKMOCAP348.apply;
      const get=(K,ns)=>ns.map(n=>K.bones.find(e=>e.n===n).b);
      WALKMOCAP348.apply=function(r,K,p,stamp){
       const good=this.gate(r,K,p),low=get(K,['pelvis','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r']),top=get(K,['spine_02','spine_03','neck_01','head']);
       K.s.updateMatrixWorld(true);
       const wo=low.map(m=>m.matrixWorld.toArray()),qu=top.map(m=>m.quaternion.clone()),x=[p.x,p.z,p.hp,p.mp,p.actT];
       const ans=control.apply(this,arguments);K.s.updateMatrixWorld(true);
       for(let i=0;i<low.length;i++)for(let j=0;j<16;j++)lower=Math.max(lower,Math.abs(wo[i][j]-low[i].matrixWorld.elements[j]));
       let d=0;for(let i=0;i<top.length;i++)d=Math.max(d,qu[i].angleTo(top[i].quaternion));
       if(x.some((n,i)=>n!==[p.x,p.z,p.hp,p.mp,p.actT][i]))throw Error('simulation edited');
       if(good){called++;delta=Math.max(delta,d);if(d>.001)changed++;}
       else if(d>.00001)throw Error('forbidden state edited');
       return ans;
      };
      return ()=>{
       const r=P.rig,K=r.kg170, o=[P.moving,last,T,Z.kind,P.dashS,P.act,SET.nf12];const peaks=[];
       for(const [kind,speed]of [['idle',0],['walk',1.35],['run',3.5]]){
        called=delta=lower=changed=0;
        for(let i=0;i<36;i++){last+=1000/60;T+=1/60;P.moving=speed;updatePlayerVisual(1/60);u170(r);}
        peaks.push({kind,called,delta,lower,changed});
       }
       for(const mode of ['dungeon','dash','reduced','pickup']){
        called=delta=lower=changed=0;
        if(mode==='dungeon')Z.kind='dungeon';if(mode==='dash')P.dashS={t:.2};
        if(mode==='reduced')SET.nf12=true;if(mode==='pickup')r.kmPickup349={debug:true};
        last+=1000/60;u170(r);
        if(called)throw Error('guard-'+mode);
        Z.kind=o[3];P.dashS=o[4];SET.nf12=o[6];r.kmPickup349=null;
       }
       P.moving=o[0];P.act=o[5];return {cls:P.cls,rig:K.bones.length,peaks};
      }
     })();return true;
    })()""")
    for cls in ids:
        ev("""(()=>{const c=%s;const n=newPlayer(c,'Mocap QA',0);n.intro27=1;n.prolog10=1;
         if(P?.rig){scene.remove(P.rig.root);disposeRig(P.rig);P.rig=null;}
         startGame(n,false);if(Z!==TOWN)goTown();PANEL=null;P.act=P.pend=null;P.hurt=0;return true;})()"""%json.dumps(cls))
        p.wait_for_function("""c=>__a348('MODE==="play" && P.cls==='+JSON.stringify(c)+' && !!P.rig?.kg170 && !!bank173(P.cls)?.data')""",arg=cls,timeout=25000)
        d=ev('window.test348()')
        assert d['rig']==53 and len(d['peaks'])==3,d
        assert all(r['called']>=25 and r['delta']>.004 and r['lower']==0 and r['changed']>=17 for r in d['peaks']),d
        print(cls,[(a['kind'],round(a['delta']*57.296,1),a['changed'],a['lower'])for a in d['peaks']],flush=True)
    assert not err,err
    b.close()
