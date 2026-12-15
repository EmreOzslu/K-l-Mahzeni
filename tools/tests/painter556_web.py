"""Actual mobile bag cells; pinned exact wear, protected item identities, partial atlas failure."""
from pathlib import Path
import os,json
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_GAME_ROOT',Path(__file__).resolve().parents[2]))
build=(root/'index.html').read_text()
p=os.getenv('KM_PAINT556_CANDIDATE');add=''
if p:
 p=Path(p);name='556_yeni_esya_resimleri';add=(p/(name+'.js')).read_text()
 build=build.replace('</head>','<style>'+(p/(name+'.css')).read_text()+'</style></head>',1)
ix=build.rfind('})();')
build=build[:ix]+add+"\nwindow.paintQA554=s=>eval(s);"+build[ix:]
u='http://127.0.0.1:37554/'
manifest=Path(os.getenv('KM_556_MANIFEST',Path(__file__).with_name('mock-manifest.json')))
album=json.loads(manifest.read_text())
names=[Path(r['src']).name for r in album['pages']]
bad=os.getenv('KM_556_BAD_PAGE',names[0])
def cellid(row):return '-'.join(str(row[k]) for k in ('page','x','y','w','h'))
def allow(*g):return {cellid(r) for k in g for r in album['groups'].get(k,[])}

dirs=[Path(f) for f in os.getenv('KM_PAINT556_ART',str(root/'assets/equip547')).split(':')]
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
     if (d/name).is_file() and not (broken and name==bad):
      return r.fulfill(path=str(d/name),content_type='image/png')
    return r.fulfill(status=404)
   return r.abort()
  c.route('**/*',route);c.route_web_socket('**/*',lambda _:None)
  page=c.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
  page.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
  page.goto(u,wait_until='domcontentloaded',timeout=45000);page.wait_for_function("typeof paintQA554==='function'")
  assert not (set(hits)&set(names)),hits
  ev=lambda s:page.evaluate('s=>paintQA554(s)',s)
  unchanged=ev("""(()=>{P=newPlayer('sovalye','QA');MODE='play';
   const make=(slot,base,il=20)=>{const it=makeGear(20,1,slot),b=baseOf(base);if(!b)throw Error(base);
    it.base=base;it.bt=b.t;it.m=b.m;it.il=il;it.cls=b.cls;it.unid=false;return it;};
   const v=[make('armor','Zincir Zırh',10),make('armor','Kıyamet Plakası',100),make('ring','Yakut Yüzük'),
    make('ring','Safir Yüzük'),make('ring','Topaz Yüzük'),make('helm','Demir Miğfer'),make('boots','Demir Çizme'),
    make('gloves','Demir Eldiven'),make('belt','Deri Kemer'),make('amulet','Ay Taşı Kolye'),
    make('armor','Yırtık Cübbe'),make('armor','Zincir Zırh'),make('armor','Zincir Zırh'),
    make('weapon','Çelik Kılıç'),make('weapon','Çelik Kılıç'),make('armor','Zincir Zırh'),make('armor','Zincir Zırh'),make('amulet','Diş Kolye'),make('armor','Ayin Zırhı'),make('weapon','Kıvrık Hançer'),make('weapon','Kıyamet Baltası')];
   v[11].unid=true;v[12].rar=4;v[12].uid='visible-unique';v[13].rar=3;v[15].rar=5;v[16].rar=6;
   const exact=KMLOOK531.options('sovalye',v[14])[0];if(!exact||!KMLOOK531.select('sovalye',v[14],exact.id))throw Error('exact');
   P.inv=v;const j=JSON.stringify(v);openPanel('inv');return JSON.stringify(v)===j;
  })()""")
  assert unchanged
  loc=lambda i:page.locator(f'.bag5 .ic5[data-i="{i}"]')
  def key(i):
   a=loc(i).locator('.km556-portrait')
   return a.get_attribute('data-km556-cell') if a.count() else None
  keys=[key(i) for i in range(21)]
  families=[
   ['knight:armor:arm:chain','armor:arm:chain'],['knight:armor:arm:plate','armor:arm:plate'],
   ['ring:ruby'],['ring:sapphire'],['ring:topaz'],['knight:helm:arm'],['boots:arm'],['gloves:arm'],['belt:all'],['amulet:moon'],
   ['knight:armor:es'],[],[],['weapon:sword'],[],[],[],['amulet:fang'],['knight:armor:armes'],['weapon:dagger'],['weapon:axe']
  ]
  for i,g in enumerate(families):
   expect=allow(*g)
   assert keys[i] in expect if expect else keys[i] is None,(i,keys[i],expect)
  assert keys[0]!=keys[1] and keys[2]!=keys[3],keys
  assert loc(14).locator('.km548-model').count()==1
  assert loc(11).get_attribute('data-km556-rarity') is None
  assert [loc(i).get_attribute('data-km556-rarity') for i in (12,15,16)]==['4','5','6']
  for i,r,edge in [(12,'1.25px','#d4a35a'),(15,'1.6px','#3dffd0'),(16,'2px','#ffffff')]:
   assert loc(i).evaluate("e=>getComputedStyle(e).getPropertyValue('--km556-halo')")==r
   assert loc(i).evaluate("e=>getComputedStyle(e).getPropertyValue('--km556-edge')")==edge
   assert loc(i).locator('.km556-portrait').count()==0
  for i,k in enumerate(keys):
   if not k:continue
   page_number=int(k.split('-')[0])
   good=not broken or names[page_number]!=bad
   if good:page.wait_for_function("i=>document.documentElement.classList.contains('km556-ready-'+i)",arg=page_number)
   assert (loc(i).locator('.km556-fallback').evaluate("e=>getComputedStyle(e).display")=='none')==good,(i,k)
  if keys[13]:
   style=loc(13).locator('.km556-portrait').evaluate("e=>[getComputedStyle(e).getPropertyValue('--km556-rim'),getComputedStyle(e).getPropertyValue('--km556-glow')]")
   assert style==['#ff8a24','0.8px'],style
  ev(
"""(()=>{P=newPlayer('cadi','QA');const v=[makeGear(20,1,'armor'),makeGear(20,1,'helm'),makeGear(20,1,'helm'),makeGear(20,1,'weapon'),makeGear(20,1,'armor'),makeGear(20,1,'armor')];
   ['Ayin Cübbesi','Rahip Kukuletası','Kül Tacı','Kristal Küre','Ayin Zırhı','Mühür Zırhı'].forEach((n,i)=>{const o=v[i];o.base=n;o.m=baseOf(n)?.m;o.cls='cadi';o.bt=baseOf(n)?.t;o.il=i>=2?100:20;o.unid=false;});
   P.inv=v;renderPanel();
  })()""")
  witch=[key(i) for i in range(6)]
  for n,g in enumerate(['witch:armor:es','witch:helm:hood','witch:helm:crown','weapon:orb','witch:armor:armes',None]):
   expect=allow(g)
   assert witch[n] in expect if expect else witch[n] is None,(n,witch[n],expect,ev("P.inv.map(x=>[x.base,baseOf(x.base)?.d,x.cls,x.rar,x.uid])"))
  if len(names)==4:assert set(names)<=set(hits),(names,hits)
  assert not errors,errors
  print({'manifest':manifest.name,'witch':witch,'broken':broken,'keys':keys,'requests':sorted(set(hits))},flush=True)
  c.close()
