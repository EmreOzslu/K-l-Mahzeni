"""Actual mobile bag cells; pinned exact wear, protected item identities, partial atlas failure."""
from pathlib import Path
import os
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_GAME_ROOT',Path(__file__).resolve().parents[2]))
build=(root/'index.html').read_text()
p=os.getenv('KM_PAINT_CANDIDATE');add=''
if p:
 p=Path(p);name='554_boyali_esya';add=(p/(name+'.js')).read_text()
 build=build.replace('</head>','<style>'+(p/(name+'.css')).read_text()+'</style></head>',1)
 old=(root/'src/js/x/520_bes_emanet.js').read_text().strip()
 patch=(p/'520_bes_emanet.js').read_text().strip()
 if old in build:build=build.replace(old,patch,1)
ix=build.rfind('})();')
build=build[:ix]+add+"\nwindow.paintQA554=s=>eval(s);"+build[ix:]
u='http://127.0.0.1:37554/'
dirs=[Path(f) for f in os.getenv('KM_PAINT_ART',str(root/'assets/equip547')).split(':')]
cfg={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):cfg['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**cfg) as b:
 for broken in (False,True):
  c=b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block')
  hits=[];errors=[]
  def route(r):
   if r.request.url==u:return r.fulfill(body=build,content_type='text/html; charset=utf-8')
   q=urlparse(r.request.url).path
   if q.startswith('/assets/equip547/'):
    name=Path(q).name
    hits.append(name)
    for d in dirs:
     if (d/name).is_file() and not (broken and name=='painted-equip-00.png'):
      return r.fulfill(path=str(d/name),content_type='image/png')
    return r.fulfill(status=404)
   return r.abort()
  c.route('**/*',route);c.route_web_socket('**/*',lambda _:None)
  page=c.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
  page.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
  page.goto(u,wait_until='domcontentloaded',timeout=45000);page.wait_for_function("typeof paintQA554==='function'")
  assert not [h for h in hits if h.startswith('painted-')]
  ev=lambda s:page.evaluate('s=>paintQA554(s)',s)
  state=ev("""(()=>{P=newPlayer('sovalye','QA');MODE='play';
   const make=(slot,base,il=20)=>{const it=makeGear(20,1,slot),b=baseOf(base);if(!b)throw Error(base);it.base=base;it.bt=b.t;it.m=b.m;it.iltmp=il;it.il=il;it.cls=b.cls;it.unid=false;return it;};
   const v=[make('armor','Zincir Zırh',10),make('armor','Kıyamet Plakası',100),make('helm','Demir Miğfer'),
   make('boots','Demir Çizme'),make('gloves','Demir Eldiven'),make('belt','Deri Kemer'),make('amulet','Ay Taşı Kolye'),
   make('weapon','Çelik Kılıç',30),make('weapon','Kıyamet Baltası',100),make('weapon','Kül Kıran',90),
   make('weapon','Kıvrık Hançer'),make('armor','Yırtık Cübbe'),make('armor','Zincir Zırh'),make('armor','Zincir Zırh'),
   make('weapon','Çelik Kılıç'),make('amulet','Diş Kolye')];
   v[12].unid=true;v[13].rar=4;v[13].uid='seen';
   const s=KMLOOK531.options('sovalye',v[14])[0];if(!s||!KMLOOK531.select('sovalye',v[14],s.id))throw Error('selected');
   P.inv=v;const j=JSON.stringify(v);openPanel('inv');return JSON.stringify(v)===j;
  })()""")
  assert state
  page.wait_for_function("document.documentElement.classList.contains('km554-painted-1')")
  if not broken:page.wait_for_function("document.documentElement.classList.contains('km554-painted-0')")
  cell=lambda i:page.locator(f'.bag5 button[data-i="{i}"]')
  def key(i):
   return cell(i).locator('.km554-portrait').get_attribute('data-km554') if cell(i).locator('.km554-portrait').count() else None
  keys=[key(i) for i in range(16)]
  assert keys[0]=='knight-armor-00' and keys[1]=='knight-armor-07',(keys)
  assert keys[2].startswith('knight-helm') and keys[3].startswith('travel-gear') and keys[4].startswith('travel-gear')
  assert keys[5].startswith('travel-belt') and keys[6]=='travel-belt-08'
  assert keys[7].startswith('painted-sword') and keys[8]=='painted-heavy-04' and keys[9]=='painted-sword-05',keys
  assert keys[10:]==[None]*6 and cell(14).locator('.km548-model').count()==1,keys
  assert cell(0).locator('.km554-fallback').evaluate('e=>getComputedStyle(e).display')==('contents' if broken else 'none')
  assert cell(7).locator('.km554-portrait').evaluate("e=>getComputedStyle(e).display")!='none'
  assert cell(0).locator('.km554-portrait').evaluate("e=>getComputedStyle(e).display")=='none' if broken else cell(0).locator('.km554-portrait').evaluate('e=>getComputedStyle(e).display')!='none'
  ev("""(()=>{P=newPlayer('cadi','QA');const v=[makeGear(20,1,'armor'),makeGear(20,1,'helm'),makeGear(20,1,'helm'),makeGear(20,1,'weapon')];
   ['Ayin Cübbesi','Rahip Kukuletası','Kül Tacı','Kıyamet Asası'].forEach((n,i)=>{const o=v[i];o.base=n;o.m=baseOf(n)?.m;o.cls='cadi';o.bt=baseOf(n)?.t;o.il=i>=2?100:20;o.unid=false;});
   P.inv=v;renderPanel();
  })()""")
  witch=[key(i) for i in range(4)]
  assert witch[0].startswith('witch-armor') and witch[1].startswith('witch-helm-0') and witch[2]=='witch-helm-07' and witch[3]=='painted-caster-07',witch
  assert not errors,errors
  print({'broken':broken,'knight':keys,'witch':witch,'requests':sorted(set(hits))},flush=True)
  c.close()
