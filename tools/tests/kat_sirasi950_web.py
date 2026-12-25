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



  q=ev("""(()=>{const old=P,oldSet=SET.k1078,oldOn=USTA1134.on,oldRec=USTA1134.rec,oldBurada=USTA1134.burada,oldNet=NET.on;
  const hero=n=>{const p=newPlayer('sovalye',n,0);p.k1078={v:1,g:0,s:1,sk:0,ol:[],ok:0,ekp:[{d:'kayip',f:7}]};return p;};
  const a=hero('QA A'),b=hero('QA B'),c=hero('QA C'),d=hero('QA D');const zone=()=>({kind:'dungeon',floor:7});const out={};
  const ba=JSON.stringify(a),bb=JSON.stringify(b),bc=JSON.stringify(c),bd=JSON.stringify(d);
  try{USTA1134.on=()=>true;USTA1134.rec=()=>({l:{},o:{}});USTA1134.burada=()=> 'u';SET.k1078=true;NET.on=false;
   P=a;out.a1=KSF950.yer(zone(),'eser');P=b;out.b1=KSF950.yer(zone(),'eser');P=a;out.a2=KSF950.yer(zone(),'eser');P=b;out.b2=KSF950.yer(zone(),'eser');
   P=c;SET.k1078=false;out.hidden=KSF950.yer(zone(),'inisci');out.featureOff=CK1078.dy()===false;
   P=d;SET.k1078=true;NET.on=true;out.party=KSF950.yer(zone(),'korkuluk');out.partyOff=CK1078.dy()===false;
   out.records=[JSON.stringify(a)===ba,JSON.stringify(b)===bb,JSON.stringify(c)===bc,JSON.stringify(d)===bd];
  }finally{P=old;SET.k1078=oldSet;USTA1134.on=oldOn;USTA1134.rec=oldRec;USTA1134.burada=oldBurada;NET.on=oldNet;}
  return out;})()""")
  print(json.dumps(q),flush=True)
  assert q=={'a1':False,'b1':False,'a2':True,'b2':True,'hidden':True,'featureOff':True,'party':True,'partyOff':True,'records':[True]*4},q
  assert not errs,errs
