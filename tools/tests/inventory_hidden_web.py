"""Browser test for an unidentified item's in-game search visibility."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(os.getenv('KM_ROOT',Path(__file__).resolve().parents[2]))
html=(root/'index.html').read_text()
if os.getenv('KM_SEARCH_PREVIEW'):
 path=Path(os.environ['KM_SEARCH_PREVIEW'])
 prior=(path/'prior.js').read_text()
 assert prior in html
 html=html.replace(prior,(path/'120_arama.js').read_text(),1)
i=html.rfind('})();')
html=html[:i]+"\nwindow.QA555=s=>eval(s);\n"+html[i:]
URL='http://127.0.0.1:45555/?lang=en'
IPAD='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Safari/605.1.15'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 with b.new_context(viewport={'width':1024,'height':768},device_scale_factor=2,has_touch=True,is_mobile=True,user_agent=IPAD,locale='en-GB',service_workers='block') as c:
  c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==URL else r.abort())
  c.route_web_socket('**/*',lambda _:None)
  p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.add_init_script("""Object.defineProperty(navigator,'maxTouchPoints',{value:5});localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
  p.goto(URL,wait_until='domcontentloaded',timeout=45000)
  p.wait_for_function("typeof QA555==='function'")
  ev=lambda s:p.evaluate('s=>QA555(s)',s)
  start=ev("""(()=>{
   for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7'))if(e.id!=='panel')e.style.setProperty('display','none','important');
   MODE='play';P=newPlayer('sovalye','QA');PANEL=null;
   const key=Object.keys(ASP).find(k=>ASP[k].n?.length>3);
   window.f555={id:99123,kind:'gear',slot:'ring',name:'ArcaneProofName555',desc:'CodexProofDescription555',base:'CopperProofBase555',rar:4,mods:[{k:'life',v:11}],asp:{k:key,v:1},imp:{},il:9,unid:true};
   // The game auto-identifies normal bag items every 400ms. Freeze only
   // this fixture item's status until the explicit identified regression.
   window.id555=false;
   Object.defineProperty(f555,'unid',{enumerable:true,get:()=>!id555,set(){}});
   P.inv=[f555];openPanel('inv');return [ASP[key].n,MOBILE,JSON.stringify(P.inv),labelText(f555)];
  })()""")
  assert start[1],start
  assert 'ArcaneProofName555' not in start[3] and 'CopperProofBase555' in start[3]
  box=p.locator('[data-sr120q]')
  cell=p.locator('.bag5 [data-i="0"]')
  def matched(q):
   box.fill(q)
   return cell.evaluate("e=>e.classList.contains('sr120h')")
  results=[matched(q) for q in ['ArcaneProofName555','CodexProofDescription555',start[0][:28],'CopperProofBase555','unidentified']]
  print('Unidentified tests: name, description, aspect, base, generic=',results,flush=True)
  if os.getenv('KM_SEARCH_BEFORE'):assert results==[True,True,True,True,True],results
  else:assert results==[False,False,False,True,True],results
  assert ev("JSON.stringify(P.inv)")==start[2]
  ev("window.id555=true;renderPanel();true")
  result=[matched(q) for q in ['ArcaneProofName555','CodexProofDescription555',start[0][:28],'CopperProofBase555']]
  assert result==[True]*4 and not errors,(result,errors)
  print('Identified terms preserved',result,flush=True)
