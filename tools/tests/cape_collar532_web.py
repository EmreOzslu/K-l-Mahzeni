"""Real Chromium mobile hero GLBs and Three.js equip sandbox. No external requests."""
import os,threading
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(os.getenv('KM_495_ROOT',str(Path(__file__).resolve().parents[2])))
src=Path(os.getenv('KM_495_SOURCE',str(root/'src/js/x')))
assets=Path(os.getenv('KM_BOSS_ASSET_ROOT',str(root)))
page=(root/'index.html').read_text()
for name in ('213_pelerin_akisi.js','407_sovalye_pelerin.js'):
 old=(root/'src/js/x'/name).read_text();new=(src/name).read_text()
 if new not in page:
  assert old in page,name
  page=page.replace(old,new,1)
i=page.rfind('})();')
page=page[:i]+'\nwindow.KMQA495=s=>eval(s);\n'+page[i:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionResetError):pass
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as http,sync_playwright() as w:
 threading.Thread(target=http.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{http.server_port}/'
 with w.chromium.launch(**opts) as b:
  for cls in os.getenv('KM_495_CLASSES','sovalye,cadi').split(','):
   ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
   with b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,user_agent=ua,service_workers='block') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/anim/' in r.request.url or '/assets/hareket/' in r.request.url) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.route(url+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
    p.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    p.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=60000)
    p.wait_for_function("()=>typeof KMQA495==='function'")
    ev=lambda s:p.evaluate('s=>KMQA495(s)',s)
    ev("SHIP176.pass=1;SET.k21cin=false;window.render495=render;render=()=>{};renderer.compile=()=>{};true")
    if os.getenv('KM_495_DIRECT'):
     ev(f"startGame(newPlayer('{cls}','Orin'),false);true")
    else:
     p.locator('#bNew').click(timeout=15000)
     p.locator(f'#clsCards [data-cls="{cls}"]').evaluate('el=>el.onclick({detail:1})')
     p.locator('#cName').fill('Orin')
     p.locator('#cGo').evaluate('el=>el.onclick()')
    print("boot",cls,ev("MODE+' / '+P.cls"),flush=True)
    p.wait_for_function("expr=>KMQA495(expr)",arg=f"MODE==='play'&&P.cls==='{cls}'&&!!P.rig?.kg170",polling=150,timeout=65000)
    state=ev("""(()=>{
     const r=P.rig,K=r.kg170,cls=P.cls;
     const it=makeGear(7,2,'armor');for(const k of ['km222','uid','set','setId','fate','bound','chase','myth','shop47','quest'])delete it[k];
     Object.assign(it,{base:cls==='sovalye'?'Kış':it.base,kmStarter225:0,il:7,rar:2});
     P.eq.armor=it;r.eqSig=eqSig();eq170(r,K);updatePlayerVisual(1/60);u170(r);
     const f=K.flow213?.f;
     if(!f?.seat532)throw Error('missing collar mesh '+[cls,K.parts.kg_armor.geometry.attributes.position.count,K.parts.kg_armor.visible]);
     const a=f.pos.array,seat=f.seat532,rest=f.rest532,cut=f.cut407,rise=f.rise532;
     const ids=[];
     for(let i=f.lo;i<f.hi;i++)if(seat[(i-f.lo)*2+1]>.85&&Math.abs(f.b[3*i])<.18)ids.push(i);
     if(!ids.length)throw Error('collar lacks valid samples');
     const pos=(i)=>a[i*3+2];
     const gap=(arr)=>ids.reduce((s,i,k)=>s+Math.max(0,seat[(i-f.lo)*2]-arr[k]),0)/ids.length;
     const after=ids.map(pos),gAfter=gap(after);
     const hem=[];for(let i=f.lo;i<f.hi;i++)if(f.b[3*i+1]<1.0)hem.push(i);
     const yAfter=ids.map(i=>a[3*i+1]);
     f.seat532=null;f.rest532=null;f.cut407=null;
     if(cls==='cadi')for(let i=f.lo;i<f.hi;i++)if(!f.w[(i-f.lo)*4])a[3*i+2]=f.b[3*i+2];
     if(cls==='sovalye'){
      K.flow213.t=T-1/60;u170(r);
     }else{
      K.flow213.f=null;eq170(r,K);
     }
     const prev=ids.map(pos),gBefore=gap(prev);
     const vertical=ids.reduce((acc,i,k)=>acc+yAfter[k]-f.b[3*i+1],0)/ids.length;
     f.seat532=seat;f.rest532=rest;f.cut407=cut;f.rise532=rise;
     if(cls==='cadi')for(let i=f.lo;i<f.hi;i++)if(!f.w[(i-f.lo)*4])a[3*i+2]=rest[i-f.lo];
     if(cls==='sovalye'){K.flow213.t=T-1/60;u170(r);}
     else{K.flow213.f=null;eq170(r,K);}
     const start=hem.map(i=>a[3*i+2]);const ox=P.x,oz=P.z;
     for(let i=0;i<12;i++){P.x+=.038;T+=1/60;updatePlayerVisual(1/60);eq170(r,K);u170(r);}
     const flutter=hem.reduce((max,i,k)=>Math.max(max,Math.abs(a[3*i+2]-start[k])),0);
     P.x=ox;P.z=oz;
     r.root.updateMatrixWorld(true);renderer.render(scene,camera);
     return {cls,n:f.pos.count,samples:ids.length,before:gBefore,after:gAfter,flutter,
      vertical,hem:hem.length,finite:a.every(Number.isFinite),capeVisible:K.parts.kg_armor.visible,staged:K.drape407?.staged,flow:[T,K.flow213.t,K.flow213.z,K.flow213.x,K.flow213.f===f,K.s.visible]};
    })()""")
    assert state['finite'] and state['capeVisible'] and state['flutter']>.005,state
    if cls=='cadi':assert state['before']>state['after']+.005,state
    else:assert state['vertical']>.018,state
    assert not errors,errors
    print(cls,state,flush=True)
