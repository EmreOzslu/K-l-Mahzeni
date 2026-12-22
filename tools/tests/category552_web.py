"""Actual used-item surfaces, hidden gear invariance and PNG failure in a mobile browser."""
from pathlib import Path
import os
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_GAME_ROOT',Path(__file__).resolve().parents[2]))
build=(root/'index.html').read_text()
d=os.getenv('KM_CATEGORY_CANDIDATE')
name='552_kategori_portre'
extra=''
if d:
 p=Path(d);extra=(p/(name+'.js')).read_text()
 build=build.replace('</head>','<style>'+(p/(name+'.css')).read_text()+'</style></head>',1)
ix=build.rfind('})();')
build=build[:ix]+extra+"\nwindow.catQA552=s=>eval(s);"+build[ix:]
assets=[Path(p) for p in os.getenv('KM_CATEGORY_ART',str(root/'assets/equip547')).split(':')]
u='http://127.0.0.1:37552/'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 for missing in (False,True):
  c=b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block')
  requests=[];errors=[]
  def route(r):
   if r.request.url==u:return r.fulfill(body=build,content_type='text/html; charset=utf-8')
   path=urlparse(r.request.url).path
   if path.startswith('/assets/equip547/'):
    requests.append(path)
    n=Path(path).name
    for a in assets:
     if (a/n).is_file() and not (missing and n.startswith('category-')):return r.fulfill(path=str(a/n),content_type='image/png')
    return r.fulfill(status=404)
   return r.abort()
  c.route('**/*',route);c.route_web_socket('**/*',lambda _:None)
  p=c.new_page();p.on('pageerror',lambda e:errors.append(str(e)))
  p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
  p.goto(u,wait_until='domcontentloaded',timeout=45000);p.wait_for_function("typeof catQA552==='function'")
  assert not requests
  q=lambda s:p.evaluate('s=>catQA552(s)',s)
  info=q("""(()=>{P=newPlayer('sovalye','QA');MODE='play';
  const x=[
   makeGear(28,1,'gloves'),makeGear(42,2,'belt'),makeGear(45,2,'ring'),makeGear(40,4,'helm'),
   makeGear(45,2,'weapon'),makeGear(45,4,'weapon'),makeGear(40,2,'armor'),makeWaystone(11),
   makeCharm(25),{id:9424001,kind:'support',sk:Object.keys(SUPP)[0],el:'light',name:'QA support'}
  ];
  x.forEach((a,i)=>{if(i<4||i===9)a.unid=false;});
  const m=x.map(itemIc12),json=JSON.stringify(x);
  P.inv=x;openPanel('inv');
  return [x.map(a=>a.id),x.map(a=>a.kind),m,json===JSON.stringify(x),labelText(x[5])];
  })()""")
  assert info[3]
  if not missing:
   p.wait_for_function("document.documentElement.classList.contains('km552-ready-1')&&document.documentElement.classList.contains('km552-ready-2')")
  else:
   assert p.locator('.bag5 [data-i="0"] .km552 > svg').evaluate('e=>getComputedStyle(e).visibility')=='visible'
  base=p.locator('.bag5 button[data-i]').evaluate_all("""buttons=>Object.fromEntries(buttons.map(b=>[b.getAttribute('data-i'),[b.querySelector('[data-km552]')?.dataset.km552||null,!!b.querySelector('.km548'),!!b.querySelector('.km550-jewel')]]))""")
  assert all(base[str(i)][0] or any(base[str(i)][1:]) for i in [0,1,2,3,4,5,6,7,9]),base
  assert base['4'][0]==base['5'][0]=='unknown:gear',base
  assert p.locator('.bag5 [data-i="5"]').get_attribute('aria-label')==info[4]
  q("ITAB='charm';renderPanel()")
  assert p.locator('.bag5 [data-i="8"] [data-km552]').count()==1
  q("openNpc('smith')")
  smith=p.locator('#pBody button[data-i] [data-km552]')
  assert smith.count()>=2
  ec=p.locator('#pBody button[data-i="0"] .km552-picture').first
  assert ec.evaluate('e=>getComputedStyle(e).display')==('none' if missing else 'block')
  q("openNpc('stash')")
  stash=p.locator('#pBody button[data-i] [data-km552]')
  assert stash.count()>=4
  assert not errors,errors
  print({'broken':missing,'bag':base,'materials':smith.count(),'stash':stash.count(),'requests':sorted(set(requests))},flush=True)
  c.close()
