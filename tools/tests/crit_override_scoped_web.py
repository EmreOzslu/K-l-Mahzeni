import sys,os,functools,threading,http.server,json
from hashlib import sha256
from urllib.parse import urlsplit
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
SERVE=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT
PROTECTED=os.getenv("KM_PROTECTED")=="1"
sys.path.insert(0,str(ROOT/'tools/tests'))
import p45_reconcile_paired96_web as m
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=SERVE)) as srv:
 threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}/'
 with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
  ctx=b.new_context(viewport={'width':640,'height':360},service_workers='block')
  def route(r):
   if not r.request.url.startswith(origin):return r.abort()
   path=urlsplit(r.request.url).path
   if PROTECTED:
    if path=='/index.html':
     scope=sha256(b'fixture-owner').hexdigest();html=(SERVE/'index.html').read_text().replace('<!--KM_PRIVATE_SAVE_BOOTSTRAP-->',f'<meta name="km-beta-save-scope" content="{scope}"><meta name="km-beta-save-mode" content="cloud"><script src="/save-scope.js"></script>')
     return r.fulfill(body=html,content_type='text/html')
    if path=='/api/account':return r.fulfill(json={'accountId':'fixture-owner','email':'owner@example.test','isAdmin':True})
    if path.startswith('/api/saves/'):
     if r.request.method!='GET':return r.fulfill(status=405,body='')
     return r.fulfill(json={'rev':0,'data':None},headers={'X-KM-Save-Account':'fixture-owner'})
   return r.continue_()
  ctx.route('**/*',route);ctx.route_web_socket('**/*',lambda _:None)
  pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.add_init_script(m.START)
  pg.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000);pg.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
  ev=lambda s:pg.evaluate('s=>__ev(s)',s)
  ev(m.SETUP);pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")",timeout=90000);pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)\")",timeout=90000)
  ev(m.FLOOR);pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===1\")",timeout=90000)
  pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000);ev(m.FIGHT);pg.wait_for_function("()=>__ev('AKICI754.bekleyen()===0')",timeout=90000)
  print('native floor ready',flush=True)



  q=ev("""(()=>{const events=[],numbers=[],results=[],oldHit=ON._.hit,oldPre=ON._.preHit,oldLuck=luckyHit,oldNum=dmgNum,oldBuff=P.buff.olum;
  ON._.hit=[{id:'qa',p:0,fn:(e,s,d,cr)=>events.push([e.qaTag,d,!!cr])}];
  try{for(const [forced,nocrit,global,echo] of [[true,false,false,false],[false,true,false,false],[true,true,false,false],[true,false,true,false],[false,true,true,false],[true,false,false,true]]){
   events.length=numbers.length=0;const e=spawnEnemy(Z,'brute',P.x+2,P.z,0),f=spawnEnemy(Z,'brute',P.x+3,P.z,0);
   e.qaTag='outer';f.qaTag='inner';for(const v of [e,f]){v.hp=v.max=1e8;v.shieldT=0;v.res={phys:0,fire:0,cold:0,light:0};}
   let s=skillInst(P.load[0]);s.key=null;s.crit=nocrit?1000:-1000;s.ign=0;s.shk=0;s.frz=0;s.stun=0;s.vuln=0;let chance0=s.crit;
   ON._.preHit=[{id:'qa',p:0,fn:(v,k,C)=>{if(v===e){C.crit=forced?1:0;C.nocrit=nocrit?1:0;}}}];P.buff.olum=global?5:0;
   dmgNum=function(x,z,d,k,cr){if(x===e.x&&z===e.z)numbers.push(['outer',d,!!cr]);if(x===f.x&&z===f.z)numbers.push(['inner',d,!!cr]);return oldNum.apply(this,arguments);};
   let nested=false;let inner=0,during;luckyHit=function(v){if(v===e&&!nested){nested=true;during=[P.buff.olum,s.crit];inner=dealHit(f,s,1,{noLuck:1,local272:1});}};
   const outer=dealHit(e,s,1,{local272:1,...(echo?{ashStaffEcho6:1,noLuck:1}:{})});results.push({forced,nocrit,global,echo,events:events.slice(),numbers:numbers.slice(),hp:[1e8-e.hp,1e8-f.hp],d:[outer,inner],nested,depth:ON.yd,during,after:[P.buff.olum,s.crit],chance0});e.dead=f.dead=.001;
  }}finally{luckyHit=oldLuck;dmgNum=oldNum;P.buff.olum=oldBuff;ON._.hit=oldHit;ON._.preHit=oldPre;}return results;})()""")
  print(json.dumps(q),flush=True)
  for r in q:
   outer=r['forced'] or r['global']
   inner=r['nocrit'] or r['global']
   if r['echo']:
    assert not r['nested'] and r['depth']==0 and r['hp']==r['d'],r
    assert r['events']==[['outer',r['d'][0],not PROTECTED]],r
    assert r['after']==[0,-1000],r
    continue
   assert r['nested'] and r['depth']==0 and r['hp']==r['d'],r
   assert r['events']==[['inner',r['d'][1],inner],['outer',r['d'][0],outer]],r
   assert r['during']==r['after']==[5 if r['global'] else 0,r['chance0']],r
  assert not errs,errs
