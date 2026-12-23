#!/usr/bin/env python3
"""Real Ashbelow inventory and native ground labels. Synthetic local QA profile only."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,json,threading
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
HTML=(ROOT/'index.html').read_text()
MOD=(ROOT/'src/js/x/964_ozellik_avcisi.js').read_text().strip()
assert HTML.count(MOD)==1,'rebuild first'
cut=HTML.rfind('})();')
HTML=HTML[:cut]+'window.qa964=s=>eval(s);'+HTML[cut:]
OUT=Path(os.getenv('KM_964_PROOF','/tmp/ozellik964'));OUT.mkdir(parents=True,exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=ROOT)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{server.server_address[1]}/'
 exe=os.getenv('KM_CHROME') or '/usr/bin/chromium'
 with w.chromium.launch(executable_path=exe,args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
  for cls,W,H,mobile in [('sovalye',1280,720,False),('cadi',851,393,True)]:
   if os.getenv('KM_964_VIEW') not in (None,str(W)):continue
   print('start',cls,W,H,flush=True)
   ctx=b.new_context(viewport={'width':W,'height':H},device_scale_factor=1,service_workers='block',**({'has_touch':True,'is_mobile':True,'user_agent':'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36'} if mobile else {}))
   url=origin+'?lang=tr'
   ctx.route('**/*',lambda r:r.fulfill(body=HTML,content_type='text/html; charset=utf-8') if r.request.url==url else (r.continue_() if r.request.url.startswith(origin) else r.abort()))
   ctx.route_web_socket('**/*',lambda _:None)
   p=ctx.new_page();p.set_default_timeout(90000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
   const r=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:r(cb); let s=964;window.rng964=0;Math.random=()=>{rng964++;s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;}; Element.prototype.requestFullscreen=()=>Promise.reject('qa');""")
   p.goto(url,wait_until='domcontentloaded',timeout=120000);p.wait_for_function("typeof qa964==='function'")
   ev=lambda s:p.evaluate('s=>qa964(s)',s)
   press=lambda a:a.tap() if mobile else a.click()
   ev(f"""SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;intro27Start=d=>{{d?.();return true}};renderer.compile=()=>{{}};render=()=>{{}};startGame(newPlayer('{cls}','Özellik QA',0),true);1""")
   p.wait_for_function("()=>qa964(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")",timeout=90000)
   ev("""(()=>{document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());
    const a=makeGear(12,2,'helm'),b=makeGear(12,2,'boots'),c=makeGear(12,2,'armor');
    a.name='Kor hedefi 964';a.unid=false;a.mods=[{k:'fireRes',v:18},{k:'life',v:25}];
    b.name='Can hedefi 964';b.unid=false;b.mods=[{k:'life',v:26}];
    c.name='Gizli test 964';Object.defineProperty(c,'unid',{enumerable:true,configurable:true,get:()=>true,set:()=>{}});c.mods=[{k:'fireRes',v:9999},{k:'life',v:9999}];
    for(const x of [a,b,c])x.nw=0;P.inv=[a,b,c];window.items964=[a,b,c];ITAB='all';PANEL=null;SEL=null;openPanel('inv');return 1})()""")
   p.locator('#av964 summary').wait_for()
   # Snapshot the existing game controls and player, never click a native gear cell.
   sig=lambda:p.evaluate("()=>[...document.querySelectorAll('#pBody .bag5 [data-i],#pBody [data-itab],#pBody [data-bulk]')].map(b=>[b.getAttribute('data-i'),b.getAttribute('data-itab'),b.getAttribute('data-bulk'),b.disabled,b.getAttribute('aria-label')])")
   state=lambda:ev("JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]])))")
   # Complete the source's normal lazy state initialization before the
   # test snapshot (native 68 guard / S1 / p25 / NPC quest defaults).
   p.wait_for_function("()=>qa964('P.tiersOpen>=Math.min(4,TIERS.length)')",timeout=15000)
   ev("S1();p25();qs8('smith');qs8('kahya');1")
   s0=state();controls=sig();press(p.locator('#av964 summary'))
   def add(key,value):
    p.locator('#avKey964').select_option(key);p.locator('#avMin964').fill(str(value));press(p.locator('#avAdd964'))
   add('fireRes',15);assert p.locator('.bag5 [data-av964]').count()==1
   add('life',25);assert p.locator('.bag5 [data-av964]').count()==2
   assert '9999' not in p.locator('#av964').inner_text()
   assert ev('items964[2].unid') and p.locator('.bag5 [data-i="2"]').get_attribute('data-av964') is None
   assert p.locator('.avList964 .avItem964').count()==2
   press(p.locator('#avAll964'));assert p.locator('.bag5 [data-av964]').count()==1
   assert p.locator('.bag5 [data-i="0"]').get_attribute('data-av964')=='2'
   # The shortlist find control only brings the cell into view; no equip, double-click or native selection.
   select0=ev('SEL&&SEL.it?.id');press(p.locator('.avList964 button').first)
   assert ev('SEL&&SEL.it?.id')==select0
   s2=state();controls2=sig()

   # Compare all PERSIST values structurally and native controls in exact order.
   assert json.loads(s2)==json.loads(s0) and controls2==controls,'player or native controls changed'
   assert ev("JSON.parse(localStorage.getItem('km2set')).av964[P.cls].goals.length")==2
   p.screenshot(path=str(OUT/f'inv-{W}.png'))
   # Existing native loot filter stays untouched even while the goal switches ANY/ALL.
   ev("openX('filt');1");p.locator('#av964').wait_for();s1=state();lf=ev('JSON.stringify(P.lf)')
   native=p.locator('#pBody [data-lfp]').count();assert native>=1
   press(p.locator('#avAll964'))
   assert ev('JSON.stringify(P.lf)')==lf and json.loads(state())==json.loads(s1) and p.locator('#pBody [data-lfp]').count()==native
   # Real native drops and label-budget selection. The hidden original label is never made visible.
   out=ev("""(()=>{closePanel();P.lf.min=0;P.lf.rules=[];for(let i=0;i<2;i++)dropItem(items964[i],P.x+1+i*.3,P.z);dropMilestone469(items964[2],P.x+1.6,P.z);
     const g=Z.ground.filter(o=>items964.includes(o.it));lbPick117();window.g964=g;
     const snap=()=>JSON.stringify({p:Object.fromEntries(PERSIST.map(k=>[k,P[k]])),g:g.map(o=>[o.it.id,o.x,o.z,o.lfh||0,o.el.textContent,o.el.style.display,lfHide(o.it)]),rng:rng964});
     const before=snap();AVCI964.ground();const after=snap();
     const marks=g.map(o=>o.el.dataset.av964||null);g[1].lfh=1;g[1].el.style.display='none';const hidden=snap();AVCI964.ground();
     return {same:before===after,hideSame:hidden===snap(),marks,hidden:g[1].el.style.display,hiddenMark:g[1].el.dataset.av964||null};})()""")
   assert out['same'] and out['hideSame'] and out['marks']==['2','1',None] and out['hidden']=='none' and out['hiddenMark'] is None,out
   assert not errors,errors
   print('PASS',cls,W,H,'actual native inventory, settings and filtered ground labels',json.dumps(out),flush=True);ctx.close()
