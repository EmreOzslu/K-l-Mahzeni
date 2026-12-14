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
for name in ('495_konsept_isligi.js','451_sovalye_ocak.js'):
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
    p.wait_for_function("expr=>KMQA495(expr)",arg=f"MODE==='play'&&P.cls==='{cls}'&&!!P.rig?.kg170",polling=150,timeout=40000)
    state=ev("""(()=>{
     const old=P.eq,oldUid=JSON.stringify(old),cls=P.cls,r=P.rig,K=r.kg170,oldSig=r.eqSig;
     let slots;
     function fit(s,m){const it=makeGear(100,1,s);Object.assign(it,{id:951009,kind:'gear',il:100,rar:3,slot:s,cls,unid:false});
      for(const k of ['km222','uid','set','setId','fate','bound','chase','myth','shop47','quest'])delete it[k];
      if(m)it.m=m;
      return it;
     }
     try{
      P.eq={...old};
      if(cls==='sovalye'){
       for(const [slot,il,m] of [['armor',20,null],['helm',30,null],['weapon',70,'sword']]){
        const it=fit(slot,m);it.il=il;it.rar=2;
        while(OCAK451.choose(it,cls)?.f!==0&&it.id<952009)it.id++;
        if(OCAK451.choose(it,cls)?.f!==0)throw Error('no knight design');
        P.eq[slot]=it;
       }
       slots=['armor','helm','weapon'];
      }else{
       for(const [slot,il,id] of [['helm',20,'cadi-ulve-helm-20'],['armor',40,'cadi-orvek-armor-40']]){
        const it=fit(slot);it.il=il;it.rar=2;it.cadi452=id;P.eq[slot]=it;
       }
       slots=['helm','armor'];
      }
      const before=JSON.stringify(P.eq);
      r.eqSig=eqSig();eq170(r,K);updatePlayerVisual(1/60);eq170(r,K);
      const v=slots.map(s=>{const m=K.finish424[s],g=m?.geometry,ref=s==='weapon'?r.weapon:K.parts['kg_'+s];
       return {s,visible:m?.visible,marker:g?.userData?.konsept495,name:g?.name,
        triangles:g?.index?.count/3,bind:s==='weapon'?m?.parent===ref:m?.skeleton===ref.skeleton};});
      if(before!==JSON.stringify(P.eq))throw Error('equip changed');
      renderer.render(scene,camera);
      return v;
     }finally{
      P.eq=old;r.eqSig=oldSig;eq170(r,K);
      if(JSON.stringify(old)!==oldUid)throw Error('old gear changed');
     }
    })()""")
    expected=3 if cls=='sovalye' else 2
    assert len(state)==expected and all(o['visible'] and o['marker'] and o['bind'] and 0<o['triangles']<500 for o in state),state
    assert not errors,errors
    print(cls,state,flush=True)
