import sys,os,functools,threading,http.server,json,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
SERVE=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT
sys.path.insert(0,str(ROOT/'tools/tests'))
import p45_reconcile_paired96_web as m
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=SERVE)) as srv:
 threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}/'
 with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
  ctx=b.new_context(viewport={'width':640,'height':360},service_workers='block')
  ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket('**/*',lambda _:None)
  pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.add_init_script(m.START)
  pg.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000);pg.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
  ev=lambda s:pg.evaluate('s=>__ev(s)',s)
  ev(m.SETUP);pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")",timeout=90000);pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)\")",timeout=90000)
  ev(m.FLOOR);pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===1\")",timeout=90000)
  pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000);ev(m.FIGHT);pg.wait_for_function("()=>__ev('AKICI754.bekleyen()===0')",timeout=90000)
  print('native floor ready',flush=True)



  q=ev("""(()=>{const events=[],numbers=[],results=[],oldHit=ON._.hit,oldPre=ON._.preHit,oldLuck=luckyHit,oldNum=dmgNum;
  ON._.preHit=[];ON._.hit=[{id:'qa',p:0,fn:(e,s,d,cr)=>events.push([e.qaTag,d,!!cr])}];P.buff.olum=0;
  try{for(const a of [false,true])for(const b of [false,true]){
   events.length=numbers.length=0;const e=spawnEnemy(Z,'brute',P.x+2,P.z,0),f=spawnEnemy(Z,'brute',P.x+3,P.z,0);
   e.qaTag='outer';f.qaTag='inner';for(const v of [e,f]){v.hp=v.max=1e8;v.shieldT=0;v.res={phys:0,fire:0,cold:0,light:0};}
   const sk=()=>{let s=skillInst(P.load[0]);s.key=null;s.crit=0;s.ign=0;s.shk=0;s.frz=0;s.stun=0;s.vuln=0;return s;};
   const sa=sk(),sb=sk();sa.crit=a?1000:-1000;sb.crit=b?1000:-1000;
   dmgNum=function(x,z,d,k,cr){if(x===e.x&&z===e.z)numbers.push(['outer',d,!!cr]);if(x===f.x&&z===f.z)numbers.push(['inner',d,!!cr]);return oldNum.apply(this,arguments);};
   let nested=false;let inner=0;luckyHit=function(v){if(v===e&&!nested){nested=true;inner=dealHit(f,sb,1,{noLuck:1,local272:1});}};
   const outer=dealHit(e,sa,1,{local272:1});results.push({a,b,events:events.slice(),numbers:numbers.slice(),hp:[1e8-e.hp,1e8-f.hp],d:[outer,inner],nested,depth:ON.yd});e.dead=f.dead=.001;
  }}finally{luckyHit=oldLuck;dmgNum=oldNum;ON._.hit=oldHit;ON._.preHit=oldPre;}return results;})()""")
  print(json.dumps(q),flush=True)
  for row in q:
   assert row['nested'] and row['depth']==0 and row['hp']==row['d'],row
   assert row['events']==[['inner',row['d'][1],row['b']],['outer',row['d'][0],row['a']]],row
  assert not errs,errs
