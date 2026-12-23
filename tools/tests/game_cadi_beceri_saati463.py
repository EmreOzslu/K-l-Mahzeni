"""Real Witch skill/rig integration: simulation clock, element tempo and fallback."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_MOCAP_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
old=(Path(os.environ['KM_MOCAP_BASE']).read_text() if os.getenv('KM_MOCAP_BASE') else None)
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionResetError):pass
args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
options={'args':args}
if os.getenv('KM_CHROMIUM'):options['executable_path']=os.environ['KM_CHROMIUM']
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as server, sync_playwright() as playwright:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{server.server_port}/'
 with playwright.chromium.launch(**options) as browser:
  for original in filter(lambda x:x is not None,[old,fixed]):
   baseline=original is old
   end=original.rfind('})();');page=original[:end]+"window.skillClockQA=s=>eval(s);"+original[end:]
   with browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/anim/' in r.request.url or '/assets/artbook/' in r.request.url) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.route(url+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
    p.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    p.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
    p.wait_for_function("()=>typeof skillClockQA==='function'")
    ev=lambda s:p.evaluate('s=>skillClockQA(s)',s)
    ev("window.drawRestQA=render;render=()=>{};renderer.compile=()=>{};true")
    p.locator('#bNew').click(timeout=15000)
    p.locator('[data-cls=cadi]').click()
    p.locator('#cName').fill('Hareket Provası')
    ev("SHIP176.pass=1;true")
    p.locator('#cGo').evaluate('el=>el.onclick()')
    p.wait_for_function("()=>skillClockQA(\"MODE==='play'&&Z===TOWN\")",polling=100,timeout=20000)
    ev('SET.k21cin=false;true')
    def floor(n):
     ev(f'enterFloor({n},4242);true')
     p.wait_for_function(f'()=>skillClockQA("Z.kind===\\\'dungeon\\\'&&Z.floor==={n}")',polling=100,timeout=20000)

    floor(1)
    p.wait_for_function("()=>skillClockQA('!!P.rig?.kg170?.s&&P.rig.kg170.s.visible')",polling=80,timeout=30000)
    state=ev('''(()=>{
     const r=P.rig;const K=r.kg170;
     const M=MOCAP455, draw=M.draw;
     const poses=[];M.draw=function(K,u){draw.call(this,K,u);poses.push([u,...M.bones(K)[7].quaternion.toArray()]);};
     for(const e of Z.enemies)e.dead=true;
     const outcomes=[];
     function cast(id){
      P.roll=0;P.whirl=null;P.dashS=0;P.leap=null;P.busy=0;P.pend=null;P.mp=ST.maxMp;
      P.cds[id]=0;P.load[1]=id;
      CHG10.fire=true;const ok=useSkill(1);CHG10.fire=false;
      if(!ok)throw Error('not cast: '+id);
     }
     try{
      for(const id of ['c_atestopu','c_buzhalka','c_buzmizrak','c_zincir','c_yorunge','c_kar','c_ejder','c_buzkalkan']){
       cast(id);
       const before=poses.length;
       P.actT=P.actDur*.26;updatePlayerVisual(1/60);u170(r);
       M.t0-=3000; // paused/hit-stopped wall-time must not consume the Knight's clip
       updatePlayerVisual(0);u170(r);
       P.actT=P.actDur*.67;updatePlayerVisual(1/60);u170(r);
       const seen=poses.slice(before);
       const old=M.last;
       cast('c_isin'); // native blink, no mocap mapping
       P.actT=P.actDur*.27;updatePlayerVisual(1/60);u170(r);
       outcomes.push([id,old,seen.map(v=>v[0]),seen.length===3&&seen[0].slice(1).some((v,i)=>Math.abs(v-seen[2][i+1])>.001),M.cur===null,SKILLS[id].el]);
      }
      cast('c_atestopu');P.actT=P.actDur*.995;updatePlayerVisual(1/60);u170(r);
      P.act=null;updatePlayerVisual(1/60);u170(r);const settled=M.cur===null;
      cast('c_atestopu');P.roll=.2;updatePlayerVisual(1/60);u170(r);const rolled=M.cur===null;
      return {outcomes,settled,rolled,bones:M.bones(K).length};
     }finally{M.draw=draw;}
    })()''')
    assert not errors,errors
    if baseline:
     assert any(len(row[2])<3 for row in state['outcomes']),state
     print('before: elapsed wall time discards active Witch skill sample',flush=True)
    else:
     assert state['bones']==13 and state['settled'] and state['rolled'],state
     for row in state['outcomes']:
      rate={'cold':-.225,'light':.30,'fire':.15}[row[5]]
      expected=[x+rate*x*(1-x) for x in [.26,.26,.67]]
      assert len(row[2])==3 and all(abs(a-b)<1e-6 for a,b in zip(row[2],expected)) and all(row[3:5]),row
     fire=next(row for row in state['outcomes'] if row[0]=='c_ejder')
     bolt=next(row for row in state['outcomes'] if row[0]=='c_zincir')
     assert fire[1]==bolt[1] and bolt[2][0]>fire[2][0],state
     print('after: eight native casts, pause-stable timeline, animated bones, native blink, guard and roll',flush=True)
