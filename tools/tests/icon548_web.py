"""Browser integration. Without KM_ICON_CANDIDATE this uses the built HTML verbatim."""
from pathlib import Path
from urllib.parse import urlparse
import os,re
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_GAME_ROOT',str(Path(__file__).resolve().parents[2])))
build=(root/'index.html').read_text()
cand=os.getenv('KM_ICON_CANDIDATE')
if cand:
 d=Path(cand)
 for const,file in [('KMLOOK531','531_koleksiyon_kusan'),('ARMOR539','539_zirh_oturusu'),('KMHELM540','540_migfer_uyumu')]:
  a=build.index('const '+const+'=')
  b=build.index('return Object.freeze({options,',a)
  field='fitted' if const=='ARMOR539' else 'chosen'
  build=build[:b]+build[b:].replace('return Object.freeze({options,','return Object.freeze({currentId:it=>'+field+'.get(it)||null,options,',1)
 style=(d/'548_esya_portre.css').read_text()
 build=build.replace('</head>','<style>'+style+'</style></head>',1)
 if os.getenv('KM_ICON_ORDINARY'):
  anchor=build.index('const KMLOWER546=')
  b=build.index('return Object.freeze({options,',anchor)
  build=build[:b]+build[b:].replace('return Object.freeze({options,','return Object.freeze({currentId:(it,kind)=>chosen.get(it)?.[kind]||null,options,',1)
 inline=(d/('ordinary.js' if os.getenv('KM_ICON_ORDINARY') else '548_esya_portre.js')).read_text()
else:inline=''
ix=build.rfind('})();')
build=build[:ix]+inline+'\nwindow.iconQA548=s=>eval(s);'+build[ix:]
art=Path(os.environ['KM_ICON_ART']) if 'KM_ICON_ART' in os.environ else root/'assets/equip547'
legacy=Path(os.environ['KM_ICON_LEGACY']) if 'KM_ICON_LEGACY' in os.environ else art
url='http://127.0.0.1:37548/'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 c=b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block')
 hits=[]
 def route(r):
  p=urlparse(r.request.url)
  if r.request.url==url:return r.fulfill(body=build,content_type='text/html; charset=utf-8')
  if p.path.startswith('/assets/equip547/'):
   hits.append(p.path)
   if p.path.endswith('gear-model-02.png'):return r.fulfill(status=404)
   return r.fulfill(path=str((legacy if 'legacy-' in p.path else art)/Path(p.path).name),content_type='image/png')
  return r.abort()
 c.route('**/*',route);c.route_web_socket('**/*',lambda _:None)
 p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
 p.goto(url,wait_until='domcontentloaded',timeout=45000);p.wait_for_function("typeof iconQA548==='function'")
 ev=lambda s:p.evaluate('s=>iconQA548(s)',s)
 assert not hits
 assert ev("(()=>{P=newPlayer('sovalye','QA');MODE='play';SMITH530.open();return document.querySelectorAll('.tile530 .km548').length;})()")==15
 p.wait_for_function("document.documentElement.classList.contains('km548-ready-0')")
 assert p.locator('.tile530 .km548-model:visible').count()==15
 assert p.locator('.tile530 .km548 svg').first.evaluate("e=>getComputedStyle(e).visibility")=='hidden'
 assert len(hits)==1,hits

 # Exact registry at first and last atlas page, both via actual Smith controls.
 p.locator('[data-s530=tab]').select_option('live')
 p.wait_for_function("document.documentElement.classList.contains('km548-ready-3')")
 assert p.locator('.tile530 .km548-p3').count()==15
 p.locator('[data-s530=class]').select_option('cadi')
 p.locator('[data-s530=slot]').select_option('helm')
 p.locator('[data-s530=sort]').select_option('down')
 p.wait_for_function("document.documentElement.classList.contains('km548-ready-5')")
 assert p.locator('.tile530 .km548-p5 .km548-model:visible').count()==15
 assert ev("""(()=>{modalClose();PANEL='inv';
  const it=P.eq.weapon??{kind:'gear',slot:'weapon',cls:'sovalye',m:'sword',il:100,rar:4};
  it.unid=false;it.il=100;it.rar=4;
  const d=KMLOOK531.options('sovalye',it)[0];if(!d)return ['no-real-option',it];
  const base=iconSVG(it),initial=JSON.stringify(it);
  const ok=KMLOOK531.select('sovalye',it,d.id);
  const styled=iconSVG(it);
  it.unid=true;const hidden=iconSVG(it);it.unid=false;
  const reset=KMLOOK531.select('sovalye',it,'');
  return [!base.includes('km548'),ok,styled.includes('km548-model'),!hidden.includes('km548'),reset,iconSVG(it)===base,initial===JSON.stringify(it)];
 })()""")==[True]*7
 if os.getenv('KM_ICON_ORDINARY'):
  ordinary=ev("""(()=>{P=newPlayer('sovalye','QA');PANEL='inv';const exact=(slot,base,m,cls)=>({id:9001,kind:'gear',slot,base,m,cls,rar:1,il:40,unid:false});
   const sword=exact('weapon','Paslı Kılıç','sword','sovalye'),dagger=exact('weapon','Kıvrık Hançer','dagger','sovalye'),axe=exact('weapon','Kemik Balta','axe','sovalye'),
    smithGear=[exact('armor','Zincir Zırh'),exact('helm','Demir Miğfer'),exact('boots','Demir Çizme'),exact('gloves','Demir Eldiven')];
   const group=[sword,dagger,axe,...smithGear];
   const map=group.map(q=>iconSVG(q));
   const pin=KMLOWER546.options('sovalye',smithGear[2],'boots')[0].id;
   const changed=KMLOWER546.select('sovalye',smithGear[2],'boots',pin)&&!iconSVG(smithGear[2]).includes('data-km548-role');
   sword.unid=true;axe.uid='rare';
   return [map.map(q=>q.includes('data-km548-role')),map[0]!==map[2],changed,!iconSVG(sword).includes('km548'),!iconSVG(axe).includes('km548')];
  })()""")
  assert ordinary==[[True,False,True,True,True,True,False],True,True,True,True],ordinary
 missing=ev("""(()=>{const item=KMEQUIP200.list('cadi').find(d=>d.kind==='boots'&&d.tier===5);
  const host=document.createElement('div');host.id='atlasFailureQA';document.body.append(host);
  host.innerHTML=KMI541.pick({id:item.id,rank:item.tier},'cadi','','boots');return host.innerHTML;})()""")
 assert 'km548-p2' in missing,missing[:200]
 p.wait_for_function("!!document.querySelector('#atlasFailureQA .km548-model')")
 assert p.locator('#atlasFailureQA .km548-model').evaluate('e=>getComputedStyle(e).display')=='none'
 assert p.locator('#atlasFailureQA svg').evaluate('e=>getComputedStyle(e).visibility')=='visible'
 assert hits.count('/assets/equip547/gear-model-00.png')==1,hits
 assert not errors,errors
 print('Real smith 15/15, exact native inventory selection/reset, no unidentified leakage, missing page retains SVG, page only loaded lazily/once',hits,flush=True)
