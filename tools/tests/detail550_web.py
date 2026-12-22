"""Exercise 550 at the genuine mobile inventory, smith and alchemist entry points."""
import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
ROOT=Path(os.getenv('KM_GAME_ROOT', Path(__file__).resolve().parents[2]))
html=(ROOT/'index.html').read_text()
base=os.getenv('KM_DETAIL_CANDIDATE')
add=''
if base:
 d=Path(base)
 html=html.replace('</head>','<style>'+(d/'550_mucevher_tuketim.css').read_text()+'</style></head>',1)
 add=(d/'550_mucevher_tuketim.js').read_text()
i=html.rfind('})();')
html=html[:i]+add+"\nwindow.detailQA550=s=>eval(s);"+html[i:]
png=Path(os.getenv('KM_DETAIL_ART',ROOT/'assets/equip547/gear-detail-00.png'))
assert png.is_file()
u='http://127.0.0.1:37550/'
with sync_playwright() as w:
 cfg={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
 if os.getenv('KM_CHROMIUM'):cfg['executable_path']=os.environ['KM_CHROMIUM']
 with w.chromium.launch(**cfg) as br:
  for missing in (False,True):
   c=br.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block')
   hits=[];errors=[]
   def route(r):
    if r.request.url==u:return r.fulfill(body=html,content_type='text/html; charset=utf-8')
    if urlparse(r.request.url).path=='/assets/equip547/gear-detail-00.png':
     hits.append(r.request.url)
     return r.fulfill(status=404) if missing else r.fulfill(path=str(png),content_type='image/png')
    return r.abort()
   c.route('**/*',route);c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();p.on('pageerror',lambda e:errors.append(str(e)))
   p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
   p.goto(u,wait_until='domcontentloaded',timeout=45000)
   p.wait_for_function("typeof detailQA550==='function'")
   assert not hits
   q=lambda x:p.evaluate('x=>detailQA550(x)',x)
   assets=q("""(()=>{P=newPlayer('sovalye','QA');MODE='play';Z=TOWN;TOWN.loaded=true;
    const ring=makeGear(20,2,'ring'),amulet=makeGear(20,2,'amulet'),hidden=makeGear(20,3,'amulet');
    ring.unid=amulet.unid=false;P.inv=[ring,amulet,hidden];P.cur.wis=5;P.mats.demir=9;
    openPanel('inv');return [itemIc12(ring),itemIc12(amulet),hidden.id,Object.keys(CURR),Object.keys(MATS)];
   })()""")
   if not missing:p.wait_for_function("document.documentElement.classList.contains('km550-ready')")
   else:p.wait_for_function("!!document.querySelector('.km550-crop')")
   assert p.locator('.cur5 .km550-crop').count()==0 # bag remains gold-only by design
   mapped=p.locator('.km550-jewel .km550-crop').evaluate_all('el=>el.map(x=>x.dataset.km550Crop)')
   assert sorted(mapped)==sorted('icon:'+m['s']+':'+str(m['i']) for m in assets[:2]),mapped
   assert p.locator('.ic5.unid .km550-jewel').count()==0
   assert p.locator('.km550-jewel svg').first.evaluate('e=>getComputedStyle(e).visibility')==('visible' if missing else 'hidden')
   q("openNpc('smith')")
   sm=p.locator('#pBody .cur .km550-crop').evaluate_all('els=>els.map(x=>x.dataset.km550Crop)')
   assert sm and 'material:demir' in sm,sm
   q("openNpc('alch')")
   props=p.locator('#pBody .st116l .km550-crop').evaluate_all('els=>els.map(x=>x.dataset.km550Crop)')
   exchange=q("EXCH.map(x=>'currency:'+x.g[0]).concat(BUY.map(x=>'currency:'+x[0]))")
   assert props==exchange,props
   sides=p.locator('#pBody .st116x .km550-crop').evaluate_all('els=>els.map(x=>x.dataset.km550Crop)')
   assert sides==['currency:trans','currency:alch'],sides
   assert p.locator('#pBody .st116x .km550-crop').first.evaluate('e=>getComputedStyle(e).display')==('none' if missing else 'inline-block')
   assert p.locator('#pBody .st116x b').first.inner_text().startswith('3 ×')
   q("PTAB='flask';renderPanel()")
   assert p.locator('#pBody .card > b .km550-crop').evaluate_all('els=>els.map(x=>x.dataset.km550Crop)')==['flask:life','flask:mana']
   assert p.locator('#pBody [data-flask]').count()==1
   assert not errors,errors
   print({'broken':missing,'currencies':len(assets[3]),'material_bindings':[k for k in props if k.startswith('material:')],'smith':sm,'jewelry':mapped,'requests':len(hits)},flush=True)
   c.close()
